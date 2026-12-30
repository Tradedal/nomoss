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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9._-]{1,40}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/evaluation-form\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const RefId = Schema.String.annotate({
  description: "The identifier to reference the item.",
}).check(
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9._-]{1,40}$",
    identifier: "RefId",
  }),
);

const Score = Schema.Number.annotate({
  description: "The score of an answer option.",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(10).annotate({
    expected: "a value less than or equal to 10",
    identifier: "Score",
  }),
);

const AutomaticFailConfiguration = Schema.Struct({
  TargetSection: Schema.optionalKey(
    Schema.String.annotate({
      description: "The referenceId of the target section for auto failure.",
    }).check(resourcePattern_1),
  ),
}).annotate({
  description:
    "Information about automatic fail configuration for an evaluation form.",
  identifier: "AutomaticFailConfiguration",
});

const PointValue = Schema.Number.annotate({
  description: "The point value for scoring.",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(100).annotate({
    expected: "a value less than or equal to 100",
    identifier: "PointValue",
  }),
);

const QuestionOptionPointsConfiguration = Schema.Struct({
  PointValue: PointValue,
  IsBonus: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "The flag to mark the option as a bonus option.",
    }),
  ),
}).annotate({
  description:
    "Information about the points configuration for an answer option.",
  identifier: "QuestionOptionPointsConfiguration",
});

const EvaluationFormNumericQuestionOption = Schema.Struct({
  MinValue: Schema.Number.annotate({
    description: "The minimum answer value of the range option.",
  }).check(Schema.isInt()),
  MaxValue: Schema.Number.annotate({
    description: "The maximum answer value of the range option.",
  }).check(Schema.isInt()),
  Score: Schema.optionalKey(Score),
  AutomaticFail: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The flag to mark the option as automatic fail. If an automatic fail answer is provided, the overall evaluation gets a score of 0.",
    }),
  ),
  AutomaticFailConfiguration: Schema.optionalKey(AutomaticFailConfiguration),
  PointsConfiguration: Schema.optionalKey(QuestionOptionPointsConfiguration),
}).annotate({
  description:
    "Information about the option range used for scoring in numeric questions.",
  identifier: "EvaluationFormNumericQuestionOption",
});

const NumericQuestionPropertyValueAutomation = Schema.Struct({
  Label: Schema.Literals([
    "OVERALL_CUSTOMER_SENTIMENT_SCORE",
    "OVERALL_AGENT_SENTIMENT_SCORE",
    "NON_TALK_TIME",
    "NON_TALK_TIME_PERCENTAGE",
    "NUMBER_OF_INTERRUPTIONS",
    "CONTACT_DURATION",
    "AGENT_INTERACTION_DURATION",
    "CUSTOMER_HOLD_TIME",
    "LONGEST_HOLD_DURATION",
    "NUMBER_OF_HOLDS",
    "AGENT_INTERACTION_AND_HOLD_DURATION",
    "CUSTOMER_SENTIMENT_SCORE_WITHOUT_AGENT",
    "CUSTOMER_SENTIMENT_SCORE_WITH_AGENT",
  ]).annotate({ description: "The property label of the automation." }),
}).annotate({
  description:
    "Information about the property value used in automation of a numeric questions.",
  identifier: "NumericQuestionPropertyValueAutomation",
});

const EvaluationFormQuestionAutomationAnswerSource = Schema.Struct({
  SourceType: Schema.Literals(["CONTACT_LENS_DATA", "GEN_AI"]).annotate({
    description: "The automation answer source type.",
  }),
}).annotate({
  description: "A question automation answer.",
  identifier: "EvaluationFormQuestionAutomationAnswerSource",
});

const EvaluationFormNumericQuestionAutomation = Schema.Struct({
  PropertyValue: Schema.optionalKey(NumericQuestionPropertyValueAutomation),
  AnswerSource: Schema.optionalKey(
    EvaluationFormQuestionAutomationAnswerSource,
  ),
}).annotate({
  description:
    "Information about the automation configuration in numeric questions.",
  identifier: "EvaluationFormNumericQuestionAutomation",
});

const EvaluationFormNumericQuestionProperties = Schema.Struct({
  MinValue: Schema.Number.annotate({
    description: "The minimum answer value.",
  }).check(Schema.isInt()),
  MaxValue: Schema.Number.annotate({
    description: "The maximum answer value.",
  }).check(Schema.isInt()),
  Options: Schema.optionalKey(
    Schema.Array(EvaluationFormNumericQuestionOption)
      .annotate({ description: "The scoring options of the numeric question." })
      .check(Schema.isMinLength(1), Schema.isMaxLength(10)),
  ),
  Automation: Schema.optionalKey(EvaluationFormNumericQuestionAutomation),
}).annotate({
  description:
    "Information about properties for a numeric question in an evaluation form.",
  identifier: "EvaluationFormNumericQuestionProperties",
});

