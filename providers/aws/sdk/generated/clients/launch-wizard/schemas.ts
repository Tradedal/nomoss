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
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z][a-zA-Z0-9-_]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9][a-zA-Z0-9-]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_\\.-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(([A-Za-z0-9][a-zA-Z0-9-]*)|(\\d+\\.\\d+\\.\\d+))$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9 _.:/=+@-]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-:]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9 _.:/=+@-]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(0|[1-9]\\d*)$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("(^(([A-Za-z])+([0-9A-Za-z\\-_])+)$)", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9.-]+\\.amazonaws\\.com(\\.cn)?$", "u"),
  ),
);

export const CreateDeploymentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      deploymentId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ),
      ),
    }),
);

export type CreateDeploymentResponseContent =
  typeof CreateDeploymentResponseContent.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceLimitException = InternalServerException;

export type ResourceLimitException = typeof ResourceLimitException.Type;

export const ResourceNotFoundException = InternalServerException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ValidationException = InternalServerException;

export type ValidationException = typeof ValidationException.Type;

export const DeleteDeploymentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    deploymentId: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(128),
      schemaPattern_4,
    ),
  }),
);

export type DeleteDeploymentInput = typeof DeleteDeploymentInput.Type;

export const GetDeploymentInput = DeleteDeploymentInput;

export type GetDeploymentInput = typeof GetDeploymentInput.Type;

export const GetDeploymentPatternVersionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workloadName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      deploymentPatternName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
      deploymentPatternVersionName: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(30),
        schemaPattern_5,
      ),
    }),
  );

export type GetDeploymentPatternVersionInput =
  typeof GetDeploymentPatternVersionInput.Type;

export const GetWorkloadInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workloadName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
  }),
);

export type GetWorkloadInput = typeof GetWorkloadInput.Type;

export const GetWorkloadDeploymentPatternInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workloadName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      deploymentPatternName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
    }),
  );

export type GetWorkloadDeploymentPatternInput =
  typeof GetWorkloadDeploymentPatternInput.Type;

export const ListDeploymentEventsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    deploymentId: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(128),
      schemaPattern_4,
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
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type ListDeploymentEventsInput = typeof ListDeploymentEventsInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const ListWorkloadDeploymentPatternsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workloadName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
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
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListWorkloadDeploymentPatternsInput =
  typeof ListWorkloadDeploymentPatternsInput.Type;

export const ListWorkloadsInput = /* @__PURE__ */ initializeSchema(() =>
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
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type ListWorkloadsInput = typeof ListWorkloadsInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_6,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const DeploymentSpecifications = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(1500)),
  )
    .annotate({ format: "password" })
    .check(
      Schema_isMinProperties(1).annotate({
        expected: "a value with at least 1 entry",
      }),
      Schema_isMaxProperties(100).annotate({
        expected: "a value with at most 100 entries",
      }),
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(256),
          schemaPattern_7,
        ),
      ).annotate({
        identifier: "DeploymentSpecifications",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type DeploymentSpecifications = typeof DeploymentSpecifications.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_8,
    ),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_6,
      ),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const DeploymentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeploymentStatus" }),
);

export type DeploymentStatus = typeof DeploymentStatus.Type;

export const DeploymentPatternVersionDataSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      deploymentPatternVersionName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      documentationUrl: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      workloadName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      deploymentPatternName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "DeploymentPatternVersionDataSummary" }),
  );

export type DeploymentPatternVersionDataSummary =
  typeof DeploymentPatternVersionDataSummary.Type;

export const WorkloadStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WorkloadStatus" }),
);

export type WorkloadStatus = typeof WorkloadStatus.Type;

export const WorkloadDeploymentPatternStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "WorkloadDeploymentPatternStatus" }),
);

export type WorkloadDeploymentPatternStatus =
  typeof WorkloadDeploymentPatternStatus.Type;

export const EventStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EventStatus" }),
);

export type EventStatus = typeof EventStatus.Type;

export const DeploymentEventMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(4096),
    ),
  ).check(
    Schema_isMaxProperties(25).annotate({
      expected: "a value with at most 25 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_11,
      ),
    ).annotate({
      identifier: "DeploymentEventMetadata",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DeploymentEventMetadata = typeof DeploymentEventMetadata.Type;

export const DeploymentPatternVersionFilterKey =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "DeploymentPatternVersionFilterKey" }),
  );

