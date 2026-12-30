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
  new globalThis.RegExp("(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isUnique());

export type AWSResolverQueryLoggingConfigProps =
  typeof AWSResolverQueryLoggingConfigPropsSchema.Type;

export const AWSResolverQueryLoggingConfigResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "route53resolver",
    resource: "resolverqueryloggingconfig",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["DestinationArn"], ["Tags"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSResolverQueryLoggingConfigPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description: "ResolverQueryLogConfigName",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(64),
        resourcePattern_1,
      ),
    ),
    DestinationArn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("logs"),
              resource: Schema.Literal("loggroup"),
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
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("s3"),
              resource: Schema.Literal("bucket"),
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
        Schema.String.annotate({ description: "destination arn" }).check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(600),
        ),
      ]),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSResolverQueryLoggingConfigResourceSchema,
);

export type AWSResolverQueryLoggingConfigOutputs =
  typeof AWSResolverQueryLoggingConfigOutputsSchema.Type;

export const AWSResolverQueryLoggingConfigOutputsSchema = Schema.Struct({
  OwnerId: Schema.optionalKey(
    Schema.String.annotate({ description: "AccountId" }).check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(32),
    ),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(["CREATING", "CREATED", "DELETING", "FAILED"]).annotate({
      description:
        "ResolverQueryLogConfigStatus, possible values are CREATING, CREATED, DELETED AND FAILED.",
    }),
  ),
  ShareStatus: Schema.optionalKey(
    Schema.Literals(["NOT_SHARED", "SHARED_WITH_ME", "SHARED_BY_ME"]).annotate({
      description:
        "ShareStatus, possible values are NOT_SHARED, SHARED_WITH_ME, SHARED_BY_ME.",
    }),
  ),
  AssociationCount: Schema.optionalKey(
    Schema.Number.annotate({ description: "Count" }).check(Schema.isInt()),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "Arn" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(600),
    ),
  ),
  CreatorRequestId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The id of the creator request.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({ description: "Rfc3339TimeString" }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(40),
    ),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "ResourceId" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
    ),
  ),
});

export type AWSResolverQueryLoggingConfigRequest =
  typeof AWSResolverQueryLoggingConfigRequestSchema.Type;

export const AWSResolverQueryLoggingConfigRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "ResolverQueryLogConfigName" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
  ),
  DestinationArn: Schema.optionalKey(
    Schema.String.annotate({ description: "destination arn" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(600),
    ),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSResolverQueryLoggingConfigResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSResolverQueryLoggingConfigResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53resolver"),
  resource: Schema.tag("resolverqueryloggingconfig"),
});

/**
 * The AWSResolverQueryLoggingConfigResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSResolverQueryLoggingConfigResource<
  Props = AWSResolverQueryLoggingConfigProps,
> extends ResourceDeclaration<
  typeof AWSResolverQueryLoggingConfigResourceTypeSchema.Type,
  Props
> {
  /**
   * The OwnerId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OwnerId() {
    return this.readOutput(
      "OwnerId",
      Schema.requiredKey(
        AWSResolverQueryLoggingConfigOutputsSchema.fields.OwnerId,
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
      Schema.requiredKey(
        AWSResolverQueryLoggingConfigOutputsSchema.fields.Status,
      ),
    );
  }
  /**
   * The ShareStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ShareStatus() {
    return this.readOutput(
      "ShareStatus",
      Schema.requiredKey(
        AWSResolverQueryLoggingConfigOutputsSchema.fields.ShareStatus,
      ),
    );
  }
  /**
   * The AssociationCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssociationCount() {
    return this.readOutput(
      "AssociationCount",
      Schema.requiredKey(
        AWSResolverQueryLoggingConfigOutputsSchema.fields.AssociationCount,
      ),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSResolverQueryLoggingConfigOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatorRequestId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatorRequestId() {
    return this.readOutput(
      "CreatorRequestId",
      Schema.requiredKey(
        AWSResolverQueryLoggingConfigOutputsSchema.fields.CreatorRequestId,
      ),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(
        AWSResolverQueryLoggingConfigOutputsSchema.fields.CreationTime,
      ),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSResolverQueryLoggingConfigOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSResolverQueryLoggingConfigOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSResolverQueryLoggingConfigOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSResolverQueryLoggingConfigDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSResolverQueryLoggingConfigDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSResolverQueryLoggingConfigResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResolverQueryLoggingConfigResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSResolverQueryLoggingConfigResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSResolverQueryLoggingConfigResource(fields);
}

/**
 * The AWSResolverQueryLoggingConfig function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSResolverQueryLoggingConfig = Effect.fn(
  "AWSResolverQueryLoggingConfig",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSResolverQueryLoggingConfigProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSResolverQueryLoggingConfigPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSResolverQueryLoggingConfigResourceTypeSchema,
    {
      propsSchema: AWSResolverQueryLoggingConfigPropsSchema,
      requestSchema: AWSResolverQueryLoggingConfigRequestSchema,
      outputsSchema: AWSResolverQueryLoggingConfigOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSResolverQueryLoggingConfigResource =
    createAWSResolverQueryLoggingConfigDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
