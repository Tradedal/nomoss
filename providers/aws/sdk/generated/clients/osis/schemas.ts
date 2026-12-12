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
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z][a-z0-9\\-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b|aws-iso-e|aws-iso-f):iam::[0-9]+:role\\/.*$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):osis:.+:pipeline\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9-_]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(YAML|JSON)$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([\\s\\S]*)$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^subnet-\\w{8}(\\w{9})?$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^sg-\\w{8}(\\w{9})?$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\\\d{12}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^\\/aws\\/vendedlogs\\/[\\.\\-_/#A-Za-z0-9]+$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^((25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\/24$",
      "u",
    ),
  ),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const DisabledOperationException = AccessDeniedException;

export type DisabledOperationException = typeof DisabledOperationException.Type;

export const InternalException = AccessDeniedException;

export type InternalException = typeof InternalException.Type;

export const LimitExceededException = AccessDeniedException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const ResourceAlreadyExistsException = AccessDeniedException;

export type ResourceAlreadyExistsException =
  typeof ResourceAlreadyExistsException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const DeletePipelineRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PipelineName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(28),
      schemaPattern,
    ),
  }),
);

export type DeletePipelineRequest = typeof DeletePipelineRequest.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const DeletePipelineEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EndpointId: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(512),
        schemaPattern_4,
      ),
    }),
);

export type DeletePipelineEndpointRequest =
  typeof DeletePipelineEndpointRequest.Type;

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceArn: Schema_String.check(
        Schema_isMinCodePoints(46),
        Schema_isMaxCodePoints(76),
        schemaPattern_3,
      ),
    }),
);

export type DeleteResourcePolicyRequest =
  typeof DeleteResourcePolicyRequest.Type;

export const GetPipelineRequest = DeletePipelineRequest;

export type GetPipelineRequest = typeof GetPipelineRequest.Type;

export const GetPipelineBlueprintRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BlueprintName: Schema_String,
      Format: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
      ),
    }),
);

export type GetPipelineBlueprintRequest =
  typeof GetPipelineBlueprintRequest.Type;

export const GetPipelineChangeProgressRequest = DeletePipelineRequest;

export type GetPipelineChangeProgressRequest =
  typeof GetPipelineChangeProgressRequest.Type;

export const GetResourcePolicyRequest = DeleteResourcePolicyRequest;

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequest.Type;

export const GetResourcePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(46),
            Schema_isMaxCodePoints(76),
            schemaPattern_3,
          ),
        ),
      ),
      Policy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(204800),
          ),
        ),
      ),
    }),
  );

export type GetResourcePolicyResponseContent =
  typeof GetResourcePolicyResponseContent.Type;

export const ListPipelineBlueprintsRequest = /* @__PURE__ */ initializeSchema(
  () => Schema_Record(Schema_String, Schema_Never),
);

export type ListPipelineBlueprintsRequest =
  typeof ListPipelineBlueprintsRequest.Type;

export const InvalidPaginationTokenException = AccessDeniedException;

export type InvalidPaginationTokenException =
  typeof InvalidPaginationTokenException.Type;

export const ListPipelineEndpointConnectionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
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
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(3000),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type ListPipelineEndpointConnectionsRequest =
  typeof ListPipelineEndpointConnectionsRequest.Type;

export const ListPipelineEndpointsRequest =
  ListPipelineEndpointConnectionsRequest;

export type ListPipelineEndpointsRequest =
  typeof ListPipelineEndpointsRequest.Type;

export const ListPipelinesRequest = ListPipelineEndpointConnectionsRequest;

export type ListPipelinesRequest = typeof ListPipelinesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(
      Schema_isMinCodePoints(46),
      Schema_isMaxCodePoints(76),
      schemaPattern_3,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinCodePoints(46),
      Schema_isMaxCodePoints(76),
      schemaPattern_3,
    ),
    Policy: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(204800),
    ),
  }),
);

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequest.Type;

export const PutResourcePolicyResponseContent =
  GetResourcePolicyResponseContent;

export type PutResourcePolicyResponseContent =
  typeof PutResourcePolicyResponseContent.Type;

export const RevokePipelineEndpointConnectionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PipelineArn: Schema_String.check(
        Schema_isMinCodePoints(46),
        Schema_isMaxCodePoints(76),
        schemaPattern_3,
      ),
      EndpointIds: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(512),
          schemaPattern_4,
        ),
      ),
    }),
  );

export type RevokePipelineEndpointConnectionsRequest =
  typeof RevokePipelineEndpointConnectionsRequest.Type;

export const RevokePipelineEndpointConnectionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PipelineArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(46),
            Schema_isMaxCodePoints(76),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type RevokePipelineEndpointConnectionsResponseContent =
  typeof RevokePipelineEndpointConnectionsResponseContent.Type;

export const StartPipelineRequest = DeletePipelineRequest;

export type StartPipelineRequest = typeof StartPipelineRequest.Type;

export const StopPipelineRequest = DeletePipelineRequest;

export type StopPipelineRequest = typeof StopPipelineRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(
      Schema_isMinCodePoints(46),
      Schema_isMaxCodePoints(76),
      schemaPattern_3,
    ),
    TagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const ValidatePipelineRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PipelineConfigurationBody: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100000),
    ),
  }),
);

export type ValidatePipelineRequest = typeof ValidatePipelineRequest.Type;

export const BufferOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PersistentBufferEnabled: Schema_Boolean,
  }).annotate({ identifier: "BufferOptions" }),
);

export type BufferOptions = typeof BufferOptions.Type;

export const EncryptionAtRestOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KmsKeyArn: Schema_String.check(
      Schema_isMinCodePoints(7),
      Schema_isMaxCodePoints(2048),
    ),
  }).annotate({ identifier: "EncryptionAtRestOptions" }),
);

export type EncryptionAtRestOptions = typeof EncryptionAtRestOptions.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_9,
    ),
    Value: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_9,
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const PipelineEndpointVpcOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubnetIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(15),
            Schema_isMaxCodePoints(24),
            schemaPattern_7,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(12)),
      ),
    ),
    SecurityGroupIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(11),
            Schema_isMaxCodePoints(20),
            schemaPattern_8,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(12)),
      ),
    ),
  }).annotate({ identifier: "PipelineEndpointVpcOptions" }),
);

export type PipelineEndpointVpcOptions = typeof PipelineEndpointVpcOptions.Type;

export const PipelineEndpointStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PipelineEndpointStatus" }),
);

export type PipelineEndpointStatus = typeof PipelineEndpointStatus.Type;

export const PipelineBlueprint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BlueprintName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PipelineConfigurationBody: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    DisplayName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DisplayDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Service: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    UseCase: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PipelineBlueprint" }),
);

export type PipelineBlueprint = typeof PipelineBlueprint.Type;

export const PipelineBlueprintSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BlueprintName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DisplayName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DisplayDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Service: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    UseCase: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PipelineBlueprintSummary" }),
);

export type PipelineBlueprintSummary = typeof PipelineBlueprintSummary.Type;

export const ValidationMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ValidationMessage" }),
);

export type ValidationMessage = typeof ValidationMessage.Type;

export const CloudWatchLogDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LogGroup: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_11,
    ),
  }).annotate({ identifier: "CloudWatchLogDestination" }),
);

export type CloudWatchLogDestination = typeof CloudWatchLogDestination.Type;

export const VpcAttachmentOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AttachToVpc: Schema_Boolean,
    CidrBlock: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
  }).annotate({ identifier: "VpcAttachmentOptions" }),
);

export type VpcAttachmentOptions = typeof VpcAttachmentOptions.Type;

export const VpcEndpointManagement = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VpcEndpointManagement" }),
);

export type VpcEndpointManagement = typeof VpcEndpointManagement.Type;

export const PipelineStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PipelineStatus" }),
);

export type PipelineStatus = typeof PipelineStatus.Type;

export const PipelineStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PipelineStatusReason" }),
);

export type PipelineStatusReason = typeof PipelineStatusReason.Type;

export const PipelineDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Endpoint: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PipelineDestination" }),
);

export type PipelineDestination = typeof PipelineDestination.Type;

export const ChangeProgressStatuses = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChangeProgressStatuses" }),
);

export type ChangeProgressStatuses = typeof ChangeProgressStatuses.Type;

export const VpcEndpointServiceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VpcEndpointServiceName" }),
);

export type VpcEndpointServiceName = typeof VpcEndpointServiceName.Type;

export const ChangeProgressStageStatuses = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ChangeProgressStageStatuses" }),
);

export type ChangeProgressStageStatuses =
  typeof ChangeProgressStageStatuses.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(
      Schema_isMinCodePoints(46),
      Schema_isMaxCodePoints(76),
      schemaPattern_3,
    ),
    Tags: Schema_Array(Tag),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreatePipelineEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PipelineArn: Schema_String.check(
        Schema_isMinCodePoints(46),
        Schema_isMaxCodePoints(76),
        schemaPattern_3,
      ),
      VpcOptions: PipelineEndpointVpcOptions,
    }),
);

export type CreatePipelineEndpointRequest =
  typeof CreatePipelineEndpointRequest.Type;

