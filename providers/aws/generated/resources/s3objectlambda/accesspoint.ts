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
  new globalThis.RegExp("^[A-Z]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9\\-]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:[^:]+:s3-object-lambda:[^:]*:\\d{12}:accesspoint\\/.*",
    "u",
  ),
);

const ResourceInputItems = Schema.Array(Schema.String).check(Schema.isUnique());

const Action = Schema.String.annotate({ identifier: "Action" });

const AwsLambda = Schema.Struct({
  FunctionArn: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  FunctionPayload: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AwsLambda" });

const TransformationConfiguration = Schema.Struct({
  Actions: Schema.Array(Action).check(Schema.isUnique()),
  ContentTransformation: Schema.Struct({ AwsLambda: AwsLambda }),
}).annotate({
  description:
    "Configuration to define what content transformation will be applied on which S3 Action.",
  identifier: "TransformationConfiguration",
});

const ResourceInputItems_1 = Schema.Array(TransformationConfiguration).check(
  Schema.isUnique(),
);

const ObjectLambdaConfiguration = Schema.Struct({
  SupportingAccessPoint: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("s3"),
          resource: Schema.Literal("accesspoint"),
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
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ]),
  AllowedFeatures: Schema.optionalKey(ResourceInputItems),
  CloudWatchMetricsEnabled: Schema.optionalKey(Schema.Boolean),
  TransformationConfigurations: ResourceInputItems_1,
}).annotate({
  description:
    "Configuration to be applied to this Object lambda Access Point. It specifies Supporting Access Point, Transformation Configurations. Customers can also set if they like to enable Cloudwatch metrics for accesses to this Object lambda Access Point. Default setting for Cloudwatch metrics is disable.",
  identifier: "ObjectLambdaConfiguration",
});

const Alias = Schema.Struct({
  Status: Schema.optionalKey(
    Schema.String.annotate({
      description: "The status of the Object Lambda alias.",
    }).check(resourcePattern_1),
  ),
  Value: Schema.String.annotate({
    description: "The value of the Object Lambda alias.",
  }).check(resourcePattern_2),
}).annotate({ identifier: "Alias" });

const PolicyStatus = Schema.Struct({
  IsPublic: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether the Object lambda Access Point Policy is Public or not. Object lambda Access Points are private by default.",
    }),
  ),
}).annotate({ identifier: "PolicyStatus" });

const PublicAccessBlockConfiguration = Schema.Struct({
  BlockPublicAcls: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether Amazon S3 should block public access control lists (ACLs) to this object lambda access point. Setting this element to TRUE causes the following behavior:\n- PUT Bucket acl and PUT Object acl calls fail if the specified ACL is public.\n - PUT Object calls fail if the request includes a public ACL.\n. - PUT Bucket calls fail if the request includes a public ACL.\nEnabling this setting doesn't affect existing policies or ACLs.",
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
}).annotate({
  description:
    "The Public Access Block Configuration is used to block policies that would allow public access to this Object lambda Access Point. All public access to Object lambda Access Points are blocked by default, and any policy that would give public access to them will be also blocked. This behavior cannot be changed for Object lambda Access Points.",
  identifier: "PublicAccessBlockConfiguration",
});

const ObjectLambdaConfiguration_1 = Schema.Struct({
  SupportingAccessPoint: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  AllowedFeatures: Schema.optionalKey(ResourceInputItems),
  CloudWatchMetricsEnabled: Schema.optionalKey(Schema.Boolean),
  TransformationConfigurations: ResourceInputItems_1,
}).annotate({
  description:
    "Configuration to be applied to this Object lambda Access Point. It specifies Supporting Access Point, Transformation Configurations. Customers can also set if they like to enable Cloudwatch metrics for accesses to this Object lambda Access Point. Default setting for Cloudwatch metrics is disable.",
  identifier: "ObjectLambdaConfiguration_1",
});

export type AWSAccessPointProps = typeof AWSAccessPointPropsSchema.Type;

export const AWSAccessPointResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "s3objectlambda",
    resource: "accesspoint",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Name"],
  },
);

export const AWSAccessPointPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name you want to assign to this Object lambda Access Point.",
      }).check(
        Schema.isMinCodePoints(3),
        Schema.isMaxCodePoints(45),
        resourcePattern_3,
      ),
    ),
    ObjectLambdaConfiguration: ObjectLambdaConfiguration,
  }),
  AWSAccessPointResourceSchema,
);

export type AWSAccessPointOutputs = typeof AWSAccessPointOutputsSchema.Type;

export const AWSAccessPointOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String.check(resourcePattern_4)),
  Alias: Schema.optionalKey(Alias),
  PolicyStatus: Schema.optionalKey(PolicyStatus),
  CreationDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The date and time when the Object lambda Access Point was created.",
    }),
  ),
  PublicAccessBlockConfiguration: Schema.optionalKey(
    PublicAccessBlockConfiguration,
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name you want to assign to this Object lambda Access Point.",
    }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(45),
      resourcePattern_3,
    ),
  ),
});

export type AWSAccessPointRequest = typeof AWSAccessPointRequestSchema.Type;

export const AWSAccessPointRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name you want to assign to this Object lambda Access Point.",
    }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(45),
      resourcePattern_3,
    ),
  ),
  ObjectLambdaConfiguration: ObjectLambdaConfiguration_1,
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
  service: Schema.tag("s3objectlambda"),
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
   * The Alias getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Alias() {
    return this.readOutput(
      "Alias",
      Schema.requiredKey(AWSAccessPointOutputsSchema.fields.Alias),
    );
  }
  /**
   * The PolicyStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PolicyStatus() {
    return this.readOutput(
      "PolicyStatus",
      Schema.requiredKey(AWSAccessPointOutputsSchema.fields.PolicyStatus),
    );
  }
  /**
   * The CreationDate getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationDate() {
    return this.readOutput(
      "CreationDate",
      Schema.requiredKey(AWSAccessPointOutputsSchema.fields.CreationDate),
    );
  }
  /**
   * The PublicAccessBlockConfiguration getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PublicAccessBlockConfiguration() {
    return this.readOutput(
      "PublicAccessBlockConfiguration",
      Schema.requiredKey(
        AWSAccessPointOutputsSchema.fields.PublicAccessBlockConfiguration,
      ),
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
