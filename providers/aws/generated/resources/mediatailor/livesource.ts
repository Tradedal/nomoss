// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const Type = Schema.Literals(["DASH", "HLS"]).annotate({ identifier: "Type" });

const HttpPackageConfiguration = Schema.Struct({
  Path: Schema.String.annotate({
    description:
      "<p>The relative path to the URL for this VOD source. This is combined with <code>SourceLocation::HttpConfiguration::BaseUrl</code> to form a valid URL.</p>",
  }),
  SourceGroup: Schema.String.annotate({
    description:
      "<p>The name of the source group. This has to match one of the <code>Channel::Outputs::SourceGroup</code>.</p>",
  }),
  Type: Type,
}).annotate({
  description:
    "<p>The HTTP package configuration properties for the requested VOD source.</p>",
  identifier: "HttpPackageConfiguration",
});

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  HttpPackageConfigurations: Schema.Array(HttpPackageConfiguration).annotate({
    description:
      "<p>A list of HTTP package configuration parameters for this live source.</p>",
  }),
  LiveSourceName: Schema.String,
  SourceLocationName: Schema.String,
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "The tags to assign to the live source." })
      .check(Schema.isUnique()),
  ),
});

export type AWSLiveSourceProps = typeof AWSLiveSourcePropsSchema.Type;

export const AWSLiveSourceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "mediatailor",
  resource: "livesource",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["LiveSourceName"], ["SourceLocationName"]],
  },
  primaryIdentifier: [
    "/properties/LiveSourceName",
    "/properties/SourceLocationName",
  ],
});

export const AWSLiveSourcePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLiveSourceResourceSchema,
);

export type AWSLiveSourceOutputs = typeof AWSLiveSourceOutputsSchema.Type;

export const AWSLiveSourceOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The ARN of the live source.</p>",
    }),
  ),
  LiveSourceName: Schema.String,
  SourceLocationName: Schema.String,
});

export type AWSLiveSourceRequest = typeof AWSLiveSourceRequestSchema.Type;

export const AWSLiveSourceRequestSchema = ResourceInputProperties;

/**
 * The AWSLiveSourceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLiveSourceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mediatailor"),
  resource: Schema.tag("livesource"),
});

/**
 * The AWSLiveSourceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLiveSourceResource<
  Props = AWSLiveSourceProps,
> extends ResourceDeclaration<
  typeof AWSLiveSourceResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSLiveSourceOutputsSchema.fields.Arn),
    );
  }
  /**
   * The LiveSourceName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LiveSourceName() {
    return this.readOutput(
      "LiveSourceName",
      AWSLiveSourceOutputsSchema.fields.LiveSourceName,
    );
  }
  /**
   * The SourceLocationName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SourceLocationName() {
    return this.readOutput(
      "SourceLocationName",
      AWSLiveSourceOutputsSchema.fields.SourceLocationName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLiveSourceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSLiveSourceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLiveSourceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLiveSourceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLiveSourceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLiveSourceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLiveSourceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLiveSourceResource(fields);
}

/**
 * The AWSLiveSource function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLiveSource = Effect.fn("AWSLiveSource")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLiveSourceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSLiveSourcePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSLiveSourceResourceTypeSchema,
    {
      propsSchema: AWSLiveSourcePropsSchema,
      requestSchema: AWSLiveSourceRequestSchema,
      outputsSchema: AWSLiveSourceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSLiveSourceResource = createAWSLiveSourceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
