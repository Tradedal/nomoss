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
  new globalThis.RegExp("[A-Za-z0-9.@\\-_]+", "u"),
);

const WebhookAuthConfiguration = Schema.Struct({
  AllowedIPRange: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The property used to configure acceptance of webhooks in an IP address range. For IP, only the AllowedIPRange property must be set. This property must be set to a valid CIDR range.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  ),
  SecretToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The property used to configure GitHub authentication. For GITHUB_HMAC, only the SecretToken property must be set.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  ),
}).annotate({
  description:
    "Properties that configure the authentication applied to incoming webhook trigger requests",
  identifier: "WebhookAuthConfiguration",
});

const WebhookFilterRule = Schema.Struct({
  JsonPath: Schema.String.annotate({
    description:
      "A JsonPath expression that is applied to the body/payload of the webhook. The value selected by the JsonPath expression must match the value specified in the MatchEquals field. Otherwise, the request is ignored.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(150)),
  MatchEquals: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value selected by the JsonPath expression must match what is supplied in the MatchEquals field. Otherwise, the request is ignored.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(150)),
  ),
}).annotate({
  description:
    "A list of rules applied to the body/payload sent in the POST request to a webhook URL. All defined rules must pass for the request to be accepted and the pipeline started.",
  identifier: "WebhookFilterRule",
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
  AuthenticationConfiguration: WebhookAuthConfiguration,
  Filters: Schema.Array(WebhookFilterRule).annotate({
    description:
      "A list of rules applied to the body/payload sent in the POST request to a webhook URL",
  }),
  Authentication: Schema.Literals([
    "GITHUB_HMAC",
    "IP",
    "UNAUTHENTICATED",
  ]).annotate({
    description: "Supported options are GITHUB_HMAC, IP, and UNAUTHENTICATED.",
  }),
  TargetPipeline: Schema.String.annotate({
    description: "The name of the pipeline you want to connect to the webhook.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_1,
  ),
  TargetAction: Schema.String.annotate({
    description:
      "The name of the action in a pipeline you want to connect to the webhook.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_1,
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the webhook" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_1,
    ),
  ),
  TargetPipelineVersion: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The version number of the pipeline to be connected to the trigger request.",
    }).check(Schema.isInt()),
  ),
  RegisterWithThirdParty: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Configures a connection between the webhook that was created and the external tool with events to be detected.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSWebhookProps = typeof AWSWebhookPropsSchema.Type;

export const AWSWebhookResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "codepipeline",
  resource: "webhook",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSWebhookPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSWebhookResourceSchema,
);

export type AWSWebhookOutputs = typeof AWSWebhookOutputsSchema.Type;

export const AWSWebhookOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "logical id of the webhook" }),
  ),
  Url: Schema.optionalKey(
    Schema.String.annotate({
      description: "The webhook URL generated by AWS CodePipeline",
    }),
  ),
});

export type AWSWebhookRequest = typeof AWSWebhookRequestSchema.Type;

export const AWSWebhookRequestSchema = ResourceInputProperties;

/**
 * The AWSWebhookResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWebhookResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("codepipeline"),
  resource: Schema.tag("webhook"),
});

/**
 * The AWSWebhookResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWebhookResource<
  Props = AWSWebhookProps,
> extends ResourceDeclaration<typeof AWSWebhookResourceTypeSchema.Type, Props> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSWebhookOutputsSchema.fields.Id),
    );
  }
  /**
   * The Url getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Url() {
    return this.readOutput(
      "Url",
      Schema.requiredKey(AWSWebhookOutputsSchema.fields.Url),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWebhookOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSWebhookOutputsSchema.fields, name);
  }
}

/**
 * The createAWSWebhookDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWebhookDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWebhookResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWebhookResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWebhookResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWebhookResource(fields);
}

/**
 * The AWSWebhook function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWebhook = Effect.fn("AWSWebhook")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSWebhookProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSWebhookPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSWebhookResourceTypeSchema,
    {
      propsSchema: AWSWebhookPropsSchema,
      requestSchema: AWSWebhookRequestSchema,
      outputsSchema: AWSWebhookOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSWebhookResource = createAWSWebhookDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
