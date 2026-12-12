// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^\\d{12}$", "u"),
);

const ResourceInputAlternatives = Schema.Union([
  Schema.Union([
    ResourceReferenceSchema(
      Schema.Struct({
        provider: Schema.Literal("aws"),
        service: Schema.Literal("ec2"),
        resource: Schema.Literal("vpc"),
      }),
      {
        value: null,
        outputs: [
          {
            source: ["VpcId"],
            target: [],
          },
        ],
      },
    ).annotate({ expected: "ResourceEntity" }),
  ]),
  Schema.String.annotate({
    description:
      "If this field is specified, this access point will only allow connections from the specified VPC ID.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
]);

const VpcConfiguration = Schema.StructWithRest(
  Schema.Struct({ VpcId: Schema.optionalKey(ResourceInputAlternatives) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Union([ResourceInputJsonSchema, ResourceInputAlternatives]),
    ),
  ],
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

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag).annotate({
  description:
    "An arbitrary set of tags (key-value pairs) for this S3 Access Point.",
});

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

export type AWSAccessPointProps = typeof AWSAccessPointPropsSchema.Type;

export const AWSAccessPointResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "s3",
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
          "The name you want to assign to this Access Point. If you don't specify a name, AWS CloudFormation generates a unique ID and uses that ID for the access point name.",
      }).check(
        Schema.isMinCodePoints(3),
        Schema.isMaxCodePoints(50),
        resourcePattern_1,
      ),
    ),
    Bucket: Schema.Union([
      Schema.Union([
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
                source: ["BucketName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The name of the bucket that you want to associate this Access Point with.",
      }).check(Schema.isMinCodePoints(3), Schema.isMaxCodePoints(255)),
    ]),
    BucketAccountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The AWS account ID associated with the S3 bucket associated with this access point.",
      }).check(Schema.isMaxCodePoints(64), resourcePattern_2),
    ),
    VpcConfiguration: Schema.optionalKey(VpcConfiguration),
    PublicAccessBlockConfiguration: Schema.optionalKey(
      PublicAccessBlockConfiguration,
    ),
    Policy: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description:
          "The Access Point Policy you want to apply to this access point.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSAccessPointResourceSchema,
);

export type AWSAccessPointOutputs = typeof AWSAccessPointOutputsSchema.Type;

export const AWSAccessPointOutputsSchema = Schema.Struct({
  Alias: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The alias of this Access Point. This alias can be used for compatibility purposes with other AWS services and third-party applications.",
    }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(63),
      resourcePattern_1,
    ),
  ),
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
        "The name you want to assign to this Access Point. If you don't specify a name, AWS CloudFormation generates a unique ID and uses that ID for the access point name.",
    }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(50),
      resourcePattern_1,
    ),
  ),
});

export type AWSAccessPointRequest = typeof AWSAccessPointRequestSchema.Type;

export const AWSAccessPointRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name you want to assign to this Access Point. If you don't specify a name, AWS CloudFormation generates a unique ID and uses that ID for the access point name.",
    }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(50),
      resourcePattern_1,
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
    }).check(Schema.isMaxCodePoints(64), resourcePattern_2),
  ),
  VpcConfiguration: Schema.optionalKey(VpcConfiguration_1),
  PublicAccessBlockConfiguration: Schema.optionalKey(
    PublicAccessBlockConfiguration_1,
  ),
  Policy: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "The Access Point Policy you want to apply to this access point.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

export const AWSAccessPointResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("s3"),
  resource: Schema.Literal("accesspoint"),
});

/**
 * The AWSAccessPointResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSAccessPointResource<
  Props = AWSAccessPointProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "s3";
  readonly resource: "accesspoint";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "s3",
        resource: "accesspoint",
      },
    });
  }
  /**
   * The Alias getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Alias(): Required<AWSAccessPointOutputs>["Alias"] {
    const value: Required<AWSAccessPointOutputs>["Alias"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Alias",
        Schema.requiredKey(AWSAccessPointOutputsSchema.fields.Alias),
      );
    return value;
  }
  /**
   * The NetworkOrigin getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get NetworkOrigin(): Required<AWSAccessPointOutputs>["NetworkOrigin"] {
    const value: Required<AWSAccessPointOutputs>["NetworkOrigin"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "NetworkOrigin",
        Schema.requiredKey(AWSAccessPointOutputsSchema.fields.NetworkOrigin),
      );
    return value;
  }
  /**
   * The Arn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Arn(): Required<AWSAccessPointOutputs>["Arn"] {
    const value: Required<AWSAccessPointOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSAccessPointOutputsSchema.fields.Arn),
      );
    return value;
  }
  /**
   * The Name getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Name(): Required<AWSAccessPointOutputs>["Name"] {
    const value: Required<AWSAccessPointOutputs>["Name"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Name",
        Schema.requiredKey(AWSAccessPointOutputsSchema.fields.Name),
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSAccessPointOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSAccessPointOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSAccessPointDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSAccessPointDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAccessPointResource<Props> {
  const resource: AWSAccessPointResource<Props> =
    new AWSAccessPointResource<Props>(key, props, binding);
  return resource;
}

export const AWSAccessPoint = Effect.fn("AWSAccessPoint")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSAccessPointProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSAccessPointPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSAccessPointResourceTypeSchema, {
    propsSchema: AWSAccessPointPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSAccessPointRequestSchema,
    outputsSchema: AWSAccessPointOutputsSchema,
    props,
  });
  const resource: AWSAccessPointResource = createAWSAccessPointDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
