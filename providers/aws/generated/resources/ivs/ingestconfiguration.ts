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
  new globalThis.RegExp("^[a-zA-Z0-9-_]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws:ivs:[a-z0-9-]+:[0-9]+:stage\\/[a-zA-Z0-9-]+$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws:ivs:[a-z0-9-]+:[0-9]+:ingest-configuration\\/[a-zA-Z0-9-]+$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "IngestConfiguration" }).check(
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
  ),
  StageArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Stage ARN. A value other than an empty string indicates that stage is linked to IngestConfiguration. Default: "" (recording is disabled).',
    }).check(Schema.isMaxCodePoints(128), resourcePattern_2),
  ),
  IngestProtocol: Schema.optionalKey(
    Schema.Literals(["RTMP", "RTMPS"]).annotate({
      description: "Ingest Protocol.",
    }),
  ),
  InsecureIngest: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether ingest configuration allows insecure ingest.",
    }),
  ),
  UserId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "User defined indentifier for participant associated with IngestConfiguration.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "A list of key-value pairs that contain metadata for the asset model.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSIngestConfigurationProps =
  typeof AWSIngestConfigurationPropsSchema.Type;

export const AWSIngestConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ivs",
    resource: "ingestconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["InsecureIngest"],
        ["UserId"],
        ["Name"],
        ["IngestProtocol"],
      ],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSIngestConfigurationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSIngestConfigurationResourceSchema,
);

export type AWSIngestConfigurationOutputs =
  typeof AWSIngestConfigurationOutputsSchema.Type;

export const AWSIngestConfigurationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "IngestConfiguration ARN is automatically generated on creation and assigned as the unique identifier.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
  ParticipantId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Participant Id is automatically generated on creation and assigned.",
    }).check(Schema.isMaxCodePoints(64), resourcePattern_1),
  ),
  StreamKey: Schema.optionalKey(
    Schema.String.annotate({ description: "Stream-key value." }),
  ),
  State: Schema.optionalKey(
    Schema.Literals(["ACTIVE", "INACTIVE"]).annotate({
      description:
        "State of IngestConfiguration which determines whether IngestConfiguration is in use or not.",
    }),
  ),
});

export type AWSIngestConfigurationRequest =
  typeof AWSIngestConfigurationRequestSchema.Type;

export const AWSIngestConfigurationRequestSchema = ResourceInputProperties;

/**
 * The AWSIngestConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIngestConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ivs"),
  resource: Schema.tag("ingestconfiguration"),
});

/**
 * The AWSIngestConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIngestConfigurationResource<
  Props = AWSIngestConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSIngestConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSIngestConfigurationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ParticipantId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ParticipantId() {
    return this.readOutput(
      "ParticipantId",
      Schema.requiredKey(
        AWSIngestConfigurationOutputsSchema.fields.ParticipantId,
      ),
    );
  }
  /**
   * The StreamKey getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StreamKey() {
    return this.readOutput(
      "StreamKey",
      Schema.requiredKey(AWSIngestConfigurationOutputsSchema.fields.StreamKey),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSIngestConfigurationOutputsSchema.fields.State),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSIngestConfigurationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSIngestConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSIngestConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIngestConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSIngestConfigurationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIngestConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIngestConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIngestConfigurationResource(fields);
}

/**
 * The AWSIngestConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIngestConfiguration = Effect.fn("AWSIngestConfiguration")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSIngestConfigurationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSIngestConfigurationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSIngestConfigurationResourceTypeSchema,
      {
        propsSchema: AWSIngestConfigurationPropsSchema,
        requestSchema: AWSIngestConfigurationRequestSchema,
        outputsSchema: AWSIngestConfigurationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSIngestConfigurationResource =
      createAWSIngestConfigurationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
