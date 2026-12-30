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

const S3WordsList = Schema.Struct({
  BucketName: Schema.String,
  ObjectKey: Schema.String,
}).annotate({ identifier: "S3WordsList" });

const Criteria = Schema.Union(
  [
    Schema.Struct({
      Regex: Schema.String.annotate({
        description: "The S3 object key for the AllowList.",
      }),
    }).annotate({
      description: "The regex or s3 object to use for the AllowList.",
    }),
    Schema.Struct({ S3WordsList: S3WordsList }).annotate({
      description: "The regex or s3 object to use for the AllowList.",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "Criteria" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The tag's key." }),
  Value: Schema.String.annotate({ description: "The tag's value." }),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({ description: "Name of AllowList." }),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "Description of AllowList." }),
  ),
  Criteria: Criteria,
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "A collection of tags associated with a resource",
    }),
  ),
});

const Status = Schema.Literals([
  "OK",
  "S3_OBJECT_NOT_FOUND",
  "S3_USER_ACCESS_DENIED",
  "S3_OBJECT_ACCESS_DENIED",
  "S3_THROTTLED",
  "S3_OBJECT_OVERSIZE",
  "S3_OBJECT_EMPTY",
  "UNKNOWN_ERROR",
]).annotate({
  description: "The status for the AllowList",
  identifier: "Status",
});

export type AWSAllowListProps = typeof AWSAllowListPropsSchema.Type;

export const AWSAllowListResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "macie",
  resource: "allowlist",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Id"],
});

export const AWSAllowListPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAllowListResourceSchema,
);

export type AWSAllowListOutputs = typeof AWSAllowListOutputsSchema.Type;

export const AWSAllowListOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "AllowList ID." }),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "AllowList ARN." }),
  ),
  Status: Schema.optionalKey(Status),
});

export type AWSAllowListRequest = typeof AWSAllowListRequestSchema.Type;

export const AWSAllowListRequestSchema = ResourceInputProperties;

/**
 * The AWSAllowListResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAllowListResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("macie"),
  resource: Schema.tag("allowlist"),
});

/**
 * The AWSAllowListResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAllowListResource<
  Props = AWSAllowListProps,
> extends ResourceDeclaration<
  typeof AWSAllowListResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSAllowListOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSAllowListOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSAllowListOutputsSchema.fields.Status),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAllowListOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAllowListOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAllowListDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAllowListDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAllowListResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAllowListResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAllowListResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAllowListResource(fields);
}

/**
 * The AWSAllowList function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAllowList = Effect.fn("AWSAllowList")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAllowListProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAllowListPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAllowListResourceTypeSchema,
    {
      propsSchema: AWSAllowListPropsSchema,
      requestSchema: AWSAllowListRequestSchema,
      outputsSchema: AWSAllowListOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAllowListResource = createAWSAllowListDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
