// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  isUnique as Schema_isUnique,
  Json as Schema_Json,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-cn|-us-gov)?:ssm-contacts:[a-z0-9-]*:([0-9]{12}):contact\\/[a-z0-9_-]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?!aws:)[A-Za-z0-9 _=@:.+-/]+$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9 _=@:.+-/]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^related-item\\/(ANALYSIS|INCIDENT|METRIC|PARENT|ATTACHMENT|OTHER|AUTOMATION|INVOLVED_RESOURCE|TASK)\\/([0-9]|[A-F]){32}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-cn|-us-gov)?:iam::([0-9]{12})?:role\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,128}$", "u")),
);

export const BatchGetIncidentFindingsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      incidentRecordArn: Schema_String.check(
        Schema_isMaxCodePoints(1000),
        schemaPattern,
      ),
      findingIds: Schema_Array(
        Schema_String.check(Schema_isMaxCodePoints(128)),
      ).check(Schema_isMinLength(0), Schema_isMaxLength(20)),
    }),
);

export type BatchGetIncidentFindingsInput =
  typeof BatchGetIncidentFindingsInput.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const CreateReplicationSetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(Schema_isMaxCodePoints(1000), schemaPattern),
    }),
  );

export type CreateReplicationSetResponseContent =
  typeof CreateReplicationSetResponseContent.Type;

export const CreateResponsePlanResponseContent =
  CreateReplicationSetResponseContent;

export type CreateResponsePlanResponseContent =
  typeof CreateResponsePlanResponseContent.Type;

export const CreateTimelineEventResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      incidentRecordArn: Schema_String.check(
        Schema_isMaxCodePoints(1000),
        schemaPattern,
      ),
      eventId: Schema_String.check(Schema_isMaxCodePoints(50)),
    }),
  );

export type CreateTimelineEventResponseContent =
  typeof CreateTimelineEventResponseContent.Type;

export const DeleteIncidentRecordInput = CreateReplicationSetResponseContent;

export type DeleteIncidentRecordInput = typeof DeleteIncidentRecordInput.Type;

export const DeleteReplicationSetInput = CreateReplicationSetResponseContent;

export type DeleteReplicationSetInput = typeof DeleteReplicationSetInput.Type;

export const DeleteResourcePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMaxCodePoints(1000),
      schemaPattern,
    ),
    policyId: Schema_String.check(Schema_isMaxCodePoints(256)),
  }),
);

export type DeleteResourcePolicyInput = typeof DeleteResourcePolicyInput.Type;

export const DeleteResponsePlanInput = CreateReplicationSetResponseContent;

export type DeleteResponsePlanInput = typeof DeleteResponsePlanInput.Type;

export const DeleteTimelineEventInput = CreateTimelineEventResponseContent;

export type DeleteTimelineEventInput = typeof DeleteTimelineEventInput.Type;

export const GetIncidentRecordInput = CreateReplicationSetResponseContent;

export type GetIncidentRecordInput = typeof GetIncidentRecordInput.Type;

export const GetReplicationSetInput = CreateReplicationSetResponseContent;

export type GetReplicationSetInput = typeof GetReplicationSetInput.Type;

export const GetResourcePoliciesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMaxCodePoints(1000),
      schemaPattern,
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2000))),
    ),
  }),
);

export type GetResourcePoliciesInput = typeof GetResourcePoliciesInput.Type;

export const GetResponsePlanInput = CreateReplicationSetResponseContent;

export type GetResponsePlanInput = typeof GetResponsePlanInput.Type;

export const GetTimelineEventInput = CreateTimelineEventResponseContent;

export type GetTimelineEventInput = typeof GetTimelineEventInput.Type;

export const ListIncidentFindingsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    incidentRecordArn: Schema_String.check(
      Schema_isMaxCodePoints(1000),
      schemaPattern,
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2000))),
    ),
  }),
);