export type DeploymentPatternVersionFilterKey =
  typeof DeploymentPatternVersionFilterKey.Type;

export const DeploymentFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeploymentFilterKey" }),
);

export type DeploymentFilterKey = typeof DeploymentFilterKey.Type;

export const ManagementAccountConstraint = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "ManagementAccountConstraint" }),
);

export type ManagementAccountConstraint =
  typeof ManagementAccountConstraint.Type;

export const DelegatedAdminConstraint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    servicePrincipal: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_12,
    ),
  }).annotate({ identifier: "DelegatedAdminConstraint" }),
);

export type DelegatedAdminConstraint = typeof DelegatedAdminConstraint.Type;

export const DeploymentConditionalField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    comparator: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DeploymentConditionalField" }),
);

export type DeploymentConditionalField = typeof DeploymentConditionalField.Type;

export const UpdateDeploymentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    deploymentId: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(128),
      schemaPattern_4,
    ),
    specifications: DeploymentSpecifications,
    workloadVersionName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(30),
          schemaPattern_5,
        ),
      ),
    ),
    deploymentPatternVersionName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(30),
          schemaPattern_5,
        ),
      ),
    ),
    dryRun: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    force: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type UpdateDeploymentInput = typeof UpdateDeploymentInput.Type;

export const CreateDeploymentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workloadName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    deploymentPatternName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(50),
      schemaPattern_3,
    ),
    specifications: DeploymentSpecifications,
    dryRun: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateDeploymentInput = typeof CreateDeploymentInput.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tags: Tags,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const DeleteDeploymentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: Schema_optionalKey(optionalRestJsonMember(DeploymentStatus)),
      statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DeleteDeploymentResponseContent =
  typeof DeleteDeploymentResponseContent.Type;

export const DeploymentData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    workloadName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern,
        ),
      ),
    ),
    patternName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(DeploymentStatus)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    modifiedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    specifications: Schema_optionalKey(
      optionalRestJsonMember(DeploymentSpecifications),
    ),
    resourceGroup: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    deletedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    deploymentArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DeploymentData" }),
);

export type DeploymentData = typeof DeploymentData.Type;

export const DeploymentDataSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    workloadName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern,
        ),
      ),
    ),
    patternName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(DeploymentStatus)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    modifiedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DeploymentDataSummary" }),
);

export type DeploymentDataSummary = typeof DeploymentDataSummary.Type;

export const GetDeploymentPatternVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      deploymentPatternVersion: Schema_optionalKey(
        optionalRestJsonMember(DeploymentPatternVersionDataSummary),
      ),
    }),
  );

export type GetDeploymentPatternVersionResponseContent =
  typeof GetDeploymentPatternVersionResponseContent.Type;

export const ListDeploymentPatternVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      deploymentPatternVersions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DeploymentPatternVersionDataSummary),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListDeploymentPatternVersionsResponseContent =
  typeof ListDeploymentPatternVersionsResponseContent.Type;

export const DeploymentEventDataSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(EventStatus)),
    statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    timestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    metadata: Schema_optionalKey(
      optionalRestJsonMember(DeploymentEventMetadata),
    ),
  }).annotate({ identifier: "DeploymentEventDataSummary" }),
);

export type DeploymentEventDataSummary = typeof DeploymentEventDataSummary.Type;

export const DeploymentPatternVersionFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: DeploymentPatternVersionFilterKey,
      values: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_9,
        ),
      ),
    }).annotate({ identifier: "DeploymentPatternVersionFilter" }),
);

export type DeploymentPatternVersionFilter =
  typeof DeploymentPatternVersionFilter.Type;

export const DeploymentFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(DeploymentFilterKey)),
    values: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_10,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "DeploymentFilter" }),
);

export type DeploymentFilter = typeof DeploymentFilter.Type;

export const AccountConstraint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        managementAccount: ManagementAccountConstraint,
      }).annotate({ title: "managementAccount" }),
      Schema_Struct({
        delegatedAdmin: DelegatedAdminConstraint,
      }).annotate({ title: "delegatedAdmin" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AccountConstraint" }),
);

export type AccountConstraint = typeof AccountConstraint.Type;

export const DeploymentSpecificationsField = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      allowedValues: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1500),
            ),
          ),
        ),
      ),
      required: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      conditionals: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DeploymentConditionalField).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(5),
          ),
        ),
      ),
    }).annotate({ identifier: "DeploymentSpecificationsField" }),
);

