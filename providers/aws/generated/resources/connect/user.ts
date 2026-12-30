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
    "(?=^.{0,265}$)[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,63}",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^\\+[1-9]\\d{1,14}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/security-profile\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/agent-group\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9_\\-\\.@]+", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)[a-zA-Z\\d\\S]{8,64}$",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/routing-profile\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/agent\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const FirstName = Schema.String.annotate({
  description:
    "The first name. This is required if you are using Amazon Connect or SAML for identity management.",
  identifier: "FirstName",
});

const LastName = Schema.String.annotate({
  description:
    "The last name. This is required if you are using Amazon Connect or SAML for identity management.",
  identifier: "LastName",
});

const Email = Schema.String.annotate({
  description:
    "The email address. If you are using SAML for identity management and include this parameter, an error is returned.",
  identifier: "Email",
});

const SecondaryEmail = Schema.String.annotate({
  description:
    "The secondary email address. If you provide a secondary email, the user receives email notifications -- other than password reset notifications -- to this email address instead of to their primary email address.",
}).check(
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp (?=^.{0,265}$)[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,63}",
    identifier: "SecondaryEmail",
  }),
);

const Mobile = Schema.String.annotate({
  description: "The mobile phone number.",
}).check(
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^\\+[1-9]\\d{1,14}$",
    identifier: "Mobile",
  }),
);

const UserIdentityInfo = Schema.Struct({
  FirstName: Schema.optionalKey(FirstName),
  LastName: Schema.optionalKey(LastName),
  Email: Schema.optionalKey(Email),
  SecondaryEmail: Schema.optionalKey(SecondaryEmail),
  Mobile: Schema.optionalKey(Mobile),
}).annotate({
  description: "Contains information about the identity of a user.",
  identifier: "UserIdentityInfo",
});

const AfterContactWorkTimeLimit = Schema.Number.annotate({
  description: "The After Call Work (ACW) timeout setting, in seconds.",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0).annotate({
    expected: "a value greater than or equal to 0",
    identifier: "AfterContactWorkTimeLimit",
  }),
);

const AutoAccept = Schema.Boolean.annotate({
  description: "The Auto accept setting.",
  identifier: "AutoAccept",
});

const DeskPhoneNumber = Schema.String.annotate({
  description: "The phone number for the user's desk phone.",
  identifier: "DeskPhoneNumber",
});

const PhoneType = Schema.Literals(["SOFT_PHONE", "DESK_PHONE"]).annotate({
  description: "The phone type.",
  identifier: "PhoneType",
});

const PersistentConnection = Schema.Boolean.annotate({
  description: "The Persistent Connection setting.",
  identifier: "PersistentConnection",
});

const UserPhoneConfig = Schema.Struct({
  AfterContactWorkTimeLimit: Schema.optionalKey(AfterContactWorkTimeLimit),
  AutoAccept: Schema.optionalKey(AutoAccept),
  DeskPhoneNumber: Schema.optionalKey(DeskPhoneNumber),
  PhoneType: Schema.optionalKey(PhoneType),
  PersistentConnection: Schema.optionalKey(PersistentConnection),
}).annotate({
  description:
    "Contains information about the phone configuration settings for a user.",
  identifier: "UserPhoneConfig",
});

const SecurityProfileArn = Schema.String.annotate({
  description: "The identifier of the security profile for the user.",
}).check(
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp ^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/security-profile\\/[-a-zA-Z0-9]*$",
    identifier: "SecurityProfileArn",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_4,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is maximum of 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const AttributeName = Schema.String.annotate({
  description:
    "The name of user's proficiency. You must use name of predefined attribute present in the Amazon Connect instance.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(64).annotate({
    expected: "a string with at most 64 code points",
    identifier: "AttributeName",
  }),
);

const AttributeValue = Schema.String.annotate({
  description:
    "The value of user's proficiency. You must use value of predefined attribute present in the Amazon Connect instance.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(64).annotate({
    expected: "a string with at most 64 code points",
    identifier: "AttributeValue",
  }),
);

