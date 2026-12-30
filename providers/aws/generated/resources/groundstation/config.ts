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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[ a-zA-Z0-9\\+\\-=._:/@]{1,128}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[ a-zA-Z0-9\\+\\-=._:/@]{1,256}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp('^[{}\\[\\]:.,"0-9A-z\\-_\\s]{1,8192}$', "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[A-Za-z0-9-]{0,64}:s3:::[A-Za-z0-9-]{1,64}$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^arn:[^:\\n]+:iam::[^:\\n]+:role\\/.+$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^([a-zA-Z0-9_\\-=/]|\\{satellite_id\\}|\\{config-name\\}|\\{s3-config-id\\}|\\{year\\}|\\{month\\}|\\{day\\}){1,900}$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9-.]{1,63}:kinesis:[-a-z0-9]{1,50}:[0-9]{12}:stream\\/[a-zA-Z0-9_.-]{1,128}$",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^[ a-zA-Z0-9_:-]{1,256}$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  Value: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag);

const FrequencyUnits = Schema.Literals(["GHz", "MHz", "kHz"]).annotate({
  identifier: "FrequencyUnits",
});

const Frequency = Schema.Struct({
  Value: Schema.optionalKey(Schema.Finite),
  Units: Schema.optionalKey(FrequencyUnits),
}).annotate({ identifier: "Frequency" });

const BandwidthUnits = Schema.Literals(["GHz", "MHz", "kHz"]).annotate({
  identifier: "BandwidthUnits",
});

const FrequencyBandwidth = Schema.Struct({
  Value: Schema.optionalKey(Schema.Finite),
  Units: Schema.optionalKey(BandwidthUnits),
}).annotate({ identifier: "FrequencyBandwidth" });

const Polarization = Schema.Literals([
  "LEFT_HAND",
  "RIGHT_HAND",
  "NONE",
]).annotate({ identifier: "Polarization" });

const SpectrumConfig = Schema.Struct({
  CenterFrequency: Schema.optionalKey(Frequency),
  Bandwidth: Schema.optionalKey(FrequencyBandwidth),
  Polarization: Schema.optionalKey(Polarization),
}).annotate({ identifier: "SpectrumConfig" });

const AntennaDownlinkConfig = Schema.Struct({
  SpectrumConfig: Schema.optionalKey(SpectrumConfig),
}).annotate({ identifier: "AntennaDownlinkConfig" });

const TrackingConfig = Schema.Struct({
  Autotrack: Schema.optionalKey(
    Schema.Literals(["REQUIRED", "PREFERRED", "REMOVED"]),
  ),
}).annotate({ identifier: "TrackingConfig" });

const DataflowEndpointConfig = Schema.Struct({
  DataflowEndpointName: Schema.optionalKey(Schema.String),
  DataflowEndpointRegion: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DataflowEndpointConfig" });

const JsonString = Schema.String.check(
  resourcePattern_3.annotate({
    expected:
      'a string matching the RegExp ^[{}\\[\\]:.,"0-9A-z\\-_\\s]{1,8192}$',
    identifier: "JsonString",
  }),
);

const DemodulationConfig = Schema.Struct({
  UnvalidatedJSON: Schema.optionalKey(JsonString),
}).annotate({ identifier: "DemodulationConfig" });

const DecodeConfig = Schema.Struct({
  UnvalidatedJSON: Schema.optionalKey(JsonString),
}).annotate({ identifier: "DecodeConfig" });

const AntennaDownlinkDemodDecodeConfig = Schema.Struct({
  SpectrumConfig: Schema.optionalKey(SpectrumConfig),
  DemodulationConfig: Schema.optionalKey(DemodulationConfig),
  DecodeConfig: Schema.optionalKey(DecodeConfig),
}).annotate({ identifier: "AntennaDownlinkDemodDecodeConfig" });

const UplinkSpectrumConfig = Schema.Struct({
  CenterFrequency: Schema.optionalKey(Frequency),
  Polarization: Schema.optionalKey(Polarization),
}).annotate({ identifier: "UplinkSpectrumConfig" });

const EirpUnits = Schema.Literal("dBW").annotate({ identifier: "EirpUnits" });

const Eirp = Schema.Struct({
  Value: Schema.optionalKey(Schema.Finite),
  Units: Schema.optionalKey(EirpUnits),
}).annotate({ identifier: "Eirp" });

const AntennaUplinkConfig = Schema.Struct({
  SpectrumConfig: Schema.optionalKey(UplinkSpectrumConfig),
  TargetEirp: Schema.optionalKey(Eirp),
  TransmitDisabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "AntennaUplinkConfig" });

const UplinkEchoConfig = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
  AntennaUplinkConfigArn: Schema.optionalKey(
    Schema.String.check(resourcePattern_4),
  ),
}).annotate({ identifier: "UplinkEchoConfig" });

const BucketArn = Schema.String.check(
  resourcePattern_5.annotate({
    expected:
      "a string matching the RegExp ^arn:aws[A-Za-z0-9-]{0,64}:s3:::[A-Za-z0-9-]{1,64}$",
    identifier: "BucketArn",
  }),
);

const RoleArn = Schema.String.check(
  resourcePattern_6.annotate({
    expected:
      "a string matching the RegExp ^arn:[^:\\n]+:iam::[^:\\n]+:role\\/.+$",
    identifier: "RoleArn",
  }),
);

const S3KeyPrefix = Schema.String.check(
  resourcePattern_7.annotate({
    expected:
      "a string matching the RegExp ^([a-zA-Z0-9_\\-=/]|\\{satellite_id\\}|\\{config-name\\}|\\{s3-config-id\\}|\\{year\\}|\\{month\\}|\\{day\\}){1,900}$",
    identifier: "S3KeyPrefix",
  }),
);

