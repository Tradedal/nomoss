import {
  Context,
  Data,
  Duration,
  Effect,
  Layer,
  LayerMap,
  Option,
  Record,
} from "effect";
import {
  ResourceModel,
  type ResourceSchemaAnnotation,
} from "nomoss/core/resource/model";
import { ResourceCommandPolicy } from "nomoss/core/resource/resourceCommandPolicy";
import {
  providerCommandPolicyTag,
  ResourceCommandPolicyResolver,
  resourceCommandPolicy,
} from "nomoss/providers/commands";
import { awsManagementCatalog } from "../generated/managementRegistry.js";

type AwsManagementEntry =
  (typeof awsManagementCatalog)[keyof typeof awsManagementCatalog];

class AwsPolicyModuleLoadFailed extends Data.TaggedError(
  "AwsPolicyModuleLoadFailed",
)<{
  readonly resourceType: AwsManagementEntry["resourceType"];
  readonly cause: unknown;
}> {
  override get message() {
    const { service, resource } = this.resourceType;

    return `Cannot load the AWS command policy for ${service}:${resource}: ${String(this.cause)}`;
  }
}

/**
 * The awsResourcePolicyResolverLayer function lets a stack manage a saved
 * resource after its declaration disappears. The first command for a type
 * imports and initializes its policy for the application scope. A missing
 * entry or a failed import stops the command before it contacts AWS.
 *
 * @see ../../../docs/development/effect-native-development.md (Resolve management by resource type)
 * @see ../../../refs/effect/packages/effect/src/LayerMap.ts (make and contextEffect)
 * @see ../../../refs/effect/packages/effect/src/Layer.ts (unwrap)
 */
const awsResourcePolicyResolverLayer = (
  catalog: Readonly<Record<string, AwsManagementEntry>>,
) =>
  Layer.effect(
    ResourceCommandPolicyResolver,
    Effect.gen(function* () {
      const policies = yield* LayerMap.make(
        ({ resourceType, load }: AwsManagementEntry) =>
          Layer.unwrap(
            Effect.tryPromise({
              try: (): Promise<Awaited<ReturnType<typeof load>>> => load(),
              catch: (cause) =>
                new AwsPolicyModuleLoadFailed({ resourceType, cause }),
            }).pipe(
              Effect.withSpan("AwsResourcePolicies.load", {
                attributes: {
                  "nomoss.resource.provider": resourceType.provider,
                  "nomoss.resource.service": resourceType.service,
                  "nomoss.resource.type": resourceType.resource,
                },
              }),
              Effect.map(({ schema, outputsSchema, policy }) =>
                Layer.effect(
                  ResourceCommandPolicy,
                  Effect.gen(function* () {
                    const { execute } = yield* policy;
                    const model = yield* ResourceModel;

                    yield* model.registerOutputsSchema(schema, outputsSchema);

                    return resourceCommandPolicy(execute);
                  }),
                ).pipe(Layer.provide([policy.layer])),
              ),
            ),
          ),
        { idleTimeToLive: Duration.infinity },
      );

      const resolve = (schema: ResourceSchemaAnnotation) =>
        Record.get(catalog, providerCommandPolicyTag(schema).key).pipe(
          Option.map((entry) =>
            policies
              .contextEffect(entry)
              .pipe(
                Effect.scoped,
                Effect.map(Context.get(ResourceCommandPolicy)),
              ),
          ),
          Effect.transposeOption,
        );

      return { resolve };
    }),
  );

/**
 * The AWS provider can make a policy available to every stack because the
 * generated catalog pairs the policy with the resource declaration its own
 * module imports. Adding a resource policy requires no change to the runtime.
 */
export const awsResourcePoliciesLayer =
  awsResourcePolicyResolverLayer(awsManagementCatalog);
