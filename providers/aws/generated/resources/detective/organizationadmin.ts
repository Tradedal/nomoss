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
  new globalThis.RegExp("[0-9]{12}", "u"),
);

const ResourceInputProperties = Schema.Struct({
  AccountId: Schema.String.annotate({
    description:
      "The account ID of the account that should be registered as your Organization's delegated administrator for Detective",
  }).check(resourcePattern_1),
});

export type AWSOrganizationAdminProps =
  typeof AWSOrganizationAdminPropsSchema.Type;

export const AWSOrganizationAdminResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "detective",
    resource: "organizationadmin",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AccountId"]],
    },
    primaryIdentifier: ["/properties/AccountId"],
  });

export const AWSOrganizationAdminPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSOrganizationAdminResourceSchema,
);

export type AWSOrganizationAdminOutputs =
  typeof AWSOrganizationAdminOutputsSchema.Type;

export const AWSOrganizationAdminOutputsSchema = Schema.Struct({
  GraphArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The Detective graph ARN" }),
  ),
  AccountId: Schema.String.annotate({
    description:
      "The account ID of the account that should be registered as your Organization's delegated administrator for Detective",
  }).check(resourcePattern_1),
});

export type AWSOrganizationAdminRequest =
  typeof AWSOrganizationAdminRequestSchema.Type;

export const AWSOrganizationAdminRequestSchema = ResourceInputProperties;

/**
 * The AWSOrganizationAdminResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSOrganizationAdminResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("detective"),
  resource: Schema.tag("organizationadmin"),
});

/**
 * The AWSOrganizationAdminResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSOrganizationAdminResource<
  Props = AWSOrganizationAdminProps,
> extends ResourceDeclaration<
  typeof AWSOrganizationAdminResourceTypeSchema.Type,
  Props
> {
  /**
   * The GraphArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GraphArn() {
    return this.readOutput(
      "GraphArn",
      Schema.requiredKey(AWSOrganizationAdminOutputsSchema.fields.GraphArn),
    );
  }
  /**
   * The AccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountId() {
    return this.readOutput(
      "AccountId",
      AWSOrganizationAdminOutputsSchema.fields.AccountId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSOrganizationAdminOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSOrganizationAdminOutputsSchema.fields, name);
  }
}

/**
 * The createAWSOrganizationAdminDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSOrganizationAdminDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSOrganizationAdminResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSOrganizationAdminResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSOrganizationAdminResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSOrganizationAdminResource(fields);
}

/**
 * The AWSOrganizationAdmin function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSOrganizationAdmin = Effect.fn("AWSOrganizationAdmin")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSOrganizationAdminProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSOrganizationAdminPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSOrganizationAdminResourceTypeSchema,
      {
        propsSchema: AWSOrganizationAdminPropsSchema,
        requestSchema: AWSOrganizationAdminRequestSchema,
        outputsSchema: AWSOrganizationAdminOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSOrganizationAdminResource =
      createAWSOrganizationAdminDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