export type DeploymentSpecificationsField =
  typeof DeploymentSpecificationsField.Type;

export const GetDeploymentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      deployment: Schema_optionalKey(optionalRestJsonMember(DeploymentData)),
    }),
);

export type GetDeploymentResponseContent =
  typeof GetDeploymentResponseContent.Type;

export const ListDeploymentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      deployments: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DeploymentDataSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
);

export type ListDeploymentsResponseContent =
  typeof ListDeploymentsResponseContent.Type;

export const UpdateDeploymentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      deployment: Schema_optionalKey(
        optionalRestJsonMember(DeploymentDataSummary),
      ),
    }),
);

export type UpdateDeploymentResponseContent =
  typeof UpdateDeploymentResponseContent.Type;

export const ListDeploymentEventsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      deploymentEvents: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DeploymentEventDataSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListDeploymentEventsResponseContent =
  typeof ListDeploymentEventsResponseContent.Type;

export const ListDeploymentPatternVersionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workloadName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      deploymentPatternName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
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
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      filters: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DeploymentPatternVersionFilter)),
      ),
    }),
  );

export type ListDeploymentPatternVersionsInput =
  typeof ListDeploymentPatternVersionsInput.Type;

export const ListDeploymentsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DeploymentFilter).check(Schema_isMinLength(1)),
      ),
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
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type ListDeploymentsInput = typeof ListDeploymentsInput.Type;

export const WorkloadData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workloadName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern,
        ),
      ),
    ),
    displayName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(WorkloadStatus)),
    accountConstraints: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AccountConstraint).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    documentationUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    iconUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    statusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "WorkloadData" }),
);

export type WorkloadData = typeof WorkloadData.Type;

export const WorkloadDeploymentPatternDataSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workloadName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern,
          ),
        ),
      ),
      deploymentPatternName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      workloadVersionName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(30),
            schemaPattern_5,
          ),
        ),
      ),
      deploymentPatternVersionName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(30),
            schemaPattern_5,
          ),
        ),
      ),
      displayName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: Schema_optionalKey(
        optionalRestJsonMember(WorkloadDeploymentPatternStatus),
      ),
      statusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      accountConstraints: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AccountConstraint).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "WorkloadDeploymentPatternDataSummary" }),
  );

export type WorkloadDeploymentPatternDataSummary =
  typeof WorkloadDeploymentPatternDataSummary.Type;

export const WorkloadDataSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workloadName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern,
        ),
      ),
    ),
    displayName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(WorkloadStatus)),
    accountConstraints: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AccountConstraint).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "WorkloadDataSummary" }),
);

export type WorkloadDataSummary = typeof WorkloadDataSummary.Type;

export const WorkloadDeploymentPatternData = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workloadName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern,
          ),
        ),
      ),
      deploymentPatternName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      workloadVersionName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(30),
            schemaPattern_5,
          ),
        ),
      ),
      deploymentPatternVersionName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(30),
            schemaPattern_5,
          ),
        ),
      ),
      displayName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: Schema_optionalKey(
        optionalRestJsonMember(WorkloadDeploymentPatternStatus),
      ),
      statusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      accountConstraints: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AccountConstraint).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      specifications: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DeploymentSpecificationsField).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(100),
          ),
        ),
      ),
    }).annotate({ identifier: "WorkloadDeploymentPatternData" }),
);

export type WorkloadDeploymentPatternData =
  typeof WorkloadDeploymentPatternData.Type;

export const GetWorkloadResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workload: Schema_optionalKey(optionalRestJsonMember(WorkloadData)),
  }),
);

export type GetWorkloadResponseContent = typeof GetWorkloadResponseContent.Type;

export const ListWorkloadDeploymentPatternsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workloadDeploymentPatterns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(WorkloadDeploymentPatternDataSummary),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListWorkloadDeploymentPatternsResponseContent =
  typeof ListWorkloadDeploymentPatternsResponseContent.Type;

export const ListWorkloadsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workloads: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(WorkloadDataSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
);

export type ListWorkloadsResponseContent =
  typeof ListWorkloadsResponseContent.Type;

export const GetWorkloadDeploymentPatternResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workloadDeploymentPattern: Schema_optionalKey(
        optionalRestJsonMember(WorkloadDeploymentPatternData),
      ),
    }),
  );

export type GetWorkloadDeploymentPatternResponseContent =
  typeof GetWorkloadDeploymentPatternResponseContent.Type;
