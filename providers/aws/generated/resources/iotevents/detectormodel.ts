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
  new globalThis.RegExp("([\\n\\t])|(\\r\\n)|(,)", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^((`[\\w\\- ]+`)|([\\w\\-]+))(\\.((`[\\w\\- ]+`)|([\\w\\-]+)))*$",
    "u",
  ),
);

const ClearTimer = Schema.Struct({
  TimerName: Schema.String.annotate({
    description: "The name of the timer to clear.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({
  description: "Information needed to clear the timer.",
  identifier: "ClearTimer",
});

const Payload = Schema.Struct({
  ContentExpression: Schema.String.annotate({
    description: `The content of the payload. You can use a string expression that includes quoted strings (\`\`'<string>'\`\`), variables (\`\`$variable.<variable-name>\`\`), input values (\`\`$input.<input-name>.<path-to-datum>\`\`), string concatenations, and quoted strings that contain \`\`\${}\`\` as the content. The recommended maximum size of a content expression is 1 KB.`,
  }).check(Schema.isMinLength(1)),
  Type: Schema.String.annotate({
    description:
      "The value of the payload type can be either ``STRING`` or ``JSON``.",
  }),
}).annotate({
  description:
    "Information needed to configure the payload.\n By default, ITE generates a standard payload in JSON for any action. This action payload contains all attribute-value pairs that have the information about the detector model instance and the event triggered the action. To configure the action payload, you can use ``contentExpression``.",
  identifier: "Payload",
});

const DynamoDB = Schema.Struct({
  HashKeyField: Schema.String.annotate({
    description:
      "The name of the hash key (also called the partition key). The ``hashKeyField`` value must match the partition key of the target DynamoDB table.",
  }),
  HashKeyType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The data type for the hash key (also called the partition key). You can specify the following values:\n  +  ``'STRING'`` - The hash key is a string.\n  +  ``'NUMBER'`` - The hash key is a number.\n\n If you don't specify ``hashKeyType``, the default value is ``'STRING'``.",
    }),
  ),
  HashKeyValue: Schema.String.annotate({
    description: "The value of the hash key (also called the partition key).",
  }),
  Operation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The type of operation to perform. You can specify the following values:\n  +  ``'INSERT'`` - Insert data as a new item into the DynamoDB table. This item uses the specified hash key as a partition key. If you specified a range key, the item uses the range key as a sort key.\n  +  ``'UPDATE'`` - Update an existing item of the DynamoDB table with new data. This item's partition key must match the specified hash key. If you specified a range key, the range key must match the item's sort key.\n  +  ``'DELETE'`` - Delete an existing item of the DynamoDB table. This item's partition key must match the specified hash key. If you specified a range key, the range key must match the item's sort key.\n\n If you don't specify this parameter, ITE triggers the ``'INSERT'`` operation.",
    }),
  ),
  Payload: Schema.optionalKey(Payload),
  PayloadField: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the DynamoDB column that receives the action payload.\n If you don't specify this parameter, the name of the DynamoDB column is ``payload``.",
    }),
  ),
  RangeKeyField: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the range key (also called the sort key). The ``rangeKeyField`` value must match the sort key of the target DynamoDB table.",
    }),
  ),
  RangeKeyType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The data type for the range key (also called the sort key), You can specify the following values:\n  +  ``'STRING'`` - The range key is a string.\n  +  ``'NUMBER'`` - The range key is number.\n\n If you don't specify ``rangeKeyField``, the default value is ``'STRING'``.",
    }),
  ),
  RangeKeyValue: Schema.optionalKey(
    Schema.String.annotate({
      description: "The value of the range key (also called the sort key).",
    }),
  ),
  TableName: Schema.String.annotate({
    description:
      "The name of the DynamoDB table. The ``tableName`` value must match the table name of the target DynamoDB table.",
  }),
}).annotate({
  description: `Defines an action to write to the Amazon DynamoDB table that you created. The standard action payload contains all the information about the detector model instance and the event that triggered the action. You can customize the [payload](https://docs.aws.amazon.com/iotevents/latest/apireference/API_Payload.html). One column of the DynamoDB table receives all attribute-value pairs in the payload that you specify.
 You must use expressions for all parameters in \`\`DynamoDBAction\`\`. The expressions accept literals, operators, functions, references, and substitution templates.
  **Examples**
 +  For literal values, the expressions must contain single quotes. For example, the value for the \`\`hashKeyType\`\` parameter can be \`\`'STRING'\`\`.
  +  For references, you must specify either variables or input values. For example, the value for the \`\`hashKeyField\`\` parameter can be \`\`$input.GreenhouseInput.name\`\`.
  +  For a substitution template, you must use \`\`\${}\`\`, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates.
 In the following example, the value for the \`\`hashKeyValue\`\` parameter uses a substitution template.
  \`\`'\${$input.GreenhouseInput.temperature * 6 / 5 + 32} in Fahrenheit'\`\`
  +  For a string concatenation, you must use \`\`+\`\`. A string concatenation can also contain a combination of literals, operators, functions, references, and substitution templates.
 In the following example, the value for the \`\`tableName\`\` parameter uses a string concatenation.
  \`\`'GreenhouseTemperatureTable ' + $input.GreenhouseInput.date\`\`

 For more information, see [Expressions](https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html) in the *Developer Guide*.
 If the defined payload type is a string, \`\`DynamoDBAction\`\` writes non-JSON data to the DynamoDB table as binary data. The DynamoDB console displays the data as Base64-encoded text. The value for the \`\`payloadField\`\` parameter is \`\`<payload-field>_raw\`\`.`,
  identifier: "DynamoDB",
});

