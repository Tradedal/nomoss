import { makeApiGatewayV2Client } from "@nomoss/aws-sdk/apigatewayv2";
import {
  CreateVpcLinkRequest,
  GetVpcLinkResponseContent,
  UpdateVpcLinkRequest,
} from "@nomoss/aws-sdk/apigatewayv2/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  Effect,
  Equal,
  HashSet,
  Layer,
  Option,
  Schema,
  Stream,
} from "effect";
import {
  ResourceIdentityMismatch,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceUpdateRejected } from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSVpcLinkOutputsSchema } from "../../generated/resources/apigatewayv2/vpclink.js";
import { resourceRequest, resourceResponse } from "../resourceRequest.js";
import { GatewayTags } from "./tags.js";

const missing = AwsServiceError.hasCode("NotFoundException");
const identity = AWSVpcLinkOutputsSchema.pipe(
  Schema.fieldsAssign({
    VpcLinkId: Schema.NonEmptyString.pipe(
      Schema.brand("AwsApiGatewayV2VpcLinkId"),
    ),
  }),
);
const observation = identity.pipe(
  Schema.fieldsAssign({
    link: Schema.optionalKey(Schema.toType(GetVpcLinkResponseContent)),
  }),
);
const decodeReply = resourceResponse(GetVpcLinkResponseContent, observation);
const observe = (link: GetVpcLinkResponseContent) =>
  decodeReply(link, { link });
const decode = Schema.decodeUnknownEffect(
  resourceRequest(CreateVpcLinkRequest),
);
const prepare = (node: ResourceNode) => decode(node.props);
const sameIds = (
  expected: ReadonlyArray<string>,
  actual: ReadonlyArray<string>,
) => Equal.equals(HashSet.fromIterable(expected), HashSet.fromIterable(actual));

const configured = (
  desired: CreateVpcLinkRequest,
  current: typeof observation.Type,
) =>
  current.link?.vpcLinkStatus === "AVAILABLE" &&
  current.link.name === desired.name &&
  sameIds(desired.subnetIds, current.link.subnetIds ?? []) &&
  (desired.securityGroupIds === undefined ||
    sameIds(desired.securityGroupIds, current.link.securityGroupIds ?? []));

class GatewayVpcLinkFailed extends Data.TaggedError("GatewayVpcLinkFailed")<{
  readonly message: string;
}> {}

/**
 * A private integration can use a VPC link after AWS provisions its
 * network interfaces and reports AVAILABLE. A failed link stays in saved
 * state so teardown can still remove it by ID.
 *
 * @see ../../../../refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (GetVpcLink and VpcLinkStatus)
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (filterEffect)
 */
export class GatewayVpcLinkPolicy extends Context.Service<GatewayVpcLinkPolicy>()(
  "@nomoss/aws-provider/management/apigatewayv2/vpcLink/GatewayVpcLinkPolicy",
  {
    make: Effect.gen(function* () {
      const gateway = yield* makeApiGatewayV2Client;
      const resources = yield* ResourceLifecycle;
      const tags = yield* GatewayTags;

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: (saved) =>
            gateway.getVpcLink(saved).pipe(
              Effect.flatMap(observe),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          projectOutputs: ({ VpcLinkId }) => ({ VpcLinkId }),
          ownership: {
            matches: (saved, seen) => saved.VpcLinkId === seen.VpcLinkId,
            onMismatch: ({ VpcLinkId }) =>
              new ResourceIdentityMismatch({
                property: "VpcLinkId",
                expected: VpcLinkId,
                actual: null,
              }),
          },
          confirmationFailure: ({ VpcLinkId, link }) =>
            Option.liftPredicate(
              link,
              (link) => link?.vpcLinkStatus === "FAILED",
            ).pipe(
              Option.map(
                (failed) =>
                  new GatewayVpcLinkFailed({
                    message: `VPC link ${VpcLinkId} failed: ${failed?.vpcLinkStatusMessage ?? "AWS supplied no details"}`,
                  }),
              ),
            ),
        },
        "10 minutes",
      );

      const create = Effect.fn("GatewayVpcLink.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);
        const tagging = yield* tags.plan(desired.tags);

        const { observed } = yield* lifecycle.create(
          node,
          gateway.createVpcLink(desired).pipe(Effect.flatMap(observe)),
          {
            checkpoint: observation,
            matches: (_, seen) =>
              configured(desired, seen) && tagging.matches(seen.link?.tags),
          },
        );

        return lifecycle.created(observed);
      });

      const update = Effect.fn("GatewayVpcLink.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { desired, previous } = yield* Effect.all({
          desired: prepare(node),
          previous: prepare(current),
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );
        const live = yield* lifecycle.readForUpdate(current);
        const { VpcLinkId } = live;

        yield* Schema.decodeEffect(UpdateVpcLinkRequest)({
          VpcLinkId,
          name: desired.name,
        }).pipe(
          Effect.flatMap(gateway.updateVpcLink),
          Effect.when(Effect.succeed(desired.name !== live.link?.name)),
        );
        const { confirm } = yield* tags.reconcileRegional(
          `/vpclinks/${VpcLinkId}`,
          desired.tags,
          previous.tags,
        );
        const observations = yield* lifecycle.observeUpdate(
          node,
          current.outputs,
        );

        return yield* observations.pipe(
          Stream.filter(({ outputs }) => configured(desired, outputs)),
          Stream.filterEffect(confirm),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(({ identity }) =>
        gateway
          .deleteVpcLink(identity)
          .pipe(Effect.catchIf(missing, () => Effect.void)),
      );
      const execute = Effect.fn("ResourceLifecycle.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: lifecycle.observe,
            Update: update,
            Destroy: destroy,
          }),
        ),
      );

      return { execute };
    }),
  },
) {
  static readonly layer = Layer.effect(
    GatewayVpcLinkPolicy,
    GatewayVpcLinkPolicy.make,
  ).pipe(Layer.provide(GatewayTags.layer));
}
