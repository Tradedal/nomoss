// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinCodePoints as Schema_isMinCodePoints,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^AWS::[A-Za-z0-9]+::[A-Za-z0-9]+$", "u"),
  ),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const CreateCrossAccountAuthorizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      crossAccountAuthorization: Schema_String,
    }),
  );

export type CreateCrossAccountAuthorizationRequest =
  typeof CreateCrossAccountAuthorizationRequest.Type;

export const CreateCrossAccountAuthorizationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      crossAccountAuthorization: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type CreateCrossAccountAuthorizationResponseContent =
  typeof CreateCrossAccountAuthorizationResponseContent.Type;

export const DeleteCellRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CellName: Schema_String,
  }),
);

export type DeleteCellRequest = typeof DeleteCellRequest.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const DeleteCrossAccountAuthorizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CrossAccountAuthorization: Schema_String,
    }),
  );

export type DeleteCrossAccountAuthorizationRequest =
  typeof DeleteCrossAccountAuthorizationRequest.Type;

export const DeleteReadinessCheckRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ReadinessCheckName: Schema_String,
    }),
);

export type DeleteReadinessCheckRequest =
  typeof DeleteReadinessCheckRequest.Type;

export const DeleteRecoveryGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RecoveryGroupName: Schema_String,
  }),
);

export type DeleteRecoveryGroupRequest = typeof DeleteRecoveryGroupRequest.Type;

export const DeleteResourceSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceSetName: Schema_String,
  }),
);

export type DeleteResourceSetRequest = typeof DeleteResourceSetRequest.Type;

export const GetArchitectureRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RecoveryGroupName: Schema_String,
    }),
  );

export type GetArchitectureRecommendationsRequest =
  typeof GetArchitectureRecommendationsRequest.Type;

export const GetCellRequest = DeleteCellRequest;

export type GetCellRequest = typeof GetCellRequest.Type;

export const GetCellReadinessSummaryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CellName: Schema_String,
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetCellReadinessSummaryRequest =
  typeof GetCellReadinessSummaryRequest.Type;

export const GetReadinessCheckRequest = DeleteReadinessCheckRequest;

export type GetReadinessCheckRequest = typeof GetReadinessCheckRequest.Type;

export const GetReadinessCheckResourceStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ReadinessCheckName: Schema_String,
      ResourceIdentifier: Schema_String,
    }),
  );

export type GetReadinessCheckResourceStatusRequest =
  typeof GetReadinessCheckResourceStatusRequest.Type;

export const GetReadinessCheckStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ReadinessCheckName: Schema_String,
    }),
);

export type GetReadinessCheckStatusRequest =
  typeof GetReadinessCheckStatusRequest.Type;

export const GetRecoveryGroupRequest = DeleteRecoveryGroupRequest;

export type GetRecoveryGroupRequest = typeof GetRecoveryGroupRequest.Type;

export const GetRecoveryGroupReadinessSummaryRequest =
  GetArchitectureRecommendationsRequest;

export type GetRecoveryGroupReadinessSummaryRequest =
  typeof GetRecoveryGroupReadinessSummaryRequest.Type;

export const GetResourceSetRequest = DeleteResourceSetRequest;

export type GetResourceSetRequest = typeof GetResourceSetRequest.Type;

export const ListCellsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListCellsRequest = typeof ListCellsRequest.Type;

export const ListCrossAccountAuthorizationsRequest = ListCellsRequest;

export type ListCrossAccountAuthorizationsRequest =
  typeof ListCrossAccountAuthorizationsRequest.Type;

export const ListCrossAccountAuthorizationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      crossAccountAuthorizations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCrossAccountAuthorizationsResponseContent =
  typeof ListCrossAccountAuthorizationsResponseContent.Type;

export const ListReadinessChecksRequest = ListCellsRequest;

export type ListReadinessChecksRequest = typeof ListReadinessChecksRequest.Type;

export const ListRecoveryGroupsRequest = ListCellsRequest;

export type ListRecoveryGroupsRequest = typeof ListRecoveryGroupsRequest.Type;

export const ListResourceSetsRequest = ListCellsRequest;

export type ListResourceSetsRequest = typeof ListResourceSetsRequest.Type;

export const ListRulesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListRulesRequest = typeof ListRulesRequest.Type;

export const ListTagsForResourcesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceArn: Schema_String,
    }),
);

export type ListTagsForResourcesRequest =
  typeof ListTagsForResourcesRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    TagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateCellRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CellName: Schema_String,
    cells: Schema_Array(Schema_String),
  }),
);

export type UpdateCellRequest = typeof UpdateCellRequest.Type;

export const UpdateReadinessCheckRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ReadinessCheckName: Schema_String,
      resourceSetName: Schema_String,
    }),
);

export type UpdateReadinessCheckRequest =
  typeof UpdateReadinessCheckRequest.Type;

