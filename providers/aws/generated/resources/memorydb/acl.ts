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
  new globalThis.RegExp("^(?!aws:)[a-zA-Z0-9 _\\.\\/=+:\\-@]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9 _\\.\\/=+:\\-@]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[a-z][a-z0-9\\\\-]*", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with 'aws:'. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_2),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  ACLName: Schema.String.annotate({
    description: "The name of the acl.",
  }).check(resourcePattern_3),
  UserNames: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({ description: "List of users associated to this acl." })
      .check(Schema.isUnique()),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this cluster.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSACLProps = typeof AWSACLPropsSchema.Type;

export const AWSACLResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "memorydb",
  resource: "acl",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ACLName"]],
  },
  primaryIdentifier: ["/properties/ACLName"],
});

export const AWSACLPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSACLResourceSchema,
);

export type AWSACLOutputs = typeof AWSACLOutputsSchema.Type;

export const AWSACLOutputsSchema = Schema.Struct({
  Status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates acl status. Can be "creating", "active", "modifying", "deleting".',
    }),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the acl.",
    }),
  ),
  ACLName: Schema.String.annotate({
    description: "The name of the acl.",
  }).check(resourcePattern_3),
});

export type AWSACLRequest = typeof AWSACLRequestSchema.Type;

export const AWSACLRequestSchema = ResourceInputProperties;

/**
 * The AWSACLResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSACLResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("memorydb"),
  resource: Schema.tag("acl"),
});

/**
 * The AWSACLResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSACLResource<Props = AWSACLProps> extends ResourceDeclaration<
  typeof AWSACLResourceTypeSchema.Type,
  Props
> {
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSACLOutputsSchema.fields.Status),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSACLOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ACLName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ACLName() {
    return this.readOutput("ACLName", AWSACLOutputsSchema.fields.ACLName);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSACLOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSACLOutputsSchema.fields, name);
  }
}

/**
 * The createAWSACLDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSACLDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSACLResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSACLResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSACLResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSACLResource(fields);
}

/**
 * The AWSACL function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSACL = Effect.fn("AWSACL")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSACLProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSACLPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSACLResourceTypeSchema, {
    propsSchema: AWSACLPropsSchema,
    requestSchema: AWSACLRequestSchema,
    outputsSchema: AWSACLOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSACLResource = createAWSACLDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
