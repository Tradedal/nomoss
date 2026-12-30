// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?!aws:.*)([\\p{L}\\p{Z}\\p{N}_.:=+\\/\\-@%]*)$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:=+\\/\\-@%]*)$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^\\d{12}$", "u"),
);

const VpcConfiguration = Schema.StructWithRest(
  Schema.Struct({
    VpcId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "If this field is specified, this access point will only allow connections from the specified VPC ID.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
    ),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({
  description:
    "The Virtual Private Cloud (VPC) configuration for a bucket access point.",
  identifier: "VpcConfiguration",
});

const PublicAccessBlockConfiguration = Schema.StructWithRest(
  Schema.Struct({
    BlockPublicAcls: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Specifies whether Amazon S3 should block public access control lists (ACLs) for buckets in this account. Setting this element to TRUE causes the following behavior:\n- PUT Bucket acl and PUT Object acl calls fail if the specified ACL is public.\n - PUT Object calls fail if the request includes a public ACL.\n. - PUT Bucket calls fail if the request includes a public ACL.\nEnabling this setting doesn't affect existing policies or ACLs.",
      }),
    ),
    IgnorePublicAcls: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Specifies whether Amazon S3 should ignore public ACLs for buckets in this account. Setting this element to TRUE causes Amazon S3 to ignore all public ACLs on buckets in this account and any objects that they contain. Enabling this setting doesn't affect the persistence of any existing ACLs and doesn't prevent new public ACLs from being set.",
      }),
    ),
    BlockPublicPolicy: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Specifies whether Amazon S3 should block public bucket policies for buckets in this account. Setting this element to TRUE causes Amazon S3 to reject calls to PUT Bucket policy if the specified bucket policy allows public access. Enabling this setting doesn't affect existing bucket policies.",
      }),
    ),
    RestrictPublicBuckets: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Specifies whether Amazon S3 should restrict public bucket policies for this bucket. Setting this element to TRUE restricts access to this bucket to only AWS services and authorized users within this account if the bucket has a public policy.\nEnabling this setting doesn't affect previously stored bucket policies, except that public and cross-account access within any public bucket policy, including non-public delegation to specific accounts, is blocked.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "PublicAccessBlockConfiguration" });

const ResourceInputItems = Schema.Array(Schema.String).annotate({
  description:
    "You can specify any amount of preﬁxes, but the total length of characters of all preﬁxes must be less than 256 bytes in size.",
});

const ResourceInputItems_1 = Schema.Array(
  Schema.Literals([
    "GetObject",
    "GetObjectAttributes",
    "ListMultipartUploadParts",
    "ListBucket",
    "ListBucketMultipartUploads",
    "PutObject",
    "DeleteObject",
    "AbortMultipartUpload",
  ]),
).annotate({
  description: "You can include one or more API operations as permissions",
});

const Scope = Schema.StructWithRest(
  Schema.Struct({
    Prefixes: Schema.optionalKey(ResourceInputItems),
    Permissions: Schema.optionalKey(ResourceInputItems_1),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "Scope" });

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_2),
}).annotate({ identifier: "Tag" });

const ResourceInputItems_2 = Schema.Array(Tag).check(Schema.isUnique());

const Arn = Schema.String.annotate({
  description: "the Amazon Resource Name (ARN) of the specified accesspoint.",
  identifier: "Arn",
});

const VpcConfiguration_1 = Schema.StructWithRest(
  Schema.Struct({
    VpcId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "If this field is specified, this access point will only allow connections from the specified VPC ID.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "The Virtual Private Cloud (VPC) configuration for a bucket access point.",
  identifier: "VpcConfiguration_1",
});

const PublicAccessBlockConfiguration_1 = Schema.StructWithRest(
  Schema.Struct({
    BlockPublicAcls: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Specifies whether Amazon S3 should block public access control lists (ACLs) for buckets in this account. Setting this element to TRUE causes the following behavior:\n- PUT Bucket acl and PUT Object acl calls fail if the specified ACL is public.\n - PUT Object calls fail if the request includes a public ACL.\n. - PUT Bucket calls fail if the request includes a public ACL.\nEnabling this setting doesn't affect existing policies or ACLs.",
      }),
    ),
    IgnorePublicAcls: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Specifies whether Amazon S3 should ignore public ACLs for buckets in this account. Setting this element to TRUE causes Amazon S3 to ignore all public ACLs on buckets in this account and any objects that they contain. Enabling this setting doesn't affect the persistence of any existing ACLs and doesn't prevent new public ACLs from being set.",
      }),
    ),
    BlockPublicPolicy: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Specifies whether Amazon S3 should block public bucket policies for buckets in this account. Setting this element to TRUE causes Amazon S3 to reject calls to PUT Bucket policy if the specified bucket policy allows public access. Enabling this setting doesn't affect existing bucket policies.",
      }),
    ),
    RestrictPublicBuckets: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Specifies whether Amazon S3 should restrict public bucket policies for this bucket. Setting this element to TRUE restricts access to this bucket to only AWS services and authorized users within this account if the bucket has a public policy.\nEnabling this setting doesn't affect previously stored bucket policies, except that public and cross-account access within any public bucket policy, including non-public delegation to specific accounts, is blocked.",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "PublicAccessBlockConfiguration_1" });

