// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^$|arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/integration-association\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9._-]{1,100}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(\\/|https:)", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^$|arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/contact-flow\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^.{1,128}$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^$|arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/agent\\/[-a-zA-Z0-9]*$|^\\$\\..+$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^$|arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/evaluation-form\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9._-]{1,200}$", "u"),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/rule\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const RuleTriggerEventSource = Schema.Struct({
  EventSourceName: Schema.Literals([
    "OnEmailAnalysisAvailable",
    "OnContactEvaluationSubmit",
    "OnPostCallAnalysisAvailable",
    "OnRealTimeCallAnalysisAvailable",
    "OnRealTimeChatAnalysisAvailable",
    "OnPostChatAnalysisAvailable",
    "OnZendeskTicketCreate",
    "OnZendeskTicketStatusUpdate",
    "OnSalesforceCaseCreate",
    "OnMetricDataUpdate",
    "OnCaseCreate",
    "OnCaseUpdate",
    "OnSlaBreach",
    "OnSchedulePublish",
    "OnScheduleUpdate",
    "OnScheduleTimeOffRequestActivity",
  ]).annotate({ description: "The name of the event source." }),
  IntegrationAssociationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the integration association. ``IntegrationAssociationArn`` is required if ``TriggerEventSource`` is one of the following values: ``OnZendeskTicketCreate`` | ``OnZendeskTicketStatusUpdate`` | ``OnSalesforceCaseCreate``",
    }).check(resourcePattern_1),
  ),
}).annotate({
  description: "The name of the event source.",
  identifier: "RuleTriggerEventSource",
});

const AssignContactCategoryAction = Schema.Record(
  Schema.String,
  ResourceInputJsonSchema,
).annotate({
  description: "The definition for assigning contact category action.",
  identifier: "AssignContactCategoryAction",
});

const AssignContactCategoryActions = Schema.Array(AssignContactCategoryAction)
  .annotate({
    description:
      "This action will assign contact category when a rule is triggered.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "AssignContactCategoryActions",
    }),
  );

const EventBridgeAction = Schema.Struct({
  Name: Schema.String.annotate({ description: "The name." }).check(
    resourcePattern_2,
  ),
}).annotate({
  description: "The EV action definition.",
  identifier: "EventBridgeAction",
});

const EventBridgeActions = Schema.Array(EventBridgeAction)
  .annotate({
    description:
      "This action will send event bridge notification when a rule is triggered.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "EventBridgeActions",
    }),
  );

const Reference = Schema.Struct({
  Value: Schema.String.annotate({
    description:
      "A valid value for the reference. For example, for a URL reference, a formatted URL that is displayed to an agent in the Contact Control Panel (CCP).",
  }).check(resourcePattern_3),
  Type: Schema.Literals([
    "URL",
    "ATTACHMENT",
    "NUMBER",
    "STRING",
    "DATE",
    "EMAIL",
  ]).annotate({
    description:
      "The type of the reference. ``DATE`` must be of type Epoch timestamp.\n *Allowed values*: ``URL`` | ``ATTACHMENT`` | ``NUMBER`` | ``STRING`` | ``DATE`` | ``EMAIL``",
  }),
}).annotate({
  description:
    "Information about the reference when the ``referenceType`` is ``URL``. Otherwise, null. (Supports variable injection in the ``Value`` field.)",
  identifier: "Reference",
});

const TaskAction = Schema.Struct({
  Name: Schema.String.annotate({
    description:
      "The name. Supports variable injection. For more information, see [JSONPath reference](https://docs.aws.amazon.com/connect/latest/adminguide/contact-lens-variable-injection.html) in the *Administrators Guide*.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The description. Supports variable injection. For more information, see [JSONPath reference](https://docs.aws.amazon.com/connect/latest/adminguide/contact-lens-variable-injection.html) in the *Administrators Guide*.",
    }).check(Schema.isMaxCodePoints(4096)),
  ),
  ContactFlowArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the flow.",
  }).check(resourcePattern_4),
  References: Schema.optionalKey(
    Schema.Union([
      Schema.Null,
      Schema.String,
      Schema.Finite,
      Schema.Boolean,
      Schema.Record(Schema.String.check(resourcePattern_5), Reference),
      Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
    ]).annotate({
      description:
        "Information about the reference when the ``referenceType`` is ``URL``. Otherwise, null. ``URL`` is the only accepted type. (Supports variable injection in the ``Value`` field.)",
    }),
  ),
}).annotate({
  description:
    "Information about the task action. This field is required if ``TriggerEventSource`` is one of the following values: ``OnZendeskTicketCreate`` | ``OnZendeskTicketStatusUpdate`` | ``OnSalesforceCaseCreate``",
  identifier: "TaskAction",
});