export const UpdateRecoveryGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cells: Schema_Array(Schema_String),
    RecoveryGroupName: Schema_String,
  }),
);

export type UpdateRecoveryGroupRequest = typeof UpdateRecoveryGroupRequest.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const Recommendation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recommendationText: Schema_String,
  }).annotate({ identifier: "Recommendation" }),
);

export type Recommendation = typeof Recommendation.Type;

export const Readiness = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Readiness" }),
);

export type Readiness = typeof Readiness.Type;

export const Message = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    messageText: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Message" }),
);

export type Message = typeof Message.Type;

export const ListRulesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceType: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
    ),
    ruleDescription: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
    ruleId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
    ),
  }).annotate({ identifier: "ListRulesOutput" }),
);

export type ListRulesOutput = typeof ListRulesOutput.Type;

export const NLBResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "NLBResource" }),
);

export type NLBResource = typeof NLBResource.Type;

export const R53ResourceRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domainName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    recordSetId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "R53ResourceRecord" }),
);

export type R53ResourceRecord = typeof R53ResourceRecord.Type;

export const CreateCellRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cellName: Schema_String,
    cells: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateCellRequest = typeof CreateCellRequest.Type;

export const CreateCellResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cellArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    cellName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    cells: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    parentReadinessScopes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateCellResponseContent = typeof CreateCellResponseContent.Type;

export const CreateReadinessCheckRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      readinessCheckName: Schema_String,
      resourceSetName: Schema_String,
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type CreateReadinessCheckRequest =
  typeof CreateReadinessCheckRequest.Type;

export const CreateReadinessCheckResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      readinessCheckArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      readinessCheckName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      resourceSet: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type CreateReadinessCheckResponseContent =
  typeof CreateReadinessCheckResponseContent.Type;

export const CreateRecoveryGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cells: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    recoveryGroupName: Schema_String,
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateRecoveryGroupRequest = typeof CreateRecoveryGroupRequest.Type;

export const CreateRecoveryGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      cells: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      recoveryGroupArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      recoveryGroupName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type CreateRecoveryGroupResponseContent =
  typeof CreateRecoveryGroupResponseContent.Type;

export const GetCellResponseContent = CreateCellResponseContent;

export type GetCellResponseContent = typeof GetCellResponseContent.Type;

export const GetReadinessCheckResponseContent =
  CreateReadinessCheckResponseContent;

export type GetReadinessCheckResponseContent =
  typeof GetReadinessCheckResponseContent.Type;

export const GetRecoveryGroupResponseContent =
  CreateRecoveryGroupResponseContent;

export type GetRecoveryGroupResponseContent =
  typeof GetRecoveryGroupResponseContent.Type;

export const ListTagsForResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type ListTagsForResourcesResponseContent =
  typeof ListTagsForResourcesResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    tags: Tags,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const UpdateCellResponseContent = CreateCellResponseContent;

export type UpdateCellResponseContent = typeof UpdateCellResponseContent.Type;

export const UpdateReadinessCheckResponseContent =
  CreateReadinessCheckResponseContent;

export type UpdateReadinessCheckResponseContent =
  typeof UpdateReadinessCheckResponseContent.Type;

export const UpdateRecoveryGroupResponseContent =
  CreateRecoveryGroupResponseContent;

export type UpdateRecoveryGroupResponseContent =
  typeof UpdateRecoveryGroupResponseContent.Type;

export const CellOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cellArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
    cellName: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    cells: Schema_Array(Schema_String),
    parentReadinessScopes: Schema_Array(Schema_String),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "CellOutput" }),
);

export type CellOutput = typeof CellOutput.Type;

export const ReadinessCheckOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    readinessCheckArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
    readinessCheckName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    resourceSet: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "ReadinessCheckOutput" }),
);

export type ReadinessCheckOutput = typeof ReadinessCheckOutput.Type;

export const RecoveryGroupOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cells: Schema_Array(Schema_String),
    recoveryGroupArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
    recoveryGroupName: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "RecoveryGroupOutput" }),
);

export type RecoveryGroupOutput = typeof RecoveryGroupOutput.Type;

export const GetArchitectureRecommendationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      lastAuditTimestamp: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      recommendations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Recommendation)),
      ),
    }),
  );

export type GetArchitectureRecommendationsResponseContent =
  typeof GetArchitectureRecommendationsResponseContent.Type;

export const ReadinessCheckSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    readiness: Schema_optionalKey(optionalRestJsonMember(Readiness)),
    readinessCheckName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "ReadinessCheckSummary" }),
);

export type ReadinessCheckSummary = typeof ReadinessCheckSummary.Type;

export const ResourceResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    componentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    lastCheckedTimestamp: Schema_String.annotate({ format: "date-time" }),
    readiness: Readiness,
    resourceArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ResourceResult" }),
);

