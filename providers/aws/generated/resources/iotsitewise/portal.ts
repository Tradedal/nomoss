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
  new globalThis.RegExp("^[a-z][a-zA-Z0-9_]*$", "u"),
);

const PortalTools = Schema.Array(Schema.String).annotate({
  description: "List of enabled Tools for a certain portal.",
  identifier: "PortalTools",
});

const PortalTypeEntry = Schema.Struct({ PortalTools: PortalTools }).annotate({
  description: "Container associated a certain PortalType.",
  identifier: "PortalTypeEntry",
});

const PortalTypeConfiguration = Schema.Record(
  Schema.String.check(resourcePattern_1),
  PortalTypeEntry,
).annotate({
  description:
    "Map to associate detail of configuration related with a PortalType.",
  identifier: "PortalTypeConfiguration",
});

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({
  description:
    "To add or update tag, provide both key and value. To delete tag, provide only tag key to be deleted.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  PortalAuthMode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The service to use to authenticate users to the portal. Choose from SSO or IAM. You can't change this value after you create a portal.",
    }),
  ),
  PortalContactEmail: Schema.String.annotate({
    description: "The AWS administrator's contact email address.",
  }),
  PortalDescription: Schema.optionalKey(
    Schema.String.annotate({ description: "A description for the portal." }),
  ),
  PortalName: Schema.String.annotate({
    description: "A friendly name for the portal.",
  }),
  PortalType: Schema.optionalKey(
    Schema.Literals(["SITEWISE_PORTAL_V1", "SITEWISE_PORTAL_V2"]).annotate({
      description: "The type of portal",
    }),
  ),
  PortalTypeConfiguration: Schema.optionalKey(PortalTypeConfiguration),
  RoleArn: Schema.String.annotate({
    description:
      "The ARN of a service role that allows the portal's users to access your AWS IoT SiteWise resources on your behalf.",
  }),
  NotificationSenderEmail: Schema.optionalKey(
    Schema.String.annotate({
      description: "The email address that sends alarm notifications.",
    }),
  ),
  Alarms: Schema.optionalKey(
    Schema.Struct({
      AlarmRoleArn: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The ARN of the IAM role that allows the alarm to perform actions and access AWS resources and services, such as AWS IoT Events.",
        }),
      ),
      NotificationLambdaArn: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The ARN of the AWS Lambda function that manages alarm notifications. For more information, see Managing alarm notifications in the AWS IoT Events Developer Guide.",
        }),
      ),
    }).annotate({
      description:
        "Contains the configuration information of an alarm created in an AWS IoT SiteWise Monitor portal. You can use the alarm to monitor an asset property and get notified when the asset property value is outside a specified range.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "A list of key-value pairs that contain metadata for the portal.",
    }),
  ),
});

export type AWSPortalProps = typeof AWSPortalPropsSchema.Type;

export const AWSPortalResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "iotsitewise",
  resource: "portal",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["PortalAuthMode"], ["PortalType"]],
  },
  primaryIdentifier: ["/properties/PortalId"],
});

export const AWSPortalPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPortalResourceSchema,
);

export type AWSPortalOutputs = typeof AWSPortalOutputsSchema.Type;

export const AWSPortalOutputsSchema = Schema.Struct({
  PortalArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the portal, which has the following format.",
    }),
  ),
  PortalClientId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS SSO application generated client ID (used with AWS SSO APIs).",
    }),
  ),
  PortalId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the portal." }),
  ),
  PortalStartUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The public root URL for the AWS IoT AWS IoT SiteWise Monitor application portal.",
    }),
  ),
});

export type AWSPortalRequest = typeof AWSPortalRequestSchema.Type;

export const AWSPortalRequestSchema = ResourceInputProperties;

/**
 * The AWSPortalResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPortalResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotsitewise"),
  resource: Schema.tag("portal"),
});

/**
 * The AWSPortalResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPortalResource<
  Props = AWSPortalProps,
> extends ResourceDeclaration<typeof AWSPortalResourceTypeSchema.Type, Props> {
  /**
   * The PortalArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PortalArn() {
    return this.readOutput(
      "PortalArn",
      Schema.requiredKey(AWSPortalOutputsSchema.fields.PortalArn),
    );
  }
  /**
   * The PortalClientId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PortalClientId() {
    return this.readOutput(
      "PortalClientId",
      Schema.requiredKey(AWSPortalOutputsSchema.fields.PortalClientId),
    );
  }
  /**
   * The PortalId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PortalId() {
    return this.readOutput(
      "PortalId",
      Schema.requiredKey(AWSPortalOutputsSchema.fields.PortalId),
    );
  }
  /**
   * The PortalStartUrl getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PortalStartUrl() {
    return this.readOutput(
      "PortalStartUrl",
      Schema.requiredKey(AWSPortalOutputsSchema.fields.PortalStartUrl),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPortalOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSPortalOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPortalDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPortalDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSPortalResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPortalResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPortalResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPortalResource(fields);
}

/**
 * The AWSPortal function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPortal = Effect.fn("AWSPortal")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPortalProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPortalPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPortalResourceTypeSchema,
    {
      propsSchema: AWSPortalPropsSchema,
      requestSchema: AWSPortalRequestSchema,
      outputsSchema: AWSPortalOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPortalResource = createAWSPortalDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