const TaskActions = Schema.Array(TaskAction)
  .annotate({
    description: "This action will generate a task when a rule is triggered.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "TaskActions",
    }),
  );

const ResourceInputItems = Schema.Array(
  Schema.Json.annotate({ expected: "JSON value" }),
);

const ResourceInputAlternatives = Schema.Union([
  Schema.Null,
  Schema.String,
  Schema.Finite,
  Schema.Boolean,
  Schema.Record(
    Schema.String.check(resourcePattern_6),
    Schema.Union([
      Schema.String,
      ResourceOutputSchema(Schema.String).annotate({
        expected: "ResourceOutput",
      }),
    ]),
  ),
  ResourceInputItems,
]).annotate({
  description:
    'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }. CON users with the specified tags will be notified.',
});

const UserArn = Schema.String.annotate({
  description:
    "The Amazon Resource Name (ARN) of the user or a dynamic recipient string starting with '$.'.",
}).check(
  resourcePattern_7.annotate({
    expected:
      "a string matching the RegExp ^$|arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/agent\\/[-a-zA-Z0-9]*$|^\\$\\..+$",
    identifier: "UserArn",
  }),
);

const ResourceInputItems_1 = Schema.Array(UserArn)
  .annotate({
    description: "The Amazon Resource Name (ARN) of the user account.",
  })
  .check(Schema.isMinLength(1), Schema.isMaxLength(5), Schema.isUnique());

const NotificationRecipientType = Schema.Struct({
  UserTags: Schema.optionalKey(ResourceInputAlternatives),
  UserArns: Schema.optionalKey(ResourceInputItems_1),
}).annotate({
  description: "The type of notification recipient.",
  identifier: "NotificationRecipientType",
});

const NotificationRecipientType_1 = Schema.Struct({
  UserTags: Schema.optionalKey(ResourceInputAlternatives),
  UserArns: Schema.optionalKey(ResourceInputItems_1),
}).annotate({
  description: "The type of notification recipient.",
  identifier: "NotificationRecipientType_1",
});

const SendNotificationAction = Schema.Struct({
  DeliveryMethod: Schema.Literal("EMAIL").annotate({
    description: "Notification delivery method.\n *Allowed value*: ``EMAIL``",
  }),
  Subject: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The subject of the email if the delivery method is ``EMAIL``. Supports variable injection. For more information, see [JSONPath reference](https://docs.aws.amazon.com/connect/latest/adminguide/contact-lens-variable-injection.html) in the *Administrators Guide*.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
  ),
  Content: Schema.String.annotate({
    description:
      "Notification content. Supports variable injection. For more information, see [JSONPath reference](https://docs.aws.amazon.com/connect/latest/adminguide/contact-lens-variable-injection.html) in the *Administrators Guide*.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ContentType: Schema.Literal("PLAIN_TEXT").annotate({
    description: "Content type format.\n *Allowed value*: ``PLAIN_TEXT``",
  }),
  Recipient: NotificationRecipientType,
  Exclusion: Schema.optionalKey(NotificationRecipientType_1),
}).annotate({
  description: "Information about the send notification action.",
  identifier: "SendNotificationAction",
});

const SendNotificationActions = Schema.Array(SendNotificationAction)
  .annotate({
    description: "The action will send notification when a rule is triggered.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "SendNotificationActions",
    }),
  );

const FieldValue = Schema.Struct({
  StringValue: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  BooleanValue: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
  DoubleValue: Schema.optionalKey(
    Schema.Number.annotate({ description: "" }).check(Schema.isFinite()),
  ),
  EmptyValue: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description: "",
    }),
  ),
}).annotate({
  description: "Object for case field values.",
  identifier: "FieldValue",
});