const DynamoDBv2 = Schema.Struct({
  Payload: Schema.optionalKey(Payload),
  TableName: Schema.String.annotate({
    description: "The name of the DynamoDB table.",
  }),
}).annotate({
  description: `Defines an action to write to the Amazon DynamoDB table that you created. The default action payload contains all the information about the detector model instance and the event that triggered the action. You can customize the [payload](https://docs.aws.amazon.com/iotevents/latest/apireference/API_Payload.html). A separate column of the DynamoDB table receives one attribute-value pair in the payload that you specify.
 You must use expressions for all parameters in \`\`DynamoDBv2Action\`\`. The expressions accept literals, operators, functions, references, and substitution templates.
  **Examples**
 +  For literal values, the expressions must contain single quotes. For example, the value for the \`\`tableName\`\` parameter can be \`\`'GreenhouseTemperatureTable'\`\`.
  +  For references, you must specify either variables or input values. For example, the value for the \`\`tableName\`\` parameter can be \`\`$variable.ddbtableName\`\`.
  +  For a substitution template, you must use \`\`\${}\`\`, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates.
 In the following example, the value for the \`\`contentExpression\`\` parameter in \`\`Payload\`\` uses a substitution template.
  \`\`'{\\"sensorID\\": \\"\${$input.GreenhouseInput.sensor_id}\\", \\"temperature\\": \\"\${$input.GreenhouseInput.temperature * 9 / 5 + 32}\\"}'\`\`
  +  For a string concatenation, you must use \`\`+\`\`. A string concatenation can also contain a combination of literals, operators, functions, references, and substitution templates.
 In the following example, the value for the \`\`tableName\`\` parameter uses a string concatenation.
  \`\`'GreenhouseTemperatureTable ' + $input.GreenhouseInput.date\`\`

 For more information, see [Expressions](https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html) in the *Developer Guide*.
 The value for the \`\`type\`\` parameter in \`\`Payload\`\` must be \`\`JSON\`\`.`,
  identifier: "DynamoDBv2",
});

const Firehose = Schema.Struct({
  DeliveryStreamName: Schema.String.annotate({
    description:
      "The name of the Kinesis Data Firehose delivery stream where the data is written.",
  }),
  Payload: Schema.optionalKey(Payload),
  Separator: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A character separator that is used to separate records written to the Kinesis Data Firehose delivery stream. Valid values are: '\\n' (newline), '\\t' (tab), '\\r\\n' (Windows newline), ',' (comma).",
    }).check(resourcePattern_1),
  ),
}).annotate({
  description:
    "Sends information about the detector model instance and the event that triggered the action to an Amazon Kinesis Data Firehose delivery stream.",
  identifier: "Firehose",
});

const IotEvents = Schema.Struct({
  InputName: Schema.String.annotate({
    description: "The name of the ITE input where the data is sent.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Payload: Schema.optionalKey(Payload),
}).annotate({
  description:
    "Sends an ITE input, passing in information about the detector model instance and the event that triggered the action.",
  identifier: "IotEvents",
});

const AssetPropertyTimestamp = Schema.Struct({
  OffsetInNanos: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The nanosecond offset converted from ``timeInSeconds``. The valid range is between 0-999999999.",
    }),
  ),
  TimeInSeconds: Schema.String.annotate({
    description:
      "The timestamp, in seconds, in the Unix epoch format. The valid range is between 1-31556889864403199.",
  }),
}).annotate({
  description: `A structure that contains timestamp information. For more information, see [TimeInNanos](https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_TimeInNanos.html) in the *API Reference*.
 You must use expressions for all parameters in \`\`AssetPropertyTimestamp\`\`. The expressions accept literals, operators, functions, references, and substitution templates.
  **Examples**
 +  For literal values, the expressions must contain single quotes. For example, the value for the \`\`timeInSeconds\`\` parameter can be \`\`'1586400675'\`\`.
  +  For references, you must specify either variables or input values. For example, the value for the \`\`offsetInNanos\`\` parameter can be \`\`$variable.time\`\`.
  +  For a substitution template, you must use \`\`\${}\`\`, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates.
 In the following example, the value for the \`\`timeInSeconds\`\` parameter uses a substitution template.
  \`\`'\${$input.TemperatureInput.sensorData.timestamp / 1000}'\`\`

 For more information, see [Expressions](https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html) in the *Developer Guide*.`,
  identifier: "AssetPropertyTimestamp",
});