export type ListIncidentFindingsInput = typeof ListIncidentFindingsInput.Type;

export const ListRelatedItemsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    incidentRecordArn: Schema_String.check(
      Schema_isMaxCodePoints(1000),
      schemaPattern,
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2000))),
    ),
  }),
);

export type ListRelatedItemsInput = typeof ListRelatedItemsInput.Type;

export const ListReplicationSetsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2000))),
    ),
  }),
);

export type ListReplicationSetsInput = typeof ListReplicationSetsInput.Type;

export const ListReplicationSetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      replicationSetArns: Schema_Array(
        Schema_String.check(Schema_isMaxCodePoints(1000), schemaPattern),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(2000)),
        ),
      ),
    }),
  );

export type ListReplicationSetsResponseContent =
  typeof ListReplicationSetsResponseContent.Type;

export const ListResponsePlansInput = ListReplicationSetsInput;

export type ListResponsePlansInput = typeof ListResponsePlansInput.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutResourcePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMaxCodePoints(1000),
      schemaPattern,
    ),
    policy: Schema_String.check(Schema_isMaxCodePoints(4000)),
  }),
);

export type PutResourcePolicyInput = typeof PutResourcePolicyInput.Type;

export const PutResourcePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      policyId: Schema_String.check(Schema_isMaxCodePoints(256)),
    }),
  );

export type PutResourcePolicyResponseContent =
  typeof PutResourcePolicyResponseContent.Type;

export const StartIncidentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      incidentRecordArn: Schema_String.check(
        Schema_isMaxCodePoints(1000),
        schemaPattern,
      ),
    }),
);

export type StartIncidentResponseContent =
  typeof StartIncidentResponseContent.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_4,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateDeletionProtectionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_String.check(Schema_isMaxCodePoints(1000), schemaPattern),
      deletionProtected: Schema_Boolean,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(128)),
        ),
      ),
    }),
);

export type UpdateDeletionProtectionInput =
  typeof UpdateDeletionProtectionInput.Type;

export const BatchGetIncidentFindingsError = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      findingId: Schema_String.check(Schema_isMaxCodePoints(128)),
      code: Schema_String,
      message: Schema_String,
    }).annotate({ identifier: "BatchGetIncidentFindingsError" }),
);

export type BatchGetIncidentFindingsError =
  typeof BatchGetIncidentFindingsError.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const ServiceCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServiceCode" }),
);

export type ServiceCode = typeof ServiceCode.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_5),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_4,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const EventReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        resource: Schema_String.check(
          Schema_isMaxCodePoints(1000),
          schemaPattern,
        ),
      }).annotate({ title: "resource" }),
      Schema_Struct({
        relatedItemId: Schema_String.check(
          Schema_isMaxCodePoints(200),
          schemaPattern_6,
        ),
      }).annotate({ title: "relatedItemId" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EventReference" }),
);

export type EventReference = typeof EventReference.Type;

export const ResourcePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyDocument: Schema_String.check(Schema_isMaxCodePoints(4000)),
    policyId: Schema_String.check(Schema_isMaxCodePoints(256)),
    ramResourceShareRegion: Schema_String,
  }).annotate({ identifier: "ResourcePolicy" }),
);

export type ResourcePolicy = typeof ResourcePolicy.Type;

export const FindingSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(Schema_isMaxCodePoints(128)),
    lastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "FindingSummary" }),
);

export type FindingSummary = typeof FindingSummary.Type;

export const ResponsePlanSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(Schema_isMaxCodePoints(1000), schemaPattern),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern_2,
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(200))),
    ),
  }).annotate({ identifier: "ResponsePlanSummary" }),
);

export type ResponsePlanSummary = typeof ResponsePlanSummary.Type;

export const TimelineEventSort = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TimelineEventSort" }),
);

export type TimelineEventSort = typeof TimelineEventSort.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof SortOrder.Type;

