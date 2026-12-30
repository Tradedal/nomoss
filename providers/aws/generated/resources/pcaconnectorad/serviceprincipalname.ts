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
  new globalThis.RegExp(
    "^arn:[\\w-]+:pca-connector-ad:[\\w-]+:[0-9]+:connector(\\/[\\w-]+)$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[\\w-]+:pca-connector-ad:[\\w-]+:[0-9]+:directory-registration(\\/[\\w-]+)$",
    "u",
  ),
);

const ResourceInputProperties = Schema.Struct({
  ConnectorArn: Schema.String.check(
    Schema.isMinCodePoints(5),
    Schema.isMaxCodePoints(200),
    resourcePattern_1,
  ),
  DirectoryRegistrationArn: Schema.String.check(
    Schema.isMinCodePoints(5),
    Schema.isMaxCodePoints(200),
    resourcePattern_2,
  ),
});

export type AWSServicePrincipalNameProps =
  typeof AWSServicePrincipalNamePropsSchema.Type;

export const AWSServicePrincipalNameResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "pcaconnectorad",
    resource: "serviceprincipalname",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ConnectorArn"], ["DirectoryRegistrationArn"]],
    },
    primaryIdentifier: [
      "/properties/ConnectorArn",
      "/properties/DirectoryRegistrationArn",
    ],
  });

export const AWSServicePrincipalNamePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSServicePrincipalNameResourceSchema,
);

export type AWSServicePrincipalNameOutputs =
  typeof AWSServicePrincipalNameOutputsSchema.Type;

export const AWSServicePrincipalNameOutputsSchema = Schema.Struct({
  ConnectorArn: Schema.String.check(
    Schema.isMinCodePoints(5),
    Schema.isMaxCodePoints(200),
    resourcePattern_1,
  ),
  DirectoryRegistrationArn: Schema.String.check(
    Schema.isMinCodePoints(5),
    Schema.isMaxCodePoints(200),
    resourcePattern_2,
  ),
});

export type AWSServicePrincipalNameRequest =
  typeof AWSServicePrincipalNameRequestSchema.Type;

export const AWSServicePrincipalNameRequestSchema = ResourceInputProperties;

/**
 * The AWSServicePrincipalNameResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSServicePrincipalNameResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("pcaconnectorad"),
  resource: Schema.tag("serviceprincipalname"),
});

/**
 * The AWSServicePrincipalNameResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSServicePrincipalNameResource<
  Props = AWSServicePrincipalNameProps,
> extends ResourceDeclaration<
  typeof AWSServicePrincipalNameResourceTypeSchema.Type,
  Props
> {
  /**
   * The ConnectorArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConnectorArn() {
    return this.readOutput(
      "ConnectorArn",
      AWSServicePrincipalNameOutputsSchema.fields.ConnectorArn,
    );
  }
  /**
   * The DirectoryRegistrationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DirectoryRegistrationArn() {
    return this.readOutput(
      "DirectoryRegistrationArn",
      AWSServicePrincipalNameOutputsSchema.fields.DirectoryRegistrationArn,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSServicePrincipalNameOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSServicePrincipalNameOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSServicePrincipalNameDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSServicePrincipalNameDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSServicePrincipalNameResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSServicePrincipalNameResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSServicePrincipalNameResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSServicePrincipalNameResource(fields);
}

/**
 * The AWSServicePrincipalName function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSServicePrincipalName = Effect.fn("AWSServicePrincipalName")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSServicePrincipalNameProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSServicePrincipalNamePropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSServicePrincipalNameResourceTypeSchema,
      {
        propsSchema: AWSServicePrincipalNamePropsSchema,
        requestSchema: AWSServicePrincipalNameRequestSchema,
        outputsSchema: AWSServicePrincipalNameOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSServicePrincipalNameResource =
      createAWSServicePrincipalNameDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
