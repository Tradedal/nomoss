import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as Schemas from "./schemas.js";

export const ssmService: AwsServiceDefinition = {
  service: "com.amazonaws.ssm#AmazonSSM",
  version: "2014-11-06",
  protocol: "awsJson1_1",
  signingName: "ssm",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ssm.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ssm.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ssm.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ssm.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ssm.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ssm.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://ssm-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://ssm.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ssm-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ssm-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ssm-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ssm-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ssm-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ssm.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ssm.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ssm.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ssm.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ssm.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ssm.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ssm-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ssm-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ssm-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ssm-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ssm-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ssm-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    custom: [
      {
        locations: [
          "aws",
          "aws-us-gov",
          "aws-cn",
          "aws-iso",
          "aws-iso-b",
          "aws-iso-f",
          "aws-eusc",
        ],
        url: "{url}",
      },
    ],
  },
};

const ssmErrorInvalidResourceId = {
  name: "InvalidResourceId",
  code: "InvalidResourceId",
  retryable: null,
  schema: Schemas.InvalidResourceId,
};

const ssmErrorInvalidResourceType = {
  name: "InvalidResourceType",
  code: "InvalidResourceType",
  retryable: null,
  schema: Schemas.InvalidResourceType,
};

const ssmErrorTooManyTagsError = {
  name: "TooManyTagsError",
  code: "TooManyTagsError",
  retryable: null,
  schema: Schemas.TooManyTagsError,
};

const ssmErrorTooManyUpdates = {
  name: "TooManyUpdates",
  code: "TooManyUpdates",
  retryable: null,
  schema: Schemas.TooManyUpdates,
};

const ssmErrorInternalServerError = {
  name: "InternalServerError",
  code: "InternalServerError",
  retryable: null,
  schema: Schemas.InternalServerError,
};

const ssmErrorOpsItemConflictException = {
  name: "OpsItemConflictException",
  code: "OpsItemConflictException",
  retryable: null,
  schema: Schemas.OpsItemConflictException,
};

const ssmErrorOpsItemInvalidParameterException = {
  name: "OpsItemInvalidParameterException",
  code: "OpsItemInvalidParameterException",
  retryable: null,
  schema: Schemas.OpsItemInvalidParameterException,
};

const ssmErrorOpsItemLimitExceededException = {
  name: "OpsItemLimitExceededException",
  code: "OpsItemLimitExceededException",
  retryable: null,
  schema: Schemas.OpsItemLimitExceededException,
};

const ssmErrorOpsItemNotFoundException = {
  name: "OpsItemNotFoundException",
  code: "OpsItemNotFoundException",
  retryable: null,
  schema: Schemas.OpsItemNotFoundException,
};

const ssmErrorOpsItemRelatedItemAlreadyExistsException = {
  name: "OpsItemRelatedItemAlreadyExistsException",
  code: "OpsItemRelatedItemAlreadyExistsException",
  retryable: null,
  schema: Schemas.OpsItemRelatedItemAlreadyExistsException,
};

const ssmErrorDuplicateInstanceId = {
  name: "DuplicateInstanceId",
  code: "DuplicateInstanceId",
  retryable: null,
  schema: Schemas.DuplicateInstanceId,
};

const ssmErrorInvalidCommandId = {
  name: "InvalidCommandId",
  code: "InvalidCommandId",
  retryable: null,
  schema: Schemas.InvalidCommandId,
};

const ssmErrorInvalidInstanceId = {
  name: "InvalidInstanceId",
  code: "InvalidInstanceId",
  retryable: null,
  schema: Schemas.InvalidInstanceId,
};

const ssmErrorDoesNotExistException = {
  name: "DoesNotExistException",
  code: "DoesNotExistException",
  retryable: null,
  schema: Schemas.DoesNotExistException,
};

const ssmErrorInvalidParameters = {
  name: "InvalidParameters",
  code: "InvalidParameters",
  retryable: null,
  schema: Schemas.InvalidParameters,
};

const ssmErrorAssociationAlreadyExists = {
  name: "AssociationAlreadyExists",
  code: "AssociationAlreadyExists",
  retryable: null,
  schema: Schemas.AssociationAlreadyExists,
};

const ssmErrorAssociationLimitExceeded = {
  name: "AssociationLimitExceeded",
  code: "AssociationLimitExceeded",
  retryable: null,
  schema: Schemas.AssociationLimitExceeded,
};

const ssmErrorInvalidDocument = {
  name: "InvalidDocument",
  code: "InvalidDocument",
  retryable: null,
  schema: Schemas.InvalidDocument,
};

const ssmErrorInvalidDocumentVersion = {
  name: "InvalidDocumentVersion",
  code: "InvalidDocumentVersion",
  retryable: null,
  schema: Schemas.InvalidDocumentVersion,
};

const ssmErrorInvalidOutputLocation = {
  name: "InvalidOutputLocation",
  code: "InvalidOutputLocation",
  retryable: null,
  schema: Schemas.InvalidOutputLocation,
};

const ssmErrorInvalidSchedule = {
  name: "InvalidSchedule",
  code: "InvalidSchedule",
  retryable: null,
  schema: Schemas.InvalidSchedule,
};

const ssmErrorInvalidTag = {
  name: "InvalidTag",
  code: "InvalidTag",
  retryable: null,
  schema: Schemas.InvalidTag,
};

const ssmErrorInvalidTarget = {
  name: "InvalidTarget",
  code: "InvalidTarget",
  retryable: null,
  schema: Schemas.InvalidTarget,
};

const ssmErrorInvalidTargetMaps = {
  name: "InvalidTargetMaps",
  code: "InvalidTargetMaps",
  retryable: null,
  schema: Schemas.InvalidTargetMaps,
};

const ssmErrorUnsupportedPlatformType = {
  name: "UnsupportedPlatformType",
  code: "UnsupportedPlatformType",
  retryable: null,
  schema: Schemas.UnsupportedPlatformType,
};

const ssmErrorConflictException = {
  name: "ConflictException",
  code: "ConflictException",
  retryable: null,
  schema: Schemas.ConflictException,
};

const ssmErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas.ServiceQuotaExceededException,
};

const ssmErrorDocumentAlreadyExists = {
  name: "DocumentAlreadyExists",
  code: "DocumentAlreadyExists",
  retryable: null,
  schema: Schemas.DocumentAlreadyExists,
};

const ssmErrorDocumentLimitExceeded = {
  name: "DocumentLimitExceeded",
  code: "DocumentLimitExceeded",
  retryable: null,
  schema: Schemas.DocumentLimitExceeded,
};

const ssmErrorInvalidDocumentContent = {
  name: "InvalidDocumentContent",
  code: "InvalidDocumentContent",
  retryable: null,
  schema: Schemas.InvalidDocumentContent,
};

const ssmErrorInvalidDocumentSchemaVersion = {
  name: "InvalidDocumentSchemaVersion",
  code: "InvalidDocumentSchemaVersion",
  retryable: null,
  schema: Schemas.InvalidDocumentSchemaVersion,
};

const ssmErrorMaxDocumentSizeExceeded = {
  name: "MaxDocumentSizeExceeded",
  code: "MaxDocumentSizeExceeded",
  retryable: null,
  schema: Schemas.MaxDocumentSizeExceeded,
};

const ssmErrorNoLongerSupportedException = {
  name: "NoLongerSupportedException",
  code: "NoLongerSupported",
  retryable: null,
  schema: Schemas.NoLongerSupportedException,
};

const ssmErrorIdempotentParameterMismatch = {
  name: "IdempotentParameterMismatch",
  code: "IdempotentParameterMismatch",
  retryable: null,
  schema: Schemas.IdempotentParameterMismatch,
};

const ssmErrorResourceLimitExceededException = {
  name: "ResourceLimitExceededException",
  code: "ResourceLimitExceededException",
  retryable: null,
  schema: Schemas.ResourceLimitExceededException,
};

const ssmErrorOpsItemAccessDeniedException = {
  name: "OpsItemAccessDeniedException",
  code: "OpsItemAccessDeniedException",
  retryable: null,
  schema: Schemas.OpsItemAccessDeniedException,
};

const ssmErrorOpsItemAlreadyExistsException = {
  name: "OpsItemAlreadyExistsException",
  code: "OpsItemAlreadyExistsException",
  retryable: null,
  schema: Schemas.OpsItemAlreadyExistsException,
};

const ssmErrorOpsMetadataAlreadyExistsException = {
  name: "OpsMetadataAlreadyExistsException",
  code: "OpsMetadataAlreadyExistsException",
  retryable: null,
  schema: Schemas.OpsMetadataAlreadyExistsException,
};

const ssmErrorOpsMetadataInvalidArgumentException = {
  name: "OpsMetadataInvalidArgumentException",
  code: "OpsMetadataInvalidArgumentException",
  retryable: null,
  schema: Schemas.OpsMetadataInvalidArgumentException,
};

const ssmErrorOpsMetadataLimitExceededException = {
  name: "OpsMetadataLimitExceededException",
  code: "OpsMetadataLimitExceededException",
  retryable: null,
  schema: Schemas.OpsMetadataLimitExceededException,
};

const ssmErrorOpsMetadataTooManyUpdatesException = {
  name: "OpsMetadataTooManyUpdatesException",
  code: "OpsMetadataTooManyUpdatesException",
  retryable: null,
  schema: Schemas.OpsMetadataTooManyUpdatesException,
};

const ssmErrorResourceDataSyncAlreadyExistsException = {
  name: "ResourceDataSyncAlreadyExistsException",
  code: "ResourceDataSyncAlreadyExists",
  retryable: null,
  schema: Schemas.ResourceDataSyncAlreadyExistsException,
};

const ssmErrorResourceDataSyncCountExceededException = {
  name: "ResourceDataSyncCountExceededException",
  code: "ResourceDataSyncCountExceeded",
  retryable: null,
  schema: Schemas.ResourceDataSyncCountExceededException,
};

const ssmErrorResourceDataSyncInvalidConfigurationException = {
  name: "ResourceDataSyncInvalidConfigurationException",
  code: "ResourceDataSyncInvalidConfiguration",
  retryable: null,
  schema: Schemas.ResourceDataSyncInvalidConfigurationException,
};

const ssmErrorInvalidActivation = {
  name: "InvalidActivation",
  code: "InvalidActivation",
  retryable: null,
  schema: Schemas.InvalidActivation,
};

const ssmErrorInvalidActivationId = {
  name: "InvalidActivationId",
  code: "InvalidActivationId",
  retryable: null,
  schema: Schemas.InvalidActivationId,
};

const ssmErrorAssociationDoesNotExist = {
  name: "AssociationDoesNotExist",
  code: "AssociationDoesNotExist",
  retryable: null,
  schema: Schemas.AssociationDoesNotExist,
};

const ssmErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  code: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas.ResourceNotFoundException,
};

const ssmErrorAssociatedInstances = {
  name: "AssociatedInstances",
  code: "AssociatedInstances",
  retryable: null,
  schema: Schemas.AssociatedInstances,
};

const ssmErrorInvalidDocumentOperation = {
  name: "InvalidDocumentOperation",
  code: "InvalidDocumentOperation",
  retryable: null,
  schema: Schemas.InvalidDocumentOperation,
};

const ssmErrorInvalidDeleteInventoryParametersException = {
  name: "InvalidDeleteInventoryParametersException",
  code: "InvalidDeleteInventoryParameters",
  retryable: null,
  schema: Schemas.InvalidDeleteInventoryParametersException,
};

const ssmErrorInvalidInventoryRequestException = {
  name: "InvalidInventoryRequestException",
  code: "InvalidInventoryRequest",
  retryable: null,
  schema: Schemas.InvalidInventoryRequestException,
};

const ssmErrorInvalidOptionException = {
  name: "InvalidOptionException",
  code: "InvalidOption",
  retryable: null,
  schema: Schemas.InvalidOptionException,
};

const ssmErrorInvalidTypeNameException = {
  name: "InvalidTypeNameException",
  code: "InvalidTypeName",
  retryable: null,
  schema: Schemas.InvalidTypeNameException,
};

const ssmErrorOpsMetadataNotFoundException = {
  name: "OpsMetadataNotFoundException",
  code: "OpsMetadataNotFoundException",
  retryable: null,
  schema: Schemas.OpsMetadataNotFoundException,
};

const ssmErrorParameterNotFound = {
  name: "ParameterNotFound",
  code: "ParameterNotFound",
  retryable: null,
  schema: Schemas.ParameterNotFound,
};

const ssmErrorResourceInUseException = {
  name: "ResourceInUseException",
  code: "ResourceInUseException",
  retryable: null,
  schema: Schemas.ResourceInUseException,
};

const ssmErrorResourceDataSyncNotFoundException = {
  name: "ResourceDataSyncNotFoundException",
  code: "ResourceDataSyncNotFound",
  retryable: null,
  schema: Schemas.ResourceDataSyncNotFoundException,
};

const ssmErrorMalformedResourcePolicyDocumentException = {
  name: "MalformedResourcePolicyDocumentException",
  code: "MalformedResourcePolicyDocumentException",
  retryable: null,
  schema: Schemas.MalformedResourcePolicyDocumentException,
};

const ssmErrorResourcePolicyConflictException = {
  name: "ResourcePolicyConflictException",
  code: "ResourcePolicyConflictException",
  retryable: null,
  schema: Schemas.ResourcePolicyConflictException,
};

const ssmErrorResourcePolicyInvalidParameterException = {
  name: "ResourcePolicyInvalidParameterException",
  code: "ResourcePolicyInvalidParameterException",
  retryable: null,
  schema: Schemas.ResourcePolicyInvalidParameterException,
};

const ssmErrorResourcePolicyNotFoundException = {
  name: "ResourcePolicyNotFoundException",
  code: "ResourcePolicyNotFoundException",
  retryable: null,
  schema: Schemas.ResourcePolicyNotFoundException,
};

const ssmErrorTargetInUseException = {
  name: "TargetInUseException",
  code: "TargetInUseException",
  retryable: null,
  schema: Schemas.TargetInUseException,
};

const ssmErrorInvalidFilter = {
  name: "InvalidFilter",
  code: "InvalidFilter",
  retryable: null,
  schema: Schemas.InvalidFilter,
};

const ssmErrorInvalidNextToken = {
  name: "InvalidNextToken",
  code: "InvalidNextToken",
  retryable: null,
  schema: Schemas.InvalidNextToken,
};

const ssmErrorInvalidAssociationVersion = {
  name: "InvalidAssociationVersion",
  code: "InvalidAssociationVersion",
  retryable: null,
  schema: Schemas.InvalidAssociationVersion,
};

const ssmErrorAssociationExecutionDoesNotExist = {
  name: "AssociationExecutionDoesNotExist",
  code: "AssociationExecutionDoesNotExist",
  retryable: null,
  schema: Schemas.AssociationExecutionDoesNotExist,
};

const ssmErrorInvalidFilterKey = {
  name: "InvalidFilterKey",
  code: "InvalidFilterKey",
  retryable: null,
  schema: Schemas.InvalidFilterKey,
};

const ssmErrorInvalidFilterValue = {
  name: "InvalidFilterValue",
  code: "InvalidFilterValue",
  retryable: null,
  schema: Schemas.InvalidFilterValue,
};

const ssmErrorAutomationExecutionNotFoundException = {
  name: "AutomationExecutionNotFoundException",
  code: "AutomationExecutionNotFound",
  retryable: null,
  schema: Schemas.AutomationExecutionNotFoundException,
};

const ssmErrorInvalidPermissionType = {
  name: "InvalidPermissionType",
  code: "InvalidPermissionType",
  retryable: null,
  schema: Schemas.InvalidPermissionType,
};

const ssmErrorUnsupportedOperatingSystem = {
  name: "UnsupportedOperatingSystem",
  code: "UnsupportedOperatingSystem",
  retryable: null,
  schema: Schemas.UnsupportedOperatingSystem,
};

const ssmErrorInvalidInstanceInformationFilterValue = {
  name: "InvalidInstanceInformationFilterValue",
  code: "InvalidInstanceInformationFilterValue",
  retryable: null,
  schema: Schemas.InvalidInstanceInformationFilterValue,
};

const ssmErrorInvalidInstancePropertyFilterValue = {
  name: "InvalidInstancePropertyFilterValue",
  code: "InvalidInstancePropertyFilterValue",
  retryable: null,
  schema: Schemas.InvalidInstancePropertyFilterValue,
};

const ssmErrorInvalidDeletionIdException = {
  name: "InvalidDeletionIdException",
  code: "InvalidDeletionId",
  retryable: null,
  schema: Schemas.InvalidDeletionIdException,
};

const ssmErrorInvalidFilterOption = {
  name: "InvalidFilterOption",
  code: "InvalidFilterOption",
  retryable: null,
  schema: Schemas.InvalidFilterOption,
};

const ssmErrorOpsItemRelatedItemAssociationNotFoundException = {
  name: "OpsItemRelatedItemAssociationNotFoundException",
  code: "OpsItemRelatedItemAssociationNotFoundException",
  retryable: null,
  schema: Schemas.OpsItemRelatedItemAssociationNotFoundException,
};

const ssmErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas.AccessDeniedException,
};

const ssmErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas.ThrottlingException,
};

const ssmErrorValidationException = {
  name: "ValidationException",
  code: "ValidationException",
  retryable: null,
  schema: Schemas.ValidationException,
};

const ssmErrorInvalidDocumentType = {
  name: "InvalidDocumentType",
  code: "InvalidDocumentType",
  retryable: null,
  schema: Schemas.InvalidDocumentType,
};

const ssmErrorUnsupportedCalendarException = {
  name: "UnsupportedCalendarException",
  code: "UnsupportedCalendarException",
  retryable: null,
  schema: Schemas.UnsupportedCalendarException,
};

const ssmErrorInvalidPluginName = {
  name: "InvalidPluginName",
  code: "InvalidPluginName",
  retryable: null,
  schema: Schemas.InvalidPluginName,
};

const ssmErrorInvocationDoesNotExist = {
  name: "InvocationDoesNotExist",
  code: "InvocationDoesNotExist",
  retryable: null,
  schema: Schemas.InvocationDoesNotExist,
};

const ssmErrorUnsupportedFeatureRequiredException = {
  name: "UnsupportedFeatureRequiredException",
  code: "UnsupportedFeatureRequiredException",
  retryable: null,
  schema: Schemas.UnsupportedFeatureRequiredException,
};

const ssmErrorInvalidAggregatorException = {
  name: "InvalidAggregatorException",
  code: "InvalidAggregator",
  retryable: null,
  schema: Schemas.InvalidAggregatorException,
};

const ssmErrorInvalidInventoryGroupException = {
  name: "InvalidInventoryGroupException",
  code: "InvalidInventoryGroup",
  retryable: null,
  schema: Schemas.InvalidInventoryGroupException,
};

const ssmErrorInvalidResultAttributeException = {
  name: "InvalidResultAttributeException",
  code: "InvalidResultAttribute",
  retryable: null,
  schema: Schemas.InvalidResultAttributeException,
};

const ssmErrorInvalidKeyId = {
  name: "InvalidKeyId",
  code: "InvalidKeyId",
  retryable: null,
  schema: Schemas.InvalidKeyId,
};

const ssmErrorParameterVersionNotFound = {
  name: "ParameterVersionNotFound",
  code: "ParameterVersionNotFound",
  retryable: null,
  schema: Schemas.ParameterVersionNotFound,
};

const ssmErrorServiceSettingNotFound = {
  name: "ServiceSettingNotFound",
  code: "ServiceSettingNotFound",
  retryable: null,
  schema: Schemas.ServiceSettingNotFound,
};

const ssmErrorParameterVersionLabelLimitExceeded = {
  name: "ParameterVersionLabelLimitExceeded",
  code: "ParameterVersionLabelLimitExceeded",
  retryable: null,
  schema: Schemas.ParameterVersionLabelLimitExceeded,
};

const ssmErrorUnsupportedOperationException = {
  name: "UnsupportedOperationException",
  code: "UnsupportedOperation",
  retryable: null,
  schema: Schemas.UnsupportedOperationException,
};

const ssmErrorDocumentPermissionLimit = {
  name: "DocumentPermissionLimit",
  code: "DocumentPermissionLimit",
  retryable: null,
  schema: Schemas.DocumentPermissionLimit,
};

const ssmErrorComplianceTypeCountLimitExceededException = {
  name: "ComplianceTypeCountLimitExceededException",
  code: "ComplianceTypeCountLimitExceeded",
  retryable: null,
  schema: Schemas.ComplianceTypeCountLimitExceededException,
};

const ssmErrorInvalidItemContentException = {
  name: "InvalidItemContentException",
  code: "InvalidItemContent",
  retryable: null,
  schema: Schemas.InvalidItemContentException,
};

const ssmErrorItemSizeLimitExceededException = {
  name: "ItemSizeLimitExceededException",
  code: "ItemSizeLimitExceeded",
  retryable: null,
  schema: Schemas.ItemSizeLimitExceededException,
};

const ssmErrorTotalSizeLimitExceededException = {
  name: "TotalSizeLimitExceededException",
  code: "TotalSizeLimitExceeded",
  retryable: null,
  schema: Schemas.TotalSizeLimitExceededException,
};