const Level = Schema.Number.annotate({
  description:
    "The level of the proficiency. The valid values are 1, 2, 3, 4 and 5.",
}).check(
  Schema.isFinite(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(5).annotate({
    expected: "a value less than or equal to 5",
    identifier: "Level",
  }),
);

const UserProficiency = Schema.Struct({
  AttributeName: AttributeName,
  AttributeValue: AttributeValue,
  Level: Level,
}).annotate({
  description: "Proficiency of a user.",
  identifier: "UserProficiency",
});

const Channel = Schema.Literals(["VOICE", "CHAT", "TASK", "EMAIL"]).annotate({
  description:
    "The channels that agents can handle in the Contact Control Panel (CCP).",
  identifier: "Channel",
});

const AgentFirstCallbackAutoAccept = Schema.Boolean.annotate({
  description: "The agent first callback auto accept setting.",
  identifier: "AgentFirstCallbackAutoAccept",
});

const AutoAcceptConfig = Schema.Struct({
  Channel: Channel,
  AutoAccept: AutoAccept,
  AgentFirstCallbackAutoAccept: Schema.optionalKey(
    AgentFirstCallbackAutoAccept,
  ),
}).annotate({
  description: "Auto-accept configuration per channel.",
  identifier: "AutoAcceptConfig",
});

const AfterContactWorkMode = Schema.Literals([
  "ON",
  "OFF",
  "ON_DEMAND",
]).annotate({
  description: "The after contact work (ACW) mode for the channel.",
  identifier: "AfterContactWorkMode",
});

const AfterContactWorkConfig = Schema.Struct({
  AfterContactWorkTimeLimit: Schema.optionalKey(AfterContactWorkTimeLimit),
  AfterContactWorkMode: Schema.optionalKey(AfterContactWorkMode),
}).annotate({
  description: "After Contact Work configuration.",
  identifier: "AfterContactWorkConfig",
});

const AfterContactWorkConfigPerChannel = Schema.Struct({
  Channel: Channel,
  AfterContactWorkConfig: AfterContactWorkConfig,
  AgentFirstCallbackAfterContactWorkConfig: Schema.optionalKey(
    AfterContactWorkConfig,
  ),
}).annotate({
  description: "After Contact Work configuration per channel.",
  identifier: "AfterContactWorkConfigPerChannel",
});

const PhoneNumberConfig = Schema.Struct({
  Channel: Channel,
  PhoneType: PhoneType,
  PhoneNumber: Schema.optionalKey(DeskPhoneNumber),
}).annotate({
  description: "Phone Number configuration per channel.",
  identifier: "PhoneNumberConfig",
});

const PersistentConnectionConfig = Schema.Struct({
  Channel: Channel,
  PersistentConnection: PersistentConnection,
}).annotate({
  description: "Persistent Connection configuration per channel.",
  identifier: "PersistentConnectionConfig",
});

const VoiceEnhancementMode = Schema.Literals([
  "NONE",
  "VOICE_ISOLATION",
  "NOISE_SUPPRESSION",
]).annotate({
  description: "The Voice Enhancement Mode setting.",
  identifier: "VoiceEnhancementMode",
});

const VoiceEnhancementConfig = Schema.Struct({
  Channel: Channel,
  VoiceEnhancementMode: VoiceEnhancementMode,
}).annotate({
  description: "Voice Enhancement configuration per channel.",
  identifier: "VoiceEnhancementConfig",
});

const ResourceInputProperties = Schema.Struct({
  InstanceArn: Schema.String.annotate({
    description: "The identifier of the Amazon Connect instance.",
  }).check(resourcePattern_5),
  DirectoryUserId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier of the user account in the directory used for identity management.",
    }),
  ),
  HierarchyGroupArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier of the hierarchy group for the user.",
    }).check(resourcePattern_6),
  ),
  Username: Schema.String.annotate({
    description: "The user name for the account.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_7,
  ),
  Password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The password for the user account. A password is required if you are using Amazon Connect for identity management. Otherwise, it is an error to include a password.",
    }).check(resourcePattern_8),
  ),
  RoutingProfileArn: Schema.String.annotate({
    description: "The identifier of the routing profile for the user.",
  }).check(resourcePattern_9),
  IdentityInfo: Schema.optionalKey(UserIdentityInfo),
  PhoneConfig: Schema.optionalKey(UserPhoneConfig),
  SecurityProfileArns: Schema.Array(SecurityProfileArn)
    .annotate({ description: "One or more security profile arns for the user" })
    .check(Schema.isMinLength(1), Schema.isMaxLength(10), Schema.isUnique()),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "One or more tags." })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
  UserProficiencies: Schema.optionalKey(
    Schema.Array(UserProficiency).annotate({
      description:
        "One or more predefined attributes assigned to a user, with a level that indicates how skilled they are.",
    }),
  ),
  AutoAcceptConfigs: Schema.optionalKey(
    Schema.Array(AutoAcceptConfig).annotate({
      description: "Auto-accept configurations of a user.",
    }),
  ),
  AfterContactWorkConfigs: Schema.optionalKey(
    Schema.Array(AfterContactWorkConfigPerChannel).annotate({
      description: "After Contact Work configurations of a user.",
    }),
  ),
  PhoneNumberConfigs: Schema.optionalKey(
    Schema.Array(PhoneNumberConfig).annotate({
      description: "Phone Number configurations of a user.",
    }),
  ),
  PersistentConnectionConfigs: Schema.optionalKey(
    Schema.Array(PersistentConnectionConfig).annotate({
      description: "Persistent Connection configurations of a user.",
    }),
  ),
  VoiceEnhancementConfigs: Schema.optionalKey(
    Schema.Array(VoiceEnhancementConfig).annotate({
      description: "Voice Enhancement configurations of a user.",
    }),
  ),
});

export type AWSUserProps = typeof AWSUserPropsSchema.Type;

export const AWSUserResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "connect",
  resource: "user",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/UserArn"],
});

export const AWSUserPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSUserResourceSchema,
);

export type AWSUserOutputs = typeof AWSUserOutputsSchema.Type;

export const AWSUserOutputsSchema = Schema.Struct({
  UserArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) for the user.",
    }).check(resourcePattern_10),
  ),
});

export type AWSUserRequest = typeof AWSUserRequestSchema.Type;

export const AWSUserRequestSchema = ResourceInputProperties;

/**
 * The AWSUserResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSUserResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("user"),
});

/**
 * The AWSUserResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSUserResource<Props = AWSUserProps> extends ResourceDeclaration<
  typeof AWSUserResourceTypeSchema.Type,
  Props
> {
  /**
   * The UserArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UserArn() {
    return this.readOutput(
      "UserArn",
      Schema.requiredKey(AWSUserOutputsSchema.fields.UserArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSUserOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSUserOutputsSchema.fields, name);
  }
}

/**
 * The createAWSUserDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSUserDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSUserResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSUserResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSUserResource(fields);
}

/**
 * The AWSUser function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSUser = Effect.fn("AWSUser")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSUserProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSUserPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSUserResourceTypeSchema, {
    propsSchema: AWSUserPropsSchema,
    requestSchema: AWSUserRequestSchema,
    outputsSchema: AWSUserOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSUserResource = createAWSUserDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