const EvaluationFormSingleSelectQuestionOption = Schema.Struct({
  RefId: RefId,
  Text: Schema.String.annotate({
    description:
      "The title of the answer option.\n *Length Constraints*: Minimum length of 1. Maximum length of 128.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Score: Schema.optionalKey(Score),
  AutomaticFail: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The flag to mark the option as automatic fail. If an automatic fail answer is provided, the overall evaluation gets a score of 0.",
    }),
  ),
  AutomaticFailConfiguration: Schema.optionalKey(AutomaticFailConfiguration),
  PointsConfiguration: Schema.optionalKey(QuestionOptionPointsConfiguration),
}).annotate({
  description:
    "Information about the automation configuration in single select questions.",
  identifier: "EvaluationFormSingleSelectQuestionOption",
});

const SingleSelectQuestionRuleCategoryAutomation = Schema.Struct({
  Category: Schema.String.annotate({
    description:
      "The category name, as defined in Rules.\n *Minimum*: 1\n *Maximum*: 50",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(50)),
  Condition: Schema.Literals(["PRESENT", "NOT_PRESENT"]).annotate({
    description:
      "The condition to apply for the automation option. If the condition is PRESENT, then the option is applied when the contact data includes the category. Similarly, if the condition is NOT_PRESENT, then the option is applied when the contact data does not include the category.\n *Allowed values*: ``PRESENT`` | ``NOT_PRESENT``\n *Maximum*: 50",
  }),
  OptionRefId: RefId,
}).annotate({
  description:
    "Information about the automation option based on a rule category for a single select question.\n *Length Constraints*: Minimum length of 1. Maximum length of 50.",
  identifier: "SingleSelectQuestionRuleCategoryAutomation",
});

const EvaluationFormSingleSelectQuestionAutomationOption = Schema.Struct({
  RuleCategory: SingleSelectQuestionRuleCategoryAutomation,
}).annotate({
  description: "The automation options of the single select question.",
  identifier: "EvaluationFormSingleSelectQuestionAutomationOption",
});

const EvaluationFormSingleSelectQuestionAutomation = Schema.Struct({
  Options: Schema.optionalKey(
    Schema.Array(EvaluationFormSingleSelectQuestionAutomationOption)
      .annotate({
        description:
          "The automation options of the single select question.\n *Minimum*: 1\n *Maximum*: 20",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(20)),
  ),
  DefaultOptionRefId: Schema.optionalKey(RefId),
  AnswerSource: Schema.optionalKey(
    EvaluationFormQuestionAutomationAnswerSource,
  ),
}).annotate({
  description:
    "Information about the automation configuration in single select questions. Automation options are evaluated in order, and the first matched option is applied. If no automation option matches, and there is a default option, then the default option is applied.",
  identifier: "EvaluationFormSingleSelectQuestionAutomation",
});

const EvaluationFormSingleSelectQuestionProperties = Schema.Struct({
  Options: Schema.Array(EvaluationFormSingleSelectQuestionOption)
    .annotate({
      description:
        "The answer options of the single select question.\n *Minimum*: 2\n *Maximum*: 256",
    })
    .check(Schema.isMinLength(2), Schema.isMaxLength(256)),
  DisplayAs: Schema.optionalKey(
    Schema.Literals(["DROPDOWN", "RADIO"]).annotate({
      description:
        "The display mode of the single select question.\n *Allowed values*: ``DROPDOWN`` | ``RADIO``",
    }),
  ),
  Automation: Schema.optionalKey(EvaluationFormSingleSelectQuestionAutomation),
}).annotate({
  description: "Information about the options in single select questions.",
  identifier: "EvaluationFormSingleSelectQuestionProperties",
});

const EvaluationFormTextQuestionAutomation = Schema.Struct({
  AnswerSource: Schema.optionalKey(
    EvaluationFormQuestionAutomationAnswerSource,
  ),
}).annotate({
  description:
    "Information about the automation configuration in text questions.",
  identifier: "EvaluationFormTextQuestionAutomation",
});

const EvaluationFormTextQuestionProperties = Schema.Struct({
  Automation: Schema.optionalKey(EvaluationFormTextQuestionAutomation),
}).annotate({
  description:
    "Information about properties for a text question in an evaluation form.",
  identifier: "EvaluationFormTextQuestionProperties",
});

const EvaluationFormMultiSelectQuestionOption = Schema.Struct({
  RefId: RefId,
  Text: Schema.String.annotate({
    description: "Display text for this option.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Score: Schema.optionalKey(Score),
  AutomaticFail: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The flag to mark the option as automatic fail. If an automatic fail answer is provided, the overall evaluation gets a score of 0.",
    }),
  ),
  AutomaticFailConfiguration: Schema.optionalKey(AutomaticFailConfiguration),
  PointsConfiguration: Schema.optionalKey(QuestionOptionPointsConfiguration),
}).annotate({
  description: "An option for a multi-select question in an evaluation form.",
  identifier: "EvaluationFormMultiSelectQuestionOption",
});

const ReferenceIdList = Schema.Array(RefId).annotate({
  description: "The list of reference id.",
  identifier: "ReferenceIdList",
});

const MultiSelectQuestionRuleCategoryAutomation = Schema.Struct({
  Category: Schema.String.annotate({
    description: "The category name for this automation rule.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(50)),
  Condition: Schema.Literals(["PRESENT", "NOT_PRESENT"]).annotate({
    description: "The condition for this automation rule.",
  }),
  OptionRefIds: ReferenceIdList,
}).annotate({
  description:
    "Automation rule for multi-select questions based on rule categories.",
  identifier: "MultiSelectQuestionRuleCategoryAutomation",
});

const EvaluationFormMultiSelectQuestionAutomationOption = Schema.Struct({
  RuleCategory: MultiSelectQuestionRuleCategoryAutomation,
}).annotate({
  description: "An automation option for a multi-select question.",
  identifier: "EvaluationFormMultiSelectQuestionAutomationOption",
});

const EvaluationFormMultiSelectQuestionAutomation = Schema.Struct({
  Options: Schema.optionalKey(
    Schema.Array(EvaluationFormMultiSelectQuestionAutomationOption)
      .annotate({
        description: "Automation options for the multi-select question.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(20)),
  ),
  DefaultOptionRefIds: Schema.optionalKey(ReferenceIdList),
  AnswerSource: Schema.optionalKey(
    EvaluationFormQuestionAutomationAnswerSource,
  ),
}).annotate({
  description: "Automation configuration for multi-select questions.",
  identifier: "EvaluationFormMultiSelectQuestionAutomation",
});

const EvaluationFormMultiSelectQuestionProperties = Schema.Struct({
  Options: Schema.Array(EvaluationFormMultiSelectQuestionOption)
    .annotate({
      description: "Options available for this multi-select question.",
    })
    .check(Schema.isMinLength(2), Schema.isMaxLength(256)),
  DisplayAs: Schema.optionalKey(
    Schema.Literals(["DROPDOWN", "CHECKBOX"]).annotate({
      description: "Display format for the multi-select question.",
    }),
  ),
  Automation: Schema.optionalKey(EvaluationFormMultiSelectQuestionAutomation),
}).annotate({
  description: "Properties for a multi-select question in an evaluation form.",
  identifier: "EvaluationFormMultiSelectQuestionProperties",
});

const EvaluationFormQuestionTypeProperties = Schema.Struct({
  Numeric: Schema.optionalKey(EvaluationFormNumericQuestionProperties),
  SingleSelect: Schema.optionalKey(
    EvaluationFormSingleSelectQuestionProperties,
  ),
  Text: Schema.optionalKey(EvaluationFormTextQuestionProperties),
  MultiSelect: Schema.optionalKey(EvaluationFormMultiSelectQuestionProperties),
}).annotate({
  description:
    "Information about properties for a question in an evaluation form. The question type properties must be either for a numeric question or a single select question.",
  identifier: "EvaluationFormQuestionTypeProperties",
});

const Weight = Schema.Number.annotate({
  description: "The item weight used for scoring.",
}).check(
  Schema.isFinite(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(100).annotate({
    expected: "a value less than or equal to 100",
    identifier: "Weight",
  }),
);

const QuestionPointsConfiguration = Schema.Struct({
  MaxPointValue: Schema.optionalKey(PointValue),
  MinPointValue: Schema.optionalKey(PointValue),
  IsBonus: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "The flag to mark the question as a bonus question.",
    }),
  ),
}).annotate({
  description: "Information about the points configuration for a question.",
  identifier: "QuestionPointsConfiguration",
});

const EvaluationFormScoreThreshold = Schema.Struct({
  PerformanceCategory: Schema.Literals([
    "NEEDS_IMPROVEMENT",
    "EXCEEDS_EXPECTATIONS",
  ]).annotate({ description: "The performance category name." }),
  MinScorePercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The minimum score percentage for the performance category.",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  MaxScorePercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The maximum score percentage for the performance category.",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
}).annotate({
  description:
    "Information about a score threshold for a performance category.",
  identifier: "EvaluationFormScoreThreshold",
});

const EvaluationFormQuestionScoringConfiguration = Schema.Struct({
  PointsConfiguration: Schema.optionalKey(QuestionPointsConfiguration),
  IsExcludedFromScoring: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "The flag to exclude the question from scoring.",
    }),
  ),
  ScoreThresholds: Schema.optionalKey(
    Schema.Array(EvaluationFormScoreThreshold).annotate({
      description: "The score thresholds for performance categories.",
    }),
  ),
}).annotate({
  description: "Scoring configuration for a question in an evaluation form.",
  identifier: "EvaluationFormQuestionScoringConfiguration",
});