export type ResourceResult = typeof ResourceResult.Type;

export const RuleResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    lastCheckedTimestamp: Schema_String.annotate({ format: "date-time" }),
    messages: Schema_Array(Message),
    readiness: Readiness,
    ruleId: Schema_String,
  }).annotate({ identifier: "RuleResult" }),
);

export type RuleResult = typeof RuleResult.Type;

export const ListRulesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    rules: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ListRulesOutput)),
    ),
  }),
);

export type ListRulesResponseContent = typeof ListRulesResponseContent.Type;

export const TargetResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nLBResource: Schema_optionalKey(optionalRestJsonMember(NLBResource)),
    r53Resource: Schema_optionalKey(optionalRestJsonMember(R53ResourceRecord)),
  }).annotate({ identifier: "TargetResource" }),
);

export type TargetResource = typeof TargetResource.Type;

export const ListCellsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cells: Schema_optionalKey(optionalRestJsonMember(Schema_Array(CellOutput))),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListCellsResponseContent = typeof ListCellsResponseContent.Type;

export const ListReadinessChecksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      readinessChecks: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ReadinessCheckOutput)),
      ),
    }),
  );

export type ListReadinessChecksResponseContent =
  typeof ListReadinessChecksResponseContent.Type;

export const ListRecoveryGroupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      recoveryGroups: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RecoveryGroupOutput)),
      ),
    }),
  );

export type ListRecoveryGroupsResponseContent =
  typeof ListRecoveryGroupsResponseContent.Type;

export const GetCellReadinessSummaryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      readiness: Schema_optionalKey(optionalRestJsonMember(Readiness)),
      readinessChecks: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ReadinessCheckSummary)),
      ),
    }),
  );

export type GetCellReadinessSummaryResponseContent =
  typeof GetCellReadinessSummaryResponseContent.Type;

export const GetRecoveryGroupReadinessSummaryResponseContent =
  GetCellReadinessSummaryResponseContent;

export type GetRecoveryGroupReadinessSummaryResponseContent =
  typeof GetRecoveryGroupReadinessSummaryResponseContent.Type;

export const GetReadinessCheckStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      messages: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Message)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      readiness: Schema_optionalKey(optionalRestJsonMember(Readiness)),
      resources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ResourceResult)),
      ),
    }),
  );

export type GetReadinessCheckStatusResponseContent =
  typeof GetReadinessCheckStatusResponseContent.Type;

export const GetReadinessCheckResourceStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      readiness: Schema_optionalKey(optionalRestJsonMember(Readiness)),
      rules: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RuleResult)),
      ),
    }),
  );

export type GetReadinessCheckResourceStatusResponseContent =
  typeof GetReadinessCheckResourceStatusResponseContent.Type;

export const DNSTargetResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domainName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    hostedZoneArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    recordSetId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    recordType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    targetResource: Schema_optionalKey(optionalRestJsonMember(TargetResource)),
  }).annotate({ identifier: "DNSTargetResource" }),
);

export type DNSTargetResource = typeof DNSTargetResource.Type;

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    componentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    dnsTargetResource: Schema_optionalKey(
      optionalRestJsonMember(DNSTargetResource),
    ),
    readinessScopes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    resourceArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Resource" }),
);

export type Resource = typeof Resource.Type;

export const CreateResourceSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceSetName: Schema_String,
    resourceSetType: Schema_String.check(schemaPattern_2),
    resources: Schema_Array(Resource),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateResourceSetRequest = typeof CreateResourceSetRequest.Type;

export const CreateResourceSetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceSetArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      resourceSetName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      resourceSetType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      resources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Resource)),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type CreateResourceSetResponseContent =
  typeof CreateResourceSetResponseContent.Type;

export const GetResourceSetResponseContent = CreateResourceSetResponseContent;

export type GetResourceSetResponseContent =
  typeof GetResourceSetResponseContent.Type;

export const UpdateResourceSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceSetName: Schema_String,
    resourceSetType: Schema_String.check(schemaPattern_2),
    resources: Schema_Array(Resource),
  }),
);

export type UpdateResourceSetRequest = typeof UpdateResourceSetRequest.Type;

export const UpdateResourceSetResponseContent =
  CreateResourceSetResponseContent;

export type UpdateResourceSetResponseContent =
  typeof UpdateResourceSetResponseContent.Type;

export const ResourceSetOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceSetArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
    resourceSetName: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    resourceSetType: Schema_String.check(schemaPattern_2),
    resources: Schema_Array(Resource),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "ResourceSetOutput" }),
);

export type ResourceSetOutput = typeof ResourceSetOutput.Type;

export const ListResourceSetsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      resourceSets: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ResourceSetOutput)),
      ),
    }),
);

export type ListResourceSetsResponseContent =
  typeof ListResourceSetsResponseContent.Type;