export const TriggerDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    source: Schema_String.check(Schema_isMaxCodePoints(50)),
    triggerArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(1000), schemaPattern),
      ),
    ),
    timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    rawData: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(10000)),
      ),
    ),
  }).annotate({ identifier: "TriggerDetails" }),
);

export type TriggerDetails = typeof TriggerDetails.Type;

export const IncidentRecordStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IncidentRecordStatus" }),
);

export type IncidentRecordStatus = typeof IncidentRecordStatus.Type;

export const NotificationTargetItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        snsTopicArn: Schema_String.check(
          Schema_isMaxCodePoints(1000),
          schemaPattern,
        ),
      }).annotate({ title: "snsTopicArn" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "NotificationTargetItem" }),
);

export type NotificationTargetItem = typeof NotificationTargetItem.Type;

export const TagMapUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_5),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_4,
      ),
    ).annotate({
      identifier: "TagMapUpdate",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMapUpdate = typeof TagMapUpdate.Type;

export const RegionMapInputValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sseKmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2048))),
    ),
  }).annotate({ identifier: "RegionMapInputValue" }),
);

export type RegionMapInputValue = typeof RegionMapInputValue.Type;

export const EmptyChatChannel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "EmptyChatChannel" }),
);

export type EmptyChatChannel = typeof EmptyChatChannel.Type;

export const AutomationExecution = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        ssmExecutionArn: Schema_String.check(
          Schema_isMaxCodePoints(1000),
          schemaPattern,
        ),
      }).annotate({ title: "ssmExecutionArn" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AutomationExecution" }),
);

export type AutomationExecution = typeof AutomationExecution.Type;

export const IncidentRecordSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    createdBy: Schema_String.check(Schema_isMaxCodePoints(1000), schemaPattern),
    invokedBy: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(1000))),
    ),
    resourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(1000), schemaPattern),
      ),
    ),
    source: Schema_String.check(Schema_isMaxCodePoints(50)),
  }).annotate({ identifier: "IncidentRecordSource" }),
);

export type IncidentRecordSource = typeof IncidentRecordSource.Type;

export const ReplicationSetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReplicationSetStatus" }),
);

export type ReplicationSetStatus = typeof ReplicationSetStatus.Type;

export const AddRegionAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    regionName: Schema_String.check(Schema_isMaxCodePoints(20)),
    sseKmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2048))),
    ),
  }).annotate({ identifier: "AddRegionAction" }),
);

export type AddRegionAction = typeof AddRegionAction.Type;

export const DeleteRegionAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    regionName: Schema_String.check(Schema_isMaxCodePoints(20)),
  }).annotate({ identifier: "DeleteRegionAction" }),
);

export type DeleteRegionAction = typeof DeleteRegionAction.Type;

export const CodeDeployDeployment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    deploymentGroupArn: Schema_String.check(
      Schema_isMaxCodePoints(1000),
      schemaPattern,
    ),
    deploymentId: Schema_String.check(Schema_isMaxCodePoints(128)),
  }).annotate({ identifier: "CodeDeployDeployment" }),
);

export type CodeDeployDeployment = typeof CodeDeployDeployment.Type;

export const CloudFormationStackUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    stackArn: Schema_String.check(Schema_isMaxCodePoints(1000), schemaPattern),
  }).annotate({ identifier: "CloudFormationStackUpdate" }),
);

export type CloudFormationStackUpdate = typeof CloudFormationStackUpdate.Type;

export const SsmTargetAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SsmTargetAccount" }),
);

export type SsmTargetAccount = typeof SsmTargetAccount.Type;

export const SsmParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
      ),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(50)),
    ).annotate({
      identifier: "SsmParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SsmParameters = typeof SsmParameters.Type;

export const PagerDutyIncidentConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      serviceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(200),
      ),
    }).annotate({ identifier: "PagerDutyIncidentConfiguration" }),
);

