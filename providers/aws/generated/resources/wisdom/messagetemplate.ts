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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[!-9;-@A-~]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[ -~]*", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z-]*?:wisdom:[a-z0-9-]*?:[0-9]{12}:[a-z-]*?\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(?:\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})?$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\\\s_.,-]+", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
    "u",
  ),
);

const ChannelSubtype = Schema.Literals(["EMAIL", "SMS"]).annotate({
  description: "The channel subtype this message template applies to.",
  identifier: "ChannelSubtype",
});

const MessageTemplateBodyContentProvider = Schema.Struct({
  Content: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
}).annotate({
  description: "The container of message template body.",
  identifier: "MessageTemplateBodyContentProvider",
});

const EmailMessageTemplateContentBody = Schema.Struct({
  PlainText: Schema.optionalKey(MessageTemplateBodyContentProvider),
  Html: Schema.optionalKey(MessageTemplateBodyContentProvider),
}).annotate({
  description: "The body to use in email messages.",
  identifier: "EmailMessageTemplateContentBody",
});

const EmailMessageTemplateHeader = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the email header.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(126),
      resourcePattern_1,
    ),
  ),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description: "The value of the email header.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(870),
      resourcePattern_2,
    ),
  ),
}).annotate({
  description: "The email header to include in email messages.",
  identifier: "EmailMessageTemplateHeader",
});

const EmailMessageTemplateContent = Schema.Struct({
  Subject: Schema.String.annotate({
    description: "The subject line, or title, to use in email messages.",
  }).check(Schema.isMinLength(1)),
  Body: EmailMessageTemplateContentBody,
  Headers: Schema.Array(EmailMessageTemplateHeader)
    .annotate({
      description: "The email headers to include in email messages.",
    })
    .check(Schema.isMinLength(0), Schema.isMaxLength(15), Schema.isUnique()),
}).annotate({
  description:
    "The content of message template that applies to email channel subtype.",
  identifier: "EmailMessageTemplateContent",
});

const SmsMessageTemplateContentBody = Schema.Struct({
  PlainText: Schema.optionalKey(MessageTemplateBodyContentProvider),
}).annotate({
  description: "The body to use in SMS messages.",
  identifier: "SmsMessageTemplateContentBody",
});

const SmsMessageTemplateContent = Schema.Struct({
  Body: SmsMessageTemplateContentBody,
}).annotate({
  description:
    "The content of message template that applies to SMS channel subtype.",
  identifier: "SmsMessageTemplateContent",
});

const Content = Schema.Union(
  [
    Schema.Struct({
      EmailMessageTemplateContent: EmailMessageTemplateContent,
      SmsMessageTemplateContent: Schema.optionalKey(SmsMessageTemplateContent),
    }).annotate({ description: "The content of the message template." }),
    Schema.Struct({
      EmailMessageTemplateContent: Schema.optionalKey(
        EmailMessageTemplateContent,
      ),
      SmsMessageTemplateContent: SmsMessageTemplateContent,
    }).annotate({ description: "The content of the message template." }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "Content" });

const GroupingValue = Schema.String.annotate({
  description: "The value that define the group of Amazon Q in Connect users.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "GroupingValue",
  }),
);

const GroupingConfiguration = Schema.Struct({
  Criteria: Schema.String.annotate({
    description: "The criteria used for grouping Amazon Q in Connect users.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  Values: Schema.Array(GroupingValue)
    .annotate({
      description:
        "The list of values that define different groups of Amazon Q in Connect users.",
    })
    .check(Schema.isUnique()),
}).annotate({
  description:
    "The configuration information of the user groups that the message template is accessible to.",
  identifier: "GroupingConfiguration",
});

const SystemEndpointAttributes = Schema.Struct({
  Address: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The customer's phone number if used with customerEndpoint, or the number the customer dialed to call your contact center if used with systemEndpoint.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
}).annotate({
  description:
    "The system endpoint attributes that are used with the message template.",
  identifier: "SystemEndpointAttributes",
});

const SystemAttributes = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the task." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(32767),
    ),
  ),
  CustomerEndpoint: Schema.optionalKey(SystemEndpointAttributes),
  SystemEndpoint: Schema.optionalKey(SystemEndpointAttributes),
}).annotate({
  description: "The system attributes that are used with the message template.",
  identifier: "SystemAttributes",
});

