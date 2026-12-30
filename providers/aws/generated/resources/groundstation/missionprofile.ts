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
  new globalThis.RegExp("^(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^alias\\/[a-zA-Z0-9:/_-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[ a-zA-Z0-9\\+\\-=._:/@]{1,128}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[ a-zA-Z0-9\\+\\-=._:/@]{1,256}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[ a-zA-Z0-9_:-]{1,256}$", "u"),
);

const StreamsKmsKey = Schema.Union(
  [
    Schema.Struct({
      KmsKeyArn: Schema.String.check(resourcePattern_1),
      KmsAliasArn: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
      KmsAliasName: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
    }),
    Schema.Struct({
      KmsKeyArn: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
      KmsAliasArn: Schema.String.check(resourcePattern_1),
      KmsAliasName: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
    }),
    Schema.Struct({
      KmsKeyArn: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
      KmsAliasArn: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
      KmsAliasName: Schema.String.check(resourcePattern_2),
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "StreamsKmsKey" });

const DataflowEdge = Schema.Struct({
  Source: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("groundstation"),
            resource: Schema.Literal("config"),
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
      Schema.String,
    ]),
  ),
  Destination: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("groundstation"),
            resource: Schema.Literal("config"),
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
      Schema.String,
    ]),
  ),
}).annotate({ identifier: "DataflowEdge" });

const Tag = Schema.Struct({
  Key: Schema.String.check(resourcePattern_3),
  Value: Schema.String.check(resourcePattern_4),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag);

const DataflowEdge_1 = Schema.Struct({
  Source: Schema.optionalKey(Schema.String),
  Destination: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DataflowEdge_1" });

export type AWSMissionProfileProps = typeof AWSMissionProfilePropsSchema.Type;

export const AWSMissionProfileResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "groundstation",
    resource: "missionprofile",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id", "/properties/Arn"],
  });

export const AWSMissionProfilePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({
      description: "A name used to identify a mission profile.",
    }).check(resourcePattern_5),
    ContactPrePassDurationSeconds: Schema.optionalKey(
      Schema.Number.annotate({
        description: "Pre-pass time needed before the contact.",
      }).check(Schema.isInt()),
    ),
    ContactPostPassDurationSeconds: Schema.optionalKey(
      Schema.Number.annotate({
        description: "Post-pass time needed after the contact.",
      }).check(Schema.isInt()),
    ),
    MinimumViableContactDurationSeconds: Schema.Number.annotate({
      description:
        "Visibilities with shorter duration than the specified minimum viable contact duration will be ignored when searching for available contacts.",
    }).check(Schema.isInt()),
    StreamsKmsKey: Schema.optionalKey(StreamsKmsKey),
    StreamsKmsRole: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ARN of the KMS Key or Alias Key role used to define permissions on KMS Key usage.",
      }),
    ),
    TelemetrySinkConfigArn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ARN of a Config resource of type TelemetrySinkConfig used for telemetry data sink configuration.",
      }).check(resourcePattern_1),
    ),
    DataflowEdges: Schema.Array(DataflowEdge)
      .annotate({ description: "" })
      .check(Schema.isMinLength(1)),
    TrackingConfigArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("groundstation"),
            resource: Schema.Literal("config"),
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
      Schema.String.check(resourcePattern_1),
    ]),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSMissionProfileResourceSchema,
);

export type AWSMissionProfileOutputs =
  typeof AWSMissionProfileOutputsSchema.Type;

export const AWSMissionProfileOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  Region: Schema.optionalKey(Schema.String),
});

export type AWSMissionProfileRequest =
  typeof AWSMissionProfileRequestSchema.Type;

export const AWSMissionProfileRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({
    description: "A name used to identify a mission profile.",
  }).check(resourcePattern_5),
  ContactPrePassDurationSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Pre-pass time needed before the contact.",
    }).check(Schema.isInt()),
  ),
  ContactPostPassDurationSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Post-pass time needed after the contact.",
    }).check(Schema.isInt()),
  ),
  MinimumViableContactDurationSeconds: Schema.Number.annotate({
    description:
      "Visibilities with shorter duration than the specified minimum viable contact duration will be ignored when searching for available contacts.",
  }).check(Schema.isInt()),
  StreamsKmsKey: Schema.optionalKey(StreamsKmsKey),
  StreamsKmsRole: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the KMS Key or Alias Key role used to define permissions on KMS Key usage.",
    }),
  ),
  TelemetrySinkConfigArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "ARN of a Config resource of type TelemetrySinkConfig used for telemetry data sink configuration.",
    }).check(resourcePattern_1),
  ),
  DataflowEdges: Schema.Array(DataflowEdge_1)
    .annotate({ description: "" })
    .check(Schema.isMinLength(1)),
  TrackingConfigArn: Schema.String.check(resourcePattern_1),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSMissionProfileResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMissionProfileResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("groundstation"),
  resource: Schema.tag("missionprofile"),
});

/**
 * The AWSMissionProfileResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMissionProfileResource<
  Props = AWSMissionProfileProps,
> extends ResourceDeclaration<
  typeof AWSMissionProfileResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSMissionProfileOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSMissionProfileOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Region getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Region() {
    return this.readOutput(
      "Region",
      Schema.requiredKey(AWSMissionProfileOutputsSchema.fields.Region),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMissionProfileOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSMissionProfileOutputsSchema.fields, name);
  }
}

/**
 * The createAWSMissionProfileDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMissionProfileDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMissionProfileResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMissionProfileResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMissionProfileResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMissionProfileResource(fields);
}

/**
 * The AWSMissionProfile function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMissionProfile = Effect.fn("AWSMissionProfile")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSMissionProfileProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSMissionProfilePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSMissionProfileResourceTypeSchema,
      {
        propsSchema: AWSMissionProfilePropsSchema,
        requestSchema: AWSMissionProfileRequestSchema,
        outputsSchema: AWSMissionProfileOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSMissionProfileResource =
      createAWSMissionProfileDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
