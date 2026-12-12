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
  Json as Schema_Json,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Uint8Array as Schema_Uint8Array,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([\\+-]?\\d{4}(?!\\d{2}\\b))((-?)((0[1-9]|1[0-2])(\\3([12]\\d|0[1-9]|3[01]))?|W([0-4]\\d|5[0-2])(-?[1-7])?|(00[1-9]|0[1-9]\\d|[12]\\d{2}|3([0-5]\\d|6[1-6])))([T\\s]((([01]\\d|2[0-3])((:?)[0-5]\\d)?|24:?00)([\\.,]\\d+(?!:))?)?(\\17[0-5]\\d([\\.,]\\d+)?)?([zZ]|([\\+-])([01]\\d|2[0-3]):?([0-5]\\d)?)?)?)?$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-fA-F0-9]{16}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-fA-F0-9]{6}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-fA-F0-9]{64}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(([0-9A-Fa-f]{2}-){7}|([0-9A-Fa-f]{2}:){7}|([0-9A-Fa-f]{2}\\s){7}|([0-9A-Fa-f]{2}){7})([0-9A-Fa-f]{2})$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-fA-F0-9]{32}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-fA-F0-9]{8}$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    ResourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const AssociateMulticastGroupWithFuotaTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
      MulticastGroupId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
    }),
  );

export type AssociateMulticastGroupWithFuotaTaskRequest =
  typeof AssociateMulticastGroupWithFuotaTaskRequest.Type;

export const AssociateWirelessDeviceWithFuotaTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
      WirelessDeviceId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
    }),
  );

export type AssociateWirelessDeviceWithFuotaTaskRequest =
  typeof AssociateWirelessDeviceWithFuotaTaskRequest.Type;

export const AssociateWirelessDeviceWithMulticastGroupRequest =
  AssociateWirelessDeviceWithFuotaTaskRequest;

export type AssociateWirelessDeviceWithMulticastGroupRequest =
  typeof AssociateWirelessDeviceWithMulticastGroupRequest.Type;

export const AssociateWirelessDeviceWithThingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
      ThingArn: Schema_String,
    }),
  );

export type AssociateWirelessDeviceWithThingRequest =
  typeof AssociateWirelessDeviceWithThingRequest.Type;

export const AssociateWirelessGatewayWithCertificateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
      IotCertificateId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(4096),
      ),
    }),
  );

export type AssociateWirelessGatewayWithCertificateRequest =
  typeof AssociateWirelessGatewayWithCertificateRequest.Type;

export const AssociateWirelessGatewayWithCertificateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IotCertificateId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
    }),
  );

export type AssociateWirelessGatewayWithCertificateResponseContent =
  typeof AssociateWirelessGatewayWithCertificateResponseContent.Type;

export const AssociateWirelessGatewayWithThingRequest =
  AssociateWirelessDeviceWithThingRequest;

export type AssociateWirelessGatewayWithThingRequest =
  typeof AssociateWirelessGatewayWithThingRequest.Type;

export const CancelMulticastGroupSessionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
    }),
  );

export type CancelMulticastGroupSessionRequest =
  typeof CancelMulticastGroupSessionRequest.Type;

export const CreateDestinationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type CreateDestinationResponseContent =
  typeof CreateDestinationResponseContent.Type;

export const CreateDeviceProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    }),
  );

export type CreateDeviceProfileResponseContent =
  typeof CreateDeviceProfileResponseContent.Type;

export const CreateFuotaTaskResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    }),
);

export type CreateFuotaTaskResponseContent =
  typeof CreateFuotaTaskResponseContent.Type;

export const CreateMulticastGroupResponseContent =
  CreateFuotaTaskResponseContent;

export type CreateMulticastGroupResponseContent =
  typeof CreateMulticastGroupResponseContent.Type;

export const CreateNetworkAnalyzerConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1124),
          ),
        ),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type CreateNetworkAnalyzerConfigurationResponseContent =
  typeof CreateNetworkAnalyzerConfigurationResponseContent.Type;

export const CreateServiceProfileResponseContent =
  CreateDeviceProfileResponseContent;

export type CreateServiceProfileResponseContent =
  typeof CreateServiceProfileResponseContent.Type;

export const CreateWirelessDeviceResponseContent =
  CreateDeviceProfileResponseContent;

export type CreateWirelessDeviceResponseContent =
  typeof CreateWirelessDeviceResponseContent.Type;

export const CreateWirelessGatewayResponseContent =
  CreateDeviceProfileResponseContent;

export type CreateWirelessGatewayResponseContent =
  typeof CreateWirelessGatewayResponseContent.Type;

export const CreateWirelessGatewayTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
      WirelessGatewayTaskDefinitionId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(36),
        schemaPattern_3,
      ),
    }),
  );

export type CreateWirelessGatewayTaskRequest =
  typeof CreateWirelessGatewayTaskRequest.Type;

export const CreateWirelessGatewayTaskDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(36),
            schemaPattern_3,
          ),
        ),
      ),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateWirelessGatewayTaskDefinitionResponseContent =
  typeof CreateWirelessGatewayTaskDefinitionResponseContent.Type;

export const DeleteDestinationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
  }),
);

export type DeleteDestinationRequest = typeof DeleteDestinationRequest.Type;

export const DeleteDeviceProfileRequest = CancelMulticastGroupSessionRequest;

export type DeleteDeviceProfileRequest = typeof DeleteDeviceProfileRequest.Type;

export const DeleteFuotaTaskRequest = CancelMulticastGroupSessionRequest;

export type DeleteFuotaTaskRequest = typeof DeleteFuotaTaskRequest.Type;

export const DeleteMulticastGroupRequest = CancelMulticastGroupSessionRequest;

export type DeleteMulticastGroupRequest =
  typeof DeleteMulticastGroupRequest.Type;

export const DeleteNetworkAnalyzerConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern,
      ),
    }),
  );

export type DeleteNetworkAnalyzerConfigurationRequest =
  typeof DeleteNetworkAnalyzerConfigurationRequest.Type;

export const DeleteServiceProfileRequest = CancelMulticastGroupSessionRequest;

export type DeleteServiceProfileRequest =
  typeof DeleteServiceProfileRequest.Type;

export const DeleteWirelessDeviceRequest = CancelMulticastGroupSessionRequest;

export type DeleteWirelessDeviceRequest =
  typeof DeleteWirelessDeviceRequest.Type;

export const DeleteWirelessDeviceImportTaskRequest =
  CancelMulticastGroupSessionRequest;

export type DeleteWirelessDeviceImportTaskRequest =
  typeof DeleteWirelessDeviceImportTaskRequest.Type;

export const DeleteWirelessGatewayRequest = CancelMulticastGroupSessionRequest;

export type DeleteWirelessGatewayRequest =
  typeof DeleteWirelessGatewayRequest.Type;

export const DeleteWirelessGatewayTaskRequest =
  CancelMulticastGroupSessionRequest;

export type DeleteWirelessGatewayTaskRequest =
  typeof DeleteWirelessGatewayTaskRequest.Type;

export const DeleteWirelessGatewayTaskDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(36),
        schemaPattern_3,
      ),
    }),
  );

export type DeleteWirelessGatewayTaskDefinitionRequest =
  typeof DeleteWirelessGatewayTaskDefinitionRequest.Type;

export const DisassociateMulticastGroupFromFuotaTaskRequest =
  AssociateMulticastGroupWithFuotaTaskRequest;

export type DisassociateMulticastGroupFromFuotaTaskRequest =
  typeof DisassociateMulticastGroupFromFuotaTaskRequest.Type;

export const DisassociateWirelessDeviceFromFuotaTaskRequest =
  AssociateWirelessDeviceWithFuotaTaskRequest;

export type DisassociateWirelessDeviceFromFuotaTaskRequest =
  typeof DisassociateWirelessDeviceFromFuotaTaskRequest.Type;

export const DisassociateWirelessDeviceFromMulticastGroupRequest =
  AssociateWirelessDeviceWithFuotaTaskRequest;

export type DisassociateWirelessDeviceFromMulticastGroupRequest =
  typeof DisassociateWirelessDeviceFromMulticastGroupRequest.Type;

export const DisassociateWirelessDeviceFromThingRequest =
  CancelMulticastGroupSessionRequest;

export type DisassociateWirelessDeviceFromThingRequest =
  typeof DisassociateWirelessDeviceFromThingRequest.Type;

export const DisassociateWirelessGatewayFromCertificateRequest =
  CancelMulticastGroupSessionRequest;

export type DisassociateWirelessGatewayFromCertificateRequest =
  typeof DisassociateWirelessGatewayFromCertificateRequest.Type;

export const DisassociateWirelessGatewayFromThingRequest =
  CancelMulticastGroupSessionRequest;

export type DisassociateWirelessGatewayFromThingRequest =
  typeof DisassociateWirelessGatewayFromThingRequest.Type;

export const GetDestinationRequest = DeleteDestinationRequest;

export type GetDestinationRequest = typeof GetDestinationRequest.Type;

export const GetDeviceProfileRequest = CancelMulticastGroupSessionRequest;

export type GetDeviceProfileRequest = typeof GetDeviceProfileRequest.Type;

export const GetEventConfigurationByResourceTypesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_Never),
  );

export type GetEventConfigurationByResourceTypesRequest =
  typeof GetEventConfigurationByResourceTypesRequest.Type;

export const GetFuotaTaskRequest = CancelMulticastGroupSessionRequest;

export type GetFuotaTaskRequest = typeof GetFuotaTaskRequest.Type;

export const GetLogLevelsByResourceTypesRequest =
  GetEventConfigurationByResourceTypesRequest;

export type GetLogLevelsByResourceTypesRequest =
  typeof GetLogLevelsByResourceTypesRequest.Type;

export const GetMetricConfigurationRequest =
  GetEventConfigurationByResourceTypesRequest;

export type GetMetricConfigurationRequest =
  typeof GetMetricConfigurationRequest.Type;

export const GetMulticastGroupRequest = CancelMulticastGroupSessionRequest;

export type GetMulticastGroupRequest = typeof GetMulticastGroupRequest.Type;

export const GetMulticastGroupSessionRequest =
  CancelMulticastGroupSessionRequest;

export type GetMulticastGroupSessionRequest =
  typeof GetMulticastGroupSessionRequest.Type;

export const GetNetworkAnalyzerConfigurationRequest =
  DeleteNetworkAnalyzerConfigurationRequest;

export type GetNetworkAnalyzerConfigurationRequest =
  typeof GetNetworkAnalyzerConfigurationRequest.Type;

export const GetPositionEstimateResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GeoJsonPayload: Schema_optionalKey(
        Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
      ),
    }),
);

export type GetPositionEstimateResponse =
  typeof GetPositionEstimateResponse.Type;

export const GetResourceLogLevelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceIdentifier: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
    ResourceType: Schema_String,
  }),
);

export type GetResourceLogLevelRequest = typeof GetResourceLogLevelRequest.Type;

export const GetResourcePositionResponse = GetPositionEstimateResponse;

export type GetResourcePositionResponse =
  typeof GetResourcePositionResponse.Type;

export const GetServiceProfileRequest = CancelMulticastGroupSessionRequest;

export type GetServiceProfileRequest = typeof GetServiceProfileRequest.Type;

export const GetWirelessDeviceImportTaskRequest =
  CancelMulticastGroupSessionRequest;

export type GetWirelessDeviceImportTaskRequest =
  typeof GetWirelessDeviceImportTaskRequest.Type;

export const GetWirelessDeviceStatisticsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WirelessDeviceId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
    }),
  );

export type GetWirelessDeviceStatisticsRequest =
  typeof GetWirelessDeviceStatisticsRequest.Type;

export const GetWirelessGatewayCertificateRequest =
  CancelMulticastGroupSessionRequest;

export type GetWirelessGatewayCertificateRequest =
  typeof GetWirelessGatewayCertificateRequest.Type;

export const GetWirelessGatewayCertificateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IotCertificateId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      LoRaWANNetworkServerCertificateId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
    }),
  );

export type GetWirelessGatewayCertificateResponseContent =
  typeof GetWirelessGatewayCertificateResponseContent.Type;

export const GetWirelessGatewayFirmwareInformationRequest =
  CancelMulticastGroupSessionRequest;

export type GetWirelessGatewayFirmwareInformationRequest =
  typeof GetWirelessGatewayFirmwareInformationRequest.Type;

export const GetWirelessGatewayStatisticsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WirelessGatewayId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
    }),
  );

export type GetWirelessGatewayStatisticsRequest =
  typeof GetWirelessGatewayStatisticsRequest.Type;

export const GetWirelessGatewayTaskRequest = CancelMulticastGroupSessionRequest;

export type GetWirelessGatewayTaskRequest =
  typeof GetWirelessGatewayTaskRequest.Type;

export const GetWirelessGatewayTaskDefinitionRequest =
  DeleteWirelessGatewayTaskDefinitionRequest;

export type GetWirelessGatewayTaskDefinitionRequest =
  typeof GetWirelessGatewayTaskDefinitionRequest.Type;

export const ListDestinationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
  }),
);

export type ListDestinationsRequest = typeof ListDestinationsRequest.Type;

export const ListFuotaTasksRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
  }),
);

export type ListFuotaTasksRequest = typeof ListFuotaTasksRequest.Type;

export const ListMulticastGroupsRequest = ListFuotaTasksRequest;

export type ListMulticastGroupsRequest = typeof ListMulticastGroupsRequest.Type;

export const ListMulticastGroupsByFuotaTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
    }),
  );

export type ListMulticastGroupsByFuotaTaskRequest =
  typeof ListMulticastGroupsByFuotaTaskRequest.Type;

export const ListNetworkAnalyzerConfigurationsRequest = ListDestinationsRequest;

export type ListNetworkAnalyzerConfigurationsRequest =
  typeof ListNetworkAnalyzerConfigurationsRequest.Type;

export const ListPartnerAccountsRequest = ListFuotaTasksRequest;

export type ListPartnerAccountsRequest = typeof ListPartnerAccountsRequest.Type;

export const ListServiceProfilesRequest = ListFuotaTasksRequest;

export type ListServiceProfilesRequest = typeof ListServiceProfilesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListWirelessDeviceImportTasksRequest = ListDestinationsRequest;

export type ListWirelessDeviceImportTasksRequest =
  typeof ListWirelessDeviceImportTasksRequest.Type;

export const ListWirelessGatewaysRequest = ListFuotaTasksRequest;

