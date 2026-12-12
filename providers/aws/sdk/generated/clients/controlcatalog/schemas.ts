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
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws(?:[-a-z]*)?):(controlcatalog|controltower):[a-zA-Z0-9-]*::control\\/[0-9a-zA-Z_\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9](?:[a-zA-Z0-9_.-]{0,254}[a-zA-Z0-9])$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9.:/_-]{1,254}$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z]{2,64}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]{1,128}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z0-9]+(::[A-Za-z0-9_]+){2,3}$", "u"),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\.-]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws(?:[-a-z]*)?):controlcatalog:::common-control\\/[0-9a-z]+$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws(?:[-a-z]*)?):controlcatalog:::domain\\/[0-9a-z]+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws(?:[-a-z]*)?):controlcatalog:::objective\\/[0-9a-z]+$",
      "u",
    ),
  ),
);

export const GetControlRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ControlArn: Schema_String.check(
      Schema_isMinCodePoints(34),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
  }),
);

export type GetControlRequest = typeof GetControlRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const ListDomainsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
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
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(1024))),
    ),
  }),
);

export type ListDomainsRequest = typeof ListDomainsRequest.Type;

export const ControlBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ControlBehavior" }),
);

export type ControlBehavior = typeof ControlBehavior.Type;

export const ControlSeverity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ControlSeverity" }),
);

export type ControlSeverity = typeof ControlSeverity.Type;

export const ImplementationDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_String.check(
      Schema_isMinCodePoints(7),
      Schema_isMaxCodePoints(2048),
      schemaPattern_6,
    ),
    Identifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "ImplementationDetails" }),
);

export type ImplementationDetails = typeof ImplementationDetails.Type;

export const ParameterRequirementSummary = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ParameterRequirementSummary" }),
);

export type ParameterRequirementSummary =
  typeof ParameterRequirementSummary.Type;

export const DomainSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(
      Schema_isMinCodePoints(33),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
    Name: Schema_String,
    Description: Schema_String,
    CreateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastUpdateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "DomainSummary" }),
);

export type DomainSummary = typeof DomainSummary.Type;

export const ControlScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ControlScope" }),
);

export type ControlScope = typeof ControlScope.Type;

export const ControlParameterRequirement = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ControlParameterRequirement" }),
);

export type ControlParameterRequirement =
  typeof ControlParameterRequirement.Type;

export const ObjectiveResourceFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(2048),
          schemaPattern_10,
        ),
      ),
    ),
  }).annotate({ identifier: "ObjectiveResourceFilter" }),
);

export type ObjectiveResourceFilter = typeof ObjectiveResourceFilter.Type;

export const AssociatedDomainSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(2048),
          schemaPattern_9,
        ),
      ),
    ),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AssociatedDomainSummary" }),
);

export type AssociatedDomainSummary = typeof AssociatedDomainSummary.Type;

export const AssociatedObjectiveSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(2048),
          schemaPattern_10,
        ),
      ),
    ),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AssociatedObjectiveSummary" }),
);

export type AssociatedObjectiveSummary = typeof AssociatedObjectiveSummary.Type;

export const MappingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MappingType" }),
);

export type MappingType = typeof MappingType.Type;

export const ImplementationFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Types: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(7),
            Schema_isMaxCodePoints(2048),
            schemaPattern_6,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
      ),
    ),
    Identifiers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_7,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
      ),
    ),
  }).annotate({ identifier: "ImplementationFilter" }),
);

export type ImplementationFilter = typeof ImplementationFilter.Type;

export const ImplementationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_String.check(
      Schema_isMinCodePoints(7),
      Schema_isMaxCodePoints(2048),
      schemaPattern_6,
    ),
    Identifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "ImplementationSummary" }),
);

export type ImplementationSummary = typeof ImplementationSummary.Type;

