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
  new globalThis.RegExp("^[\\w \\-_,\\/]{1,200}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:aws[a-z-]*:directconnect:[a-z0-9-]+:[0-9]{12}:dxlag\\/)?dxlag-[a-zA-Z0-9]{8,21}$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[1-9][0-9]*(M|G)bps$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z-]*:directconnect:[a-z0-9-]+:[0-9]{12}:dxcon\\/dxcon-[a-z0-9]{8,21}$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^dxcon-[a-z0-9]{8,21}$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^(ordering|requested|pending|available|down|deleting|deleted|rejected|unknown)$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  ConnectionName: Schema.String.annotate({
    description: "The name of the connection.",
  }).check(resourcePattern_1),
  LagId: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({
        description:
          "The ID or ARN of the LAG to associate the connection with.",
      }).check(resourcePattern_2),
      Schema.String.annotate({
        description:
          "The ID or ARN of the LAG to associate the connection with.",
      }).check(resourcePattern_2),
    ]),
  ),
  ProviderName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the service provider associated with the requested connection.",
    }),
  ),
  RequestMACSec: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether you want the connection to support MAC Security (MACsec).",
    }),
  ),
  Bandwidth: Schema.String.annotate({
    description: "The bandwidth of the connection.",
  }).check(resourcePattern_3),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "The tags associated with the connection." })
      .check(Schema.isUnique()),
  ),
  Location: Schema.String.annotate({
    description: "The location of the connection.",
  }).check(resourcePattern_4),
});

export type AWSConnectionProps = typeof AWSConnectionPropsSchema.Type;

export const AWSConnectionResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "directconnect",
  resource: "connection",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "destroyBeforeCreate",
    properties: [
      ["Bandwidth"],
      ["Location"],
      ["ProviderName"],
      ["RequestMACSec"],
    ],
  },
  primaryIdentifier: ["/properties/ConnectionArn"],
});

export const AWSConnectionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSConnectionResourceSchema,
);

export type AWSConnectionOutputs = typeof AWSConnectionOutputsSchema.Type;

export const AWSConnectionOutputsSchema = Schema.Struct({
  ConnectionArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the connection." }).check(
      resourcePattern_5,
    ),
  ),
  ConnectionId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the connection." }).check(
      resourcePattern_6,
    ),
  ),
  ConnectionState: Schema.optionalKey(
    Schema.String.annotate({
      description: "The state of the connection.",
    }).check(resourcePattern_7),
  ),
});

export type AWSConnectionRequest = typeof AWSConnectionRequestSchema.Type;

export const AWSConnectionRequestSchema = ResourceInputProperties;

/**
 * The AWSConnectionRelationshipIssues constant lists ambiguous output choices.
 * Pass the raw AWS value for each listed field, or select a source
 * output in relationshipOverrides to enable resource references.
 */
export const AWSConnectionRelationshipIssues = [
  {
    propertyPath: ["LagId"],
    sourceType: "AWS::DirectConnect::Lag",
    sourceProperties: [["LagId"], ["LagArn"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

/**
 * The AWSConnectionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConnectionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("directconnect"),
  resource: Schema.tag("connection"),
});

/**
 * The AWSConnectionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConnectionResource<
  Props = AWSConnectionProps,
> extends ResourceDeclaration<
  typeof AWSConnectionResourceTypeSchema.Type,
  Props
> {
  /**
   * The ConnectionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConnectionArn() {
    return this.readOutput(
      "ConnectionArn",
      Schema.requiredKey(AWSConnectionOutputsSchema.fields.ConnectionArn),
    );
  }
  /**
   * The ConnectionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConnectionId() {
    return this.readOutput(
      "ConnectionId",
      Schema.requiredKey(AWSConnectionOutputsSchema.fields.ConnectionId),
    );
  }
  /**
   * The ConnectionState getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConnectionState() {
    return this.readOutput(
      "ConnectionState",
      Schema.requiredKey(AWSConnectionOutputsSchema.fields.ConnectionState),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSConnectionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSConnectionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSConnectionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConnectionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConnectionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConnectionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConnectionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConnectionResource(fields);
}

/**
 * The AWSConnection function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConnection = Effect.fn("AWSConnection")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSConnectionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSConnectionPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSConnectionResourceTypeSchema,
    {
      propsSchema: AWSConnectionPropsSchema,
      requestSchema: AWSConnectionRequestSchema,
      outputsSchema: AWSConnectionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSConnectionResource = createAWSConnectionDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