const ssmErrorCustomSchemaCountLimitExceededException = {
  name: "CustomSchemaCountLimitExceededException",
  code: "CustomSchemaCountLimitExceeded",
  retryable: null,
  schema: Schemas.CustomSchemaCountLimitExceededException,
};

const ssmErrorInvalidInventoryItemContextException = {
  name: "InvalidInventoryItemContextException",
  code: "InvalidInventoryItemContext",
  retryable: null,
  schema: Schemas.InvalidInventoryItemContextException,
};

const ssmErrorItemContentMismatchException = {
  name: "ItemContentMismatchException",
  code: "ItemContentMismatch",
  retryable: null,
  schema: Schemas.ItemContentMismatchException,
};

const ssmErrorSubTypeCountLimitExceededException = {
  name: "SubTypeCountLimitExceededException",
  code: "SubTypeCountLimitExceeded",
  retryable: null,
  schema: Schemas.SubTypeCountLimitExceededException,
};

const ssmErrorUnsupportedInventoryItemContextException = {
  name: "UnsupportedInventoryItemContextException",
  code: "UnsupportedInventoryItemContext",
  retryable: null,
  schema: Schemas.UnsupportedInventoryItemContextException,
};

const ssmErrorUnsupportedInventorySchemaVersionException = {
  name: "UnsupportedInventorySchemaVersionException",
  code: "UnsupportedInventorySchemaVersion",
  retryable: null,
  schema: Schemas.UnsupportedInventorySchemaVersionException,
};

const ssmErrorHierarchyLevelLimitExceededException = {
  name: "HierarchyLevelLimitExceededException",
  code: "HierarchyLevelLimitExceededException",
  retryable: null,
  schema: Schemas.HierarchyLevelLimitExceededException,
};

const ssmErrorHierarchyTypeMismatchException = {
  name: "HierarchyTypeMismatchException",
  code: "HierarchyTypeMismatchException",
  retryable: null,
  schema: Schemas.HierarchyTypeMismatchException,
};

const ssmErrorIncompatiblePolicyException = {
  name: "IncompatiblePolicyException",
  code: "IncompatiblePolicyException",
  retryable: null,
  schema: Schemas.IncompatiblePolicyException,
};

const ssmErrorInvalidAllowedPatternException = {
  name: "InvalidAllowedPatternException",
  code: "InvalidAllowedPatternException",
  retryable: null,
  schema: Schemas.InvalidAllowedPatternException,
};

const ssmErrorInvalidPolicyAttributeException = {
  name: "InvalidPolicyAttributeException",
  code: "InvalidPolicyAttributeException",
  retryable: null,
  schema: Schemas.InvalidPolicyAttributeException,
};

const ssmErrorInvalidPolicyTypeException = {
  name: "InvalidPolicyTypeException",
  code: "InvalidPolicyTypeException",
  retryable: null,
  schema: Schemas.InvalidPolicyTypeException,
};

const ssmErrorParameterAlreadyExists = {
  name: "ParameterAlreadyExists",
  code: "ParameterAlreadyExists",
  retryable: null,
  schema: Schemas.ParameterAlreadyExists,
};

const ssmErrorParameterLimitExceeded = {
  name: "ParameterLimitExceeded",
  code: "ParameterLimitExceeded",
  retryable: null,
  schema: Schemas.ParameterLimitExceeded,
};

const ssmErrorParameterMaxVersionLimitExceeded = {
  name: "ParameterMaxVersionLimitExceeded",
  code: "ParameterMaxVersionLimitExceeded",
  retryable: null,
  schema: Schemas.ParameterMaxVersionLimitExceeded,
};

const ssmErrorParameterPatternMismatchException = {
  name: "ParameterPatternMismatchException",
  code: "ParameterPatternMismatchException",
  retryable: null,
  schema: Schemas.ParameterPatternMismatchException,
};

const ssmErrorPoliciesLimitExceededException = {
  name: "PoliciesLimitExceededException",
  code: "PoliciesLimitExceededException",
  retryable: null,
  schema: Schemas.PoliciesLimitExceededException,
};

const ssmErrorUnsupportedParameterType = {
  name: "UnsupportedParameterType",
  code: "UnsupportedParameterType",
  retryable: null,
  schema: Schemas.UnsupportedParameterType,
};

const ssmErrorResourcePolicyLimitExceededException = {
  name: "ResourcePolicyLimitExceededException",
  code: "ResourcePolicyLimitExceededException",
  retryable: null,
  schema: Schemas.ResourcePolicyLimitExceededException,
};

const ssmErrorAlreadyExistsException = {
  name: "AlreadyExistsException",
  code: "AlreadyExistsException",
  retryable: null,
  schema: Schemas.AlreadyExistsException,
};

const ssmErrorFeatureNotAvailableException = {
  name: "FeatureNotAvailableException",
  code: "FeatureNotAvailableException",
  retryable: null,
  schema: Schemas.FeatureNotAvailableException,
};

const ssmErrorAutomationStepNotFoundException = {
  name: "AutomationStepNotFoundException",
  code: "AutomationStepNotFoundException",
  retryable: null,
  schema: Schemas.AutomationStepNotFoundException,
};

const ssmErrorInvalidAutomationSignalException = {
  name: "InvalidAutomationSignalException",
  code: "InvalidAutomationSignalException",
  retryable: null,
  schema: Schemas.InvalidAutomationSignalException,
};

const ssmErrorInvalidNotificationConfig = {
  name: "InvalidNotificationConfig",
  code: "InvalidNotificationConfig",
  retryable: null,
  schema: Schemas.InvalidNotificationConfig,
};

const ssmErrorInvalidOutputFolder = {
  name: "InvalidOutputFolder",
  code: "InvalidOutputFolder",
  retryable: null,
  schema: Schemas.InvalidOutputFolder,
};

const ssmErrorInvalidRole = {
  name: "InvalidRole",
  code: "InvalidRole",
  retryable: null,
  schema: Schemas.InvalidRole,
};

const ssmErrorInvalidAssociation = {
  name: "InvalidAssociation",
  code: "InvalidAssociation",
  retryable: null,
  schema: Schemas.InvalidAssociation,
};

const ssmErrorAutomationDefinitionNotFoundException = {
  name: "AutomationDefinitionNotFoundException",
  code: "AutomationDefinitionNotFound",
  retryable: null,
  schema: Schemas.AutomationDefinitionNotFoundException,
};

const ssmErrorAutomationDefinitionVersionNotFoundException = {
  name: "AutomationDefinitionVersionNotFoundException",
  code: "AutomationDefinitionVersionNotFound",
  retryable: null,
  schema: Schemas.AutomationDefinitionVersionNotFoundException,
};

const ssmErrorAutomationExecutionLimitExceededException = {
  name: "AutomationExecutionLimitExceededException",
  code: "AutomationExecutionLimitExceeded",
  retryable: null,
  schema: Schemas.AutomationExecutionLimitExceededException,
};

const ssmErrorInvalidAutomationExecutionParametersException = {
  name: "InvalidAutomationExecutionParametersException",
  code: "InvalidAutomationExecutionParameters",
  retryable: null,
  schema: Schemas.InvalidAutomationExecutionParametersException,
};

const ssmErrorAutomationDefinitionNotApprovedException = {
  name: "AutomationDefinitionNotApprovedException",
  code: "AutomationDefinitionNotApproved",
  retryable: null,
  schema: Schemas.AutomationDefinitionNotApprovedException,
};

const ssmErrorTargetNotConnected = {
  name: "TargetNotConnected",
  code: "TargetNotConnected",
  retryable: null,
  schema: Schemas.TargetNotConnected,
};

const ssmErrorInvalidAutomationStatusUpdateException = {
  name: "InvalidAutomationStatusUpdateException",
  code: "InvalidAutomationStatusUpdateException",
  retryable: null,
  schema: Schemas.InvalidAutomationStatusUpdateException,
};

const ssmErrorAssociationVersionLimitExceeded = {
  name: "AssociationVersionLimitExceeded",
  code: "AssociationVersionLimitExceeded",
  retryable: null,
  schema: Schemas.AssociationVersionLimitExceeded,
};

const ssmErrorInvalidUpdate = {
  name: "InvalidUpdate",
  code: "InvalidUpdate",
  retryable: null,
  schema: Schemas.InvalidUpdate,
};

const ssmErrorStatusUnchanged = {
  name: "StatusUnchanged",
  code: "StatusUnchanged",
  retryable: null,
  schema: Schemas.StatusUnchanged,
};

const ssmErrorDocumentVersionLimitExceeded = {
  name: "DocumentVersionLimitExceeded",
  code: "DocumentVersionLimitExceeded",
  retryable: null,
  schema: Schemas.DocumentVersionLimitExceeded,
};

const ssmErrorDuplicateDocumentContent = {
  name: "DuplicateDocumentContent",
  code: "DuplicateDocumentContent",
  retryable: null,
  schema: Schemas.DuplicateDocumentContent,
};

const ssmErrorDuplicateDocumentVersionName = {
  name: "DuplicateDocumentVersionName",
  code: "DuplicateDocumentVersionName",
  retryable: null,
  schema: Schemas.DuplicateDocumentVersionName,
};

const ssmErrorOpsMetadataKeyLimitExceededException = {
  name: "OpsMetadataKeyLimitExceededException",
  code: "OpsMetadataKeyLimitExceededException",
  retryable: null,
  schema: Schemas.OpsMetadataKeyLimitExceededException,
};

const ssmErrorResourceDataSyncConflictException = {
  name: "ResourceDataSyncConflictException",
  code: "ResourceDataSyncConflictException",
  retryable: null,
  schema: Schemas.ResourceDataSyncConflictException,
};

const addTagsToResourceOperation = () =>
  ({
    name: "AddTagsToResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.AddTagsToResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AddTagsToResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AddTagsToResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorInvalidResourceId,
      ssmErrorInvalidResourceType,
      ssmErrorTooManyTagsError,
      ssmErrorTooManyUpdates,
      ssmErrorInternalServerError,
    ],
  }) as const;