const Field = Schema.Struct({
  Id: Schema.String.annotate({ description: "" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(500),
  ),
  Value: FieldValue,
}).annotate({ description: "", identifier: "Field" });

const Fields = Schema.Array(Field)
  .annotate({ description: "An array of case fields" })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(100),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "Fields",
    }),
  );

const CreateCaseAction = Schema.Struct({
  Fields: Fields,
  TemplateId: Schema.String.annotate({ description: "" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(500),
  ),
}).annotate({ description: "", identifier: "CreateCaseAction" });

const CreateCaseActions = Schema.Array(CreateCaseAction)
  .annotate({
    description: "This action will create a case when a rule is triggered.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "CreateCaseActions",
    }),
  );

const UpdateCaseAction = Schema.Struct({ Fields: Fields }).annotate({
  description: "",
  identifier: "UpdateCaseAction",
});

const UpdateCaseActions = Schema.Array(UpdateCaseAction)
  .annotate({
    description: "This action will update a case when a rule is triggered.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "UpdateCaseActions",
    }),
  );

const EndAssociatedTasksAction = Schema.Record(
  Schema.String,
  ResourceInputJsonSchema,
).annotate({
  description: "The definition for ending associated task action.",
  identifier: "EndAssociatedTasksAction",
});

const EndAssociatedTasksActions = Schema.Array(EndAssociatedTasksAction)
  .annotate({
    description:
      "This action will end associated tasks when a rule is triggered.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "EndAssociatedTasksActions",
    }),
  );

const SubmitAutoEvaluationAction = Schema.Struct({
  EvaluationFormArn: Schema.String.annotate({ description: "" }).check(
    resourcePattern_8,
  ),
}).annotate({ description: "", identifier: "SubmitAutoEvaluationAction" });

const SubmitAutoEvaluationActions = Schema.Array(SubmitAutoEvaluationAction)
  .annotate({
    description:
      "This action will submit an auto contact evaluation when a rule is triggered.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "SubmitAutoEvaluationActions",
    }),
  );

const SlaTargetFieldValue = Schema.Struct({
  StringValue: Schema.optionalKey(Schema.String),
}).annotate({ description: "", identifier: "SlaTargetFieldValue" });