export type PagerDutyIncidentConfiguration =
  typeof PagerDutyIncidentConfiguration.Type;

export const AttributeValueList = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        stringValues: Schema_Array(
          Schema_String.check(Schema_isMaxCodePoints(1000)),
        ).check(Schema_isMaxLength(100)),
      }).annotate({ title: "stringValues" }),
      Schema_Struct({
        integerValues: Schema_Array(
          Schema_Number.check(Schema_isFinite()),
        ).check(Schema_isMaxLength(100)),
      }).annotate({ title: "integerValues" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AttributeValueList" }),
);

export type AttributeValueList = typeof AttributeValueList.Type;

export const ItemType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ItemType" }),
);

export type ItemType = typeof ItemType.Type;

export const RegionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RegionStatus" }),
);

export type RegionStatus = typeof RegionStatus.Type;

export const PagerDutyIncidentDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
    autoResolve: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    secretId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
  }).annotate({ identifier: "PagerDutyIncidentDetail" }),
);

export type PagerDutyIncidentDetail = typeof PagerDutyIncidentDetail.Type;

export const VariableType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VariableType" }),
);

export type VariableType = typeof VariableType.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceIdentifier: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    resourceType: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceIdentifier: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    resourceType: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
    retryAfter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    serviceCode: ServiceCode,
    quotaCode: Schema_String,
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
      resourceIdentifier: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      resourceType: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
      serviceCode: ServiceCode,
      quotaCode: Schema_String,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: TagMap,
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateTimelineEventInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(128))),
    ),
    incidentRecordArn: Schema_String.check(
      Schema_isMaxCodePoints(1000),
      schemaPattern,
    ),
    eventTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    eventType: Schema_String.check(Schema_isMaxCodePoints(100)),
    eventData: Schema_String.check(Schema_isMaxCodePoints(12000)),
    eventReferences: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(EventReference).check(Schema_isMaxLength(10)),
      ),
    ),
  }),
);

export type CreateTimelineEventInput = typeof CreateTimelineEventInput.Type;

export const UpdateTimelineEventInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(128))),
    ),
    incidentRecordArn: Schema_String.check(
      Schema_isMaxCodePoints(1000),
      schemaPattern,
    ),
    eventId: Schema_String.check(Schema_isMaxCodePoints(50)),
    eventTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    eventType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(100))),
    ),
    eventData: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(12000)),
      ),
    ),
    eventReferences: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(EventReference).check(Schema_isMaxLength(10)),
      ),
    ),
  }),
);

export type UpdateTimelineEventInput = typeof UpdateTimelineEventInput.Type;

export const TimelineEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    incidentRecordArn: Schema_String.check(
      Schema_isMaxCodePoints(1000),
      schemaPattern,
    ),
    eventId: Schema_String.check(Schema_isMaxCodePoints(50)),
    eventTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    eventUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    eventType: Schema_String.check(Schema_isMaxCodePoints(100)),
    eventData: Schema_String.check(Schema_isMaxCodePoints(12000)),
    eventReferences: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(EventReference).check(Schema_isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "TimelineEvent" }),
);

export type TimelineEvent = typeof TimelineEvent.Type;

export const EventSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    incidentRecordArn: Schema_String.check(
      Schema_isMaxCodePoints(1000),
      schemaPattern,
    ),
    eventId: Schema_String.check(Schema_isMaxCodePoints(50)),
    eventTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    eventUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    eventType: Schema_String.check(Schema_isMaxCodePoints(100)),
    eventReferences: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(EventReference).check(Schema_isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "EventSummary" }),
);

export type EventSummary = typeof EventSummary.Type;

export const GetResourcePoliciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourcePolicies: Schema_Array(ResourcePolicy).check(
        Schema_isMaxLength(100),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(2000)),
        ),
      ),
    }),
  );

export type GetResourcePoliciesResponseContent =
  typeof GetResourcePoliciesResponseContent.Type;

