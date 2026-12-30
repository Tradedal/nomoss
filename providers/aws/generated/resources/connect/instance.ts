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
  new globalThis.RegExp("^(?!d-)([\\da-zA-Z]+)([-]*[\\da-zA-Z])*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^d-[0-9a-f]{10}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const InboundCalls = Schema.Boolean.annotate({
  description: "Mandatory element which enables inbound calls on new instance.",
  identifier: "InboundCalls",
});

const OutboundCalls = Schema.Boolean.annotate({
  description:
    "Mandatory element which enables outbound calls on new instance.",
  identifier: "OutboundCalls",
});

const ContactflowLogs = Schema.Boolean.annotate({
  description: "Boolean flag which enables CONTACTFLOW_LOGS on an instance.",
  identifier: "ContactflowLogs",
});

const ContactLens = Schema.Boolean.annotate({
  description: "Boolean flag which enables CONTACT_LENS on an instance.",
  identifier: "ContactLens",
});

const AutoResolveBestVoices = Schema.Boolean.annotate({
  description:
    "Boolean flag which enables AUTO_RESOLVE_BEST_VOICES on an instance.",
  identifier: "AutoResolveBestVoices",
});

const UseCustomTTSVoices = Schema.Boolean.annotate({
  description:
    "Boolean flag which enables USE_CUSTOM_TTS_VOICES on an instance.",
  identifier: "UseCustomTTSVoices",
});

const EarlyMedia = Schema.Boolean.annotate({
  description: "Boolean flag which enables EARLY_MEDIA on an instance.",
  identifier: "EarlyMedia",
});

const MultiPartyConference = Schema.Boolean.annotate({
  description:
    "Boolean flag which enables MULTI_PARTY_CONFERENCE on an instance.",
  identifier: "MultiPartyConference",
});

const HighVolumeOutBound = Schema.Boolean.annotate({
  description:
    "Boolean flag which enables HIGH_VOLUME_OUTBOUND on an instance.",
  identifier: "HighVolumeOutBound",
});

const EnhancedContactMonitoring = Schema.Boolean.annotate({
  description:
    "Boolean flag which enables ENHANCED_CONTACT_MONITORING on an instance.",
  identifier: "EnhancedContactMonitoring",
});

const EnhancedChatMonitoring = Schema.Boolean.annotate({
  description:
    "Boolean flag which enables ENHANCED_CHAT_MONITORING on an instance.",
  identifier: "EnhancedChatMonitoring",
});

const MultiPartyChatConference = Schema.Boolean.annotate({
  description:
    "Boolean flag which enables MULTI_PARTY_CHAT_CONFERENCE on an instance.",
  identifier: "MultiPartyChatConference",
});

const MessageStreaming = Schema.Boolean.annotate({
  description: "Boolean flag which enables MESSAGE_STREAMING on an instance.",
  identifier: "MessageStreaming",
});

const Attributes = Schema.Struct({
  InboundCalls: InboundCalls,
  OutboundCalls: OutboundCalls,
  ContactflowLogs: Schema.optionalKey(ContactflowLogs),
  ContactLens: Schema.optionalKey(ContactLens),
  AutoResolveBestVoices: Schema.optionalKey(AutoResolveBestVoices),
  UseCustomTTSVoices: Schema.optionalKey(UseCustomTTSVoices),
  EarlyMedia: Schema.optionalKey(EarlyMedia),
  MultiPartyConference: Schema.optionalKey(MultiPartyConference),
  HighVolumeOutBound: Schema.optionalKey(HighVolumeOutBound),
  EnhancedContactMonitoring: Schema.optionalKey(EnhancedContactMonitoring),
  EnhancedChatMonitoring: Schema.optionalKey(EnhancedChatMonitoring),
  MultiPartyChatConference: Schema.optionalKey(MultiPartyChatConference),
  MessageStreaming: Schema.optionalKey(MessageStreaming),
}).annotate({ identifier: "Attributes" });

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
  IdentityManagementType: Schema.Literals([
    "SAML",
    "CONNECT_MANAGED",
    "EXISTING_DIRECTORY",
  ]).annotate({
    description:
      "Specifies the type of directory integration for new instance.",
  }),
  InstanceAlias: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Alias of the new directory created as part of new instance creation.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(45),
      resourcePattern_1,
    ),
  ),
  DirectoryId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Existing directoryId user wants to map to the new Connect instance.",
    }).check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(12),
      resourcePattern_2,
    ),
  ),
  Attributes: Attributes,
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSInstanceProps = typeof AWSInstancePropsSchema.Type;

export const AWSInstanceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "connect",
  resource: "instance",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["DirectoryId"],
      ["InstanceAlias"],
      ["IdentityManagementType"],
    ],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSInstancePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSInstanceResourceSchema,
);

export type AWSInstanceOutputs = typeof AWSInstanceOutputsSchema.Type;

export const AWSInstanceOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An instanceId is automatically generated on creation and assigned as the unique identifier.",
    }),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An instanceArn is automatically generated on creation based on instanceId.",
    }).check(resourcePattern_3),
  ),
  ServiceRole: Schema.optionalKey(
    Schema.String.annotate({
      description: "Service linked role created as part of instance creation.",
    }),
  ),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Timestamp of instance creation logged as part of instance creation.",
      format: "date-time",
    }),
  ),
  InstanceStatus: Schema.optionalKey(
    Schema.Literals([
      "CREATION_IN_PROGRESS",
      "CREATION_FAILED",
      "ACTIVE",
    ]).annotate({
      description: "Specifies the creation status of new instance.",
    }),
  ),
});

export type AWSInstanceRequest = typeof AWSInstanceRequestSchema.Type;

export const AWSInstanceRequestSchema = ResourceInputProperties;

/**
 * The AWSInstanceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSInstanceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("instance"),
});

/**
 * The AWSInstanceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSInstanceResource<
  Props = AWSInstanceProps,
> extends ResourceDeclaration<
  typeof AWSInstanceResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSInstanceOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSInstanceOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ServiceRole getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServiceRole() {
    return this.readOutput(
      "ServiceRole",
      Schema.requiredKey(AWSInstanceOutputsSchema.fields.ServiceRole),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSInstanceOutputsSchema.fields.CreatedTime),
    );
  }
  /**
   * The InstanceStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InstanceStatus() {
    return this.readOutput(
      "InstanceStatus",
      Schema.requiredKey(AWSInstanceOutputsSchema.fields.InstanceStatus),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSInstanceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSInstanceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSInstanceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSInstanceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSInstanceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSInstanceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSInstanceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSInstanceResource(fields);
}

/**
 * The AWSInstance function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSInstance = Effect.fn("AWSInstance")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSInstanceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSInstancePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSInstanceResourceTypeSchema,
    {
      propsSchema: AWSInstancePropsSchema,
      requestSchema: AWSInstanceRequestSchema,
      outputsSchema: AWSInstanceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSInstanceResource = createAWSInstanceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
