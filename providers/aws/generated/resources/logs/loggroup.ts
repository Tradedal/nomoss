// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[.\\-_/#A-Za-z0-9]{1,512}$", "u"),
);
const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9-]+:kms:[a-z0-9-]+:\\d{12}:(key|alias)\\/.+$",
    "u",
  ),
);
type ResourceInputAlternatives = "STANDARD" | "INFREQUENT_ACCESS" | "DELIVERY";
const ResourceInputAlternatives = Schema.Literals([
  "STANDARD",
  "INFREQUENT_ACCESS",
  "DELIVERY",
]).annotate({
  description:
    "Specifies the log group class for this log group. There are two classes:\n  +  The ``Standard`` log class supports all CWL features.\n  +  The ``Infrequent Access`` log class supports a subset of CWL features and incurs lower costs.\n  \n For details about the features supported by each class, see [Log classes](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatch_Logs_Log_Classes.html)",
});
type ResourceInputAlternatives_1 =
  | 1
  | 3
  | 5
  | 7
  | 14
  | 30
  | 60
  | 90
  | 120
  | 150
  | 180
  | 365
  | 400
  | 545
  | 731
  | 1096
  | 1827
  | 2192
  | 2557
  | 2922
  | 3288
  | 3653;
const ResourceInputAlternatives_1 = Schema.Literals([
  1, 3, 5, 7, 14, 30, 60, 90, 120, 150, 180, 365, 400, 545, 731, 1096, 1827,
  2192, 2557, 2922, 3288, 3653,
]).annotate({
  description:
    "The number of days to retain the log events in the specified log group. Possible values are: 1, 3, 5, 7, 14, 30, 60, 90, 120, 150, 180, 365, 400, 545, 731, 1096, 1827, 2192, 2557, 2922, 3288, and 3653.\n To set a log group so that its log events do not expire, do not specify this property.",
});
interface Tag {
  readonly Key: string;
  readonly Value: string;
}
const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  Value: Schema.String.annotate({
    description: "The value of this key-value pair.",
  })
    .check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
}).annotate({
  description: "The value of this key-value pair.",
  identifier: "Tag",
});
type ResourceInputItems = globalThis.ReadonlyArray<Tag>;
const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description:
      "An array of key-value pairs to apply to the log group.\n For more information, see [Tag](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-resource-tags.html).",
  })
  .check(
    Schema.isUnique().annotate({ expected: "an array with unique items" }),
  );
