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
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u"),
);

const Uri = Schema.String.annotate({
  description:
    "The StreamARN of the destination to deliver profile events to. For example, arn:aws:kinesis:region:account-id:stream/stream-name",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "Uri",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  DomainName: Schema.String.annotate({
    description: "The unique name of the domain.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_2,
  ),
  EventStreamName: Schema.String.annotate({
    description: "The name of the event stream.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_2,
  ),
  Uri: Uri,
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "The tags used to organize, track, or control access for this resource.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

const Status = Schema.Literals(["HEALTHY", "UNHEALTHY"]).annotate({
  description:
    "The status of enabling the Kinesis stream as a destination for export.",
  identifier: "Status",
});

export type AWSEventStreamProps = typeof AWSEventStreamPropsSchema.Type;

export const AWSEventStreamResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "customerprofiles",
    resource: "eventstream",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DomainName"], ["EventStreamName"], ["Uri"]],
    },
    primaryIdentifier: [
      "/properties/DomainName",
      "/properties/EventStreamName",
    ],
  },
);

export const AWSEventStreamPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSEventStreamResourceSchema,
);

export type AWSEventStreamOutputs = typeof AWSEventStreamOutputsSchema.Type;

export const AWSEventStreamOutputsSchema = Schema.Struct({
  DestinationDetails: Schema.optionalKey(
    Schema.Struct({ Uri: Uri, Status: Status }).annotate({
      description: "Details regarding the Kinesis stream.",
    }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of when the export was created.",
    }),
  ),
  State: Schema.optionalKey(
    Schema.Literals(["RUNNING", "STOPPED"]).annotate({
      description: "The operational state of destination stream for export.",
    }),
  ),
  EventStreamArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "A unique identifier for the event stream.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  DomainName: Schema.String.annotate({
    description: "The unique name of the domain.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_2,
  ),
  EventStreamName: Schema.String.annotate({
    description: "The name of the event stream.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_2,
  ),
});

export type AWSEventStreamRequest = typeof AWSEventStreamRequestSchema.Type;

export const AWSEventStreamRequestSchema = ResourceInputProperties;

/**
 * The AWSEventStreamResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEventStreamResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("customerprofiles"),
  resource: Schema.tag("eventstream"),
});

/**
 * The AWSEventStreamResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEventStreamResource<
  Props = AWSEventStreamProps,
> extends ResourceDeclaration<
  typeof AWSEventStreamResourceTypeSchema.Type,
  Props
> {
  /**
   * The DestinationDetails getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DestinationDetails() {
    return this.readOutput(
      "DestinationDetails",
      Schema.requiredKey(AWSEventStreamOutputsSchema.fields.DestinationDetails),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSEventStreamOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSEventStreamOutputsSchema.fields.State),
    );
  }
  /**
   * The EventStreamArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EventStreamArn() {
    return this.readOutput(
      "EventStreamArn",
      Schema.requiredKey(AWSEventStreamOutputsSchema.fields.EventStreamArn),
    );
  }
  /**
   * The DomainName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainName() {
    return this.readOutput(
      "DomainName",
      AWSEventStreamOutputsSchema.fields.DomainName,
    );
  }
  /**
   * The EventStreamName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EventStreamName() {
    return this.readOutput(
      "EventStreamName",
      AWSEventStreamOutputsSchema.fields.EventStreamName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEventStreamOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEventStreamOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEventStreamDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEventStreamDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEventStreamResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEventStreamResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEventStreamResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEventStreamResource(fields);
}

/**
 * The AWSEventStream function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEventStream = Effect.fn("AWSEventStream")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEventStreamProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSEventStreamPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEventStreamResourceTypeSchema,
    {
      propsSchema: AWSEventStreamPropsSchema,
      requestSchema: AWSEventStreamRequestSchema,
      outputsSchema: AWSEventStreamOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEventStreamResource = createAWSEventStreamDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