const AssignSlaAction = Schema.Struct({
  SlaAssignmentType: Schema.Literal("CASES").annotate({
    description: "The type of SLA assignment.",
  }),
  CaseSlaConfiguration: Schema.Struct({
    Type: Schema.Literal("CaseField").annotate({
      description: "The type of SLA.",
    }),
    Name: Schema.String.annotate({ description: "The name of the SLA." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(500),
    ),
    FieldId: Schema.optionalKey(
      Schema.String.annotate({
        description: "The field Id for the SLA.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
    ),
    TargetFieldValues: Schema.optionalKey(
      Schema.Array(SlaTargetFieldValue)
        .annotate({ description: "The target field values for the SLA." })
        .check(Schema.isMaxLength(1)),
    ),
    TargetSlaMinutes: Schema.Number.annotate({
      description: "The target SLA time in minutes.",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1051200),
    ),
  }).annotate({ description: "The SLA configuration for cases." }),
}).annotate({ description: "", identifier: "AssignSlaAction" });

const AssignSlaActions = Schema.Array(AssignSlaAction)
  .annotate({
    description: "This action will assign an SLA when a rule is triggered.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "AssignSlaActions",
    }),
  );

const Actions = Schema.Struct({
  AssignContactCategoryActions: Schema.optionalKey(
    AssignContactCategoryActions,
  ),
  EventBridgeActions: Schema.optionalKey(EventBridgeActions),
  TaskActions: Schema.optionalKey(TaskActions),
  SendNotificationActions: Schema.optionalKey(SendNotificationActions),
  CreateCaseActions: Schema.optionalKey(CreateCaseActions),
  UpdateCaseActions: Schema.optionalKey(UpdateCaseActions),
  EndAssociatedTasksActions: Schema.optionalKey(EndAssociatedTasksActions),
  SubmitAutoEvaluationActions: Schema.optionalKey(SubmitAutoEvaluationActions),
  AssignSlaActions: Schema.optionalKey(AssignSlaActions),
}).annotate({
  description: "A list of actions to be run when the rule is triggered.",
  identifier: "Actions",
});

const ResourceInputAlternatives_1 = Schema.Literals([
  "DRAFT",
  "PUBLISHED",
]).annotate({
  description:
    "The publish status of the rule.\n *Allowed values*: ``DRAFT`` | ``PUBLISHED``",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_9,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems_2 = Schema.Array(Tag)
  .annotate({
    description:
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
  })
  .check(Schema.isMaxLength(50), Schema.isUnique());

const AssignContactCategoryAction_1 = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({
  description: "The definition for assigning contact category action.",
  identifier: "AssignContactCategoryAction_1",
});

const AssignContactCategoryActions_1 = Schema.Array(
  AssignContactCategoryAction_1,
)
  .annotate({
    description:
      "This action will assign contact category when a rule is triggered.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "AssignContactCategoryActions_1",
    }),
  );

const NotificationRecipientType_2 = Schema.Struct({
  UserTags: Schema.optionalKey(
    Schema.Union([
      Schema.Null,
      Schema.String,
      Schema.Finite,
      Schema.Boolean,
      Schema.Record(Schema.String.check(resourcePattern_6), Schema.String),
      ResourceInputItems,
    ]).annotate({
      description:
        'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }. CON users with the specified tags will be notified.',
    }),
  ),
  UserArns: Schema.optionalKey(ResourceInputItems_1),
}).annotate({
  description: "The type of notification recipient.",
  identifier: "NotificationRecipientType_2",
});

const SendNotificationAction_1 = Schema.Struct({
  DeliveryMethod: Schema.Literal("EMAIL").annotate({
    description: "Notification delivery method.\n *Allowed value*: ``EMAIL``",
  }),
  Subject: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The subject of the email if the delivery method is ``EMAIL``. Supports variable injection. For more information, see [JSONPath reference](https://docs.aws.amazon.com/connect/latest/adminguide/contact-lens-variable-injection.html) in the *Administrators Guide*.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
  ),
  Content: Schema.String.annotate({
    description:
      "Notification content. Supports variable injection. For more information, see [JSONPath reference](https://docs.aws.amazon.com/connect/latest/adminguide/contact-lens-variable-injection.html) in the *Administrators Guide*.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ContentType: Schema.Literal("PLAIN_TEXT").annotate({
    description: "Content type format.\n *Allowed value*: ``PLAIN_TEXT``",
  }),
  Recipient: NotificationRecipientType_2,
  Exclusion: Schema.optionalKey(NotificationRecipientType_2),
}).annotate({
  description: "Information about the send notification action.",
  identifier: "SendNotificationAction_1",
});

const SendNotificationActions_1 = Schema.Array(SendNotificationAction_1)
  .annotate({
    description: "The action will send notification when a rule is triggered.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "SendNotificationActions_1",
    }),
  );

const FieldValue_1 = Schema.Struct({
  StringValue: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  BooleanValue: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
  DoubleValue: Schema.optionalKey(
    Schema.Number.annotate({ description: "" }).check(Schema.isFinite()),
  ),
  EmptyValue: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({ description: "" }),
  ),
}).annotate({
  description: "Object for case field values.",
  identifier: "FieldValue_1",
});

const Field_1 = Schema.Struct({
  Id: Schema.String.annotate({ description: "" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(500),
  ),
  Value: FieldValue_1,
}).annotate({ description: "", identifier: "Field_1" });

const Fields_1 = Schema.Array(Field_1)
  .annotate({ description: "An array of case fields" })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(100),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "Fields_1",
    }),
  );

const CreateCaseAction_1 = Schema.Struct({
  Fields: Fields_1,
  TemplateId: Schema.String.annotate({ description: "" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(500),
  ),
}).annotate({ description: "", identifier: "CreateCaseAction_1" });

const CreateCaseActions_1 = Schema.Array(CreateCaseAction_1)
  .annotate({
    description: "This action will create a case when a rule is triggered.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "CreateCaseActions_1",
    }),
  );