export interface AWSLogGroupProps {
  readonly LogGroupName?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "function";
      }>
    | string;
  readonly KmsKeyId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "kms";
        readonly resource: "key";
      }>
    | string;
  readonly DataProtectionPolicy?: {
    readonly [x: string]: ResourceInputJson;
  };
  readonly FieldIndexPolicies?: globalThis.ReadonlyArray<{
    readonly [x: string]: ResourceInputJson;
  }>;
  readonly LogGroupClass?: ResourceInputAlternatives;
  readonly RetentionInDays?: ResourceInputAlternatives_1;
  readonly Tags?: ResourceInputItems;
  readonly ResourcePolicyDocument?: {
    readonly [x: string]: ResourceInputJson;
  };
  readonly DeletionProtectionEnabled?: boolean;
  readonly BearerTokenAuthenticationEnabled?: boolean;
}
export const AWSLogGroupResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "logs",
  resource: "loggroup",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["LogGroupName"]],
  },
  primaryIdentifier: ["/properties/LogGroupName"],
});
export const AWSLogGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    LogGroupName: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("lambda"),
              resource: Schema.Literal("function"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["FunctionName"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "The name of the log group. If you don't specify a name, CFNlong generates a unique ID for the log group.",
        })
          .check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          )
          .check(
            Schema.isMaxCodePoints(512).annotate({
              expected: "a string with at most 512 code points",
            }),
          )
          .check(
            resourcePattern_1.annotate({
              expected:
                "a string matching the RegExp ^[.\\-_/#A-Za-z0-9]{1,512}$",
            }),
          ),
      ]),
    ),
    KmsKeyId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("kms"),
              resource: Schema.Literal("key"),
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
            "The Amazon Resource Name (ARN) of the KMS key to use when encrypting log data.\n To associate an KMS key with the log group, specify the ARN of that KMS key here. If you do so, ingested data is encrypted using this key. This association is stored as long as the data encrypted with the KMS key is still within CWL. This enables CWL to decrypt this data whenever it is requested.\n If you attempt to associate a KMS key with the log group but the KMS key doesn't exist or is deactivated, you will receive an ``InvalidParameterException`` error.\n Log group data is always encrypted in CWL. If you omit this key, the encryption does not use KMS. For more information, see [Encrypt log data in using](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/encrypt-log-data-kms.html)",
        })
          .check(
            Schema.isMaxCodePoints(256).annotate({
              expected: "a string with at most 256 code points",
            }),
          )
          .check(
            resourcePattern_2.annotate({
              expected:
                "a string matching the RegExp ^arn:[a-z0-9-]+:kms:[a-z0-9-]+:\\d{12}:(key|alias)\\/.+$",
            }),
          ),
      ]),
    ),
    DataProtectionPolicy: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description:
          "Creates a data protection policy and assigns it to the log group. A data protection policy can help safeguard sensitive data that's ingested by the log group by auditing and masking the sensitive log data. When a user who does not have permission to view masked data views a log event that includes masked data, the sensitive data is replaced by asterisks.",
      }),
    ),
    FieldIndexPolicies: Schema.optionalKey(
      Schema.Array(
        Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
          description: "Index policy for log group in JSON format",
        }),
      )
        .annotate({
          description:
            "Creates or updates a *field index policy* for the specified log group. Only log groups in the Standard log class support field index policies. For more information about log classes, see [Log classes](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatch_Logs_Log_Classes.html).\n You can use field index policies to create *field indexes* on fields found in log events in the log group. Creating field indexes lowers the costs for CWL Insights queries that reference those field indexes, because these queries attempt to skip the processing of log events that are known to not match the indexed field. Good fields to index are fields that you often need to query for and fields that have high cardinality of values Common examples of indexes include request ID, session ID, userID, and instance IDs. For more information, see [Create field indexes to improve query performance and reduce costs](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatchLogs-Field-Indexing.html).\n Currently, this array supports only one field index policy object.",
        })
        .check(
          Schema.isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
    ),
    LogGroupClass: Schema.optionalKey(ResourceInputAlternatives),
    RetentionInDays: Schema.optionalKey(ResourceInputAlternatives_1),
    Tags: Schema.optionalKey(ResourceInputItems),
    ResourcePolicyDocument: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description:
          "Creates or updates a resource policy for the specified log group that allows other services to put log events to this account. A LogGroup can have 1 resource policy.",
      }),
    ),
    DeletionProtectionEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether deletion protection is enabled for this log group. When enabled, deletion protection blocks all deletion operations until it is explicitly disabled.",
      }),
    ),
    BearerTokenAuthenticationEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether bearer token authentication is enabled for this log group. When enabled, bearer token authentication is allowed on operations until it is explicitly disabled.",
      }),
    ),
  }),
  AWSLogGroupResourceSchema,
);
export interface AWSLogGroupOutputs {
  readonly Arn?: string;
  readonly LogGroupName?: string;
}
export const AWSLogGroupOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  LogGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the log group. If you don't specify a name, CFNlong generates a unique ID for the log group.",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        resourcePattern_1.annotate({
          expected: "a string matching the RegExp ^[.\\-_/#A-Za-z0-9]{1,512}$",
        }),
      ),
  ),
});
export interface AWSLogGroupRequest {
  readonly LogGroupName?: string;
  readonly KmsKeyId?: string;
  readonly DataProtectionPolicy?: {
    readonly [x: string]: Schema.Json;
  };
  readonly FieldIndexPolicies?: globalThis.ReadonlyArray<{
    readonly [x: string]: Schema.Json;
  }>;
  readonly LogGroupClass?: ResourceInputAlternatives;
  readonly RetentionInDays?: ResourceInputAlternatives_1;
  readonly Tags?: ResourceInputItems;
  readonly ResourcePolicyDocument?: {
    readonly [x: string]: Schema.Json;
  };
  readonly DeletionProtectionEnabled?: boolean;
  readonly BearerTokenAuthenticationEnabled?: boolean;
}
export const AWSLogGroupRequestSchema = Schema.Struct({
  LogGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the log group. If you don't specify a name, CFNlong generates a unique ID for the log group.",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        resourcePattern_1.annotate({
          expected: "a string matching the RegExp ^[.\\-_/#A-Za-z0-9]{1,512}$",
        }),
      ),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the KMS key to use when encrypting log data.\n To associate an KMS key with the log group, specify the ARN of that KMS key here. If you do so, ingested data is encrypted using this key. This association is stored as long as the data encrypted with the KMS key is still within CWL. This enables CWL to decrypt this data whenever it is requested.\n If you attempt to associate a KMS key with the log group but the KMS key doesn't exist or is deactivated, you will receive an ``InvalidParameterException`` error.\n Log group data is always encrypted in CWL. If you omit this key, the encryption does not use KMS. For more information, see [Encrypt log data in using](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/encrypt-log-data-kms.html)",
    })
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        resourcePattern_2.annotate({
          expected:
            "a string matching the RegExp ^arn:[a-z0-9-]+:kms:[a-z0-9-]+:\\d{12}:(key|alias)\\/.+$",
        }),
      ),
  ),
  DataProtectionPolicy: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "Creates a data protection policy and assigns it to the log group. A data protection policy can help safeguard sensitive data that's ingested by the log group by auditing and masking the sensitive log data. When a user who does not have permission to view masked data views a log event that includes masked data, the sensitive data is replaced by asterisks.",
    }),
  ),
  FieldIndexPolicies: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({ description: "Index policy for log group in JSON format" }),
    )
      .annotate({
        description:
          "Creates or updates a *field index policy* for the specified log group. Only log groups in the Standard log class support field index policies. For more information about log classes, see [Log classes](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatch_Logs_Log_Classes.html).\n You can use field index policies to create *field indexes* on fields found in log events in the log group. Creating field indexes lowers the costs for CWL Insights queries that reference those field indexes, because these queries attempt to skip the processing of log events that are known to not match the indexed field. Good fields to index are fields that you often need to query for and fields that have high cardinality of values Common examples of indexes include request ID, session ID, userID, and instance IDs. For more information, see [Create field indexes to improve query performance and reduce costs](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatchLogs-Field-Indexing.html).\n Currently, this array supports only one field index policy object.",
      })
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  LogGroupClass: Schema.optionalKey(ResourceInputAlternatives),
  RetentionInDays: Schema.optionalKey(ResourceInputAlternatives_1),
  Tags: Schema.optionalKey(ResourceInputItems),
  ResourcePolicyDocument: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "Creates or updates a resource policy for the specified log group that allows other services to put log events to this account. A LogGroup can have 1 resource policy.",
    }),
  ),
  DeletionProtectionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether deletion protection is enabled for this log group. When enabled, deletion protection blocks all deletion operations until it is explicitly disabled.",
    }),
  ),
  BearerTokenAuthenticationEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether bearer token authentication is enabled for this log group. When enabled, bearer token authentication is allowed on operations until it is explicitly disabled.",
    }),
  ),
});
/**
 * The AWSLogGroupRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSLogGroupRelationshipIssues = [];
export const AWSLogGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("logs"),
  resource: Schema.Literal("loggroup"),
});
/**
 * The AWSLogGroupResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSLogGroupResource<
  Props = AWSLogGroupProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "logs";
  readonly resource: "loggroup";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "logs",
        resource: "loggroup",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Arn(): Required<AWSLogGroupOutputs>["Arn"] {
    const value: Required<AWSLogGroupOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSLogGroupOutputsSchema.fields.Arn),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get LogGroupName(): Required<AWSLogGroupOutputs>["LogGroupName"] {
    const value: Required<AWSLogGroupOutputs>["LogGroupName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "LogGroupName",
        Schema.requiredKey(AWSLogGroupOutputsSchema.fields.LogGroupName),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSLogGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSLogGroupOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSLogGroupDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLogGroupResource<Props> {
  const resource: AWSLogGroupResource<Props> = new AWSLogGroupResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}
/**
 * The AWSLogGroup resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSLogGroup = Effect.fn("AWSLogGroup")(function* (input: {
  logicalId: string;
  props: AWSLogGroupProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSLogGroupPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSLogGroupResourceTypeSchema, {
    propsSchema: AWSLogGroupPropsSchema,
    requestSchema: AWSLogGroupRequestSchema,
    outputsSchema: AWSLogGroupOutputsSchema,
    props,
  });
  const resource: AWSLogGroupResource = createAWSLogGroupDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