const EvaluationFormItemEnablementSource = Schema.Struct({
  Type: Schema.Literal("QUESTION_REF_ID").annotate({
    description: "A type of source item.",
  }),
  RefId: Schema.optionalKey(RefId),
}).annotate({
  description: "An enablement expression source item.",
  identifier: "EvaluationFormItemEnablementSource",
});

const EvaluationFormItemEnablementSourceValue = Schema.Struct({
  Type: Schema.optionalKey(
    Schema.Literal("OPTION_REF_ID").annotate({
      description: "A type of source item value.",
    }),
  ),
  RefId: Schema.optionalKey(RefId),
}).annotate({
  description: "An enablement expression source value.",
  identifier: "EvaluationFormItemEnablementSourceValue",
});

const EvaluationFormItemEnablementExpression = Schema.Struct({
  Source: EvaluationFormItemEnablementSource,
  Values: Schema.Array(EvaluationFormItemEnablementSourceValue)
    .annotate({ description: "A list of values from source item." })
    .check(Schema.isMinLength(1)),
  Comparator: Schema.Literals(["IN", "NOT_IN", "ALL_IN", "EXACT"]).annotate({
    description: "A comparator to be used against list of values.",
  }),
}).annotate({
  description:
    "An expression that defines a basic building block of conditional enablement.",
  identifier: "EvaluationFormItemEnablementExpression",
});

