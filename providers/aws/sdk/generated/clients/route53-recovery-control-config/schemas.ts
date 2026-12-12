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
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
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
  Schema_isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9:\\/_-]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9:.\\/_-]*$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const CreateRoutingControlRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      ClusterArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
      ControlPanelArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      RoutingControlName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
    }),
);

export type CreateRoutingControlRequest =
  typeof CreateRoutingControlRequest.Type;

export const DeleteClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterArn: Schema_String,
  }),
);

export type DeleteClusterRequest = typeof DeleteClusterRequest.Type;

export const DeleteControlPanelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ControlPanelArn: Schema_String,
  }),
);

export type DeleteControlPanelRequest = typeof DeleteControlPanelRequest.Type;

export const DeleteRoutingControlRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RoutingControlArn: Schema_String,
    }),
);

export type DeleteRoutingControlRequest =
  typeof DeleteRoutingControlRequest.Type;

export const DeleteSafetyRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SafetyRuleArn: Schema_String,
  }),
);

export type DeleteSafetyRuleRequest = typeof DeleteSafetyRuleRequest.Type;

export const DescribeClusterRequest = DeleteClusterRequest;

export type DescribeClusterRequest = typeof DescribeClusterRequest.Type;

export const DescribeControlPanelRequest = DeleteControlPanelRequest;

export type DescribeControlPanelRequest =
  typeof DescribeControlPanelRequest.Type;

export const DescribeRoutingControlRequest = DeleteRoutingControlRequest;

export type DescribeRoutingControlRequest =
  typeof DescribeRoutingControlRequest.Type;

export const DescribeSafetyRuleRequest = DeleteSafetyRuleRequest;

export type DescribeSafetyRuleRequest = typeof DescribeSafetyRuleRequest.Type;

export const GetResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
  }),
);

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequest.Type;

export const GetResourcePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Policy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(10240),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type GetResourcePolicyResponseContent =
  typeof GetResourcePolicyResponseContent.Type;

export const ListAssociatedRoute53HealthChecksRequest =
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
      RoutingControlArn: Schema_String,
    }),
  );

export type ListAssociatedRoute53HealthChecksRequest =
  typeof ListAssociatedRoute53HealthChecksRequest.Type;

export const ListAssociatedRoute53HealthChecksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HealthCheckIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(36),
              schemaPattern,
            ),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8096),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type ListAssociatedRoute53HealthChecksResponseContent =
  typeof ListAssociatedRoute53HealthChecksResponseContent.Type;

export const ListClustersRequest = /* @__PURE__ */ initializeSchema(() =>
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

export type ListClustersRequest = typeof ListClustersRequest.Type;

export const ListControlPanelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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

export type ListControlPanelsRequest = typeof ListControlPanelsRequest.Type;

export const ListRoutingControlsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ControlPanelArn: Schema_String,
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

export type ListRoutingControlsRequest = typeof ListRoutingControlsRequest.Type;

export const ListSafetyRulesRequest = ListRoutingControlsRequest;

export type ListSafetyRulesRequest = typeof ListSafetyRulesRequest.Type;

export const ListTagsForResourceRequest = GetResourcePolicyRequest;

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    TagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateControlPanelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ControlPanelArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    ControlPanelName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
  }),
);

export type UpdateControlPanelRequest = typeof UpdateControlPanelRequest.Type;

export const UpdateRoutingControlRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RoutingControlArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
      RoutingControlName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
    }),
);

export type UpdateRoutingControlRequest =
  typeof UpdateRoutingControlRequest.Type;

export const __mapOf__stringMin0Max256PatternS =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
    ).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "__mapOf__stringMin0Max256PatternS",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type __mapOf__stringMin0Max256PatternS =
  typeof __mapOf__stringMin0Max256PatternS.Type;

export const NetworkType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NetworkType" }),
);

export type NetworkType = typeof NetworkType.Type;

export const AssertionRuleUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    SafetyRuleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    WaitPeriodMs: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "AssertionRuleUpdate" }),
);

export type AssertionRuleUpdate = typeof AssertionRuleUpdate.Type;

