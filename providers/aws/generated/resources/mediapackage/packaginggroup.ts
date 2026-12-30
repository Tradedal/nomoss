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
  new globalThis.RegExp("^\\/aws\\/MediaPackage\\/[0-9a-zA-Z-_\\/\\.#]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-zA-Z-_]+$", "u"),
);

const Authorization = Schema.Struct({
  CdnIdentifierSecret: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) for the secret in AWS Secrets Manager that is used for CDN authorization.",
  }),
  SecretsRoleArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.",
  }),
}).annotate({ identifier: "Authorization" });

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const LogConfiguration = Schema.Struct({
  LogGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Sets a custom AWS CloudWatch log group name for egress logs. If a log group name isn't specified, the default name is used: /aws/MediaPackage/VodEgressAccessLogs.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ),
}).annotate({ identifier: "LogConfiguration" });

const ResourceInputProperties = Schema.Struct({
  Id: Schema.String.annotate({
    description: "The ID of the PackagingGroup.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
  Authorization: Schema.optionalKey(Authorization),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "A collection of tags associated with a resource",
      })
      .check(Schema.isUnique()),
  ),
  EgressAccessLogs: Schema.optionalKey(LogConfiguration),
});

export type AWSPackagingGroupProps = typeof AWSPackagingGroupPropsSchema.Type;

export const AWSPackagingGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "mediapackage",
    resource: "packaginggroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Id"], ["Tags"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSPackagingGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPackagingGroupResourceSchema,
);

export type AWSPackagingGroupOutputs =
  typeof AWSPackagingGroupOutputsSchema.Type;

export const AWSPackagingGroupOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the PackagingGroup." }),
  ),
  DomainName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The fully qualified domain name for Assets in the PackagingGroup.",
    }),
  ),
  Id: Schema.String.annotate({
    description: "The ID of the PackagingGroup.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
});

export type AWSPackagingGroupRequest =
  typeof AWSPackagingGroupRequestSchema.Type;

export const AWSPackagingGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSPackagingGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPackagingGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mediapackage"),
  resource: Schema.tag("packaginggroup"),
});

/**
 * The AWSPackagingGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPackagingGroupResource<
  Props = AWSPackagingGroupProps,
> extends ResourceDeclaration<
  typeof AWSPackagingGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSPackagingGroupOutputsSchema.fields.Arn),
    );
  }
  /**
   * The DomainName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainName() {
    return this.readOutput(
      "DomainName",
      Schema.requiredKey(AWSPackagingGroupOutputsSchema.fields.DomainName),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput("Id", AWSPackagingGroupOutputsSchema.fields.Id);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPackagingGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPackagingGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPackagingGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPackagingGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPackagingGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPackagingGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPackagingGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPackagingGroupResource(fields);
}

/**
 * The AWSPackagingGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPackagingGroup = Effect.fn("AWSPackagingGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSPackagingGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSPackagingGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSPackagingGroupResourceTypeSchema,
      {
        propsSchema: AWSPackagingGroupPropsSchema,
        requestSchema: AWSPackagingGroupRequestSchema,
        outputsSchema: AWSPackagingGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSPackagingGroupResource =
      createAWSPackagingGroupDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
