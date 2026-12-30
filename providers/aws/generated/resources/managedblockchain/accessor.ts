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
  new globalThis.RegExp("^arn:.+:.+:.+:.+:.+$", "u"),
);

const AccessorType = Schema.Literal("BILLING_TOKEN").annotate({
  identifier: "AccessorType",
});

const NetworkAccessorType = Schema.Literals([
  "ETHEREUM_GOERLI",
  "ETHEREUM_MAINNET",
  "ETHEREUM_MAINNET_AND_GOERLI",
  "POLYGON_MAINNET",
  "POLYGON_MUMBAI",
]).annotate({ identifier: "NetworkAccessorType" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  AccessorType: AccessorType,
  NetworkType: Schema.optionalKey(NetworkAccessorType),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

const AccessorStatus = Schema.Literals([
  "AVAILABLE",
  "PENDING_DELETION",
  "DELETED",
]).annotate({ identifier: "AccessorStatus" });

export type AWSAccessorProps = typeof AWSAccessorPropsSchema.Type;

export const AWSAccessorResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "managedblockchain",
  resource: "accessor",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["AccessorType"], ["NetworkType"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSAccessorPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAccessorResourceSchema,
);

export type AWSAccessorOutputs = typeof AWSAccessorOutputsSchema.Type;

export const AWSAccessorOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1011),
      resourcePattern_1,
    ),
  ),
  Id: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(32)),
  ),
  BillingToken: Schema.optionalKey(
    Schema.String.check(Schema.isMinCodePoints(42), Schema.isMaxCodePoints(42)),
  ),
  CreationDate: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(AccessorStatus),
});

export type AWSAccessorRequest = typeof AWSAccessorRequestSchema.Type;

export const AWSAccessorRequestSchema = ResourceInputProperties;

/**
 * The AWSAccessorResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAccessorResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("managedblockchain"),
  resource: Schema.tag("accessor"),
});

/**
 * The AWSAccessorResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAccessorResource<
  Props = AWSAccessorProps,
> extends ResourceDeclaration<
  typeof AWSAccessorResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSAccessorOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSAccessorOutputsSchema.fields.Id),
    );
  }
  /**
   * The BillingToken getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BillingToken() {
    return this.readOutput(
      "BillingToken",
      Schema.requiredKey(AWSAccessorOutputsSchema.fields.BillingToken),
    );
  }
  /**
   * The CreationDate getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationDate() {
    return this.readOutput(
      "CreationDate",
      Schema.requiredKey(AWSAccessorOutputsSchema.fields.CreationDate),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSAccessorOutputsSchema.fields.Status),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAccessorOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAccessorOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAccessorDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAccessorDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAccessorResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAccessorResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAccessorResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAccessorResource(fields);
}

/**
 * The AWSAccessor function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAccessor = Effect.fn("AWSAccessor")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAccessorProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAccessorPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAccessorResourceTypeSchema,
    {
      propsSchema: AWSAccessorPropsSchema,
      requestSchema: AWSAccessorRequestSchema,
      outputsSchema: AWSAccessorOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAccessorResource = createAWSAccessorDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
