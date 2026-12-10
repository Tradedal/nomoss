// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceInputJson,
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
type ResourceInputAlternatives =
  | ResourceEntity<{
      readonly provider: "aws";
      readonly service: "ec2";
      readonly resource: "vpc";
    }>
  | string;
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
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
]);
type VpcConfiguration = {
  readonly VpcId?: ResourceInputAlternatives;
} & {
  readonly [x: string]: ResourceInputJson | ResourceInputAlternatives;
};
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
type PublicAccessBlockConfiguration = {
  readonly BlockPublicAcls?: boolean;
  readonly IgnorePublicAcls?: boolean;
  readonly BlockPublicPolicy?: boolean;
  readonly RestrictPublicBuckets?: boolean;
} & {
  readonly [x: string]: ResourceInputJson;
};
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
interface Tag {
  readonly Key: string;
  readonly Value: string;
}
const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  Value: Schema.String.check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
}).annotate({ identifier: "Tag" });
type ResourceInputItems = globalThis.ReadonlyArray<Tag>;
const ResourceInputItems = Schema.Array(Tag).annotate({
  description:
    "An arbitrary set of tags (key-value pairs) for this S3 Access Point.",
});
type Arn = string;
const Arn = Schema.String.annotate({
  description: "the Amazon Resource Name (ARN) of the specified accesspoint.",
  identifier: "Arn",
});
type VpcConfiguration_1 = {
  readonly VpcId?: string;
} & {
  readonly [x: string]: Schema.Json;
};
const VpcConfiguration_1 = Schema.StructWithRest(
  Schema.Struct({
    VpcId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "If this field is specified, this access point will only allow connections from the specified VPC ID.",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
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
type PublicAccessBlockConfiguration_1 = {
  readonly BlockPublicAcls?: boolean;
  readonly IgnorePublicAcls?: boolean;
  readonly BlockPublicPolicy?: boolean;
  readonly RestrictPublicBuckets?: boolean;
} & {
  readonly [x: string]: Schema.Json;
};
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
export interface AWSAccessPointProps {
  readonly Name?: string;
  readonly Bucket:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "s3";
        readonly resource: "bucket";
      }>
    | string;
  readonly BucketAccountId?: string;
  readonly VpcConfiguration?: VpcConfiguration;
  readonly PublicAccessBlockConfiguration?: PublicAccessBlockConfiguration;
  readonly Policy?: {
    readonly [x: string]: ResourceInputJson;
  };
  readonly Tags?: ResourceInputItems;
}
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
      })
        .check(
          Schema.isMinCodePoints(3).annotate({
            expected: "a string with at least 3 code points",
          }),
        )
        .check(
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
        )
        .check(
          resourcePattern_1.annotate({
            expected:
              "a string matching the RegExp ^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$",
          }),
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
      })
        .check(
          Schema.isMinCodePoints(3).annotate({
            expected: "a string with at least 3 code points",
          }),
        )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        ),
    ]),
    BucketAccountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The AWS account ID associated with the S3 bucket associated with this access point.",
      })
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          resourcePattern_2.annotate({
            expected: "a string matching the RegExp ^\\d{12}$",
          }),
        ),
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
export interface AWSAccessPointOutputs {
  readonly Alias?: string;
  readonly NetworkOrigin?: "Internet" | "VPC";
  readonly Arn?: Arn;
  readonly Name?: string;
}
export const AWSAccessPointOutputsSchema = Schema.Struct({
  Alias: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The alias of this Access Point. This alias can be used for compatibility purposes with other AWS services and third-party applications.",
    })
      .check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        resourcePattern_1.annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$",
        }),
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
    })
      .check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      )
      .check(
        resourcePattern_1.annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$",
        }),
      ),
  ),
});
export interface AWSAccessPointRequest {
  readonly Name?: string;
  readonly Bucket: string;
  readonly BucketAccountId?: string;
  readonly VpcConfiguration?: VpcConfiguration_1;
  readonly PublicAccessBlockConfiguration?: PublicAccessBlockConfiguration_1;
  readonly Policy?: {
    readonly [x: string]: Schema.Json;
  };
  readonly Tags?: ResourceInputItems;
}
export const AWSAccessPointRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name you want to assign to this Access Point. If you don't specify a name, AWS CloudFormation generates a unique ID and uses that ID for the access point name.",
    })
      .check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      )
      .check(
        resourcePattern_1.annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$",
        }),
      ),
  ),
  Bucket: Schema.String.annotate({
    description:
      "The name of the bucket that you want to associate this Access Point with.",
  })
    .check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  BucketAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS account ID associated with the S3 bucket associated with this access point.",
    })
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        resourcePattern_2.annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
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
/**
 * The AWSAccessPointRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSAccessPointRelationshipIssues = [];
export const AWSAccessPointResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("s3"),
  resource: Schema.Literal("accesspoint"),
});
/**
 * The AWSAccessPointResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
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
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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
/**
 * The AWSAccessPoint resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSAccessPoint = Effect.fn("AWSAccessPoint")(function* (input: {
  logicalId: string;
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
