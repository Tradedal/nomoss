// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{12}\\/[a-zA-Z0-9-]{1,32}$", "u"),
);

const ResourceInputProperties = Schema.Struct({
  AdminAccountId: Schema.String.annotate({
    description:
      "The AWS-account identifier of the account to designate as the Security Hub CSPM administrator account.",
  }).check(resourcePattern_1),
});

export type AWSDelegatedAdminProps = typeof AWSDelegatedAdminPropsSchema.Type;

export const AWSDelegatedAdminResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "securityhub",
    resource: "delegatedadmin",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AdminAccountId"]],
    },
    primaryIdentifier: ["/properties/DelegatedAdminIdentifier"],
  });

export const AWSDelegatedAdminPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDelegatedAdminResourceSchema,
);

export type AWSDelegatedAdminOutputs =
  typeof AWSDelegatedAdminOutputsSchema.Type;

export const AWSDelegatedAdminOutputsSchema = Schema.Struct({
  DelegatedAdminIdentifier: Schema.optionalKey(
    Schema.String.annotate({ description: "" }).check(resourcePattern_2),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLE_IN_PROGRESS"]).annotate({
      description: "",
    }),
  ),
});

export type AWSDelegatedAdminRequest =
  typeof AWSDelegatedAdminRequestSchema.Type;

export const AWSDelegatedAdminRequestSchema = ResourceInputProperties;

/**
 * The AWSDelegatedAdminResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDelegatedAdminResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("securityhub"),
  resource: Schema.tag("delegatedadmin"),
});

/**
 * The AWSDelegatedAdminResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDelegatedAdminResource<
  Props = AWSDelegatedAdminProps,
> extends ResourceDeclaration<
  typeof AWSDelegatedAdminResourceTypeSchema.Type,
  Props
> {
  /**
   * The DelegatedAdminIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DelegatedAdminIdentifier() {
    return this.readOutput(
      "DelegatedAdminIdentifier",
      Schema.requiredKey(
        AWSDelegatedAdminOutputsSchema.fields.DelegatedAdminIdentifier,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSDelegatedAdminOutputsSchema.fields.Status),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDelegatedAdminOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDelegatedAdminOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDelegatedAdminDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDelegatedAdminDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDelegatedAdminResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDelegatedAdminResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDelegatedAdminResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDelegatedAdminResource(fields);
}

/**
 * The AWSDelegatedAdmin function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDelegatedAdmin = Effect.fn("AWSDelegatedAdmin")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDelegatedAdminProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDelegatedAdminPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDelegatedAdminResourceTypeSchema,
      {
        propsSchema: AWSDelegatedAdminPropsSchema,
        requestSchema: AWSDelegatedAdminRequestSchema,
        outputsSchema: AWSDelegatedAdminOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDelegatedAdminResource =
      createAWSDelegatedAdminDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