const AssetPropertyVariant = Schema.Struct({
  BooleanValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The asset property value is a Boolean value that must be ``'TRUE'`` or ``'FALSE'``. You must use an expression, and the evaluated result should be a Boolean value.",
    }),
  ),
  DoubleValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The asset property value is a double. You must use an expression, and the evaluated result should be a double.",
    }),
  ),
  IntegerValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The asset property value is an integer. You must use an expression, and the evaluated result should be an integer.",
    }),
  ),
  StringValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The asset property value is a string. You must use an expression, and the evaluated result should be a string.",
    }),
  ),
}).annotate({
  description: `A structure that contains an asset property value. For more information, see [Variant](https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_Variant.html) in the *API Reference*.
 You must use expressions for all parameters in \`\`AssetPropertyVariant\`\`. The expressions accept literals, operators, functions, references, and substitution templates.
  **Examples**
 +  For literal values, the expressions must contain single quotes. For example, the value for the \`\`integerValue\`\` parameter can be \`\`'100'\`\`.
  +  For references, you must specify either variables or parameters. For example, the value for the \`\`booleanValue\`\` parameter can be \`\`$variable.offline\`\`.
  +  For a substitution template, you must use \`\`\${}\`\`, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates.
 In the following example, the value for the \`\`doubleValue\`\` parameter uses a substitution template.
  \`\`'\${$input.TemperatureInput.sensorData.temperature * 6 / 5 + 32}'\`\`

 For more information, see [Expressions](https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html) in the *Developer Guide*.
 You must specify one of the following value types, depending on the \`\`dataType\`\` of the specified asset property. For more information, see [AssetProperty](https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_AssetProperty.html) in the *API Reference*.`,
  identifier: "AssetPropertyVariant",
});

const AssetPropertyValue = Schema.Struct({
  Quality: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The quality of the asset property value. The value must be ``'GOOD'``, ``'BAD'``, or ``'UNCERTAIN'``.",
    }),
  ),
  Timestamp: Schema.optionalKey(AssetPropertyTimestamp),
  Value: AssetPropertyVariant,
}).annotate({
  description:
    "A structure that contains value information. For more information, see [AssetPropertyValue](https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_AssetPropertyValue.html) in the *API Reference*.\n You must use expressions for all parameters in ``AssetPropertyValue``. The expressions accept literals, operators, functions, references, and substitution templates.\n  **Examples**\n +  For literal values, the expressions must contain single quotes. For example, the value for the ``quality`` parameter can be ``'GOOD'``.\n  +  For references, you must specify either variables or input values. For example, the value for the ``quality`` parameter can be ``$input.TemperatureInput.sensorData.quality``.\n\n For more information, see [Expressions](https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html) in the *Developer Guide*.",
  identifier: "AssetPropertyValue",
});

const IotSiteWise = Schema.Struct({
  AssetId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the asset that has the specified property.",
    }),
  ),
  EntryId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A unique identifier for this entry. You can use the entry ID to track which data entry causes an error in case of failure. The default is a new unique identifier.",
    }),
  ),
  PropertyAlias: Schema.optionalKey(
    Schema.String.annotate({ description: "The alias of the asset property." }),
  ),
  PropertyId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the asset property." }),
  ),
  PropertyValue: AssetPropertyValue,
}).annotate({
  description: `Sends information about the detector model instance and the event that triggered the action to a specified asset property in ITSW.
 You must use expressions for all parameters in \`\`IotSiteWiseAction\`\`. The expressions accept literals, operators, functions, references, and substitutions templates.
  **Examples**
 +  For literal values, the expressions must contain single quotes. For example, the value for the \`\`propertyAlias\`\` parameter can be \`\`'/company/windfarm/3/turbine/7/temperature'\`\`.
  +  For references, you must specify either variables or input values. For example, the value for the \`\`assetId\`\` parameter can be \`\`$input.TurbineInput.assetId1\`\`.
  +  For a substitution template, you must use \`\`\${}\`\`, and the template must be in single quotes. A substitution template can also contain a combination of literals, operators, functions, references, and substitution templates.
 In the following example, the value for the \`\`propertyAlias\`\` parameter uses a substitution template.
  \`\`'company/windfarm/\${$input.TemperatureInput.sensorData.windfarmID}/turbine/ \${$input.TemperatureInput.sensorData.turbineID}/temperature'\`\`

 You must specify either \`\`propertyAlias\`\` or both \`\`assetId\`\` and \`\`propertyId\`\` to identify the target asset property in ITSW.
 For more information, see [Expressions](https://docs.aws.amazon.com/iotevents/latest/developerguide/iotevents-expressions.html) in the *Developer Guide*.`,
  identifier: "IotSiteWise",
});