const AgentAttributes = Schema.Struct({
  FirstName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The agent’s first name as entered in their Amazon Connect user account.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  LastName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The agent’s last name as entered in their Amazon Connect user account.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
}).annotate({
  description: "The agent attributes that are used with the message template.",
  identifier: "AgentAttributes",
});

const CustomAttributes = Schema.Record(
  Schema.String.check(resourcePattern_3),
  Schema.Union([
    Schema.String.annotate({
      description: "Value of a custom attribute.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
    ResourceOutputSchema(
      Schema.String.annotate({
        description: "Value of a custom attribute.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({
  description: "The custom attributes that are used with the message template.",
  identifier: "CustomAttributes",
});

const CustomerProfileAttributes = Schema.Struct({
  ProfileId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of a customer profile.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  ProfileARN: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of a customer profile.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  FirstName: Schema.optionalKey(
    Schema.String.annotate({ description: "The customer's first name." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(32767),
    ),
  ),
  MiddleName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The customer's middle name.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  LastName: Schema.optionalKey(
    Schema.String.annotate({ description: "The customer's last name." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(32767),
    ),
  ),
  AccountNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A unique account number that you have given to the customer.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  EmailAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The customer's email address, which has not been specified as a personal or business address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  PhoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The customer's phone number, which has not been specified as a mobile, home, or business number.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  AdditionalInformation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Any additional information relevant to the customer's profile.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  PartyType: Schema.optionalKey(
    Schema.String.annotate({ description: "The customer's party type." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(32767),
    ),
  ),
  BusinessName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the customer's business.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  BirthDate: Schema.optionalKey(
    Schema.String.annotate({ description: "The customer's birth date." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(32767),
    ),
  ),
  Gender: Schema.optionalKey(
    Schema.String.annotate({ description: "The customer's gender." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(32767),
    ),
  ),
  MobilePhoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: "The customer's mobile phone number.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  HomePhoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: "The customer's home phone number.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  BusinessPhoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: "The customer's business phone number.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  BusinessEmailAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: "The customer's business email address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  Address1: Schema.optionalKey(
    Schema.String.annotate({
      description: "The first line of a customer address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  Address2: Schema.optionalKey(
    Schema.String.annotate({
      description: "The second line of a customer address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  Address3: Schema.optionalKey(
    Schema.String.annotate({
      description: "The third line of a customer address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  Address4: Schema.optionalKey(
    Schema.String.annotate({
      description: "The fourth line of a customer address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  City: Schema.optionalKey(
    Schema.String.annotate({
      description: "The city in which a customer lives.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  County: Schema.optionalKey(
    Schema.String.annotate({
      description: "The county in which a customer lives.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  Country: Schema.optionalKey(
    Schema.String.annotate({
      description: "The country in which a customer lives.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  PostalCode: Schema.optionalKey(
    Schema.String.annotate({
      description: "The postal code of a customer address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  Province: Schema.optionalKey(
    Schema.String.annotate({
      description: "The province in which a customer lives.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({
      description: "The state in which a customer lives.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  ShippingAddress1: Schema.optionalKey(
    Schema.String.annotate({
      description: "The first line of a customer’s shipping address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  ShippingAddress2: Schema.optionalKey(
    Schema.String.annotate({
      description: "The second line of a customer’s shipping address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  ShippingAddress3: Schema.optionalKey(
    Schema.String.annotate({
      description: "The third line of a customer’s shipping address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  ShippingAddress4: Schema.optionalKey(
    Schema.String.annotate({
      description: "The fourth line of a customer’s shipping address",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  ShippingCity: Schema.optionalKey(
    Schema.String.annotate({
      description: "The city of a customer’s shipping address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  ShippingCounty: Schema.optionalKey(
    Schema.String.annotate({
      description: "The county of a customer’s shipping address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  ShippingCountry: Schema.optionalKey(
    Schema.String.annotate({
      description: "The country of a customer’s shipping address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  ShippingPostalCode: Schema.optionalKey(
    Schema.String.annotate({
      description: "The postal code of a customer’s shipping address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  ShippingProvince: Schema.optionalKey(
    Schema.String.annotate({
      description: "The province of a customer’s shipping address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  ShippingState: Schema.optionalKey(
    Schema.String.annotate({
      description: "The state of a customer’s shipping address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  MailingAddress1: Schema.optionalKey(
    Schema.String.annotate({
      description: "The first line of a customer’s mailing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  MailingAddress2: Schema.optionalKey(
    Schema.String.annotate({
      description: "The second line of a customer’s mailing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  MailingAddress3: Schema.optionalKey(
    Schema.String.annotate({
      description: "The third line of a customer’s mailing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  MailingAddress4: Schema.optionalKey(
    Schema.String.annotate({
      description: "The fourth line of a customer’s mailing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  MailingCity: Schema.optionalKey(
    Schema.String.annotate({
      description: "The city of a customer’s mailing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  MailingCounty: Schema.optionalKey(
    Schema.String.annotate({
      description: "The county of a customer’s mailing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  MailingCountry: Schema.optionalKey(
    Schema.String.annotate({
      description: "The country of a customer’s mailing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  MailingPostalCode: Schema.optionalKey(
    Schema.String.annotate({
      description: "The postal code of a customer’s mailing address",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  MailingProvince: Schema.optionalKey(
    Schema.String.annotate({
      description: "The province of a customer’s mailing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  MailingState: Schema.optionalKey(
    Schema.String.annotate({
      description: "The state of a customer’s mailing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  BillingAddress1: Schema.optionalKey(
    Schema.String.annotate({
      description: "The first line of a customer’s billing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  BillingAddress2: Schema.optionalKey(
    Schema.String.annotate({
      description: "The second line of a customer’s billing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  BillingAddress3: Schema.optionalKey(
    Schema.String.annotate({
      description: "The third line of a customer’s billing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  BillingAddress4: Schema.optionalKey(
    Schema.String.annotate({
      description: "The fourth line of a customer’s billing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  BillingCity: Schema.optionalKey(
    Schema.String.annotate({
      description: "The city of a customer’s billing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  BillingCounty: Schema.optionalKey(
    Schema.String.annotate({
      description: "The county of a customer’s billing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  BillingCountry: Schema.optionalKey(
    Schema.String.annotate({
      description: "The country of a customer’s billing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  BillingPostalCode: Schema.optionalKey(
    Schema.String.annotate({
      description: "The postal code of a customer’s billing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  BillingProvince: Schema.optionalKey(
    Schema.String.annotate({
      description: "The province of a customer’s billing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  BillingState: Schema.optionalKey(
    Schema.String.annotate({
      description: "The state of a customer’s billing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  Custom: Schema.optionalKey(CustomAttributes),
}).annotate({
  description:
    "The customer profile attributes that are used with the message template.",
  identifier: "CustomerProfileAttributes",
});

const MessageTemplateAttributes = Schema.Struct({
  SystemAttributes: Schema.optionalKey(SystemAttributes),
  AgentAttributes: Schema.optionalKey(AgentAttributes),
  CustomerProfileAttributes: Schema.optionalKey(CustomerProfileAttributes),
  CustomAttributes: Schema.optionalKey(CustomAttributes),
}).annotate({
  description:
    "An object that specifies the default values to use for variables in the message template. This object contains different categories of key-value pairs. Each key defines a variable or placeholder in the message template. The corresponding value defines the default value for that variable.",
  identifier: "MessageTemplateAttributes",
});

const AttachmentName = Schema.String.annotate({
  description:
    "The name of the attachment file being uploaded. The name should include the file extension.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "AttachmentName",
  }),
);

const AttachmentUrl = Schema.String.annotate({
  description:
    "The S3 Presigned URL for the attachment file. When generating the PreSignedUrl, please ensure that the expires-in time is set to 30 minutes. The URL can be generated through the AWS Console or through the AWS CLI (https://docs.aws.amazon.com/AmazonS3/latest/userguide/ShareObjectPreSignedURL.html). ",
}).check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
    identifier: "AttachmentUrl",
  }),
);

const MessageTemplateAttachment = Schema.Struct({
  AttachmentId: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
  AttachmentName: AttachmentName,
  S3PresignedUrl: AttachmentUrl,
}).annotate({ description: "", identifier: "MessageTemplateAttachment" });

const ResourceInputItems = Schema.Array(MessageTemplateAttachment).annotate({
  description: "List of message template attachments",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_4,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems_1 = Schema.Array(Tag)
  .annotate({
    description:
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
  })
  .check(Schema.isUnique());

const CustomAttributes_1 = Schema.Record(
  Schema.String.check(resourcePattern_3),
  Schema.String.annotate({ description: "Value of a custom attribute." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(32767),
  ),
).annotate({
  description: "The custom attributes that are used with the message template.",
  identifier: "CustomAttributes_1",
});

const CustomerProfileAttributes_1 = Schema.Struct({
  ProfileId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of a customer profile.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  ProfileARN: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of a customer profile.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  FirstName: Schema.optionalKey(
    Schema.String.annotate({ description: "The customer's first name." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(32767),
    ),
  ),
  MiddleName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The customer's middle name.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  LastName: Schema.optionalKey(
    Schema.String.annotate({ description: "The customer's last name." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(32767),
    ),
  ),
  AccountNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A unique account number that you have given to the customer.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  EmailAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The customer's email address, which has not been specified as a personal or business address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  PhoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The customer's phone number, which has not been specified as a mobile, home, or business number.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  AdditionalInformation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Any additional information relevant to the customer's profile.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  PartyType: Schema.optionalKey(
    Schema.String.annotate({ description: "The customer's party type." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(32767),
    ),
  ),
  BusinessName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the customer's business.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  BirthDate: Schema.optionalKey(
    Schema.String.annotate({ description: "The customer's birth date." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(32767),
    ),
  ),
  Gender: Schema.optionalKey(
    Schema.String.annotate({ description: "The customer's gender." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(32767),
    ),
  ),
  MobilePhoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: "The customer's mobile phone number.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  HomePhoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: "The customer's home phone number.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  BusinessPhoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: "The customer's business phone number.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  BusinessEmailAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: "The customer's business email address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  Address1: Schema.optionalKey(
    Schema.String.annotate({
      description: "The first line of a customer address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  Address2: Schema.optionalKey(
    Schema.String.annotate({
      description: "The second line of a customer address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  Address3: Schema.optionalKey(
    Schema.String.annotate({
      description: "The third line of a customer address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  Address4: Schema.optionalKey(
    Schema.String.annotate({
      description: "The fourth line of a customer address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  City: Schema.optionalKey(
    Schema.String.annotate({
      description: "The city in which a customer lives.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  County: Schema.optionalKey(
    Schema.String.annotate({
      description: "The county in which a customer lives.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  Country: Schema.optionalKey(
    Schema.String.annotate({
      description: "The country in which a customer lives.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  PostalCode: Schema.optionalKey(
    Schema.String.annotate({
      description: "The postal code of a customer address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  Province: Schema.optionalKey(
    Schema.String.annotate({
      description: "The province in which a customer lives.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({
      description: "The state in which a customer lives.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  ShippingAddress1: Schema.optionalKey(
    Schema.String.annotate({
      description: "The first line of a customer’s shipping address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  ShippingAddress2: Schema.optionalKey(
    Schema.String.annotate({
      description: "The second line of a customer’s shipping address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  ShippingAddress3: Schema.optionalKey(
    Schema.String.annotate({
      description: "The third line of a customer’s shipping address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  ShippingAddress4: Schema.optionalKey(
    Schema.String.annotate({
      description: "The fourth line of a customer’s shipping address",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  ShippingCity: Schema.optionalKey(
    Schema.String.annotate({
      description: "The city of a customer’s shipping address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  ShippingCounty: Schema.optionalKey(
    Schema.String.annotate({
      description: "The county of a customer’s shipping address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  ShippingCountry: Schema.optionalKey(
    Schema.String.annotate({
      description: "The country of a customer’s shipping address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  ShippingPostalCode: Schema.optionalKey(
    Schema.String.annotate({
      description: "The postal code of a customer’s shipping address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  ShippingProvince: Schema.optionalKey(
    Schema.String.annotate({
      description: "The province of a customer’s shipping address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  ShippingState: Schema.optionalKey(
    Schema.String.annotate({
      description: "The state of a customer’s shipping address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  MailingAddress1: Schema.optionalKey(
    Schema.String.annotate({
      description: "The first line of a customer’s mailing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  MailingAddress2: Schema.optionalKey(
    Schema.String.annotate({
      description: "The second line of a customer’s mailing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  MailingAddress3: Schema.optionalKey(
    Schema.String.annotate({
      description: "The third line of a customer’s mailing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  MailingAddress4: Schema.optionalKey(
    Schema.String.annotate({
      description: "The fourth line of a customer’s mailing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  MailingCity: Schema.optionalKey(
    Schema.String.annotate({
      description: "The city of a customer’s mailing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  MailingCounty: Schema.optionalKey(
    Schema.String.annotate({
      description: "The county of a customer’s mailing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  MailingCountry: Schema.optionalKey(
    Schema.String.annotate({
      description: "The country of a customer’s mailing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  MailingPostalCode: Schema.optionalKey(
    Schema.String.annotate({
      description: "The postal code of a customer’s mailing address",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  MailingProvince: Schema.optionalKey(
    Schema.String.annotate({
      description: "The province of a customer’s mailing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  MailingState: Schema.optionalKey(
    Schema.String.annotate({
      description: "The state of a customer’s mailing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  BillingAddress1: Schema.optionalKey(
    Schema.String.annotate({
      description: "The first line of a customer’s billing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  BillingAddress2: Schema.optionalKey(
    Schema.String.annotate({
      description: "The second line of a customer’s billing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  BillingAddress3: Schema.optionalKey(
    Schema.String.annotate({
      description: "The third line of a customer’s billing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  BillingAddress4: Schema.optionalKey(
    Schema.String.annotate({
      description: "The fourth line of a customer’s billing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  BillingCity: Schema.optionalKey(
    Schema.String.annotate({
      description: "The city of a customer’s billing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  BillingCounty: Schema.optionalKey(
    Schema.String.annotate({
      description: "The county of a customer’s billing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  BillingCountry: Schema.optionalKey(
    Schema.String.annotate({
      description: "The country of a customer’s billing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  BillingPostalCode: Schema.optionalKey(
    Schema.String.annotate({
      description: "The postal code of a customer’s billing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  BillingProvince: Schema.optionalKey(
    Schema.String.annotate({
      description: "The province of a customer’s billing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  BillingState: Schema.optionalKey(
    Schema.String.annotate({
      description: "The state of a customer’s billing address.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32767)),
  ),
  Custom: Schema.optionalKey(CustomAttributes_1),
}).annotate({
  description:
    "The customer profile attributes that are used with the message template.",
  identifier: "CustomerProfileAttributes_1",
});

const MessageTemplateAttributes_1 = Schema.Struct({
  SystemAttributes: Schema.optionalKey(SystemAttributes),
  AgentAttributes: Schema.optionalKey(AgentAttributes),
  CustomerProfileAttributes: Schema.optionalKey(CustomerProfileAttributes_1),
  CustomAttributes: Schema.optionalKey(CustomAttributes_1),
}).annotate({
  description:
    "An object that specifies the default values to use for variables in the message template. This object contains different categories of key-value pairs. Each key defines a variable or placeholder in the message template. The corresponding value defines the default value for that variable.",
  identifier: "MessageTemplateAttributes_1",
});

export type AWSMessageTemplateProps = typeof AWSMessageTemplatePropsSchema.Type;

export const AWSMessageTemplateResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "wisdom",
    resource: "messagetemplate",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["KnowledgeBaseArn"], ["ChannelSubtype"]],
    },
    primaryIdentifier: ["/properties/MessageTemplateArn"],
  });

export const AWSMessageTemplatePropsSchema = annotateResourceSchema(
  Schema.Struct({
    KnowledgeBaseArn: Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the knowledge base to which the message template belongs.",
    }).check(resourcePattern_5),
    Name: Schema.String.annotate({
      description: "The name of the message template.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_6,
    ),
    ChannelSubtype: ChannelSubtype,
    Content: Content,
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the message template.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(255),
        resourcePattern_6,
      ),
    ),
    Language: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The language code value for the language in which the message template is written. The supported language codes include de_DE, en_US, es_ES, fr_FR, id_ID, it_IT, ja_JP, ko_KR, pt_BR, zh_CN, zh_TW",
      }).check(Schema.isMinCodePoints(2), Schema.isMaxCodePoints(5)),
    ),
    GroupingConfiguration: Schema.optionalKey(GroupingConfiguration),
    DefaultAttributes: Schema.optionalKey(MessageTemplateAttributes),
    MessageTemplateAttachments: Schema.optionalKey(ResourceInputItems),
    Tags: Schema.optionalKey(ResourceInputItems_1),
  }),
  AWSMessageTemplateResourceSchema,
);

export type AWSMessageTemplateOutputs =
  typeof AWSMessageTemplateOutputsSchema.Type;

export const AWSMessageTemplateOutputsSchema = Schema.Struct({
  MessageTemplateId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the message template.",
    }).check(resourcePattern_7),
  ),
  MessageTemplateArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the message template.",
    }).check(resourcePattern_5),
  ),
  MessageTemplateContentSha256: Schema.optionalKey(
    Schema.String.annotate({
      description: "The content SHA256 of the message template.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
});

export type AWSMessageTemplateRequest =
  typeof AWSMessageTemplateRequestSchema.Type;

export const AWSMessageTemplateRequestSchema = Schema.Struct({
  KnowledgeBaseArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the knowledge base to which the message template belongs.",
  }).check(resourcePattern_5),
  Name: Schema.String.annotate({
    description: "The name of the message template.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_6,
  ),
  ChannelSubtype: ChannelSubtype,
  Content: Content,
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the message template.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_6,
    ),
  ),
  Language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The language code value for the language in which the message template is written. The supported language codes include de_DE, en_US, es_ES, fr_FR, id_ID, it_IT, ja_JP, ko_KR, pt_BR, zh_CN, zh_TW",
    }).check(Schema.isMinCodePoints(2), Schema.isMaxCodePoints(5)),
  ),
  GroupingConfiguration: Schema.optionalKey(GroupingConfiguration),
  DefaultAttributes: Schema.optionalKey(MessageTemplateAttributes_1),
  MessageTemplateAttachments: Schema.optionalKey(ResourceInputItems),
  Tags: Schema.optionalKey(ResourceInputItems_1),
});

/**
 * The AWSMessageTemplateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMessageTemplateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("wisdom"),
  resource: Schema.tag("messagetemplate"),
});

/**
 * The AWSMessageTemplateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMessageTemplateResource<
  Props = AWSMessageTemplateProps,
> extends ResourceDeclaration<
  typeof AWSMessageTemplateResourceTypeSchema.Type,
  Props
> {
  /**
   * The MessageTemplateId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MessageTemplateId() {
    return this.readOutput(
      "MessageTemplateId",
      Schema.requiredKey(
        AWSMessageTemplateOutputsSchema.fields.MessageTemplateId,
      ),
    );
  }
  /**
   * The MessageTemplateArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MessageTemplateArn() {
    return this.readOutput(
      "MessageTemplateArn",
      Schema.requiredKey(
        AWSMessageTemplateOutputsSchema.fields.MessageTemplateArn,
      ),
    );
  }
  /**
   * The MessageTemplateContentSha256 getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MessageTemplateContentSha256() {
    return this.readOutput(
      "MessageTemplateContentSha256",
      Schema.requiredKey(
        AWSMessageTemplateOutputsSchema.fields.MessageTemplateContentSha256,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMessageTemplateOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSMessageTemplateOutputsSchema.fields, name);
  }
}

/**
 * The createAWSMessageTemplateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMessageTemplateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMessageTemplateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMessageTemplateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMessageTemplateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMessageTemplateResource(fields);
}

/**
 * The AWSMessageTemplate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMessageTemplate = Effect.fn("AWSMessageTemplate")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSMessageTemplateProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSMessageTemplatePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSMessageTemplateResourceTypeSchema,
      {
        propsSchema: AWSMessageTemplatePropsSchema,
        requestSchema: AWSMessageTemplateRequestSchema,
        outputsSchema: AWSMessageTemplateOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSMessageTemplateResource =
      createAWSMessageTemplateDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
