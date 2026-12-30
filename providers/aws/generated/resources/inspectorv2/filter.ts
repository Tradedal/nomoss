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

const StringComparison = Schema.Literals([
  "EQUALS",
  "PREFIX",
  "NOT_EQUALS",
]).annotate({ identifier: "StringComparison" });

const StringInput = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1024).annotate({
    expected: "a string with at most 1024 code points",
    identifier: "StringInput",
  }),
);

const StringFilter = Schema.Struct({
  Comparison: StringComparison,
  Value: StringInput,
}).annotate({ identifier: "StringFilter" });

const StringFilterList = Schema.Array(StringFilter).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(10).annotate({
    expected: "a value with a length of at most 10",
    identifier: "StringFilterList",
  }),
);

const Timestamp = Schema.Number.annotate({ format: "int64" }).check(
  Schema.isInt().annotate({ expected: "an integer", identifier: "Timestamp" }),
);

const DateFilter = Schema.Struct({
  EndInclusive: Schema.optionalKey(Timestamp),
  StartInclusive: Schema.optionalKey(Timestamp),
}).annotate({ identifier: "DateFilter" });

const DateFilterList = Schema.Array(DateFilter).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(10).annotate({
    expected: "a value with a length of at most 10",
    identifier: "DateFilterList",
  }),
);

const NumberFilter = Schema.Struct({
  LowerInclusive: Schema.optionalKey(Schema.Finite),
  UpperInclusive: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "NumberFilter" });

const NumberFilterList = Schema.Array(NumberFilter).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(10).annotate({
    expected: "a value with a length of at most 10",
    identifier: "NumberFilterList",
  }),
);

const Port = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(65535).annotate({
    expected: "a value less than or equal to 65535",
    identifier: "Port",
  }),
);

const PortRangeFilter = Schema.Struct({
  BeginInclusive: Schema.optionalKey(Port),
  EndInclusive: Schema.optionalKey(Port),
}).annotate({ identifier: "PortRangeFilter" });

const PortRangeFilterList = Schema.Array(PortRangeFilter).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(10).annotate({
    expected: "a value with a length of at most 10",
    identifier: "PortRangeFilterList",
  }),
);

const MapComparison = Schema.Literal("EQUALS").annotate({
  identifier: "MapComparison",
});

const MapKey = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(128).annotate({
    expected: "a string with at most 128 code points",
    identifier: "MapKey",
  }),
);

const MapValue = Schema.String.check(
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "MapValue",
  }),
);

const MapFilter = Schema.Struct({
  Comparison: MapComparison,
  Key: Schema.optionalKey(MapKey),
  Value: Schema.optionalKey(MapValue),
}).annotate({ identifier: "MapFilter" });

const MapFilterList = Schema.Array(MapFilter).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(10).annotate({
    expected: "a value with a length of at most 10",
    identifier: "MapFilterList",
  }),
);

const PackageFilter = Schema.Struct({
  Architecture: Schema.optionalKey(StringFilter),
  Epoch: Schema.optionalKey(NumberFilter),
  FilePath: Schema.optionalKey(StringFilter),
  Name: Schema.optionalKey(StringFilter),
  Release: Schema.optionalKey(StringFilter),
  SourceLambdaLayerArn: Schema.optionalKey(StringFilter),
  SourceLayerHash: Schema.optionalKey(StringFilter),
  Version: Schema.optionalKey(StringFilter),
}).annotate({ identifier: "PackageFilter" });

const PackageFilterList = Schema.Array(PackageFilter).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(10).annotate({
    expected: "a value with a length of at most 10",
    identifier: "PackageFilterList",
  }),
);

