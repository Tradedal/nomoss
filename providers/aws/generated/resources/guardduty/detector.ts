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

const CFNS3LogsConfiguration = Schema.Struct({
  Enable: Schema.Boolean,
}).annotate({ identifier: "CFNS3LogsConfiguration" });

const CFNKubernetesAuditLogsConfiguration = Schema.Struct({
  Enable: Schema.Boolean,
}).annotate({ identifier: "CFNKubernetesAuditLogsConfiguration" });

const CFNKubernetesConfiguration = Schema.Struct({
  AuditLogs: CFNKubernetesAuditLogsConfiguration,
}).annotate({ identifier: "CFNKubernetesConfiguration" });

const CFNScanEc2InstanceWithFindingsConfiguration = Schema.Struct({
  EbsVolumes: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "CFNScanEc2InstanceWithFindingsConfiguration" });

const CFNMalwareProtectionConfiguration = Schema.Struct({
  ScanEc2InstanceWithFindings: Schema.optionalKey(
    CFNScanEc2InstanceWithFindingsConfiguration,
  ),
}).annotate({ identifier: "CFNMalwareProtectionConfiguration" });

const CFNDataSourceConfigurations = Schema.Struct({
  S3Logs: Schema.optionalKey(CFNS3LogsConfiguration),
  Kubernetes: Schema.optionalKey(CFNKubernetesConfiguration),
  MalwareProtection: Schema.optionalKey(CFNMalwareProtectionConfiguration),
}).annotate({ identifier: "CFNDataSourceConfigurations" });

const CFNFeatureAdditionalConfiguration = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  Status: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
}).annotate({ identifier: "CFNFeatureAdditionalConfiguration" });

const CFNFeatureConfiguration = Schema.Struct({
  Name: Schema.String.check(Schema.isMaxCodePoints(128)),
  Status: Schema.Literals(["ENABLED", "DISABLED"]),
  AdditionalConfiguration: Schema.optionalKey(
    Schema.Array(CFNFeatureAdditionalConfiguration),
  ),
}).annotate({ identifier: "CFNFeatureConfiguration" });

const TagItem = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "TagItem" });

const ResourceInputProperties = Schema.Struct({
  FindingPublishingFrequency: Schema.optionalKey(Schema.String),
  Enable: Schema.Boolean,
  DataSources: Schema.optionalKey(CFNDataSourceConfigurations),
  Features: Schema.optionalKey(Schema.Array(CFNFeatureConfiguration)),
  Tags: Schema.optionalKey(Schema.Array(TagItem)),
});

export type AWSDetectorProps = typeof AWSDetectorPropsSchema.Type;

export const AWSDetectorResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "guardduty",
  resource: "detector",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Id"],
});

export const AWSDetectorPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDetectorResourceSchema,
);

export type AWSDetectorOutputs = typeof AWSDetectorOutputsSchema.Type;

export const AWSDetectorOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSDetectorRequest = typeof AWSDetectorRequestSchema.Type;

export const AWSDetectorRequestSchema = ResourceInputProperties;

/**
 * The AWSDetectorResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDetectorResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("guardduty"),
  resource: Schema.tag("detector"),
});

/**
 * The AWSDetectorResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDetectorResource<
  Props = AWSDetectorProps,
> extends ResourceDeclaration<
  typeof AWSDetectorResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSDetectorOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDetectorOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDetectorOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDetectorDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDetectorDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDetectorResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDetectorResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDetectorResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDetectorResource(fields);
}

/**
 * The AWSDetector function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDetector = Effect.fn("AWSDetector")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDetectorProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDetectorPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDetectorResourceTypeSchema,
    {
      propsSchema: AWSDetectorPropsSchema,
      requestSchema: AWSDetectorRequestSchema,
      outputsSchema: AWSDetectorOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDetectorResource = createAWSDetectorDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
