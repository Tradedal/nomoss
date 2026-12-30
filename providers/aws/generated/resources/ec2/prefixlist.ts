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
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(256))),
}).annotate({ identifier: "Tag" });

const Entry = Schema.Struct({
  Cidr: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(46)),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(255)),
  ),
}).annotate({ identifier: "Entry" });

const ResourceInputProperties = Schema.Struct({
  PrefixListName: Schema.String.annotate({
    description: "Name of Prefix List.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  AddressFamily: Schema.Literals(["IPv4", "IPv6"]).annotate({
    description: "Ip Version of Prefix List.",
  }),
  MaxEntries: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Max Entries of Prefix List.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({ description: "Tags for Prefix List" }),
  ),
  Entries: Schema.optionalKey(
    Schema.Array(Entry).annotate({ description: "Entries of Prefix List." }),
  ),
});

export type AWSPrefixListProps = typeof AWSPrefixListPropsSchema.Type;

export const AWSPrefixListResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ec2",
  resource: "prefixlist",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/PrefixListId"],
});

export const AWSPrefixListPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPrefixListResourceSchema,
);

export type AWSPrefixListOutputs = typeof AWSPrefixListOutputsSchema.Type;

export const AWSPrefixListOutputsSchema = Schema.Struct({
  PrefixListId: Schema.optionalKey(
    Schema.String.annotate({ description: "Id of Prefix List." }),
  ),
  OwnerId: Schema.optionalKey(
    Schema.String.annotate({ description: "Owner Id of Prefix List." }),
  ),
  Version: Schema.optionalKey(
    Schema.Number.annotate({ description: "Version of Prefix List." }).check(
      Schema.isInt(),
    ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the Prefix List.",
    }),
  ),
});

export type AWSPrefixListRequest = typeof AWSPrefixListRequestSchema.Type;

export const AWSPrefixListRequestSchema = ResourceInputProperties;

/**
 * The AWSPrefixListResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPrefixListResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("prefixlist"),
});

/**
 * The AWSPrefixListResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPrefixListResource<
  Props = AWSPrefixListProps,
> extends ResourceDeclaration<
  typeof AWSPrefixListResourceTypeSchema.Type,
  Props
> {
  /**
   * The PrefixListId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PrefixListId() {
    return this.readOutput(
      "PrefixListId",
      Schema.requiredKey(AWSPrefixListOutputsSchema.fields.PrefixListId),
    );
  }
  /**
   * The OwnerId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OwnerId() {
    return this.readOutput(
      "OwnerId",
      Schema.requiredKey(AWSPrefixListOutputsSchema.fields.OwnerId),
    );
  }
  /**
   * The Version getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Version() {
    return this.readOutput(
      "Version",
      Schema.requiredKey(AWSPrefixListOutputsSchema.fields.Version),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSPrefixListOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPrefixListOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPrefixListOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPrefixListDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPrefixListDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPrefixListResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPrefixListResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPrefixListResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPrefixListResource(fields);
}

/**
 * The AWSPrefixList function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPrefixList = Effect.fn("AWSPrefixList")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPrefixListProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPrefixListPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPrefixListResourceTypeSchema,
    {
      propsSchema: AWSPrefixListPropsSchema,
      requestSchema: AWSPrefixListRequestSchema,
      outputsSchema: AWSPrefixListOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPrefixListResource = createAWSPrefixListDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
