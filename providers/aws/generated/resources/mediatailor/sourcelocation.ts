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

const AccessType = Schema.Literals([
  "S3_SIGV4",
  "SECRETS_MANAGER_ACCESS_TOKEN",
  "AUTODETECT_SIGV4",
]).annotate({ identifier: "AccessType" });

const SecretsManagerAccessTokenConfiguration = Schema.Struct({
  HeaderName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The name of the HTTP header used to supply the access token in requests to the source location.</p>",
    }),
  ),
  SecretArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The Amazon Resource Name (ARN) of the AWS Secrets Manager secret that contains the access token.</p>",
    }),
  ),
  SecretStringKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '<p>The AWS Secrets Manager <a href="https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_CreateSecret.html#SecretsManager-CreateSecret-request-SecretString.html">SecretString</a> key associated with the access token. MediaTailor uses the key to look up SecretString key and value pair containing the access token.</p>',
    }),
  ),
}).annotate({
  description:
    '<p>AWS Secrets Manager access token configuration parameters. For information about Secrets Manager access token authentication, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-access-configuration-access-token.html">Working with AWS Secrets Manager access token authentication</a>.</p>',
  identifier: "SecretsManagerAccessTokenConfiguration",
});

const AccessConfiguration = Schema.Struct({
  AccessType: Schema.optionalKey(AccessType),
  SecretsManagerAccessTokenConfiguration: Schema.optionalKey(
    SecretsManagerAccessTokenConfiguration,
  ),
}).annotate({
  description: "<p>Access configuration parameters.</p>",
  identifier: "AccessConfiguration",
});

const DefaultSegmentDeliveryConfiguration = Schema.Struct({
  BaseUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The hostname of the server that will be used to serve segments. This string must include the protocol, such as <b>https://</b>.</p>",
    }),
  ),
}).annotate({
  description:
    "<p>The optional configuration for a server that serves segments. Use this if you want the segment delivery server to be different from the source location server. For example, you can configure your source location server to be an origination server, such as MediaPackage, and the segment delivery server to be a content delivery network (CDN), such as CloudFront. If you don't specify a segment delivery server, then the source location server is used.</p>",
  identifier: "DefaultSegmentDeliveryConfiguration",
});

const HttpConfiguration = Schema.Struct({
  BaseUrl: Schema.String.annotate({
    description:
      "<p>The base URL for the source location host server. This string must include the protocol, such as <b>https://</b>.</p>",
  }),
}).annotate({
  description: "<p>The HTTP configuration for the source location.</p>",
  identifier: "HttpConfiguration",
});

const SegmentDeliveryConfiguration = Schema.Struct({
  BaseUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The base URL of the host or path of the segment delivery server that you're using to serve segments. This is typically a content delivery network (CDN). The URL can be absolute or relative. To use an absolute URL include the protocol, such as <code>https://example.com/some/path</code>. To use a relative URL specify the relative path, such as <code>/some/path*</code>.</p>",
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>A unique identifier used to distinguish between multiple segment delivery configurations in a source location.</p>",
    }),
  ),
}).annotate({
  description: "<p>The segment delivery configuration settings.</p>",
  identifier: "SegmentDeliveryConfiguration",
});

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  AccessConfiguration: Schema.optionalKey(AccessConfiguration),
  DefaultSegmentDeliveryConfiguration: Schema.optionalKey(
    DefaultSegmentDeliveryConfiguration,
  ),
  HttpConfiguration: HttpConfiguration,
  SegmentDeliveryConfigurations: Schema.optionalKey(
    Schema.Array(SegmentDeliveryConfiguration).annotate({
      description:
        "<p>A list of the segment delivery configurations associated with this resource.</p>",
    }),
  ),
  SourceLocationName: Schema.String,
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "The tags to assign to the source location." })
      .check(Schema.isUnique()),
  ),
});

export type AWSSourceLocationProps = typeof AWSSourceLocationPropsSchema.Type;

export const AWSSourceLocationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "mediatailor",
    resource: "sourcelocation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["SourceLocationName"]],
    },
    primaryIdentifier: ["/properties/SourceLocationName"],
  });

export const AWSSourceLocationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSourceLocationResourceSchema,
);

export type AWSSourceLocationOutputs =
  typeof AWSSourceLocationOutputsSchema.Type;

export const AWSSourceLocationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The ARN of the source location.</p>",
    }),
  ),
  SourceLocationName: Schema.String,
});

export type AWSSourceLocationRequest =
  typeof AWSSourceLocationRequestSchema.Type;

export const AWSSourceLocationRequestSchema = ResourceInputProperties;

/**
 * The AWSSourceLocationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSourceLocationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mediatailor"),
  resource: Schema.tag("sourcelocation"),
});

/**
 * The AWSSourceLocationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSourceLocationResource<
  Props = AWSSourceLocationProps,
> extends ResourceDeclaration<
  typeof AWSSourceLocationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSSourceLocationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The SourceLocationName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SourceLocationName() {
    return this.readOutput(
      "SourceLocationName",
      AWSSourceLocationOutputsSchema.fields.SourceLocationName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSourceLocationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSourceLocationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSourceLocationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSourceLocationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSourceLocationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSourceLocationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSourceLocationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSourceLocationResource(fields);
}

/**
 * The AWSSourceLocation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSourceLocation = Effect.fn("AWSSourceLocation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSourceLocationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSSourceLocationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSourceLocationResourceTypeSchema,
      {
        propsSchema: AWSSourceLocationPropsSchema,
        requestSchema: AWSSourceLocationRequestSchema,
        outputsSchema: AWSSourceLocationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSourceLocationResource =
      createAWSSourceLocationDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
