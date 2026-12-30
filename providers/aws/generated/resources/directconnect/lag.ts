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
  new globalThis.RegExp("^[1-9][0-9]*(M|G)bps$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[\\w \\-_,\\/]{1,200}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z-]*:directconnect:[a-z0-9-]+:[0-9]{12}:dxlag\\/dxlag-[a-z0-9]{8,21}$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^dxlag-[a-z0-9]{8,21}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^(requested|pending|available|down|deleting|deleted|unknown)$",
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
  ProviderName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the service provider associated with the requested LAG.",
    }),
  ),
  RequestMACSec: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether you want the LAG to support MAC Security (MACsec).",
    }),
  ),
  ConnectionsBandwidth: Schema.String.annotate({
    description:
      "The bandwidth of the individual physical dedicated connections bundled by the LAG.",
  }).check(resourcePattern_1),
  LagName: Schema.String.annotate({
    description: "The name of the LAG.",
  }).check(resourcePattern_2),
  MinimumLinks: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The minimum number of physical dedicated connections that must be operational for the LAG itself to be operational.",
    }).check(Schema.isInt()),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "The tags associated with the LAG." })
      .check(Schema.isUnique()),
  ),
  Location: Schema.String.annotate({
    description: "The location for the LAG.",
  }).check(resourcePattern_3),
});

export type AWSLagProps = typeof AWSLagPropsSchema.Type;

export const AWSLagResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "directconnect",
  resource: "lag",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "destroyBeforeCreate",
    properties: [
      ["ConnectionsBandwidth"],
      ["Location"],
      ["ProviderName"],
      ["RequestMACSec"],
    ],
  },
  primaryIdentifier: ["/properties/LagArn"],
});

export const AWSLagPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLagResourceSchema,
);

export type AWSLagOutputs = typeof AWSLagOutputsSchema.Type;

export const AWSLagOutputsSchema = Schema.Struct({
  LagArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the LAG." }).check(
      resourcePattern_4,
    ),
  ),
  LagId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the LAG." }).check(
      resourcePattern_5,
    ),
  ),
  LagState: Schema.optionalKey(
    Schema.String.annotate({ description: "The state of the LAG." }).check(
      resourcePattern_6,
    ),
  ),
});

export type AWSLagRequest = typeof AWSLagRequestSchema.Type;

export const AWSLagRequestSchema = ResourceInputProperties;

/**
 * The AWSLagResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLagResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("directconnect"),
  resource: Schema.tag("lag"),
});

/**
 * The AWSLagResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLagResource<Props = AWSLagProps> extends ResourceDeclaration<
  typeof AWSLagResourceTypeSchema.Type,
  Props
> {
  /**
   * The LagArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LagArn() {
    return this.readOutput(
      "LagArn",
      Schema.requiredKey(AWSLagOutputsSchema.fields.LagArn),
    );
  }
  /**
   * The LagId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LagId() {
    return this.readOutput(
      "LagId",
      Schema.requiredKey(AWSLagOutputsSchema.fields.LagId),
    );
  }
  /**
   * The LagState getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LagState() {
    return this.readOutput(
      "LagState",
      Schema.requiredKey(AWSLagOutputsSchema.fields.LagState),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLagOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSLagOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLagDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLagDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSLagResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLagResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLagResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLagResource(fields);
}

/**
 * The AWSLag function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLag = Effect.fn("AWSLag")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLagProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSLagPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSLagResourceTypeSchema, {
    propsSchema: AWSLagPropsSchema,
    requestSchema: AWSLagRequestSchema,
    outputsSchema: AWSLagOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSLagResource = createAWSLagDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
