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
  new globalThis.RegExp("^[a-z0-9][a-z0-9-]{1,52}[a-z0-9]$", "u"),
);

const AccessRules = Schema.Struct({
  GetObject: Schema.optionalKey(
    Schema.String.annotate({
      description: "Specifies the anonymous access to all objects in a bucket.",
    }),
  ),
  AllowPublicOverrides: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A Boolean value that indicates whether the access control list (ACL) permissions that are applied to individual objects override the getObject option that is currently specified.",
    }),
  ),
}).annotate({
  description:
    "An object that sets the public accessibility of objects in the specified bucket.",
  identifier: "AccessRules",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  BucketName: Schema.String.annotate({
    description: "The name for the bucket.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(54),
    resourcePattern_1,
  ),
  BundleId: Schema.String.annotate({
    description: "The ID of the bundle to use for the bucket.",
  }),
  ObjectVersioning: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether to enable or disable versioning of objects in the bucket.",
    }),
  ),
  AccessRules: Schema.optionalKey(AccessRules),
  ResourcesReceivingAccess: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The names of the Lightsail resources for which to set bucket access.",
      })
      .check(Schema.isUnique()),
  ),
  ReadOnlyAccessAccounts: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "An array of strings to specify the AWS account IDs that can access the bucket.",
      })
      .check(Schema.isUnique()),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSBucketProps = typeof AWSBucketPropsSchema.Type;

export const AWSBucketResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "lightsail",
  resource: "bucket",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["BucketName"]],
  },
  primaryIdentifier: ["/properties/BucketName"],
});

export const AWSBucketPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSBucketResourceSchema,
);

export type AWSBucketOutputs = typeof AWSBucketOutputsSchema.Type;

export const AWSBucketOutputsSchema = Schema.Struct({
  BucketArn: Schema.optionalKey(Schema.String),
  Url: Schema.optionalKey(
    Schema.String.annotate({ description: "The URL of the bucket." }),
  ),
  AbleToUpdateBundle: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the bundle that is currently applied to a bucket can be changed to another bundle. You can update a bucket's bundle only one time within a monthly AWS billing cycle.",
    }),
  ),
  BucketName: Schema.String.annotate({
    description: "The name for the bucket.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(54),
    resourcePattern_1,
  ),
});

export type AWSBucketRequest = typeof AWSBucketRequestSchema.Type;

export const AWSBucketRequestSchema = ResourceInputProperties;

/**
 * The AWSBucketResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSBucketResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lightsail"),
  resource: Schema.tag("bucket"),
});

/**
 * The AWSBucketResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSBucketResource<
  Props = AWSBucketProps,
> extends ResourceDeclaration<typeof AWSBucketResourceTypeSchema.Type, Props> {
  /**
   * The BucketArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BucketArn() {
    return this.readOutput(
      "BucketArn",
      Schema.requiredKey(AWSBucketOutputsSchema.fields.BucketArn),
    );
  }
  /**
   * The Url getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Url() {
    return this.readOutput(
      "Url",
      Schema.requiredKey(AWSBucketOutputsSchema.fields.Url),
    );
  }
  /**
   * The AbleToUpdateBundle getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AbleToUpdateBundle() {
    return this.readOutput(
      "AbleToUpdateBundle",
      Schema.requiredKey(AWSBucketOutputsSchema.fields.AbleToUpdateBundle),
    );
  }
  /**
   * The BucketName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BucketName() {
    return this.readOutput(
      "BucketName",
      AWSBucketOutputsSchema.fields.BucketName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSBucketOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSBucketOutputsSchema.fields, name);
  }
}

/**
 * The createAWSBucketDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSBucketDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSBucketResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBucketResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSBucketResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSBucketResource(fields);
}

/**
 * The AWSBucket function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSBucket = Effect.fn("AWSBucket")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSBucketProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSBucketPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSBucketResourceTypeSchema,
    {
      propsSchema: AWSBucketPropsSchema,
      requestSchema: AWSBucketRequestSchema,
      outputsSchema: AWSBucketOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSBucketResource = createAWSBucketDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