const associateOpsItemRelatedItemOperation = () =>
  ({
    name: "AssociateOpsItemRelatedItem",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.AssociateOpsItemRelatedItem",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AssociateOpsItemRelatedItemRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AssociateOpsItemRelatedItemRequest,
    output: Schemas.AssociateOpsItemRelatedItemResponse,
    errors: [
      ssmErrorOpsItemConflictException,
      ssmErrorOpsItemInvalidParameterException,
      ssmErrorOpsItemLimitExceededException,
      ssmErrorOpsItemNotFoundException,
      ssmErrorOpsItemRelatedItemAlreadyExistsException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const cancelCommandOperation = () =>
  ({
    name: "CancelCommand",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.CancelCommand",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CancelCommandRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CancelCommandRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorDuplicateInstanceId,
      ssmErrorInvalidCommandId,
      ssmErrorInvalidInstanceId,
      ssmErrorInternalServerError,
    ],
  }) as const;

const cancelMaintenanceWindowExecutionOperation = () =>
  ({
    name: "CancelMaintenanceWindowExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.CancelMaintenanceWindowExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CancelMaintenanceWindowExecutionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CancelMaintenanceWindowExecutionRequest,
    output: Schemas.CancelMaintenanceWindowExecutionResult,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const createActivationOperation = () =>
  ({
    name: "CreateActivation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.CreateActivation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateActivationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateActivationRequest,
    output: Schemas.CreateActivationResult,
    errors: [ssmErrorInvalidParameters, ssmErrorInternalServerError],
  }) as const;

const createAssociationOperation = () =>
  ({
    name: "CreateAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.CreateAssociation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateAssociationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateAssociationRequest,
    output: Schemas.CreateAssociationResult,
    errors: [
      ssmErrorAssociationAlreadyExists,
      ssmErrorAssociationLimitExceeded,
      ssmErrorInvalidDocument,
      ssmErrorInvalidDocumentVersion,
      ssmErrorInvalidInstanceId,
      ssmErrorInvalidOutputLocation,
      ssmErrorInvalidParameters,
      ssmErrorInvalidSchedule,
      ssmErrorInvalidTag,
      ssmErrorInvalidTarget,
      ssmErrorInvalidTargetMaps,
      ssmErrorUnsupportedPlatformType,
      ssmErrorInternalServerError,
    ],
  }) as const;

const createAssociationBatchOperation = () =>
  ({
    name: "CreateAssociationBatch",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.CreateAssociationBatch",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateAssociationBatchRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateAssociationBatchRequest,
    output: Schemas.CreateAssociationBatchResult,
    errors: [
      ssmErrorAssociationLimitExceeded,
      ssmErrorDuplicateInstanceId,
      ssmErrorInvalidDocument,
      ssmErrorInvalidDocumentVersion,
      ssmErrorInvalidInstanceId,
      ssmErrorInvalidOutputLocation,
      ssmErrorInvalidParameters,
      ssmErrorInvalidSchedule,
      ssmErrorInvalidTarget,
      ssmErrorInvalidTargetMaps,
      ssmErrorUnsupportedPlatformType,
      ssmErrorInternalServerError,
    ],
  }) as const;

const createCloudConnectorOperation = () =>
  ({
    name: "CreateCloudConnector",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.CreateCloudConnector",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateCloudConnectorRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateCloudConnectorRequest,
    output: Schemas.CreateCloudConnectorResult,
    errors: [
      ssmErrorConflictException,
      ssmErrorServiceQuotaExceededException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const createDocumentOperation = () =>
  ({
    name: "CreateDocument",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.CreateDocument",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateDocumentRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateDocumentRequest,
    output: Schemas.CreateDocumentResult,
    errors: [
      ssmErrorDocumentAlreadyExists,
      ssmErrorDocumentLimitExceeded,
      ssmErrorInvalidDocumentContent,
      ssmErrorInvalidDocumentSchemaVersion,
      ssmErrorMaxDocumentSizeExceeded,
      ssmErrorNoLongerSupportedException,
      ssmErrorTooManyUpdates,
      ssmErrorInternalServerError,
    ],
  }) as const;

const createMaintenanceWindowOperation = () =>
  ({
    name: "CreateMaintenanceWindow",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.CreateMaintenanceWindow",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas.CreateMaintenanceWindowRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateMaintenanceWindowRequest,
    output: Schemas.CreateMaintenanceWindowResult,
    errors: [
      ssmErrorIdempotentParameterMismatch,
      ssmErrorResourceLimitExceededException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const createOpsItemOperation = () =>
  ({
    name: "CreateOpsItem",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.CreateOpsItem",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateOpsItemRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateOpsItemRequest,
    output: Schemas.CreateOpsItemResponse,
    errors: [
      ssmErrorOpsItemAccessDeniedException,
      ssmErrorOpsItemAlreadyExistsException,
      ssmErrorOpsItemInvalidParameterException,
      ssmErrorOpsItemLimitExceededException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const createOpsMetadataOperation = () =>
  ({
    name: "CreateOpsMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.CreateOpsMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateOpsMetadataRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateOpsMetadataRequest,
    output: Schemas.CreateOpsMetadataResult,
    errors: [
      ssmErrorOpsMetadataAlreadyExistsException,
      ssmErrorOpsMetadataInvalidArgumentException,
      ssmErrorOpsMetadataLimitExceededException,
      ssmErrorOpsMetadataTooManyUpdatesException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const createPatchBaselineOperation = () =>
  ({
    name: "CreatePatchBaseline",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.CreatePatchBaseline",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas.CreatePatchBaselineRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreatePatchBaselineRequest,
    output: Schemas.CreatePatchBaselineResult,
    errors: [
      ssmErrorIdempotentParameterMismatch,
      ssmErrorResourceLimitExceededException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const createResourceDataSyncOperation = () =>
  ({
    name: "CreateResourceDataSync",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.CreateResourceDataSync",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateResourceDataSyncRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateResourceDataSyncRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorResourceDataSyncAlreadyExistsException,
      ssmErrorResourceDataSyncCountExceededException,
      ssmErrorResourceDataSyncInvalidConfigurationException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const deleteActivationOperation = () =>
  ({
    name: "DeleteActivation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeleteActivation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteActivationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteActivationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorInvalidActivation,
      ssmErrorInvalidActivationId,
      ssmErrorTooManyUpdates,
      ssmErrorInternalServerError,
    ],
  }) as const;

const deleteAssociationOperation = () =>
  ({
    name: "DeleteAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeleteAssociation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteAssociationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteAssociationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorAssociationDoesNotExist,
      ssmErrorInvalidDocument,
      ssmErrorInvalidInstanceId,
      ssmErrorTooManyUpdates,
      ssmErrorInternalServerError,
    ],
  }) as const;

const deleteCloudConnectorOperation = () =>
  ({
    name: "DeleteCloudConnector",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeleteCloudConnector",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteCloudConnectorRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteCloudConnectorRequest,
    output: Schemas.DeleteCloudConnectorResult,
    errors: [
      ssmErrorConflictException,
      ssmErrorResourceNotFoundException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const deleteDocumentOperation = () =>
  ({
    name: "DeleteDocument",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeleteDocument",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteDocumentRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteDocumentRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorAssociatedInstances,
      ssmErrorInvalidDocument,
      ssmErrorInvalidDocumentOperation,
      ssmErrorTooManyUpdates,
      ssmErrorInternalServerError,
    ],
  }) as const;

const deleteInventoryOperation = () =>
  ({
    name: "DeleteInventory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeleteInventory",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas.DeleteInventoryRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteInventoryRequest,
    output: Schemas.DeleteInventoryResult,
    errors: [
      ssmErrorInvalidDeleteInventoryParametersException,
      ssmErrorInvalidInventoryRequestException,
      ssmErrorInvalidOptionException,
      ssmErrorInvalidTypeNameException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const deleteMaintenanceWindowOperation = () =>
  ({
    name: "DeleteMaintenanceWindow",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeleteMaintenanceWindow",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteMaintenanceWindowRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteMaintenanceWindowRequest,
    output: Schemas.DeleteMaintenanceWindowResult,
    errors: [ssmErrorInternalServerError],
  }) as const;

const deleteOpsItemOperation = () =>
  ({
    name: "DeleteOpsItem",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeleteOpsItem",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteOpsItemRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteOpsItemRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorOpsItemInvalidParameterException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const deleteOpsMetadataOperation = () =>
  ({
    name: "DeleteOpsMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeleteOpsMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteOpsMetadataRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteOpsMetadataRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorOpsMetadataInvalidArgumentException,
      ssmErrorOpsMetadataNotFoundException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const deleteParameterOperation = () =>
  ({
    name: "DeleteParameter",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeleteParameter",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteParameterRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteParameterRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [ssmErrorParameterNotFound, ssmErrorInternalServerError],
  }) as const;

const deleteParametersOperation = () =>
  ({
    name: "DeleteParameters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeleteParameters",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteParametersRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteParametersRequest,
    output: Schemas.DeleteParametersResult,
    errors: [ssmErrorInternalServerError],
  }) as const;

const deletePatchBaselineOperation = () =>
  ({
    name: "DeletePatchBaseline",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeletePatchBaseline",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeletePatchBaselineRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeletePatchBaselineRequest,
    output: Schemas.DeletePatchBaselineResult,
    errors: [ssmErrorResourceInUseException, ssmErrorInternalServerError],
  }) as const;

const deleteResourceDataSyncOperation = () =>
  ({
    name: "DeleteResourceDataSync",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeleteResourceDataSync",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteResourceDataSyncRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteResourceDataSyncRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorResourceDataSyncInvalidConfigurationException,
      ssmErrorResourceDataSyncNotFoundException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeleteResourcePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteResourcePolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteResourcePolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorMalformedResourcePolicyDocumentException,
      ssmErrorResourceNotFoundException,
      ssmErrorResourcePolicyConflictException,
      ssmErrorResourcePolicyInvalidParameterException,
      ssmErrorResourcePolicyNotFoundException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const deregisterManagedInstanceOperation = () =>
  ({
    name: "DeregisterManagedInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeregisterManagedInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeregisterManagedInstanceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeregisterManagedInstanceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [ssmErrorInvalidInstanceId, ssmErrorInternalServerError],
  }) as const;

const deregisterPatchBaselineForPatchGroupOperation = () =>
  ({
    name: "DeregisterPatchBaselineForPatchGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeregisterPatchBaselineForPatchGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeregisterPatchBaselineForPatchGroupRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeregisterPatchBaselineForPatchGroupRequest,
    output: Schemas.DeregisterPatchBaselineForPatchGroupResult,
    errors: [ssmErrorInvalidResourceId, ssmErrorInternalServerError],
  }) as const;

const deregisterTargetFromMaintenanceWindowOperation = () =>
  ({
    name: "DeregisterTargetFromMaintenanceWindow",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeregisterTargetFromMaintenanceWindow",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeregisterTargetFromMaintenanceWindowRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeregisterTargetFromMaintenanceWindowRequest,
    output: Schemas.DeregisterTargetFromMaintenanceWindowResult,
    errors: [
      ssmErrorDoesNotExistException,
      ssmErrorTargetInUseException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const deregisterTaskFromMaintenanceWindowOperation = () =>
  ({
    name: "DeregisterTaskFromMaintenanceWindow",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DeregisterTaskFromMaintenanceWindow",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeregisterTaskFromMaintenanceWindowRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeregisterTaskFromMaintenanceWindowRequest,
    output: Schemas.DeregisterTaskFromMaintenanceWindowResult,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const describeActivationsOperation = () =>
  ({
    name: "DescribeActivations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeActivations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeActivationsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeActivationsRequest,
    output: Schemas.DescribeActivationsResult,
    errors: [
      ssmErrorInvalidFilter,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describeAssociationOperation = () =>
  ({
    name: "DescribeAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeAssociation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeAssociationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeAssociationRequest,
    output: Schemas.DescribeAssociationResult,
    errors: [
      ssmErrorAssociationDoesNotExist,
      ssmErrorInvalidAssociationVersion,
      ssmErrorInvalidDocument,
      ssmErrorInvalidInstanceId,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describeAssociationExecutionTargetsOperation = () =>
  ({
    name: "DescribeAssociationExecutionTargets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeAssociationExecutionTargets",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeAssociationExecutionTargetsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeAssociationExecutionTargetsRequest,
    output: Schemas.DescribeAssociationExecutionTargetsResult,
    errors: [
      ssmErrorAssociationDoesNotExist,
      ssmErrorAssociationExecutionDoesNotExist,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describeAssociationExecutionsOperation = () =>
  ({
    name: "DescribeAssociationExecutions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeAssociationExecutions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeAssociationExecutionsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeAssociationExecutionsRequest,
    output: Schemas.DescribeAssociationExecutionsResult,
    errors: [
      ssmErrorAssociationDoesNotExist,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describeAutomationExecutionsOperation = () =>
  ({
    name: "DescribeAutomationExecutions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeAutomationExecutions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeAutomationExecutionsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeAutomationExecutionsRequest,
    output: Schemas.DescribeAutomationExecutionsResult,
    errors: [
      ssmErrorInvalidFilterKey,
      ssmErrorInvalidFilterValue,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describeAutomationStepExecutionsOperation = () =>
  ({
    name: "DescribeAutomationStepExecutions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeAutomationStepExecutions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeAutomationStepExecutionsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeAutomationStepExecutionsRequest,
    output: Schemas.DescribeAutomationStepExecutionsResult,
    errors: [
      ssmErrorAutomationExecutionNotFoundException,
      ssmErrorInvalidFilterKey,
      ssmErrorInvalidFilterValue,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describeAvailablePatchesOperation = () =>
  ({
    name: "DescribeAvailablePatches",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeAvailablePatches",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeAvailablePatchesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeAvailablePatchesRequest,
    output: Schemas.DescribeAvailablePatchesResult,
    errors: [ssmErrorInternalServerError],
  }) as const;

const describeDocumentOperation = () =>
  ({
    name: "DescribeDocument",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeDocument",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeDocumentRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeDocumentRequest,
    output: Schemas.DescribeDocumentResult,
    errors: [
      ssmErrorInvalidDocument,
      ssmErrorInvalidDocumentVersion,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describeDocumentPermissionOperation = () =>
  ({
    name: "DescribeDocumentPermission",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeDocumentPermission",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeDocumentPermissionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeDocumentPermissionRequest,
    output: Schemas.DescribeDocumentPermissionResponse,
    errors: [
      ssmErrorInvalidDocument,
      ssmErrorInvalidDocumentOperation,
      ssmErrorInvalidNextToken,
      ssmErrorInvalidPermissionType,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describeEffectiveInstanceAssociationsOperation = () =>
  ({
    name: "DescribeEffectiveInstanceAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeEffectiveInstanceAssociations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeEffectiveInstanceAssociationsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeEffectiveInstanceAssociationsRequest,
    output: Schemas.DescribeEffectiveInstanceAssociationsResult,
    errors: [
      ssmErrorInvalidInstanceId,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describeEffectivePatchesForPatchBaselineOperation = () =>
  ({
    name: "DescribeEffectivePatchesForPatchBaseline",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeEffectivePatchesForPatchBaseline",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeEffectivePatchesForPatchBaselineRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeEffectivePatchesForPatchBaselineRequest,
    output: Schemas.DescribeEffectivePatchesForPatchBaselineResult,
    errors: [
      ssmErrorDoesNotExistException,
      ssmErrorInvalidResourceId,
      ssmErrorUnsupportedOperatingSystem,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describeInstanceAssociationsStatusOperation = () =>
  ({
    name: "DescribeInstanceAssociationsStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeInstanceAssociationsStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeInstanceAssociationsStatusRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeInstanceAssociationsStatusRequest,
    output: Schemas.DescribeInstanceAssociationsStatusResult,
    errors: [
      ssmErrorInvalidInstanceId,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describeInstanceInformationOperation = () =>
  ({
    name: "DescribeInstanceInformation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeInstanceInformation",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeInstanceInformationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeInstanceInformationRequest,
    output: Schemas.DescribeInstanceInformationResult,
    errors: [
      ssmErrorInvalidFilterKey,
      ssmErrorInvalidInstanceId,
      ssmErrorInvalidInstanceInformationFilterValue,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describeInstancePatchStatesOperation = () =>
  ({
    name: "DescribeInstancePatchStates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeInstancePatchStates",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeInstancePatchStatesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeInstancePatchStatesRequest,
    output: Schemas.DescribeInstancePatchStatesResult,
    errors: [ssmErrorInvalidNextToken, ssmErrorInternalServerError],
  }) as const;

const describeInstancePatchStatesForPatchGroupOperation = () =>
  ({
    name: "DescribeInstancePatchStatesForPatchGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeInstancePatchStatesForPatchGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeInstancePatchStatesForPatchGroupRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeInstancePatchStatesForPatchGroupRequest,
    output: Schemas.DescribeInstancePatchStatesForPatchGroupResult,
    errors: [
      ssmErrorInvalidFilter,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describeInstancePatchesOperation = () =>
  ({
    name: "DescribeInstancePatches",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeInstancePatches",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeInstancePatchesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeInstancePatchesRequest,
    output: Schemas.DescribeInstancePatchesResult,
    errors: [
      ssmErrorInvalidFilter,
      ssmErrorInvalidInstanceId,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describeInstancePropertiesOperation = () =>
  ({
    name: "DescribeInstanceProperties",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeInstanceProperties",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeInstancePropertiesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeInstancePropertiesRequest,
    output: Schemas.DescribeInstancePropertiesResult,
    errors: [
      ssmErrorInvalidActivationId,
      ssmErrorInvalidDocument,
      ssmErrorInvalidFilterKey,
      ssmErrorInvalidInstanceId,
      ssmErrorInvalidInstancePropertyFilterValue,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describeInventoryDeletionsOperation = () =>
  ({
    name: "DescribeInventoryDeletions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeInventoryDeletions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeInventoryDeletionsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeInventoryDeletionsRequest,
    output: Schemas.DescribeInventoryDeletionsResult,
    errors: [
      ssmErrorInvalidDeletionIdException,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describeMaintenanceWindowExecutionTaskInvocationsOperation = () =>
  ({
    name: "DescribeMaintenanceWindowExecutionTaskInvocations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload:
        Schemas.DescribeMaintenanceWindowExecutionTaskInvocationsRequest.pipe(
          HttpApiSchema.asJson({
            contentType: "application/x-amz-json-1.1",
          }),
        ),
    },
    input: Schemas.DescribeMaintenanceWindowExecutionTaskInvocationsRequest,
    output: Schemas.DescribeMaintenanceWindowExecutionTaskInvocationsResult,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const describeMaintenanceWindowExecutionTasksOperation = () =>
  ({
    name: "DescribeMaintenanceWindowExecutionTasks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeMaintenanceWindowExecutionTasks",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeMaintenanceWindowExecutionTasksRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeMaintenanceWindowExecutionTasksRequest,
    output: Schemas.DescribeMaintenanceWindowExecutionTasksResult,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const describeMaintenanceWindowExecutionsOperation = () =>
  ({
    name: "DescribeMaintenanceWindowExecutions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeMaintenanceWindowExecutions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeMaintenanceWindowExecutionsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeMaintenanceWindowExecutionsRequest,
    output: Schemas.DescribeMaintenanceWindowExecutionsResult,
    errors: [ssmErrorInternalServerError],
  }) as const;

const describeMaintenanceWindowScheduleOperation = () =>
  ({
    name: "DescribeMaintenanceWindowSchedule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeMaintenanceWindowSchedule",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeMaintenanceWindowScheduleRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeMaintenanceWindowScheduleRequest,
    output: Schemas.DescribeMaintenanceWindowScheduleResult,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const describeMaintenanceWindowTargetsOperation = () =>
  ({
    name: "DescribeMaintenanceWindowTargets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeMaintenanceWindowTargets",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeMaintenanceWindowTargetsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeMaintenanceWindowTargetsRequest,
    output: Schemas.DescribeMaintenanceWindowTargetsResult,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const describeMaintenanceWindowTasksOperation = () =>
  ({
    name: "DescribeMaintenanceWindowTasks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeMaintenanceWindowTasks",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeMaintenanceWindowTasksRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeMaintenanceWindowTasksRequest,
    output: Schemas.DescribeMaintenanceWindowTasksResult,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const describeMaintenanceWindowsOperation = () =>
  ({
    name: "DescribeMaintenanceWindows",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeMaintenanceWindows",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeMaintenanceWindowsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeMaintenanceWindowsRequest,
    output: Schemas.DescribeMaintenanceWindowsResult,
    errors: [ssmErrorInternalServerError],
  }) as const;

const describeMaintenanceWindowsForTargetOperation = () =>
  ({
    name: "DescribeMaintenanceWindowsForTarget",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeMaintenanceWindowsForTarget",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeMaintenanceWindowsForTargetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeMaintenanceWindowsForTargetRequest,
    output: Schemas.DescribeMaintenanceWindowsForTargetResult,
    errors: [ssmErrorInternalServerError],
  }) as const;

const describeOpsItemsOperation = () =>
  ({
    name: "DescribeOpsItems",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeOpsItems",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeOpsItemsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeOpsItemsRequest,
    output: Schemas.DescribeOpsItemsResponse,
    errors: [ssmErrorInternalServerError],
  }) as const;

const describeParametersOperation = () =>
  ({
    name: "DescribeParameters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeParameters",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeParametersRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeParametersRequest,
    output: Schemas.DescribeParametersResult,
    errors: [
      ssmErrorInvalidFilterKey,
      ssmErrorInvalidFilterOption,
      ssmErrorInvalidFilterValue,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const describePatchBaselinesOperation = () =>
  ({
    name: "DescribePatchBaselines",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribePatchBaselines",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribePatchBaselinesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribePatchBaselinesRequest,
    output: Schemas.DescribePatchBaselinesResult,
    errors: [ssmErrorInternalServerError],
  }) as const;

const describePatchGroupStateOperation = () =>
  ({
    name: "DescribePatchGroupState",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribePatchGroupState",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribePatchGroupStateRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribePatchGroupStateRequest,
    output: Schemas.DescribePatchGroupStateResult,
    errors: [ssmErrorInvalidNextToken, ssmErrorInternalServerError],
  }) as const;

const describePatchGroupsOperation = () =>
  ({
    name: "DescribePatchGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribePatchGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribePatchGroupsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribePatchGroupsRequest,
    output: Schemas.DescribePatchGroupsResult,
    errors: [ssmErrorInternalServerError],
  }) as const;

const describePatchPropertiesOperation = () =>
  ({
    name: "DescribePatchProperties",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribePatchProperties",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribePatchPropertiesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribePatchPropertiesRequest,
    output: Schemas.DescribePatchPropertiesResult,
    errors: [ssmErrorInternalServerError],
  }) as const;

const describeSessionsOperation = () =>
  ({
    name: "DescribeSessions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DescribeSessions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.DescribeSessionsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeSessionsRequest,
    output: Schemas.DescribeSessionsResponse,
    errors: [
      ssmErrorInvalidFilterKey,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const disassociateOpsItemRelatedItemOperation = () =>
  ({
    name: "DisassociateOpsItemRelatedItem",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.DisassociateOpsItemRelatedItem",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DisassociateOpsItemRelatedItemRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DisassociateOpsItemRelatedItemRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorOpsItemConflictException,
      ssmErrorOpsItemInvalidParameterException,
      ssmErrorOpsItemNotFoundException,
      ssmErrorOpsItemRelatedItemAssociationNotFoundException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getAccessTokenOperation = () =>
  ({
    name: "GetAccessToken",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetAccessToken",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetAccessTokenRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetAccessTokenRequest,
    output: Schemas.GetAccessTokenResponse,
    errors: [
      ssmErrorAccessDeniedException,
      ssmErrorResourceNotFoundException,
      ssmErrorThrottlingException,
      ssmErrorValidationException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getAutomationExecutionOperation = () =>
  ({
    name: "GetAutomationExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetAutomationExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetAutomationExecutionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetAutomationExecutionRequest,
    output: Schemas.GetAutomationExecutionResult,
    errors: [
      ssmErrorAutomationExecutionNotFoundException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getCalendarStateOperation = () =>
  ({
    name: "GetCalendarState",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetCalendarState",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetCalendarStateRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetCalendarStateRequest,
    output: Schemas.GetCalendarStateResponse,
    errors: [
      ssmErrorInvalidDocument,
      ssmErrorInvalidDocumentType,
      ssmErrorUnsupportedCalendarException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getCloudConnectorOperation = () =>
  ({
    name: "GetCloudConnector",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetCloudConnector",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetCloudConnectorRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetCloudConnectorRequest,
    output: Schemas.GetCloudConnectorResult,
    errors: [ssmErrorResourceNotFoundException, ssmErrorInternalServerError],
  }) as const;

const getCommandInvocationOperation = () =>
  ({
    name: "GetCommandInvocation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetCommandInvocation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetCommandInvocationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetCommandInvocationRequest,
    output: Schemas.GetCommandInvocationResult,
    errors: [
      ssmErrorInvalidCommandId,
      ssmErrorInvalidInstanceId,
      ssmErrorInvalidPluginName,
      ssmErrorInvocationDoesNotExist,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getConnectionStatusOperation = () =>
  ({
    name: "GetConnectionStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetConnectionStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetConnectionStatusRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetConnectionStatusRequest,
    output: Schemas.GetConnectionStatusResponse,
    errors: [ssmErrorInternalServerError],
  }) as const;

const getDefaultPatchBaselineOperation = () =>
  ({
    name: "GetDefaultPatchBaseline",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetDefaultPatchBaseline",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetDefaultPatchBaselineRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetDefaultPatchBaselineRequest,
    output: Schemas.GetDefaultPatchBaselineResult,
    errors: [ssmErrorInternalServerError],
  }) as const;

const getDeployablePatchSnapshotForInstanceOperation = () =>
  ({
    name: "GetDeployablePatchSnapshotForInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetDeployablePatchSnapshotForInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetDeployablePatchSnapshotForInstanceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetDeployablePatchSnapshotForInstanceRequest,
    output: Schemas.GetDeployablePatchSnapshotForInstanceResult,
    errors: [
      ssmErrorUnsupportedFeatureRequiredException,
      ssmErrorUnsupportedOperatingSystem,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getDocumentOperation = () =>
  ({
    name: "GetDocument",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetDocument",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetDocumentRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetDocumentRequest,
    output: Schemas.GetDocumentResult,
    errors: [
      ssmErrorInvalidDocument,
      ssmErrorInvalidDocumentVersion,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getExecutionPreviewOperation = () =>
  ({
    name: "GetExecutionPreview",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetExecutionPreview",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetExecutionPreviewRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetExecutionPreviewRequest,
    output: Schemas.GetExecutionPreviewResponse,
    errors: [ssmErrorResourceNotFoundException, ssmErrorInternalServerError],
  }) as const;

const getInventoryOperation = () =>
  ({
    name: "GetInventory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetInventory",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.GetInventoryRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetInventoryRequest,
    output: Schemas.GetInventoryResult,
    errors: [
      ssmErrorInvalidAggregatorException,
      ssmErrorInvalidFilter,
      ssmErrorInvalidInventoryGroupException,
      ssmErrorInvalidNextToken,
      ssmErrorInvalidResultAttributeException,
      ssmErrorInvalidTypeNameException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getInventorySchemaOperation = () =>
  ({
    name: "GetInventorySchema",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetInventorySchema",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.GetInventorySchemaRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetInventorySchemaRequest,
    output: Schemas.GetInventorySchemaResult,
    errors: [
      ssmErrorInvalidNextToken,
      ssmErrorInvalidTypeNameException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getMaintenanceWindowOperation = () =>
  ({
    name: "GetMaintenanceWindow",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetMaintenanceWindow",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetMaintenanceWindowRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetMaintenanceWindowRequest,
    output: Schemas.GetMaintenanceWindowResult,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const getMaintenanceWindowExecutionOperation = () =>
  ({
    name: "GetMaintenanceWindowExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetMaintenanceWindowExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetMaintenanceWindowExecutionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetMaintenanceWindowExecutionRequest,
    output: Schemas.GetMaintenanceWindowExecutionResult,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const getMaintenanceWindowExecutionTaskOperation = () =>
  ({
    name: "GetMaintenanceWindowExecutionTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetMaintenanceWindowExecutionTask",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetMaintenanceWindowExecutionTaskRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetMaintenanceWindowExecutionTaskRequest,
    output: Schemas.GetMaintenanceWindowExecutionTaskResult,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const getMaintenanceWindowExecutionTaskInvocationOperation = () =>
  ({
    name: "GetMaintenanceWindowExecutionTaskInvocation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetMaintenanceWindowExecutionTaskInvocationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetMaintenanceWindowExecutionTaskInvocationRequest,
    output: Schemas.GetMaintenanceWindowExecutionTaskInvocationResult,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const getMaintenanceWindowTaskOperation = () =>
  ({
    name: "GetMaintenanceWindowTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetMaintenanceWindowTask",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetMaintenanceWindowTaskRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetMaintenanceWindowTaskRequest,
    output: Schemas.GetMaintenanceWindowTaskResult,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const getOpsItemOperation = () =>
  ({
    name: "GetOpsItem",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetOpsItem",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetOpsItemRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetOpsItemRequest,
    output: Schemas.GetOpsItemResponse,
    errors: [
      ssmErrorOpsItemAccessDeniedException,
      ssmErrorOpsItemNotFoundException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getOpsMetadataOperation = () =>
  ({
    name: "GetOpsMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetOpsMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetOpsMetadataRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetOpsMetadataRequest,
    output: Schemas.GetOpsMetadataResult,
    errors: [
      ssmErrorOpsMetadataInvalidArgumentException,
      ssmErrorOpsMetadataNotFoundException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getOpsSummaryOperation = () =>
  ({
    name: "GetOpsSummary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetOpsSummary",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.GetOpsSummaryRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetOpsSummaryRequest,
    output: Schemas.GetOpsSummaryResult,
    errors: [
      ssmErrorInvalidAggregatorException,
      ssmErrorInvalidFilter,
      ssmErrorInvalidNextToken,
      ssmErrorInvalidTypeNameException,
      ssmErrorResourceDataSyncNotFoundException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getParameterOperation = () =>
  ({
    name: "GetParameter",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetParameter",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetParameterRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetParameterRequest,
    output: Schemas.GetParameterResult,
    errors: [
      ssmErrorInvalidKeyId,
      ssmErrorParameterNotFound,
      ssmErrorParameterVersionNotFound,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getParameterHistoryOperation = () =>
  ({
    name: "GetParameterHistory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetParameterHistory",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.GetParameterHistoryRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetParameterHistoryRequest,
    output: Schemas.GetParameterHistoryResult,
    errors: [
      ssmErrorInvalidKeyId,
      ssmErrorInvalidNextToken,
      ssmErrorParameterNotFound,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getParametersOperation = () =>
  ({
    name: "GetParameters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetParameters",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetParametersRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetParametersRequest,
    output: Schemas.GetParametersResult,
    errors: [ssmErrorInvalidKeyId, ssmErrorInternalServerError],
  }) as const;

const getParametersByPathOperation = () =>
  ({
    name: "GetParametersByPath",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetParametersByPath",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.GetParametersByPathRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetParametersByPathRequest,
    output: Schemas.GetParametersByPathResult,
    errors: [
      ssmErrorInvalidFilterKey,
      ssmErrorInvalidFilterOption,
      ssmErrorInvalidFilterValue,
      ssmErrorInvalidKeyId,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getPatchBaselineOperation = () =>
  ({
    name: "GetPatchBaseline",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetPatchBaseline",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetPatchBaselineRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetPatchBaselineRequest,
    output: Schemas.GetPatchBaselineResult,
    errors: [
      ssmErrorDoesNotExistException,
      ssmErrorInvalidResourceId,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getPatchBaselineForPatchGroupOperation = () =>
  ({
    name: "GetPatchBaselineForPatchGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetPatchBaselineForPatchGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetPatchBaselineForPatchGroupRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetPatchBaselineForPatchGroupRequest,
    output: Schemas.GetPatchBaselineForPatchGroupResult,
    errors: [ssmErrorInternalServerError],
  }) as const;

const getResourcePoliciesOperation = () =>
  ({
    name: "GetResourcePolicies",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetResourcePolicies",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.GetResourcePoliciesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetResourcePoliciesRequest,
    output: Schemas.GetResourcePoliciesResponse,
    errors: [
      ssmErrorResourceNotFoundException,
      ssmErrorResourcePolicyInvalidParameterException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const getServiceSettingOperation = () =>
  ({
    name: "GetServiceSetting",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.GetServiceSetting",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetServiceSettingRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetServiceSettingRequest,
    output: Schemas.GetServiceSettingResult,
    errors: [ssmErrorServiceSettingNotFound, ssmErrorInternalServerError],
  }) as const;

const labelParameterVersionOperation = () =>
  ({
    name: "LabelParameterVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.LabelParameterVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.LabelParameterVersionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.LabelParameterVersionRequest,
    output: Schemas.LabelParameterVersionResult,
    errors: [
      ssmErrorParameterNotFound,
      ssmErrorParameterVersionLabelLimitExceeded,
      ssmErrorParameterVersionNotFound,
      ssmErrorTooManyUpdates,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listAssociationVersionsOperation = () =>
  ({
    name: "ListAssociationVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListAssociationVersions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListAssociationVersionsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListAssociationVersionsRequest,
    output: Schemas.ListAssociationVersionsResult,
    errors: [
      ssmErrorAssociationDoesNotExist,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listAssociationsOperation = () =>
  ({
    name: "ListAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListAssociations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListAssociationsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListAssociationsRequest,
    output: Schemas.ListAssociationsResult,
    errors: [ssmErrorInvalidNextToken, ssmErrorInternalServerError],
  }) as const;

const listCloudConnectorsOperation = () =>
  ({
    name: "ListCloudConnectors",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListCloudConnectors",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListCloudConnectorsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListCloudConnectorsRequest,
    output: Schemas.ListCloudConnectorsResult,
    errors: [ssmErrorInternalServerError],
  }) as const;

const listCommandInvocationsOperation = () =>
  ({
    name: "ListCommandInvocations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListCommandInvocations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListCommandInvocationsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListCommandInvocationsRequest,
    output: Schemas.ListCommandInvocationsResult,
    errors: [
      ssmErrorInvalidCommandId,
      ssmErrorInvalidFilterKey,
      ssmErrorInvalidInstanceId,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listCommandsOperation = () =>
  ({
    name: "ListCommands",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListCommands",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListCommandsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListCommandsRequest,
    output: Schemas.ListCommandsResult,
    errors: [
      ssmErrorInvalidCommandId,
      ssmErrorInvalidFilterKey,
      ssmErrorInvalidInstanceId,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listComplianceItemsOperation = () =>
  ({
    name: "ListComplianceItems",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListComplianceItems",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListComplianceItemsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListComplianceItemsRequest,
    output: Schemas.ListComplianceItemsResult,
    errors: [
      ssmErrorInvalidFilter,
      ssmErrorInvalidNextToken,
      ssmErrorInvalidResourceId,
      ssmErrorInvalidResourceType,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listComplianceSummariesOperation = () =>
  ({
    name: "ListComplianceSummaries",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListComplianceSummaries",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListComplianceSummariesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListComplianceSummariesRequest,
    output: Schemas.ListComplianceSummariesResult,
    errors: [
      ssmErrorInvalidFilter,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listDocumentMetadataHistoryOperation = () =>
  ({
    name: "ListDocumentMetadataHistory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListDocumentMetadataHistory",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListDocumentMetadataHistoryRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListDocumentMetadataHistoryRequest,
    output: Schemas.ListDocumentMetadataHistoryResponse,
    errors: [
      ssmErrorInvalidDocument,
      ssmErrorInvalidDocumentVersion,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listDocumentVersionsOperation = () =>
  ({
    name: "ListDocumentVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListDocumentVersions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListDocumentVersionsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListDocumentVersionsRequest,
    output: Schemas.ListDocumentVersionsResult,
    errors: [
      ssmErrorInvalidDocument,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listDocumentsOperation = () =>
  ({
    name: "ListDocuments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListDocuments",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListDocumentsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListDocumentsRequest,
    output: Schemas.ListDocumentsResult,
    errors: [
      ssmErrorInvalidFilterKey,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listInventoryEntriesOperation = () =>
  ({
    name: "ListInventoryEntries",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListInventoryEntries",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListInventoryEntriesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListInventoryEntriesRequest,
    output: Schemas.ListInventoryEntriesResult,
    errors: [
      ssmErrorInvalidFilter,
      ssmErrorInvalidInstanceId,
      ssmErrorInvalidNextToken,
      ssmErrorInvalidTypeNameException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listNodesOperation = () =>
  ({
    name: "ListNodes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListNodes",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListNodesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListNodesRequest,
    output: Schemas.ListNodesResult,
    errors: [
      ssmErrorInvalidFilter,
      ssmErrorInvalidNextToken,
      ssmErrorResourceDataSyncNotFoundException,
      ssmErrorUnsupportedOperationException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listNodesSummaryOperation = () =>
  ({
    name: "ListNodesSummary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListNodesSummary",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListNodesSummaryRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListNodesSummaryRequest,
    output: Schemas.ListNodesSummaryResult,
    errors: [
      ssmErrorInvalidAggregatorException,
      ssmErrorInvalidFilter,
      ssmErrorInvalidNextToken,
      ssmErrorResourceDataSyncNotFoundException,
      ssmErrorUnsupportedOperationException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listOpsItemEventsOperation = () =>
  ({
    name: "ListOpsItemEvents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListOpsItemEvents",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListOpsItemEventsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListOpsItemEventsRequest,
    output: Schemas.ListOpsItemEventsResponse,
    errors: [
      ssmErrorOpsItemInvalidParameterException,
      ssmErrorOpsItemLimitExceededException,
      ssmErrorOpsItemNotFoundException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listOpsItemRelatedItemsOperation = () =>
  ({
    name: "ListOpsItemRelatedItems",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListOpsItemRelatedItems",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListOpsItemRelatedItemsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListOpsItemRelatedItemsRequest,
    output: Schemas.ListOpsItemRelatedItemsResponse,
    errors: [
      ssmErrorOpsItemInvalidParameterException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listOpsMetadataOperation = () =>
  ({
    name: "ListOpsMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListOpsMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListOpsMetadataRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListOpsMetadataRequest,
    output: Schemas.ListOpsMetadataResult,
    errors: [
      ssmErrorOpsMetadataInvalidArgumentException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listResourceComplianceSummariesOperation = () =>
  ({
    name: "ListResourceComplianceSummaries",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListResourceComplianceSummaries",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListResourceComplianceSummariesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListResourceComplianceSummariesRequest,
    output: Schemas.ListResourceComplianceSummariesResult,
    errors: [
      ssmErrorInvalidFilter,
      ssmErrorInvalidNextToken,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listResourceDataSyncOperation = () =>
  ({
    name: "ListResourceDataSync",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListResourceDataSync",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ListResourceDataSyncRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListResourceDataSyncRequest,
    output: Schemas.ListResourceDataSyncResult,
    errors: [
      ssmErrorInvalidNextToken,
      ssmErrorResourceDataSyncInvalidConfigurationException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListTagsForResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListTagsForResourceRequest,
    output: Schemas.ListTagsForResourceResult,
    errors: [
      ssmErrorInvalidResourceId,
      ssmErrorInvalidResourceType,
      ssmErrorInternalServerError,
    ],
  }) as const;

const modifyDocumentPermissionOperation = () =>
  ({
    name: "ModifyDocumentPermission",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ModifyDocumentPermission",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ModifyDocumentPermissionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ModifyDocumentPermissionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorDocumentLimitExceeded,
      ssmErrorDocumentPermissionLimit,
      ssmErrorInvalidDocument,
      ssmErrorInvalidPermissionType,
      ssmErrorInternalServerError,
    ],
  }) as const;

const putComplianceItemsOperation = () =>
  ({
    name: "PutComplianceItems",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.PutComplianceItems",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.PutComplianceItemsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutComplianceItemsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorComplianceTypeCountLimitExceededException,
      ssmErrorInvalidItemContentException,
      ssmErrorInvalidResourceId,
      ssmErrorInvalidResourceType,
      ssmErrorItemSizeLimitExceededException,
      ssmErrorTotalSizeLimitExceededException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const putInventoryOperation = () =>
  ({
    name: "PutInventory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.PutInventory",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.PutInventoryRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutInventoryRequest,
    output: Schemas.PutInventoryResult,
    errors: [
      ssmErrorCustomSchemaCountLimitExceededException,
      ssmErrorInvalidInstanceId,
      ssmErrorInvalidInventoryItemContextException,
      ssmErrorInvalidItemContentException,
      ssmErrorInvalidTypeNameException,
      ssmErrorItemContentMismatchException,
      ssmErrorItemSizeLimitExceededException,
      ssmErrorSubTypeCountLimitExceededException,
      ssmErrorTotalSizeLimitExceededException,
      ssmErrorUnsupportedInventoryItemContextException,
      ssmErrorUnsupportedInventorySchemaVersionException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const putParameterOperation = () =>
  ({
    name: "PutParameter",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.PutParameter",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.PutParameterRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutParameterRequest,
    output: Schemas.PutParameterResult,
    errors: [
      ssmErrorHierarchyLevelLimitExceededException,
      ssmErrorHierarchyTypeMismatchException,
      ssmErrorIncompatiblePolicyException,
      ssmErrorInvalidAllowedPatternException,
      ssmErrorInvalidKeyId,
      ssmErrorInvalidPolicyAttributeException,
      ssmErrorInvalidPolicyTypeException,
      ssmErrorParameterAlreadyExists,
      ssmErrorParameterLimitExceeded,
      ssmErrorParameterMaxVersionLimitExceeded,
      ssmErrorParameterPatternMismatchException,
      ssmErrorPoliciesLimitExceededException,
      ssmErrorTooManyUpdates,
      ssmErrorUnsupportedParameterType,
      ssmErrorInternalServerError,
    ],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.PutResourcePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.PutResourcePolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutResourcePolicyRequest,
    output: Schemas.PutResourcePolicyResponse,
    errors: [
      ssmErrorMalformedResourcePolicyDocumentException,
      ssmErrorResourceNotFoundException,
      ssmErrorResourcePolicyConflictException,
      ssmErrorResourcePolicyInvalidParameterException,
      ssmErrorResourcePolicyLimitExceededException,
      ssmErrorResourcePolicyNotFoundException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const registerDefaultPatchBaselineOperation = () =>
  ({
    name: "RegisterDefaultPatchBaseline",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.RegisterDefaultPatchBaseline",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.RegisterDefaultPatchBaselineRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RegisterDefaultPatchBaselineRequest,
    output: Schemas.RegisterDefaultPatchBaselineResult,
    errors: [
      ssmErrorDoesNotExistException,
      ssmErrorInvalidResourceId,
      ssmErrorInternalServerError,
    ],
  }) as const;

const registerPatchBaselineForPatchGroupOperation = () =>
  ({
    name: "RegisterPatchBaselineForPatchGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.RegisterPatchBaselineForPatchGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.RegisterPatchBaselineForPatchGroupRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RegisterPatchBaselineForPatchGroupRequest,
    output: Schemas.RegisterPatchBaselineForPatchGroupResult,
    errors: [
      ssmErrorAlreadyExistsException,
      ssmErrorDoesNotExistException,
      ssmErrorInvalidResourceId,
      ssmErrorResourceLimitExceededException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const registerTargetWithMaintenanceWindowOperation = () =>
  ({
    name: "RegisterTargetWithMaintenanceWindow",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.RegisterTargetWithMaintenanceWindow",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas.RegisterTargetWithMaintenanceWindowRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RegisterTargetWithMaintenanceWindowRequest,
    output: Schemas.RegisterTargetWithMaintenanceWindowResult,
    errors: [
      ssmErrorDoesNotExistException,
      ssmErrorIdempotentParameterMismatch,
      ssmErrorResourceLimitExceededException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const registerTaskWithMaintenanceWindowOperation = () =>
  ({
    name: "RegisterTaskWithMaintenanceWindow",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.RegisterTaskWithMaintenanceWindow",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas.RegisterTaskWithMaintenanceWindowRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RegisterTaskWithMaintenanceWindowRequest,
    output: Schemas.RegisterTaskWithMaintenanceWindowResult,
    errors: [
      ssmErrorDoesNotExistException,
      ssmErrorFeatureNotAvailableException,
      ssmErrorIdempotentParameterMismatch,
      ssmErrorResourceLimitExceededException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const removeTagsFromResourceOperation = () =>
  ({
    name: "RemoveTagsFromResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.RemoveTagsFromResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.RemoveTagsFromResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RemoveTagsFromResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorInvalidResourceId,
      ssmErrorInvalidResourceType,
      ssmErrorTooManyUpdates,
      ssmErrorInternalServerError,
    ],
  }) as const;

const resetServiceSettingOperation = () =>
  ({
    name: "ResetServiceSetting",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ResetServiceSetting",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ResetServiceSettingRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ResetServiceSettingRequest,
    output: Schemas.ResetServiceSettingResult,
    errors: [
      ssmErrorServiceSettingNotFound,
      ssmErrorTooManyUpdates,
      ssmErrorInternalServerError,
    ],
  }) as const;

const resumeSessionOperation = () =>
  ({
    name: "ResumeSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ResumeSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ResumeSessionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ResumeSessionRequest,
    output: Schemas.ResumeSessionResponse,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const sendAutomationSignalOperation = () =>
  ({
    name: "SendAutomationSignal",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.SendAutomationSignal",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.SendAutomationSignalRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.SendAutomationSignalRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorAutomationExecutionNotFoundException,
      ssmErrorAutomationStepNotFoundException,
      ssmErrorInvalidAutomationSignalException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const sendCommandOperation = () =>
  ({
    name: "SendCommand",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.SendCommand",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.SendCommandRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.SendCommandRequest,
    output: Schemas.SendCommandResult,
    errors: [
      ssmErrorDuplicateInstanceId,
      ssmErrorInvalidDocument,
      ssmErrorInvalidDocumentVersion,
      ssmErrorInvalidInstanceId,
      ssmErrorInvalidNotificationConfig,
      ssmErrorInvalidOutputFolder,
      ssmErrorInvalidParameters,
      ssmErrorInvalidRole,
      ssmErrorMaxDocumentSizeExceeded,
      ssmErrorUnsupportedPlatformType,
      ssmErrorInternalServerError,
    ],
  }) as const;

const startAccessRequestOperation = () =>
  ({
    name: "StartAccessRequest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.StartAccessRequest",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StartAccessRequestRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StartAccessRequestRequest,
    output: Schemas.StartAccessRequestResponse,
    errors: [
      ssmErrorAccessDeniedException,
      ssmErrorResourceNotFoundException,
      ssmErrorServiceQuotaExceededException,
      ssmErrorThrottlingException,
      ssmErrorValidationException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const startAssociationsOnceOperation = () =>
  ({
    name: "StartAssociationsOnce",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.StartAssociationsOnce",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StartAssociationsOnceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StartAssociationsOnceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [ssmErrorAssociationDoesNotExist, ssmErrorInvalidAssociation],
  }) as const;

const startAutomationExecutionOperation = () =>
  ({
    name: "StartAutomationExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.StartAutomationExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StartAutomationExecutionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StartAutomationExecutionRequest,
    output: Schemas.StartAutomationExecutionResult,
    errors: [
      ssmErrorAutomationDefinitionNotFoundException,
      ssmErrorAutomationDefinitionVersionNotFoundException,
      ssmErrorAutomationExecutionLimitExceededException,
      ssmErrorIdempotentParameterMismatch,
      ssmErrorInvalidAutomationExecutionParametersException,
      ssmErrorInvalidTarget,
      ssmErrorInternalServerError,
    ],
  }) as const;

const startChangeRequestExecutionOperation = () =>
  ({
    name: "StartChangeRequestExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.StartChangeRequestExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StartChangeRequestExecutionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StartChangeRequestExecutionRequest,
    output: Schemas.StartChangeRequestExecutionResult,
    errors: [
      ssmErrorAutomationDefinitionNotApprovedException,
      ssmErrorAutomationDefinitionNotFoundException,
      ssmErrorAutomationDefinitionVersionNotFoundException,
      ssmErrorAutomationExecutionLimitExceededException,
      ssmErrorIdempotentParameterMismatch,
      ssmErrorInvalidAutomationExecutionParametersException,
      ssmErrorNoLongerSupportedException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const startExecutionPreviewOperation = () =>
  ({
    name: "StartExecutionPreview",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.StartExecutionPreview",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StartExecutionPreviewRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StartExecutionPreviewRequest,
    output: Schemas.StartExecutionPreviewResponse,
    errors: [ssmErrorValidationException, ssmErrorInternalServerError],
  }) as const;

const startSessionOperation = () =>
  ({
    name: "StartSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.StartSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StartSessionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StartSessionRequest,
    output: Schemas.StartSessionResponse,
    errors: [
      ssmErrorInvalidDocument,
      ssmErrorTargetNotConnected,
      ssmErrorInternalServerError,
    ],
  }) as const;

const stopAutomationExecutionOperation = () =>
  ({
    name: "StopAutomationExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.StopAutomationExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.StopAutomationExecutionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StopAutomationExecutionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorAutomationExecutionNotFoundException,
      ssmErrorInvalidAutomationStatusUpdateException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const terminateSessionOperation = () =>
  ({
    name: "TerminateSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.TerminateSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.TerminateSessionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.TerminateSessionRequest,
    output: Schemas.TerminateSessionResponse,
    errors: [ssmErrorInternalServerError],
  }) as const;

const unlabelParameterVersionOperation = () =>
  ({
    name: "UnlabelParameterVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.UnlabelParameterVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UnlabelParameterVersionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UnlabelParameterVersionRequest,
    output: Schemas.UnlabelParameterVersionResult,
    errors: [
      ssmErrorParameterNotFound,
      ssmErrorParameterVersionNotFound,
      ssmErrorTooManyUpdates,
      ssmErrorInternalServerError,
    ],
  }) as const;

const updateAssociationOperation = () =>
  ({
    name: "UpdateAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.UpdateAssociation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateAssociationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateAssociationRequest,
    output: Schemas.UpdateAssociationResult,
    errors: [
      ssmErrorAssociationDoesNotExist,
      ssmErrorAssociationVersionLimitExceeded,
      ssmErrorInvalidAssociationVersion,
      ssmErrorInvalidDocument,
      ssmErrorInvalidDocumentVersion,
      ssmErrorInvalidOutputLocation,
      ssmErrorInvalidParameters,
      ssmErrorInvalidSchedule,
      ssmErrorInvalidTarget,
      ssmErrorInvalidTargetMaps,
      ssmErrorInvalidUpdate,
      ssmErrorTooManyUpdates,
      ssmErrorInternalServerError,
    ],
  }) as const;

const updateAssociationStatusOperation = () =>
  ({
    name: "UpdateAssociationStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.UpdateAssociationStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateAssociationStatusRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateAssociationStatusRequest,
    output: Schemas.UpdateAssociationStatusResult,
    errors: [
      ssmErrorAssociationDoesNotExist,
      ssmErrorInvalidDocument,
      ssmErrorInvalidInstanceId,
      ssmErrorStatusUnchanged,
      ssmErrorTooManyUpdates,
      ssmErrorInternalServerError,
    ],
  }) as const;

const updateCloudConnectorOperation = () =>
  ({
    name: "UpdateCloudConnector",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.UpdateCloudConnector",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateCloudConnectorRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateCloudConnectorRequest,
    output: Schemas.UpdateCloudConnectorResult,
    errors: [
      ssmErrorConflictException,
      ssmErrorResourceNotFoundException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const updateDocumentOperation = () =>
  ({
    name: "UpdateDocument",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.UpdateDocument",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateDocumentRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateDocumentRequest,
    output: Schemas.UpdateDocumentResult,
    errors: [
      ssmErrorDocumentVersionLimitExceeded,
      ssmErrorDuplicateDocumentContent,
      ssmErrorDuplicateDocumentVersionName,
      ssmErrorInvalidDocument,
      ssmErrorInvalidDocumentContent,
      ssmErrorInvalidDocumentOperation,
      ssmErrorInvalidDocumentSchemaVersion,
      ssmErrorInvalidDocumentVersion,
      ssmErrorMaxDocumentSizeExceeded,
      ssmErrorInternalServerError,
    ],
  }) as const;

const updateDocumentDefaultVersionOperation = () =>
  ({
    name: "UpdateDocumentDefaultVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.UpdateDocumentDefaultVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateDocumentDefaultVersionRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateDocumentDefaultVersionRequest,
    output: Schemas.UpdateDocumentDefaultVersionResult,
    errors: [
      ssmErrorInvalidDocument,
      ssmErrorInvalidDocumentSchemaVersion,
      ssmErrorInvalidDocumentVersion,
      ssmErrorInternalServerError,
    ],
  }) as const;

const updateDocumentMetadataOperation = () =>
  ({
    name: "UpdateDocumentMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.UpdateDocumentMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateDocumentMetadataRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateDocumentMetadataRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorInvalidDocument,
      ssmErrorInvalidDocumentOperation,
      ssmErrorInvalidDocumentVersion,
      ssmErrorTooManyUpdates,
      ssmErrorInternalServerError,
    ],
  }) as const;

const updateMaintenanceWindowOperation = () =>
  ({
    name: "UpdateMaintenanceWindow",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.UpdateMaintenanceWindow",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateMaintenanceWindowRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateMaintenanceWindowRequest,
    output: Schemas.UpdateMaintenanceWindowResult,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const updateMaintenanceWindowTargetOperation = () =>
  ({
    name: "UpdateMaintenanceWindowTarget",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.UpdateMaintenanceWindowTarget",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateMaintenanceWindowTargetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateMaintenanceWindowTargetRequest,
    output: Schemas.UpdateMaintenanceWindowTargetResult,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const updateMaintenanceWindowTaskOperation = () =>
  ({
    name: "UpdateMaintenanceWindowTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.UpdateMaintenanceWindowTask",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateMaintenanceWindowTaskRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateMaintenanceWindowTaskRequest,
    output: Schemas.UpdateMaintenanceWindowTaskResult,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const updateManagedInstanceRoleOperation = () =>
  ({
    name: "UpdateManagedInstanceRole",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.UpdateManagedInstanceRole",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateManagedInstanceRoleRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateManagedInstanceRoleRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [ssmErrorInvalidInstanceId, ssmErrorInternalServerError],
  }) as const;

const updateOpsItemOperation = () =>
  ({
    name: "UpdateOpsItem",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.UpdateOpsItem",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateOpsItemRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateOpsItemRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorOpsItemAccessDeniedException,
      ssmErrorOpsItemAlreadyExistsException,
      ssmErrorOpsItemConflictException,
      ssmErrorOpsItemInvalidParameterException,
      ssmErrorOpsItemLimitExceededException,
      ssmErrorOpsItemNotFoundException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const updateOpsMetadataOperation = () =>
  ({
    name: "UpdateOpsMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.UpdateOpsMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateOpsMetadataRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateOpsMetadataRequest,
    output: Schemas.UpdateOpsMetadataResult,
    errors: [
      ssmErrorOpsMetadataInvalidArgumentException,
      ssmErrorOpsMetadataKeyLimitExceededException,
      ssmErrorOpsMetadataNotFoundException,
      ssmErrorOpsMetadataTooManyUpdatesException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const updatePatchBaselineOperation = () =>
  ({
    name: "UpdatePatchBaseline",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.UpdatePatchBaseline",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdatePatchBaselineRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdatePatchBaselineRequest,
    output: Schemas.UpdatePatchBaselineResult,
    errors: [ssmErrorDoesNotExistException, ssmErrorInternalServerError],
  }) as const;

const updateResourceDataSyncOperation = () =>
  ({
    name: "UpdateResourceDataSync",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.UpdateResourceDataSync",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateResourceDataSyncRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateResourceDataSyncRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorResourceDataSyncConflictException,
      ssmErrorResourceDataSyncInvalidConfigurationException,
      ssmErrorResourceDataSyncNotFoundException,
      ssmErrorInternalServerError,
    ],
  }) as const;

const updateServiceSettingOperation = () =>
  ({
    name: "UpdateServiceSetting",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.UpdateServiceSetting",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateServiceSettingRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateServiceSettingRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmErrorServiceSettingNotFound,
      ssmErrorTooManyUpdates,
      ssmErrorInternalServerError,
    ],
  }) as const;

const validateCloudConnectorOperation = () =>
  ({
    name: "ValidateCloudConnector",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonSSM.ValidateCloudConnector",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas.ValidateCloudConnectorRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ValidateCloudConnectorRequest,
    output: Schemas.ValidateCloudConnectorResult,
    errors: [ssmErrorResourceNotFoundException, ssmErrorInternalServerError],
  }) as const;

/** Adds or overwrites one or more tags for the specified resource. Tags are metadata that you can assign to your automations, documents, managed nodes, maintenance windows, Parameter Store parameters, and patch baselines. Tags enable you to categorize your resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. For example, you could define a set of tags for your account's managed nodes that helps you track each node's owner and stack level. For example: Success means AWS accepted the request. */
export const makeAddTagsToResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(addTagsToResourceOperation()),
  );

/** Associates a related item to a Systems Manager OpsCenter OpsItem. For example, you can associate an Incident Manager incident or analysis with an OpsItem. Incident Manager and OpsCenter are tools in Amazon Web Services Systems Manager. */
export const makeAssociateOpsItemRelatedItem = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(associateOpsItemRelatedItemOperation()),
  );

/** Attempts to cancel the command specified by the Command ID. There is no guarantee that the command will be terminated and the underlying process stopped. Success means AWS accepted the request. */
export const makeCancelCommand = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(cancelCommandOperation()),
  );

/** Stops a maintenance window execution that is already in progress and cancels any tasks in the window that haven't already starting running. Tasks already in progress will continue to completion. */
export const makeCancelMaintenanceWindowExecution = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(cancelMaintenanceWindowExecutionOperation()),
  );

/** Generates an activation code and activation ID you can use to register your on-premises servers, edge devices, or virtual machine (VM) with Amazon Web Services Systems Manager. Registering these machines with Systems Manager makes it possible to manage them using Systems Manager tools. You use the activation code and ID when installing SSM Agent on machines in your hybrid environment. For more information about requirements for managing on-premises machines using Systems Manager, see Using Amazon Web Services Systems Manager in hybrid and multicloud environments in the Amazon Web Services Systems Manager User Guide. */
export const makeCreateActivation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(createActivationOperation()),
  );

/** A State Manager association defines the state that you want to maintain on your managed nodes. For example, an association can specify that anti-virus software must be installed and running on your managed nodes, or that certain ports must be closed. For static targets, the association specifies a schedule for when the configuration is reapplied. For dynamic targets, such as an Amazon Web Services resource group or an Amazon Web Services autoscaling group, State Manager, a tool in Amazon Web Services Systems Manager applies the configuration when new managed nodes are added to the group. The association also specifies actions to take when applying the configuration. For example, an association for anti-virus software might run once a day. If the software isn't installed, then State Manager installs it. If the software is installed, but the service isn't running, then the association might instruct State Manager to start the service. */
export const makeCreateAssociation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(createAssociationOperation()),
  );

/** Associates the specified Amazon Web Services Systems Manager document (SSM document) with the specified managed nodes or targets. */
export const makeCreateAssociationBatch = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(createAssociationBatchOperation()),
  );

/** Creates a cloud connector that establishes a connection between Systems Manager and a third-party cloud environment. */
export const makeCreateCloudConnector = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(createCloudConnectorOperation()),
  );

/** Creates a Amazon Web Services Systems Manager (SSM document). An SSM document defines the actions that Systems Manager performs on your managed nodes. For more information about SSM documents, including information about supported schemas, features, and syntax, see Amazon Web Services Systems Manager Documents in the Amazon Web Services Systems Manager User Guide. */
export const makeCreateDocument = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(createDocumentOperation()),
  );

/** Creates a new maintenance window. */
export const makeCreateMaintenanceWindow = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(createMaintenanceWindowOperation()),
  );

/** Creates a new OpsItem. You must have permission in Identity and Access Management (IAM) to create a new OpsItem. For more information, see Set up OpsCenter in the Amazon Web Services Systems Manager User Guide. */
export const makeCreateOpsItem = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(createOpsItemOperation()),
  );

/** If you create a new application in Application Manager, Amazon Web Services Systems Manager calls this API operation to specify information about the new application, including the application type. */
export const makeCreateOpsMetadata = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(createOpsMetadataOperation()),
  );

/** Creates a patch baseline. */
export const makeCreatePatchBaseline = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(createPatchBaselineOperation()),
  );

/** A resource data sync helps you view data from multiple sources in a single location. Amazon Web Services Systems Manager offers two types of resource data sync: SyncToDestination and SyncFromSource. Success means AWS accepted the request. */
export const makeCreateResourceDataSync = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(createResourceDataSyncOperation()),
  );

/** Deletes an activation. You aren't required to delete an activation. If you delete an activation, you can no longer use it to register additional managed nodes. Deleting an activation doesn't de-register managed nodes. You must manually de-register managed nodes. Success means AWS accepted the request. */
export const makeDeleteActivation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(deleteActivationOperation()),
  );

/** Disassociates the specified Amazon Web Services Systems Manager document (SSM document) from the specified managed node. If you created the association by using the Targets parameter, then you must delete the association by using the association ID. Success means AWS accepted the request. */
export const makeDeleteAssociation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(deleteAssociationOperation()),
  );

/** Deletes a cloud connector. */
export const makeDeleteCloudConnector = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(deleteCloudConnectorOperation()),
  );

/** Deletes the Amazon Web Services Systems Manager document (SSM document) and all managed node associations to the document. Success means AWS accepted the request. */
export const makeDeleteDocument = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(deleteDocumentOperation()),
  );

/** Delete a custom inventory type or the data associated with a custom Inventory type. Deleting a custom inventory type is also referred to as deleting a custom inventory schema. */
export const makeDeleteInventory = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(deleteInventoryOperation()),
  );

/** Deletes a maintenance window. */
export const makeDeleteMaintenanceWindow = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(deleteMaintenanceWindowOperation()),
  );

/** Delete an OpsItem. You must have permission in Identity and Access Management (IAM) to delete an OpsItem. Success means AWS accepted the request. */
export const makeDeleteOpsItem = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(deleteOpsItemOperation()),
  );

/** Delete OpsMetadata related to an application. Success means AWS accepted the request. */
export const makeDeleteOpsMetadata = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(deleteOpsMetadataOperation()),
  );

/** Delete a parameter from the system. After deleting a parameter, wait for at least 30 seconds to create a parameter with the same name. Success means AWS accepted the request. */
export const makeDeleteParameter = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(deleteParameterOperation()),
  );

/** Delete a list of parameters. After deleting a parameter, wait for at least 30 seconds to create a parameter with the same name. */
export const makeDeleteParameters = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(deleteParametersOperation()),
  );

/** Deletes a patch baseline. */
export const makeDeletePatchBaseline = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(deletePatchBaselineOperation()),
  );

/** Deletes a resource data sync configuration. After the configuration is deleted, changes to data on managed nodes are no longer synced to or from the target. Deleting a sync configuration doesn't delete data. Success means AWS accepted the request. */
export const makeDeleteResourceDataSync = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(deleteResourceDataSyncOperation()),
  );

/** Deletes a Systems Manager resource policy. A resource policy helps you to define the IAM entity (for example, an Amazon Web Services account) that can manage your Systems Manager resources. The following resources support Systems Manager resource policies. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(deleteResourcePolicyOperation()),
  );

/** Removes the server or virtual machine from the list of registered servers. Success means AWS accepted the request. */
export const makeDeregisterManagedInstance = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(deregisterManagedInstanceOperation()),
  );

/** Removes a patch group from a patch baseline. */
export const makeDeregisterPatchBaselineForPatchGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(
      deregisterPatchBaselineForPatchGroupOperation(),
    ),
  );

/** Removes a target from a maintenance window. */
export const makeDeregisterTargetFromMaintenanceWindow = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(
      deregisterTargetFromMaintenanceWindowOperation(),
    ),
  );

/** Removes a task from a maintenance window. */
export const makeDeregisterTaskFromMaintenanceWindow = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(
      deregisterTaskFromMaintenanceWindowOperation(),
    ),
  );

/** Describes details about the activation, such as the date and time the activation was created, its expiration date, the Identity and Access Management (IAM) role assigned to the managed nodes in the activation, and the number of nodes registered by using this activation. This call returns one page. Use describeActivationsPages to read subsequent pages. */
export const makeDescribeActivations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(describeActivationsOperation()),
  );

/** Describes the association for the specified target or managed node. If you created the association by using the Targets parameter, then you must retrieve the association by using the association ID. */
export const makeDescribeAssociation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(describeAssociationOperation()),
  );

/** Views information about a specific execution of a specific association. This call returns one page. Use describeAssociationExecutionTargetsPages to read subsequent pages. */
export const makeDescribeAssociationExecutionTargets = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(
      describeAssociationExecutionTargetsOperation(),
    ),
  );

/** Views all executions for a specific association ID. This call returns one page. Use describeAssociationExecutionsPages to read subsequent pages. */
export const makeDescribeAssociationExecutions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(describeAssociationExecutionsOperation()),
  );

/** Provides details about all active and terminated Automation executions. This call returns one page. Use describeAutomationExecutionsPages to read subsequent pages. */
export const makeDescribeAutomationExecutions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(describeAutomationExecutionsOperation()),
  );

/** Information about all active and terminated step executions in an Automation workflow. This call returns one page. Use describeAutomationStepExecutionsPages to read subsequent pages. */
export const makeDescribeAutomationStepExecutions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(describeAutomationStepExecutionsOperation()),
  );

/** Lists all patches eligible to be included in a patch baseline. This call returns one page. Use describeAvailablePatchesPages to read subsequent pages. */
export const makeDescribeAvailablePatches = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(describeAvailablePatchesOperation()),
  );

/** Describes the specified Amazon Web Services Systems Manager document (SSM document). */
export const makeDescribeDocument = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(describeDocumentOperation()),
  );

/** Describes the permissions for a Amazon Web Services Systems Manager document (SSM document). If you created the document, you are the owner. If a document is shared, it can either be shared privately (by specifying a user's Amazon Web Services account ID) or publicly (All). */
export const makeDescribeDocumentPermission = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(describeDocumentPermissionOperation()),
  );

/** All associations for the managed nodes. This call returns one page. Use describeEffectiveInstanceAssociationsPages to read subsequent pages. */
export const makeDescribeEffectiveInstanceAssociations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(
      describeEffectiveInstanceAssociationsOperation(),
    ),
  );

/** Retrieves the current effective patches (the patch and the approval state) for the specified patch baseline. Applies to patch baselines for Windows only. This call returns one page. Use describeEffectivePatchesForPatchBaselinePages to read subsequent pages. */
export const makeDescribeEffectivePatchesForPatchBaseline = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(
      describeEffectivePatchesForPatchBaselineOperation(),
    ),
  );

/** The status of the associations for the managed nodes. This call returns one page. Use describeInstanceAssociationsStatusPages to read subsequent pages. */
export const makeDescribeInstanceAssociationsStatus = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(
      describeInstanceAssociationsStatusOperation(),
    ),
  );

/** Provides information about one or more of your managed nodes, including the operating system platform, SSM Agent version, association status, and IP address. This operation does not return information for nodes that are either Stopped or Terminated. This call returns one page. Use describeInstanceInformationPages to read subsequent pages. */
export const makeDescribeInstanceInformation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(describeInstanceInformationOperation()),
  );

/** Retrieves the high-level patch state of one or more managed nodes. This call returns one page. Use describeInstancePatchStatesPages to read subsequent pages. */
export const makeDescribeInstancePatchStates = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(describeInstancePatchStatesOperation()),
  );

/** Retrieves the high-level patch state for the managed nodes in the specified patch group. This call returns one page. Use describeInstancePatchStatesForPatchGroupPages to read subsequent pages. */
export const makeDescribeInstancePatchStatesForPatchGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(
      describeInstancePatchStatesForPatchGroupOperation(),
    ),
  );

/** Retrieves information about the patches on the specified managed node and their state relative to the patch baseline being used for the node. This call returns one page. Use describeInstancePatchesPages to read subsequent pages. */
export const makeDescribeInstancePatches = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(describeInstancePatchesOperation()),
  );

/** An API operation used by the Systems Manager console to display information about Systems Manager managed nodes. This call returns one page. Use describeInstancePropertiesPages to read subsequent pages. */
export const makeDescribeInstanceProperties = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(describeInstancePropertiesOperation()),
  );

/** Describes a specific delete inventory operation. This call returns one page. Use describeInventoryDeletionsPages to read subsequent pages. */
export const makeDescribeInventoryDeletions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(describeInventoryDeletionsOperation()),
  );

/** Retrieves the individual task executions (one per target) for a particular task run as part of a maintenance window execution. This call returns one page. Use describeMaintenanceWindowExecutionTaskInvocationsPages to read subsequent pages. */
export const makeDescribeMaintenanceWindowExecutionTaskInvocations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(
      describeMaintenanceWindowExecutionTaskInvocationsOperation(),
    ),
  );

/** For a given maintenance window execution, lists the tasks that were run. This call returns one page. Use describeMaintenanceWindowExecutionTasksPages to read subsequent pages. */
export const makeDescribeMaintenanceWindowExecutionTasks = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(
      describeMaintenanceWindowExecutionTasksOperation(),
    ),
  );

/** Lists the executions of a maintenance window. This includes information about when the maintenance window was scheduled to be active, and information about tasks registered and run with the maintenance window. This call returns one page. Use describeMaintenanceWindowExecutionsPages to read subsequent pages. */
export const makeDescribeMaintenanceWindowExecutions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(
      describeMaintenanceWindowExecutionsOperation(),
    ),
  );

/** Retrieves information about upcoming executions of a maintenance window. This call returns one page. Use describeMaintenanceWindowSchedulePages to read subsequent pages. */
export const makeDescribeMaintenanceWindowSchedule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(describeMaintenanceWindowScheduleOperation()),
  );

/** Lists the targets registered with the maintenance window. This call returns one page. Use describeMaintenanceWindowTargetsPages to read subsequent pages. */
export const makeDescribeMaintenanceWindowTargets = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(describeMaintenanceWindowTargetsOperation()),
  );

/** Lists the tasks in a maintenance window. This call returns one page. Use describeMaintenanceWindowTasksPages to read subsequent pages. */
export const makeDescribeMaintenanceWindowTasks = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(describeMaintenanceWindowTasksOperation()),
  );

/** Retrieves the maintenance windows in an Amazon Web Services account. This call returns one page. Use describeMaintenanceWindowsPages to read subsequent pages. */
export const makeDescribeMaintenanceWindows = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(describeMaintenanceWindowsOperation()),
  );

/** Retrieves information about the maintenance window targets or tasks that a managed node is associated with. This call returns one page. Use describeMaintenanceWindowsForTargetPages to read subsequent pages. */
export const makeDescribeMaintenanceWindowsForTarget = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(
      describeMaintenanceWindowsForTargetOperation(),
    ),
  );

/** Query a set of OpsItems. You must have permission in Identity and Access Management (IAM) to query a list of OpsItems. For more information, see Set up OpsCenter in the Amazon Web Services Systems Manager User Guide. This call returns one page. Use describeOpsItemsPages to read subsequent pages. */
export const makeDescribeOpsItems = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(describeOpsItemsOperation()),
  );

/** Lists the parameters in your Amazon Web Services account or the parameters shared with you when you enable the Shared option. This call returns one page. Use describeParametersPages to read subsequent pages. */
export const makeDescribeParameters = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(describeParametersOperation()),
  );

/** Lists the patch baselines in your Amazon Web Services account. This call returns one page. Use describePatchBaselinesPages to read subsequent pages. */
export const makeDescribePatchBaselines = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(describePatchBaselinesOperation()),
  );

/** Returns high-level aggregated patch compliance state information for a patch group. */
export const makeDescribePatchGroupState = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(describePatchGroupStateOperation()),
  );

/** Lists all patch groups that have been registered with patch baselines. This call returns one page. Use describePatchGroupsPages to read subsequent pages. */
export const makeDescribePatchGroups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(describePatchGroupsOperation()),
  );

/** Lists the properties of available patches organized by product, product family, classification, severity, and other properties of available patches. You can use the reported properties in the filters you specify in requests for operations such as CreatePatchBaseline, UpdatePatchBaseline, DescribeAvailablePatches, and DescribePatchBaselines. This call returns one page. Use describePatchPropertiesPages to read subsequent pages. */
export const makeDescribePatchProperties = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(describePatchPropertiesOperation()),
  );

/** Retrieves a list of all active sessions (both connected and disconnected) or terminated sessions from the past 30 days. This call returns one page. Use describeSessionsPages to read subsequent pages. */
export const makeDescribeSessions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(describeSessionsOperation()),
  );

/** Deletes the association between an OpsItem and a related item. For example, this API operation can delete an Incident Manager incident from an OpsItem. Incident Manager is a tool in Amazon Web Services Systems Manager. Success means AWS accepted the request. */
export const makeDisassociateOpsItemRelatedItem = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(disassociateOpsItemRelatedItemOperation()),
  );

/** Returns a credentials set to be used with just-in-time node access. */
export const makeGetAccessToken = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(getAccessTokenOperation()),
  );

/** Get detailed information about a particular Automation execution. */
export const makeGetAutomationExecution = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(getAutomationExecutionOperation()),
  );

/** Gets the state of a Amazon Web Services Systems Manager change calendar at the current time or a specified time. If you specify a time, GetCalendarState returns the state of the calendar at that specific time, and returns the next time that the change calendar state will transition. If you don't specify a time, GetCalendarState uses the current time. Change Calendar entries have two possible states: OPEN or CLOSED. */
export const makeGetCalendarState = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(getCalendarStateOperation()),
  );

/** Returns detailed information about a cloud connector. */
export const makeGetCloudConnector = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(getCloudConnectorOperation()),
  );

/** Returns detailed information about command execution for an invocation or plugin. The Run Command API follows an eventual consistency model, due to the distributed nature of the system supporting the API. This means that the result of an API command you run that affects your resources might not be immediately visible to all subsequent commands you run. You should keep this in mind when you carry out an API command that immediately follows a previous API command. */
export const makeGetCommandInvocation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(getCommandInvocationOperation()),
  );

/** Retrieves the Session Manager connection status for a managed node to determine whether it is running and ready to receive Session Manager connections. */
export const makeGetConnectionStatus = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(getConnectionStatusOperation()),
  );

/** Retrieves the default patch baseline. Amazon Web Services Systems Manager supports creating multiple default patch baselines. For example, you can create a default patch baseline for each operating system. */
export const makeGetDefaultPatchBaseline = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(getDefaultPatchBaselineOperation()),
  );

/** Retrieves the current snapshot for the patch baseline the managed node uses. This API is primarily used by the AWS-RunPatchBaseline Systems Manager document (SSM document). */
export const makeGetDeployablePatchSnapshotForInstance = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(
      getDeployablePatchSnapshotForInstanceOperation(),
    ),
  );

/** Gets the contents of the specified Amazon Web Services Systems Manager document (SSM document). */
export const makeGetDocument = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(getDocumentOperation()),
  );

/** Initiates the process of retrieving an existing preview that shows the effects that running a specified Automation runbook would have on the targeted resources. */
export const makeGetExecutionPreview = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(getExecutionPreviewOperation()),
  );

/** Query inventory information. This includes managed node status, such as Stopped or Terminated. This call returns one page. Use getInventoryPages to read subsequent pages. */
export const makeGetInventory = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(getInventoryOperation()),
  );

/** Return a list of inventory type names for the account, or return a list of attribute names for a specific Inventory item type. This call returns one page. Use getInventorySchemaPages to read subsequent pages. */
export const makeGetInventorySchema = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(getInventorySchemaOperation()),
  );

/** Retrieves a maintenance window. */
export const makeGetMaintenanceWindow = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(getMaintenanceWindowOperation()),
  );

/** Retrieves details about a specific a maintenance window execution. */
export const makeGetMaintenanceWindowExecution = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(getMaintenanceWindowExecutionOperation()),
  );

/** Retrieves the details about a specific task run as part of a maintenance window execution. */
export const makeGetMaintenanceWindowExecutionTask = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(getMaintenanceWindowExecutionTaskOperation()),
  );

/** Retrieves information about a specific task running on a specific target. */
export const makeGetMaintenanceWindowExecutionTaskInvocation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(
      getMaintenanceWindowExecutionTaskInvocationOperation(),
    ),
  );

/** Retrieves the details of a maintenance window task. */
export const makeGetMaintenanceWindowTask = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(getMaintenanceWindowTaskOperation()),
  );

/** Get information about an OpsItem by using the ID. You must have permission in Identity and Access Management (IAM) to view information about an OpsItem. For more information, see Set up OpsCenter in the Amazon Web Services Systems Manager User Guide. */
export const makeGetOpsItem = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(getOpsItemOperation()),
  );

/** View operational metadata related to an application in Application Manager. */
export const makeGetOpsMetadata = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(getOpsMetadataOperation()),
  );

/** View a summary of operations metadata (OpsData) based on specified filters and aggregators. OpsData can include information about Amazon Web Services Systems Manager OpsCenter operational workitems (OpsItems) as well as information about any Amazon Web Services resource or service configured to report OpsData to Amazon Web Services Systems Manager Explorer. This call returns one page. Use getOpsSummaryPages to read subsequent pages. */
export const makeGetOpsSummary = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(getOpsSummaryOperation()),
  );

/** Get information about a single parameter by specifying the parameter name. */
export const makeGetParameter = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(getParameterOperation()),
  );

/** Retrieves the history of all changes to a parameter. This call returns one page. Use getParameterHistoryPages to read subsequent pages. */
export const makeGetParameterHistory = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(getParameterHistoryOperation()),
  );

/** Get information about one or more parameters by specifying multiple parameter names. */
export const makeGetParameters = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(getParametersOperation()),
  );

/** Retrieve information about one or more parameters under a specified level in a hierarchy. This call returns one page. Use getParametersByPathPages to read subsequent pages. */
export const makeGetParametersByPath = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(getParametersByPathOperation()),
  );

/** Retrieves information about a patch baseline. */
export const makeGetPatchBaseline = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(getPatchBaselineOperation()),
  );

/** Retrieves the patch baseline that should be used for the specified patch group. */
export const makeGetPatchBaselineForPatchGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(getPatchBaselineForPatchGroupOperation()),
  );

/** Returns an array of the Policy object. This call returns one page. Use getResourcePoliciesPages to read subsequent pages. */
export const makeGetResourcePolicies = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(getResourcePoliciesOperation()),
  );

/** ServiceSetting is an account-level setting for an Amazon Web Services service. This setting defines how a user interacts with or uses a service or a feature of a service. For example, if an Amazon Web Services service charges money to the account based on feature or service usage, then the Amazon Web Services service team might create a default setting of false. This means the user can't use this feature unless they change the setting to true and intentionally opt in for a paid feature. */
export const makeGetServiceSetting = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(getServiceSettingOperation()),
  );

/** A parameter label is a user-defined alias to help you manage different versions of a parameter. When you modify a parameter, Amazon Web Services Systems Manager automatically saves a new version and increments the version number by one. A label can help you remember the purpose of a parameter when there are multiple versions. */
export const makeLabelParameterVersion = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(labelParameterVersionOperation()),
  );

/** Retrieves all versions of an association for a specific association ID. This call returns one page. Use listAssociationVersionsPages to read subsequent pages. */
export const makeListAssociationVersions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(listAssociationVersionsOperation()),
  );

/** Returns all State Manager associations in the current Amazon Web Services account and Amazon Web Services Region. You can limit the results to a specific State Manager association document or managed node by specifying a filter. State Manager is a tool in Amazon Web Services Systems Manager. This call returns one page. Use listAssociationsPages to read subsequent pages. */
export const makeListAssociations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(listAssociationsOperation()),
  );

/** Returns a list of cloud connectors in the current Amazon Web Services account and Amazon Web Services Region. This call returns one page. Use listCloudConnectorsPages to read subsequent pages. */
export const makeListCloudConnectors = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(listCloudConnectorsOperation()),
  );

/** An invocation is copy of a command sent to a specific managed node. A command can apply to one or more managed nodes. A command invocation applies to one managed node. For example, if a user runs SendCommand against three managed nodes, then a command invocation is created for each requested managed node ID. ListCommandInvocations provide status about command execution. This call returns one page. Use listCommandInvocationsPages to read subsequent pages. */
export const makeListCommandInvocations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(listCommandInvocationsOperation()),
  );

/** Lists the commands requested by users of the Amazon Web Services account. This call returns one page. Use listCommandsPages to read subsequent pages. */
export const makeListCommands = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(listCommandsOperation()),
  );

/** For a specified resource ID, this API operation returns a list of compliance statuses for different resource types. Currently, you can only specify one resource ID per call. List results depend on the criteria specified in the filter. This call returns one page. Use listComplianceItemsPages to read subsequent pages. */
export const makeListComplianceItems = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(listComplianceItemsOperation()),
  );

/** Returns a summary count of compliant and non-compliant resources for a compliance type. For example, this call can return State Manager associations, patches, or custom compliance types according to the filter criteria that you specify. This call returns one page. Use listComplianceSummariesPages to read subsequent pages. */
export const makeListComplianceSummaries = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(listComplianceSummariesOperation()),
  );

/** Amazon Web Services Systems Manager Change Manager is no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services Systems Manager Change Manager availability change. */
export const makeListDocumentMetadataHistory = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(listDocumentMetadataHistoryOperation()),
  );

/** List all versions for a document. This call returns one page. Use listDocumentVersionsPages to read subsequent pages. */
export const makeListDocumentVersions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(listDocumentVersionsOperation()),
  );

/** Returns all Systems Manager (SSM) documents in the current Amazon Web Services account and Amazon Web Services Region. You can limit the results of this request by using a filter. This call returns one page. Use listDocumentsPages to read subsequent pages. */
export const makeListDocuments = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(listDocumentsOperation()),
  );

/** A list of inventory items returned by the request. */
export const makeListInventoryEntries = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(listInventoryEntriesOperation()),
  );

/** Takes in filters and returns a list of managed nodes matching the filter criteria. This call returns one page. Use listNodesPages to read subsequent pages. */
export const makeListNodes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(listNodesOperation()),
  );

/** Generates a summary of managed instance/node metadata based on the filters and aggregators you specify. Results are grouped by the input aggregator you specify. This call returns one page. Use listNodesSummaryPages to read subsequent pages. */
export const makeListNodesSummary = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(listNodesSummaryOperation()),
  );

/** Returns a list of all OpsItem events in the current Amazon Web Services Region and Amazon Web Services account. You can limit the results to events associated with specific OpsItems by specifying a filter. This call returns one page. Use listOpsItemEventsPages to read subsequent pages. */
export const makeListOpsItemEvents = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(listOpsItemEventsOperation()),
  );

/** Lists all related-item resources associated with a Systems Manager OpsCenter OpsItem. OpsCenter is a tool in Amazon Web Services Systems Manager. This call returns one page. Use listOpsItemRelatedItemsPages to read subsequent pages. */
export const makeListOpsItemRelatedItems = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(listOpsItemRelatedItemsOperation()),
  );

/** Amazon Web Services Systems Manager calls this API operation when displaying all Application Manager OpsMetadata objects or blobs. This call returns one page. Use listOpsMetadataPages to read subsequent pages. */
export const makeListOpsMetadata = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(listOpsMetadataOperation()),
  );

/** Returns a resource-level summary count. The summary includes information about compliant and non-compliant statuses and detailed compliance-item severity counts, according to the filter criteria you specify. This call returns one page. Use listResourceComplianceSummariesPages to read subsequent pages. */
export const makeListResourceComplianceSummaries = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(listResourceComplianceSummariesOperation()),
  );

/** Lists your resource data sync configurations. Includes information about the last time a sync attempted to start, the last sync status, and the last time a sync successfully completed. This call returns one page. Use listResourceDataSyncPages to read subsequent pages. */
export const makeListResourceDataSync = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(listResourceDataSyncOperation()),
  );

/** Returns a list of the tags assigned to the specified resource. */
export const makeListTagsForResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(listTagsForResourceOperation()),
  );

/** Shares a Amazon Web Services Systems Manager document (SSM document)publicly or privately. If you share a document privately, you must specify the Amazon Web Services user IDs for those people who can use the document. If you share a document publicly, you must specify All as the account ID. Success means AWS accepted the request. */
export const makeModifyDocumentPermission = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(modifyDocumentPermissionOperation()),
  );

/** Registers a compliance type and other compliance details on a designated resource. This operation lets you register custom compliance details with a resource. This call overwrites existing compliance information on the resource, so you must provide a full list of compliance items each time that you send the request. Success means AWS accepted the request. */
export const makePutComplianceItems = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(putComplianceItemsOperation()),
  );

/** Bulk update custom inventory items on one or more managed nodes. The request adds an inventory item, if it doesn't already exist, or updates an inventory item, if it does exist. */
export const makePutInventory = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(putInventoryOperation()),
  );

/** Create or update a parameter in Parameter Store. */
export const makePutParameter = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(putParameterOperation()),
  );

/** Creates or updates a Systems Manager resource policy. A resource policy helps you to define the IAM entity (for example, an Amazon Web Services account) that can manage your Systems Manager resources. The following resources support Systems Manager resource policies. */
export const makePutResourcePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(putResourcePolicyOperation()),
  );

/** Defines the default patch baseline for the relevant operating system. */
export const makeRegisterDefaultPatchBaseline = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(registerDefaultPatchBaselineOperation()),
  );

/** Registers a patch baseline for a patch group. */
export const makeRegisterPatchBaselineForPatchGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(
      registerPatchBaselineForPatchGroupOperation(),
    ),
  );

/** Registers a target with a maintenance window. */
export const makeRegisterTargetWithMaintenanceWindow = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(
      registerTargetWithMaintenanceWindowOperation(),
    ),
  );

/** Adds a new task to a maintenance window. */
export const makeRegisterTaskWithMaintenanceWindow = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(registerTaskWithMaintenanceWindowOperation()),
  );

/** Removes tag keys from the specified resource. Success means AWS accepted the request. */
export const makeRemoveTagsFromResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(removeTagsFromResourceOperation()),
  );

/** ServiceSetting is an account-level setting for an Amazon Web Services service. This setting defines how a user interacts with or uses a service or a feature of a service. For example, if an Amazon Web Services service charges money to the account based on feature or service usage, then the Amazon Web Services service team might create a default setting of "false". This means the user can't use this feature unless they change the setting to "true" and intentionally opt in for a paid feature. */
export const makeResetServiceSetting = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(resetServiceSettingOperation()),
  );

/** Reconnects a session to a managed node after it has been disconnected. Connections can be resumed for disconnected sessions, but not terminated sessions. */
export const makeResumeSession = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(resumeSessionOperation()),
  );

/** Sends a signal to an Automation execution to change the current behavior or status of the execution. Success means AWS accepted the request. */
export const makeSendAutomationSignal = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(sendAutomationSignalOperation()),
  );

/** Runs commands on one or more managed nodes. */
export const makeSendCommand = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(sendCommandOperation()),
  );

/** Starts the workflow for just-in-time node access sessions. */
export const makeStartAccessRequest = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(startAccessRequestOperation()),
  );

/** Runs an association immediately and only one time. This operation can be helpful when troubleshooting associations. Success means AWS accepted the request. */
export const makeStartAssociationsOnce = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(startAssociationsOnceOperation()),
  );

/** Initiates execution of an Automation runbook. */
export const makeStartAutomationExecution = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(startAutomationExecutionOperation()),
  );

/** Amazon Web Services Systems Manager Change Manager is no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services Systems Manager Change Manager availability change. */
export const makeStartChangeRequestExecution = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(startChangeRequestExecutionOperation()),
  );

/** Initiates the process of creating a preview showing the effects that running a specified Automation runbook would have on the targeted resources. */
export const makeStartExecutionPreview = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(startExecutionPreviewOperation()),
  );

/** Initiates a connection to a target (for example, a managed node) for a Session Manager session. Returns a URL and token that can be used to open a WebSocket connection for sending input and receiving outputs. */
export const makeStartSession = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(startSessionOperation()),
  );

/** Stop an Automation that is currently running. Success means AWS accepted the request. */
export const makeStopAutomationExecution = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(stopAutomationExecutionOperation()),
  );

/** Permanently ends a session and closes the data connection between the Session Manager client and SSM Agent on the managed node. A terminated session can't be resumed. */
export const makeTerminateSession = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(terminateSessionOperation()),
  );

/** Remove a label or labels from a parameter. */
export const makeUnlabelParameterVersion = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(unlabelParameterVersionOperation()),
  );

/** Updates an association. You can update the association name and version, the document version, schedule, parameters, and Amazon Simple Storage Service (Amazon S3) output. When you call UpdateAssociation, the system removes all optional parameters from the request and overwrites the association with null values for those parameters. This is by design. You must specify all optional parameters in the call, even if you are not changing the parameters. This includes the Name parameter. Before calling this API action, we recommend that you call the DescribeAssociation API operation and make a note of all optional parameters required for your UpdateAssociation call. */
export const makeUpdateAssociation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(updateAssociationOperation()),
  );

/** Updates the status of the Amazon Web Services Systems Manager document (SSM document) associated with the specified managed node. */
export const makeUpdateAssociationStatus = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(updateAssociationStatusOperation()),
  );

/** Updates an existing cloud connector with new configuration details. */
export const makeUpdateCloudConnector = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(updateCloudConnectorOperation()),
  );

/** Updates one or more values for an SSM document. */
export const makeUpdateDocument = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(updateDocumentOperation()),
  );

/** Set the default version of a document. */
export const makeUpdateDocumentDefaultVersion = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(updateDocumentDefaultVersionOperation()),
  );

/** Amazon Web Services Systems Manager Change Manager is no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services Systems Manager Change Manager availability change. Success means AWS accepted the request. */
export const makeUpdateDocumentMetadata = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(updateDocumentMetadataOperation()),
  );

/** Updates an existing maintenance window. Only specified parameters are modified. */
export const makeUpdateMaintenanceWindow = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(updateMaintenanceWindowOperation()),
  );

/** Modifies the target of an existing maintenance window. You can change the following: */
export const makeUpdateMaintenanceWindowTarget = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(updateMaintenanceWindowTargetOperation()),
  );

/** Modifies a task assigned to a maintenance window. You can't change the task type, but you can change the following values: */
export const makeUpdateMaintenanceWindowTask = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(updateMaintenanceWindowTaskOperation()),
  );

/** Changes the Identity and Access Management (IAM) role that is assigned to the on-premises server, edge device, or virtual machines (VM). IAM roles are first assigned to these hybrid nodes during the activation process. For more information, see CreateActivation. Success means AWS accepted the request. */
export const makeUpdateManagedInstanceRole = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(updateManagedInstanceRoleOperation()),
  );

/** Edit or change an OpsItem. You must have permission in Identity and Access Management (IAM) to update an OpsItem. For more information, see Set up OpsCenter in the Amazon Web Services Systems Manager User Guide. Success means AWS accepted the request. */
export const makeUpdateOpsItem = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(updateOpsItemOperation()),
  );

/** Amazon Web Services Systems Manager calls this API operation when you edit OpsMetadata in Application Manager. */
export const makeUpdateOpsMetadata = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(updateOpsMetadataOperation()),
  );

/** Modifies an existing patch baseline. Fields not specified in the request are left unchanged. */
export const makeUpdatePatchBaseline = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(updatePatchBaselineOperation()),
  );

/** Update a resource data sync. After you create a resource data sync for a Region, you can't change the account options for that sync. For example, if you create a sync in the us-east-2 (Ohio) Region and you choose the Include only the current account option, you can't edit that sync later and choose the Include all accounts from my Organizations configuration option. Instead, you must delete the first resource data sync, and create a new one. Success means AWS accepted the request. */
export const makeUpdateResourceDataSync = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(updateResourceDataSyncOperation()),
  );

/** ServiceSetting is an account-level setting for an Amazon Web Services service. This setting defines how a user interacts with or uses a service or a feature of a service. For example, if an Amazon Web Services service charges money to the account based on feature or service usage, then the Amazon Web Services service team might create a default setting of "false". This means the user can't use this feature unless they change the setting to "true" and intentionally opt in for a paid feature. Success means AWS accepted the request. */
export const makeUpdateServiceSetting = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(updateServiceSettingOperation()),
  );

/** Validates the configuration and connectivity of a cloud connector. This call returns one page. Use validateCloudConnectorPages to read subsequent pages. */
export const makeValidateCloudConnector = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(ssmService)(validateCloudConnectorOperation()),
  );

/** The makeSSMClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSSMClient = /* @__PURE__ */ FxEffect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(ssmService);
  const bindOperationPages = aws.bindOperationPages(ssmService);
  const describeActivationsOperationDefinition = describeActivationsOperation();
  const describeAssociationExecutionTargetsOperationDefinition =
    describeAssociationExecutionTargetsOperation();
  const describeAssociationExecutionsOperationDefinition =
    describeAssociationExecutionsOperation();
  const describeAutomationExecutionsOperationDefinition =
    describeAutomationExecutionsOperation();
  const describeAutomationStepExecutionsOperationDefinition =
    describeAutomationStepExecutionsOperation();
  const describeAvailablePatchesOperationDefinition =
    describeAvailablePatchesOperation();
  const describeEffectiveInstanceAssociationsOperationDefinition =
    describeEffectiveInstanceAssociationsOperation();
  const describeEffectivePatchesForPatchBaselineOperationDefinition =
    describeEffectivePatchesForPatchBaselineOperation();
  const describeInstanceAssociationsStatusOperationDefinition =
    describeInstanceAssociationsStatusOperation();
  const describeInstanceInformationOperationDefinition =
    describeInstanceInformationOperation();
  const describeInstancePatchStatesOperationDefinition =
    describeInstancePatchStatesOperation();
  const describeInstancePatchStatesForPatchGroupOperationDefinition =
    describeInstancePatchStatesForPatchGroupOperation();
  const describeInstancePatchesOperationDefinition =
    describeInstancePatchesOperation();
  const describeInstancePropertiesOperationDefinition =
    describeInstancePropertiesOperation();
  const describeInventoryDeletionsOperationDefinition =
    describeInventoryDeletionsOperation();
  const describeMaintenanceWindowExecutionTaskInvocationsOperationDefinition =
    describeMaintenanceWindowExecutionTaskInvocationsOperation();
  const describeMaintenanceWindowExecutionTasksOperationDefinition =
    describeMaintenanceWindowExecutionTasksOperation();
  const describeMaintenanceWindowExecutionsOperationDefinition =
    describeMaintenanceWindowExecutionsOperation();
  const describeMaintenanceWindowScheduleOperationDefinition =
    describeMaintenanceWindowScheduleOperation();
  const describeMaintenanceWindowTargetsOperationDefinition =
    describeMaintenanceWindowTargetsOperation();
  const describeMaintenanceWindowTasksOperationDefinition =
    describeMaintenanceWindowTasksOperation();
  const describeMaintenanceWindowsOperationDefinition =
    describeMaintenanceWindowsOperation();
  const describeMaintenanceWindowsForTargetOperationDefinition =
    describeMaintenanceWindowsForTargetOperation();
  const describeOpsItemsOperationDefinition = describeOpsItemsOperation();
  const describeParametersOperationDefinition = describeParametersOperation();
  const describePatchBaselinesOperationDefinition =
    describePatchBaselinesOperation();
  const describePatchGroupsOperationDefinition = describePatchGroupsOperation();
  const describePatchPropertiesOperationDefinition =
    describePatchPropertiesOperation();
  const describeSessionsOperationDefinition = describeSessionsOperation();
  const getInventoryOperationDefinition = getInventoryOperation();
  const getInventorySchemaOperationDefinition = getInventorySchemaOperation();
  const getOpsSummaryOperationDefinition = getOpsSummaryOperation();
  const getParameterHistoryOperationDefinition = getParameterHistoryOperation();
  const getParametersByPathOperationDefinition = getParametersByPathOperation();
  const getResourcePoliciesOperationDefinition = getResourcePoliciesOperation();
  const listAssociationVersionsOperationDefinition =
    listAssociationVersionsOperation();
  const listAssociationsOperationDefinition = listAssociationsOperation();
  const listCloudConnectorsOperationDefinition = listCloudConnectorsOperation();
  const listCommandInvocationsOperationDefinition =
    listCommandInvocationsOperation();
  const listCommandsOperationDefinition = listCommandsOperation();
  const listComplianceItemsOperationDefinition = listComplianceItemsOperation();
  const listComplianceSummariesOperationDefinition =
    listComplianceSummariesOperation();
  const listDocumentVersionsOperationDefinition =
    listDocumentVersionsOperation();
  const listDocumentsOperationDefinition = listDocumentsOperation();
  const listNodesOperationDefinition = listNodesOperation();
  const listNodesSummaryOperationDefinition = listNodesSummaryOperation();
  const listOpsItemEventsOperationDefinition = listOpsItemEventsOperation();
  const listOpsItemRelatedItemsOperationDefinition =
    listOpsItemRelatedItemsOperation();
  const listOpsMetadataOperationDefinition = listOpsMetadataOperation();
  const listResourceComplianceSummariesOperationDefinition =
    listResourceComplianceSummariesOperation();
  const listResourceDataSyncOperationDefinition =
    listResourceDataSyncOperation();
  const validateCloudConnectorOperationDefinition =
    validateCloudConnectorOperation();
  return {
    /** Adds or overwrites one or more tags for the specified resource. Tags are metadata that you can assign to your automations, documents, managed nodes, maintenance windows, Parameter Store parameters, and patch baselines. Tags enable you to categorize your resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. For example, you could define a set of tags for your account's managed nodes that helps you track each node's owner and stack level. For example: Success means AWS accepted the request. */
    addTagsToResource: bindOperation(addTagsToResourceOperation()),
    /** Associates a related item to a Systems Manager OpsCenter OpsItem. For example, you can associate an Incident Manager incident or analysis with an OpsItem. Incident Manager and OpsCenter are tools in Amazon Web Services Systems Manager. */
    associateOpsItemRelatedItem: bindOperation(
      associateOpsItemRelatedItemOperation(),
    ),
    /** Attempts to cancel the command specified by the Command ID. There is no guarantee that the command will be terminated and the underlying process stopped. Success means AWS accepted the request. */
    cancelCommand: bindOperation(cancelCommandOperation()),
    /** Stops a maintenance window execution that is already in progress and cancels any tasks in the window that haven't already starting running. Tasks already in progress will continue to completion. */
    cancelMaintenanceWindowExecution: bindOperation(
      cancelMaintenanceWindowExecutionOperation(),
    ),
    /** Generates an activation code and activation ID you can use to register your on-premises servers, edge devices, or virtual machine (VM) with Amazon Web Services Systems Manager. Registering these machines with Systems Manager makes it possible to manage them using Systems Manager tools. You use the activation code and ID when installing SSM Agent on machines in your hybrid environment. For more information about requirements for managing on-premises machines using Systems Manager, see Using Amazon Web Services Systems Manager in hybrid and multicloud environments in the Amazon Web Services Systems Manager User Guide. */
    createActivation: bindOperation(createActivationOperation()),
    /** A State Manager association defines the state that you want to maintain on your managed nodes. For example, an association can specify that anti-virus software must be installed and running on your managed nodes, or that certain ports must be closed. For static targets, the association specifies a schedule for when the configuration is reapplied. For dynamic targets, such as an Amazon Web Services resource group or an Amazon Web Services autoscaling group, State Manager, a tool in Amazon Web Services Systems Manager applies the configuration when new managed nodes are added to the group. The association also specifies actions to take when applying the configuration. For example, an association for anti-virus software might run once a day. If the software isn't installed, then State Manager installs it. If the software is installed, but the service isn't running, then the association might instruct State Manager to start the service. */
    createAssociation: bindOperation(createAssociationOperation()),
    /** Associates the specified Amazon Web Services Systems Manager document (SSM document) with the specified managed nodes or targets. */
    createAssociationBatch: bindOperation(createAssociationBatchOperation()),
    /** Creates a cloud connector that establishes a connection between Systems Manager and a third-party cloud environment. */
    createCloudConnector: bindOperation(createCloudConnectorOperation()),
    /** Creates a Amazon Web Services Systems Manager (SSM document). An SSM document defines the actions that Systems Manager performs on your managed nodes. For more information about SSM documents, including information about supported schemas, features, and syntax, see Amazon Web Services Systems Manager Documents in the Amazon Web Services Systems Manager User Guide. */
    createDocument: bindOperation(createDocumentOperation()),
    /** Creates a new maintenance window. */
    createMaintenanceWindow: bindOperation(createMaintenanceWindowOperation()),
    /** Creates a new OpsItem. You must have permission in Identity and Access Management (IAM) to create a new OpsItem. For more information, see Set up OpsCenter in the Amazon Web Services Systems Manager User Guide. */
    createOpsItem: bindOperation(createOpsItemOperation()),
    /** If you create a new application in Application Manager, Amazon Web Services Systems Manager calls this API operation to specify information about the new application, including the application type. */
    createOpsMetadata: bindOperation(createOpsMetadataOperation()),
    /** Creates a patch baseline. */
    createPatchBaseline: bindOperation(createPatchBaselineOperation()),
    /** A resource data sync helps you view data from multiple sources in a single location. Amazon Web Services Systems Manager offers two types of resource data sync: SyncToDestination and SyncFromSource. Success means AWS accepted the request. */
    createResourceDataSync: bindOperation(createResourceDataSyncOperation()),
    /** Deletes an activation. You aren't required to delete an activation. If you delete an activation, you can no longer use it to register additional managed nodes. Deleting an activation doesn't de-register managed nodes. You must manually de-register managed nodes. Success means AWS accepted the request. */
    deleteActivation: bindOperation(deleteActivationOperation()),
    /** Disassociates the specified Amazon Web Services Systems Manager document (SSM document) from the specified managed node. If you created the association by using the Targets parameter, then you must delete the association by using the association ID. Success means AWS accepted the request. */
    deleteAssociation: bindOperation(deleteAssociationOperation()),
    /** Deletes a cloud connector. */
    deleteCloudConnector: bindOperation(deleteCloudConnectorOperation()),
    /** Deletes the Amazon Web Services Systems Manager document (SSM document) and all managed node associations to the document. Success means AWS accepted the request. */
    deleteDocument: bindOperation(deleteDocumentOperation()),
    /** Delete a custom inventory type or the data associated with a custom Inventory type. Deleting a custom inventory type is also referred to as deleting a custom inventory schema. */
    deleteInventory: bindOperation(deleteInventoryOperation()),
    /** Deletes a maintenance window. */
    deleteMaintenanceWindow: bindOperation(deleteMaintenanceWindowOperation()),
    /** Delete an OpsItem. You must have permission in Identity and Access Management (IAM) to delete an OpsItem. Success means AWS accepted the request. */
    deleteOpsItem: bindOperation(deleteOpsItemOperation()),
    /** Delete OpsMetadata related to an application. Success means AWS accepted the request. */
    deleteOpsMetadata: bindOperation(deleteOpsMetadataOperation()),
    /** Delete a parameter from the system. After deleting a parameter, wait for at least 30 seconds to create a parameter with the same name. Success means AWS accepted the request. */
    deleteParameter: bindOperation(deleteParameterOperation()),
    /** Delete a list of parameters. After deleting a parameter, wait for at least 30 seconds to create a parameter with the same name. */
    deleteParameters: bindOperation(deleteParametersOperation()),
    /** Deletes a patch baseline. */
    deletePatchBaseline: bindOperation(deletePatchBaselineOperation()),
    /** Deletes a resource data sync configuration. After the configuration is deleted, changes to data on managed nodes are no longer synced to or from the target. Deleting a sync configuration doesn't delete data. Success means AWS accepted the request. */
    deleteResourceDataSync: bindOperation(deleteResourceDataSyncOperation()),
    /** Deletes a Systems Manager resource policy. A resource policy helps you to define the IAM entity (for example, an Amazon Web Services account) that can manage your Systems Manager resources. The following resources support Systems Manager resource policies. Success means AWS accepted the request. */
    deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
    /** Removes the server or virtual machine from the list of registered servers. Success means AWS accepted the request. */
    deregisterManagedInstance: bindOperation(
      deregisterManagedInstanceOperation(),
    ),
    /** Removes a patch group from a patch baseline. */
    deregisterPatchBaselineForPatchGroup: bindOperation(
      deregisterPatchBaselineForPatchGroupOperation(),
    ),
    /** Removes a target from a maintenance window. */
    deregisterTargetFromMaintenanceWindow: bindOperation(
      deregisterTargetFromMaintenanceWindowOperation(),
    ),
    /** Removes a task from a maintenance window. */
    deregisterTaskFromMaintenanceWindow: bindOperation(
      deregisterTaskFromMaintenanceWindowOperation(),
    ),
    /** Describes details about the activation, such as the date and time the activation was created, its expiration date, the Identity and Access Management (IAM) role assigned to the managed nodes in the activation, and the number of nodes registered by using this activation. This call returns one page. Use describeActivationsPages to read subsequent pages. */
    describeActivations: bindOperation(describeActivationsOperationDefinition),
    /** Describes the association for the specified target or managed node. If you created the association by using the Targets parameter, then you must retrieve the association by using the association ID. */
    describeAssociation: bindOperation(describeAssociationOperation()),
    /** Views information about a specific execution of a specific association. This call returns one page. Use describeAssociationExecutionTargetsPages to read subsequent pages. */
    describeAssociationExecutionTargets: bindOperation(
      describeAssociationExecutionTargetsOperationDefinition,
    ),
    /** Views all executions for a specific association ID. This call returns one page. Use describeAssociationExecutionsPages to read subsequent pages. */
    describeAssociationExecutions: bindOperation(
      describeAssociationExecutionsOperationDefinition,
    ),
    /** Provides details about all active and terminated Automation executions. This call returns one page. Use describeAutomationExecutionsPages to read subsequent pages. */
    describeAutomationExecutions: bindOperation(
      describeAutomationExecutionsOperationDefinition,
    ),
    /** Information about all active and terminated step executions in an Automation workflow. This call returns one page. Use describeAutomationStepExecutionsPages to read subsequent pages. */
    describeAutomationStepExecutions: bindOperation(
      describeAutomationStepExecutionsOperationDefinition,
    ),
    /** Lists all patches eligible to be included in a patch baseline. This call returns one page. Use describeAvailablePatchesPages to read subsequent pages. */
    describeAvailablePatches: bindOperation(
      describeAvailablePatchesOperationDefinition,
    ),
    /** Describes the specified Amazon Web Services Systems Manager document (SSM document). */
    describeDocument: bindOperation(describeDocumentOperation()),
    /** Describes the permissions for a Amazon Web Services Systems Manager document (SSM document). If you created the document, you are the owner. If a document is shared, it can either be shared privately (by specifying a user's Amazon Web Services account ID) or publicly (All). */
    describeDocumentPermission: bindOperation(
      describeDocumentPermissionOperation(),
    ),
    /** All associations for the managed nodes. This call returns one page. Use describeEffectiveInstanceAssociationsPages to read subsequent pages. */
    describeEffectiveInstanceAssociations: bindOperation(
      describeEffectiveInstanceAssociationsOperationDefinition,
    ),
    /** Retrieves the current effective patches (the patch and the approval state) for the specified patch baseline. Applies to patch baselines for Windows only. This call returns one page. Use describeEffectivePatchesForPatchBaselinePages to read subsequent pages. */
    describeEffectivePatchesForPatchBaseline: bindOperation(
      describeEffectivePatchesForPatchBaselineOperationDefinition,
    ),
    /** The status of the associations for the managed nodes. This call returns one page. Use describeInstanceAssociationsStatusPages to read subsequent pages. */
    describeInstanceAssociationsStatus: bindOperation(
      describeInstanceAssociationsStatusOperationDefinition,
    ),
    /** Provides information about one or more of your managed nodes, including the operating system platform, SSM Agent version, association status, and IP address. This operation does not return information for nodes that are either Stopped or Terminated. This call returns one page. Use describeInstanceInformationPages to read subsequent pages. */
    describeInstanceInformation: bindOperation(
      describeInstanceInformationOperationDefinition,
    ),
    /** Retrieves the high-level patch state of one or more managed nodes. This call returns one page. Use describeInstancePatchStatesPages to read subsequent pages. */
    describeInstancePatchStates: bindOperation(
      describeInstancePatchStatesOperationDefinition,
    ),
    /** Retrieves the high-level patch state for the managed nodes in the specified patch group. This call returns one page. Use describeInstancePatchStatesForPatchGroupPages to read subsequent pages. */
    describeInstancePatchStatesForPatchGroup: bindOperation(
      describeInstancePatchStatesForPatchGroupOperationDefinition,
    ),
    /** Retrieves information about the patches on the specified managed node and their state relative to the patch baseline being used for the node. This call returns one page. Use describeInstancePatchesPages to read subsequent pages. */
    describeInstancePatches: bindOperation(
      describeInstancePatchesOperationDefinition,
    ),
    /** An API operation used by the Systems Manager console to display information about Systems Manager managed nodes. This call returns one page. Use describeInstancePropertiesPages to read subsequent pages. */
    describeInstanceProperties: bindOperation(
      describeInstancePropertiesOperationDefinition,
    ),
    /** Describes a specific delete inventory operation. This call returns one page. Use describeInventoryDeletionsPages to read subsequent pages. */
    describeInventoryDeletions: bindOperation(
      describeInventoryDeletionsOperationDefinition,
    ),
    /** Retrieves the individual task executions (one per target) for a particular task run as part of a maintenance window execution. This call returns one page. Use describeMaintenanceWindowExecutionTaskInvocationsPages to read subsequent pages. */
    describeMaintenanceWindowExecutionTaskInvocations: bindOperation(
      describeMaintenanceWindowExecutionTaskInvocationsOperationDefinition,
    ),
    /** For a given maintenance window execution, lists the tasks that were run. This call returns one page. Use describeMaintenanceWindowExecutionTasksPages to read subsequent pages. */
    describeMaintenanceWindowExecutionTasks: bindOperation(
      describeMaintenanceWindowExecutionTasksOperationDefinition,
    ),
    /** Lists the executions of a maintenance window. This includes information about when the maintenance window was scheduled to be active, and information about tasks registered and run with the maintenance window. This call returns one page. Use describeMaintenanceWindowExecutionsPages to read subsequent pages. */
    describeMaintenanceWindowExecutions: bindOperation(
      describeMaintenanceWindowExecutionsOperationDefinition,
    ),
    /** Retrieves information about upcoming executions of a maintenance window. This call returns one page. Use describeMaintenanceWindowSchedulePages to read subsequent pages. */
    describeMaintenanceWindowSchedule: bindOperation(
      describeMaintenanceWindowScheduleOperationDefinition,
    ),
    /** Lists the targets registered with the maintenance window. This call returns one page. Use describeMaintenanceWindowTargetsPages to read subsequent pages. */
    describeMaintenanceWindowTargets: bindOperation(
      describeMaintenanceWindowTargetsOperationDefinition,
    ),
    /** Lists the tasks in a maintenance window. This call returns one page. Use describeMaintenanceWindowTasksPages to read subsequent pages. */
    describeMaintenanceWindowTasks: bindOperation(
      describeMaintenanceWindowTasksOperationDefinition,
    ),
    /** Retrieves the maintenance windows in an Amazon Web Services account. This call returns one page. Use describeMaintenanceWindowsPages to read subsequent pages. */
    describeMaintenanceWindows: bindOperation(
      describeMaintenanceWindowsOperationDefinition,
    ),
    /** Retrieves information about the maintenance window targets or tasks that a managed node is associated with. This call returns one page. Use describeMaintenanceWindowsForTargetPages to read subsequent pages. */
    describeMaintenanceWindowsForTarget: bindOperation(
      describeMaintenanceWindowsForTargetOperationDefinition,
    ),
    /** Query a set of OpsItems. You must have permission in Identity and Access Management (IAM) to query a list of OpsItems. For more information, see Set up OpsCenter in the Amazon Web Services Systems Manager User Guide. This call returns one page. Use describeOpsItemsPages to read subsequent pages. */
    describeOpsItems: bindOperation(describeOpsItemsOperationDefinition),
    /** Lists the parameters in your Amazon Web Services account or the parameters shared with you when you enable the Shared option. This call returns one page. Use describeParametersPages to read subsequent pages. */
    describeParameters: bindOperation(describeParametersOperationDefinition),
    /** Lists the patch baselines in your Amazon Web Services account. This call returns one page. Use describePatchBaselinesPages to read subsequent pages. */
    describePatchBaselines: bindOperation(
      describePatchBaselinesOperationDefinition,
    ),
    /** Returns high-level aggregated patch compliance state information for a patch group. */
    describePatchGroupState: bindOperation(describePatchGroupStateOperation()),
    /** Lists all patch groups that have been registered with patch baselines. This call returns one page. Use describePatchGroupsPages to read subsequent pages. */
    describePatchGroups: bindOperation(describePatchGroupsOperationDefinition),
    /** Lists the properties of available patches organized by product, product family, classification, severity, and other properties of available patches. You can use the reported properties in the filters you specify in requests for operations such as CreatePatchBaseline, UpdatePatchBaseline, DescribeAvailablePatches, and DescribePatchBaselines. This call returns one page. Use describePatchPropertiesPages to read subsequent pages. */
    describePatchProperties: bindOperation(
      describePatchPropertiesOperationDefinition,
    ),
    /** Retrieves a list of all active sessions (both connected and disconnected) or terminated sessions from the past 30 days. This call returns one page. Use describeSessionsPages to read subsequent pages. */
    describeSessions: bindOperation(describeSessionsOperationDefinition),
    /** Deletes the association between an OpsItem and a related item. For example, this API operation can delete an Incident Manager incident from an OpsItem. Incident Manager is a tool in Amazon Web Services Systems Manager. Success means AWS accepted the request. */
    disassociateOpsItemRelatedItem: bindOperation(
      disassociateOpsItemRelatedItemOperation(),
    ),
    /** Returns a credentials set to be used with just-in-time node access. */
    getAccessToken: bindOperation(getAccessTokenOperation()),
    /** Get detailed information about a particular Automation execution. */
    getAutomationExecution: bindOperation(getAutomationExecutionOperation()),
    /** Gets the state of a Amazon Web Services Systems Manager change calendar at the current time or a specified time. If you specify a time, GetCalendarState returns the state of the calendar at that specific time, and returns the next time that the change calendar state will transition. If you don't specify a time, GetCalendarState uses the current time. Change Calendar entries have two possible states: OPEN or CLOSED. */
    getCalendarState: bindOperation(getCalendarStateOperation()),
    /** Returns detailed information about a cloud connector. */
    getCloudConnector: bindOperation(getCloudConnectorOperation()),
    /** Returns detailed information about command execution for an invocation or plugin. The Run Command API follows an eventual consistency model, due to the distributed nature of the system supporting the API. This means that the result of an API command you run that affects your resources might not be immediately visible to all subsequent commands you run. You should keep this in mind when you carry out an API command that immediately follows a previous API command. */
    getCommandInvocation: bindOperation(getCommandInvocationOperation()),
    /** Retrieves the Session Manager connection status for a managed node to determine whether it is running and ready to receive Session Manager connections. */
    getConnectionStatus: bindOperation(getConnectionStatusOperation()),
    /** Retrieves the default patch baseline. Amazon Web Services Systems Manager supports creating multiple default patch baselines. For example, you can create a default patch baseline for each operating system. */
    getDefaultPatchBaseline: bindOperation(getDefaultPatchBaselineOperation()),
    /** Retrieves the current snapshot for the patch baseline the managed node uses. This API is primarily used by the AWS-RunPatchBaseline Systems Manager document (SSM document). */
    getDeployablePatchSnapshotForInstance: bindOperation(
      getDeployablePatchSnapshotForInstanceOperation(),
    ),
    /** Gets the contents of the specified Amazon Web Services Systems Manager document (SSM document). */
    getDocument: bindOperation(getDocumentOperation()),
    /** Initiates the process of retrieving an existing preview that shows the effects that running a specified Automation runbook would have on the targeted resources. */
    getExecutionPreview: bindOperation(getExecutionPreviewOperation()),
    /** Query inventory information. This includes managed node status, such as Stopped or Terminated. This call returns one page. Use getInventoryPages to read subsequent pages. */
    getInventory: bindOperation(getInventoryOperationDefinition),
    /** Return a list of inventory type names for the account, or return a list of attribute names for a specific Inventory item type. This call returns one page. Use getInventorySchemaPages to read subsequent pages. */
    getInventorySchema: bindOperation(getInventorySchemaOperationDefinition),
    /** Retrieves a maintenance window. */
    getMaintenanceWindow: bindOperation(getMaintenanceWindowOperation()),
    /** Retrieves details about a specific a maintenance window execution. */
    getMaintenanceWindowExecution: bindOperation(
      getMaintenanceWindowExecutionOperation(),
    ),
    /** Retrieves the details about a specific task run as part of a maintenance window execution. */
    getMaintenanceWindowExecutionTask: bindOperation(
      getMaintenanceWindowExecutionTaskOperation(),
    ),
    /** Retrieves information about a specific task running on a specific target. */
    getMaintenanceWindowExecutionTaskInvocation: bindOperation(
      getMaintenanceWindowExecutionTaskInvocationOperation(),
    ),
    /** Retrieves the details of a maintenance window task. */
    getMaintenanceWindowTask: bindOperation(
      getMaintenanceWindowTaskOperation(),
    ),
    /** Get information about an OpsItem by using the ID. You must have permission in Identity and Access Management (IAM) to view information about an OpsItem. For more information, see Set up OpsCenter in the Amazon Web Services Systems Manager User Guide. */
    getOpsItem: bindOperation(getOpsItemOperation()),
    /** View operational metadata related to an application in Application Manager. */
    getOpsMetadata: bindOperation(getOpsMetadataOperation()),
    /** View a summary of operations metadata (OpsData) based on specified filters and aggregators. OpsData can include information about Amazon Web Services Systems Manager OpsCenter operational workitems (OpsItems) as well as information about any Amazon Web Services resource or service configured to report OpsData to Amazon Web Services Systems Manager Explorer. This call returns one page. Use getOpsSummaryPages to read subsequent pages. */
    getOpsSummary: bindOperation(getOpsSummaryOperationDefinition),
    /** Get information about a single parameter by specifying the parameter name. */
    getParameter: bindOperation(getParameterOperation()),
    /** Retrieves the history of all changes to a parameter. This call returns one page. Use getParameterHistoryPages to read subsequent pages. */
    getParameterHistory: bindOperation(getParameterHistoryOperationDefinition),
    /** Get information about one or more parameters by specifying multiple parameter names. */
    getParameters: bindOperation(getParametersOperation()),
    /** Retrieve information about one or more parameters under a specified level in a hierarchy. This call returns one page. Use getParametersByPathPages to read subsequent pages. */
    getParametersByPath: bindOperation(getParametersByPathOperationDefinition),
    /** Retrieves information about a patch baseline. */
    getPatchBaseline: bindOperation(getPatchBaselineOperation()),
    /** Retrieves the patch baseline that should be used for the specified patch group. */
    getPatchBaselineForPatchGroup: bindOperation(
      getPatchBaselineForPatchGroupOperation(),
    ),
    /** Returns an array of the Policy object. This call returns one page. Use getResourcePoliciesPages to read subsequent pages. */
    getResourcePolicies: bindOperation(getResourcePoliciesOperationDefinition),
    /** ServiceSetting is an account-level setting for an Amazon Web Services service. This setting defines how a user interacts with or uses a service or a feature of a service. For example, if an Amazon Web Services service charges money to the account based on feature or service usage, then the Amazon Web Services service team might create a default setting of false. This means the user can't use this feature unless they change the setting to true and intentionally opt in for a paid feature. */
    getServiceSetting: bindOperation(getServiceSettingOperation()),
    /** A parameter label is a user-defined alias to help you manage different versions of a parameter. When you modify a parameter, Amazon Web Services Systems Manager automatically saves a new version and increments the version number by one. A label can help you remember the purpose of a parameter when there are multiple versions. */
    labelParameterVersion: bindOperation(labelParameterVersionOperation()),
    /** Retrieves all versions of an association for a specific association ID. This call returns one page. Use listAssociationVersionsPages to read subsequent pages. */
    listAssociationVersions: bindOperation(
      listAssociationVersionsOperationDefinition,
    ),
    /** Returns all State Manager associations in the current Amazon Web Services account and Amazon Web Services Region. You can limit the results to a specific State Manager association document or managed node by specifying a filter. State Manager is a tool in Amazon Web Services Systems Manager. This call returns one page. Use listAssociationsPages to read subsequent pages. */
    listAssociations: bindOperation(listAssociationsOperationDefinition),
    /** Returns a list of cloud connectors in the current Amazon Web Services account and Amazon Web Services Region. This call returns one page. Use listCloudConnectorsPages to read subsequent pages. */
    listCloudConnectors: bindOperation(listCloudConnectorsOperationDefinition),
    /** An invocation is copy of a command sent to a specific managed node. A command can apply to one or more managed nodes. A command invocation applies to one managed node. For example, if a user runs SendCommand against three managed nodes, then a command invocation is created for each requested managed node ID. ListCommandInvocations provide status about command execution. This call returns one page. Use listCommandInvocationsPages to read subsequent pages. */
    listCommandInvocations: bindOperation(
      listCommandInvocationsOperationDefinition,
    ),
    /** Lists the commands requested by users of the Amazon Web Services account. This call returns one page. Use listCommandsPages to read subsequent pages. */
    listCommands: bindOperation(listCommandsOperationDefinition),
    /** For a specified resource ID, this API operation returns a list of compliance statuses for different resource types. Currently, you can only specify one resource ID per call. List results depend on the criteria specified in the filter. This call returns one page. Use listComplianceItemsPages to read subsequent pages. */
    listComplianceItems: bindOperation(listComplianceItemsOperationDefinition),
    /** Returns a summary count of compliant and non-compliant resources for a compliance type. For example, this call can return State Manager associations, patches, or custom compliance types according to the filter criteria that you specify. This call returns one page. Use listComplianceSummariesPages to read subsequent pages. */
    listComplianceSummaries: bindOperation(
      listComplianceSummariesOperationDefinition,
    ),
    /** Amazon Web Services Systems Manager Change Manager is no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services Systems Manager Change Manager availability change. */
    listDocumentMetadataHistory: bindOperation(
      listDocumentMetadataHistoryOperation(),
    ),
    /** List all versions for a document. This call returns one page. Use listDocumentVersionsPages to read subsequent pages. */
    listDocumentVersions: bindOperation(
      listDocumentVersionsOperationDefinition,
    ),
    /** Returns all Systems Manager (SSM) documents in the current Amazon Web Services account and Amazon Web Services Region. You can limit the results of this request by using a filter. This call returns one page. Use listDocumentsPages to read subsequent pages. */
    listDocuments: bindOperation(listDocumentsOperationDefinition),
    /** A list of inventory items returned by the request. */
    listInventoryEntries: bindOperation(listInventoryEntriesOperation()),
    /** Takes in filters and returns a list of managed nodes matching the filter criteria. This call returns one page. Use listNodesPages to read subsequent pages. */
    listNodes: bindOperation(listNodesOperationDefinition),
    /** Generates a summary of managed instance/node metadata based on the filters and aggregators you specify. Results are grouped by the input aggregator you specify. This call returns one page. Use listNodesSummaryPages to read subsequent pages. */
    listNodesSummary: bindOperation(listNodesSummaryOperationDefinition),
    /** Returns a list of all OpsItem events in the current Amazon Web Services Region and Amazon Web Services account. You can limit the results to events associated with specific OpsItems by specifying a filter. This call returns one page. Use listOpsItemEventsPages to read subsequent pages. */
    listOpsItemEvents: bindOperation(listOpsItemEventsOperationDefinition),
    /** Lists all related-item resources associated with a Systems Manager OpsCenter OpsItem. OpsCenter is a tool in Amazon Web Services Systems Manager. This call returns one page. Use listOpsItemRelatedItemsPages to read subsequent pages. */
    listOpsItemRelatedItems: bindOperation(
      listOpsItemRelatedItemsOperationDefinition,
    ),
    /** Amazon Web Services Systems Manager calls this API operation when displaying all Application Manager OpsMetadata objects or blobs. This call returns one page. Use listOpsMetadataPages to read subsequent pages. */
    listOpsMetadata: bindOperation(listOpsMetadataOperationDefinition),
    /** Returns a resource-level summary count. The summary includes information about compliant and non-compliant statuses and detailed compliance-item severity counts, according to the filter criteria you specify. This call returns one page. Use listResourceComplianceSummariesPages to read subsequent pages. */
    listResourceComplianceSummaries: bindOperation(
      listResourceComplianceSummariesOperationDefinition,
    ),
    /** Lists your resource data sync configurations. Includes information about the last time a sync attempted to start, the last sync status, and the last time a sync successfully completed. This call returns one page. Use listResourceDataSyncPages to read subsequent pages. */
    listResourceDataSync: bindOperation(
      listResourceDataSyncOperationDefinition,
    ),
    /** Returns a list of the tags assigned to the specified resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Shares a Amazon Web Services Systems Manager document (SSM document)publicly or privately. If you share a document privately, you must specify the Amazon Web Services user IDs for those people who can use the document. If you share a document publicly, you must specify All as the account ID. Success means AWS accepted the request. */
    modifyDocumentPermission: bindOperation(
      modifyDocumentPermissionOperation(),
    ),
    /** Registers a compliance type and other compliance details on a designated resource. This operation lets you register custom compliance details with a resource. This call overwrites existing compliance information on the resource, so you must provide a full list of compliance items each time that you send the request. Success means AWS accepted the request. */
    putComplianceItems: bindOperation(putComplianceItemsOperation()),
    /** Bulk update custom inventory items on one or more managed nodes. The request adds an inventory item, if it doesn't already exist, or updates an inventory item, if it does exist. */
    putInventory: bindOperation(putInventoryOperation()),
    /** Create or update a parameter in Parameter Store. */
    putParameter: bindOperation(putParameterOperation()),
    /** Creates or updates a Systems Manager resource policy. A resource policy helps you to define the IAM entity (for example, an Amazon Web Services account) that can manage your Systems Manager resources. The following resources support Systems Manager resource policies. */
    putResourcePolicy: bindOperation(putResourcePolicyOperation()),
    /** Defines the default patch baseline for the relevant operating system. */
    registerDefaultPatchBaseline: bindOperation(
      registerDefaultPatchBaselineOperation(),
    ),
    /** Registers a patch baseline for a patch group. */
    registerPatchBaselineForPatchGroup: bindOperation(
      registerPatchBaselineForPatchGroupOperation(),
    ),
    /** Registers a target with a maintenance window. */
    registerTargetWithMaintenanceWindow: bindOperation(
      registerTargetWithMaintenanceWindowOperation(),
    ),
    /** Adds a new task to a maintenance window. */
    registerTaskWithMaintenanceWindow: bindOperation(
      registerTaskWithMaintenanceWindowOperation(),
    ),
    /** Removes tag keys from the specified resource. Success means AWS accepted the request. */
    removeTagsFromResource: bindOperation(removeTagsFromResourceOperation()),
    /** ServiceSetting is an account-level setting for an Amazon Web Services service. This setting defines how a user interacts with or uses a service or a feature of a service. For example, if an Amazon Web Services service charges money to the account based on feature or service usage, then the Amazon Web Services service team might create a default setting of "false". This means the user can't use this feature unless they change the setting to "true" and intentionally opt in for a paid feature. */
    resetServiceSetting: bindOperation(resetServiceSettingOperation()),
    /** Reconnects a session to a managed node after it has been disconnected. Connections can be resumed for disconnected sessions, but not terminated sessions. */
    resumeSession: bindOperation(resumeSessionOperation()),
    /** Sends a signal to an Automation execution to change the current behavior or status of the execution. Success means AWS accepted the request. */
    sendAutomationSignal: bindOperation(sendAutomationSignalOperation()),
    /** Runs commands on one or more managed nodes. */
    sendCommand: bindOperation(sendCommandOperation()),
    /** Starts the workflow for just-in-time node access sessions. */
    startAccessRequest: bindOperation(startAccessRequestOperation()),
    /** Runs an association immediately and only one time. This operation can be helpful when troubleshooting associations. Success means AWS accepted the request. */
    startAssociationsOnce: bindOperation(startAssociationsOnceOperation()),
    /** Initiates execution of an Automation runbook. */
    startAutomationExecution: bindOperation(
      startAutomationExecutionOperation(),
    ),
    /** Amazon Web Services Systems Manager Change Manager is no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services Systems Manager Change Manager availability change. */
    startChangeRequestExecution: bindOperation(
      startChangeRequestExecutionOperation(),
    ),
    /** Initiates the process of creating a preview showing the effects that running a specified Automation runbook would have on the targeted resources. */
    startExecutionPreview: bindOperation(startExecutionPreviewOperation()),
    /** Initiates a connection to a target (for example, a managed node) for a Session Manager session. Returns a URL and token that can be used to open a WebSocket connection for sending input and receiving outputs. */
    startSession: bindOperation(startSessionOperation()),
    /** Stop an Automation that is currently running. Success means AWS accepted the request. */
    stopAutomationExecution: bindOperation(stopAutomationExecutionOperation()),
    /** Permanently ends a session and closes the data connection between the Session Manager client and SSM Agent on the managed node. A terminated session can't be resumed. */
    terminateSession: bindOperation(terminateSessionOperation()),
    /** Remove a label or labels from a parameter. */
    unlabelParameterVersion: bindOperation(unlabelParameterVersionOperation()),
    /** Updates an association. You can update the association name and version, the document version, schedule, parameters, and Amazon Simple Storage Service (Amazon S3) output. When you call UpdateAssociation, the system removes all optional parameters from the request and overwrites the association with null values for those parameters. This is by design. You must specify all optional parameters in the call, even if you are not changing the parameters. This includes the Name parameter. Before calling this API action, we recommend that you call the DescribeAssociation API operation and make a note of all optional parameters required for your UpdateAssociation call. */
    updateAssociation: bindOperation(updateAssociationOperation()),
    /** Updates the status of the Amazon Web Services Systems Manager document (SSM document) associated with the specified managed node. */
    updateAssociationStatus: bindOperation(updateAssociationStatusOperation()),
    /** Updates an existing cloud connector with new configuration details. */
    updateCloudConnector: bindOperation(updateCloudConnectorOperation()),
    /** Updates one or more values for an SSM document. */
    updateDocument: bindOperation(updateDocumentOperation()),
    /** Set the default version of a document. */
    updateDocumentDefaultVersion: bindOperation(
      updateDocumentDefaultVersionOperation(),
    ),
    /** Amazon Web Services Systems Manager Change Manager is no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services Systems Manager Change Manager availability change. Success means AWS accepted the request. */
    updateDocumentMetadata: bindOperation(updateDocumentMetadataOperation()),
    /** Updates an existing maintenance window. Only specified parameters are modified. */
    updateMaintenanceWindow: bindOperation(updateMaintenanceWindowOperation()),
    /** Modifies the target of an existing maintenance window. You can change the following: */
    updateMaintenanceWindowTarget: bindOperation(
      updateMaintenanceWindowTargetOperation(),
    ),
    /** Modifies a task assigned to a maintenance window. You can't change the task type, but you can change the following values: */
    updateMaintenanceWindowTask: bindOperation(
      updateMaintenanceWindowTaskOperation(),
    ),
    /** Changes the Identity and Access Management (IAM) role that is assigned to the on-premises server, edge device, or virtual machines (VM). IAM roles are first assigned to these hybrid nodes during the activation process. For more information, see CreateActivation. Success means AWS accepted the request. */
    updateManagedInstanceRole: bindOperation(
      updateManagedInstanceRoleOperation(),
    ),
    /** Edit or change an OpsItem. You must have permission in Identity and Access Management (IAM) to update an OpsItem. For more information, see Set up OpsCenter in the Amazon Web Services Systems Manager User Guide. Success means AWS accepted the request. */
    updateOpsItem: bindOperation(updateOpsItemOperation()),
    /** Amazon Web Services Systems Manager calls this API operation when you edit OpsMetadata in Application Manager. */
    updateOpsMetadata: bindOperation(updateOpsMetadataOperation()),
    /** Modifies an existing patch baseline. Fields not specified in the request are left unchanged. */
    updatePatchBaseline: bindOperation(updatePatchBaselineOperation()),
    /** Update a resource data sync. After you create a resource data sync for a Region, you can't change the account options for that sync. For example, if you create a sync in the us-east-2 (Ohio) Region and you choose the Include only the current account option, you can't edit that sync later and choose the Include all accounts from my Organizations configuration option. Instead, you must delete the first resource data sync, and create a new one. Success means AWS accepted the request. */
    updateResourceDataSync: bindOperation(updateResourceDataSyncOperation()),
    /** ServiceSetting is an account-level setting for an Amazon Web Services service. This setting defines how a user interacts with or uses a service or a feature of a service. For example, if an Amazon Web Services service charges money to the account based on feature or service usage, then the Amazon Web Services service team might create a default setting of "false". This means the user can't use this feature unless they change the setting to "true" and intentionally opt in for a paid feature. Success means AWS accepted the request. */
    updateServiceSetting: bindOperation(updateServiceSettingOperation()),
    /** Validates the configuration and connectivity of a cloud connector. This call returns one page. Use validateCloudConnectorPages to read subsequent pages. */
    validateCloudConnector: bindOperation(
      validateCloudConnectorOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeActivationsPages: bindOperationPages(
      describeActivationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAssociationExecutionTargetsPages: bindOperationPages(
      describeAssociationExecutionTargetsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAssociationExecutionsPages: bindOperationPages(
      describeAssociationExecutionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAutomationExecutionsPages: bindOperationPages(
      describeAutomationExecutionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAutomationStepExecutionsPages: bindOperationPages(
      describeAutomationStepExecutionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAvailablePatchesPages: bindOperationPages(
      describeAvailablePatchesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeEffectiveInstanceAssociationsPages: bindOperationPages(
      describeEffectiveInstanceAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeEffectivePatchesForPatchBaselinePages: bindOperationPages(
      describeEffectivePatchesForPatchBaselineOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInstanceAssociationsStatusPages: bindOperationPages(
      describeInstanceAssociationsStatusOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInstanceInformationPages: bindOperationPages(
      describeInstanceInformationOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInstancePatchStatesPages: bindOperationPages(
      describeInstancePatchStatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInstancePatchStatesForPatchGroupPages: bindOperationPages(
      describeInstancePatchStatesForPatchGroupOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInstancePatchesPages: bindOperationPages(
      describeInstancePatchesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInstancePropertiesPages: bindOperationPages(
      describeInstancePropertiesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInventoryDeletionsPages: bindOperationPages(
      describeInventoryDeletionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeMaintenanceWindowExecutionTaskInvocationsPages: bindOperationPages(
      describeMaintenanceWindowExecutionTaskInvocationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeMaintenanceWindowExecutionTasksPages: bindOperationPages(
      describeMaintenanceWindowExecutionTasksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeMaintenanceWindowExecutionsPages: bindOperationPages(
      describeMaintenanceWindowExecutionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeMaintenanceWindowSchedulePages: bindOperationPages(
      describeMaintenanceWindowScheduleOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeMaintenanceWindowTargetsPages: bindOperationPages(
      describeMaintenanceWindowTargetsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeMaintenanceWindowTasksPages: bindOperationPages(
      describeMaintenanceWindowTasksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeMaintenanceWindowsPages: bindOperationPages(
      describeMaintenanceWindowsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeMaintenanceWindowsForTargetPages: bindOperationPages(
      describeMaintenanceWindowsForTargetOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeOpsItemsPages: bindOperationPages(
      describeOpsItemsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeParametersPages: bindOperationPages(
      describeParametersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describePatchBaselinesPages: bindOperationPages(
      describePatchBaselinesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describePatchGroupsPages: bindOperationPages(
      describePatchGroupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describePatchPropertiesPages: bindOperationPages(
      describePatchPropertiesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSessionsPages: bindOperationPages(
      describeSessionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getInventoryPages: bindOperationPages(getInventoryOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getInventorySchemaPages: bindOperationPages(
      getInventorySchemaOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getOpsSummaryPages: bindOperationPages(getOpsSummaryOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getParameterHistoryPages: bindOperationPages(
      getParameterHistoryOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getParametersByPathPages: bindOperationPages(
      getParametersByPathOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getResourcePoliciesPages: bindOperationPages(
      getResourcePoliciesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAssociationVersionsPages: bindOperationPages(
      listAssociationVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAssociationsPages: bindOperationPages(
      listAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCloudConnectorsPages: bindOperationPages(
      listCloudConnectorsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCommandInvocationsPages: bindOperationPages(
      listCommandInvocationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCommandsPages: bindOperationPages(listCommandsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listComplianceItemsPages: bindOperationPages(
      listComplianceItemsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listComplianceSummariesPages: bindOperationPages(
      listComplianceSummariesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDocumentVersionsPages: bindOperationPages(
      listDocumentVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDocumentsPages: bindOperationPages(listDocumentsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listNodesPages: bindOperationPages(listNodesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listNodesSummaryPages: bindOperationPages(
      listNodesSummaryOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listOpsItemEventsPages: bindOperationPages(
      listOpsItemEventsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listOpsItemRelatedItemsPages: bindOperationPages(
      listOpsItemRelatedItemsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listOpsMetadataPages: bindOperationPages(
      listOpsMetadataOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResourceComplianceSummariesPages: bindOperationPages(
      listResourceComplianceSummariesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResourceDataSyncPages: bindOperationPages(
      listResourceDataSyncOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    validateCloudConnectorPages: bindOperationPages(
      validateCloudConnectorOperationDefinition,
    ),
  };
});