export type ListWirelessGatewaysRequest =
  typeof ListWirelessGatewaysRequest.Type;

export const ResetAllResourceLogLevelsRequest =
  GetEventConfigurationByResourceTypesRequest;

export type ResetAllResourceLogLevelsRequest =
  typeof ResetAllResourceLogLevelsRequest.Type;

export const ResetResourceLogLevelRequest = GetResourceLogLevelRequest;

export type ResetResourceLogLevelRequest =
  typeof ResetResourceLogLevelRequest.Type;

export const SendDataToMulticastGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MessageId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    }),
  );

export type SendDataToMulticastGroupResponseContent =
  typeof SendDataToMulticastGroupResponseContent.Type;

export const SendDataToWirelessDeviceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MessageId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type SendDataToWirelessDeviceResponseContent =
  typeof SendDataToWirelessDeviceResponseContent.Type;

export const StartSingleWirelessDeviceImportTaskResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
    }),
  );

export type StartSingleWirelessDeviceImportTaskResponseContent =
  typeof StartSingleWirelessDeviceImportTaskResponseContent.Type;

export const StartWirelessDeviceImportTaskResponseContent =
  StartSingleWirelessDeviceImportTaskResponseContent;

export type StartWirelessDeviceImportTaskResponseContent =
  typeof StartWirelessDeviceImportTaskResponseContent.Type;

export const TooManyTagsException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    ResourceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
        ),
      ),
    ),
  }),
);

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const TestWirelessDeviceRequest = CancelMulticastGroupSessionRequest;

export type TestWirelessDeviceRequest = typeof TestWirelessDeviceRequest.Type;

export const TestWirelessDeviceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Result: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type TestWirelessDeviceResponseContent =
  typeof TestWirelessDeviceResponseContent.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
    TagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateWirelessGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      JoinEuiFilters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Array(Schema_String.check(schemaPattern_5)).check(
              Schema_isMinLength(2),
              Schema_isMaxLength(2),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(3)),
        ),
      ),
      NetIdFilters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_6)).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      MaxEirp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "float" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(30).annotate({
              expected: "a value less than or equal to 30",
            }),
          ),
        ),
      ),
    }),
);

export type UpdateWirelessGatewayRequest =
  typeof UpdateWirelessGatewayRequest.Type;

export const SidewalkAccountInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AmazonId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    AppServerPrivateKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "SidewalkAccountInfo" }),
);

export type SidewalkAccountInfo = typeof SidewalkAccountInfo.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    Value: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ExpressionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExpressionType" }),
);

export type ExpressionType = typeof ExpressionType.Type;

export const LoRaWANDeviceProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SupportsClassB: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    ClassBTimeout: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    PingSlotPeriod: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(32).annotate({
            expected: "a value greater than or equal to 32",
          }),
          Schema_isLessThanOrEqualTo(4096).annotate({
            expected: "a value less than or equal to 4096",
          }),
        ),
      ),
    ),
    PingSlotDr: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(15).annotate({
            expected: "a value less than or equal to 15",
          }),
        ),
      ),
    ),
    PingSlotFreq: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1000000).annotate({
            expected: "a value greater than or equal to 1000000",
          }),
          Schema_isLessThanOrEqualTo(16700000).annotate({
            expected: "a value less than or equal to 16700000",
          }),
        ),
      ),
    ),
    SupportsClassC: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    ClassCTimeout: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    MacVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    RegParamsRevision: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    RxDelay1: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(15).annotate({
            expected: "a value less than or equal to 15",
          }),
        ),
      ),
    ),
    RxDrOffset1: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(7).annotate({
            expected: "a value less than or equal to 7",
          }),
        ),
      ),
    ),
    RxDataRate2: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(15).annotate({
            expected: "a value less than or equal to 15",
          }),
        ),
      ),
    ),
    RxFreq2: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1000000).annotate({
            expected: "a value greater than or equal to 1000000",
          }),
          Schema_isLessThanOrEqualTo(16700000).annotate({
            expected: "a value less than or equal to 16700000",
          }),
        ),
      ),
    ),
    FactoryPresetFreqsList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1000000).annotate({
              expected: "a value greater than or equal to 1000000",
            }),
            Schema_isLessThanOrEqualTo(16700000).annotate({
              expected: "a value less than or equal to 16700000",
            }),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(20)),
      ),
    ),
    MaxEirp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(15).annotate({
            expected: "a value less than or equal to 15",
          }),
        ),
      ),
    ),
    MaxDutyCycle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    RfRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    SupportsJoin: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Supports32BitFCnt: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "LoRaWANDeviceProfile" }),
);

export type LoRaWANDeviceProfile = typeof LoRaWANDeviceProfile.Type;

export const SidewalkCreateDeviceProfile = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "SidewalkCreateDeviceProfile" }),
);

export type SidewalkCreateDeviceProfile =
  typeof SidewalkCreateDeviceProfile.Type;

export const LoRaWANServiceProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AddGwMetadata: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    DrMin: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(15).annotate({
            expected: "a value less than or equal to 15",
          }),
        ),
      ),
    ),
    DrMax: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(15).annotate({
            expected: "a value less than or equal to 15",
          }),
        ),
      ),
    ),
    PrAllowed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    RaAllowed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    TxPowerIndexMin: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(15).annotate({
            expected: "a value less than or equal to 15",
          }),
        ),
      ),
    ),
    TxPowerIndexMax: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(15).annotate({
            expected: "a value less than or equal to 15",
          }),
        ),
      ),
    ),
    NbTransMin: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(15).annotate({
            expected: "a value less than or equal to 15",
          }),
        ),
      ),
    ),
    NbTransMax: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(15).annotate({
            expected: "a value less than or equal to 15",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "LoRaWANServiceProfile" }),
);

export type LoRaWANServiceProfile = typeof LoRaWANServiceProfile.Type;

export const WirelessDeviceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WirelessDeviceType" }),
);

export type WirelessDeviceType = typeof WirelessDeviceType.Type;

export const PositioningConfigStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PositioningConfigStatus" }),
);

export type PositioningConfigStatus = typeof PositioningConfigStatus.Type;

export const WirelessGatewayTaskStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WirelessGatewayTaskStatus" }),
);

export type WirelessGatewayTaskStatus = typeof WirelessGatewayTaskStatus.Type;

export const PartnerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PartnerType" }),
);

export type PartnerType = typeof PartnerType.Type;

export const FuotaTaskStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FuotaTaskStatus" }),
);

export type FuotaTaskStatus = typeof FuotaTaskStatus.Type;

export const LoRaWANFuotaTaskGetInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RfRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    StartTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "LoRaWANFuotaTaskGetInfo" }),
);

export type LoRaWANFuotaTaskGetInfo = typeof LoRaWANFuotaTaskGetInfo.Type;

export const LogLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LogLevel" }),
);

export type LogLevel = typeof LogLevel.Type;

export const LoRaWANMulticastSession = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DlDr: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(15).annotate({
            expected: "a value less than or equal to 15",
          }),
        ),
      ),
    ),
    DlFreq: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(100000000).annotate({
            expected: "a value greater than or equal to 100000000",
          }),
          Schema_isLessThanOrEqualTo(1000000000).annotate({
            expected: "a value less than or equal to 1000000000",
          }),
        ),
      ),
    ),
    SessionStartTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    SessionTimeout: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          Schema_isLessThanOrEqualTo(172800).annotate({
            expected: "a value less than or equal to 172800",
          }),
        ),
      ),
    ),
    PingSlotPeriod: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(32).annotate({
            expected: "a value greater than or equal to 32",
          }),
          Schema_isLessThanOrEqualTo(4096).annotate({
            expected: "a value less than or equal to 4096",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "LoRaWANMulticastSession" }),
);

export type LoRaWANMulticastSession = typeof LoRaWANMulticastSession.Type;

export const SidewalkAccountInfoWithFingerprint =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AmazonId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      Fingerprint: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(64),
            Schema_isMaxCodePoints(64),
            schemaPattern_7,
          ),
        ),
      ),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "SidewalkAccountInfoWithFingerprint" }),
  );

export type SidewalkAccountInfoWithFingerprint =
  typeof SidewalkAccountInfoWithFingerprint.Type;

export const PositionResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PositionResourceType" }),
);

export type PositionResourceType = typeof PositionResourceType.Type;

export const Accuracy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HorizontalAccuracy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    VerticalAccuracy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Accuracy" }),
);

export type Accuracy = typeof Accuracy.Type;

export const PositionSolverType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PositionSolverType" }),
);

export type PositionSolverType = typeof PositionSolverType.Type;

export const PositionSolverProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PositionSolverProvider" }),
);

export type PositionSolverProvider = typeof PositionSolverProvider.Type;

export const WiFiAccessPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MacAddress: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(17),
      schemaPattern_9,
    ),
    Rss: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(-128).annotate({
        expected: "a value greater than or equal to -128",
      }),
      Schema_isLessThanOrEqualTo(0).annotate({
        expected: "a value less than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "WiFiAccessPoint" }),
);

export type WiFiAccessPoint = typeof WiFiAccessPoint.Type;

export const Ip = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IpAddress: Schema_String,
  }).annotate({ identifier: "Ip" }),
);

export type Ip = typeof Ip.Type;

export const Gnss = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Payload: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
    ),
    CaptureTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    CaptureTimeAccuracy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    AssistPosition: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
        ).check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      ),
    ),
    AssistAltitude: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    Use2DSolver: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "Gnss" }),
);

export type Gnss = typeof Gnss.Type;

export const IdentifierType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IdentifierType" }),
);

export type IdentifierType = typeof IdentifierType.Type;

export const EventNotificationPartnerType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "EventNotificationPartnerType" }),
);

export type EventNotificationPartnerType =
  typeof EventNotificationPartnerType.Type;

export const WirelessGatewayServiceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WirelessGatewayServiceType" }),
);

export type WirelessGatewayServiceType = typeof WirelessGatewayServiceType.Type;

export const LoRaWANGetServiceProfileInfo = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      UlRate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      ),
      UlBucketSize: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      ),
      UlRatePolicy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      DlRate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      ),
      DlBucketSize: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      ),
      DlRatePolicy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      AddGwMetadata: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      DevStatusReqFreq: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      ),
      ReportDevStatusBattery: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      ReportDevStatusMargin: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      DrMin: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(15).annotate({
              expected: "a value less than or equal to 15",
            }),
          ),
        ),
      ),
      DrMax: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(15).annotate({
              expected: "a value less than or equal to 15",
            }),
          ),
        ),
      ),
      ChannelMask: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      PrAllowed: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      HrAllowed: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      RaAllowed: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      NwkGeoLoc: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      TargetPer: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      MinGwDiversity: Schema_optionalKey(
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
      TxPowerIndexMin: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(15).annotate({
              expected: "a value less than or equal to 15",
            }),
          ),
        ),
      ),
      TxPowerIndexMax: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(15).annotate({
              expected: "a value less than or equal to 15",
            }),
          ),
        ),
      ),
      NbTransMin: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(15).annotate({
              expected: "a value less than or equal to 15",
            }),
          ),
        ),
      ),
      NbTransMax: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(15).annotate({
              expected: "a value less than or equal to 15",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "LoRaWANGetServiceProfileInfo" }),
);

export type LoRaWANGetServiceProfileInfo =
  typeof LoRaWANGetServiceProfileInfo.Type;

export const WirelessDeviceIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WirelessDeviceIdType" }),
);

export type WirelessDeviceIdType = typeof WirelessDeviceIdType.Type;

export const ImportTaskStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImportTaskStatus" }),
);

export type ImportTaskStatus = typeof ImportTaskStatus.Type;

export const WirelessGatewayIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WirelessGatewayIdType" }),
);

export type WirelessGatewayIdType = typeof WirelessGatewayIdType.Type;

export const ConnectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectionStatus" }),
);

export type ConnectionStatus = typeof ConnectionStatus.Type;

export const DeviceProfileType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeviceProfileType" }),
);

export type DeviceProfileType = typeof DeviceProfileType.Type;

export const DeviceProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
  }).annotate({ identifier: "DeviceProfile" }),
);

export type DeviceProfile = typeof DeviceProfile.Type;

export const OnboardStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OnboardStatus" }),
);

export type OnboardStatus = typeof OnboardStatus.Type;

export const EventNotificationResourceType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "EventNotificationResourceType" }),
);

export type EventNotificationResourceType =
  typeof EventNotificationResourceType.Type;

export const FuotaTask = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
  }).annotate({ identifier: "FuotaTask" }),
);

export type FuotaTask = typeof FuotaTask.Type;

export const MulticastGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
  }).annotate({ identifier: "MulticastGroup" }),
);

export type MulticastGroup = typeof MulticastGroup.Type;

export const MulticastGroupByFuotaTask = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
  }).annotate({ identifier: "MulticastGroupByFuotaTask" }),
);

export type MulticastGroupByFuotaTask = typeof MulticastGroupByFuotaTask.Type;

export const NetworkAnalyzerConfigurations = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1124),
          ),
        ),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({ identifier: "NetworkAnalyzerConfigurations" }),
);

export type NetworkAnalyzerConfigurations =
  typeof NetworkAnalyzerConfigurations.Type;

export const ServiceProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
  }).annotate({ identifier: "ServiceProfile" }),
);

export type ServiceProfile = typeof ServiceProfile.Type;

export const WirelessGatewayTaskDefinitionType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "WirelessGatewayTaskDefinitionType" }),
  );

export type WirelessGatewayTaskDefinitionType =
  typeof WirelessGatewayTaskDefinitionType.Type;

export const LoRaWANStartFuotaTask = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "LoRaWANStartFuotaTask" }),
);

export type LoRaWANStartFuotaTask = typeof LoRaWANStartFuotaTask.Type;

export const SidewalkUpdateAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppServerPrivateKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "SidewalkUpdateAccount" }),
);

export type SidewalkUpdateAccount = typeof SidewalkUpdateAccount.Type;

export const SidewalkUpdateImportInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeviceCreationFile: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "SidewalkUpdateImportInfo" }),
);

export type SidewalkUpdateImportInfo = typeof SidewalkUpdateImportInfo.Type;

export const SupportedRfRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SupportedRfRegion" }),
);

export type SupportedRfRegion = typeof SupportedRfRegion.Type;

export const DlClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "DlClass" }),
  ),
);

export type DlClass = typeof DlClass.Type;

