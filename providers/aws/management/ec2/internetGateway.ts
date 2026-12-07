import { makeEC2Client } from "@nomoss/aws/ec2";
import type { InternetGateway } from "@nomoss/aws/ec2/schemas";
import { Array as Arr, Effect, Option, Schema, Struct } from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { reconcileResourceEntries } from "nomoss/core/resource/resourceEntries";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import {
  AWSInternetGatewayOutputsSchema,
  AWSInternetGatewayRequestSchema,
  AWSInternetGatewayResourceSchema,
} from "../../generated/resources/ec2/internetgateway.js";
import { ec2ResourceTags, ec2TagSpecifications } from "./resourceTags.js";

/** The identity schema retains the gateway ID after the declaration is removed. */
const identity = Schema.Struct({
  InternetGatewayId: Schema.NonEmptyString.pipe(
    Schema.brand("AwsInternetGatewayId"),
  ),
});

const missingGateway = Schema.is(
  Schema.TaggedStruct("AwsServiceError", {
    code: Schema.Literal("InvalidInternetGatewayID.NotFound"),
  }),
);

/**
 * The makeInternetGatewayManagement policy lets a stack own a gateway
 * independently of its VPC attachment. AWS requires the attachment to be
 * removed before the gateway can be deleted.
 *
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateInternetGateway and DeleteInternetGateway)
 */
export const makeInternetGatewayManagement = Effect.gen(function* () {
  const ec2 = yield* makeEC2Client;
  const model = yield* ResourceModel;
  const tags = ec2ResourceTags(
    ec2,
    AWSInternetGatewayRequestSchema.fields.Tags.schema.value,
  );

  yield* model.registerOutputsSchema(
    AWSInternetGatewayResourceSchema,
    AWSInternetGatewayOutputsSchema,
  );

  const read = ({ InternetGatewayId }: typeof identity.Type) =>
    ec2
      .describeInternetGateways({ InternetGatewayIds: [InternetGatewayId] })
      .pipe(
        Effect.map(({ InternetGateways }) => Arr.head(InternetGateways ?? [])),
        Effect.catchIf(missingGateway, () =>
          Effect.succeed(Option.none<InternetGateway>()),
        ),
      );

  const lifecycle = yield* ResourceLifecycle.make(
    {
      identity,
      lookup: (id) =>
        read(id).pipe(
          Effect.flatMap((gateway) =>
            Option.map(gateway, Schema.decodeUnknownEffect(identity)).pipe(
              Effect.transposeOption,
            ),
          ),
        ),
    },
    "2 minutes",
  );

  const prepare = (node: ResourceNode) =>
    model
      .decodeProps(node, AWSInternetGatewayRequestSchema)
      .pipe(Effect.flatMap(({ Tags }) => tags.prepare(Tags ?? [])));

  /**
   * The submit helper sends tags with creation so the gateway has the declared
   * tags from the time AWS assigns its ID.
   *
   * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateInternetGatewayRequest.TagSpecifications)
   */
  const submit = Effect.fn("InternetGateway.submit")(function* (
    node: ResourceNode,
  ) {
    const desired = yield* prepare(node);
    const { InternetGateway } = yield* ec2.createInternetGateway(
      ec2TagSpecifications("internet-gateway", desired),
    );

    return yield* Schema.decodeUnknownEffect(identity)(InternetGateway);
  });

  const tagPolicy = (id: typeof identity.Type) =>
    Struct.assign(tags.forResource(id.InternetGatewayId), {
      read: read(id).pipe(tags.readTags),
    });

  return ResourceLifecycle.execute(
    ResourceLifecycle.commands({
      Create: lifecycle.create(submit, {
        checkpoint: identity,
        configure: (node, id) =>
          prepare(node).pipe(
            Effect.flatMap((desired) =>
              reconcileResourceEntries(desired, {}, tagPolicy(id)),
            ),
          ),
      }),
      Read: (command) => lifecycle.observe(command),
      Update: Effect.fnUntraced(function* ({ node, current }: ResourceUpdate) {
        const { desired, previous } = yield* Effect.all({
          desired: prepare(node),
          previous: prepare(current),
        });

        const observed = yield* lifecycle.readForUpdate(current);

        const accepts = yield* reconcileResourceEntries(
          desired,
          previous,
          tagPolicy(observed),
        );

        return yield* lifecycle.confirmUpdate(node, current.outputs, accepts);
      }),
      Destroy: lifecycle.remove(({ identity: id }) =>
        ec2
          .deleteInternetGateway(id)
          .pipe(Effect.catchIf(missingGateway, () => Effect.void)),
      ),
    }),
  );
});