export const CreatePipelineEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PipelineArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(46),
            Schema_isMaxCodePoints(76),
            schemaPattern_3,
          ),
        ),
      ),
      EndpointId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(512),
            schemaPattern_4,
          ),
        ),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(PipelineEndpointStatus),
      ),
      VpcId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreatePipelineEndpointResponseContent =
  typeof CreatePipelineEndpointResponseContent.Type;

export const PipelineEndpointConnection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PipelineArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(46),
          Schema_isMaxCodePoints(76),
          schemaPattern_3,
        ),
      ),
    ),
    EndpointId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(512),
          schemaPattern_4,
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(PipelineEndpointStatus)),
    VpcEndpointOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_10,
        ),
      ),
    ),
  }).annotate({ identifier: "PipelineEndpointConnection" }),
);

export type PipelineEndpointConnection = typeof PipelineEndpointConnection.Type;

export const PipelineEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PipelineArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(46),
          Schema_isMaxCodePoints(76),
          schemaPattern_3,
        ),
      ),
    ),
    EndpointId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(512),
          schemaPattern_4,
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(PipelineEndpointStatus)),
    VpcId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    VpcOptions: Schema_optionalKey(
      optionalRestJsonMember(PipelineEndpointVpcOptions),
    ),
    IngestEndpointUrl: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "PipelineEndpoint" }),
);

export type PipelineEndpoint = typeof PipelineEndpoint.Type;

export const GetPipelineBlueprintResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Blueprint: Schema_optionalKey(optionalRestJsonMember(PipelineBlueprint)),
      Format: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetPipelineBlueprintResponseContent =
  typeof GetPipelineBlueprintResponseContent.Type;

export const ListPipelineBlueprintsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Blueprints: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PipelineBlueprintSummary)),
      ),
    }),
  );

export type ListPipelineBlueprintsResponseContent =
  typeof ListPipelineBlueprintsResponseContent.Type;

export const ValidatePipelineResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      isValid: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Errors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ValidationMessage)),
      ),
    }),
);

export type ValidatePipelineResponseContent =
  typeof ValidatePipelineResponseContent.Type;

export const LogPublishingOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IsLoggingEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    CloudWatchLogDestination: Schema_optionalKey(
      optionalRestJsonMember(CloudWatchLogDestination),
    ),
  }).annotate({ identifier: "LogPublishingOptions" }),
);

export type LogPublishingOptions = typeof LogPublishingOptions.Type;

export const VpcOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubnetIds: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(15),
        Schema_isMaxCodePoints(24),
        schemaPattern_7,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(12)),
    SecurityGroupIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(11),
            Schema_isMaxCodePoints(20),
            schemaPattern_8,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(12)),
      ),
    ),
    VpcAttachmentOptions: Schema_optionalKey(
      optionalRestJsonMember(VpcAttachmentOptions),
    ),
    VpcEndpointManagement: Schema_optionalKey(
      optionalRestJsonMember(VpcEndpointManagement),
    ),
  }).annotate({ identifier: "VpcOptions" }),
);

export type VpcOptions = typeof VpcOptions.Type;

export const PipelineSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Schema_optionalKey(optionalRestJsonMember(PipelineStatus)),
    StatusReason: Schema_optionalKey(
      optionalRestJsonMember(PipelineStatusReason),
    ),
    PipelineName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(28),
          schemaPattern,
        ),
      ),
    ),
    PipelineArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(46),
          Schema_isMaxCodePoints(76),
          schemaPattern_3,
        ),
      ),
    ),
    MinUnits: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    MaxUnits: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Destinations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PipelineDestination)),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }).annotate({ identifier: "PipelineSummary" }),
);

export type PipelineSummary = typeof PipelineSummary.Type;

export const ServiceVpcEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceName: Schema_optionalKey(
      optionalRestJsonMember(VpcEndpointServiceName),
    ),
    VpcEndpointId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ServiceVpcEndpoint" }),
);

export type ServiceVpcEndpoint = typeof ServiceVpcEndpoint.Type;

export const ChangeProgressStage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Status: Schema_optionalKey(
      optionalRestJsonMember(ChangeProgressStageStatuses),
    ),
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ChangeProgressStage" }),
);

export type ChangeProgressStage = typeof ChangeProgressStage.Type;

export const ListPipelineEndpointConnectionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(3000),
            schemaPattern_6,
          ),
        ),
      ),
      PipelineEndpointConnections: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PipelineEndpointConnection)),
      ),
    }),
  );

export type ListPipelineEndpointConnectionsResponseContent =
  typeof ListPipelineEndpointConnectionsResponseContent.Type;

