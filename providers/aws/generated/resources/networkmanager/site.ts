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
  description: "A key-value pair to associate with a site resource.",
  identifier: "Tag",
});

const Location = Schema.Struct({
  Address: Schema.optionalKey(
    Schema.String.annotate({ description: "The physical address." }),
  ),
  Latitude: Schema.optionalKey(
    Schema.String.annotate({ description: "The latitude." }),
  ),
  Longitude: Schema.optionalKey(
    Schema.String.annotate({ description: "The longitude." }),
  ),
}).annotate({
  description: "The location of the site",
  identifier: "Location",
});

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "The description of the site." }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "The tags for the site." })
      .check(Schema.isUnique()),
  ),
  GlobalNetworkId: Schema.String.annotate({
    description: "The ID of the global network.",
  }),
  Location: Schema.optionalKey(Location),
});

export type AWSSiteProps = typeof AWSSitePropsSchema.Type;

export const AWSSiteResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "networkmanager",
  resource: "site",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["GlobalNetworkId"]],
  },
  primaryIdentifier: ["/properties/GlobalNetworkId", "/properties/SiteId"],
});

export const AWSSitePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSiteResourceSchema,
);

export type AWSSiteOutputs = typeof AWSSiteOutputsSchema.Type;

export const AWSSiteOutputsSchema = Schema.Struct({
  SiteId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the site." }),
  ),
  SiteArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the site.",
    }),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({ description: "The state of the site." }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The date and time that the device was created.",
    }),
  ),
  GlobalNetworkId: Schema.String.annotate({
    description: "The ID of the global network.",
  }),
});

export type AWSSiteRequest = typeof AWSSiteRequestSchema.Type;

export const AWSSiteRequestSchema = ResourceInputProperties;

/**
 * The AWSSiteResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSiteResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("networkmanager"),
  resource: Schema.tag("site"),
});

/**
 * The AWSSiteResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSiteResource<Props = AWSSiteProps> extends ResourceDeclaration<
  typeof AWSSiteResourceTypeSchema.Type,
  Props
> {
  /**
   * The SiteId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SiteId() {
    return this.readOutput(
      "SiteId",
      Schema.requiredKey(AWSSiteOutputsSchema.fields.SiteId),
    );
  }
  /**
   * The SiteArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SiteArn() {
    return this.readOutput(
      "SiteArn",
      Schema.requiredKey(AWSSiteOutputsSchema.fields.SiteArn),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSSiteOutputsSchema.fields.State),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSSiteOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The GlobalNetworkId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GlobalNetworkId() {
    return this.readOutput(
      "GlobalNetworkId",
      AWSSiteOutputsSchema.fields.GlobalNetworkId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSiteOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSSiteOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSiteDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSiteDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSSiteResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSiteResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSiteResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSiteResource(fields);
}

/**
 * The AWSSite function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSite = Effect.fn("AWSSite")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSiteProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSSitePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSSiteResourceTypeSchema, {
    propsSchema: AWSSitePropsSchema,
    requestSchema: AWSSiteRequestSchema,
    outputsSchema: AWSSiteOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSSiteResource = createAWSSiteDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
