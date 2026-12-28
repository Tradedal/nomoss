import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import {
  CreateNetworkAclRequest,
  type Filter,
  Tag,
} from "@nomoss/aws-sdk/ec2/schemas";
import { Context, Effect, Layer, Option, Schema, Stream, Struct } from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSNetworkAclRequestSchema } from "../../generated/resources/ec2/networkacl.js";
import { makeEc2CreateAttempt } from "./createAttempt.js";
import { ec2ResourceTags } from "./resourceTags.js";

const identity = Schema.Struct({
  Id: Schema.NonEmptyString.pipe(Schema.brand("AwsNetworkAclId")),
});

const observation = identity.pipe(
  Schema.fieldsAssign({
    Tags: Schema.optionalKey(Schema.Array(Schema.toType(Tag))),
  }),
);

/**
 * EC2 returns rules and subnet assignments on their parent ACL. Filters
 * let a read distinguish an absent ACL from a failed request without
 * interpreting a service error as evidence of deletion.
 *
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (DescribeNetworkAclsRequest.Filters)
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (runHead)
 */
export const ec2NetworkAcls = Effect.gen(function* () {
  const ec2 = yield* makeEC2Client;

  const find = (Filters: ReadonlyArray<Filter>) =>
    ec2.describeNetworkAclsPages({ Filters }).pipe(
      Stream.flatMap(({ NetworkAcls }) =>
        Stream.fromIterable(NetworkAcls ?? []),
      ),
      Stream.runHead,
    );

  const byId = (id: string) =>
    find([{ Name: "network-acl-id", Values: [id] }]).pipe(
      Effect.filterOrFail(
        (found) => !Option.exists(found, (acl) => acl.NetworkAclId !== id),
        (found) =>
          new ResourceIdentityMismatch({
            property: "NetworkAclId",
            expected: id,
            actual: Option.getOrUndefined(found)?.NetworkAclId ?? null,
          }),
      ),
    );

  return { byId, find };
});

/**
 * The VPC owns its default ACL. A stack can change the tags on a custom
 * ACL without taking ownership of rules or subnets added separately.
 *
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateNetworkAclRequest.ClientToken and DeleteNetworkAcl)
 * @see ../../../../src/core/resource/resourceLifecycle.ts (direct)
 */
export class NetworkAclPolicy extends Context.Service<NetworkAclPolicy>()(
  "@nomoss/aws-provider/management/ec2/networkAcl/NetworkAclPolicy",
  {
    make: Effect.gen(function* () {
      const ec2 = yield* makeEC2Client;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const acls = yield* ec2NetworkAcls;
      const tags = yield* ec2ResourceTags("network-acl");
      const attempt = yield* makeEc2CreateAttempt;

      const declared = (node: ResourceNode) =>
        model.decodeProps(node, AWSNetworkAclRequestSchema);

      const lookup = ({ Id }: typeof identity.Type) =>
        acls.byId(Id).pipe(
          Effect.flatMap((found) =>
            found.pipe(
              Option.map((acl) =>
                Schema.decodeEffect(observation)({ Id, Tags: acl.Tags ?? [] }),
              ),
              Effect.transposeOption,
            ),
          ),
        );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: ({ Id }) => ({ Id }),
        },
        "2 minutes",
      );

      const prepare = Effect.fnUntraced(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const { VpcId, Tags } = yield* declared(node);
        const owned = yield* tags.prepare(Tags ?? []);
        const previous = yield* update.pipe(
          Option.map(({ current }) =>
            declared(current).pipe(
              Effect.flatMap(({ Tags }) => tags.prepare(Tags ?? [])),
            ),
          ),
          Effect.transposeOption,
          Effect.map(Option.getOrUndefined),
        );
        const request = yield* Schema.decodeEffect(
          Schema.toType(CreateNetworkAclRequest),
        )(Struct.assign({ VpcId }, tags.specifications(owned)));
        const changes = (id: string) => tags.reconcile(id, owned, previous);

        return { node, request, changes };
      });

      return lifecycle.direct({
        checkpoint: identity,
        prepare,
        create: Effect.fnUntraced(function* ({ node, request }) {
          const creation = yield* attempt(node, request);

          yield* creation.record;

          const { NetworkAcl } = yield* ec2.createNetworkAcl({
            ...request,
            ClientToken: creation.token,
          });

          return yield* Schema.decodeUnknownEffect(identity)({
            Id: NetworkAcl?.NetworkAclId,
          });
        }),
        matches: ({ changes }, seen) => changes(seen.Id).matches(seen),
        update: ({ changes }, seen) => changes(seen.Id).apply(seen),
        destroy: ({ Id }) => ec2.deleteNetworkAcl({ NetworkAclId: Id }),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(NetworkAclPolicy, NetworkAclPolicy.make);
}
