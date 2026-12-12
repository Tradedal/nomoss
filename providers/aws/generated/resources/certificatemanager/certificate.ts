// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

export const AWSCertificateResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("certificatemanager"),
  resource: Schema.Literal("certificate"),
});

/**
 * The AWSCertificateResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSCertificateResource<
  Props = AWSCertificateProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "certificatemanager";
  readonly resource: "certificate";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "certificatemanager",
        resource: "certificate",
      },
    });
  }
  /**
   * The Id getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Id(): Required<AWSCertificateOutputs>["Id"] {
    const value: Required<AWSCertificateOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSCertificateOutputsSchema.fields.Id),
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSCertificateOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSCertificateOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSCertificateDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSCertificateDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCertificateResource<Props> {
  const resource: AWSCertificateResource<Props> =
    new AWSCertificateResource<Props>(key, props, binding);
  return resource;
}

export const AWSCertificate = Effect.fn("AWSCertificate")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSCertificateProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSCertificatePropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSCertificateResourceTypeSchema, {
    propsSchema: AWSCertificatePropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSCertificateRequestSchema,
    outputsSchema: AWSCertificateOutputsSchema,
    props,
  });
  const resource: AWSCertificateResource = createAWSCertificateDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
