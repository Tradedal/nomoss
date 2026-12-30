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
  new globalThis.RegExp("^(\\/aws\\/MediaPackage\\/)[a-zA-Z0-9_-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-zA-Z-_]+$", "u"),
);

const IngestEndpoint = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The system generated unique identifier for the IngestEndpoint",
    }),
  ),
  Username: Schema.optionalKey(
    Schema.String.annotate({
      description: "The system generated username for ingest authentication.",
    }),
  ),
  Password: Schema.optionalKey(
    Schema.String.annotate({
      description: "The system generated password for ingest authentication.",
    }),
  ),
  Url: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ingest URL to which the source stream should be sent.",
    }),
  ),
}).annotate({
  description: "An endpoint for ingesting source content for a Channel.",
  identifier: "IngestEndpoint",
});

const HlsIngest = Schema.Struct({
  ingestEndpoints: Schema.optionalKey(
    Schema.Array(IngestEndpoint).annotate({
      description:
        "A list of endpoints to which the source stream should be sent.",
    }),
  ),
}).annotate({
  description: "An HTTP Live Streaming (HLS) ingest resource configuration.",
  identifier: "HlsIngest",
});

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const LogConfiguration = Schema.Struct({
  LogGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Sets a custom AWS CloudWatch log group name for access logs. If a log group name isn't specified, the defaults are used: /aws/MediaPackage/EgressAccessLogs for egress access logs and /aws/MediaPackage/IngressAccessLogs for ingress access logs.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
  ),
}).annotate({ identifier: "LogConfiguration" });

const ResourceInputProperties = Schema.Struct({
  Id: Schema.String.annotate({ description: "The ID of the Channel." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A short text description of the Channel.",
    }),
  ),
  HlsIngest: Schema.optionalKey(HlsIngest),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "A collection of tags associated with a resource",
      })
      .check(Schema.isUnique()),
  ),
  EgressAccessLogs: Schema.optionalKey(LogConfiguration),
  IngressAccessLogs: Schema.optionalKey(LogConfiguration),
});

export type AWSChannelProps = typeof AWSChannelPropsSchema.Type;

export const AWSChannelResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "mediapackage",
  resource: "channel",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Id"], ["Tags"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSChannelPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSChannelResourceSchema,
);

export type AWSChannelOutputs = typeof AWSChannelOutputsSchema.Type;

export const AWSChannelOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) assigned to the Channel.",
    }),
  ),
  Id: Schema.String.annotate({ description: "The ID of the Channel." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
});

export type AWSChannelRequest = typeof AWSChannelRequestSchema.Type;

export const AWSChannelRequestSchema = ResourceInputProperties;

/**
 * The AWSChannelResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSChannelResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mediapackage"),
  resource: Schema.tag("channel"),
});

/**
 * The AWSChannelResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSChannelResource<
  Props = AWSChannelProps,
> extends ResourceDeclaration<typeof AWSChannelResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSChannelOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput("Id", AWSChannelOutputsSchema.fields.Id);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSChannelOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSChannelOutputsSchema.fields, name);
  }
}

/**
 * The createAWSChannelDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSChannelDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSChannelResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSChannelResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSChannelResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSChannelResource(fields);
}

/**
 * The AWSChannel function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSChannel = Effect.fn("AWSChannel")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSChannelProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSChannelPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSChannelResourceTypeSchema,
    {
      propsSchema: AWSChannelPropsSchema,
      requestSchema: AWSChannelRequestSchema,
      outputsSchema: AWSChannelOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSChannelResource = createAWSChannelDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
