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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const KeyValueStoreAssociation = Schema.Struct({
  KeyValueStoreARN: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("cloudfront"),
          resource: Schema.Literal("keyvaluestore"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Arn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the key value store association.",
    }),
  ]),
}).annotate({
  description: "The key value store association.",
  identifier: "KeyValueStoreAssociation",
});

const ConnectionFunctionConfig = Schema.Struct({
  Comment: Schema.String.annotate({
    description:
      "A comment to describe the function. The comment cannot be longer than 128 characters.",
  }),
  Runtime: Schema.Literal("cloudfront-js-2.0").annotate({
    description: "The function's runtime environment version.",
  }),
  KeyValueStoreAssociations: Schema.optionalKey(
    Schema.Array(KeyValueStoreAssociation)
      .annotate({
        description: "The configuration for the key value store associations.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "Contains configuration information about a CloudFront function.",
  identifier: "ConnectionFunctionConfig",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "A string that contains ``Tag`` key.\n The string length should be between 1 and 128 characters. Valid characters include ``a-z``, ``A-Z``, ``0-9``, space, and the special characters ``_ - . : / = + @``.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description:
      "A string that contains an optional ``Tag`` value.\n The string length should be between 0 and 256 characters. Valid characters include ``a-z``, ``A-Z``, ``0-9``, space, and the special characters ``_ - . : / = + @``.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_1),
}).annotate({
  description: "A complex type that contains ``Tag`` key and ``Tag`` value.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag).annotate({
  description: "A complex type that contains zero or more ``Tag`` elements.",
});

const KeyValueStoreAssociation_1 = Schema.Struct({
  KeyValueStoreARN: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the key value store association.",
  }),
}).annotate({
  description: "The key value store association.",
  identifier: "KeyValueStoreAssociation_1",
});

const ConnectionFunctionConfig_1 = Schema.Struct({
  Comment: Schema.String.annotate({
    description:
      "A comment to describe the function. The comment cannot be longer than 128 characters.",
  }),
  Runtime: Schema.Literal("cloudfront-js-2.0").annotate({
    description: "The function's runtime environment version.",
  }),
  KeyValueStoreAssociations: Schema.optionalKey(
    Schema.Array(KeyValueStoreAssociation_1)
      .annotate({
        description: "The configuration for the key value store associations.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "Contains configuration information about a CloudFront function.",
  identifier: "ConnectionFunctionConfig_1",
});

export type AWSConnectionFunctionProps =
  typeof AWSConnectionFunctionPropsSchema.Type;

export const AWSConnectionFunctionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloudfront",
    resource: "connectionfunction",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["ConnectionFunctionConfig", "Runtime"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSConnectionFunctionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({
      description: "The connection function name.",
    }),
    ConnectionFunctionCode: Schema.String.annotate({
      description: "The code for the connection function.",
    }),
    ConnectionFunctionConfig: ConnectionFunctionConfig,
    AutoPublish: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "A flag that determines whether to automatically publish the function to the ``LIVE`` stage when it’s created. To automatically publish to the ``LIVE`` stage, set this property to ``true``.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSConnectionFunctionResourceSchema,
);

export type AWSConnectionFunctionOutputs =
  typeof AWSConnectionFunctionOutputsSchema.Type;

export const AWSConnectionFunctionOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  ConnectionFunctionArn: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  Stage: Schema.optionalKey(
    Schema.Literals(["DEVELOPMENT", "LIVE"]).annotate({ description: "" }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals([
      "UNPUBLISHED",
      "DEPLOYED",
      "UNASSOCIATED",
      "PUBLISHING",
      "IN_PROGRESS",
    ]).annotate({ description: "" }),
  ),
  ETag: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({ description: "", format: "date-time" }),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({ description: "", format: "date-time" }),
  ),
});

export type AWSConnectionFunctionRequest =
  typeof AWSConnectionFunctionRequestSchema.Type;

export const AWSConnectionFunctionRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The connection function name.",
  }),
  ConnectionFunctionCode: Schema.String.annotate({
    description: "The code for the connection function.",
  }),
  ConnectionFunctionConfig: ConnectionFunctionConfig_1,
  AutoPublish: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A flag that determines whether to automatically publish the function to the ``LIVE`` stage when it’s created. To automatically publish to the ``LIVE`` stage, set this property to ``true``.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSConnectionFunctionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConnectionFunctionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudfront"),
  resource: Schema.tag("connectionfunction"),
});

/**
 * The AWSConnectionFunctionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConnectionFunctionResource<
  Props = AWSConnectionFunctionProps,
> extends ResourceDeclaration<
  typeof AWSConnectionFunctionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSConnectionFunctionOutputsSchema.fields.Id),
    );
  }
  /**
   * The ConnectionFunctionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConnectionFunctionArn() {
    return this.readOutput(
      "ConnectionFunctionArn",
      Schema.requiredKey(
        AWSConnectionFunctionOutputsSchema.fields.ConnectionFunctionArn,
      ),
    );
  }
  /**
   * The Stage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Stage() {
    return this.readOutput(
      "Stage",
      Schema.requiredKey(AWSConnectionFunctionOutputsSchema.fields.Stage),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSConnectionFunctionOutputsSchema.fields.Status),
    );
  }
  /**
   * The ETag getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ETag() {
    return this.readOutput(
      "ETag",
      Schema.requiredKey(AWSConnectionFunctionOutputsSchema.fields.ETag),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSConnectionFunctionOutputsSchema.fields.CreatedTime),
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
        AWSConnectionFunctionOutputsSchema.fields.LastModifiedTime,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSConnectionFunctionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSConnectionFunctionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSConnectionFunctionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConnectionFunctionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConnectionFunctionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConnectionFunctionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConnectionFunctionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConnectionFunctionResource(fields);
}

/**
 * The AWSConnectionFunction function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConnectionFunction = Effect.fn("AWSConnectionFunction")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSConnectionFunctionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSConnectionFunctionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSConnectionFunctionResourceTypeSchema,
      {
        propsSchema: AWSConnectionFunctionPropsSchema,
        requestSchema: AWSConnectionFunctionRequestSchema,
        outputsSchema: AWSConnectionFunctionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSConnectionFunctionResource =
      createAWSConnectionFunctionDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