export const ParticipatingGatewaysMulticast = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GatewayList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(20)),
        ),
      ),
      TransmissionInterval: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(60000).annotate({
              expected: "a value less than or equal to 60000",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "ParticipatingGatewaysMulticast" }),
);

export type ParticipatingGatewaysMulticast =
  typeof ParticipatingGatewaysMulticast.Type;

export const DefaultSessionParametersMulticast =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DlDr: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(15).annotate({
              expected: "a value less than or equal to 15",
            }),
          ),
        ),
      ),
      DlFreq: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(100000000).annotate({
              expected: "a value greater than or equal to 100000000",
            }),
            Schema_isLessThanOrEqualTo(1000000000).annotate({
              expected: "a value less than or equal to 1000000000",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "DefaultSessionParametersMulticast" }),
  );

export type DefaultSessionParametersMulticast =
  typeof DefaultSessionParametersMulticast.Type;

export const WirelessDeviceFrameInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WirelessDeviceFrameInfo" }),
);

export type WirelessDeviceFrameInfo = typeof WirelessDeviceFrameInfo.Type;

export const MulticastFrameInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MulticastFrameInfo" }),
);

export type MulticastFrameInfo = typeof MulticastFrameInfo.Type;

export const OtaaV1_1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppKey: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    NwkKey: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    JoinEui: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
  }).annotate({ identifier: "OtaaV1_1" }),
);

export type OtaaV1_1 = typeof OtaaV1_1.Type;

export const OtaaV1_0_x = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppKey: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    AppEui: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    JoinEui: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    GenAppKey: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
  }).annotate({ identifier: "OtaaV1_0_x" }),
);

export type OtaaV1_0_x = typeof OtaaV1_0_x.Type;

export const SidewalkPositioning = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DestinationName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "SidewalkPositioning" }),
);

export type SidewalkPositioning = typeof SidewalkPositioning.Type;

export const Beaconing = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataRate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(15).annotate({
            expected: "a value less than or equal to 15",
          }),
        ),
      ),
    ),
    Frequencies: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(100000000).annotate({
              expected: "a value greater than or equal to 100000000",
            }),
            Schema_isLessThanOrEqualTo(1000000000).annotate({
              expected: "a value less than or equal to 1000000000",
            }),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "Beaconing" }),
);

export type Beaconing = typeof Beaconing.Type;

export const DakCertificateMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CertificateId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
    MaxAllowedSignature: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    FactorySupport: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ApId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    DeviceTypeId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "DakCertificateMetadata" }),
);

export type DakCertificateMetadata = typeof DakCertificateMetadata.Type;

export const WirelessGatewayType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WirelessGatewayType" }),
);

export type WirelessGatewayType = typeof WirelessGatewayType.Type;

export const FuotaTaskType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FuotaTaskType" }),
);

export type FuotaTaskType = typeof FuotaTaskType.Type;

export const SummaryMetricConfigurationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "SummaryMetricConfigurationStatus" }),
  );

export type SummaryMetricConfigurationStatus =
  typeof SummaryMetricConfigurationStatus.Type;

export const MetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "MetricName" }),
  ),
);

export type MetricName = typeof MetricName.Type;

export const AggregationPeriod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AggregationPeriod" }),
);

export type AggregationPeriod = typeof AggregationPeriod.Type;

export const MetricQueryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MetricQueryStatus" }),
);

export type MetricQueryStatus = typeof MetricQueryStatus.Type;

export const MetricQueryValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Min: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Max: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Sum: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Avg: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Std: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    P90: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "MetricQueryValue" }),
);

export type MetricQueryValue = typeof MetricQueryValue.Type;

export const GnssCapture = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Payload: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
    ),
    CaptureTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "GnssCapture" }),
);

export type GnssCapture = typeof GnssCapture.Type;

export const WiFiCellular = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConfidencePercent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 68 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(50).annotate({
            expected: "a value greater than or equal to 50",
          }),
          Schema_isLessThanOrEqualTo(99).annotate({
            expected: "a value less than or equal to 99",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "WiFiCellular" }),
);

export type WiFiCellular = typeof WiFiCellular.Type;

export const EventNotificationTopicStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "EventNotificationTopicStatus" }),
);

export type EventNotificationTopicStatus =
  typeof EventNotificationTopicStatus.Type;

export const WirelessDeviceSidewalkStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "WirelessDeviceSidewalkStatus" }),
);

export type WirelessDeviceSidewalkStatus =
  typeof WirelessDeviceSidewalkStatus.Type;

export const LoRaWANGatewayMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GatewayEui: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    Snr: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Rssi: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "LoRaWANGatewayMetadata" }),
);

export type LoRaWANGatewayMetadata = typeof LoRaWANGatewayMetadata.Type;

export const LoRaWANPublicGatewayMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProviderNetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      Rssi: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Snr: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      RfRegion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      DlAllowed: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "LoRaWANPublicGatewayMetadata" }),
);

export type LoRaWANPublicGatewayMetadata =
  typeof LoRaWANPublicGatewayMetadata.Type;

export const BatteryLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BatteryLevel" }),
);

export type BatteryLevel = typeof BatteryLevel.Type;

export const Event = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Event" }),
);

export type Event = typeof Event.Type;

export const DeviceState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeviceState" }),
);

export type DeviceState = typeof DeviceState.Type;

export const LoRaWANGatewayVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PackageVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    Model: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    Station: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
  }).annotate({ identifier: "LoRaWANGatewayVersion" }),
);

export type LoRaWANGatewayVersion = typeof LoRaWANGatewayVersion.Type;

export const LoRaWANListDevice = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DevEui: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
  }).annotate({ identifier: "LoRaWANListDevice" }),
);

export type LoRaWANListDevice = typeof LoRaWANListDevice.Type;

export const FuotaDeviceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FuotaDeviceStatus" }),
);

export type FuotaDeviceStatus = typeof FuotaDeviceStatus.Type;

export const LoRaWANMulticastMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FPort: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(223).annotate({
            expected: "a value less than or equal to 223",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "LoRaWANMulticastMetadata" }),
);

export type LoRaWANMulticastMetadata = typeof LoRaWANMulticastMetadata.Type;

export const UpdateAbpV1_1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FCntStart: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "UpdateAbpV1_1" }),
);

export type UpdateAbpV1_1 = typeof UpdateAbpV1_1.Type;

export const UpdateAbpV1_0_x = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FCntStart: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "UpdateAbpV1_0_x" }),
);

export type UpdateAbpV1_0_x = typeof UpdateAbpV1_0_x.Type;

export const SessionKeysAbpV1_1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FNwkSIntKey: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    SNwkSIntKey: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    NwkSEncKey: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    AppSKey: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
  }).annotate({ identifier: "SessionKeysAbpV1_1" }),
);

export type SessionKeysAbpV1_1 = typeof SessionKeysAbpV1_1.Type;

export const SessionKeysAbpV1_0_x = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NwkSKey: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    AppSKey: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
  }).annotate({ identifier: "SessionKeysAbpV1_0_x" }),
);

export type SessionKeysAbpV1_0_x = typeof SessionKeysAbpV1_0_x.Type;

export const Positioning = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClockSync: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(223).annotate({
            expected: "a value less than or equal to 223",
          }),
        ),
      ),
    ),
    Stream: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(223).annotate({
            expected: "a value less than or equal to 223",
          }),
        ),
      ),
    ),
    Gnss: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(223).annotate({
            expected: "a value less than or equal to 223",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Positioning" }),
);

export type Positioning = typeof Positioning.Type;

export const WirelessGatewayEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WirelessGatewayEvent" }),
);

export type WirelessGatewayEvent = typeof WirelessGatewayEvent.Type;

export const WirelessDeviceEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WirelessDeviceEvent" }),
);

export type WirelessDeviceEvent = typeof WirelessDeviceEvent.Type;

export const FuotaTaskEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FuotaTaskEvent" }),
);

export type FuotaTaskEvent = typeof FuotaTaskEvent.Type;

export const DimensionName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "DimensionName" }),
  ),
);

export type DimensionName = typeof DimensionName.Type;

export const PositionConfigurationStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "PositionConfigurationStatus" }),
);

export type PositionConfigurationStatus =
  typeof PositionConfigurationStatus.Type;

export const PositionConfigurationFec = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PositionConfigurationFec" }),
);

export type PositionConfigurationFec = typeof PositionConfigurationFec.Type;

export const GsmLocalId = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Bsic: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(63).annotate({
        expected: "a value less than or equal to 63",
      }),
    ),
    Bcch: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(1023).annotate({
        expected: "a value less than or equal to 1023",
      }),
    ),
  }).annotate({ identifier: "GsmLocalId" }),
);

export type GsmLocalId = typeof GsmLocalId.Type;

export const WcdmaLocalId = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Uarfcndl: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(16383).annotate({
        expected: "a value less than or equal to 16383",
      }),
    ),
    Psc: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(511).annotate({
        expected: "a value less than or equal to 511",
      }),
    ),
  }).annotate({ identifier: "WcdmaLocalId" }),
);

export type WcdmaLocalId = typeof WcdmaLocalId.Type;

export const WcdmaNmrObj = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Uarfcndl: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(16383).annotate({
        expected: "a value less than or equal to 16383",
      }),
    ),
    Psc: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(511).annotate({
        expected: "a value less than or equal to 511",
      }),
    ),
    UtranCid: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(268435455).annotate({
        expected: "a value less than or equal to 268435455",
      }),
    ),
    Rscp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-120).annotate({
            expected: "a value greater than or equal to -120",
          }),
          Schema_isLessThanOrEqualTo(-25).annotate({
            expected: "a value less than or equal to -25",
          }),
        ),
      ),
    ),
    PathLoss: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(46).annotate({
            expected: "a value greater than or equal to 46",
          }),
          Schema_isLessThanOrEqualTo(158).annotate({
            expected: "a value less than or equal to 158",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "WcdmaNmrObj" }),
);

export type WcdmaNmrObj = typeof WcdmaNmrObj.Type;

export const TdscdmaLocalId = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Uarfcn: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(16383).annotate({
        expected: "a value less than or equal to 16383",
      }),
    ),
    CellParams: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(127).annotate({
        expected: "a value less than or equal to 127",
      }),
    ),
  }).annotate({ identifier: "TdscdmaLocalId" }),
);

export type TdscdmaLocalId = typeof TdscdmaLocalId.Type;

export const TdscdmaNmrObj = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Uarfcn: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(16383).annotate({
        expected: "a value less than or equal to 16383",
      }),
    ),
    CellParams: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(127).annotate({
        expected: "a value less than or equal to 127",
      }),
    ),
    UtranCid: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(268435455).annotate({
            expected: "a value less than or equal to 268435455",
          }),
        ),
      ),
    ),
    Rscp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-120).annotate({
            expected: "a value greater than or equal to -120",
          }),
          Schema_isLessThanOrEqualTo(-25).annotate({
            expected: "a value less than or equal to -25",
          }),
        ),
      ),
    ),
    PathLoss: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(46).annotate({
            expected: "a value greater than or equal to 46",
          }),
          Schema_isLessThanOrEqualTo(158).annotate({
            expected: "a value less than or equal to 158",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "TdscdmaNmrObj" }),
);

export type TdscdmaNmrObj = typeof TdscdmaNmrObj.Type;

export const LteLocalId = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Pci: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(503).annotate({
        expected: "a value less than or equal to 503",
      }),
    ),
    Earfcn: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(262143).annotate({
        expected: "a value less than or equal to 262143",
      }),
    ),
  }).annotate({ identifier: "LteLocalId" }),
);

export type LteLocalId = typeof LteLocalId.Type;

export const LteNmrObj = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Pci: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(503).annotate({
        expected: "a value less than or equal to 503",
      }),
    ),
    Earfcn: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(262143).annotate({
        expected: "a value less than or equal to 262143",
      }),
    ),
    EutranCid: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(268435455).annotate({
            expected: "a value less than or equal to 268435455",
          }),
        ),
      ),
    ),
    Rsrp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-140).annotate({
            expected: "a value greater than or equal to -140",
          }),
          Schema_isLessThanOrEqualTo(-44).annotate({
            expected: "a value less than or equal to -44",
          }),
        ),
      ),
    ),
    Rsrq: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-19.5).annotate({
            expected: "a value greater than or equal to -19.5",
          }),
          Schema_isLessThanOrEqualTo(-3).annotate({
            expected: "a value less than or equal to -3",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "LteNmrObj" }),
);

export type LteNmrObj = typeof LteNmrObj.Type;

export const CdmaLocalId = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PnOffset: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(511).annotate({
        expected: "a value less than or equal to 511",
      }),
    ),
    CdmaChannel: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(4095).annotate({
        expected: "a value less than or equal to 4095",
      }),
    ),
  }).annotate({ identifier: "CdmaLocalId" }),
);

export type CdmaLocalId = typeof CdmaLocalId.Type;

export const CdmaNmrObj = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PnOffset: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(511).annotate({
        expected: "a value less than or equal to 511",
      }),
    ),
    CdmaChannel: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(4095).annotate({
        expected: "a value less than or equal to 4095",
      }),
    ),
    PilotPower: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-142).annotate({
            expected: "a value greater than or equal to -142",
          }),
          Schema_isLessThanOrEqualTo(-49).annotate({
            expected: "a value less than or equal to -49",
          }),
        ),
      ),
    ),
    BaseStationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "CdmaNmrObj" }),
);

export type CdmaNmrObj = typeof CdmaNmrObj.Type;

export const SigningAlg = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SigningAlg" }),
);

export type SigningAlg = typeof SigningAlg.Type;

export const MessageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MessageType" }),
);

export type MessageType = typeof MessageType.Type;

export const ApplicationConfigType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApplicationConfigType" }),
);

export type ApplicationConfigType = typeof ApplicationConfigType.Type;

export const GlobalIdentity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Lac: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    GeranCid: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
  }).annotate({ identifier: "GlobalIdentity" }),
);

export type GlobalIdentity = typeof GlobalIdentity.Type;

export const DownlinkMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DownlinkMode" }),
);

export type DownlinkMode = typeof DownlinkMode.Type;

export const GatewayListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GatewayId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
    DownlinkFrequency: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(100000000).annotate({
        expected: "a value greater than or equal to 100000000",
      }),
      Schema_isLessThanOrEqualTo(1000000000).annotate({
        expected: "a value less than or equal to 1000000000",
      }),
    ),
  }).annotate({ identifier: "GatewayListItem" }),
);

export type GatewayListItem = typeof GatewayListItem.Type;

