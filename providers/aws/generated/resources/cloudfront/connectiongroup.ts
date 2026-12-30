// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "A string that contains ``Tag`` key.\n The string length should be between 1 and 128 characters. Valid characters include ``a-z``, ``A-Z``, ``0-9``, space, and the special characters ``_ - . : / = + @``.",
  }),
  Value: Schema.String.annotate({
    description:
      "A string that contains an optional ``Tag`` value.\n The string length should be between 0 and 256 characters. Valid characters include ``a-z``, ``A-Z``, ``0-9``, space, and the special characters ``_ - . : / = + @``.",
  }),
}).annotate({
  description: "A complex type that contains ``Tag`` key and ``Tag`` value.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag).annotate({
  description: "A complex type that contains zero or more ``Tag`` elements.",
});

export type AWSConnectionGroupProps = typeof AWSConnectionGroupPropsSchema.Type;

export const AWSConnectionGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloudfront",
    resource: "connectiongroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSConnectionGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({
      description: "The name of the connection group.",
    }),
    Tags: Schema.optionalKey(ResourceInputItems),
    Ipv6Enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "IPv6 is enabled for the connection group.",
      }),
    ),
    AnycastIpListId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("cloudfront"),
              resource: Schema.Literal("anycastiplist"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Id"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description: "The ID of the Anycast static IP list.",
        }),
      ]),
    ),
    Enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether the connection group is enabled.",
      }),
    ),
  }),
  AWSConnectionGroupResourceSchema,
);

export type AWSConnectionGroupOutputs =
  typeof AWSConnectionGroupOutputsSchema.Type;

export const AWSConnectionGroupOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Arn: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({ description: "", format: "date-time" }),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({ description: "", format: "date-time" }),
  ),
  RoutingEndpoint: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  Status: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  IsDefault: Schema.optionalKey(Schema.Boolean.annotate({ description: "" })),
  ETag: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export type AWSConnectionGroupRequest =
  typeof AWSConnectionGroupRequestSchema.Type;

export const AWSConnectionGroupRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the connection group.",
  }),
  Tags: Schema.optionalKey(ResourceInputItems),
  Ipv6Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "IPv6 is enabled for the connection group.",
    }),
  ),
  AnycastIpListId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the Anycast static IP list.",
    }),
  ),
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether the connection group is enabled.",
    }),
  ),
});

/**
 * The AWSConnectionGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConnectionGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudfront"),
  resource: Schema.tag("connectiongroup"),
});

/**
 * The AWSConnectionGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConnectionGroupResource<
  Props = AWSConnectionGroupProps,
> extends ResourceDeclaration<
  typeof AWSConnectionGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSConnectionGroupOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSConnectionGroupOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSConnectionGroupOutputsSchema.fields.CreatedTime),
    );
  }
  /**
   * The LastModifiedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime() {
    return this.readOutput(
      "LastModifiedTime",
      Schema.requiredKey(
        AWSConnectionGroupOutputsSchema.fields.LastModifiedTime,
      ),
    );
  }
  /**
   * The RoutingEndpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RoutingEndpoint() {
    return this.readOutput(
      "RoutingEndpoint",
      Schema.requiredKey(
        AWSConnectionGroupOutputsSchema.fields.RoutingEndpoint,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSConnectionGroupOutputsSchema.fields.Status),
    );
  }
  /**
   * The IsDefault getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IsDefault() {
    return this.readOutput(
      "IsDefault",
      Schema.requiredKey(AWSConnectionGroupOutputsSchema.fields.IsDefault),
    );
  }
  /**
   * The ETag getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ETag() {
    return this.readOutput(
      "ETag",
      Schema.requiredKey(AWSConnectionGroupOutputsSchema.fields.ETag),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSConnectionGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSConnectionGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSConnectionGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConnectionGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConnectionGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConnectionGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConnectionGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConnectionGroupResource(fields);
}

/**
 * The AWSConnectionGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConnectionGroup = Effect.fn("AWSConnectionGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSConnectionGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSConnectionGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSConnectionGroupResourceTypeSchema,
      {
        propsSchema: AWSConnectionGroupPropsSchema,
        requestSchema: AWSConnectionGroupRequestSchema,
        outputsSchema: AWSConnectionGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSConnectionGroupResource =
      createAWSConnectionGroupDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
