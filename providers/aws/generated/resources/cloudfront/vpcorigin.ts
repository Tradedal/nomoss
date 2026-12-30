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

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "A string that contains ``Tag`` key.\n The string length should be between 1 and 128 characters. Valid characters include ``a-z``, ``A-Z``, ``0-9``, space, and the special characters ``_ - . : / = + @``.",
  }),
  Value: Schema.String.annotate({
    description:
      "A string that contains an optional ``Tag`` value.\n The string length should be between 0 and 256 characters. Valid characters include ``a-z``, ``A-Z``, ``0-9``, space, and the special characters ``_ - . : / = + @``.",
  }),
}).annotate({
  description: "A complex type that contains ``Tag`` key and ``Tag`` value.",
  identifier: "Tag",
});

const VpcOriginEndpointConfig = Schema.Struct({
  Arn: Schema.String.annotate({
    description: "The ARN of the CloudFront VPC origin endpoint configuration.",
  }),
  HTTPPort: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The HTTP port for the CloudFront VPC origin endpoint configuration. The default value is ``80``.",
    }).check(Schema.isInt()),
  ),
  HTTPSPort: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The HTTPS port of the CloudFront VPC origin endpoint configuration. The default value is ``443``.",
    }).check(Schema.isInt()),
  ),
  IpAddressType: Schema.optionalKey(
    Schema.Literals(["ipv4", "dualstack"]).annotate({ description: "" }),
  ),
  Name: Schema.String.annotate({
    description:
      "The name of the CloudFront VPC origin endpoint configuration.",
  }),
  OriginProtocolPolicy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The origin protocol policy for the CloudFront VPC origin endpoint configuration.",
    }),
  ),
  OriginSSLProtocols: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Specifies the minimum SSL/TLS protocol that CloudFront uses when connecting to your origin over HTTPS. Valid values include ``SSLv3``, ``TLSv1``, ``TLSv1.1``, and ``TLSv1.2``.\n For more information, see [Minimum Origin SSL Protocol](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesOrigin.html#DownloadDistValuesOriginSSLProtocols) in the *Amazon CloudFront Developer Guide*.",
    }),
  ),
}).annotate({
  description: "An Amazon CloudFront VPC origin endpoint configuration.",
  identifier: "VpcOriginEndpointConfig",
});

const ResourceInputProperties = Schema.Struct({
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "A complex type that contains zero or more ``Tag`` elements.",
    }),
  ),
  VpcOriginEndpointConfig: VpcOriginEndpointConfig,
});

export type AWSVpcOriginProps = typeof AWSVpcOriginPropsSchema.Type;

export const AWSVpcOriginResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "cloudfront",
  resource: "vpcorigin",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Id"],
});

export const AWSVpcOriginPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSVpcOriginResourceSchema,
);

export type AWSVpcOriginOutputs = typeof AWSVpcOriginOutputsSchema.Type;

export const AWSVpcOriginOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Arn: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  AccountId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Status: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  CreatedTime: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  LastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
});

export type AWSVpcOriginRequest = typeof AWSVpcOriginRequestSchema.Type;

export const AWSVpcOriginRequestSchema = ResourceInputProperties;

/**
 * The AWSVpcOriginResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVpcOriginResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudfront"),
  resource: Schema.tag("vpcorigin"),
});

/**
 * The AWSVpcOriginResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVpcOriginResource<
  Props = AWSVpcOriginProps,
> extends ResourceDeclaration<
  typeof AWSVpcOriginResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSVpcOriginOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSVpcOriginOutputsSchema.fields.Arn),
    );
  }
  /**
   * The AccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountId() {
    return this.readOutput(
      "AccountId",
      Schema.requiredKey(AWSVpcOriginOutputsSchema.fields.AccountId),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSVpcOriginOutputsSchema.fields.Status),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSVpcOriginOutputsSchema.fields.CreatedTime),
    );
  }
  /**
   * The LastModifiedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime() {
    return this.readOutput(
      "LastModifiedTime",
      Schema.requiredKey(AWSVpcOriginOutputsSchema.fields.LastModifiedTime),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVpcOriginOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSVpcOriginOutputsSchema.fields, name);
  }
}

/**
 * The createAWSVpcOriginDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVpcOriginDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVpcOriginResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVpcOriginResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVpcOriginResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVpcOriginResource(fields);
}

/**
 * The AWSVpcOrigin function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVpcOrigin = Effect.fn("AWSVpcOrigin")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSVpcOriginProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSVpcOriginPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSVpcOriginResourceTypeSchema,
    {
      propsSchema: AWSVpcOriginPropsSchema,
      requestSchema: AWSVpcOriginRequestSchema,
      outputsSchema: AWSVpcOriginOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSVpcOriginResource = createAWSVpcOriginDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