export const AssociateAwsAccountWithPartnerAccountResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Sidewalk: Schema_optionalKey(optionalRestJsonMember(SidewalkAccountInfo)),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type AssociateAwsAccountWithPartnerAccountResponseContent =
  typeof AssociateAwsAccountWithPartnerAccountResponseContent.Type;

export const AssociateAwsAccountWithPartnerAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Sidewalk: SidewalkAccountInfo,
      ClientRequestToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
    }),
  );

export type AssociateAwsAccountWithPartnerAccountRequest =
  typeof AssociateAwsAccountWithPartnerAccountRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const StartBulkAssociateWirelessDeviceWithMulticastGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
      QueryString: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
    }),
  );

export type StartBulkAssociateWirelessDeviceWithMulticastGroupRequest =
  typeof StartBulkAssociateWirelessDeviceWithMulticastGroupRequest.Type;

export const StartBulkDisassociateWirelessDeviceFromMulticastGroupRequest =
  StartBulkAssociateWirelessDeviceWithMulticastGroupRequest;

export type StartBulkDisassociateWirelessDeviceFromMulticastGroupRequest =
  typeof StartBulkDisassociateWirelessDeviceFromMulticastGroupRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateDestinationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    ExpressionType: ExpressionType,
    Expression: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    RoleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
    Tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
    ClientRequestToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type CreateDestinationRequest = typeof CreateDestinationRequest.Type;

export const GetDestinationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
      Expression: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      ExpressionType: Schema_optionalKey(
        optionalRestJsonMember(ExpressionType),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      RoleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
);

export type GetDestinationResponseContent =
  typeof GetDestinationResponseContent.Type;

export const UpdateDestinationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    ExpressionType: Schema_optionalKey(optionalRestJsonMember(ExpressionType)),
    Expression: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    RoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type UpdateDestinationRequest = typeof UpdateDestinationRequest.Type;

export const Destinations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    ExpressionType: Schema_optionalKey(optionalRestJsonMember(ExpressionType)),
    Expression: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    RoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "Destinations" }),
);

export type Destinations = typeof Destinations.Type;

export const CreateDeviceProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    LoRaWAN: Schema_optionalKey(optionalRestJsonMember(LoRaWANDeviceProfile)),
    Tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
    ClientRequestToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    Sidewalk: Schema_optionalKey(
      optionalRestJsonMember(SidewalkCreateDeviceProfile),
    ),
  }),
);

export type CreateDeviceProfileRequest = typeof CreateDeviceProfileRequest.Type;

export const CreateServiceProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      LoRaWAN: Schema_optionalKey(
        optionalRestJsonMember(LoRaWANServiceProfile),
      ),
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      ClientRequestToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type CreateServiceProfileRequest =
  typeof CreateServiceProfileRequest.Type;

export const DeleteQueuedMessagesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
      MessageId: Schema_String,
      WirelessDeviceType: Schema_optionalKey(
        optionalRestJsonMember(WirelessDeviceType),
      ),
    }),
);

export type DeleteQueuedMessagesRequest =
  typeof DeleteQueuedMessagesRequest.Type;

export const DeregisterWirelessDeviceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Identifier: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
      WirelessDeviceType: Schema_optionalKey(
        optionalRestJsonMember(WirelessDeviceType),
      ),
    }),
);

export type DeregisterWirelessDeviceRequest =
  typeof DeregisterWirelessDeviceRequest.Type;

export const ListQueuedMessagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
    WirelessDeviceType: Schema_optionalKey(
      optionalRestJsonMember(WirelessDeviceType),
    ),
  }),
);

export type ListQueuedMessagesRequest = typeof ListQueuedMessagesRequest.Type;

export const ListWirelessDevicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    DestinationName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    DeviceProfileId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    ServiceProfileId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    WirelessDeviceType: Schema_optionalKey(
      optionalRestJsonMember(WirelessDeviceType),
    ),
    FuotaTaskId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    MulticastGroupId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
  }),
);

export type ListWirelessDevicesRequest = typeof ListWirelessDevicesRequest.Type;

export const CreateWirelessGatewayTaskResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WirelessGatewayTaskDefinitionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(36),
            schemaPattern_3,
          ),
        ),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(WirelessGatewayTaskStatus),
      ),
    }),
  );

export type CreateWirelessGatewayTaskResponseContent =
  typeof CreateWirelessGatewayTaskResponseContent.Type;

export const GetWirelessGatewayTaskResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WirelessGatewayId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      WirelessGatewayTaskDefinitionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(36),
            schemaPattern_3,
          ),
        ),
      ),
      LastUplinkReceivedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
      TaskCreatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(WirelessGatewayTaskStatus),
      ),
    }),
  );

export type GetWirelessGatewayTaskResponseContent =
  typeof GetWirelessGatewayTaskResponseContent.Type;

export const DisassociateAwsAccountFromPartnerAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PartnerAccountId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
      PartnerType: PartnerType,
    }),
  );

export type DisassociateAwsAccountFromPartnerAccountRequest =
  typeof DisassociateAwsAccountFromPartnerAccountRequest.Type;

export const GetPartnerAccountRequest =
  DisassociateAwsAccountFromPartnerAccountRequest;

export type GetPartnerAccountRequest = typeof GetPartnerAccountRequest.Type;

export const GetFuotaTaskResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      Status: Schema_optionalKey(optionalRestJsonMember(FuotaTaskStatus)),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      LoRaWAN: Schema_optionalKey(
        optionalRestJsonMember(LoRaWANFuotaTaskGetInfo),
      ),
      FirmwareUpdateImage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      FirmwareUpdateRole: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      CreatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      RedundancyPercent: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      FragmentSizeBytes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      FragmentIntervalMS: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      Descriptor: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(332),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type GetFuotaTaskResponseContent =
  typeof GetFuotaTaskResponseContent.Type;

export const GetResourceLogLevelResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LogLevel: Schema_optionalKey(optionalRestJsonMember(LogLevel)),
    }),
  );

export type GetResourceLogLevelResponseContent =
  typeof GetResourceLogLevelResponseContent.Type;

export const PutResourceLogLevelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceIdentifier: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
    ResourceType: Schema_String,
    LogLevel: LogLevel,
  }),
);

export type PutResourceLogLevelRequest = typeof PutResourceLogLevelRequest.Type;

export const GetMulticastGroupSessionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LoRaWAN: Schema_optionalKey(
        optionalRestJsonMember(LoRaWANMulticastSession),
      ),
    }),
  );

export type GetMulticastGroupSessionResponseContent =
  typeof GetMulticastGroupSessionResponseContent.Type;

export const StartMulticastGroupSessionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
      LoRaWAN: LoRaWANMulticastSession,
    }),
  );

export type StartMulticastGroupSessionRequest =
  typeof StartMulticastGroupSessionRequest.Type;

export const GetPartnerAccountResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Sidewalk: Schema_optionalKey(
        optionalRestJsonMember(SidewalkAccountInfoWithFingerprint),
      ),
      AccountLinked: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type GetPartnerAccountResponseContent =
  typeof GetPartnerAccountResponseContent.Type;

export const ListPartnerAccountsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      Sidewalk: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(SidewalkAccountInfoWithFingerprint),
        ),
      ),
    }),
  );

export type ListPartnerAccountsResponseContent =
  typeof ListPartnerAccountsResponseContent.Type;

export const GetPositionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceIdentifier: Schema_String.check(schemaPattern_3),
    ResourceType: PositionResourceType,
  }),
);

export type GetPositionRequest = typeof GetPositionRequest.Type;

export const GetPositionConfigurationRequest = GetPositionRequest;

export type GetPositionConfigurationRequest =
  typeof GetPositionConfigurationRequest.Type;

export const GetResourcePositionRequest = GetPositionRequest;

export type GetResourcePositionRequest = typeof GetResourcePositionRequest.Type;

export const ListPositionConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceType: Schema_optionalKey(
        optionalRestJsonMember(PositionResourceType),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
    }),
  );

export type ListPositionConfigurationsRequest =
  typeof ListPositionConfigurationsRequest.Type;

export const UpdatePositionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceIdentifier: Schema_String.check(schemaPattern_3),
    ResourceType: PositionResourceType,
    Position: Schema_Array(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }),
);

export type UpdatePositionRequest = typeof UpdatePositionRequest.Type;

export const UpdateResourcePositionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceIdentifier: Schema_String.check(schemaPattern_3),
      ResourceType: PositionResourceType,
      GeoJsonPayload: Schema_optionalKey(
        Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
      ),
    }),
);

export type UpdateResourcePositionRequest =
  typeof UpdateResourcePositionRequest.Type;

export const GetPositionResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Position: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
        ),
      ),
    ),
    Accuracy: Schema_optionalKey(optionalRestJsonMember(Accuracy)),
    SolverType: Schema_optionalKey(optionalRestJsonMember(PositionSolverType)),
    SolverProvider: Schema_optionalKey(
      optionalRestJsonMember(PositionSolverProvider),
    ),
    SolverVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
        ),
      ),
    ),
    Timestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
  }),
);

export type GetPositionResponseContent = typeof GetPositionResponseContent.Type;

export const GetResourceEventConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Identifier: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
      IdentifierType: IdentifierType,
      PartnerType: Schema_optionalKey(
        optionalRestJsonMember(EventNotificationPartnerType),
      ),
    }),
  );

export type GetResourceEventConfigurationRequest =
  typeof GetResourceEventConfigurationRequest.Type;

export const GetServiceEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceType: Schema_optionalKey(
      optionalRestJsonMember(WirelessGatewayServiceType),
    ),
  }),
);

export type GetServiceEndpointRequest = typeof GetServiceEndpointRequest.Type;

export const GetServiceEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServiceType: Schema_optionalKey(
        optionalRestJsonMember(WirelessGatewayServiceType),
      ),
      ServiceEndpoint: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      ServerTrust: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
    }),
  );

export type GetServiceEndpointResponseContent =
  typeof GetServiceEndpointResponseContent.Type;

export const GetServiceProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      LoRaWAN: Schema_optionalKey(
        optionalRestJsonMember(LoRaWANGetServiceProfileInfo),
      ),
    }),
  );

export type GetServiceProfileResponseContent =
  typeof GetServiceProfileResponseContent.Type;

export const GetWirelessDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifier: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
    IdentifierType: WirelessDeviceIdType,
  }),
);

export type GetWirelessDeviceRequest = typeof GetWirelessDeviceRequest.Type;

export const GetWirelessGatewayRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifier: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
    IdentifierType: WirelessGatewayIdType,
  }),
);

export type GetWirelessGatewayRequest = typeof GetWirelessGatewayRequest.Type;

export const GetWirelessGatewayStatisticsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WirelessGatewayId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      LastUplinkReceivedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
      ConnectionStatus: Schema_optionalKey(
        optionalRestJsonMember(ConnectionStatus),
      ),
    }),
  );

export type GetWirelessGatewayStatisticsResponseContent =
  typeof GetWirelessGatewayStatisticsResponseContent.Type;

export const ListDeviceProfilesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
    DeviceProfileType: Schema_optionalKey(
      optionalRestJsonMember(DeviceProfileType),
    ),
  }),
);

export type ListDeviceProfilesRequest = typeof ListDeviceProfilesRequest.Type;

export const ListDeviceProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      DeviceProfileList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DeviceProfile)),
      ),
    }),
  );

export type ListDeviceProfilesResponseContent =
  typeof ListDeviceProfilesResponseContent.Type;

export const ListDevicesForWirelessDeviceImportTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      Status: Schema_optionalKey(optionalRestJsonMember(OnboardStatus)),
    }),
  );

export type ListDevicesForWirelessDeviceImportTaskRequest =
  typeof ListDevicesForWirelessDeviceImportTaskRequest.Type;

export const ImportedSidewalkDevice = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SidewalkManufacturingSn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    OnboardingStatus: Schema_optionalKey(optionalRestJsonMember(OnboardStatus)),
    OnboardingStatusReason: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    LastUpdateTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ImportedSidewalkDevice" }),
);

export type ImportedSidewalkDevice = typeof ImportedSidewalkDevice.Type;

export const ListEventConfigurationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceType: EventNotificationResourceType,
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
    }),
);

export type ListEventConfigurationsRequest =
  typeof ListEventConfigurationsRequest.Type;

export const ListFuotaTasksResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      FuotaTaskList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(FuotaTask)),
      ),
    }),
);

export type ListFuotaTasksResponseContent =
  typeof ListFuotaTasksResponseContent.Type;

export const ListMulticastGroupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      MulticastGroupList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MulticastGroup)),
      ),
    }),
  );

export type ListMulticastGroupsResponseContent =
  typeof ListMulticastGroupsResponseContent.Type;

export const ListMulticastGroupsByFuotaTaskResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      MulticastGroupList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MulticastGroupByFuotaTask)),
      ),
    }),
  );

export type ListMulticastGroupsByFuotaTaskResponseContent =
  typeof ListMulticastGroupsByFuotaTaskResponseContent.Type;

export const ListNetworkAnalyzerConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      NetworkAnalyzerConfigurationList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(NetworkAnalyzerConfigurations)),
      ),
    }),
  );

export type ListNetworkAnalyzerConfigurationsResponseContent =
  typeof ListNetworkAnalyzerConfigurationsResponseContent.Type;

export const ListServiceProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      ServiceProfileList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ServiceProfile)),
      ),
    }),
  );

export type ListServiceProfilesResponseContent =
  typeof ListServiceProfilesResponseContent.Type;

export const ListWirelessGatewayTaskDefinitionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      TaskDefinitionType: Schema_optionalKey(
        optionalRestJsonMember(WirelessGatewayTaskDefinitionType),
      ),
    }),
  );

export type ListWirelessGatewayTaskDefinitionsRequest =
  typeof ListWirelessGatewayTaskDefinitionsRequest.Type;

export const StartFuotaTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
    LoRaWAN: Schema_optionalKey(optionalRestJsonMember(LoRaWANStartFuotaTask)),
  }),
);

export type StartFuotaTaskRequest = typeof StartFuotaTaskRequest.Type;

export const UpdatePartnerAccountRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Sidewalk: SidewalkUpdateAccount,
      PartnerAccountId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
      PartnerType: PartnerType,
    }),
);

export type UpdatePartnerAccountRequest =
  typeof UpdatePartnerAccountRequest.Type;

export const UpdateWirelessDeviceImportTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
      Sidewalk: SidewalkUpdateImportInfo,
    }),
  );

