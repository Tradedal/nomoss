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
  new globalThis.RegExp(
    "^arn:aws([a-z0-9\\-]+)?:([a-zA-Z0-9\\-]+):([a-z0-9\\-]+)?:([0-9]{12})?:(.+)$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?:[\\._\\-/#A-Za-z0-9]+|\\$\\{[A-Za-z]+(?:\\.[A-Za-z]+){1,2}\\})+$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[0-9A-Za-z-]+$", "u"),
);

const Region = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
    identifier: "Region",
  }),
);

const Regions = Schema.Array(Region).check(
  Schema.isMinLength(1),
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "Regions",
  }),
);

const SourceLogsConfiguration = Schema.Struct({
  LogGroupSelectionCriteria: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2000)),
  ),
  DataSourceSelectionCriteria: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2000)),
  ),
  EncryptedLogGroupStrategy: Schema.Literals(["ALLOW", "SKIP"]),
}).annotate({ identifier: "SourceLogsConfiguration" });

const SourceMetricsConfiguration = Schema.Struct({
  MetricsSelectionCriteria: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2000)),
  ),
}).annotate({ identifier: "SourceMetricsConfiguration" });

const CentralizationRuleSource = Schema.Struct({
  Regions: Regions,
  Scope: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2000)),
  ),
  SourceLogsConfiguration: Schema.optionalKey(SourceLogsConfiguration),
  SourceMetricsConfiguration: Schema.optionalKey(SourceMetricsConfiguration),
}).annotate({ identifier: "CentralizationRuleSource" });

const AccountIdentifier = Schema.String.check(
  Schema.isMinCodePoints(12),
  Schema.isMaxCodePoints(12),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[0-9]{12}$",
    identifier: "AccountIdentifier",
  }),
);

const ResourceArn = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1011),
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp ^arn:aws([a-z0-9\\-]+)?:([a-zA-Z0-9\\-]+):([a-z0-9\\-]+)?:([0-9]{12})?:(.+)$",
    identifier: "ResourceArn",
  }),
);

const LogsEncryptionConfiguration = Schema.Struct({
  EncryptionStrategy: Schema.Literals(["CUSTOMER_MANAGED", "AWS_OWNED"]),
  KmsKeyArn: Schema.optionalKey(ResourceArn),
  EncryptionConflictResolutionStrategy: Schema.optionalKey(
    Schema.Literals(["ALLOW", "SKIP"]),
  ),
}).annotate({ identifier: "LogsEncryptionConfiguration" });

const LogsBackupConfiguration = Schema.Struct({
  Region: Region,
  KmsKeyArn: Schema.optionalKey(ResourceArn),
}).annotate({ identifier: "LogsBackupConfiguration" });

const LogGroupNameConfiguration = Schema.Struct({
  LogGroupNamePattern: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_3,
  ),
}).annotate({ identifier: "LogGroupNameConfiguration" });

const DestinationLogsConfiguration = Schema.Struct({
  LogsEncryptionConfiguration: Schema.optionalKey(LogsEncryptionConfiguration),
  BackupConfiguration: Schema.optionalKey(LogsBackupConfiguration),
  LogGroupNameConfiguration: Schema.optionalKey(LogGroupNameConfiguration),
}).annotate({ identifier: "DestinationLogsConfiguration" });

const MetricsBackupConfiguration = Schema.Struct({ Region: Region }).annotate({
  identifier: "MetricsBackupConfiguration",
});

const DestinationMetricsConfiguration = Schema.Struct({
  BackupConfiguration: Schema.optionalKey(MetricsBackupConfiguration),
}).annotate({ identifier: "DestinationMetricsConfiguration" });

const CentralizationRuleDestination = Schema.Struct({
  Region: Region,
  Account: Schema.optionalKey(AccountIdentifier),
  DestinationLogsConfiguration: Schema.optionalKey(
    DestinationLogsConfiguration,
  ),
  DestinationMetricsConfiguration: Schema.optionalKey(
    DestinationMetricsConfiguration,
  ),
}).annotate({ identifier: "CentralizationRuleDestination" });

const CentralizationRule = Schema.Struct({
  Source: CentralizationRuleSource,
  Destination: CentralizationRuleDestination,
}).annotate({ identifier: "CentralizationRule" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  RuleName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_4,
  ),
  Rule: CentralizationRule,
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSOrganizationCentralizationRuleProps =
  typeof AWSOrganizationCentralizationRulePropsSchema.Type;

export const AWSOrganizationCentralizationRuleResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "observabilityadmin",
    resource: "organizationcentralizationrule",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["RuleName"]],
    },
    primaryIdentifier: ["/properties/RuleArn"],
  });

export const AWSOrganizationCentralizationRulePropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSOrganizationCentralizationRuleResourceSchema,
  );

export type AWSOrganizationCentralizationRuleOutputs =
  typeof AWSOrganizationCentralizationRuleOutputsSchema.Type;

export const AWSOrganizationCentralizationRuleOutputsSchema = Schema.Struct({
  RuleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1011),
      resourcePattern_2,
    ),
  ),
});

export type AWSOrganizationCentralizationRuleRequest =
  typeof AWSOrganizationCentralizationRuleRequestSchema.Type;

export const AWSOrganizationCentralizationRuleRequestSchema =
  ResourceInputProperties;

/**
 * The AWSOrganizationCentralizationRuleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSOrganizationCentralizationRuleResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("observabilityadmin"),
    resource: Schema.tag("organizationcentralizationrule"),
  });

/**
 * The AWSOrganizationCentralizationRuleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSOrganizationCentralizationRuleResource<
  Props = AWSOrganizationCentralizationRuleProps,
> extends ResourceDeclaration<
  typeof AWSOrganizationCentralizationRuleResourceTypeSchema.Type,
  Props
> {
  /**
   * The RuleArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RuleArn() {
    return this.readOutput(
      "RuleArn",
      Schema.requiredKey(
        AWSOrganizationCentralizationRuleOutputsSchema.fields.RuleArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSOrganizationCentralizationRuleOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSOrganizationCentralizationRuleOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSOrganizationCentralizationRuleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSOrganizationCentralizationRuleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSOrganizationCentralizationRuleResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSOrganizationCentralizationRuleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSOrganizationCentralizationRuleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSOrganizationCentralizationRuleResource(fields);
}

/**
 * The AWSOrganizationCentralizationRule function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSOrganizationCentralizationRule = Effect.fn(
  "AWSOrganizationCentralizationRule",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSOrganizationCentralizationRuleProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSOrganizationCentralizationRulePropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSOrganizationCentralizationRuleResourceTypeSchema,
    {
      propsSchema: AWSOrganizationCentralizationRulePropsSchema,
      requestSchema: AWSOrganizationCentralizationRuleRequestSchema,
      outputsSchema: AWSOrganizationCentralizationRuleOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSOrganizationCentralizationRuleResource =
    createAWSOrganizationCentralizationRuleDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
