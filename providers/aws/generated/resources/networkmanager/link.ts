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

const Bandwidth = Schema.Struct({
  DownloadSpeed: Schema.optionalKey(
    Schema.Number.annotate({ description: "Download speed in Mbps." }).check(
      Schema.isInt(),
    ),
  ),
  UploadSpeed: Schema.optionalKey(
    Schema.Number.annotate({ description: "Upload speed in Mbps." }).check(
      Schema.isInt(),
    ),
  ),
}).annotate({
  description: "The bandwidth for the link.",
  identifier: "Bandwidth",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }),
}).annotate({
  description: "A key-value pair to associate with a link resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  GlobalNetworkId: Schema.String.annotate({
    description: "The ID of the global network.",
  }),
  SiteId: Schema.String.annotate({ description: "The ID of the site" }),
  Bandwidth: Bandwidth,
  Provider: Schema.optionalKey(
    Schema.String.annotate({ description: "The provider of the link." }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "The description of the link." }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "The tags for the link." })
      .check(Schema.isUnique()),
  ),
  Type: Schema.optionalKey(
    Schema.String.annotate({ description: "The type of the link." }),
  ),
});

export type AWSLinkProps = typeof AWSLinkPropsSchema.Type;

export const AWSLinkResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "networkmanager",
  resource: "link",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["GlobalNetworkId"], ["SiteId"]],
  },
  primaryIdentifier: ["/properties/GlobalNetworkId", "/properties/LinkId"],
});

export const AWSLinkPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLinkResourceSchema,
);

export type AWSLinkOutputs = typeof AWSLinkOutputsSchema.Type;

export const AWSLinkOutputsSchema = Schema.Struct({
  LinkId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the link." }),
  ),
  LinkArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the link.",
    }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The date and time that the device was created.",
    }),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({ description: "The state of the link." }),
  ),
  GlobalNetworkId: Schema.String.annotate({
    description: "The ID of the global network.",
  }),
});

export type AWSLinkRequest = typeof AWSLinkRequestSchema.Type;

export const AWSLinkRequestSchema = ResourceInputProperties;

/**
 * The AWSLinkResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLinkResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("networkmanager"),
  resource: Schema.tag("link"),
});

/**
 * The AWSLinkResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLinkResource<Props = AWSLinkProps> extends ResourceDeclaration<
  typeof AWSLinkResourceTypeSchema.Type,
  Props
> {
  /**
   * The LinkId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LinkId() {
    return this.readOutput(
      "LinkId",
      Schema.requiredKey(AWSLinkOutputsSchema.fields.LinkId),
    );
  }
  /**
   * The LinkArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LinkArn() {
    return this.readOutput(
      "LinkArn",
      Schema.requiredKey(AWSLinkOutputsSchema.fields.LinkArn),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSLinkOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSLinkOutputsSchema.fields.State),
    );
  }
  /**
   * The GlobalNetworkId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GlobalNetworkId() {
    return this.readOutput(
      "GlobalNetworkId",
      AWSLinkOutputsSchema.fields.GlobalNetworkId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLinkOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSLinkOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLinkDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLinkDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSLinkResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLinkResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLinkResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLinkResource(fields);
}

/**
 * The AWSLink function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLink = Effect.fn("AWSLink")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLinkProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSLinkPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSLinkResourceTypeSchema, {
    propsSchema: AWSLinkPropsSchema,
    requestSchema: AWSLinkRequestSchema,
    outputsSchema: AWSLinkOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSLinkResource = createAWSLinkDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