export type UpdateWirelessDeviceImportTaskRequest =
  typeof UpdateWirelessDeviceImportTaskRequest.Type;

export const LoRaWANFuotaTask = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RfRegion: Schema_optionalKey(optionalRestJsonMember(SupportedRfRegion)),
  }).annotate({ identifier: "LoRaWANFuotaTask" }),
);

export type LoRaWANFuotaTask = typeof LoRaWANFuotaTask.Type;

export const LoRaWANMulticast = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RfRegion: Schema_optionalKey(optionalRestJsonMember(SupportedRfRegion)),
    DlClass: Schema_optionalKey(optionalRestJsonMember(DlClass)),
    ParticipatingGateways: Schema_optionalKey(
      optionalRestJsonMember(ParticipatingGatewaysMulticast),
    ),
    DefaultSessionParameters: Schema_optionalKey(
      optionalRestJsonMember(DefaultSessionParametersMulticast),
    ),
  }).annotate({ identifier: "LoRaWANMulticast" }),
);

export type LoRaWANMulticast = typeof LoRaWANMulticast.Type;

export const LoRaWANMulticastGet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RfRegion: Schema_optionalKey(optionalRestJsonMember(SupportedRfRegion)),
    DlClass: Schema_optionalKey(optionalRestJsonMember(DlClass)),
    NumberOfDevicesRequested: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    NumberOfDevicesInGroup: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ParticipatingGateways: Schema_optionalKey(
      optionalRestJsonMember(ParticipatingGatewaysMulticast),
    ),
    DefaultSessionParameters: Schema_optionalKey(
      optionalRestJsonMember(DefaultSessionParametersMulticast),
    ),
  }).annotate({ identifier: "LoRaWANMulticastGet" }),
);

export type LoRaWANMulticastGet = typeof LoRaWANMulticastGet.Type;

export const TraceContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WirelessDeviceFrameInfo: Schema_optionalKey(
      optionalRestJsonMember(WirelessDeviceFrameInfo),
    ),
    LogLevel: Schema_optionalKey(optionalRestJsonMember(LogLevel)),
    MulticastFrameInfo: Schema_optionalKey(
      optionalRestJsonMember(MulticastFrameInfo),
    ),
  }).annotate({ identifier: "TraceContent" }),
);

export type TraceContent = typeof TraceContent.Type;

export const SidewalkCreateWirelessDevice = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DeviceProfileId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      Positioning: Schema_optionalKey(
        optionalRestJsonMember(SidewalkPositioning),
      ),
      SidewalkManufacturingSn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
    }).annotate({ identifier: "SidewalkCreateWirelessDevice" }),
);

export type SidewalkCreateWirelessDevice =
  typeof SidewalkCreateWirelessDevice.Type;

export const SidewalkGetStartImportInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeviceCreationFileList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
    ),
    Role: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    Positioning: Schema_optionalKey(
      optionalRestJsonMember(SidewalkPositioning),
    ),
  }).annotate({ identifier: "SidewalkGetStartImportInfo" }),
);

export type SidewalkGetStartImportInfo = typeof SidewalkGetStartImportInfo.Type;

export const SidewalkListDevicesForImportInfo =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Positioning: Schema_optionalKey(
        optionalRestJsonMember(SidewalkPositioning),
      ),
    }).annotate({ identifier: "SidewalkListDevicesForImportInfo" }),
  );

export type SidewalkListDevicesForImportInfo =
  typeof SidewalkListDevicesForImportInfo.Type;

export const SidewalkSingleStartImportInfo = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SidewalkManufacturingSn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      Positioning: Schema_optionalKey(
        optionalRestJsonMember(SidewalkPositioning),
      ),
    }).annotate({ identifier: "SidewalkSingleStartImportInfo" }),
);

export type SidewalkSingleStartImportInfo =
  typeof SidewalkSingleStartImportInfo.Type;

export const SidewalkStartImportInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeviceCreationFile: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Role: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    Positioning: Schema_optionalKey(
      optionalRestJsonMember(SidewalkPositioning),
    ),
  }).annotate({ identifier: "SidewalkStartImportInfo" }),
);

export type SidewalkStartImportInfo = typeof SidewalkStartImportInfo.Type;

export const SidewalkUpdateWirelessDevice = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Positioning: Schema_optionalKey(
        optionalRestJsonMember(SidewalkPositioning),
      ),
    }).annotate({ identifier: "SidewalkUpdateWirelessDevice" }),
);

export type SidewalkUpdateWirelessDevice =
  typeof SidewalkUpdateWirelessDevice.Type;

export const LoRaWANGateway = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GatewayEui: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    RfRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    JoinEuiFilters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Array(Schema_String.check(schemaPattern_5)).check(
            Schema_isMinLength(2),
            Schema_isMaxLength(2),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(3)),
      ),
    ),
    NetIdFilters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_6)).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    SubBands: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(8).annotate({
              expected: "a value less than or equal to 8",
            }),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(8)),
      ),
    ),
    Beaconing: Schema_optionalKey(optionalRestJsonMember(Beaconing)),
    MaxEirp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(30).annotate({
            expected: "a value less than or equal to 30",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "LoRaWANGateway" }),
);

export type LoRaWANGateway = typeof LoRaWANGateway.Type;

export const SidewalkGetDeviceProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationServerPublicKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_7,
        ),
      ),
    ),
    QualificationStatus: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    DakCertificateMetadata: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DakCertificateMetadata)),
    ),
  }).annotate({ identifier: "SidewalkGetDeviceProfile" }),
);

export type SidewalkGetDeviceProfile = typeof SidewalkGetDeviceProfile.Type;

export const SummaryMetricConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Schema_optionalKey(
      optionalRestJsonMember(SummaryMetricConfigurationStatus),
    ),
  }).annotate({ identifier: "SummaryMetricConfiguration" }),
);

export type SummaryMetricConfiguration = typeof SummaryMetricConfiguration.Type;

export const GnssMultiFrame = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Captures: Schema_Array(GnssCapture).check(
      Schema_isMinLength(2),
      Schema_isMaxLength(32),
    ),
    CaptureTimeAccuracy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    AssistPosition: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
        ).check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      ),
    ),
    AssistAltitude: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    Use2DSolver: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "GnssMultiFrame" }),
);

export type GnssMultiFrame = typeof GnssMultiFrame.Type;

export const AdvancedConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WiFiCellular: Schema_optionalKey(optionalRestJsonMember(WiFiCellular)),
  }).annotate({ identifier: "AdvancedConfiguration" }),
);

export type AdvancedConfiguration = typeof AdvancedConfiguration.Type;

export const SidewalkResourceTypeEventConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WirelessDeviceEventTopic: Schema_optionalKey(
        optionalRestJsonMember(EventNotificationTopicStatus),
      ),
    }).annotate({ identifier: "SidewalkResourceTypeEventConfiguration" }),
  );

export type SidewalkResourceTypeEventConfiguration =
  typeof SidewalkResourceTypeEventConfiguration.Type;

export const LoRaWANJoinResourceTypeEventConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WirelessDeviceEventTopic: Schema_optionalKey(
        optionalRestJsonMember(EventNotificationTopicStatus),
      ),
    }).annotate({ identifier: "LoRaWANJoinResourceTypeEventConfiguration" }),
  );

export type LoRaWANJoinResourceTypeEventConfiguration =
  typeof LoRaWANJoinResourceTypeEventConfiguration.Type;

export const LoRaWANConnectionStatusResourceTypeEventConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WirelessGatewayEventTopic: Schema_optionalKey(
        optionalRestJsonMember(EventNotificationTopicStatus),
      ),
    }).annotate({
      identifier: "LoRaWANConnectionStatusResourceTypeEventConfiguration",
    }),
  );

export type LoRaWANConnectionStatusResourceTypeEventConfiguration =
  typeof LoRaWANConnectionStatusResourceTypeEventConfiguration.Type;

export const SidewalkEventNotificationConfigurations =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AmazonIdEventTopic: Schema_optionalKey(
        optionalRestJsonMember(EventNotificationTopicStatus),
      ),
    }).annotate({ identifier: "SidewalkEventNotificationConfigurations" }),
  );

export type SidewalkEventNotificationConfigurations =
  typeof SidewalkEventNotificationConfigurations.Type;

export const LoRaWANJoinEventNotificationConfigurations =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DevEuiEventTopic: Schema_optionalKey(
        optionalRestJsonMember(EventNotificationTopicStatus),
      ),
    }).annotate({ identifier: "LoRaWANJoinEventNotificationConfigurations" }),
  );

export type LoRaWANJoinEventNotificationConfigurations =
  typeof LoRaWANJoinEventNotificationConfigurations.Type;

export const LoRaWANConnectionStatusEventNotificationConfigurations =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GatewayEuiEventTopic: Schema_optionalKey(
        optionalRestJsonMember(EventNotificationTopicStatus),
      ),
    }).annotate({
      identifier: "LoRaWANConnectionStatusEventNotificationConfigurations",
    }),
  );

export type LoRaWANConnectionStatusEventNotificationConfigurations =
  typeof LoRaWANConnectionStatusEventNotificationConfigurations.Type;

export const LoRaWANDeviceMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DevEui: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    FPort: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    DataRate: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Frequency: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Timestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    Gateways: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LoRaWANGatewayMetadata)),
    ),
    PublicGateways: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LoRaWANPublicGatewayMetadata)),
    ),
  }).annotate({ identifier: "LoRaWANDeviceMetadata" }),
);

export type LoRaWANDeviceMetadata = typeof LoRaWANDeviceMetadata.Type;

export const SidewalkDeviceMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Rssi: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    BatteryLevel: Schema_optionalKey(optionalRestJsonMember(BatteryLevel)),
    Event: Schema_optionalKey(optionalRestJsonMember(Event)),
    DeviceState: Schema_optionalKey(optionalRestJsonMember(DeviceState)),
  }).annotate({ identifier: "SidewalkDeviceMetadata" }),
);

export type SidewalkDeviceMetadata = typeof SidewalkDeviceMetadata.Type;

export const LoRaWANGatewayCurrentVersion = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CurrentVersion: Schema_optionalKey(
        optionalRestJsonMember(LoRaWANGatewayVersion),
      ),
    }).annotate({ identifier: "LoRaWANGatewayCurrentVersion" }),
);

export type LoRaWANGatewayCurrentVersion =
  typeof LoRaWANGatewayCurrentVersion.Type;

export const LoRaWANUpdateGatewayTaskCreate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      UpdateSignature: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      SigKeyCrc: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(4294967295).annotate({
              expected: "a value less than or equal to 4294967295",
            }),
          ),
        ),
      ),
      CurrentVersion: Schema_optionalKey(
        optionalRestJsonMember(LoRaWANGatewayVersion),
      ),
      UpdateVersion: Schema_optionalKey(
        optionalRestJsonMember(LoRaWANGatewayVersion),
      ),
    }).annotate({ identifier: "LoRaWANUpdateGatewayTaskCreate" }),
);

export type LoRaWANUpdateGatewayTaskCreate =
  typeof LoRaWANUpdateGatewayTaskCreate.Type;

export const LoRaWANUpdateGatewayTaskEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CurrentVersion: Schema_optionalKey(
        optionalRestJsonMember(LoRaWANGatewayVersion),
      ),
      UpdateVersion: Schema_optionalKey(
        optionalRestJsonMember(LoRaWANGatewayVersion),
      ),
    }).annotate({ identifier: "LoRaWANUpdateGatewayTaskEntry" }),
);

export type LoRaWANUpdateGatewayTaskEntry =
  typeof LoRaWANUpdateGatewayTaskEntry.Type;

export const MulticastWirelessMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LoRaWAN: Schema_optionalKey(
      optionalRestJsonMember(LoRaWANMulticastMetadata),
    ),
  }).annotate({ identifier: "MulticastWirelessMetadata" }),
);

export type MulticastWirelessMetadata = typeof MulticastWirelessMetadata.Type;

export const AbpV1_1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DevAddr: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
    SessionKeys: Schema_optionalKey(optionalRestJsonMember(SessionKeysAbpV1_1)),
    FCntStart: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "AbpV1_1" }),
);

export type AbpV1_1 = typeof AbpV1_1.Type;

export const AbpV1_0_x = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DevAddr: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
    SessionKeys: Schema_optionalKey(
      optionalRestJsonMember(SessionKeysAbpV1_0_x),
    ),
    FCntStart: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "AbpV1_0_x" }),
);

export type AbpV1_0_x = typeof AbpV1_0_x.Type;

export const WirelessGatewayEventLogOption = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Event: WirelessGatewayEvent,
      LogLevel: LogLevel,
    }).annotate({ identifier: "WirelessGatewayEventLogOption" }),
);

export type WirelessGatewayEventLogOption =
  typeof WirelessGatewayEventLogOption.Type;

export const WirelessDeviceEventLogOption = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Event: WirelessDeviceEvent,
      LogLevel: LogLevel,
    }).annotate({ identifier: "WirelessDeviceEventLogOption" }),
);

export type WirelessDeviceEventLogOption =
  typeof WirelessDeviceEventLogOption.Type;

export const FuotaTaskEventLogOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Event: FuotaTaskEvent,
    LogLevel: LogLevel,
  }).annotate({ identifier: "FuotaTaskEventLogOption" }),
);

export type FuotaTaskEventLogOption = typeof FuotaTaskEventLogOption.Type;

export const Dimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(DimensionName)),
    value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
  }).annotate({ identifier: "Dimension" }),
);

export type Dimension = typeof Dimension.Type;

export const SemtechGnssDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Provider: Schema_optionalKey(
      optionalRestJsonMember(PositionSolverProvider),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(PositionSolverType)),
    Status: Schema_optionalKey(
      optionalRestJsonMember(PositionConfigurationStatus),
    ),
    Fec: Schema_optionalKey(optionalRestJsonMember(PositionConfigurationFec)),
  }).annotate({ identifier: "SemtechGnssDetail" }),
);

export type SemtechGnssDetail = typeof SemtechGnssDetail.Type;

export const SemtechGnssConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: PositionConfigurationStatus,
    Fec: PositionConfigurationFec,
  }).annotate({ identifier: "SemtechGnssConfiguration" }),
);

export type SemtechGnssConfiguration = typeof SemtechGnssConfiguration.Type;