export const GatingRuleUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    SafetyRuleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    WaitPeriodMs: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "GatingRuleUpdate" }),
);

export type GatingRuleUpdate = typeof GatingRuleUpdate.Type;

export const ClusterEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Endpoint: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    Region: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "ClusterEndpoint" }),
);

export type ClusterEndpoint = typeof ClusterEndpoint.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const RuleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuleType" }),
);

export type RuleType = typeof RuleType.Type;

export const CreateControlPanelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    ClusterArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    ControlPanelName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    Tags: Schema_optionalKey(
      optionalRestJsonMember(__mapOf__stringMin0Max256PatternS),
    ),
  }),
);

export type CreateControlPanelRequest = typeof CreateControlPanelRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(
        optionalRestJsonMember(__mapOf__stringMin0Max256PatternS),
      ),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    Tags: __mapOf__stringMin0Max256PatternS,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    ClusterName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    Tags: Schema_optionalKey(
      optionalRestJsonMember(__mapOf__stringMin0Max256PatternS),
    ),
    NetworkType: Schema_optionalKey(optionalRestJsonMember(NetworkType)),
  }),
);

export type CreateClusterRequest = typeof CreateClusterRequest.Type;

export const UpdateClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    NetworkType: NetworkType,
  }),
);

export type UpdateClusterRequest = typeof UpdateClusterRequest.Type;

export const UpdateSafetyRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssertionRuleUpdate: Schema_optionalKey(
      optionalRestJsonMember(AssertionRuleUpdate),
    ),
    GatingRuleUpdate: Schema_optionalKey(
      optionalRestJsonMember(GatingRuleUpdate),
    ),
  }),
);

export type UpdateSafetyRuleRequest = typeof UpdateSafetyRuleRequest.Type;

export const Cluster = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    ClusterEndpoints: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ClusterEndpoint)),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(Status)),
    Owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_5,
        ),
      ),
    ),
    NetworkType: Schema_optionalKey(optionalRestJsonMember(NetworkType)),
  }).annotate({ identifier: "Cluster" }),
);

export type Cluster = typeof Cluster.Type;

export const ControlPanel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    ControlPanelArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    DefaultControlPanel: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    RoutingControlCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(Status)),
    Owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "ControlPanel" }),
);

export type ControlPanel = typeof ControlPanel.Type;

export const RoutingControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ControlPanelArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    RoutingControlArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(Status)),
    Owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "RoutingControl" }),
);

export type RoutingControl = typeof RoutingControl.Type;

export const RuleConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Inverted: Schema_Boolean,
    Threshold: Schema_Number.check(Schema_isFinite()),
    Type: RuleType,
  }).annotate({ identifier: "RuleConfig" }),
);

export type RuleConfig = typeof RuleConfig.Type;

export const CreateClusterResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Cluster: Schema_optionalKey(optionalRestJsonMember(Cluster)),
    }),
);

export type CreateClusterResponseContent =
  typeof CreateClusterResponseContent.Type;

export const DescribeClusterResponseContent = CreateClusterResponseContent;

export type DescribeClusterResponseContent =
  typeof DescribeClusterResponseContent.Type;

export const ListClustersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Clusters: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Cluster)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8096),
            schemaPattern_4,
          ),
        ),
      ),
    }),
);

export type ListClustersResponseContent =
  typeof ListClustersResponseContent.Type;

export const UpdateClusterResponseContent = CreateClusterResponseContent;

export type UpdateClusterResponseContent =
  typeof UpdateClusterResponseContent.Type;

export const CreateControlPanelResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ControlPanel: Schema_optionalKey(optionalRestJsonMember(ControlPanel)),
    }),
  );

export type CreateControlPanelResponseContent =
  typeof CreateControlPanelResponseContent.Type;

export const DescribeControlPanelResponseContent =
  CreateControlPanelResponseContent;

export type DescribeControlPanelResponseContent =
  typeof DescribeControlPanelResponseContent.Type;

export const ListControlPanelsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ControlPanels: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ControlPanel)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8096),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type ListControlPanelsResponseContent =
  typeof ListControlPanelsResponseContent.Type;

