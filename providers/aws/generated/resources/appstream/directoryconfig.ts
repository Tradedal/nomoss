// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const ServiceAccountCredentials = Schema.Struct({
  AccountName: Schema.String,
  AccountPassword: Schema.String,
}).annotate({ identifier: "ServiceAccountCredentials" });

const CertificateBasedAuthProperties = Schema.Struct({
  Status: Schema.optionalKey(Schema.String),
  CertificateAuthorityArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CertificateBasedAuthProperties" });

const ResourceInputProperties = Schema.Struct({
  OrganizationalUnitDistinguishedNames: Schema.Array(Schema.String),
  ServiceAccountCredentials: ServiceAccountCredentials,
  DirectoryName: Schema.String,
  CertificateBasedAuthProperties: Schema.optionalKey(
    CertificateBasedAuthProperties,
  ),
});

export type AWSDirectoryConfigProps = typeof AWSDirectoryConfigPropsSchema.Type;

export const AWSDirectoryConfigResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "appstream",
    resource: "directoryconfig",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DirectoryName"]],
    },
    primaryIdentifier: ["/properties/DirectoryName"],
  });

export const AWSDirectoryConfigPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDirectoryConfigResourceSchema,
);

export type AWSDirectoryConfigOutputs =
  typeof AWSDirectoryConfigOutputsSchema.Type;

export const AWSDirectoryConfigOutputsSchema = Schema.Struct({
  DirectoryName: Schema.String,
});

export type AWSDirectoryConfigRequest =
  typeof AWSDirectoryConfigRequestSchema.Type;

export const AWSDirectoryConfigRequestSchema = ResourceInputProperties;

/**
 * The AWSDirectoryConfigResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDirectoryConfigResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appstream"),
  resource: Schema.tag("directoryconfig"),
});

/**
 * The AWSDirectoryConfigResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDirectoryConfigResource<
  Props = AWSDirectoryConfigProps,
> extends ResourceDeclaration<
  typeof AWSDirectoryConfigResourceTypeSchema.Type,
  Props
> {
  /**
   * The DirectoryName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DirectoryName() {
    return this.readOutput(
      "DirectoryName",
      AWSDirectoryConfigOutputsSchema.fields.DirectoryName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDirectoryConfigOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDirectoryConfigOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDirectoryConfigDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDirectoryConfigDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDirectoryConfigResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDirectoryConfigResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDirectoryConfigResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDirectoryConfigResource(fields);
}

/**
 * The AWSDirectoryConfig function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDirectoryConfig = Effect.fn("AWSDirectoryConfig")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDirectoryConfigProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDirectoryConfigPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDirectoryConfigResourceTypeSchema,
      {
        propsSchema: AWSDirectoryConfigPropsSchema,
        requestSchema: AWSDirectoryConfigRequestSchema,
        outputsSchema: AWSDirectoryConfigOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDirectoryConfigResource =
      createAWSDirectoryConfigDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