export const DomainResourceFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(2048),
          schemaPattern_9,
        ),
      ),
    ),
  }).annotate({ identifier: "DomainResourceFilter" }),
);

export type DomainResourceFilter = typeof DomainResourceFilter.Type;

export const FrameworkMappingDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(250),
    ),
    Item: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(250),
    ),
  }).annotate({ identifier: "FrameworkMappingDetails" }),
);

export type FrameworkMappingDetails = typeof FrameworkMappingDetails.Type;

export const CommonControlMappingDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CommonControlArn: Schema_String.check(
        Schema_isMinCodePoints(41),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
      ),
    }).annotate({ identifier: "CommonControlMappingDetails" }),
);

export type CommonControlMappingDetails =
  typeof CommonControlMappingDetails.Type;

export const ControlRelationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ControlRelationType" }),
);

export type ControlRelationType = typeof ControlRelationType.Type;

export const ListDomainsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Domains: Schema_Array(DomainSummary),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(1024))),
    ),
  }),
);

export type ListDomainsResponseContent = typeof ListDomainsResponseContent.Type;

export const RegionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Scope: ControlScope,
    DeployableRegions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_5)),
      ),
    ),
  }).annotate({ identifier: "RegionConfiguration" }),
);

export type RegionConfiguration = typeof RegionConfiguration.Type;

export const ControlParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Requirement: Schema_optionalKey(
      optionalRestJsonMember(ControlParameterRequirement),
    ),
  }).annotate({ identifier: "ControlParameter" }),
);

export type ControlParameter = typeof ControlParameter.Type;

export const CommonControlFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Objectives: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ObjectiveResourceFilter)),
    ),
  }).annotate({ identifier: "CommonControlFilter" }),
);

export type CommonControlFilter = typeof CommonControlFilter.Type;

export const ObjectiveSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(2048),
      schemaPattern_10,
    ),
    Name: Schema_String,
    Description: Schema_String,
    Domain: AssociatedDomainSummary,
    CreateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastUpdateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ObjectiveSummary" }),
);

export type ObjectiveSummary = typeof ObjectiveSummary.Type;

export const CommonControlSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(
      Schema_isMinCodePoints(41),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    Name: Schema_String,
    Description: Schema_String,
    Domain: AssociatedDomainSummary,
    Objective: AssociatedObjectiveSummary,
    CreateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastUpdateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "CommonControlSummary" }),
);

export type CommonControlSummary = typeof CommonControlSummary.Type;

export const ControlMappingFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ControlArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(34),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
      ),
    ),
    CommonControlArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(41),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
      ),
    ),
    MappingTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(MappingType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "ControlMappingFilter" }),
);

export type ControlMappingFilter = typeof ControlMappingFilter.Type;

export const ControlFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Implementations: Schema_optionalKey(
      optionalRestJsonMember(ImplementationFilter),
    ),
    GovernedProviders: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(64),
            schemaPattern_4,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
      ),
    ),
  }).annotate({ identifier: "ControlFilter" }),
);

export type ControlFilter = typeof ControlFilter.Type;

export const ControlSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(
      Schema_isMinCodePoints(34),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    Aliases: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_2)),
      ),
    ),
    Name: Schema_String,
    Description: Schema_String,
    Behavior: Schema_optionalKey(optionalRestJsonMember(ControlBehavior)),
    Severity: Schema_optionalKey(optionalRestJsonMember(ControlSeverity)),
    ParameterRequirementSummary: Schema_optionalKey(
      optionalRestJsonMember(ParameterRequirementSummary),
    ),
    Implementation: Schema_optionalKey(
      optionalRestJsonMember(ImplementationSummary),
    ),
    CreateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    GovernedResources: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_3)),
      ),
    ),
    GovernedProviders: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(64),
            schemaPattern_4,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "ControlSummary" }),
);

export type ControlSummary = typeof ControlSummary.Type;

