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
      "<p>A list of HTTP package configuration parameters for this VOD source.</p>",
  }),
  SourceLocationName: Schema.String,
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "The tags to assign to the VOD source." })
      .check(Schema.isUnique()),
  ),
  VodSourceName: Schema.String,
});

export type AWSVodSourceProps = typeof AWSVodSourcePropsSchema.Type;

export const AWSVodSourceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "mediatailor",
  resource: "vodsource",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["SourceLocationName"], ["VodSourceName"]],
  },
  primaryIdentifier: [
    "/properties/SourceLocationName",
    "/properties/VodSourceName",
  ],
});

export const AWSVodSourcePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSVodSourceResourceSchema,
);

export type AWSVodSourceOutputs = typeof AWSVodSourceOutputsSchema.Type;

export const AWSVodSourceOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The ARN of the VOD source.</p>",
    }),
  ),
  SourceLocationName: Schema.String,
  VodSourceName: Schema.String,
});

export type AWSVodSourceRequest = typeof AWSVodSourceRequestSchema.Type;

export const AWSVodSourceRequestSchema = ResourceInputProperties;

/**
 * The AWSVodSourceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVodSourceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mediatailor"),
  resource: Schema.tag("vodsource"),
});

/**
 * The AWSVodSourceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVodSourceResource<
  Props = AWSVodSourceProps,
> extends ResourceDeclaration<
  typeof AWSVodSourceResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSVodSourceOutputsSchema.fields.Arn),
    );
  }
  /**
   * The SourceLocationName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SourceLocationName() {
    return this.readOutput(
      "SourceLocationName",
      AWSVodSourceOutputsSchema.fields.SourceLocationName,
    );
  }
  /**
   * The VodSourceName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VodSourceName() {
    return this.readOutput(
      "VodSourceName",
      AWSVodSourceOutputsSchema.fields.VodSourceName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVodSourceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSVodSourceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSVodSourceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVodSourceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVodSourceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVodSourceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVodSourceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVodSourceResource(fields);
}

/**
 * The AWSVodSource function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVodSource = Effect.fn("AWSVodSource")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSVodSourceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSVodSourcePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSVodSourceResourceTypeSchema,
    {
      propsSchema: AWSVodSourcePropsSchema,
      requestSchema: AWSVodSourceRequestSchema,
      outputsSchema: AWSVodSourceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSVodSourceResource = createAWSVodSourceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
