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

const VerifiedAccessTrustProvider = Schema.Struct({
  VerifiedAccessTrustProviderId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the trust provider." }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of trust provider.",
    }),
  ),
  TrustProviderType: Schema.optionalKey(
    Schema.String.annotate({
      description: "The type of trust provider (user- or device-based).",
    }),
  ),
  UserTrustProviderType: Schema.optionalKey(
    Schema.String.annotate({
      description: "The type of user-based trust provider.",
    }),
  ),
  DeviceTrustProviderType: Schema.optionalKey(
    Schema.String.annotate({
      description: "The type of device-based trust provider.",
    }),
  ),
}).annotate({
  description: "A Verified Access Trust Provider.",
  identifier: "VerifiedAccessTrustProvider",
});

const VerifiedAccessTrustProviderId = Schema.String.annotate({
  description: "The ID of the AWS Verified Access trust provider.",
  identifier: "VerifiedAccessTrustProviderId",
});

const VerifiedAccessLogs = Schema.Struct({
  LogVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: "Select log version for Verified Access logs.",
    }),
  ),
  IncludeTrustContext: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Include claims from trust providers in Verified Access logs.",
    }),
  ),
  CloudWatchLogs: Schema.optionalKey(
    Schema.Struct({
      Enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "Indicates whether logging is enabled.",
        }),
      ),
      LogGroup: Schema.optionalKey(
        Schema.String.annotate({
          description: "The ID of the CloudWatch Logs log group.",
        }),
      ),
    }).annotate({
      description: "Sends Verified Access logs to CloudWatch Logs.",
    }),
  ),
  KinesisDataFirehose: Schema.optionalKey(
    Schema.Struct({
      Enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "Indicates whether logging is enabled.",
        }),
      ),
      DeliveryStream: Schema.optionalKey(
        Schema.String.annotate({
          description: "The ID of the delivery stream.",
        }),
      ),
    }).annotate({ description: "Sends Verified Access logs to Kinesis." }),
  ),
  S3: Schema.optionalKey(
    Schema.Struct({
      Enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "Indicates whether logging is enabled.",
        }),
      ),
      BucketName: Schema.optionalKey(
        Schema.String.annotate({ description: "The bucket name." }),
      ),
      BucketOwner: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The ID of the AWS account that owns the Amazon S3 bucket.",
        }),
      ),
      Prefix: Schema.optionalKey(
        Schema.String.annotate({ description: "The bucket prefix." }),
      ),
    }).annotate({ description: "Sends Verified Access logs to Amazon S3." }),
  ),
}).annotate({
  description: "The configuration options for AWS Verified Access instances.",
  identifier: "VerifiedAccessLogs",
});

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

const ResourceInputProperties = Schema.Struct({
  VerifiedAccessTrustProviders: Schema.optionalKey(
    Schema.Array(VerifiedAccessTrustProvider)
      .annotate({ description: "AWS Verified Access trust providers." })
      .check(Schema.isUnique()),
  ),
  VerifiedAccessTrustProviderIds: Schema.optionalKey(
    Schema.Array(VerifiedAccessTrustProviderId)
      .annotate({
        description: "The IDs of the AWS Verified Access trust providers.",
      })
      .check(Schema.isUnique()),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description for the AWS Verified Access instance.",
    }),
  ),
  LoggingConfigurations: Schema.optionalKey(VerifiedAccessLogs),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
  FipsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Indicates whether FIPS is enabled",
    }),
  ),
  CidrEndpointsCustomSubDomain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Introduce CidrEndpointsCustomSubDomain property to represent the domain (say, ava.my-company.com)",
    }),
  ),
});

const Nameserver = Schema.String.annotate({
  description: "The value of the name server",
  identifier: "Nameserver",
});

export type AWSVerifiedAccessInstanceProps =
  typeof AWSVerifiedAccessInstancePropsSchema.Type;

export const AWSVerifiedAccessInstanceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "verifiedaccessinstance",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/VerifiedAccessInstanceId"],
  });

export const AWSVerifiedAccessInstancePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSVerifiedAccessInstanceResourceSchema,
);

export type AWSVerifiedAccessInstanceOutputs =
  typeof AWSVerifiedAccessInstanceOutputsSchema.Type;

export const AWSVerifiedAccessInstanceOutputsSchema = Schema.Struct({
  VerifiedAccessInstanceId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the AWS Verified Access instance.",
    }),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "Time this Verified Access Instance was created.",
    }),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "Time this Verified Access Instance was last updated.",
    }),
  ),
  CidrEndpointsCustomSubDomainNameServers: Schema.optionalKey(
    Schema.Array(Nameserver).annotate({
      description:
        "Property to represent the name servers assoicated with the domain that AVA manages (say, ['ns1.amazonaws.com', 'ns2.amazonaws.com', 'ns3.amazonaws.com', 'ns4.amazonaws.com']).",
    }),
  ),
});

export type AWSVerifiedAccessInstanceRequest =
  typeof AWSVerifiedAccessInstanceRequestSchema.Type;

export const AWSVerifiedAccessInstanceRequestSchema = ResourceInputProperties;

/**
 * The AWSVerifiedAccessInstanceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVerifiedAccessInstanceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("verifiedaccessinstance"),
});

/**
 * The AWSVerifiedAccessInstanceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVerifiedAccessInstanceResource<
  Props = AWSVerifiedAccessInstanceProps,
> extends ResourceDeclaration<
  typeof AWSVerifiedAccessInstanceResourceTypeSchema.Type,
  Props
> {
  /**
   * The VerifiedAccessInstanceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VerifiedAccessInstanceId() {
    return this.readOutput(
      "VerifiedAccessInstanceId",
      Schema.requiredKey(
        AWSVerifiedAccessInstanceOutputsSchema.fields.VerifiedAccessInstanceId,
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
        AWSVerifiedAccessInstanceOutputsSchema.fields.CreationTime,
      ),
    );
  }
  /**
   * The LastUpdatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedTime() {
    return this.readOutput(
      "LastUpdatedTime",
      Schema.requiredKey(
        AWSVerifiedAccessInstanceOutputsSchema.fields.LastUpdatedTime,
      ),
    );
  }
  /**
   * The CidrEndpointsCustomSubDomainNameServers getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CidrEndpointsCustomSubDomainNameServers() {
    return this.readOutput(
      "CidrEndpointsCustomSubDomainNameServers",
      Schema.requiredKey(
        AWSVerifiedAccessInstanceOutputsSchema.fields
          .CidrEndpointsCustomSubDomainNameServers,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSVerifiedAccessInstanceOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSVerifiedAccessInstanceOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSVerifiedAccessInstanceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVerifiedAccessInstanceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVerifiedAccessInstanceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVerifiedAccessInstanceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVerifiedAccessInstanceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVerifiedAccessInstanceResource(fields);
}

/**
 * The AWSVerifiedAccessInstance function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVerifiedAccessInstance = Effect.fn("AWSVerifiedAccessInstance")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSVerifiedAccessInstanceProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSVerifiedAccessInstancePropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSVerifiedAccessInstanceResourceTypeSchema,
      {
        propsSchema: AWSVerifiedAccessInstancePropsSchema,
        requestSchema: AWSVerifiedAccessInstanceRequestSchema,
        outputsSchema: AWSVerifiedAccessInstanceOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSVerifiedAccessInstanceResource =
      createAWSVerifiedAccessInstanceDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