export const ListPipelineEndpointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(3000),
            schemaPattern_6,
          ),
        ),
      ),
      PipelineEndpoints: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PipelineEndpoint)),
      ),
    }),
  );

export type ListPipelineEndpointsResponseContent =
  typeof ListPipelineEndpointsResponseContent.Type;

export const UpdatePipelineRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PipelineName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(28),
      schemaPattern,
    ),
    MinUnits: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    MaxUnits: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    PipelineConfigurationBody: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100000),
        ),
      ),
    ),
    LogPublishingOptions: Schema_optionalKey(
      optionalRestJsonMember(LogPublishingOptions),
    ),
    BufferOptions: Schema_optionalKey(optionalRestJsonMember(BufferOptions)),
    EncryptionAtRestOptions: Schema_optionalKey(
      optionalRestJsonMember(EncryptionAtRestOptions),
    ),
    PipelineRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type UpdatePipelineRequest = typeof UpdatePipelineRequest.Type;

export const CreatePipelineRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PipelineName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(28),
      schemaPattern,
    ),
    MinUnits: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    MaxUnits: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    PipelineConfigurationBody: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100000),
    ),
    LogPublishingOptions: Schema_optionalKey(
      optionalRestJsonMember(LogPublishingOptions),
    ),
    VpcOptions: Schema_optionalKey(optionalRestJsonMember(VpcOptions)),
    BufferOptions: Schema_optionalKey(optionalRestJsonMember(BufferOptions)),
    EncryptionAtRestOptions: Schema_optionalKey(
      optionalRestJsonMember(EncryptionAtRestOptions),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    PipelineRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreatePipelineRequest = typeof CreatePipelineRequest.Type;

export const VpcEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VpcEndpointId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    VpcId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    VpcOptions: Schema_optionalKey(optionalRestJsonMember(VpcOptions)),
  }).annotate({ identifier: "VpcEndpoint" }),
);

export type VpcEndpoint = typeof VpcEndpoint.Type;

export const ListPipelinesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(3000),
            schemaPattern_6,
          ),
        ),
      ),
      Pipelines: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PipelineSummary)),
      ),
    }),
);

export type ListPipelinesResponseContent =
  typeof ListPipelinesResponseContent.Type;

export const ChangeProgressStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(ChangeProgressStatuses)),
    TotalNumberOfStages: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    ChangeProgressStages: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ChangeProgressStage)),
    ),
  }).annotate({ identifier: "ChangeProgressStatus" }),
);

export type ChangeProgressStatus = typeof ChangeProgressStatus.Type;

export const Pipeline = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PipelineName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PipelineArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MinUnits: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    MaxUnits: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(PipelineStatus)),
    StatusReason: Schema_optionalKey(
      optionalRestJsonMember(PipelineStatusReason),
    ),
    PipelineConfigurationBody: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    IngestEndpointUrls: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    LogPublishingOptions: Schema_optionalKey(
      optionalRestJsonMember(LogPublishingOptions),
    ),
    VpcEndpoints: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(VpcEndpoint)),
    ),
    BufferOptions: Schema_optionalKey(optionalRestJsonMember(BufferOptions)),
    EncryptionAtRestOptions: Schema_optionalKey(
      optionalRestJsonMember(EncryptionAtRestOptions),
    ),
    VpcEndpointService: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    ServiceVpcEndpoints: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ServiceVpcEndpoint)),
    ),
    Destinations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PipelineDestination)),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    PipelineRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "Pipeline" }),
);

export type Pipeline = typeof Pipeline.Type;

export const GetPipelineChangeProgressResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChangeProgressStatuses: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ChangeProgressStatus)),
      ),
    }),
  );

export type GetPipelineChangeProgressResponseContent =
  typeof GetPipelineChangeProgressResponseContent.Type;

export const CreatePipelineResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Pipeline: Schema_optionalKey(optionalRestJsonMember(Pipeline)),
    }),
);

export type CreatePipelineResponseContent =
  typeof CreatePipelineResponseContent.Type;

export const GetPipelineResponseContent = CreatePipelineResponseContent;

export type GetPipelineResponseContent = typeof GetPipelineResponseContent.Type;

export const StartPipelineResponseContent = CreatePipelineResponseContent;

export type StartPipelineResponseContent =
  typeof StartPipelineResponseContent.Type;

export const StopPipelineResponseContent = CreatePipelineResponseContent;

export type StopPipelineResponseContent =
  typeof StopPipelineResponseContent.Type;

export const UpdatePipelineResponseContent = CreatePipelineResponseContent;

export type UpdatePipelineResponseContent =
  typeof UpdatePipelineResponseContent.Type;