export const ListIncidentFindingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      findings: Schema_Array(FindingSummary).check(Schema_isMaxLength(100)),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(2000)),
        ),
      ),
    }),
  );

export type ListIncidentFindingsResponseContent =
  typeof ListIncidentFindingsResponseContent.Type;

export const ListResponsePlansResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      responsePlanSummaries: Schema_Array(ResponsePlanSummary).check(
        Schema_isMaxLength(100),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(2000)),
        ),
      ),
    }),
  );

export type ListResponsePlansResponseContent =
  typeof ListResponsePlansResponseContent.Type;

export const IncidentTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    title: Schema_String.check(Schema_isMaxCodePoints(200)),
    impact: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(5).annotate({
        expected: "a value less than or equal to 5",
      }),
    ),
    summary: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(8000))),
    ),
    dedupeString: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(1000))),
    ),
    notificationTargets: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(NotificationTargetItem).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    incidentTags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "IncidentTemplate" }),
);

export type IncidentTemplate = typeof IncidentTemplate.Type;

export const RegionMapInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, RegionMapInputValue).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(3).annotate({
      expected: "a value with at most 3 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMaxCodePoints(20)),
    ).annotate({
      identifier: "RegionMapInput",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RegionMapInput = typeof RegionMapInput.Type;

export const ChatChannel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        empty: EmptyChatChannel,
      }).annotate({ title: "empty" }),
      Schema_Struct({
        chatbotSns: Schema_Array(
          Schema_String.check(Schema_isMaxCodePoints(1000)),
        ).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      }).annotate({ title: "chatbotSns" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ChatChannel" }),
);

export type ChatChannel = typeof ChatChannel.Type;

export const IncidentRecordSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(Schema_isMaxCodePoints(1000), schemaPattern),
    title: Schema_String.check(Schema_isMaxCodePoints(200)),
    status: IncidentRecordStatus,
    impact: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(5).annotate({
        expected: "a value less than or equal to 5",
      }),
    ),
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    resolvedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    incidentRecordSource: IncidentRecordSource,
  }).annotate({ identifier: "IncidentRecordSummary" }),
);

export type IncidentRecordSummary = typeof IncidentRecordSummary.Type;

export const UpdateReplicationSetAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        addRegionAction: AddRegionAction,
      }).annotate({ title: "addRegionAction" }),
      Schema_Struct({
        deleteRegionAction: DeleteRegionAction,
      }).annotate({ title: "deleteRegionAction" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "UpdateReplicationSetAction" }),
);

export type UpdateReplicationSetAction = typeof UpdateReplicationSetAction.Type;

export const FindingDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        codeDeployDeployment: CodeDeployDeployment,
      }).annotate({ title: "codeDeployDeployment" }),
      Schema_Struct({
        cloudFormationStackUpdate: CloudFormationStackUpdate,
      }).annotate({ title: "cloudFormationStackUpdate" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FindingDetails" }),
);

export type FindingDetails = typeof FindingDetails.Type;

export const PagerDutyConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
    ),
    secretId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
    ),
    pagerDutyIncidentConfiguration: PagerDutyIncidentConfiguration,
  }).annotate({ identifier: "PagerDutyConfiguration" }),
);

export type PagerDutyConfiguration = typeof PagerDutyConfiguration.Type;

export const Condition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        before: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "before" }),
      Schema_Struct({
        after: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "after" }),
      Schema_Struct({
        equals: AttributeValueList,
      }).annotate({ title: "equals" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Condition" }),
);

export type Condition = typeof Condition.Type;

export const RegionInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sseKmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2048))),
    ),
    status: RegionStatus,
    statusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    statusUpdateDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "RegionInfo" }),
);

export type RegionInfo = typeof RegionInfo.Type;