export const WcdmaObj = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Mcc: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(200).annotate({
        expected: "a value greater than or equal to 200",
      }),
      Schema_isLessThanOrEqualTo(999).annotate({
        expected: "a value less than or equal to 999",
      }),
    ),
    Mnc: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(999).annotate({
        expected: "a value less than or equal to 999",
      }),
    ),
    Lac: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
    UtranCid: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(268435455).annotate({
        expected: "a value less than or equal to 268435455",
      }),
    ),
    WcdmaLocalId: Schema_optionalKey(optionalRestJsonMember(WcdmaLocalId)),
    Rscp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-120).annotate({
            expected: "a value greater than or equal to -120",
          }),
          Schema_isLessThanOrEqualTo(-25).annotate({
            expected: "a value less than or equal to -25",
          }),
        ),
      ),
    ),
    PathLoss: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(46).annotate({
            expected: "a value greater than or equal to 46",
          }),
          Schema_isLessThanOrEqualTo(158).annotate({
            expected: "a value less than or equal to 158",
          }),
        ),
      ),
    ),
    WcdmaNmr: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(WcdmaNmrObj).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(32),
        ),
      ),
    ),
  }).annotate({ identifier: "WcdmaObj" }),
);

export type WcdmaObj = typeof WcdmaObj.Type;

export const TdscdmaObj = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Mcc: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(200).annotate({
        expected: "a value greater than or equal to 200",
      }),
      Schema_isLessThanOrEqualTo(999).annotate({
        expected: "a value less than or equal to 999",
      }),
    ),
    Mnc: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(999).annotate({
        expected: "a value less than or equal to 999",
      }),
    ),
    Lac: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
    UtranCid: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(268435455).annotate({
        expected: "a value less than or equal to 268435455",
      }),
    ),
    TdscdmaLocalId: Schema_optionalKey(optionalRestJsonMember(TdscdmaLocalId)),
    TdscdmaTimingAdvance: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1530).annotate({
            expected: "a value less than or equal to 1530",
          }),
        ),
      ),
    ),
    Rscp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-120).annotate({
            expected: "a value greater than or equal to -120",
          }),
          Schema_isLessThanOrEqualTo(-25).annotate({
            expected: "a value less than or equal to -25",
          }),
        ),
      ),
    ),
    PathLoss: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(46).annotate({
            expected: "a value greater than or equal to 46",
          }),
          Schema_isLessThanOrEqualTo(158).annotate({
            expected: "a value less than or equal to 158",
          }),
        ),
      ),
    ),
    TdscdmaNmr: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TdscdmaNmrObj).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(32),
        ),
      ),
    ),
  }).annotate({ identifier: "TdscdmaObj" }),
);

export type TdscdmaObj = typeof TdscdmaObj.Type;

export const LteObj = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Mcc: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(200).annotate({
        expected: "a value greater than or equal to 200",
      }),
      Schema_isLessThanOrEqualTo(999).annotate({
        expected: "a value less than or equal to 999",
      }),
    ),
    Mnc: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(999).annotate({
        expected: "a value less than or equal to 999",
      }),
    ),
    EutranCid: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(268435455).annotate({
        expected: "a value less than or equal to 268435455",
      }),
    ),
    Tac: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
    LteLocalId: Schema_optionalKey(optionalRestJsonMember(LteLocalId)),
    LteTimingAdvance: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1282).annotate({
            expected: "a value less than or equal to 1282",
          }),
        ),
      ),
    ),
    Rsrp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-140).annotate({
            expected: "a value greater than or equal to -140",
          }),
          Schema_isLessThanOrEqualTo(-44).annotate({
            expected: "a value less than or equal to -44",
          }),
        ),
      ),
    ),
    Rsrq: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-19.5).annotate({
            expected: "a value greater than or equal to -19.5",
          }),
          Schema_isLessThanOrEqualTo(-3).annotate({
            expected: "a value less than or equal to -3",
          }),
        ),
      ),
    ),
    NrCapable: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    LteNmr: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(LteNmrObj).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(32),
        ),
      ),
    ),
  }).annotate({ identifier: "LteObj" }),
);

export type LteObj = typeof LteObj.Type;

export const CdmaObj = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SystemId: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(32767).annotate({
        expected: "a value less than or equal to 32767",
      }),
    ),
    NetworkId: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    BaseStationId: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    RegistrationZone: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(4095).annotate({
            expected: "a value less than or equal to 4095",
          }),
        ),
      ),
    ),
    CdmaLocalId: Schema_optionalKey(optionalRestJsonMember(CdmaLocalId)),
    PilotPower: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-142).annotate({
            expected: "a value greater than or equal to -142",
          }),
          Schema_isLessThanOrEqualTo(-49).annotate({
            expected: "a value less than or equal to -49",
          }),
        ),
      ),
    ),
    BaseLat: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-90).annotate({
            expected: "a value greater than or equal to -90",
          }),
          Schema_isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
    ),
    BaseLng: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-180).annotate({
            expected: "a value greater than or equal to -180",
          }),
          Schema_isLessThanOrEqualTo(180).annotate({
            expected: "a value less than or equal to 180",
          }),
        ),
      ),
    ),
    CdmaNmr: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CdmaNmrObj).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(32),
        ),
      ),
    ),
  }).annotate({ identifier: "CdmaObj" }),
);

export type CdmaObj = typeof CdmaObj.Type;

export const CertificateList = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SigningAlg: SigningAlg,
    Value: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
    ),
  }).annotate({ identifier: "CertificateList" }),
);

export type CertificateList = typeof CertificateList.Type;

export const SidewalkSendDataToDevice = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Seq: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(16383).annotate({
            expected: "a value less than or equal to 16383",
          }),
        ),
      ),
    ),
    MessageType: Schema_optionalKey(optionalRestJsonMember(MessageType)),
    AckModeRetryDurationSecs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(604800).annotate({
            expected: "a value less than or equal to 604800",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "SidewalkSendDataToDevice" }),
);

export type SidewalkSendDataToDevice = typeof SidewalkSendDataToDevice.Type;

export const ApplicationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FPort: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(223).annotate({
            expected: "a value less than or equal to 223",
          }),
        ),
      ),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(ApplicationConfigType)),
    DestinationName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "ApplicationConfig" }),
);

export type ApplicationConfig = typeof ApplicationConfig.Type;

export const GsmNmrObj = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Bsic: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(63).annotate({
        expected: "a value less than or equal to 63",
      }),
    ),
    Bcch: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(1023).annotate({
        expected: "a value less than or equal to 1023",
      }),
    ),
    RxLevel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-110).annotate({
            expected: "a value greater than or equal to -110",
          }),
          Schema_isLessThanOrEqualTo(-25).annotate({
            expected: "a value less than or equal to -25",
          }),
        ),
      ),
    ),
    GlobalIdentity: Schema_optionalKey(optionalRestJsonMember(GlobalIdentity)),
  }).annotate({ identifier: "GsmNmrObj" }),
);

export type GsmNmrObj = typeof GsmNmrObj.Type;

export const ParticipatingGateways = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DownlinkMode: DownlinkMode,
    GatewayList: Schema_Array(GatewayListItem),
    TransmissionInterval: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(604800).annotate({
        expected: "a value less than or equal to 604800",
      }),
    ),
  }).annotate({ identifier: "ParticipatingGateways" }),
);

export type ParticipatingGateways = typeof ParticipatingGateways.Type;

export const ListDestinationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      DestinationList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Destinations)),
      ),
    }),
);

export type ListDestinationsResponseContent =
  typeof ListDestinationsResponseContent.Type;

export const ImportedWirelessDevice = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Sidewalk: Schema_optionalKey(
      optionalRestJsonMember(ImportedSidewalkDevice),
    ),
  }).annotate({ identifier: "ImportedWirelessDevice" }),
);

export type ImportedWirelessDevice = typeof ImportedWirelessDevice.Type;

export const CreateFuotaTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    ClientRequestToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    LoRaWAN: Schema_optionalKey(optionalRestJsonMember(LoRaWANFuotaTask)),
    FirmwareUpdateImage: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
    ),
    FirmwareUpdateRole: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    Tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
    RedundancyPercent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    FragmentSizeBytes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    FragmentIntervalMS: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    Descriptor: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(332),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateFuotaTaskRequest = typeof CreateFuotaTaskRequest.Type;

export const UpdateFuotaTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    LoRaWAN: Schema_optionalKey(optionalRestJsonMember(LoRaWANFuotaTask)),
    FirmwareUpdateImage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    FirmwareUpdateRole: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    RedundancyPercent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    FragmentSizeBytes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    FragmentIntervalMS: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    Descriptor: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(332),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type UpdateFuotaTaskRequest = typeof UpdateFuotaTaskRequest.Type;

export const CreateMulticastGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      ClientRequestToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      LoRaWAN: LoRaWANMulticast,
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
    }),
);

export type CreateMulticastGroupRequest =
  typeof CreateMulticastGroupRequest.Type;

export const UpdateMulticastGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      LoRaWAN: Schema_optionalKey(optionalRestJsonMember(LoRaWANMulticast)),
    }),
);

export type UpdateMulticastGroupRequest =
  typeof UpdateMulticastGroupRequest.Type;

export const GetMulticastGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      LoRaWAN: Schema_optionalKey(optionalRestJsonMember(LoRaWANMulticastGet)),
      CreatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type GetMulticastGroupResponseContent =
  typeof GetMulticastGroupResponseContent.Type;

export const CreateNetworkAnalyzerConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern,
      ),
      TraceContent: Schema_optionalKey(optionalRestJsonMember(TraceContent)),
      WirelessDevices: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(250)),
        ),
      ),
      WirelessGateways: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      ClientRequestToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      MulticastGroups: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
        ),
      ),
    }),
  );

export type CreateNetworkAnalyzerConfigurationRequest =
  typeof CreateNetworkAnalyzerConfigurationRequest.Type;

export const GetNetworkAnalyzerConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TraceContent: Schema_optionalKey(optionalRestJsonMember(TraceContent)),
      WirelessDevices: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(250)),
        ),
      ),
      WirelessGateways: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1124),
          ),
        ),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern,
          ),
        ),
      ),
      MulticastGroups: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
        ),
      ),
    }),
  );

export type GetNetworkAnalyzerConfigurationResponseContent =
  typeof GetNetworkAnalyzerConfigurationResponseContent.Type;

export const UpdateNetworkAnalyzerConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern,
      ),
      TraceContent: Schema_optionalKey(optionalRestJsonMember(TraceContent)),
      WirelessDevicesToAdd: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(250)),
        ),
      ),
      WirelessDevicesToRemove: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(250)),
        ),
      ),
      WirelessGatewaysToAdd: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
      ),
      WirelessGatewaysToRemove: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      MulticastGroupsToAdd: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
        ),
      ),
      MulticastGroupsToRemove: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
        ),
      ),
    }),
  );

export type UpdateNetworkAnalyzerConfigurationRequest =
  typeof UpdateNetworkAnalyzerConfigurationRequest.Type;

export const GetWirelessDeviceImportTaskResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      DestinationName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
      Positioning: Schema_optionalKey(
        optionalRestJsonMember(PositioningConfigStatus),
      ),
      Sidewalk: Schema_optionalKey(
        optionalRestJsonMember(SidewalkGetStartImportInfo),
      ),
      CreationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      Status: Schema_optionalKey(optionalRestJsonMember(ImportTaskStatus)),
      StatusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      InitializedImportedDeviceCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      PendingImportedDeviceCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      OnboardedImportedDeviceCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      FailedImportedDeviceCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type GetWirelessDeviceImportTaskResponseContent =
  typeof GetWirelessDeviceImportTaskResponseContent.Type;

export const WirelessDeviceImportTask = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
    DestinationName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    Positioning: Schema_optionalKey(
      optionalRestJsonMember(PositioningConfigStatus),
    ),
    Sidewalk: Schema_optionalKey(
      optionalRestJsonMember(SidewalkGetStartImportInfo),
    ),
    CreationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(ImportTaskStatus)),
    StatusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    InitializedImportedDeviceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    PendingImportedDeviceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    OnboardedImportedDeviceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    FailedImportedDeviceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "WirelessDeviceImportTask" }),
);

export type WirelessDeviceImportTask = typeof WirelessDeviceImportTask.Type;

export const StartSingleWirelessDeviceImportTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DestinationName: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      ClientRequestToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      DeviceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      Positioning: Schema_optionalKey(
        optionalRestJsonMember(PositioningConfigStatus),
      ),
      Sidewalk: SidewalkSingleStartImportInfo,
    }),
  );

export type StartSingleWirelessDeviceImportTaskRequest =
  typeof StartSingleWirelessDeviceImportTaskRequest.Type;

export const StartWirelessDeviceImportTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DestinationName: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      ClientRequestToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      Positioning: Schema_optionalKey(
        optionalRestJsonMember(PositioningConfigStatus),
      ),
      Sidewalk: SidewalkStartImportInfo,
    }),
  );

export type StartWirelessDeviceImportTaskRequest =
  typeof StartWirelessDeviceImportTaskRequest.Type;

export const CreateWirelessGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      LoRaWAN: LoRaWANGateway,
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      ClientRequestToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type CreateWirelessGatewayRequest =
  typeof CreateWirelessGatewayRequest.Type;

export const GetWirelessGatewayResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      LoRaWAN: Schema_optionalKey(optionalRestJsonMember(LoRaWANGateway)),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ThingName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ThingArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetWirelessGatewayResponseContent =
  typeof GetWirelessGatewayResponseContent.Type;

export const WirelessGatewayStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    LoRaWAN: Schema_optionalKey(optionalRestJsonMember(LoRaWANGateway)),
    LastUplinkReceivedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
  }).annotate({ identifier: "WirelessGatewayStatistics" }),
);

export type WirelessGatewayStatistics = typeof WirelessGatewayStatistics.Type;

export const GetDeviceProfileResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      LoRaWAN: Schema_optionalKey(optionalRestJsonMember(LoRaWANDeviceProfile)),
      Sidewalk: Schema_optionalKey(
        optionalRestJsonMember(SidewalkGetDeviceProfile),
      ),
    }),
);

export type GetDeviceProfileResponseContent =
  typeof GetDeviceProfileResponseContent.Type;

export const GetMetricConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SummaryMetric: Schema_optionalKey(
        optionalRestJsonMember(SummaryMetricConfiguration),
      ),
    }),
  );

export type GetMetricConfigurationResponseContent =
  typeof GetMetricConfigurationResponseContent.Type;

export const UpdateMetricConfigurationRequest =
  GetMetricConfigurationResponseContent;