export const ObjectiveFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Domains: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DomainResourceFilter)),
    ),
  }).annotate({ identifier: "ObjectiveFilter" }),
);

export type ObjectiveFilter = typeof ObjectiveFilter.Type;

export const RelatedControlMappingDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ControlArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(34),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
      RelationType: ControlRelationType,
    }).annotate({ identifier: "RelatedControlMappingDetails" }),
);

export type RelatedControlMappingDetails =
  typeof RelatedControlMappingDetails.Type;

export const GetControlResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(
      Schema_isMinCodePoints(34),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    Aliases: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_2)),
      ),
    ),
    Name: Schema_String,
    Description: Schema_String,
    Behavior: ControlBehavior,
    Severity: Schema_optionalKey(optionalRestJsonMember(ControlSeverity)),
    RegionConfiguration: RegionConfiguration,
    Implementation: Schema_optionalKey(
      optionalRestJsonMember(ImplementationDetails),
    ),
    ParameterRequirementSummary: Schema_optionalKey(
      optionalRestJsonMember(ParameterRequirementSummary),
    ),
    Parameters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ControlParameter)),
    ),
    CreateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    GovernedResources: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_3)),
      ),
    ),
    GovernedProviders: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(64),
            schemaPattern_4,
          ),
        ),
      ),
    ),
  }),
);

export type GetControlResponseContent = typeof GetControlResponseContent.Type;

export const ListCommonControlsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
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
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(1024))),
    ),
    CommonControlFilter: Schema_optionalKey(
      optionalRestJsonMember(CommonControlFilter),
    ),
  }),
);

export type ListCommonControlsRequest = typeof ListCommonControlsRequest.Type;

export const ListObjectivesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Objectives: Schema_Array(ObjectiveSummary),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1024)),
        ),
      ),
    }),
);

export type ListObjectivesResponseContent =
  typeof ListObjectivesResponseContent.Type;

export const ListCommonControlsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CommonControls: Schema_Array(CommonControlSummary),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type ListCommonControlsResponseContent =
  typeof ListCommonControlsResponseContent.Type;

export const ListControlMappingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(1024))),
    ),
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
    Filter: Schema_optionalKey(optionalRestJsonMember(ControlMappingFilter)),
  }),
);

export type ListControlMappingsRequest = typeof ListControlMappingsRequest.Type;

export const ListControlsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(1024))),
    ),
    MaxResults: Schema_optionalKey(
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
    Filter: Schema_optionalKey(optionalRestJsonMember(ControlFilter)),
  }),
);

export type ListControlsRequest = typeof ListControlsRequest.Type;

export const ListControlsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Controls: Schema_Array(ControlSummary),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1024)),
        ),
      ),
    }),
);

export type ListControlsResponseContent =
  typeof ListControlsResponseContent.Type;

export const ListObjectivesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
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
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(1024))),
    ),
    ObjectiveFilter: Schema_optionalKey(
      optionalRestJsonMember(ObjectiveFilter),
    ),
  }),
);

export type ListObjectivesRequest = typeof ListObjectivesRequest.Type;

export const Mapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        Framework: FrameworkMappingDetails,
      }).annotate({ title: "Framework" }),
      Schema_Struct({
        CommonControl: CommonControlMappingDetails,
      }).annotate({ title: "CommonControl" }),
      Schema_Struct({
        RelatedControl: RelatedControlMappingDetails,
      }).annotate({ title: "RelatedControl" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Mapping" }),
);

export type Mapping = typeof Mapping.Type;

export const ControlMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ControlArn: Schema_String.check(
      Schema_isMinCodePoints(34),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    MappingType: MappingType,
    Mapping: Mapping,
  }).annotate({ identifier: "ControlMapping" }),
);

export type ControlMapping = typeof ControlMapping.Type;

export const ListControlMappingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ControlMappings: Schema_Array(ControlMapping),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type ListControlMappingsResponseContent =
  typeof ListControlMappingsResponseContent.Type;