const S3RecordingConfig = Schema.Struct({
  BucketArn: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("s3"),
            resource: Schema.Literal("bucket"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      BucketArn,
    ]),
  ),
  RoleArn: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("role"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      RoleArn,
    ]),
  ),
  Prefix: Schema.optionalKey(S3KeyPrefix),
}).annotate({ identifier: "S3RecordingConfig" });

const TelemetrySinkType = Schema.Literal("KINESIS_DATA_STREAM").annotate({
  identifier: "TelemetrySinkType",
});

const KinesisDataStreamArn = Schema.String.check(
  resourcePattern_8.annotate({
    expected:
      "a string matching the RegExp ^arn:[a-z0-9-.]{1,63}:kinesis:[-a-z0-9]{1,50}:[0-9]{12}:stream\\/[a-zA-Z0-9_.-]{1,128}$",
    identifier: "KinesisDataStreamArn",
  }),
);

const KinesisDataStreamData = Schema.Struct({
  KinesisRoleArn: RoleArn,
  KinesisDataStreamArn: KinesisDataStreamArn,
}).annotate({ identifier: "KinesisDataStreamData" });

const TelemetrySinkData = Schema.Union(
  [Schema.Struct({ KinesisDataStreamData: KinesisDataStreamData })],
  { mode: "oneOf" },
).annotate({ identifier: "TelemetrySinkData" });

const TelemetrySinkConfig = Schema.Struct({
  TelemetrySinkType: TelemetrySinkType,
  TelemetrySinkData: TelemetrySinkData,
}).annotate({ identifier: "TelemetrySinkConfig" });

const ConfigData = Schema.Struct({
  AntennaDownlinkConfig: Schema.optionalKey(AntennaDownlinkConfig),
  TrackingConfig: Schema.optionalKey(TrackingConfig),
  DataflowEndpointConfig: Schema.optionalKey(DataflowEndpointConfig),
  AntennaDownlinkDemodDecodeConfig: Schema.optionalKey(
    AntennaDownlinkDemodDecodeConfig,
  ),
  AntennaUplinkConfig: Schema.optionalKey(AntennaUplinkConfig),
  UplinkEchoConfig: Schema.optionalKey(UplinkEchoConfig),
  S3RecordingConfig: Schema.optionalKey(S3RecordingConfig),
  TelemetrySinkConfig: Schema.optionalKey(TelemetrySinkConfig),
}).check(
  Schema.isMinProperties(1),
  Schema.isMaxProperties(1).annotate({
    expected: "a value with at most 1 entry",
    identifier: "ConfigData",
  }),
);

const S3RecordingConfig_1 = Schema.Struct({
  BucketArn: Schema.optionalKey(BucketArn),
  RoleArn: Schema.optionalKey(RoleArn),
  Prefix: Schema.optionalKey(S3KeyPrefix),
}).annotate({ identifier: "S3RecordingConfig_1" });

const ConfigData_1 = Schema.Struct({
  AntennaDownlinkConfig: Schema.optionalKey(AntennaDownlinkConfig),
  TrackingConfig: Schema.optionalKey(TrackingConfig),
  DataflowEndpointConfig: Schema.optionalKey(DataflowEndpointConfig),
  AntennaDownlinkDemodDecodeConfig: Schema.optionalKey(
    AntennaDownlinkDemodDecodeConfig,
  ),
  AntennaUplinkConfig: Schema.optionalKey(AntennaUplinkConfig),
  UplinkEchoConfig: Schema.optionalKey(UplinkEchoConfig),
  S3RecordingConfig: Schema.optionalKey(S3RecordingConfig_1),
  TelemetrySinkConfig: Schema.optionalKey(TelemetrySinkConfig),
}).check(
  Schema.isMinProperties(1),
  Schema.isMaxProperties(1).annotate({
    expected: "a value with at most 1 entry",
    identifier: "ConfigData_1",
  }),
);

export type AWSConfigProps = typeof AWSConfigPropsSchema.Type;

export const AWSConfigResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "groundstation",
  resource: "config",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSConfigPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.check(resourcePattern_9),
    Tags: Schema.optionalKey(ResourceInputItems),
    ConfigData: ConfigData,
  }),
  AWSConfigResourceSchema,
);

export type AWSConfigOutputs = typeof AWSConfigOutputsSchema.Type;

export const AWSConfigOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String.check(resourcePattern_4)),
  Id: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(Schema.String),
});

export type AWSConfigRequest = typeof AWSConfigRequestSchema.Type;

export const AWSConfigRequestSchema = Schema.Struct({
  Name: Schema.String.check(resourcePattern_9),
  Tags: Schema.optionalKey(ResourceInputItems),
  ConfigData: ConfigData_1,
});

/**
 * The AWSConfigResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConfigResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("groundstation"),
  resource: Schema.tag("config"),
});

/**
 * The AWSConfigResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConfigResource<
  Props = AWSConfigProps,
> extends ResourceDeclaration<typeof AWSConfigResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSConfigOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSConfigOutputsSchema.fields.Id),
    );
  }
  /**
   * The Type getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Type() {
    return this.readOutput(
      "Type",
      Schema.requiredKey(AWSConfigOutputsSchema.fields.Type),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSConfigOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSConfigOutputsSchema.fields, name);
  }
}

/**
 * The createAWSConfigDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConfigDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSConfigResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConfigResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConfigResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConfigResource(fields);
}

/**
 * The AWSConfig function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConfig = Effect.fn("AWSConfig")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSConfigProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSConfigPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSConfigResourceTypeSchema,
    {
      propsSchema: AWSConfigPropsSchema,
      requestSchema: AWSConfigRequestSchema,
      outputsSchema: AWSConfigOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSConfigResource = createAWSConfigDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