const IotTopicPublish = Schema.Struct({
  MqttTopic: Schema.String.annotate({
    description:
      "The MQTT topic of the message. You can use a string expression that includes variables (``$variable.<variable-name>``) and input values (``$input.<input-name>.<path-to-datum>``) as the topic string.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Payload: Schema.optionalKey(Payload),
}).annotate({
  description:
    "Information required to publish the MQTT message through the IoT message broker.",
  identifier: "IotTopicPublish",
});

const Lambda = Schema.Struct({
  FunctionArn: Schema.String.annotate({
    description: "The ARN of the Lambda function that is executed.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  Payload: Schema.optionalKey(Payload),
}).annotate({
  description:
    "Calls a Lambda function, passing in information about the detector model instance and the event that triggered the action.",
  identifier: "Lambda",
});

const ResetTimer = Schema.Struct({
  TimerName: Schema.String.annotate({
    description: "The name of the timer to reset.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({
  description:
    "Information required to reset the timer. The timer is reset to the previously evaluated result of the duration. The duration expression isn't reevaluated when you reset the timer.",
  identifier: "ResetTimer",
});

const SetTimer = Schema.Struct({
  DurationExpression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The duration of the timer, in seconds. You can use a string expression that includes numbers, variables (``$variable.<variable-name>``), and input values (``$input.<input-name>.<path-to-datum>``) as the duration. The range of the duration is 1-31622400 seconds. To ensure accuracy, the minimum duration is 60 seconds. The evaluated result of the duration is rounded down to the nearest whole number.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  Seconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of seconds until the timer expires. The minimum value is 60 seconds to ensure accuracy. The maximum value is 31622400 seconds.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(60),
      Schema.isLessThanOrEqualTo(31622400),
    ),
  ),
  TimerName: Schema.String.annotate({
    description: "The name of the timer.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({
  description: "Information needed to set the timer.",
  identifier: "SetTimer",
});

const SetVariable = Schema.Struct({
  Value: Schema.String.annotate({
    description: "The new value of the variable.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  VariableName: Schema.String.annotate({
    description: "The name of the variable.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
}).annotate({
  description: "Information about the variable and its new value.",
  identifier: "SetVariable",
});

const Sns = Schema.Struct({
  Payload: Schema.optionalKey(Payload),
  TargetArn: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("sns"),
          resource: Schema.Literal("topic"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["TopicArn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({
      description:
        "The ARN of the Amazon SNS target where the message is sent.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ]),
}).annotate({
  description: "Information required to publish the Amazon SNS message.",
  identifier: "Sns",
});

const Sqs = Schema.Struct({
  Payload: Schema.optionalKey(Payload),
  QueueUrl: Schema.String.annotate({
    description: "The URL of the SQS queue where the data is written.",
  }),
  UseBase64: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set this to TRUE if you want the data to be base-64 encoded before it is written to the queue. Otherwise, set this to FALSE.",
    }),
  ),
}).annotate({
  description:
    "Sends information about the detector model instance and the event that triggered the action to an Amazon SQS queue.",
  identifier: "Sqs",
});

const Action = Schema.Struct({
  ClearTimer: Schema.optionalKey(ClearTimer),
  DynamoDB: Schema.optionalKey(DynamoDB),
  DynamoDBv2: Schema.optionalKey(DynamoDBv2),
  Firehose: Schema.optionalKey(Firehose),
  IotEvents: Schema.optionalKey(IotEvents),
  IotSiteWise: Schema.optionalKey(IotSiteWise),
  IotTopicPublish: Schema.optionalKey(IotTopicPublish),
  Lambda: Schema.optionalKey(Lambda),
  ResetTimer: Schema.optionalKey(ResetTimer),
  SetTimer: Schema.optionalKey(SetTimer),
  SetVariable: Schema.optionalKey(SetVariable),
  Sns: Schema.optionalKey(Sns),
  Sqs: Schema.optionalKey(Sqs),
}).annotate({
  description: "An action to be performed when the ``condition`` is TRUE.",
  identifier: "Action",
});

const Event = Schema.Struct({
  Actions: Schema.optionalKey(
    Schema.Array(Action).annotate({
      description: "The actions to be performed.",
    }),
  ),
  Condition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The Boolean expression that, when TRUE, causes the ``actions`` to be performed. If not present, the actions are performed (=TRUE). If the expression result is not a Boolean value, the actions are not performed (=FALSE).",
    }).check(Schema.isMaxCodePoints(512)),
  ),
  EventName: Schema.String.annotate({
    description: "The name of the event.",
  }).check(Schema.isMaxCodePoints(128)),
}).annotate({
  description:
    "Specifies the ``actions`` to be performed when the ``condition`` evaluates to TRUE.",
  identifier: "Event",
});

const OnEnter = Schema.Struct({
  Events: Schema.optionalKey(
    Schema.Array(Event).annotate({
      description:
        "Specifies the actions that are performed when the state is entered and the ``condition`` is ``TRUE``.",
    }),
  ),
}).annotate({
  description:
    "When entering this state, perform these ``actions`` if the ``condition`` is TRUE.",
  identifier: "OnEnter",
});

const Sns_1 = Schema.Struct({
  Payload: Schema.optionalKey(Payload),
  TargetArn: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("sns"),
          resource: Schema.Literal("topic"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["TopicArn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({
      description:
        "The ARN of the Amazon SNS target where the message is sent.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ]),
}).annotate({
  description: "Information required to publish the Amazon SNS message.",
  identifier: "Sns_1",
});

const Action_1 = Schema.Struct({
  ClearTimer: Schema.optionalKey(ClearTimer),
  DynamoDB: Schema.optionalKey(DynamoDB),
  DynamoDBv2: Schema.optionalKey(DynamoDBv2),
  Firehose: Schema.optionalKey(Firehose),
  IotEvents: Schema.optionalKey(IotEvents),
  IotSiteWise: Schema.optionalKey(IotSiteWise),
  IotTopicPublish: Schema.optionalKey(IotTopicPublish),
  Lambda: Schema.optionalKey(Lambda),
  ResetTimer: Schema.optionalKey(ResetTimer),
  SetTimer: Schema.optionalKey(SetTimer),
  SetVariable: Schema.optionalKey(SetVariable),
  Sns: Schema.optionalKey(Sns_1),
  Sqs: Schema.optionalKey(Sqs),
}).annotate({
  description: "An action to be performed when the ``condition`` is TRUE.",
  identifier: "Action_1",
});

const Event_1 = Schema.Struct({
  Actions: Schema.optionalKey(
    Schema.Array(Action_1).annotate({
      description: "The actions to be performed.",
    }),
  ),
  Condition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The Boolean expression that, when TRUE, causes the ``actions`` to be performed. If not present, the actions are performed (=TRUE). If the expression result is not a Boolean value, the actions are not performed (=FALSE).",
    }).check(Schema.isMaxCodePoints(512)),
  ),
  EventName: Schema.String.annotate({
    description: "The name of the event.",
  }).check(Schema.isMaxCodePoints(128)),
}).annotate({
  description:
    "Specifies the ``actions`` to be performed when the ``condition`` evaluates to TRUE.",
  identifier: "Event_1",
});

const OnExit = Schema.Struct({
  Events: Schema.optionalKey(
    Schema.Array(Event_1).annotate({
      description:
        "Specifies the ``actions`` that are performed when the state is exited and the ``condition`` is ``TRUE``.",
    }),
  ),
}).annotate({
  description:
    "When exiting this state, perform these ``actions`` if the specified ``condition`` is ``TRUE``.",
  identifier: "OnExit",
});

const Sns_2 = Schema.Struct({
  Payload: Schema.optionalKey(Payload),
  TargetArn: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("sns"),
          resource: Schema.Literal("topic"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["TopicArn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({
      description:
        "The ARN of the Amazon SNS target where the message is sent.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ]),
}).annotate({
  description: "Information required to publish the Amazon SNS message.",
  identifier: "Sns_2",
});

const Action_2 = Schema.Struct({
  ClearTimer: Schema.optionalKey(ClearTimer),
  DynamoDB: Schema.optionalKey(DynamoDB),
  DynamoDBv2: Schema.optionalKey(DynamoDBv2),
  Firehose: Schema.optionalKey(Firehose),
  IotEvents: Schema.optionalKey(IotEvents),
  IotSiteWise: Schema.optionalKey(IotSiteWise),
  IotTopicPublish: Schema.optionalKey(IotTopicPublish),
  Lambda: Schema.optionalKey(Lambda),
  ResetTimer: Schema.optionalKey(ResetTimer),
  SetTimer: Schema.optionalKey(SetTimer),
  SetVariable: Schema.optionalKey(SetVariable),
  Sns: Schema.optionalKey(Sns_2),
  Sqs: Schema.optionalKey(Sqs),
}).annotate({
  description: "An action to be performed when the ``condition`` is TRUE.",
  identifier: "Action_2",
});

const Event_2 = Schema.Struct({
  Actions: Schema.optionalKey(
    Schema.Array(Action_2).annotate({
      description: "The actions to be performed.",
    }),
  ),
  Condition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The Boolean expression that, when TRUE, causes the ``actions`` to be performed. If not present, the actions are performed (=TRUE). If the expression result is not a Boolean value, the actions are not performed (=FALSE).",
    }).check(Schema.isMaxCodePoints(512)),
  ),
  EventName: Schema.String.annotate({
    description: "The name of the event.",
  }).check(Schema.isMaxCodePoints(128)),
}).annotate({
  description:
    "Specifies the ``actions`` to be performed when the ``condition`` evaluates to TRUE.",
  identifier: "Event_2",
});

const Sns_3 = Schema.Struct({
  Payload: Schema.optionalKey(Payload),
  TargetArn: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("sns"),
          resource: Schema.Literal("topic"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["TopicArn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({
      description:
        "The ARN of the Amazon SNS target where the message is sent.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ]),
}).annotate({
  description: "Information required to publish the Amazon SNS message.",
  identifier: "Sns_3",
});

const Action_3 = Schema.Struct({
  ClearTimer: Schema.optionalKey(ClearTimer),
  DynamoDB: Schema.optionalKey(DynamoDB),
  DynamoDBv2: Schema.optionalKey(DynamoDBv2),
  Firehose: Schema.optionalKey(Firehose),
  IotEvents: Schema.optionalKey(IotEvents),
  IotSiteWise: Schema.optionalKey(IotSiteWise),
  IotTopicPublish: Schema.optionalKey(IotTopicPublish),
  Lambda: Schema.optionalKey(Lambda),
  ResetTimer: Schema.optionalKey(ResetTimer),
  SetTimer: Schema.optionalKey(SetTimer),
  SetVariable: Schema.optionalKey(SetVariable),
  Sns: Schema.optionalKey(Sns_3),
  Sqs: Schema.optionalKey(Sqs),
}).annotate({
  description: "An action to be performed when the ``condition`` is TRUE.",
  identifier: "Action_3",
});

const TransitionEvent = Schema.Struct({
  Actions: Schema.optionalKey(
    Schema.Array(Action_3).annotate({
      description: "The actions to be performed.",
    }),
  ),
  Condition: Schema.String.annotate({
    description:
      "Required. A Boolean expression that when TRUE causes the actions to be performed and the ``nextState`` to be entered.",
  }).check(Schema.isMaxCodePoints(512)),
  EventName: Schema.String.annotate({
    description: "The name of the transition event.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  NextState: Schema.String.annotate({
    description: "The next state to enter.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({
  description:
    "Specifies the actions performed and the next state entered when a ``condition`` evaluates to TRUE.",
  identifier: "TransitionEvent",
});

const OnInput = Schema.Struct({
  Events: Schema.optionalKey(
    Schema.Array(Event_2).annotate({
      description:
        "Specifies the actions performed when the ``condition`` evaluates to TRUE.",
    }),
  ),
  TransitionEvents: Schema.optionalKey(
    Schema.Array(TransitionEvent).annotate({
      description:
        "Specifies the actions performed, and the next state entered, when a ``condition`` evaluates to TRUE.",
    }),
  ),
}).annotate({
  description:
    "Specifies the actions performed when the ``condition`` evaluates to TRUE.",
  identifier: "OnInput",
});

const State = Schema.Struct({
  OnEnter: Schema.optionalKey(OnEnter),
  OnExit: Schema.optionalKey(OnExit),
  OnInput: Schema.optionalKey(OnInput),
  StateName: Schema.String.annotate({
    description: "The name of the state.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({
  description: "Information that defines a state of a detector.",
  identifier: "State",
});

const DetectorModelDefinition = Schema.Struct({
  InitialStateName: Schema.String.annotate({
    description:
      "The state that is entered at the creation of each detector (instance).",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  States: Schema.Array(State)
    .annotate({ description: "Information about the states of the detector." })
    .check(Schema.isMinLength(1)),
}).annotate({
  description: "Information that defines how a detector operates.",
  identifier: "DetectorModelDefinition",
});

const ResourceInputAlternatives = Schema.Literals(["BATCH", "SERIAL"]).annotate(
  {
    description:
      "Information about the order in which events are evaluated and how actions are executed.",
  },
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The tag's key." }),
  Value: Schema.String.annotate({ description: "The tag's value." }),
}).annotate({
  description: "Metadata that can be used to manage the resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag).annotate({
  description:
    "An array of key-value pairs to apply to this resource.\n For more information, see [Tag](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-resource-tags.html).",
});

const Sns_4 = Schema.Struct({
  Payload: Schema.optionalKey(Payload),
  TargetArn: Schema.String.annotate({
    description: "The ARN of the Amazon SNS target where the message is sent.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
}).annotate({
  description: "Information required to publish the Amazon SNS message.",
  identifier: "Sns_4",
});

const Action_4 = Schema.Struct({
  ClearTimer: Schema.optionalKey(ClearTimer),
  DynamoDB: Schema.optionalKey(DynamoDB),
  DynamoDBv2: Schema.optionalKey(DynamoDBv2),
  Firehose: Schema.optionalKey(Firehose),
  IotEvents: Schema.optionalKey(IotEvents),
  IotSiteWise: Schema.optionalKey(IotSiteWise),
  IotTopicPublish: Schema.optionalKey(IotTopicPublish),
  Lambda: Schema.optionalKey(Lambda),
  ResetTimer: Schema.optionalKey(ResetTimer),
  SetTimer: Schema.optionalKey(SetTimer),
  SetVariable: Schema.optionalKey(SetVariable),
  Sns: Schema.optionalKey(Sns_4),
  Sqs: Schema.optionalKey(Sqs),
}).annotate({
  description: "An action to be performed when the ``condition`` is TRUE.",
  identifier: "Action_4",
});

const Event_3 = Schema.Struct({
  Actions: Schema.optionalKey(
    Schema.Array(Action_4).annotate({
      description: "The actions to be performed.",
    }),
  ),
  Condition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The Boolean expression that, when TRUE, causes the ``actions`` to be performed. If not present, the actions are performed (=TRUE). If the expression result is not a Boolean value, the actions are not performed (=FALSE).",
    }).check(Schema.isMaxCodePoints(512)),
  ),
  EventName: Schema.String.annotate({
    description: "The name of the event.",
  }).check(Schema.isMaxCodePoints(128)),
}).annotate({
  description:
    "Specifies the ``actions`` to be performed when the ``condition`` evaluates to TRUE.",
  identifier: "Event_3",
});

const OnEnter_1 = Schema.Struct({
  Events: Schema.optionalKey(
    Schema.Array(Event_3).annotate({
      description:
        "Specifies the actions that are performed when the state is entered and the ``condition`` is ``TRUE``.",
    }),
  ),
}).annotate({
  description:
    "When entering this state, perform these ``actions`` if the ``condition`` is TRUE.",
  identifier: "OnEnter_1",
});

const OnExit_1 = Schema.Struct({
  Events: Schema.optionalKey(
    Schema.Array(Event_3).annotate({
      description:
        "Specifies the ``actions`` that are performed when the state is exited and the ``condition`` is ``TRUE``.",
    }),
  ),
}).annotate({
  description:
    "When exiting this state, perform these ``actions`` if the specified ``condition`` is ``TRUE``.",
  identifier: "OnExit_1",
});

const TransitionEvent_1 = Schema.Struct({
  Actions: Schema.optionalKey(
    Schema.Array(Action_4).annotate({
      description: "The actions to be performed.",
    }),
  ),
  Condition: Schema.String.annotate({
    description:
      "Required. A Boolean expression that when TRUE causes the actions to be performed and the ``nextState`` to be entered.",
  }).check(Schema.isMaxCodePoints(512)),
  EventName: Schema.String.annotate({
    description: "The name of the transition event.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  NextState: Schema.String.annotate({
    description: "The next state to enter.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({
  description:
    "Specifies the actions performed and the next state entered when a ``condition`` evaluates to TRUE.",
  identifier: "TransitionEvent_1",
});

const OnInput_1 = Schema.Struct({
  Events: Schema.optionalKey(
    Schema.Array(Event_3).annotate({
      description:
        "Specifies the actions performed when the ``condition`` evaluates to TRUE.",
    }),
  ),
  TransitionEvents: Schema.optionalKey(
    Schema.Array(TransitionEvent_1).annotate({
      description:
        "Specifies the actions performed, and the next state entered, when a ``condition`` evaluates to TRUE.",
    }),
  ),
}).annotate({
  description:
    "Specifies the actions performed when the ``condition`` evaluates to TRUE.",
  identifier: "OnInput_1",
});

const State_1 = Schema.Struct({
  OnEnter: Schema.optionalKey(OnEnter_1),
  OnExit: Schema.optionalKey(OnExit_1),
  OnInput: Schema.optionalKey(OnInput_1),
  StateName: Schema.String.annotate({
    description: "The name of the state.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({
  description: "Information that defines a state of a detector.",
  identifier: "State_1",
});

const DetectorModelDefinition_1 = Schema.Struct({
  InitialStateName: Schema.String.annotate({
    description:
      "The state that is entered at the creation of each detector (instance).",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  States: Schema.Array(State_1)
    .annotate({ description: "Information about the states of the detector." })
    .check(Schema.isMinLength(1)),
}).annotate({
  description: "Information that defines how a detector operates.",
  identifier: "DetectorModelDefinition_1",
});

export type AWSDetectorModelProps = typeof AWSDetectorModelPropsSchema.Type;

export const AWSDetectorModelResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iotevents",
    resource: "detectormodel",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DetectorModelName"], ["Key"]],
    },
    primaryIdentifier: ["/properties/DetectorModelName"],
  });

export const AWSDetectorModelPropsSchema = annotateResourceSchema(
  Schema.Struct({
    DetectorModelDefinition: DetectorModelDefinition,
    DetectorModelDescription: Schema.optionalKey(
      Schema.String.annotate({
        description: "A brief description of the detector model.",
      }).check(Schema.isMaxCodePoints(1024)),
    ),
    DetectorModelName: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name of the detector model.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        resourcePattern_3,
      ),
    ),
    EvaluationMethod: Schema.optionalKey(ResourceInputAlternatives),
    Key: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The value used to identify a detector instance. When a device or system sends input, a new detector instance with a unique key value is created. ITE can continue to route input to its corresponding detector instance based on this identifying information.\n This parameter uses a JSON-path expression to select the attribute-value pair in the message payload that is used for identification. To route the message to the correct detector instance, the device must send a message payload that contains the same attribute-value.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        resourcePattern_4,
      ),
    ),
    RoleArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("role"),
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
        description:
          "The ARN of the role that grants permission to ITE to perform its operations.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
    ]),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSDetectorModelResourceSchema,
);

export type AWSDetectorModelOutputs = typeof AWSDetectorModelOutputsSchema.Type;

export const AWSDetectorModelOutputsSchema = Schema.Struct({
  DetectorModelName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the detector model.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
});

export type AWSDetectorModelRequest = typeof AWSDetectorModelRequestSchema.Type;

export const AWSDetectorModelRequestSchema = Schema.Struct({
  DetectorModelDefinition: DetectorModelDefinition_1,
  DetectorModelDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: "A brief description of the detector model.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  DetectorModelName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the detector model.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
  EvaluationMethod: Schema.optionalKey(ResourceInputAlternatives),
  Key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value used to identify a detector instance. When a device or system sends input, a new detector instance with a unique key value is created. ITE can continue to route input to its corresponding detector instance based on this identifying information.\n This parameter uses a JSON-path expression to select the attribute-value pair in the message payload that is used for identification. To route the message to the correct detector instance, the device must send a message payload that contains the same attribute-value.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_4,
    ),
  ),
  RoleArn: Schema.String.annotate({
    description:
      "The ARN of the role that grants permission to ITE to perform its operations.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSDetectorModelResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDetectorModelResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotevents"),
  resource: Schema.tag("detectormodel"),
});

/**
 * The AWSDetectorModelResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDetectorModelResource<
  Props = AWSDetectorModelProps,
> extends ResourceDeclaration<
  typeof AWSDetectorModelResourceTypeSchema.Type,
  Props
> {
  /**
   * The DetectorModelName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DetectorModelName() {
    return this.readOutput(
      "DetectorModelName",
      Schema.requiredKey(
        AWSDetectorModelOutputsSchema.fields.DetectorModelName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDetectorModelOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDetectorModelOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDetectorModelDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDetectorModelDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDetectorModelResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDetectorModelResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDetectorModelResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDetectorModelResource(fields);
}

/**
 * The AWSDetectorModel function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDetectorModel = Effect.fn("AWSDetectorModel")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDetectorModelProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDetectorModelPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDetectorModelResourceTypeSchema,
      {
        propsSchema: AWSDetectorModelPropsSchema,
        requestSchema: AWSDetectorModelRequestSchema,
        outputsSchema: AWSDetectorModelOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDetectorModelResource =
      createAWSDetectorModelDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
