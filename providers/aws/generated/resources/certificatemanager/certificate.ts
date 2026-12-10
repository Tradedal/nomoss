// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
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

interface DomainValidationOption {
  readonly DomainName: string;
  readonly ValidationDomain?: string;
  readonly HostedZoneId?: string;
}
const DomainValidationOption = Schema.Struct({
  DomainName: Schema.String,
  ValidationDomain: Schema.optionalKey(Schema.String),
  HostedZoneId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DomainValidationOption" });
interface Tag {
  readonly Value: string;
  readonly Key: string;
}
const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });
interface ResourceInputProperties {
  readonly CertificateAuthorityArn?: string;
  readonly CertificateExport?: string;
  readonly DomainValidationOptions?: globalThis.ReadonlyArray<DomainValidationOption>;
  readonly CertificateTransparencyLoggingPreference?: string;
  readonly DomainName: string;
  readonly ValidationMethod?: string;
  readonly SubjectAlternativeNames?: globalThis.ReadonlyArray<string>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly KeyAlgorithm?: string;
}
const ResourceInputProperties = Schema.Struct({
  CertificateAuthorityArn: Schema.optionalKey(Schema.String),
  CertificateExport: Schema.optionalKey(Schema.String),
  DomainValidationOptions: Schema.optionalKey(
    Schema.Array(DomainValidationOption).check(
      Schema.isUnique().annotate({ expected: "an array with unique items" }),
    ),
  ),
  CertificateTransparencyLoggingPreference: Schema.optionalKey(Schema.String),
  DomainName: Schema.String,
  ValidationMethod: Schema.optionalKey(Schema.String),
  SubjectAlternativeNames: Schema.optionalKey(
    Schema.Array(Schema.String).check(
      Schema.isUnique().annotate({ expected: "an array with unique items" }),
    ),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  KeyAlgorithm: Schema.optionalKey(Schema.String),
});
export type AWSCertificateProps = ResourceInputProperties;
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
export interface AWSCertificateOutputs {
  readonly Id?: string;
}
export const AWSCertificateOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});
export type AWSCertificateRequest = ResourceInputProperties;
export const AWSCertificateRequestSchema = ResourceInputProperties;
/**
 * The AWSCertificateRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSCertificateRelationshipIssues = [];
export const AWSCertificateResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("certificatemanager"),
  resource: Schema.Literal("certificate"),
});
/**
 * The AWSCertificateResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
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
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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
/**
 * The AWSCertificate resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSCertificate = Effect.fn("AWSCertificate")(function* (input: {
  logicalId: string;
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