export const UpdateControlPanelResponseContent =
  CreateControlPanelResponseContent;

export type UpdateControlPanelResponseContent =
  typeof UpdateControlPanelResponseContent.Type;

export const CreateRoutingControlResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RoutingControl: Schema_optionalKey(
        optionalRestJsonMember(RoutingControl),
      ),
    }),
  );

export type CreateRoutingControlResponseContent =
  typeof CreateRoutingControlResponseContent.Type;

export const DescribeRoutingControlResponseContent =
  CreateRoutingControlResponseContent;

export type DescribeRoutingControlResponseContent =
  typeof DescribeRoutingControlResponseContent.Type;

export const ListRoutingControlsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8096),
            schemaPattern_4,
          ),
        ),
      ),
      RoutingControls: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RoutingControl)),
      ),
    }),
  );

export type ListRoutingControlsResponseContent =
  typeof ListRoutingControlsResponseContent.Type;

export const UpdateRoutingControlResponseContent =
  CreateRoutingControlResponseContent;

export type UpdateRoutingControlResponseContent =
  typeof UpdateRoutingControlResponseContent.Type;

export const NewAssertionRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssertedControls: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
    ),
    ControlPanelArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    RuleConfig: RuleConfig,
    WaitPeriodMs: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "NewAssertionRule" }),
);

export type NewAssertionRule = typeof NewAssertionRule.Type;

export const NewGatingRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ControlPanelArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    GatingControls: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    RuleConfig: RuleConfig,
    TargetControls: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
    ),
    WaitPeriodMs: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "NewGatingRule" }),
);

export type NewGatingRule = typeof NewGatingRule.Type;

export const AssertionRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssertedControls: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
    ),
    ControlPanelArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    RuleConfig: RuleConfig,
    SafetyRuleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    Status: Status,
    WaitPeriodMs: Schema_Number.check(Schema_isFinite()),
    Owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "AssertionRule" }),
);

export type AssertionRule = typeof AssertionRule.Type;

export const GatingRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ControlPanelArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    GatingControls: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    RuleConfig: RuleConfig,
    SafetyRuleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    Status: Status,
    TargetControls: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
    ),
    WaitPeriodMs: Schema_Number.check(Schema_isFinite()),
    Owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "GatingRule" }),
);

export type GatingRule = typeof GatingRule.Type;

export const CreateSafetyRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssertionRule: Schema_optionalKey(optionalRestJsonMember(NewAssertionRule)),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    GatingRule: Schema_optionalKey(optionalRestJsonMember(NewGatingRule)),
    Tags: Schema_optionalKey(
      optionalRestJsonMember(__mapOf__stringMin0Max256PatternS),
    ),
  }),
);

export type CreateSafetyRuleRequest = typeof CreateSafetyRuleRequest.Type;

export const CreateSafetyRuleResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AssertionRule: Schema_optionalKey(optionalRestJsonMember(AssertionRule)),
      GatingRule: Schema_optionalKey(optionalRestJsonMember(GatingRule)),
    }),
);

export type CreateSafetyRuleResponseContent =
  typeof CreateSafetyRuleResponseContent.Type;

export const DescribeSafetyRuleResponseContent =
  CreateSafetyRuleResponseContent;

export type DescribeSafetyRuleResponseContent =
  typeof DescribeSafetyRuleResponseContent.Type;

export const UpdateSafetyRuleResponseContent = CreateSafetyRuleResponseContent;

export type UpdateSafetyRuleResponseContent =
  typeof UpdateSafetyRuleResponseContent.Type;

export const Rule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ASSERTION: Schema_optionalKey(optionalRestJsonMember(AssertionRule)),
    GATING: Schema_optionalKey(optionalRestJsonMember(GatingRule)),
  }).annotate({ identifier: "Rule" }),
);

export type Rule = typeof Rule.Type;

export const ListSafetyRulesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8096),
            schemaPattern_4,
          ),
        ),
      ),
      SafetyRules: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Rule)),
      ),
    }),
);

export type ListSafetyRulesResponseContent =
  typeof ListSafetyRulesResponseContent.Type;