export const ItemValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        arn: Schema_String.check(Schema_isMaxCodePoints(1000), schemaPattern),
      }).annotate({ title: "arn" }),
      Schema_Struct({
        url: Schema_String.check(Schema_isMaxCodePoints(1000)),
      }).annotate({ title: "url" }),
      Schema_Struct({
        metricDefinition: Schema_String.check(Schema_isMaxCodePoints(4000)),
      }).annotate({ title: "metricDefinition" }),
      Schema_Struct({
        pagerDutyIncidentDetail: PagerDutyIncidentDetail,
      }).annotate({ title: "pagerDutyIncidentDetail" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ItemValue" }),
);

export type ItemValue = typeof ItemValue.Type;

export const DynamicSsmParameterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        variable: VariableType,
      }).annotate({ title: "variable" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DynamicSsmParameterValue" }),
);

export type DynamicSsmParameterValue = typeof DynamicSsmParameterValue.Type;

export const GetTimelineEventResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      event: TimelineEvent,
    }),
);

export type GetTimelineEventResponseContent =
  typeof GetTimelineEventResponseContent.Type;

export const ListTimelineEventsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      eventSummaries: Schema_Array(EventSummary).check(Schema_isMaxLength(100)),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(2000)),
        ),
      ),
    }),
  );

export type ListTimelineEventsResponseContent =
  typeof ListTimelineEventsResponseContent.Type;

export const CreateReplicationSetInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    regions: RegionMapInput,
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(128))),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateReplicationSetInput = typeof CreateReplicationSetInput.Type;

export const UpdateIncidentRecordInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(128))),
    ),
    arn: Schema_String.check(Schema_isMaxCodePoints(1000), schemaPattern),
    title: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(200))),
    ),
    summary: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(8000))),
    ),
    impact: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(IncidentRecordStatus)),
    chatChannel: Schema_optionalKey(optionalRestJsonMember(ChatChannel)),
    notificationTargets: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(NotificationTargetItem).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }),
);

export type UpdateIncidentRecordInput = typeof UpdateIncidentRecordInput.Type;

export const IncidentRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(Schema_isMaxCodePoints(1000), schemaPattern),
    title: Schema_String.check(Schema_isMaxCodePoints(200)),
    summary: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(8000))),
    ),
    status: IncidentRecordStatus,
    impact: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(5).annotate({
        expected: "a value less than or equal to 5",
      }),
    ),
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    resolvedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastModifiedBy: Schema_String.check(
      Schema_isMaxCodePoints(1000),
      schemaPattern,
    ),
    automationExecutions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AutomationExecution).check(Schema_isMaxLength(100)),
      ),
    ),
    incidentRecordSource: IncidentRecordSource,
    dedupeString: Schema_String.check(Schema_isMaxCodePoints(1000)),
    chatChannel: Schema_optionalKey(optionalRestJsonMember(ChatChannel)),
    notificationTargets: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(NotificationTargetItem).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }).annotate({ identifier: "IncidentRecord" }),
);

export type IncidentRecord = typeof IncidentRecord.Type;

export const ListIncidentRecordsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      incidentRecordSummaries: Schema_Array(IncidentRecordSummary).check(
        Schema_isMaxLength(100),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(2000)),
        ),
      ),
    }),
  );

export type ListIncidentRecordsResponseContent =
  typeof ListIncidentRecordsResponseContent.Type;

export const UpdateReplicationSetInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(Schema_isMaxCodePoints(1000), schemaPattern),
    actions: Schema_Array(UpdateReplicationSetAction).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(128))),
    ),
  }),
);

export type UpdateReplicationSetInput = typeof UpdateReplicationSetInput.Type;

export const Finding = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(Schema_isMaxCodePoints(128)),
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    details: Schema_optionalKey(optionalRestJsonMember(FindingDetails)),
  }).annotate({ identifier: "Finding" }),
);

export type Finding = typeof Finding.Type;

export const Integration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        pagerDutyConfiguration: PagerDutyConfiguration,
      }).annotate({ title: "pagerDutyConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Integration" }),
);

