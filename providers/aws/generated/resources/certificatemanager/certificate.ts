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

const DomainValidationOption = Schema.Struct({
  DomainName: Schema.String,
  ValidationDomain: Schema.optionalKey(Schema.String),
  HostedZoneId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DomainValidationOption" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  CertificateAuthorityArn: Schema.optionalKey(Schema.String),
  CertificateExport: Schema.optionalKey(Schema.String),
  DomainValidationOptions: Schema.optionalKey(
    Schema.Array(DomainValidationOption).check(Schema.isUnique()),
  ),
  CertificateTransparencyLoggingPreference: Schema.optionalKey(Schema.String),
  DomainName: Schema.String,
  ValidationMethod: Schema.optionalKey(Schema.String),
  SubjectAlternativeNames: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isUnique()),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  KeyAlgorithm: Schema.optionalKey(Schema.String),
});

export type AWSCertificateProps = typeof AWSCertificatePropsSchema.Type;

export const AWSCertificateResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "certificatemanager",
    resource: "certificate",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["SubjectAlternativeNames"],
        ["DomainValidationOptions"],
        ["ValidationMethod"],
        ["KeyAlgorithm"],
        ["DomainName"],
        ["CertificateAuthorityArn"],
        ["CertificateExport"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  },
);

export const AWSCertificatePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCertificateResourceSchema,
);

export type AWSCertificateOutputs = typeof AWSCertificateOutputsSchema.Type;

export const AWSCertificateOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSCertificateRequest = typeof AWSCertificateRequestSchema.Type;

export const AWSCertificateRequestSchema = ResourceInputProperties;

/**
 * The AWSCertificateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCertificateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("certificatemanager"),
  resource: Schema.tag("certificate"),
});

/**
 * The AWSCertificateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCertificateResource<
  Props = AWSCertificateProps,
> extends ResourceDeclaration<
  typeof AWSCertificateResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSCertificateOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCertificateOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCertificateOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCertificateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCertificateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCertificateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCertificateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCertificateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCertificateResource(fields);
}

/**
 * The AWSCertificate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCertificate = Effect.fn("AWSCertificate")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCertificateProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSCertificatePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCertificateResourceTypeSchema,
    {
      propsSchema: AWSCertificatePropsSchema,
      requestSchema: AWSCertificateRequestSchema,
      outputsSchema: AWSCertificateOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCertificateResource = createAWSCertificateDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