const FilterCriteria = Schema.Struct({
  AwsAccountId: Schema.optionalKey(StringFilterList),
  CodeVulnerabilityDetectorName: Schema.optionalKey(StringFilterList),
  CodeVulnerabilityDetectorTags: Schema.optionalKey(StringFilterList),
  CodeVulnerabilityFilePath: Schema.optionalKey(StringFilterList),
  ComponentId: Schema.optionalKey(StringFilterList),
  ComponentType: Schema.optionalKey(StringFilterList),
  Ec2InstanceImageId: Schema.optionalKey(StringFilterList),
  Ec2InstanceSubnetId: Schema.optionalKey(StringFilterList),
  Ec2InstanceVpcId: Schema.optionalKey(StringFilterList),
  EcrImageArchitecture: Schema.optionalKey(StringFilterList),
  EcrImageHash: Schema.optionalKey(StringFilterList),
  EcrImagePushedAt: Schema.optionalKey(DateFilterList),
  EcrImageRegistry: Schema.optionalKey(StringFilterList),
  EcrImageRepositoryName: Schema.optionalKey(StringFilterList),
  EcrImageTags: Schema.optionalKey(StringFilterList),
  EpssScore: Schema.optionalKey(NumberFilterList),
  ExploitAvailable: Schema.optionalKey(StringFilterList),
  FindingArn: Schema.optionalKey(StringFilterList),
  FindingStatus: Schema.optionalKey(StringFilterList),
  FindingType: Schema.optionalKey(StringFilterList),
  FirstObservedAt: Schema.optionalKey(DateFilterList),
  FixAvailable: Schema.optionalKey(StringFilterList),
  InspectorScore: Schema.optionalKey(NumberFilterList),
  LambdaFunctionExecutionRoleArn: Schema.optionalKey(StringFilterList),
  LambdaFunctionLastModifiedAt: Schema.optionalKey(DateFilterList),
  LambdaFunctionLayers: Schema.optionalKey(StringFilterList),
  LambdaFunctionName: Schema.optionalKey(StringFilterList),
  LambdaFunctionRuntime: Schema.optionalKey(StringFilterList),
  LastObservedAt: Schema.optionalKey(DateFilterList),
  NetworkProtocol: Schema.optionalKey(StringFilterList),
  PortRange: Schema.optionalKey(PortRangeFilterList),
  RelatedVulnerabilities: Schema.optionalKey(StringFilterList),
  ResourceId: Schema.optionalKey(StringFilterList),
  ResourceTags: Schema.optionalKey(MapFilterList),
  ResourceType: Schema.optionalKey(StringFilterList),
  Severity: Schema.optionalKey(StringFilterList),
  Title: Schema.optionalKey(StringFilterList),
  UpdatedAt: Schema.optionalKey(DateFilterList),
  VendorSeverity: Schema.optionalKey(StringFilterList),
  VulnerabilityId: Schema.optionalKey(StringFilterList),
  VulnerabilitySource: Schema.optionalKey(StringFilterList),
  VulnerablePackages: Schema.optionalKey(PackageFilterList),
}).annotate({ identifier: "FilterCriteria" });

const FilterAction = Schema.Literals(["NONE", "SUPPRESS"]).annotate({
  identifier: "FilterAction",
});

const FilterTagMap = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String.check(resourcePattern_2),
    ResourceOutputSchema(Schema.String.check(resourcePattern_2)).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).annotate({ identifier: "FilterTagMap" });

const FilterTagMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String.check(resourcePattern_2),
).annotate({ identifier: "FilterTagMap_1" });

export type AWSFilterProps = typeof AWSFilterPropsSchema.Type;

export const AWSFilterResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "inspectorv2",
  resource: "filter",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSFilterPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({
      description: "Findings filter name.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "Findings filter description.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
    ),
    FilterCriteria: FilterCriteria,
    FilterAction: FilterAction,
    Tags: Schema.optionalKey(FilterTagMap),
  }),
  AWSFilterResourceSchema,
);

export type AWSFilterOutputs = typeof AWSFilterOutputsSchema.Type;

export const AWSFilterOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "Findings filter ARN." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
    ),
  ),
});

export type AWSFilterRequest = typeof AWSFilterRequestSchema.Type;

export const AWSFilterRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({ description: "Findings filter name." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Findings filter description.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
  ),
  FilterCriteria: FilterCriteria,
  FilterAction: FilterAction,
  Tags: Schema.optionalKey(FilterTagMap_1),
});

/**
 * The AWSFilterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFilterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("inspectorv2"),
  resource: Schema.tag("filter"),
});

/**
 * The AWSFilterResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFilterResource<
  Props = AWSFilterProps,
> extends ResourceDeclaration<typeof AWSFilterResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSFilterOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFilterOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSFilterOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFilterDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFilterDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSFilterResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFilterResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFilterResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFilterResource(fields);
}

/**
 * The AWSFilter function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFilter = Effect.fn("AWSFilter")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFilterProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFilterPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSFilterResourceTypeSchema,
    {
      propsSchema: AWSFilterPropsSchema,
      requestSchema: AWSFilterRequestSchema,
      outputsSchema: AWSFilterOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSFilterResource = createAWSFilterDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