export type Integration = typeof Integration.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.check(Schema_isMaxCodePoints(50)),
    condition: Condition,
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const RegionInfoMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, RegionInfo).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMaxCodePoints(20)),
    ).annotate({
      identifier: "RegionInfoMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RegionInfoMap = typeof RegionInfoMap.Type;

export const ItemIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: ItemValue,
    type: ItemType,
  }).annotate({ identifier: "ItemIdentifier" }),
);

export type ItemIdentifier = typeof ItemIdentifier.Type;

export const DynamicSsmParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, DynamicSsmParameterValue).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(50)),
    ).annotate({
      identifier: "DynamicSsmParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DynamicSsmParameters = typeof DynamicSsmParameters.Type;

export const GetIncidentRecordResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      incidentRecord: IncidentRecord,
    }),
  );

export type GetIncidentRecordResponseContent =
  typeof GetIncidentRecordResponseContent.Type;

export const BatchGetIncidentFindingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      findings: Schema_Array(Finding),
      errors: Schema_Array(BatchGetIncidentFindingsError),
    }),
  );

export type BatchGetIncidentFindingsResponseContent =
  typeof BatchGetIncidentFindingsResponseContent.Type;

export const ListIncidentRecordsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Filter).check(Schema_isMaxLength(5))),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2000))),
    ),
  }),
);

export type ListIncidentRecordsInput = typeof ListIncidentRecordsInput.Type;

export const ListTimelineEventsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    incidentRecordArn: Schema_String.check(
      Schema_isMaxCodePoints(1000),
      schemaPattern,
    ),
    filters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Filter).check(Schema_isMaxLength(5))),
    ),
    sortBy: Schema_optionalKey(optionalRestJsonMember(TimelineEventSort)),
    sortOrder: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2000))),
    ),
  }),
);

export type ListTimelineEventsInput = typeof ListTimelineEventsInput.Type;

export const ReplicationSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(1000), schemaPattern),
      ),
    ),
    regionMap: RegionInfoMap,
    status: ReplicationSetStatus,
    deletionProtected: Schema_Boolean,
    createdTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    createdBy: Schema_String.check(Schema_isMaxCodePoints(1000), schemaPattern),
    lastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastModifiedBy: Schema_String.check(
      Schema_isMaxCodePoints(1000),
      schemaPattern,
    ),
  }).annotate({ identifier: "ReplicationSet" }),
);

export type ReplicationSet = typeof ReplicationSet.Type;

export const RelatedItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: ItemIdentifier,
    title: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(200))),
    ),
    generatedId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(200), schemaPattern_6),
      ),
    ),
  }).annotate({ identifier: "RelatedItem" }),
);

export type RelatedItem = typeof RelatedItem.Type;

export const SsmAutomation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roleArn: Schema_String.check(Schema_isMaxCodePoints(1000), schemaPattern_7),
    documentName: Schema_String.check(schemaPattern_8),
    documentVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(128))),
    ),
    targetAccount: Schema_optionalKey(optionalRestJsonMember(SsmTargetAccount)),
    parameters: Schema_optionalKey(optionalRestJsonMember(SsmParameters)),
    dynamicParameters: Schema_optionalKey(
      optionalRestJsonMember(DynamicSsmParameters),
    ),
  }).annotate({ identifier: "SsmAutomation" }),
);

export type SsmAutomation = typeof SsmAutomation.Type;

export const GetReplicationSetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      replicationSet: ReplicationSet,
    }),
  );

export type GetReplicationSetResponseContent =
  typeof GetReplicationSetResponseContent.Type;

export const ListRelatedItemsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      relatedItems: Schema_Array(RelatedItem).check(Schema_isMaxLength(100)),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(2000)),
        ),
      ),
    }),
);

export type ListRelatedItemsResponseContent =
  typeof ListRelatedItemsResponseContent.Type;

