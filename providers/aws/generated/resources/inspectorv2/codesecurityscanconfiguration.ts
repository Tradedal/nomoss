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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^.{2,127}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^.{1,255}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-_$:.]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*)?:inspector2:[a-z]{2}(-gov)?-[a-z]+-\\d{1}:\\d{12}:owner\\/(\\d{12}|o-[a-z0-9]{10,32})\\/codesecurity-configuration\\/[a-f0-9-]{36}$",
    "u",
  ),
);

const ConfigurationLevel = Schema.Literals([
  "ORGANIZATION",
  "ACCOUNT",
]).annotate({ identifier: "ConfigurationLevel" });

const PeriodicScanFrequency = Schema.Literals([
  "WEEKLY",
  "MONTHLY",
  "NEVER",
]).annotate({ identifier: "PeriodicScanFrequency" });

const PeriodicScanConfiguration = Schema.Struct({
  frequency: Schema.optionalKey(PeriodicScanFrequency),
  frequencyExpression: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
}).annotate({ identifier: "PeriodicScanConfiguration" });

const ContinuousIntegrationScanEvent = Schema.Literals([
  "PULL_REQUEST",
  "PUSH",
]).annotate({ identifier: "ContinuousIntegrationScanEvent" });

const ContinuousIntegrationScanConfiguration = Schema.Struct({
  supportedEvents: Schema.Array(ContinuousIntegrationScanEvent).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(2),
  ),
}).annotate({ identifier: "ContinuousIntegrationScanConfiguration" });

const RuleSetCategory = Schema.Literals(["SAST", "IAC", "SCA"]).annotate({
  identifier: "RuleSetCategory",
});

const CodeSecurityScanConfiguration = Schema.Struct({
  periodicScanConfiguration: Schema.optionalKey(PeriodicScanConfiguration),
  continuousIntegrationScanConfiguration: Schema.optionalKey(
    ContinuousIntegrationScanConfiguration,
  ),
  ruleSetCategories: Schema.Array(RuleSetCategory).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(3),
  ),
}).annotate({ identifier: "CodeSecurityScanConfiguration" });

const ProjectSelectionScope = Schema.Literal("ALL").annotate({
  identifier: "ProjectSelectionScope",
});

const ScopeSettings = Schema.Struct({
  projectSelectionScope: Schema.optionalKey(ProjectSelectionScope),
}).annotate({ identifier: "ScopeSettings" });

const TagMap = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String.check(resourcePattern_2),
    ResourceOutputSchema(Schema.String.check(resourcePattern_2)).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).annotate({ identifier: "TagMap" });

const TagMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String.check(resourcePattern_2),
).annotate({ identifier: "TagMap_1" });

export type AWSCodeSecurityScanConfigurationProps =
  typeof AWSCodeSecurityScanConfigurationPropsSchema.Type;

export const AWSCodeSecurityScanConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "inspectorv2",
    resource: "codesecurityscanconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["ScopeSettings"], ["Level"], ["Tags"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSCodeSecurityScanConfigurationPropsSchema =
  annotateResourceSchema(
    Schema.Struct({
      Name: Schema.optionalKey(
        Schema.String.annotate({
          description: "Code Security Scan Configuration name",
        }).check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(60),
          resourcePattern_3,
        ),
      ),
      Level: Schema.optionalKey(ConfigurationLevel),
      Configuration: Schema.optionalKey(CodeSecurityScanConfiguration),
      ScopeSettings: Schema.optionalKey(ScopeSettings),
      Tags: Schema.optionalKey(TagMap),
    }),
    AWSCodeSecurityScanConfigurationResourceSchema,
  );

export type AWSCodeSecurityScanConfigurationOutputs =
  typeof AWSCodeSecurityScanConfigurationOutputsSchema.Type;

export const AWSCodeSecurityScanConfigurationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Code Security Scan Configuration ARN",
    }).check(resourcePattern_4),
  ),
});

export type AWSCodeSecurityScanConfigurationRequest =
  typeof AWSCodeSecurityScanConfigurationRequestSchema.Type;

export const AWSCodeSecurityScanConfigurationRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Code Security Scan Configuration name",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(60),
      resourcePattern_3,
    ),
  ),
  Level: Schema.optionalKey(ConfigurationLevel),
  Configuration: Schema.optionalKey(CodeSecurityScanConfiguration),
  ScopeSettings: Schema.optionalKey(ScopeSettings),
  Tags: Schema.optionalKey(TagMap_1),
});

/**
 * The AWSCodeSecurityScanConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCodeSecurityScanConfigurationResourceTypeSchema = Schema.Struct(
  {
    provider: Schema.tag("aws"),
    service: Schema.tag("inspectorv2"),
    resource: Schema.tag("codesecurityscanconfiguration"),
  },
);

/**
 * The AWSCodeSecurityScanConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCodeSecurityScanConfigurationResource<
  Props = AWSCodeSecurityScanConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSCodeSecurityScanConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(
        AWSCodeSecurityScanConfigurationOutputsSchema.fields.Arn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSCodeSecurityScanConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSCodeSecurityScanConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSCodeSecurityScanConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCodeSecurityScanConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSCodeSecurityScanConfigurationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCodeSecurityScanConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCodeSecurityScanConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCodeSecurityScanConfigurationResource(fields);
}

/**
 * The AWSCodeSecurityScanConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCodeSecurityScanConfiguration = Effect.fn(
  "AWSCodeSecurityScanConfiguration",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCodeSecurityScanConfigurationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSCodeSecurityScanConfigurationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCodeSecurityScanConfigurationResourceTypeSchema,
    {
      propsSchema: AWSCodeSecurityScanConfigurationPropsSchema,
      requestSchema: AWSCodeSecurityScanConfigurationRequestSchema,
      outputsSchema: AWSCodeSecurityScanConfigurationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCodeSecurityScanConfigurationResource =
    createAWSCodeSecurityScanConfigurationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
