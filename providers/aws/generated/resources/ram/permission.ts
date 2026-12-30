// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag);

export type AWSPermissionProps = typeof AWSPermissionPropsSchema.Type;

export const AWSPermissionResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ram",
  resource: "permission",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["ResourceType"], ["PolicyTemplate"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSPermissionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({
      description: "The name of the permission.",
    }),
    ResourceType: Schema.String.annotate({
      description: "The resource type this permission can be used with.",
    }),
    PolicyTemplate: Schema.Record(
      Schema.String,
      ResourceInputJsonSchema,
    ).annotate({ description: "Policy template for the permission." }),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSPermissionResourceSchema,
);

export type AWSPermissionOutputs = typeof AWSPermissionOutputsSchema.Type;

export const AWSPermissionOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  Version: Schema.optionalKey(
    Schema.String.annotate({ description: "Version of the permission." }),
  ),
  IsResourceTypeDefault: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Set to true to use this as the default permission.",
    }),
  ),
  PermissionType: Schema.optionalKey(Schema.String),
});

export type AWSPermissionRequest = typeof AWSPermissionRequestSchema.Type;

export const AWSPermissionRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({ description: "The name of the permission." }),
  ResourceType: Schema.String.annotate({
    description: "The resource type this permission can be used with.",
  }),
  PolicyTemplate: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({ description: "Policy template for the permission." }),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSPermissionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPermissionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ram"),
  resource: Schema.tag("permission"),
});

/**
 * The AWSPermissionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPermissionResource<
  Props = AWSPermissionProps,
> extends ResourceDeclaration<
  typeof AWSPermissionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSPermissionOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Version getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Version() {
    return this.readOutput(
      "Version",
      Schema.requiredKey(AWSPermissionOutputsSchema.fields.Version),
    );
  }
  /**
   * The IsResourceTypeDefault getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IsResourceTypeDefault() {
    return this.readOutput(
      "IsResourceTypeDefault",
      Schema.requiredKey(
        AWSPermissionOutputsSchema.fields.IsResourceTypeDefault,
      ),
    );
  }
  /**
   * The PermissionType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PermissionType() {
    return this.readOutput(
      "PermissionType",
      Schema.requiredKey(AWSPermissionOutputsSchema.fields.PermissionType),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPermissionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPermissionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPermissionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPermissionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPermissionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPermissionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPermissionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPermissionResource(fields);
}

/**
 * The AWSPermission function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPermission = Effect.fn("AWSPermission")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPermissionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPermissionPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPermissionResourceTypeSchema,
    {
      propsSchema: AWSPermissionPropsSchema,
      requestSchema: AWSPermissionRequestSchema,
      outputsSchema: AWSPermissionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPermissionResource = createAWSPermissionDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