export const StartIncidentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(128))),
    ),
    responsePlanArn: Schema_String.check(
      Schema_isMaxCodePoints(1000),
      schemaPattern,
    ),
    title: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(200))),
    ),
    impact: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
    ),
    triggerDetails: Schema_optionalKey(optionalRestJsonMember(TriggerDetails)),
    relatedItems: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RelatedItem).check(Schema_isMaxLength(100)),
      ),
    ),
  }),
);

export type StartIncidentInput = typeof StartIncidentInput.Type;

export const RelatedItemsUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        itemToAdd: RelatedItem,
      }).annotate({ title: "itemToAdd" }),
      Schema_Struct({
        itemToRemove: ItemIdentifier,
      }).annotate({ title: "itemToRemove" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RelatedItemsUpdate" }),
);

export type RelatedItemsUpdate = typeof RelatedItemsUpdate.Type;

export const Action = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        ssmAutomation: SsmAutomation,
      }).annotate({ title: "ssmAutomation" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Action" }),
);

export type Action = typeof Action.Type;

export const UpdateRelatedItemsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(128))),
    ),
    incidentRecordArn: Schema_String.check(
      Schema_isMaxCodePoints(1000),
      schemaPattern,
    ),
    relatedItemsUpdate: RelatedItemsUpdate,
  }),
);

export type UpdateRelatedItemsInput = typeof UpdateRelatedItemsInput.Type;

export const CreateResponsePlanInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(128))),
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern_2,
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(200))),
    ),
    incidentTemplate: IncidentTemplate,
    chatChannel: Schema_optionalKey(optionalRestJsonMember(ChatChannel)),
    engagements: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(Schema_isMaxCodePoints(2048), schemaPattern_3),
        ).check(
          Schema_isMaxLength(5),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    actions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Action).check(Schema_isMaxLength(1))),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    integrations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Integration).check(Schema_isMaxLength(1)),
      ),
    ),
  }),
);

export type CreateResponsePlanInput = typeof CreateResponsePlanInput.Type;

export const GetResponsePlanResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_String.check(Schema_isMaxCodePoints(1000), schemaPattern),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(200),
        schemaPattern_2,
      ),
      displayName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(200)),
        ),
      ),
      incidentTemplate: IncidentTemplate,
      chatChannel: Schema_optionalKey(optionalRestJsonMember(ChatChannel)),
      engagements: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(Schema_isMaxCodePoints(2048), schemaPattern_3),
          ).check(
            Schema_isMaxLength(5),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      actions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Action).check(Schema_isMaxLength(1)),
        ),
      ),
      integrations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Integration).check(Schema_isMaxLength(1)),
        ),
      ),
    }),
);

export type GetResponsePlanResponseContent =
  typeof GetResponsePlanResponseContent.Type;

export const UpdateResponsePlanInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(128))),
    ),
    arn: Schema_String.check(Schema_isMaxCodePoints(1000), schemaPattern),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(200))),
    ),
    incidentTemplateTitle: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(200))),
    ),
    incidentTemplateImpact: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
    ),
    incidentTemplateSummary: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(8000))),
    ),
    incidentTemplateDedupeString: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(1000))),
    ),
    incidentTemplateNotificationTargets: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(NotificationTargetItem).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    chatChannel: Schema_optionalKey(optionalRestJsonMember(ChatChannel)),
    engagements: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(Schema_isMaxCodePoints(2048), schemaPattern_3),
        ).check(
          Schema_isMaxLength(5),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    actions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Action).check(Schema_isMaxLength(1))),
    ),
    incidentTemplateTags: Schema_optionalKey(
      optionalRestJsonMember(TagMapUpdate),
    ),
    integrations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Integration).check(Schema_isMaxLength(1)),
      ),
    ),
  }),
);

export type UpdateResponsePlanInput = typeof UpdateResponsePlanInput.Type;
