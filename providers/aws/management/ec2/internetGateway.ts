import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import { Tag } from "@nomoss/aws-sdk/ec2/schemas";
import {
  Array as Arr,
  Context,
  Effect,
  Layer,
  Option,
  Schema,
  Stream,
} from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceUpdateRejected } from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSInternetGatewayRequestSchema } from "../../generated/resources/ec2/internetgateway.js";
import { ec2ResourceTags } from "./resourceTags.js";

/** The identity schema retains the gateway ID after the declaration is removed. */
const identity = Schema.Struct({
  InternetGatewayId: Schema.NonEmptyString.pipe(
    Schema.brand("AwsInternetGatewayId"),
  ),
});

const observation = identity.pipe(
  Schema.fieldsAssign({
    Tags: Schema.optionalKey(Schema.Array(Schema.toType(Tag))),
  }),
);

const missingGateway = Schema.is(
  Schema.TaggedStruct("AwsServiceError", {
    code: Schema.Literal("InvalidInternetGatewayID.NotFound"),
  }),
);

/**
 * A stack can own an internet gateway independently of its VPC attachment.
 * AWS requires the attachment to be removed before deleting the gateway.
 *
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateInternetGateway and DeleteInternetGateway)
 */
export class InternetGatewayPolicy extends Context.Service<InternetGatewayPolicy>()(
  "@nomoss/aws-provider/management/ec2/internetGateway/InternetGatewayPolicy",
  {
    make: Effect.gen(function* () {
      const ec2 = yield* makeEC2Client;
      const model = yield* ResourceModel;
      const tagPolicy = yield* ec2ResourceTags("internet-gateway");

      const readInternetGateway = ({
        InternetGatewayId,
      }: typeof identity.Type) =>
        ec2
          .describeInternetGateways({ InternetGatewayIds: [InternetGatewayId] })
          .pipe(
            Effect.map(({ InternetGateways }) =>
              Arr.head(InternetGateways ?? []),
            ),
            Effect.flatMap((found) =>
              found.pipe(
                Option.map((gateway) =>
                  Effect.succeed(gateway).pipe(
                    Effect.filterOrFail(
                      (gateway) =>
                        gateway.InternetGatewayId === InternetGatewayId,
                      (gateway) =>
                        new ResourceIdentityMismatch({
                          property: "InternetGatewayId",
                          expected: InternetGatewayId,
                          actual: gateway.InternetGatewayId ?? null,
                        }),
                    ),
                  ),
                ),
                Effect.transposeOption,
              ),
            ),
            Effect.catchIf(missingGateway, () => Effect.succeedNone),
          );

      const resourceLifecycle = yield* ResourceLifecycle;
      const lifecycle = resourceLifecycle.forResource(
        {
          identity,
          lookup: (id) =>
            readInternetGateway(id).pipe(
              Effect.flatMap((gateway) =>
                Option.map(
                  gateway,
                  Schema.decodeUnknownEffect(observation),
                ).pipe(Effect.transposeOption),
              ),
            ),
          projectOutputs: ({ InternetGatewayId }) => ({ InternetGatewayId }),
        },
        "2 minutes",
      );

      const prepare = (node: ResourceNode) =>
        model
          .decodeProps(node, AWSInternetGatewayRequestSchema)
          .pipe(Effect.flatMap(({ Tags }) => tagPolicy.prepare(Tags ?? [])));

      /**
       * The submit helper sends tags with creation so the gateway has the declared
       * tags from the time AWS assigns its ID.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateInternetGatewayRequest.TagSpecifications)
       */
      const submit = Effect.fn("InternetGateway.submit")(function* (
        desired: Effect.Success<ReturnType<typeof prepare>>,
      ) {
        const { InternetGateway } = yield* ec2.createInternetGateway(
          tagPolicy.specifications(desired),
        );

        return yield* Schema.decodeUnknownEffect(identity)(InternetGateway);
      });

      /**
       * The create service method saves the internet gateway ID when EC2 accepts
       * creation. The stack can resume from that ID if it has yet to confirm
       * the declared tags.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateInternetGateway)
       * @see ../../../../src/core/resource/resourceLifecycle.ts (create and confirmCreated)
       */
      const create = Effect.fn("InternetGateway.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);

        const { observed, afterConfiguration } = yield* lifecycle.create(
          node,
          submit(desired),
          {
            checkpoint: identity,
          },
        );

        const tags = tagPolicy.reconcile(
          observed.outputs.InternetGatewayId,
          desired,
        );

        yield* tags.apply(observed.outputs);

        return yield* afterConfiguration.pipe(
          Stream.filterEffect(({ outputs }) => tags.confirmed(outputs)),
          lifecycle.confirmCreated,
        );
      });

      /**
       * The read service method distinguishes an absent gateway from a
       * failed read. EC2 can report absence through an empty result or a
       * missing gateway error.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (DescribeInternetGateways)
       */
      const read = lifecycle.observe;

      /**
       * The update service method changes the tags owned by this stack on the
       * saved internet gateway. EC2 retains tags added outside this stack.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateTags and DeleteTags)
       */
      const update = Effect.fn("InternetGateway.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { desired, previous } = yield* Effect.all({
          desired: prepare(node),
          previous: prepare(current),
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );

        const observed = yield* lifecycle.readForUpdate(current);

        const tags = tagPolicy.reconcile(
          observed.InternetGatewayId,
          desired,
          previous,
        );

        yield* tags.apply(observed);

        const observations = yield* lifecycle.observeUpdate(
          node,
          current.outputs,
        );

        return yield* observations.pipe(
          Stream.filterEffect(({ outputs }) => tags.confirmed(outputs)),
          lifecycle.confirmUpdate,
        );
      });

      /**
       * The destroy service method can remove the gateway after its VPC
       * attachment is gone. EC2 rejects deletion of an attached gateway.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (DeleteInternetGateway)
       */
      const destroy = lifecycle.remove(({ identity: id }) =>
        ec2
          .deleteInternetGateway(id)
          .pipe(Effect.catchIf(missingGateway, () => Effect.void)),
      );

      const execute = Effect.fn("ResourceLifecycle.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: read,
            Update: update,
            Destroy: destroy,
          }),
        ),
      );

      return { create, read, update, destroy, execute };
    }),
  },
) {
  static readonly layer = Layer.effect(
    InternetGatewayPolicy,
    InternetGatewayPolicy.make,
  );
}
