import { makeOrganizationsClient } from "@nomoss/aws-sdk/organizations";
import { Tag } from "@nomoss/aws-sdk/organizations/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Context, Data, Effect, Layer, Option, Schema, Struct } from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import {
  AWSResourcePolicyOutputsSchema,
  AWSResourcePolicyRequestSchema,
} from "../../generated/resources/organizations/resourcepolicy.js";
import { organizationPolicyDocument as document } from "./document.js";
import { organizationTags } from "./tags.js";

const fields = AWSResourcePolicyOutputsSchema.fields;
const identity = Schema.Struct({
  Id: Schema.requiredKey(fields.Id).pipe(
    Schema.brand("AwsOrganizationsResourcePolicyId"),
  ),
});

const snapshot = identity.mapFields(
  Struct.assign({
    Arn: fields.Arn,
    Content: Schema.optionalKey(Schema.JsonObject),
    confirmed: Schema.optionalKey(Schema.Boolean),
    Tags: Schema.optionalKey(Schema.Array(Tag)),
  }),
);

class ResourcePolicyChangeRejected extends Data.TaggedError(
  "ResourcePolicyChangeRejected",
)<{ readonly message: string }> {}

const conflict = () =>
  new ResourcePolicyChangeRejected({
    message:
      "The organization's resource policy differs from the stack's saved identity or document.",
  });

/**
 * ResourcePolicyManagement checks the saved document before it changes the
 * organization's delegated permissions. PutResourcePolicy can overwrite a
 * policy without a policy ID, and DeleteResourcePolicy also takes no ID.
 *
 * @see ../../../../refs/aws-api-models/models/organizations/service/2016-11-28/organizations-2016-11-28.json (DescribeResourcePolicy, PutResourcePolicy and DeleteResourcePolicy)
 */
export class ResourcePolicyManagement extends Context.Service<ResourcePolicyManagement>()(
  "@nomoss/aws-provider/management/organizations/resourcePolicy/ResourcePolicyManagement",
  {
    make: Effect.gen(function* () {
      const aws = yield* makeOrganizationsClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const tags = yield* organizationTags();

      const missing = AwsServiceError.hasCode(
        "ResourcePolicyNotFoundException",
      );
      const decode = Schema.decodeUnknownEffect(snapshot);

      const read = () =>
        aws.describeResourcePolicy({}).pipe(
          Effect.flatMap(({ ResourcePolicy }) =>
            Effect.all({
              key: Schema.decodeUnknownEffect(identity)(
                ResourcePolicy?.ResourcePolicySummary,
              ),
              Content: document.decode(ResourcePolicy?.Content),
            }).pipe(
              Effect.flatMap(({ key, Content }) =>
                tags.list(key.Id).pipe(
                  Effect.flatMap((Tags) =>
                    decode({
                      ...ResourcePolicy?.ResourcePolicySummary,
                      Content,
                      Tags,
                    }),
                  ),
                ),
              ),
            ),
          ),
          Effect.asSome,
          Effect.catchIf(missing, () => Effect.succeedNone),
        );

      const props = (node: ResourceNode) =>
        model.decodeProps(node, AWSResourcePolicyRequestSchema);

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: (_key, node) =>
            Effect.all({
              live: read(),
              expected: props(node).pipe(
                Effect.flatMap(({ Content }) => document.decode(Content)),
              ),
            }).pipe(
              Effect.map(({ live, expected }) =>
                Option.map(
                  live,
                  (seen: typeof snapshot.Type): typeof snapshot.Type => ({
                    ...seen,
                    confirmed:
                      seen.Content !== undefined &&
                      document.equivalent(expected, seen.Content),
                  }),
                ),
              ),
            ),
          projectOutputs: (seen) => Struct.pick(seen, ["Id", "Arn"]),

          ownership: {
            matches: (saved, seen) => saved.Id === seen.Id,
            onMismatch: conflict,
          },
        },
        "2 minutes",
      );

      return lifecycle.direct({
        checkpoint: snapshot,
        verifyRead: true,

        prepare: (node, update) =>
          Effect.gen(function* () {
            const next = yield* props(node);
            const prior = yield* update.pipe(
              Option.map(({ current }) => props(current)),
              Effect.transposeOption,
            );

            const change = yield* tags.reconcile(
              next.Tags,
              Option.getOrUndefined(prior)?.Tags,
            );

            const content = yield* document.decode(next.Content);
            const Content = yield* document.encode(content);

            return {
              request: {
                Content,
                Tags: next.Tags ?? [],
              },
              content,
              change,
            };
          }),

        create: ({ request }) =>
          read().pipe(
            Effect.filterOrFail(Option.isNone, conflict),
            Effect.andThen(aws.putResourcePolicy(request)),
            Effect.flatMap(({ ResourcePolicy }) =>
              decode(ResourcePolicy?.ResourcePolicySummary),
            ),
          ),

        matches: ({ content, change }, seen) =>
          seen.Content !== undefined &&
          document.equivalent(content, seen.Content) &&
          change.matches(seen.Tags ?? []),

        update: ({ request, content, change }, seen) =>
          Effect.succeed(seen).pipe(
            Effect.filterOrFail(
              (actual) =>
                actual.confirmed === true ||
                (actual.Content !== undefined &&
                  document.equivalent(content, actual.Content)),
              conflict,
            ),
            Effect.andThen(
              aws
                .putResourcePolicy({ Content: request.Content })
                .pipe(
                  Effect.when(
                    Effect.succeed(
                      seen.Content === undefined ||
                        !document.equivalent(content, seen.Content),
                    ),
                  ),
                ),
            ),
            Effect.andThen(change.apply(seen.Id, seen.Tags ?? [])),
          ),

        destroy: (_id, seen) =>
          Effect.succeed(seen).pipe(
            Effect.filterOrFail(
              (actual) => actual.confirmed === true,
              conflict,
            ),
            Effect.andThen(aws.deleteResourcePolicy({})),
            Effect.catchIf(missing, () => Effect.void),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    ResourcePolicyManagement,
    ResourcePolicyManagement.make,
  );
}