const EvaluationFormItemEnablementConditionOperand = Schema.Struct({
  Expression: Schema.optionalKey(EvaluationFormItemEnablementExpression),
}).annotate({
  description: "An operand of the enablement condition.",
  identifier: "EvaluationFormItemEnablementConditionOperand",
});

const EvaluationFormItemEnablementCondition = Schema.Struct({
  Operands: Schema.Array(EvaluationFormItemEnablementConditionOperand)
    .annotate({ description: "Operands of the enablement condition." })
    .check(Schema.isMinLength(1)),
  Operator: Schema.optionalKey(
    Schema.Literals(["OR", "AND"]).annotate({
      description:
        "The operator to be used to be applied to operands if more than one provided.",
    }),
  ),
}).annotate({
  description: "A condition for item enablement.",
  identifier: "EvaluationFormItemEnablementCondition",
});

const EvaluationFormItemEnablementConfiguration = Schema.Struct({
  Condition: EvaluationFormItemEnablementCondition,
  Action: Schema.Literals(["DISABLE", "ENABLE"]).annotate({
    description: "An enablement action that if condition is satisfied.",
  }),
  DefaultAction: Schema.optionalKey(
    Schema.Literals(["DISABLE", "ENABLE"]).annotate({
      description: "An enablement action that if condition is not satisfied.",
    }),
  ),
}).annotate({
  description: "An item enablement configuration.",
  identifier: "EvaluationFormItemEnablementConfiguration",
});

const EvaluationFormQuestion = Schema.Struct({
  Title: Schema.String.annotate({
    description:
      "The title of the question.\n *Length Constraints*: Minimum length of 1. Maximum length of 350.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(350)),
  Instructions: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The instructions of the section.\n *Length Constraints*: Minimum length of 0. Maximum length of 1024.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  RefId: RefId,
  NotApplicableEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "The flag to enable not applicable answers to the question.",
    }),
  ),
  QuestionType: Schema.Literals([
    "NUMERIC",
    "SINGLESELECT",
    "TEXT",
    "MULTISELECT",
    "DATETIME",
  ]).annotate({
    description:
      "The type of the question.\n *Allowed values*: ``NUMERIC`` | ``SINGLESELECT`` | ``TEXT``",
  }),
  QuestionTypeProperties: Schema.optionalKey(
    EvaluationFormQuestionTypeProperties,
  ),
  Weight: Schema.optionalKey(Weight),
  ScoringConfiguration: Schema.optionalKey(
    EvaluationFormQuestionScoringConfiguration,
  ),
  Enablement: Schema.optionalKey(EvaluationFormItemEnablementConfiguration),
}).annotate({
  description: "Information about a question from an evaluation form.",
  identifier: "EvaluationFormQuestion",
});

const EvaluationFormItem = Schema.Struct({
  Section: Schema.optionalKey(
    Schema.suspend(
      (): Schema.Codec<EvaluationFormSection> => EvaluationFormSection,
    ),
  ),
  Question: Schema.optionalKey(EvaluationFormQuestion),
}).annotate({
  description:
    "Items that are part of the evaluation form. The total number of sections and questions must not exceed 100 each. Questions must be contained in a section.",
  identifier: "EvaluationFormItem",
});

const ResourceInputItems = Schema.Array(EvaluationFormScoreThreshold).annotate({
  description: "The score thresholds for performance categories.",
});

const EvaluationFormSection = Schema.Struct({
  Title: Schema.String.annotate({
    description:
      "The title of the section.\n *Length Constraints*: Minimum length of 1. Maximum length of 128.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Instructions: Schema.optionalKey(
    Schema.String.annotate({
      description: "The instructions of the section.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  RefId: RefId,
  Items: Schema.optionalKey(
    Schema.Array(EvaluationFormItem)
      .annotate({ description: "The items of the section.\n *Minimum*: 1" })
      .check(Schema.isMinLength(1), Schema.isMaxLength(200)),
  ),
  Weight: Schema.optionalKey(Weight),
  IsExcludedFromScoring: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "The flag to exclude the section from scoring.",
    }),
  ),
  ScoreThresholds: Schema.optionalKey(ResourceInputItems),
}).annotate({
  description:
    "Information about a section from an evaluation form. A section can contain sections and/or questions. Evaluation forms can only contain sections and subsections (two level nesting).",
  identifier: "EvaluationFormSection",
});

const EvaluationFormBaseItem = Schema.Struct({
  Section: EvaluationFormSection,
}).annotate({
  description: "An item at the root level. All items must be sections.",
  identifier: "EvaluationFormBaseItem",
});

const ScoringStrategy = Schema.Struct({
  Mode: Schema.Literals([
    "QUESTION_ONLY",
    "SECTION_ONLY",
    "POINTS_BASED",
  ]).annotate({
    description:
      "The scoring mode of the evaluation form.\n *Allowed values*: ``QUESTION_ONLY`` | ``SECTION_ONLY``",
  }),
  Status: Schema.Literals(["ENABLED", "DISABLED"]).annotate({
    description:
      "The scoring status of the evaluation form.\n *Allowed values*: ``ENABLED`` | ``DISABLED``",
  }),
  ScoreThresholds: Schema.optionalKey(
    Schema.Array(EvaluationFormScoreThreshold).annotate({ description: "" }),
  ),
}).annotate({
  description: "A scoring strategy of the evaluation form.",
  identifier: "ScoringStrategy",
});

const AutoEvaluationConfiguration = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: "" })),
}).annotate({
  description: "Configuration information about automated evaluations.",
  identifier: "AutoEvaluationConfiguration",
});

