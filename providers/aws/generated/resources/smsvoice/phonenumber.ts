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
  new globalThis.RegExp("^(?!\\s*$)[\\s\\S]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?!([sS][tT][oO][pP]|[hH][eE][lL][pP])$)[ \\S]+",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[A-Z]{2}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9_:/-]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^arn:\\S+$", "u"),
);

const MandatoryKeyword = Schema.Struct({
  Message: Schema.String.check(Schema.isMaxCodePoints(1600), resourcePattern_1),
}).annotate({
  description:
    'A keyword is a word that you can search for on a particular phone number or pool. It is also a specific word or phrase that an end user can send to your number to elicit a response, such as an informational message or a special offer. When your number receives a message that begins with a keyword, AWS End User Messaging SMS and Voice responds with a customizable message. Keywords "HELP" and "STOP" are mandatory keywords',
  identifier: "MandatoryKeyword",
});

const OptionalKeyword = Schema.Struct({
  Keyword: Schema.String.check(Schema.isMaxCodePoints(30), resourcePattern_2),
  Message: Schema.String.check(Schema.isMaxCodePoints(1600), resourcePattern_1),
  Action: Schema.Literals(["AUTOMATIC_RESPONSE", "OPT_OUT", "OPT_IN"]),
}).annotate({
  description:
    "A keyword is a word that you can search for on a particular phone number or pool. It is also a specific word or phrase that an end user can send to your number to elicit a response, such as an informational message or a special offer. When your number receives a message that begins with a keyword, AWS End User Messaging SMS and Voice responds with a customizable message.",
  identifier: "OptionalKeyword",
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
  IsoCountryCode: Schema.String.annotate({
    description:
      "The two-character code, in ISO 3166-1 alpha-2 format, for the country or region.",
  }).check(resourcePattern_3),
  NumberCapabilities: Schema.Array(Schema.Literals(["SMS", "VOICE", "MMS"]))
    .annotate({
      description:
        "Indicates if the phone number will be used for text messages, voice messages, or both.",
    })
    .check(Schema.isUnique()),
  NumberType: Schema.Literals([
    "LONG_CODE",
    "TOLL_FREE",
    "TEN_DLC",
    "SIMULATOR",
  ]).annotate({ description: "The type of phone number to request." }),
  DeletionProtectionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When set to true the sender ID can't be deleted. By default this is set to false.",
    }),
  ),
  OptOutListName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the OptOutList to associate with the phone number. You can use the OptOutListName or OptOutListArn.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_4,
    ),
  ),
  SelfManagedOptOutsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "By default this is set to false. When an end recipient sends a message that begins with HELP or STOP to one of your dedicated numbers, AWS End User Messaging SMS and Voice automatically replies with a customizable message and adds the end recipient to the OptOutList. When set to true you're responsible for responding to HELP and STOP requests. You're also responsible for tracking and honoring opt-out requests.",
    }),
  ),
  MandatoryKeywords: Schema.Struct({
    STOP: MandatoryKeyword,
    HELP: MandatoryKeyword,
  }).annotate({
    description:
      'A keyword is a word that you can search for on a particular phone number or pool. It is also a specific word or phrase that an end user can send to your number to elicit a response, such as an informational message or a special offer. When your number receives a message that begins with a keyword, AWS End User Messaging SMS and Voice responds with a customizable message. Keywords "HELP" and "STOP" are mandatory keywords',
  }),
  OptionalKeywords: Schema.optionalKey(
    Schema.Array(OptionalKeyword)
      .annotate({
        description:
          "A keyword is a word that you can search for on a particular phone number or pool. It is also a specific word or phrase that an end user can send to your number to elicit a response, such as an informational message or a special offer. When your number receives a message that begins with a keyword, AWS End User Messaging SMS and Voice responds with a customizable message.",
      })
      .check(Schema.isUnique()),
  ),
  TwoWay: Schema.optionalKey(
    Schema.Struct({
      Enabled: Schema.Boolean.annotate({
        description:
          "By default this is set to false. When set to true you can receive incoming text messages from your end recipients.",
      }),
      ChannelArn: Schema.optionalKey(
        Schema.String.annotate({
          description: "The Amazon Resource Name (ARN) of the two way channel.",
        }).check(resourcePattern_5),
      ),
      ChannelRole: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "An optional IAM Role Arn for a service to assume, to be able to post inbound SMS messages.",
        }).check(resourcePattern_5),
      ),
    }).annotate({
      description:
        "When you set up two-way SMS, you can receive incoming messages from your customers. When one of your customers sends a message to your phone number, the message body is sent to an Amazon SNS topic or Amazon Connect for processing.",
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

export type AWSPhoneNumberProps = typeof AWSPhoneNumberPropsSchema.Type;

export const AWSPhoneNumberResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "smsvoice",
    resource: "phonenumber",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["IsoCountryCode"], ["NumberCapabilities"], ["NumberType"]],
    },
    primaryIdentifier: ["/properties/PhoneNumberId"],
  },
);

export const AWSPhoneNumberPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPhoneNumberResourceSchema,
);

export type AWSPhoneNumberOutputs = typeof AWSPhoneNumberOutputsSchema.Type;

export const AWSPhoneNumberOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  PhoneNumberId: Schema.optionalKey(Schema.String),
  PhoneNumber: Schema.optionalKey(Schema.String),
});

export type AWSPhoneNumberRequest = typeof AWSPhoneNumberRequestSchema.Type;

export const AWSPhoneNumberRequestSchema = ResourceInputProperties;

/**
 * The AWSPhoneNumberResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPhoneNumberResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("smsvoice"),
  resource: Schema.tag("phonenumber"),
});

/**
 * The AWSPhoneNumberResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPhoneNumberResource<
  Props = AWSPhoneNumberProps,
> extends ResourceDeclaration<
  typeof AWSPhoneNumberResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSPhoneNumberOutputsSchema.fields.Arn),
    );
  }
  /**
   * The PhoneNumberId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PhoneNumberId() {
    return this.readOutput(
      "PhoneNumberId",
      Schema.requiredKey(AWSPhoneNumberOutputsSchema.fields.PhoneNumberId),
    );
  }
  /**
   * The PhoneNumber getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PhoneNumber() {
    return this.readOutput(
      "PhoneNumber",
      Schema.requiredKey(AWSPhoneNumberOutputsSchema.fields.PhoneNumber),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPhoneNumberOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPhoneNumberOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPhoneNumberDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPhoneNumberDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPhoneNumberResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPhoneNumberResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPhoneNumberResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPhoneNumberResource(fields);
}

/**
 * The AWSPhoneNumber function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPhoneNumber = Effect.fn("AWSPhoneNumber")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPhoneNumberProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPhoneNumberPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPhoneNumberResourceTypeSchema,
    {
      propsSchema: AWSPhoneNumberPropsSchema,
      requestSchema: AWSPhoneNumberRequestSchema,
      outputsSchema: AWSPhoneNumberOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPhoneNumberResource = createAWSPhoneNumberDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
