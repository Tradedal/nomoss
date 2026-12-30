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
  new globalThis.RegExp("^arn:\\S+", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9_:/-]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[ \\S]+", "u"),
);

const resourcePattern_6 = Schema.isPattern(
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
  OriginationIdentities: Schema.Array(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(256),
      resourcePattern_3,
    ),
  )
    .annotate({
      description:
        "The origination identity to use such as a PhoneNumberId, PhoneNumberArn, SenderId or SenderIdArn and it's IsoCountryCode.",
    })
    .check(Schema.isMinLength(1), Schema.isUnique()),
  DeletionProtectionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When set to true the pool can't be deleted. By default this is set to false.",
    }),
  ),
  OptOutListName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the OptOutList to associate with the pool. You can use the OptOutListName or OptOutListArn.",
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
  SharedRoutesEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Indicates whether shared routes are enabled for the pool.",
    }),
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
        }).check(resourcePattern_6),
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

export type AWSPoolProps = typeof AWSPoolPropsSchema.Type;

export const AWSPoolResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "smsvoice",
  resource: "pool",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/PoolId"],
});

export const AWSPoolPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPoolResourceSchema,
);

export type AWSPoolOutputs = typeof AWSPoolOutputsSchema.Type;

export const AWSPoolOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  PoolId: Schema.optionalKey(Schema.String),
});

export type AWSPoolRequest = typeof AWSPoolRequestSchema.Type;

export const AWSPoolRequestSchema = ResourceInputProperties;

/**
 * The AWSPoolResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPoolResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("smsvoice"),
  resource: Schema.tag("pool"),
});

/**
 * The AWSPoolResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPoolResource<Props = AWSPoolProps> extends ResourceDeclaration<
  typeof AWSPoolResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSPoolOutputsSchema.fields.Arn),
    );
  }
  /**
   * The PoolId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PoolId() {
    return this.readOutput(
      "PoolId",
      Schema.requiredKey(AWSPoolOutputsSchema.fields.PoolId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPoolOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSPoolOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPoolDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPoolDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSPoolResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPoolResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPoolResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPoolResource(fields);
}

/**
 * The AWSPool function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPool = Effect.fn("AWSPool")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPoolProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPoolPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSPoolResourceTypeSchema, {
    propsSchema: AWSPoolPropsSchema,
    requestSchema: AWSPoolRequestSchema,
    outputsSchema: AWSPoolOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSPoolResource = createAWSPoolDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