const Scope_1 = Schema.StructWithRest(
  Schema.Struct({
    Prefixes: Schema.optionalKey(ResourceInputItems),
    Permissions: Schema.optionalKey(ResourceInputItems_1),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "Scope_1" });

export type AWSAccessPointProps = typeof AWSAccessPointPropsSchema.Type;

export const AWSAccessPointResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "s3express",
    resource: "accesspoint",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Name"],
        ["Bucket"],
        ["BucketAccountId"],
        ["VpcConfiguration"],
      ],
    },
    primaryIdentifier: ["/properties/Name"],
  },
);

export const AWSAccessPointPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name you want to assign to this Access Point. If you don't specify a name, AWS CloudFormation generates a unique ID and uses that ID for the access point name. For directory buckets, the access point name must consist of a base name that you provide and suﬃx that includes the ZoneID (AWS Availability Zone or Local Zone) of your bucket location, followed by --xa-s3.",
      }).check(
        Schema.isMinCodePoints(3),
        Schema.isMaxCodePoints(50),
        resourcePattern_3,
      ),
    ),
    Bucket: Schema.String.annotate({
      description:
        "The name of the bucket that you want to associate this Access Point with.",
    }).check(Schema.isMinCodePoints(3), Schema.isMaxCodePoints(255)),
    BucketAccountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The AWS account ID associated with the S3 bucket associated with this access point.",
      }).check(Schema.isMaxCodePoints(64), resourcePattern_4),
    ),
    VpcConfiguration: Schema.optionalKey(VpcConfiguration),
    PublicAccessBlockConfiguration: Schema.optionalKey(
      PublicAccessBlockConfiguration,
    ),
    Scope: Schema.optionalKey(Scope),
    Policy: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description:
          "The Access Point Policy you want to apply to this access point.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_2),
  }),
  AWSAccessPointResourceSchema,
);

export type AWSAccessPointOutputs = typeof AWSAccessPointOutputsSchema.Type;

export const AWSAccessPointOutputsSchema = Schema.Struct({
  NetworkOrigin: Schema.optionalKey(
    Schema.Literals(["Internet", "VPC"]).annotate({
      description:
        "Indicates whether this Access Point allows access from the public Internet. If VpcConfiguration is specified for this Access Point, then NetworkOrigin is VPC, and the Access Point doesn't allow access from the public Internet. Otherwise, NetworkOrigin is Internet, and the Access Point allows access from the public Internet, subject to the Access Point and bucket access policies.",
    }),
  ),
  Arn: Schema.optionalKey(Arn),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name you want to assign to this Access Point. If you don't specify a name, AWS CloudFormation generates a unique ID and uses that ID for the access point name. For directory buckets, the access point name must consist of a base name that you provide and suﬃx that includes the ZoneID (AWS Availability Zone or Local Zone) of your bucket location, followed by --xa-s3.",
    }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(50),
      resourcePattern_3,
    ),
  ),
});

export type AWSAccessPointRequest = typeof AWSAccessPointRequestSchema.Type;

export const AWSAccessPointRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name you want to assign to this Access Point. If you don't specify a name, AWS CloudFormation generates a unique ID and uses that ID for the access point name. For directory buckets, the access point name must consist of a base name that you provide and suﬃx that includes the ZoneID (AWS Availability Zone or Local Zone) of your bucket location, followed by --xa-s3.",
    }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(50),
      resourcePattern_3,
    ),
  ),
  Bucket: Schema.String.annotate({
    description:
      "The name of the bucket that you want to associate this Access Point with.",
  }).check(Schema.isMinCodePoints(3), Schema.isMaxCodePoints(255)),
  BucketAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS account ID associated with the S3 bucket associated with this access point.",
    }).check(Schema.isMaxCodePoints(64), resourcePattern_4),
  ),
  VpcConfiguration: Schema.optionalKey(VpcConfiguration_1),
  PublicAccessBlockConfiguration: Schema.optionalKey(
    PublicAccessBlockConfiguration_1,
  ),
  Scope: Schema.optionalKey(Scope_1),
  Policy: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "The Access Point Policy you want to apply to this access point.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_2),
});

/**
 * The AWSAccessPointResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAccessPointResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("s3express"),
  resource: Schema.tag("accesspoint"),
});

/**
 * The AWSAccessPointResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAccessPointResource<
  Props = AWSAccessPointProps,
> extends ResourceDeclaration<
  typeof AWSAccessPointResourceTypeSchema.Type,
  Props
> {
  /**
   * The NetworkOrigin getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NetworkOrigin() {
    return this.readOutput(
      "NetworkOrigin",
      Schema.requiredKey(AWSAccessPointOutputsSchema.fields.NetworkOrigin),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSAccessPointOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSAccessPointOutputsSchema.fields.Name),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAccessPointOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAccessPointOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAccessPointDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAccessPointDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAccessPointResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAccessPointResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAccessPointResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAccessPointResource(fields);
}

/**
 * The AWSAccessPoint function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAccessPoint = Effect.fn("AWSAccessPoint")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAccessPointProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAccessPointPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAccessPointResourceTypeSchema,
    {
      propsSchema: AWSAccessPointPropsSchema,
      requestSchema: AWSAccessPointRequestSchema,
      outputsSchema: AWSAccessPointOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAccessPointResource = createAWSAccessPointDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