const UpdateCaseAction_1 = Schema.Struct({ Fields: Fields_1 }).annotate({
  description: "",
  identifier: "UpdateCaseAction_1",
});

const UpdateCaseActions_1 = Schema.Array(UpdateCaseAction_1)
  .annotate({
    description: "This action will update a case when a rule is triggered.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "UpdateCaseActions_1",
    }),
  );

const EndAssociatedTasksAction_1 = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({
  description: "The definition for ending associated task action.",
  identifier: "EndAssociatedTasksAction_1",
});

const EndAssociatedTasksActions_1 = Schema.Array(EndAssociatedTasksAction_1)
  .annotate({
    description:
      "This action will end associated tasks when a rule is triggered.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "EndAssociatedTasksActions_1",
    }),
  );

const Actions_1 = Schema.Struct({
  AssignContactCategoryActions: Schema.optionalKey(
    AssignContactCategoryActions_1,
  ),
  EventBridgeActions: Schema.optionalKey(EventBridgeActions),
  TaskActions: Schema.optionalKey(TaskActions),
  SendNotificationActions: Schema.optionalKey(SendNotificationActions_1),
  CreateCaseActions: Schema.optionalKey(CreateCaseActions_1),
  UpdateCaseActions: Schema.optionalKey(UpdateCaseActions_1),
  EndAssociatedTasksActions: Schema.optionalKey(EndAssociatedTasksActions_1),
  SubmitAutoEvaluationActions: Schema.optionalKey(SubmitAutoEvaluationActions),
  AssignSlaActions: Schema.optionalKey(AssignSlaActions),
}).annotate({
  description: "A list of actions to be run when the rule is triggered.",
  identifier: "Actions_1",
});

export type AWSRuleProps = typeof AWSRulePropsSchema.Type;

export const AWSRuleResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "connect",
  resource: "rule",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "destroyBeforeCreate",
    properties: [["TriggerEventSource"], ["InstanceArn"]],
  },
  primaryIdentifier: ["/properties/RuleArn"],
});

export const AWSRulePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({
      description: "The name of the rule.",
    }).check(resourcePattern_10),
    InstanceArn: Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the instance.",
    }).check(resourcePattern_11),
    TriggerEventSource: RuleTriggerEventSource,
    Function: Schema.String.annotate({
      description: "The conditions of the rule.",
    }),
    Actions: Actions,
    PublishStatus: ResourceInputAlternatives_1,
    Tags: Schema.optionalKey(ResourceInputItems_2),
  }),
  AWSRuleResourceSchema,
);

export type AWSRuleOutputs = typeof AWSRuleOutputsSchema.Type;

export const AWSRuleOutputsSchema = Schema.Struct({
  RuleArn: Schema.optionalKey(
    Schema.String.annotate({ description: "" }).check(resourcePattern_12),
  ),
});

export type AWSRuleRequest = typeof AWSRuleRequestSchema.Type;

export const AWSRuleRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({ description: "The name of the rule." }).check(
    resourcePattern_10,
  ),
  InstanceArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the instance.",
  }).check(resourcePattern_11),
  TriggerEventSource: RuleTriggerEventSource,
  Function: Schema.String.annotate({
    description: "The conditions of the rule.",
  }),
  Actions: Actions_1,
  PublishStatus: ResourceInputAlternatives_1,
  Tags: Schema.optionalKey(ResourceInputItems_2),
});

/**
 * The AWSRuleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRuleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("rule"),
});

/**
 * The AWSRuleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRuleResource<Props = AWSRuleProps> extends ResourceDeclaration<
  typeof AWSRuleResourceTypeSchema.Type,
  Props
> {
  /**
   * The RuleArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RuleArn() {
    return this.readOutput(
      "RuleArn",
      Schema.requiredKey(AWSRuleOutputsSchema.fields.RuleArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRuleOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSRuleOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRuleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRuleDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSRuleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRuleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRuleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRuleResource(fields);
}

/**
 * The AWSRule function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRule = Effect.fn("AWSRule")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRuleProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSRulePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSRuleResourceTypeSchema, {
    propsSchema: AWSRulePropsSchema,
    requestSchema: AWSRuleRequestSchema,
    outputsSchema: AWSRuleOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSRuleResource = createAWSRuleDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