const ResourceInputAlternatives = Schema.Literals(["DRAFT", "ACTIVE"]).annotate(
  {
    description:
      "The status of the evaluation form.\n *Allowed values*: ``DRAFT`` | ``ACTIVE``",
  },
);

const EvaluationFormTargetConfiguration = Schema.Struct({
  ContactInteractionType: Schema.Literals([
    "AGENT",
    "AUTOMATED",
    "CUSTOMER",
  ]).annotate({
    description: "The contact interaction type for this evaluation form.",
  }),
}).annotate({
  description:
    "Configuration that specifies the target for an evaluation form.",
  identifier: "EvaluationFormTargetConfiguration",
});

const EvaluationFormLanguageConfiguration = Schema.Struct({
  FormLanguage: Schema.optionalKey(
    Schema.Literals([
      "de-DE",
      "en-US",
      "es-ES",
      "fr-FR",
      "it-IT",
      "pt-BR",
      "ja-JP",
      "ko-KR",
      "zh-CN",
    ]).annotate({ description: "The language for the evaluation form." }),
  ),
}).annotate({
  description: "Language configuration for an evaluation form.",
  identifier: "EvaluationFormLanguageConfiguration",
});

const EvaluationReviewNotificationRecipientValue = Schema.Struct({
  UserId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user identifier for the notification recipient.",
    }),
  ),
}).annotate({
  description:
    "The value information for an evaluation review notification recipient.",
  identifier: "EvaluationReviewNotificationRecipientValue",
});

const EvaluationReviewNotificationRecipient = Schema.Struct({
  Type: Schema.Literal("USER_ID").annotate({
    description: "The type of notification recipient.",
  }),
  Value: EvaluationReviewNotificationRecipientValue,
}).annotate({
  description:
    "Information about a recipient who should be notified when an evaluation review is requested.",
  identifier: "EvaluationReviewNotificationRecipient",
});

const EvaluationReviewConfiguration = Schema.Struct({
  ReviewNotificationRecipients: Schema.Array(
    EvaluationReviewNotificationRecipient,
  ).annotate({
    description:
      "List of recipients who should be notified when a review is requested.",
  }),
  EligibilityDays: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Number of days during which a request for review can be submitted for evaluations created from this form.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(90),
    ),
  ),
}).annotate({
  description: "Configuration settings for evaluation reviews.",
  identifier: "EvaluationReviewConfiguration",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems_1 = Schema.Array(Tag)
  .annotate({
    description:
      'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
  })
  .check(Schema.isMaxLength(50), Schema.isUnique());

const EvaluationFormItem_1 = Schema.Struct({
  Section: Schema.optionalKey(
    Schema.suspend(
      (): Schema.Codec<EvaluationFormSection_1> => EvaluationFormSection_1,
    ),
  ),
  Question: Schema.optionalKey(EvaluationFormQuestion),
}).annotate({
  description:
    "Items that are part of the evaluation form. The total number of sections and questions must not exceed 100 each. Questions must be contained in a section.",
  identifier: "EvaluationFormItem_1",
});

const EvaluationFormSection_1 = Schema.Struct({
  Title: Schema.String.annotate({
    description:
      "The title of the section.\n *Length Constraints*: Minimum length of 1. Maximum length of 128.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Instructions: Schema.optionalKey(
    Schema.String.annotate({
      description: "The instructions of the section.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  RefId: RefId,
  Items: Schema.optionalKey(
    Schema.Array(EvaluationFormItem_1)
      .annotate({ description: "The items of the section.\n *Minimum*: 1" })
      .check(Schema.isMinLength(1), Schema.isMaxLength(200)),
  ),
  Weight: Schema.optionalKey(Weight),
  IsExcludedFromScoring: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "The flag to exclude the section from scoring.",
    }),
  ),
  ScoreThresholds: Schema.optionalKey(ResourceInputItems),
}).annotate({
  description:
    "Information about a section from an evaluation form. A section can contain sections and/or questions. Evaluation forms can only contain sections and subsections (two level nesting).",
  identifier: "EvaluationFormSection_1",
});

const EvaluationFormBaseItem_1 = Schema.Struct({
  Section: EvaluationFormSection_1,
}).annotate({
  description: "An item at the root level. All items must be sections.",
  identifier: "EvaluationFormBaseItem_1",
});

export type AWSEvaluationFormProps = typeof AWSEvaluationFormPropsSchema.Type;

export const AWSEvaluationFormResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "connect",
    resource: "evaluationform",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/EvaluationFormArn"],
  });

export const AWSEvaluationFormPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Title: Schema.String.annotate({
      description: "A title of the evaluation form.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The description of the evaluation form.\n *Length Constraints*: Minimum length of 0. Maximum length of 1024.",
      }).check(Schema.isMaxCodePoints(1024)),
    ),
    InstanceArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("connect"),
            resource: Schema.Literal("instance"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The identifier of the Amazon Connect instance.",
      }).check(resourcePattern_3),
    ]),
    Items: Schema.Array(EvaluationFormBaseItem)
      .annotate({
        description:
          "Items that are part of the evaluation form. The total number of sections and questions must not exceed 100 each. Questions must be contained in a section.\n *Minimum size*: 1\n *Maximum size*: 100",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(200)),
    ScoringStrategy: Schema.optionalKey(ScoringStrategy),
    AutoEvaluationConfiguration: Schema.optionalKey(
      AutoEvaluationConfiguration,
    ),
    Status: ResourceInputAlternatives,
    TargetConfiguration: Schema.optionalKey(EvaluationFormTargetConfiguration),
    LanguageConfiguration: Schema.optionalKey(
      EvaluationFormLanguageConfiguration,
    ),
    ReviewConfiguration: Schema.optionalKey(EvaluationReviewConfiguration),
    Tags: Schema.optionalKey(ResourceInputItems_1),
  }),
  AWSEvaluationFormResourceSchema,
);

