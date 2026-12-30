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

const KeyGroupConfig = Schema.Struct({
  Comment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A comment to describe the key group. The comment cannot be longer than 128 characters.",
    }),
  ),
  Items: Schema.Array(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("cloudfront"),
            resource: Schema.Literal("publickey"),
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
      Schema.String,
    ]),
  ).annotate({
    description:
      "A list of the identifiers of the public keys in the key group.",
  }),
  Name: Schema.String.annotate({
    description: "A name to identify the key group.",
  }),
}).annotate({
  description:
    "A key group configuration.\n A key group contains a list of public keys that you can use with [CloudFront signed URLs and signed cookies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html).",
  identifier: "KeyGroupConfig",
});

const KeyGroupConfig_1 = Schema.Struct({
  Comment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A comment to describe the key group. The comment cannot be longer than 128 characters.",
    }),
  ),
  Items: Schema.Array(Schema.String).annotate({
    description:
      "A list of the identifiers of the public keys in the key group.",
  }),
  Name: Schema.String.annotate({
    description: "A name to identify the key group.",
  }),
}).annotate({
  description:
    "A key group configuration.\n A key group contains a list of public keys that you can use with [CloudFront signed URLs and signed cookies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html).",
  identifier: "KeyGroupConfig_1",
});

export type AWSKeyGroupProps = typeof AWSKeyGroupPropsSchema.Type;

export const AWSKeyGroupResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "cloudfront",
  resource: "keygroup",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Id"],
});

export const AWSKeyGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({ KeyGroupConfig: KeyGroupConfig }),
  AWSKeyGroupResourceSchema,
);

export type AWSKeyGroupOutputs = typeof AWSKeyGroupOutputsSchema.Type;

export const AWSKeyGroupOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  LastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
});

export type AWSKeyGroupRequest = typeof AWSKeyGroupRequestSchema.Type;

export const AWSKeyGroupRequestSchema = Schema.Struct({
  KeyGroupConfig: KeyGroupConfig_1,
});

/**
 * The AWSKeyGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSKeyGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudfront"),
  resource: Schema.tag("keygroup"),
});

/**
 * The AWSKeyGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSKeyGroupResource<
  Props = AWSKeyGroupProps,
> extends ResourceDeclaration<
  typeof AWSKeyGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSKeyGroupOutputsSchema.fields.Id),
    );
  }
  /**
   * The LastModifiedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime() {
    return this.readOutput(
      "LastModifiedTime",
      Schema.requiredKey(AWSKeyGroupOutputsSchema.fields.LastModifiedTime),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSKeyGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSKeyGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSKeyGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSKeyGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSKeyGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSKeyGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSKeyGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSKeyGroupResource(fields);
}

/**
 * The AWSKeyGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSKeyGroup = Effect.fn("AWSKeyGroup")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSKeyGroupProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSKeyGroupPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSKeyGroupResourceTypeSchema,
    {
      propsSchema: AWSKeyGroupPropsSchema,
      requestSchema: AWSKeyGroupRequestSchema,
      outputsSchema: AWSKeyGroupOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSKeyGroupResource = createAWSKeyGroupDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
