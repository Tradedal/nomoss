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
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*):iam::[0-9]{12}:role\\/[a-zA-Z0-9_+=,.@-]+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*):secretsmanager:[a-z0-9-]+:[0-9]{12}:secret:[a-zA-Z0-9/_+=.@-]+$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:entitlement:[a-zA-Z0-9-]+:[a-zA-Z0-9_-]+$",
    "u",
  ),
);

const Encryption = Schema.Struct({
  Algorithm: Schema.Literals(["aes128", "aes192", "aes256"]).annotate({
    description:
      "The type of algorithm that is used for the encryption (such as aes128, aes192, or aes256).",
  }),
  ConstantInitializationVector: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A 128-bit, 16-byte hex value represented by a 32-character string, to be used with the key for encrypting content. This parameter is not valid for static key encryption.",
    }),
  ),
  DeviceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value of one of the devices that you configured with your digital rights management (DRM) platform key provider. This parameter is required for SPEKE encryption and is not valid for static key encryption.",
    }),
  ),
  KeyType: Schema.optionalKey(
    Schema.Literals(["speke", "static-key"]).annotate({
      description:
        "The type of key that is used for the encryption. If no keyType is provided, the service will use the default setting (static-key).",
    }),
  ),
  Region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS Region that the API Gateway proxy endpoint was created in. This parameter is required for SPEKE encryption and is not valid for static key encryption.",
    }),
  ),
  ResourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An identifier for the content. The service sends this value to the key server to identify the current endpoint. The resource ID is also known as the content ID. This parameter is required for SPEKE encryption and is not valid for static key encryption.",
    }),
  ),
  RoleArn: Schema.String.annotate({
    description:
      "The ARN of the role that you created during setup (when you set up AWS Elemental MediaConnect as a trusted entity).",
  }).check(resourcePattern_1),
  SecretArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        " The ARN of the secret that you created in AWS Secrets Manager to store the encryption key. This parameter is required for static key encryption and is not valid for SPEKE encryption.",
    }).check(resourcePattern_2),
  ),
  Url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL from the API Gateway proxy that you set up to talk to your key server. This parameter is required for SPEKE encryption and is not valid for static key encryption.",
    }),
  ),
}).annotate({
  description: "Information about the encryption of the flow.",
  identifier: "Encryption",
});

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  FlowArn: Schema.String.annotate({ description: "The ARN of the flow." }),
  DataTransferSubscriberFeePercent: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Percentage from 0-100 of the data transfer cost to be billed to the subscriber.",
    }).check(Schema.isInt()),
  ),
  Description: Schema.String.annotate({
    description: "A description of the entitlement.",
  }),
  Encryption: Schema.optionalKey(Encryption),
  EntitlementStatus: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLED"]).annotate({
      description: " An indication of whether the entitlement is enabled.",
    }),
  ),
  Name: Schema.String.annotate({ description: "The name of the entitlement." }),
  Subscribers: Schema.Array(Schema.String).annotate({
    description:
      "The AWS account IDs that you want to share your content with. The receiving accounts (subscribers) will be allowed to create their own flow using your content as the source.",
  }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "Key-value pairs that can be used to tag and organize this flow entitlement.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSFlowEntitlementProps = typeof AWSFlowEntitlementPropsSchema.Type;

export const AWSFlowEntitlementResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "mediaconnect",
    resource: "flowentitlement",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["FlowArn"], ["DataTransferSubscriberFeePercent"], ["Name"]],
    },
    primaryIdentifier: ["/properties/EntitlementArn"],
  });

export const AWSFlowEntitlementPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFlowEntitlementResourceSchema,
);

export type AWSFlowEntitlementOutputs =
  typeof AWSFlowEntitlementOutputsSchema.Type;

export const AWSFlowEntitlementOutputsSchema = Schema.Struct({
  EntitlementArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the entitlement.",
    }).check(resourcePattern_3),
  ),
});

export type AWSFlowEntitlementRequest =
  typeof AWSFlowEntitlementRequestSchema.Type;

export const AWSFlowEntitlementRequestSchema = ResourceInputProperties;

/**
 * The AWSFlowEntitlementResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFlowEntitlementResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mediaconnect"),
  resource: Schema.tag("flowentitlement"),
});

/**
 * The AWSFlowEntitlementResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFlowEntitlementResource<
  Props = AWSFlowEntitlementProps,
> extends ResourceDeclaration<
  typeof AWSFlowEntitlementResourceTypeSchema.Type,
  Props
> {
  /**
   * The EntitlementArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EntitlementArn() {
    return this.readOutput(
      "EntitlementArn",
      Schema.requiredKey(AWSFlowEntitlementOutputsSchema.fields.EntitlementArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFlowEntitlementOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSFlowEntitlementOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFlowEntitlementDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFlowEntitlementDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSFlowEntitlementResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFlowEntitlementResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFlowEntitlementResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFlowEntitlementResource(fields);
}

/**
 * The AWSFlowEntitlement function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFlowEntitlement = Effect.fn("AWSFlowEntitlement")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSFlowEntitlementProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSFlowEntitlementPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSFlowEntitlementResourceTypeSchema,
      {
        propsSchema: AWSFlowEntitlementPropsSchema,
        requestSchema: AWSFlowEntitlementRequestSchema,
        outputsSchema: AWSFlowEntitlementOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSFlowEntitlementResource =
      createAWSFlowEntitlementDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