export type AWSEvaluationFormOutputs =
  typeof AWSEvaluationFormOutputsSchema.Type;

export const AWSEvaluationFormOutputsSchema = Schema.Struct({
  EvaluationFormArn: Schema.optionalKey(
    Schema.String.annotate({ description: "" }).check(resourcePattern_4),
  ),
});

export type AWSEvaluationFormRequest =
  typeof AWSEvaluationFormRequestSchema.Type;

export const AWSEvaluationFormRequestSchema = Schema.Struct({
  Title: Schema.String.annotate({
    description: "A title of the evaluation form.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The description of the evaluation form.\n *Length Constraints*: Minimum length of 0. Maximum length of 1024.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  InstanceArn: Schema.String.annotate({
    description: "The identifier of the Amazon Connect instance.",
  }).check(resourcePattern_3),
  Items: Schema.Array(EvaluationFormBaseItem_1)
    .annotate({
      description:
        "Items that are part of the evaluation form. The total number of sections and questions must not exceed 100 each. Questions must be contained in a section.\n *Minimum size*: 1\n *Maximum size*: 100",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(200)),
  ScoringStrategy: Schema.optionalKey(ScoringStrategy),
  AutoEvaluationConfiguration: Schema.optionalKey(AutoEvaluationConfiguration),
  Status: ResourceInputAlternatives,
  TargetConfiguration: Schema.optionalKey(EvaluationFormTargetConfiguration),
  LanguageConfiguration: Schema.optionalKey(
    EvaluationFormLanguageConfiguration,
  ),
  ReviewConfiguration: Schema.optionalKey(EvaluationReviewConfiguration),
  Tags: Schema.optionalKey(ResourceInputItems_1),
});

/**
 * The AWSEvaluationFormResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEvaluationFormResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("evaluationform"),
});

/**
 * The AWSEvaluationFormResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEvaluationFormResource<
  Props = AWSEvaluationFormProps,
> extends ResourceDeclaration<
  typeof AWSEvaluationFormResourceTypeSchema.Type,
  Props
> {
  /**
   * The EvaluationFormArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EvaluationFormArn() {
    return this.readOutput(
      "EvaluationFormArn",
      Schema.requiredKey(
        AWSEvaluationFormOutputsSchema.fields.EvaluationFormArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEvaluationFormOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEvaluationFormOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEvaluationFormDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEvaluationFormDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEvaluationFormResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEvaluationFormResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEvaluationFormResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEvaluationFormResource(fields);
}

/**
 * The AWSEvaluationForm function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEvaluationForm = Effect.fn("AWSEvaluationForm")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSEvaluationFormProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSEvaluationFormPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSEvaluationFormResourceTypeSchema,
      {
        propsSchema: AWSEvaluationFormPropsSchema,
        requestSchema: AWSEvaluationFormRequestSchema,
        outputsSchema: AWSEvaluationFormOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSEvaluationFormResource =
      createAWSEvaluationFormDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

type RefId = string;

type Score = number;

type AutomaticFailConfiguration = {
  readonly TargetSection?: string;
};

type PointValue = number;

type QuestionOptionPointsConfiguration = {
  readonly PointValue: PointValue;
  readonly IsBonus?: boolean;
};

type EvaluationFormNumericQuestionOption = {
  readonly MinValue: number;
  readonly MaxValue: number;
  readonly Score?: Score;
  readonly AutomaticFail?: boolean;
  readonly AutomaticFailConfiguration?: AutomaticFailConfiguration;
  readonly PointsConfiguration?: QuestionOptionPointsConfiguration;
};

type NumericQuestionPropertyValueAutomation = {
  readonly Label:
    | "OVERALL_CUSTOMER_SENTIMENT_SCORE"
    | "OVERALL_AGENT_SENTIMENT_SCORE"
    | "NON_TALK_TIME"
    | "NON_TALK_TIME_PERCENTAGE"
    | "NUMBER_OF_INTERRUPTIONS"
    | "CONTACT_DURATION"
    | "AGENT_INTERACTION_DURATION"
    | "CUSTOMER_HOLD_TIME"
    | "LONGEST_HOLD_DURATION"
    | "NUMBER_OF_HOLDS"
    | "AGENT_INTERACTION_AND_HOLD_DURATION"
    | "CUSTOMER_SENTIMENT_SCORE_WITHOUT_AGENT"
    | "CUSTOMER_SENTIMENT_SCORE_WITH_AGENT";
};

type EvaluationFormQuestionAutomationAnswerSource = {
  readonly SourceType: "CONTACT_LENS_DATA" | "GEN_AI";
};

type EvaluationFormNumericQuestionAutomation = {
  readonly PropertyValue?: NumericQuestionPropertyValueAutomation;
  readonly AnswerSource?: EvaluationFormQuestionAutomationAnswerSource;
};

type EvaluationFormNumericQuestionProperties = {
  readonly MinValue: number;
  readonly MaxValue: number;
  readonly Options?: globalThis.ReadonlyArray<EvaluationFormNumericQuestionOption>;
  readonly Automation?: EvaluationFormNumericQuestionAutomation;
};

type EvaluationFormSingleSelectQuestionOption = {
  readonly RefId: RefId;
  readonly Text: string;
  readonly Score?: Score;
  readonly AutomaticFail?: boolean;
  readonly AutomaticFailConfiguration?: AutomaticFailConfiguration;
  readonly PointsConfiguration?: QuestionOptionPointsConfiguration;
};

type SingleSelectQuestionRuleCategoryAutomation = {
  readonly Category: string;
  readonly Condition: "PRESENT" | "NOT_PRESENT";
  readonly OptionRefId: RefId;
};

type EvaluationFormSingleSelectQuestionAutomationOption = {
  readonly RuleCategory: SingleSelectQuestionRuleCategoryAutomation;
};

type EvaluationFormSingleSelectQuestionAutomation = {
  readonly Options?: globalThis.ReadonlyArray<EvaluationFormSingleSelectQuestionAutomationOption>;
  readonly DefaultOptionRefId?: RefId;
  readonly AnswerSource?: EvaluationFormQuestionAutomationAnswerSource;
};

type EvaluationFormSingleSelectQuestionProperties = {
  readonly Options: globalThis.ReadonlyArray<EvaluationFormSingleSelectQuestionOption>;
  readonly DisplayAs?: "DROPDOWN" | "RADIO";
  readonly Automation?: EvaluationFormSingleSelectQuestionAutomation;
};

type EvaluationFormTextQuestionAutomation = {
  readonly AnswerSource?: EvaluationFormQuestionAutomationAnswerSource;
};

type EvaluationFormTextQuestionProperties = {
  readonly Automation?: EvaluationFormTextQuestionAutomation;
};

type EvaluationFormMultiSelectQuestionOption = {
  readonly RefId: RefId;
  readonly Text: string;
  readonly Score?: Score;
  readonly AutomaticFail?: boolean;
  readonly AutomaticFailConfiguration?: AutomaticFailConfiguration;
  readonly PointsConfiguration?: QuestionOptionPointsConfiguration;
};

type ReferenceIdList = globalThis.ReadonlyArray<RefId>;

type MultiSelectQuestionRuleCategoryAutomation = {
  readonly Category: string;
  readonly Condition: "PRESENT" | "NOT_PRESENT";
  readonly OptionRefIds: ReferenceIdList;
};

type EvaluationFormMultiSelectQuestionAutomationOption = {
  readonly RuleCategory: MultiSelectQuestionRuleCategoryAutomation;
};

type EvaluationFormMultiSelectQuestionAutomation = {
  readonly Options?: globalThis.ReadonlyArray<EvaluationFormMultiSelectQuestionAutomationOption>;
  readonly DefaultOptionRefIds?: ReferenceIdList;
  readonly AnswerSource?: EvaluationFormQuestionAutomationAnswerSource;
};

type EvaluationFormMultiSelectQuestionProperties = {
  readonly Options: globalThis.ReadonlyArray<EvaluationFormMultiSelectQuestionOption>;
  readonly DisplayAs?: "DROPDOWN" | "CHECKBOX";
  readonly Automation?: EvaluationFormMultiSelectQuestionAutomation;
};

type EvaluationFormQuestionTypeProperties = {
  readonly Numeric?: EvaluationFormNumericQuestionProperties;
  readonly SingleSelect?: EvaluationFormSingleSelectQuestionProperties;
  readonly Text?: EvaluationFormTextQuestionProperties;
  readonly MultiSelect?: EvaluationFormMultiSelectQuestionProperties;
};

type Weight = number;

type QuestionPointsConfiguration = {
  readonly MaxPointValue?: PointValue;
  readonly MinPointValue?: PointValue;
  readonly IsBonus?: boolean;
};

type EvaluationFormScoreThreshold = {
  readonly PerformanceCategory: "NEEDS_IMPROVEMENT" | "EXCEEDS_EXPECTATIONS";
  readonly MinScorePercentage?: number;
  readonly MaxScorePercentage?: number;
};

type EvaluationFormQuestionScoringConfiguration = {
  readonly PointsConfiguration?: QuestionPointsConfiguration;
  readonly IsExcludedFromScoring?: boolean;
  readonly ScoreThresholds?: globalThis.ReadonlyArray<EvaluationFormScoreThreshold>;
};

type EvaluationFormItemEnablementSource = {
  readonly Type: "QUESTION_REF_ID";
  readonly RefId?: RefId;
};

type EvaluationFormItemEnablementSourceValue = {
  readonly Type?: "OPTION_REF_ID";
  readonly RefId?: RefId;
};

type EvaluationFormItemEnablementExpression = {
  readonly Source: EvaluationFormItemEnablementSource;
  readonly Values: globalThis.ReadonlyArray<EvaluationFormItemEnablementSourceValue>;
  readonly Comparator: "IN" | "NOT_IN" | "ALL_IN" | "EXACT";
};

type EvaluationFormItemEnablementConditionOperand = {
  readonly Expression?: EvaluationFormItemEnablementExpression;
};

type EvaluationFormItemEnablementCondition = {
  readonly Operands: globalThis.ReadonlyArray<EvaluationFormItemEnablementConditionOperand>;
  readonly Operator?: "OR" | "AND";
};

type EvaluationFormItemEnablementConfiguration = {
  readonly Condition: EvaluationFormItemEnablementCondition;
  readonly Action: "DISABLE" | "ENABLE";
  readonly DefaultAction?: "DISABLE" | "ENABLE";
};

type EvaluationFormQuestion = {
  readonly Title: string;
  readonly Instructions?: string;
  readonly RefId: RefId;
  readonly NotApplicableEnabled?: boolean;
  readonly QuestionType:
    | "NUMERIC"
    | "SINGLESELECT"
    | "TEXT"
    | "MULTISELECT"
    | "DATETIME";
  readonly QuestionTypeProperties?: EvaluationFormQuestionTypeProperties;
  readonly Weight?: Weight;
  readonly ScoringConfiguration?: EvaluationFormQuestionScoringConfiguration;
  readonly Enablement?: EvaluationFormItemEnablementConfiguration;
};

type EvaluationFormItem = {
  readonly Section?: EvaluationFormSection;
  readonly Question?: EvaluationFormQuestion;
};

type ResourceInputItems =
  globalThis.ReadonlyArray<EvaluationFormScoreThreshold>;

type EvaluationFormSection = {
  readonly Title: string;
  readonly Instructions?: string;
  readonly RefId: RefId;
  readonly Items?: globalThis.ReadonlyArray<EvaluationFormItem>;
  readonly Weight?: Weight;
  readonly IsExcludedFromScoring?: boolean;
  readonly ScoreThresholds?: ResourceInputItems;
};

type EvaluationFormBaseItem = {
  readonly Section: EvaluationFormSection;
};

type ScoringStrategy = {
  readonly Mode: "QUESTION_ONLY" | "SECTION_ONLY" | "POINTS_BASED";
  readonly Status: "ENABLED" | "DISABLED";
  readonly ScoreThresholds?: globalThis.ReadonlyArray<EvaluationFormScoreThreshold>;
};

type AutoEvaluationConfiguration = {
  readonly Enabled?: boolean;
};

type ResourceInputAlternatives = "DRAFT" | "ACTIVE";

type EvaluationFormTargetConfiguration = {
  readonly ContactInteractionType: "AGENT" | "AUTOMATED" | "CUSTOMER";
};

type EvaluationFormLanguageConfiguration = {
  readonly FormLanguage?:
    | "de-DE"
    | "en-US"
    | "es-ES"
    | "fr-FR"
    | "it-IT"
    | "pt-BR"
    | "ja-JP"
    | "ko-KR"
    | "zh-CN";
};

type EvaluationReviewNotificationRecipientValue = {
  readonly UserId?: string;
};

type EvaluationReviewNotificationRecipient = {
  readonly Type: "USER_ID";
  readonly Value: EvaluationReviewNotificationRecipientValue;
};

type EvaluationReviewConfiguration = {
  readonly ReviewNotificationRecipients: globalThis.ReadonlyArray<EvaluationReviewNotificationRecipient>;
  readonly EligibilityDays?: number;
};

type Tag = {
  readonly Key: string;
  readonly Value: string;
};

type ResourceInputItems_1 = globalThis.ReadonlyArray<Tag>;

type EvaluationFormItem_1 = {
  readonly Section?: EvaluationFormSection_1;
  readonly Question?: EvaluationFormQuestion;
};

type EvaluationFormSection_1 = {
  readonly Title: string;
  readonly Instructions?: string;
  readonly RefId: RefId;
  readonly Items?: globalThis.ReadonlyArray<EvaluationFormItem_1>;
  readonly Weight?: Weight;
  readonly IsExcludedFromScoring?: boolean;
  readonly ScoreThresholds?: ResourceInputItems;
};

type EvaluationFormBaseItem_1 = {
  readonly Section: EvaluationFormSection_1;
};