export type UpdateMetricConfigurationRequest =
  typeof UpdateMetricConfigurationRequest.Type;

export const DeviceRegistrationStateResourceTypeEventConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Sidewalk: Schema_optionalKey(
        optionalRestJsonMember(SidewalkResourceTypeEventConfiguration),
      ),
    }).annotate({
      identifier: "DeviceRegistrationStateResourceTypeEventConfiguration",
    }),
  );

export type DeviceRegistrationStateResourceTypeEventConfiguration =
  typeof DeviceRegistrationStateResourceTypeEventConfiguration.Type;

export const ProximityResourceTypeEventConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Sidewalk: Schema_optionalKey(
        optionalRestJsonMember(SidewalkResourceTypeEventConfiguration),
      ),
    }).annotate({ identifier: "ProximityResourceTypeEventConfiguration" }),
  );

export type ProximityResourceTypeEventConfiguration =
  typeof ProximityResourceTypeEventConfiguration.Type;

export const MessageDeliveryStatusResourceTypeEventConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Sidewalk: Schema_optionalKey(
        optionalRestJsonMember(SidewalkResourceTypeEventConfiguration),
      ),
    }).annotate({
      identifier: "MessageDeliveryStatusResourceTypeEventConfiguration",
    }),
  );

export type MessageDeliveryStatusResourceTypeEventConfiguration =
  typeof MessageDeliveryStatusResourceTypeEventConfiguration.Type;

export const JoinResourceTypeEventConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LoRaWAN: Schema_optionalKey(
        optionalRestJsonMember(LoRaWANJoinResourceTypeEventConfiguration),
      ),
    }).annotate({ identifier: "JoinResourceTypeEventConfiguration" }),
  );

export type JoinResourceTypeEventConfiguration =
  typeof JoinResourceTypeEventConfiguration.Type;

export const ConnectionStatusResourceTypeEventConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LoRaWAN: Schema_optionalKey(
        optionalRestJsonMember(
          LoRaWANConnectionStatusResourceTypeEventConfiguration,
        ),
      ),
    }).annotate({
      identifier: "ConnectionStatusResourceTypeEventConfiguration",
    }),
  );

export type ConnectionStatusResourceTypeEventConfiguration =
  typeof ConnectionStatusResourceTypeEventConfiguration.Type;

export const DeviceRegistrationStateEventConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Sidewalk: Schema_optionalKey(
        optionalRestJsonMember(SidewalkEventNotificationConfigurations),
      ),
      WirelessDeviceIdEventTopic: Schema_optionalKey(
        optionalRestJsonMember(EventNotificationTopicStatus),
      ),
    }).annotate({ identifier: "DeviceRegistrationStateEventConfiguration" }),
  );

export type DeviceRegistrationStateEventConfiguration =
  typeof DeviceRegistrationStateEventConfiguration.Type;

export const ProximityEventConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Sidewalk: Schema_optionalKey(
        optionalRestJsonMember(SidewalkEventNotificationConfigurations),
      ),
      WirelessDeviceIdEventTopic: Schema_optionalKey(
        optionalRestJsonMember(EventNotificationTopicStatus),
      ),
    }).annotate({ identifier: "ProximityEventConfiguration" }),
);

export type ProximityEventConfiguration =
  typeof ProximityEventConfiguration.Type;

export const MessageDeliveryStatusEventConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Sidewalk: Schema_optionalKey(
        optionalRestJsonMember(SidewalkEventNotificationConfigurations),
      ),
      WirelessDeviceIdEventTopic: Schema_optionalKey(
        optionalRestJsonMember(EventNotificationTopicStatus),
      ),
    }).annotate({ identifier: "MessageDeliveryStatusEventConfiguration" }),
  );

export type MessageDeliveryStatusEventConfiguration =
  typeof MessageDeliveryStatusEventConfiguration.Type;

export const JoinEventConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LoRaWAN: Schema_optionalKey(
      optionalRestJsonMember(LoRaWANJoinEventNotificationConfigurations),
    ),
    WirelessDeviceIdEventTopic: Schema_optionalKey(
      optionalRestJsonMember(EventNotificationTopicStatus),
    ),
  }).annotate({ identifier: "JoinEventConfiguration" }),
);

export type JoinEventConfiguration = typeof JoinEventConfiguration.Type;

export const ConnectionStatusEventConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LoRaWAN: Schema_optionalKey(
        optionalRestJsonMember(
          LoRaWANConnectionStatusEventNotificationConfigurations,
        ),
      ),
      WirelessGatewayIdEventTopic: Schema_optionalKey(
        optionalRestJsonMember(EventNotificationTopicStatus),
      ),
    }).annotate({ identifier: "ConnectionStatusEventConfiguration" }),
  );

export type ConnectionStatusEventConfiguration =
  typeof ConnectionStatusEventConfiguration.Type;

export const GetWirelessDeviceStatisticsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WirelessDeviceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      LastUplinkReceivedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
      LoRaWAN: Schema_optionalKey(
        optionalRestJsonMember(LoRaWANDeviceMetadata),
      ),
      Sidewalk: Schema_optionalKey(
        optionalRestJsonMember(SidewalkDeviceMetadata),
      ),
    }),
  );

export type GetWirelessDeviceStatisticsResponseContent =
  typeof GetWirelessDeviceStatisticsResponseContent.Type;

export const GetWirelessGatewayFirmwareInformationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LoRaWAN: Schema_optionalKey(
        optionalRestJsonMember(LoRaWANGatewayCurrentVersion),
      ),
    }),
  );

export type GetWirelessGatewayFirmwareInformationResponseContent =
  typeof GetWirelessGatewayFirmwareInformationResponseContent.Type;

export const UpdateWirelessGatewayTaskCreate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      UpdateDataSource: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      UpdateDataRole: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      LoRaWAN: Schema_optionalKey(
        optionalRestJsonMember(LoRaWANUpdateGatewayTaskCreate),
      ),
    }).annotate({ identifier: "UpdateWirelessGatewayTaskCreate" }),
);

export type UpdateWirelessGatewayTaskCreate =
  typeof UpdateWirelessGatewayTaskCreate.Type;

export const UpdateWirelessGatewayTaskEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(36),
            schemaPattern_3,
          ),
        ),
      ),
      LoRaWAN: Schema_optionalKey(
        optionalRestJsonMember(LoRaWANUpdateGatewayTaskEntry),
      ),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "UpdateWirelessGatewayTaskEntry" }),
);

export type UpdateWirelessGatewayTaskEntry =
  typeof UpdateWirelessGatewayTaskEntry.Type;

export const SendDataToMulticastGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
      PayloadData: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      WirelessMetadata: MulticastWirelessMetadata,
    }),
);

export type SendDataToMulticastGroupRequest =
  typeof SendDataToMulticastGroupRequest.Type;

export const WirelessGatewayLogOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: WirelessGatewayType,
    LogLevel: LogLevel,
    Events: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(WirelessGatewayEventLogOption)),
    ),
  }).annotate({ identifier: "WirelessGatewayLogOption" }),
);

export type WirelessGatewayLogOption = typeof WirelessGatewayLogOption.Type;

export const WirelessDeviceLogOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: WirelessDeviceType,
    LogLevel: LogLevel,
    Events: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(WirelessDeviceEventLogOption)),
    ),
  }).annotate({ identifier: "WirelessDeviceLogOption" }),
);

export type WirelessDeviceLogOption = typeof WirelessDeviceLogOption.Type;

export const FuotaTaskLogOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: FuotaTaskType,
    LogLevel: LogLevel,
    Events: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(FuotaTaskEventLogOption)),
    ),
  }).annotate({ identifier: "FuotaTaskLogOption" }),
);

export type FuotaTaskLogOption = typeof FuotaTaskLogOption.Type;

export const SummaryMetricQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    MetricName: Schema_optionalKey(optionalRestJsonMember(MetricName)),
    Dimensions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Dimension)),
    ),
    AggregationPeriod: Schema_optionalKey(
      optionalRestJsonMember(AggregationPeriod),
    ),
    StartTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    EndTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "SummaryMetricQuery" }),
);

export type SummaryMetricQuery = typeof SummaryMetricQuery.Type;

export const SummaryMetricQueryResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    QueryStatus: Schema_optionalKey(optionalRestJsonMember(MetricQueryStatus)),
    Error: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    MetricName: Schema_optionalKey(optionalRestJsonMember(MetricName)),
    Dimensions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Dimension)),
    ),
    AggregationPeriod: Schema_optionalKey(
      optionalRestJsonMember(AggregationPeriod),
    ),
    StartTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    EndTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Timestamps: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    ),
    Values: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MetricQueryValue)),
    ),
    Unit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
  }).annotate({ identifier: "SummaryMetricQueryResult" }),
);

export type SummaryMetricQueryResult = typeof SummaryMetricQueryResult.Type;

export const PositionSolverDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SemtechGnss: Schema_optionalKey(optionalRestJsonMember(SemtechGnssDetail)),
  }).annotate({ identifier: "PositionSolverDetails" }),
);

export type PositionSolverDetails = typeof PositionSolverDetails.Type;

export const PositionSolverConfigurations = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SemtechGnss: Schema_optionalKey(
        optionalRestJsonMember(SemtechGnssConfiguration),
      ),
    }).annotate({ identifier: "PositionSolverConfigurations" }),
);

export type PositionSolverConfigurations =
  typeof PositionSolverConfigurations.Type;

export const SidewalkDevice = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AmazonId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    SidewalkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    SidewalkManufacturingSn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    DeviceCertificates: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CertificateList)),
    ),
    PrivateKeys: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CertificateList)),
    ),
    DeviceProfileId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    CertificateId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    Status: Schema_optionalKey(
      optionalRestJsonMember(WirelessDeviceSidewalkStatus),
    ),
    Positioning: Schema_optionalKey(
      optionalRestJsonMember(SidewalkPositioning),
    ),
  }).annotate({ identifier: "SidewalkDevice" }),
);

export type SidewalkDevice = typeof SidewalkDevice.Type;

export const SidewalkListDevice = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AmazonId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    SidewalkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    SidewalkManufacturingSn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    DeviceCertificates: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CertificateList)),
    ),
    DeviceProfileId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    Status: Schema_optionalKey(
      optionalRestJsonMember(WirelessDeviceSidewalkStatus),
    ),
    Positioning: Schema_optionalKey(
      optionalRestJsonMember(SidewalkPositioning),
    ),
  }).annotate({ identifier: "SidewalkListDevice" }),
);

export type SidewalkListDevice = typeof SidewalkListDevice.Type;

export const FPorts = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Fuota: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(223).annotate({
            expected: "a value less than or equal to 223",
          }),
        ),
      ),
    ),
    Multicast: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(223).annotate({
            expected: "a value less than or equal to 223",
          }),
        ),
      ),
    ),
    ClockSync: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(223).annotate({
            expected: "a value less than or equal to 223",
          }),
        ),
      ),
    ),
    Positioning: Schema_optionalKey(optionalRestJsonMember(Positioning)),
    Applications: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ApplicationConfig)),
    ),
  }).annotate({ identifier: "FPorts" }),
);

export type FPorts = typeof FPorts.Type;

export const UpdateFPorts = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Positioning: Schema_optionalKey(optionalRestJsonMember(Positioning)),
    Applications: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ApplicationConfig)),
    ),
  }).annotate({ identifier: "UpdateFPorts" }),
);

export type UpdateFPorts = typeof UpdateFPorts.Type;

export const GsmObj = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Mcc: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(200).annotate({
        expected: "a value greater than or equal to 200",
      }),
      Schema_isLessThanOrEqualTo(999).annotate({
        expected: "a value less than or equal to 999",
      }),
    ),
    Mnc: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(999).annotate({
        expected: "a value less than or equal to 999",
      }),
    ),
    Lac: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    GeranCid: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    GsmLocalId: Schema_optionalKey(optionalRestJsonMember(GsmLocalId)),
    GsmTimingAdvance: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(63).annotate({
            expected: "a value less than or equal to 63",
          }),
        ),
      ),
    ),
    RxLevel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(-110).annotate({
            expected: "a value greater than or equal to -110",
          }),
          Schema_isLessThanOrEqualTo(-25).annotate({
            expected: "a value less than or equal to -25",
          }),
        ),
      ),
    ),
    GsmNmr: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(GsmNmrObj).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(32),
        ),
      ),
    ),
  }).annotate({ identifier: "GsmObj" }),
);

export type GsmObj = typeof GsmObj.Type;

export const LoRaWANSendDataToDevice = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FPort: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(223).annotate({
            expected: "a value less than or equal to 223",
          }),
        ),
      ),
    ),
    ParticipatingGateways: Schema_optionalKey(
      optionalRestJsonMember(ParticipatingGateways),
    ),
  }).annotate({ identifier: "LoRaWANSendDataToDevice" }),
);

export type LoRaWANSendDataToDevice = typeof LoRaWANSendDataToDevice.Type;

export const ListDevicesForWirelessDeviceImportTaskResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      DestinationName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
      Positioning: Schema_optionalKey(
        optionalRestJsonMember(PositioningConfigStatus),
      ),
      Sidewalk: Schema_optionalKey(
        optionalRestJsonMember(SidewalkListDevicesForImportInfo),
      ),
      ImportedWirelessDeviceList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ImportedWirelessDevice)),
      ),
    }),
  );

export type ListDevicesForWirelessDeviceImportTaskResponseContent =
  typeof ListDevicesForWirelessDeviceImportTaskResponseContent.Type;

export const ListWirelessDeviceImportTasksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      WirelessDeviceImportTaskList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(WirelessDeviceImportTask)),
      ),
    }),
  );

export type ListWirelessDeviceImportTasksResponseContent =
  typeof ListWirelessDeviceImportTasksResponseContent.Type;

export const ListWirelessGatewaysResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      WirelessGatewayList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(WirelessGatewayStatistics)),
      ),
    }),
  );

export type ListWirelessGatewaysResponseContent =
  typeof ListWirelessGatewaysResponseContent.Type;

export const GetEventConfigurationByResourceTypesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DeviceRegistrationState: Schema_optionalKey(
        optionalRestJsonMember(
          DeviceRegistrationStateResourceTypeEventConfiguration,
        ),
      ),
      Proximity: Schema_optionalKey(
        optionalRestJsonMember(ProximityResourceTypeEventConfiguration),
      ),
      Join: Schema_optionalKey(
        optionalRestJsonMember(JoinResourceTypeEventConfiguration),
      ),
      ConnectionStatus: Schema_optionalKey(
        optionalRestJsonMember(ConnectionStatusResourceTypeEventConfiguration),
      ),
      MessageDeliveryStatus: Schema_optionalKey(
        optionalRestJsonMember(
          MessageDeliveryStatusResourceTypeEventConfiguration,
        ),
      ),
    }),
  );

export type GetEventConfigurationByResourceTypesResponseContent =
  typeof GetEventConfigurationByResourceTypesResponseContent.Type;

export const UpdateEventConfigurationByResourceTypesRequest =
  GetEventConfigurationByResourceTypesResponseContent;

export type UpdateEventConfigurationByResourceTypesRequest =
  typeof UpdateEventConfigurationByResourceTypesRequest.Type;

export const GetResourceEventConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DeviceRegistrationState: Schema_optionalKey(
        optionalRestJsonMember(DeviceRegistrationStateEventConfiguration),
      ),
      Proximity: Schema_optionalKey(
        optionalRestJsonMember(ProximityEventConfiguration),
      ),
      Join: Schema_optionalKey(optionalRestJsonMember(JoinEventConfiguration)),
      ConnectionStatus: Schema_optionalKey(
        optionalRestJsonMember(ConnectionStatusEventConfiguration),
      ),
      MessageDeliveryStatus: Schema_optionalKey(
        optionalRestJsonMember(MessageDeliveryStatusEventConfiguration),
      ),
    }),
  );

export type GetResourceEventConfigurationResponseContent =
  typeof GetResourceEventConfigurationResponseContent.Type;

export const UpdateResourceEventConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Identifier: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
      IdentifierType: IdentifierType,
      PartnerType: Schema_optionalKey(
        optionalRestJsonMember(EventNotificationPartnerType),
      ),
      DeviceRegistrationState: Schema_optionalKey(
        optionalRestJsonMember(DeviceRegistrationStateEventConfiguration),
      ),
      Proximity: Schema_optionalKey(
        optionalRestJsonMember(ProximityEventConfiguration),
      ),
      Join: Schema_optionalKey(optionalRestJsonMember(JoinEventConfiguration)),
      ConnectionStatus: Schema_optionalKey(
        optionalRestJsonMember(ConnectionStatusEventConfiguration),
      ),
      MessageDeliveryStatus: Schema_optionalKey(
        optionalRestJsonMember(MessageDeliveryStatusEventConfiguration),
      ),
    }),
  );

export type UpdateResourceEventConfigurationRequest =
  typeof UpdateResourceEventConfigurationRequest.Type;

export const EventNotificationItemConfigurations =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DeviceRegistrationState: Schema_optionalKey(
        optionalRestJsonMember(DeviceRegistrationStateEventConfiguration),
      ),
      Proximity: Schema_optionalKey(
        optionalRestJsonMember(ProximityEventConfiguration),
      ),
      Join: Schema_optionalKey(optionalRestJsonMember(JoinEventConfiguration)),
      ConnectionStatus: Schema_optionalKey(
        optionalRestJsonMember(ConnectionStatusEventConfiguration),
      ),
      MessageDeliveryStatus: Schema_optionalKey(
        optionalRestJsonMember(MessageDeliveryStatusEventConfiguration),
      ),
    }).annotate({ identifier: "EventNotificationItemConfigurations" }),
  );

export type EventNotificationItemConfigurations =
  typeof EventNotificationItemConfigurations.Type;

export const CreateWirelessGatewayTaskDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AutoCreateTasks: Schema_Boolean.annotate({ default: false }),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      Update: Schema_optionalKey(
        optionalRestJsonMember(UpdateWirelessGatewayTaskCreate),
      ),
      ClientRequestToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
    }),
  );

export type CreateWirelessGatewayTaskDefinitionRequest =
  typeof CreateWirelessGatewayTaskDefinitionRequest.Type;

export const GetWirelessGatewayTaskDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AutoCreateTasks: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      Update: Schema_optionalKey(
        optionalRestJsonMember(UpdateWirelessGatewayTaskCreate),
      ),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetWirelessGatewayTaskDefinitionResponseContent =
  typeof GetWirelessGatewayTaskDefinitionResponseContent.Type;

export const ListWirelessGatewayTaskDefinitionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      TaskDefinitions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UpdateWirelessGatewayTaskEntry)),
      ),
    }),
  );

export type ListWirelessGatewayTaskDefinitionsResponseContent =
  typeof ListWirelessGatewayTaskDefinitionsResponseContent.Type;

export const GetLogLevelsByResourceTypesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DefaultLogLevel: Schema_optionalKey(optionalRestJsonMember(LogLevel)),
      WirelessGatewayLogOptions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(WirelessGatewayLogOption)),
      ),
      WirelessDeviceLogOptions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(WirelessDeviceLogOption)),
      ),
      FuotaTaskLogOptions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(FuotaTaskLogOption)),
      ),
    }),
  );

export type GetLogLevelsByResourceTypesResponseContent =
  typeof GetLogLevelsByResourceTypesResponseContent.Type;

export const UpdateLogLevelsByResourceTypesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DefaultLogLevel: Schema_optionalKey(optionalRestJsonMember(LogLevel)),
      FuotaTaskLogOptions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(FuotaTaskLogOption)),
      ),
      WirelessDeviceLogOptions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(WirelessDeviceLogOption)),
      ),
      WirelessGatewayLogOptions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(WirelessGatewayLogOption)),
      ),
    }),
  );

export type UpdateLogLevelsByResourceTypesRequest =
  typeof UpdateLogLevelsByResourceTypesRequest.Type;

export const GetMetricsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SummaryMetricQueries: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SummaryMetricQuery)),
    ),
  }),
);

export type GetMetricsRequest = typeof GetMetricsRequest.Type;

export const GetMetricsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SummaryMetricQueryResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SummaryMetricQueryResult)),
    ),
  }),
);

export type GetMetricsResponseContent = typeof GetMetricsResponseContent.Type;

export const GetPositionConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Solvers: Schema_optionalKey(
        optionalRestJsonMember(PositionSolverDetails),
      ),
      Destination: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type GetPositionConfigurationResponseContent =
  typeof GetPositionConfigurationResponseContent.Type;

export const PositionConfigurationItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceIdentifier: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    ResourceType: Schema_optionalKey(
      optionalRestJsonMember(PositionResourceType),
    ),
    Solvers: Schema_optionalKey(optionalRestJsonMember(PositionSolverDetails)),
    Destination: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "PositionConfigurationItem" }),
);

export type PositionConfigurationItem = typeof PositionConfigurationItem.Type;

export const PutPositionConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceIdentifier: Schema_String.check(schemaPattern_3),
      ResourceType: PositionResourceType,
      Solvers: Schema_optionalKey(
        optionalRestJsonMember(PositionSolverConfigurations),
      ),
      Destination: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type PutPositionConfigurationRequest =
  typeof PutPositionConfigurationRequest.Type;

export const WirelessDeviceStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(WirelessDeviceType)),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    DestinationName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    LastUplinkReceivedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    LoRaWAN: Schema_optionalKey(optionalRestJsonMember(LoRaWANListDevice)),
    Sidewalk: Schema_optionalKey(optionalRestJsonMember(SidewalkListDevice)),
    FuotaDeviceStatus: Schema_optionalKey(
      optionalRestJsonMember(FuotaDeviceStatus),
    ),
    MulticastDeviceStatus: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    McGroupId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(256).annotate({
            expected: "a value less than or equal to 256",
          }),
        ),
      ),
    ),
    Positioning: Schema_optionalKey(
      optionalRestJsonMember(PositioningConfigStatus),
    ),
  }).annotate({ identifier: "WirelessDeviceStatistics" }),
);

export type WirelessDeviceStatistics = typeof WirelessDeviceStatistics.Type;

export const LoRaWANDevice = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DevEui: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    DeviceProfileId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    ServiceProfileId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    OtaaV1_1: Schema_optionalKey(optionalRestJsonMember(OtaaV1_1)),
    OtaaV1_0_x: Schema_optionalKey(optionalRestJsonMember(OtaaV1_0_x)),
    AbpV1_1: Schema_optionalKey(optionalRestJsonMember(AbpV1_1)),
    AbpV1_0_x: Schema_optionalKey(optionalRestJsonMember(AbpV1_0_x)),
    FPorts: Schema_optionalKey(optionalRestJsonMember(FPorts)),
  }).annotate({ identifier: "LoRaWANDevice" }),
);

export type LoRaWANDevice = typeof LoRaWANDevice.Type;

export const LoRaWANUpdateDevice = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeviceProfileId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    ServiceProfileId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    AbpV1_1: Schema_optionalKey(optionalRestJsonMember(UpdateAbpV1_1)),
    AbpV1_0_x: Schema_optionalKey(optionalRestJsonMember(UpdateAbpV1_0_x)),
    FPorts: Schema_optionalKey(optionalRestJsonMember(UpdateFPorts)),
  }).annotate({ identifier: "LoRaWANUpdateDevice" }),
);

export type LoRaWANUpdateDevice = typeof LoRaWANUpdateDevice.Type;

export const CellTowers = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Gsm: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(GsmObj).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(16),
        ),
      ),
    ),
    Wcdma: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(WcdmaObj).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(16),
        ),
      ),
    ),
    Tdscdma: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TdscdmaObj).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(16),
        ),
      ),
    ),
    Lte: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(LteObj).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(16),
        ),
      ),
    ),
    Cdma: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CdmaObj).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(16),
        ),
      ),
    ),
  }).annotate({ identifier: "CellTowers" }),
);

export type CellTowers = typeof CellTowers.Type;

export const DownlinkQueueMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MessageId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TransmitMode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    ReceivedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    LoRaWAN: Schema_optionalKey(
      optionalRestJsonMember(LoRaWANSendDataToDevice),
    ),
  }).annotate({ identifier: "DownlinkQueueMessage" }),
);

export type DownlinkQueueMessage = typeof DownlinkQueueMessage.Type;

export const WirelessMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LoRaWAN: Schema_optionalKey(
      optionalRestJsonMember(LoRaWANSendDataToDevice),
    ),
    Sidewalk: Schema_optionalKey(
      optionalRestJsonMember(SidewalkSendDataToDevice),
    ),
  }).annotate({ identifier: "WirelessMetadata" }),
);

export type WirelessMetadata = typeof WirelessMetadata.Type;

export const EventConfigurationItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    IdentifierType: Schema_optionalKey(optionalRestJsonMember(IdentifierType)),
    PartnerType: Schema_optionalKey(
      optionalRestJsonMember(EventNotificationPartnerType),
    ),
    Events: Schema_optionalKey(
      optionalRestJsonMember(EventNotificationItemConfigurations),
    ),
  }).annotate({ identifier: "EventConfigurationItem" }),
);

export type EventConfigurationItem = typeof EventConfigurationItem.Type;

export const ListPositionConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PositionConfigurationList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PositionConfigurationItem)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
    }),
  );

export type ListPositionConfigurationsResponseContent =
  typeof ListPositionConfigurationsResponseContent.Type;

export const ListWirelessDevicesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      WirelessDeviceList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(WirelessDeviceStatistics)),
      ),
    }),
  );

export type ListWirelessDevicesResponseContent =
  typeof ListWirelessDevicesResponseContent.Type;

export const CreateWirelessDeviceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Type: WirelessDeviceType,
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      DestinationName: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      ClientRequestToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      LoRaWAN: Schema_optionalKey(optionalRestJsonMember(LoRaWANDevice)),
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      Positioning: Schema_optionalKey(
        optionalRestJsonMember(PositioningConfigStatus),
      ),
      Sidewalk: Schema_optionalKey(
        optionalRestJsonMember(SidewalkCreateWirelessDevice),
      ),
    }),
);

export type CreateWirelessDeviceRequest =
  typeof CreateWirelessDeviceRequest.Type;

export const GetWirelessDeviceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Type: Schema_optionalKey(optionalRestJsonMember(WirelessDeviceType)),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      DestinationName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ThingName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ThingArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      LoRaWAN: Schema_optionalKey(optionalRestJsonMember(LoRaWANDevice)),
      Sidewalk: Schema_optionalKey(optionalRestJsonMember(SidewalkDevice)),
      Positioning: Schema_optionalKey(
        optionalRestJsonMember(PositioningConfigStatus),
      ),
    }),
  );

export type GetWirelessDeviceResponseContent =
  typeof GetWirelessDeviceResponseContent.Type;

export const UpdateWirelessDeviceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
      DestinationName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      LoRaWAN: Schema_optionalKey(optionalRestJsonMember(LoRaWANUpdateDevice)),
      Positioning: Schema_optionalKey(
        optionalRestJsonMember(PositioningConfigStatus),
      ),
      Sidewalk: Schema_optionalKey(
        optionalRestJsonMember(SidewalkUpdateWirelessDevice),
      ),
    }),
);

export type UpdateWirelessDeviceRequest =
  typeof UpdateWirelessDeviceRequest.Type;

export const GetPositionEstimateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WiFiAccessPoints: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(WiFiAccessPoint)),
    ),
    CellTowers: Schema_optionalKey(optionalRestJsonMember(CellTowers)),
    Ip: Schema_optionalKey(optionalRestJsonMember(Ip)),
    Gnss: Schema_optionalKey(optionalRestJsonMember(Gnss)),
    GnssMultiFrame: Schema_optionalKey(optionalRestJsonMember(GnssMultiFrame)),
    Timestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    AdvancedConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AdvancedConfiguration),
    ),
  }),
);

export type GetPositionEstimateRequest = typeof GetPositionEstimateRequest.Type;

export const ListQueuedMessagesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      DownlinkQueueMessagesList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DownlinkQueueMessage)),
      ),
    }),
  );

export type ListQueuedMessagesResponseContent =
  typeof ListQueuedMessagesResponseContent.Type;

export const SendDataToWirelessDeviceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
      TransmitMode: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
      PayloadData: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      WirelessMetadata: Schema_optionalKey(
        optionalRestJsonMember(WirelessMetadata),
      ),
    }),
);

export type SendDataToWirelessDeviceRequest =
  typeof SendDataToWirelessDeviceRequest.Type;

export const ListEventConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      EventConfigurationsList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(EventConfigurationItem)),
      ),
    }),
  );

export type ListEventConfigurationsResponseContent =
  typeof ListEventConfigurationsResponseContent.Type;
