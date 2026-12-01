import { AwsClient } from "@nomoss/aws";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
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

const ssmErrors = {
  InvalidResourceId: {
    name: "InvalidResourceId",
    code: "InvalidResourceId",
    retryable: null,
    schema: Schemas.InvalidResourceId,
  },
  InvalidResourceType: {
    name: "InvalidResourceType",
    code: "InvalidResourceType",
    retryable: null,
    schema: Schemas.InvalidResourceType,
  },
  TooManyTagsError: {
    name: "TooManyTagsError",
    code: "TooManyTagsError",
    retryable: null,
    schema: Schemas.TooManyTagsError,
  },
  TooManyUpdates: {
    name: "TooManyUpdates",
    code: "TooManyUpdates",
    retryable: null,
    schema: Schemas.TooManyUpdates,
  },
  InternalServerError: {
    name: "InternalServerError",
    code: "InternalServerError",
    retryable: null,
    schema: Schemas.InternalServerError,
  },
  OpsItemConflictException: {
    name: "OpsItemConflictException",
    code: "OpsItemConflictException",
    retryable: null,
    schema: Schemas.OpsItemConflictException,
  },
  OpsItemInvalidParameterException: {
    name: "OpsItemInvalidParameterException",
    code: "OpsItemInvalidParameterException",
    retryable: null,
    schema: Schemas.OpsItemInvalidParameterException,
  },
  OpsItemLimitExceededException: {
    name: "OpsItemLimitExceededException",
    code: "OpsItemLimitExceededException",
    retryable: null,
    schema: Schemas.OpsItemLimitExceededException,
  },
  OpsItemNotFoundException: {
    name: "OpsItemNotFoundException",
    code: "OpsItemNotFoundException",
    retryable: null,
    schema: Schemas.OpsItemNotFoundException,
  },
  OpsItemRelatedItemAlreadyExistsException: {
    name: "OpsItemRelatedItemAlreadyExistsException",
    code: "OpsItemRelatedItemAlreadyExistsException",
    retryable: null,
    schema: Schemas.OpsItemRelatedItemAlreadyExistsException,
  },
  DuplicateInstanceId: {
    name: "DuplicateInstanceId",
    code: "DuplicateInstanceId",
    retryable: null,
    schema: Schemas.DuplicateInstanceId,
  },
  InvalidCommandId: {
    name: "InvalidCommandId",
    code: "InvalidCommandId",
    retryable: null,
    schema: Schemas.InvalidCommandId,
  },
  InvalidInstanceId: {
    name: "InvalidInstanceId",
    code: "InvalidInstanceId",
    retryable: null,
    schema: Schemas.InvalidInstanceId,
  },
  DoesNotExistException: {
    name: "DoesNotExistException",
    code: "DoesNotExistException",
    retryable: null,
    schema: Schemas.DoesNotExistException,
  },
  InvalidParameters: {
    name: "InvalidParameters",
    code: "InvalidParameters",
    retryable: null,
    schema: Schemas.InvalidParameters,
  },
  AssociationAlreadyExists: {
    name: "AssociationAlreadyExists",
    code: "AssociationAlreadyExists",
    retryable: null,
    schema: Schemas.AssociationAlreadyExists,
  },
  AssociationLimitExceeded: {
    name: "AssociationLimitExceeded",
    code: "AssociationLimitExceeded",
    retryable: null,
    schema: Schemas.AssociationLimitExceeded,
  },
  InvalidDocument: {
    name: "InvalidDocument",
    code: "InvalidDocument",
    retryable: null,
    schema: Schemas.InvalidDocument,
  },
  InvalidDocumentVersion: {
    name: "InvalidDocumentVersion",
    code: "InvalidDocumentVersion",
    retryable: null,
    schema: Schemas.InvalidDocumentVersion,
  },
  InvalidOutputLocation: {
    name: "InvalidOutputLocation",
    code: "InvalidOutputLocation",
    retryable: null,
    schema: Schemas.InvalidOutputLocation,
  },
  InvalidSchedule: {
    name: "InvalidSchedule",
    code: "InvalidSchedule",
    retryable: null,
    schema: Schemas.InvalidSchedule,
  },
  InvalidTag: {
    name: "InvalidTag",
    code: "InvalidTag",
    retryable: null,
    schema: Schemas.InvalidTag,
  },
  InvalidTarget: {
    name: "InvalidTarget",
    code: "InvalidTarget",
    retryable: null,
    schema: Schemas.InvalidTarget,
  },
  InvalidTargetMaps: {
    name: "InvalidTargetMaps",
    code: "InvalidTargetMaps",
    retryable: null,
    schema: Schemas.InvalidTargetMaps,
  },
  UnsupportedPlatformType: {
    name: "UnsupportedPlatformType",
    code: "UnsupportedPlatformType",
    retryable: null,
    schema: Schemas.UnsupportedPlatformType,
  },
  ConflictException: {
    name: "ConflictException",
    code: "ConflictException",
    retryable: null,
    schema: Schemas.ConflictException,
  },
  ServiceQuotaExceededException: {
    name: "ServiceQuotaExceededException",
    retryable: null,
    schema: Schemas.ServiceQuotaExceededException,
  },
  DocumentAlreadyExists: {
    name: "DocumentAlreadyExists",
    code: "DocumentAlreadyExists",
    retryable: null,
    schema: Schemas.DocumentAlreadyExists,
  },
  DocumentLimitExceeded: {
    name: "DocumentLimitExceeded",
    code: "DocumentLimitExceeded",
    retryable: null,
    schema: Schemas.DocumentLimitExceeded,
  },
  InvalidDocumentContent: {
    name: "InvalidDocumentContent",
    code: "InvalidDocumentContent",
    retryable: null,
    schema: Schemas.InvalidDocumentContent,
  },
  InvalidDocumentSchemaVersion: {
    name: "InvalidDocumentSchemaVersion",
    code: "InvalidDocumentSchemaVersion",
    retryable: null,
    schema: Schemas.InvalidDocumentSchemaVersion,
  },
  MaxDocumentSizeExceeded: {
    name: "MaxDocumentSizeExceeded",
    code: "MaxDocumentSizeExceeded",
    retryable: null,
    schema: Schemas.MaxDocumentSizeExceeded,
  },
  NoLongerSupportedException: {
    name: "NoLongerSupportedException",
    code: "NoLongerSupported",
    retryable: null,
    schema: Schemas.NoLongerSupportedException,
  },
  IdempotentParameterMismatch: {
    name: "IdempotentParameterMismatch",
    code: "IdempotentParameterMismatch",
    retryable: null,
    schema: Schemas.IdempotentParameterMismatch,
  },
  ResourceLimitExceededException: {
    name: "ResourceLimitExceededException",
    code: "ResourceLimitExceededException",
    retryable: null,
    schema: Schemas.ResourceLimitExceededException,
  },
  OpsItemAccessDeniedException: {
    name: "OpsItemAccessDeniedException",
    code: "OpsItemAccessDeniedException",
    retryable: null,
    schema: Schemas.OpsItemAccessDeniedException,
  },
  OpsItemAlreadyExistsException: {
    name: "OpsItemAlreadyExistsException",
    code: "OpsItemAlreadyExistsException",
    retryable: null,
    schema: Schemas.OpsItemAlreadyExistsException,
  },
  OpsMetadataAlreadyExistsException: {
    name: "OpsMetadataAlreadyExistsException",
    code: "OpsMetadataAlreadyExistsException",
    retryable: null,
    schema: Schemas.OpsMetadataAlreadyExistsException,
  },
  OpsMetadataInvalidArgumentException: {
    name: "OpsMetadataInvalidArgumentException",
    code: "OpsMetadataInvalidArgumentException",
    retryable: null,
    schema: Schemas.OpsMetadataInvalidArgumentException,
  },
  OpsMetadataLimitExceededException: {
    name: "OpsMetadataLimitExceededException",
    code: "OpsMetadataLimitExceededException",
    retryable: null,
    schema: Schemas.OpsMetadataLimitExceededException,
  },
  OpsMetadataTooManyUpdatesException: {
    name: "OpsMetadataTooManyUpdatesException",
    code: "OpsMetadataTooManyUpdatesException",
    retryable: null,
    schema: Schemas.OpsMetadataTooManyUpdatesException,
  },
  ResourceDataSyncAlreadyExistsException: {
    name: "ResourceDataSyncAlreadyExistsException",
    code: "ResourceDataSyncAlreadyExists",
    retryable: null,
    schema: Schemas.ResourceDataSyncAlreadyExistsException,
  },
  ResourceDataSyncCountExceededException: {
    name: "ResourceDataSyncCountExceededException",
    code: "ResourceDataSyncCountExceeded",
    retryable: null,
    schema: Schemas.ResourceDataSyncCountExceededException,
  },
  ResourceDataSyncInvalidConfigurationException: {
    name: "ResourceDataSyncInvalidConfigurationException",
    code: "ResourceDataSyncInvalidConfiguration",
    retryable: null,
    schema: Schemas.ResourceDataSyncInvalidConfigurationException,
  },
  InvalidActivation: {
    name: "InvalidActivation",
    code: "InvalidActivation",
    retryable: null,
    schema: Schemas.InvalidActivation,
  },
  InvalidActivationId: {
    name: "InvalidActivationId",
    code: "InvalidActivationId",
    retryable: null,
    schema: Schemas.InvalidActivationId,
  },
  AssociationDoesNotExist: {
    name: "AssociationDoesNotExist",
    code: "AssociationDoesNotExist",
    retryable: null,
    schema: Schemas.AssociationDoesNotExist,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    code: "ResourceNotFoundException",
    retryable: null,
    schema: Schemas.ResourceNotFoundException,
  },
  AssociatedInstances: {
    name: "AssociatedInstances",
    code: "AssociatedInstances",
    retryable: null,
    schema: Schemas.AssociatedInstances,
  },
  InvalidDocumentOperation: {
    name: "InvalidDocumentOperation",
    code: "InvalidDocumentOperation",
    retryable: null,
    schema: Schemas.InvalidDocumentOperation,
  },
  InvalidDeleteInventoryParametersException: {
    name: "InvalidDeleteInventoryParametersException",
    code: "InvalidDeleteInventoryParameters",
    retryable: null,
    schema: Schemas.InvalidDeleteInventoryParametersException,
  },
  InvalidInventoryRequestException: {
    name: "InvalidInventoryRequestException",
    code: "InvalidInventoryRequest",
    retryable: null,
    schema: Schemas.InvalidInventoryRequestException,
  },
  InvalidOptionException: {
    name: "InvalidOptionException",
    code: "InvalidOption",
    retryable: null,
    schema: Schemas.InvalidOptionException,
  },
  InvalidTypeNameException: {
    name: "InvalidTypeNameException",
    code: "InvalidTypeName",
    retryable: null,
    schema: Schemas.InvalidTypeNameException,
  },
  OpsMetadataNotFoundException: {
    name: "OpsMetadataNotFoundException",
    code: "OpsMetadataNotFoundException",
    retryable: null,
    schema: Schemas.OpsMetadataNotFoundException,
  },
  ParameterNotFound: {
    name: "ParameterNotFound",
    code: "ParameterNotFound",
    retryable: null,
    schema: Schemas.ParameterNotFound,
  },
  ResourceInUseException: {
    name: "ResourceInUseException",
    code: "ResourceInUseException",
    retryable: null,
    schema: Schemas.ResourceInUseException,
  },
  ResourceDataSyncNotFoundException: {
    name: "ResourceDataSyncNotFoundException",
    code: "ResourceDataSyncNotFound",
    retryable: null,
    schema: Schemas.ResourceDataSyncNotFoundException,
  },
  MalformedResourcePolicyDocumentException: {
    name: "MalformedResourcePolicyDocumentException",
    code: "MalformedResourcePolicyDocumentException",
    retryable: null,
    schema: Schemas.MalformedResourcePolicyDocumentException,
  },
  ResourcePolicyConflictException: {
    name: "ResourcePolicyConflictException",
    code: "ResourcePolicyConflictException",
    retryable: null,
    schema: Schemas.ResourcePolicyConflictException,
  },
  ResourcePolicyInvalidParameterException: {
    name: "ResourcePolicyInvalidParameterException",
    code: "ResourcePolicyInvalidParameterException",
    retryable: null,
    schema: Schemas.ResourcePolicyInvalidParameterException,
  },
  ResourcePolicyNotFoundException: {
    name: "ResourcePolicyNotFoundException",
    code: "ResourcePolicyNotFoundException",
    retryable: null,
    schema: Schemas.ResourcePolicyNotFoundException,
  },
  TargetInUseException: {
    name: "TargetInUseException",
    code: "TargetInUseException",
    retryable: null,
    schema: Schemas.TargetInUseException,
  },
  InvalidFilter: {
    name: "InvalidFilter",
    code: "InvalidFilter",
    retryable: null,
    schema: Schemas.InvalidFilter,
  },
  InvalidNextToken: {
    name: "InvalidNextToken",
    code: "InvalidNextToken",
    retryable: null,
    schema: Schemas.InvalidNextToken,
  },
  InvalidAssociationVersion: {
    name: "InvalidAssociationVersion",
    code: "InvalidAssociationVersion",
    retryable: null,
    schema: Schemas.InvalidAssociationVersion,
  },
  AssociationExecutionDoesNotExist: {
    name: "AssociationExecutionDoesNotExist",
    code: "AssociationExecutionDoesNotExist",
    retryable: null,
    schema: Schemas.AssociationExecutionDoesNotExist,
  },
  InvalidFilterKey: {
    name: "InvalidFilterKey",
    code: "InvalidFilterKey",
    retryable: null,
    schema: Schemas.InvalidFilterKey,
  },
  InvalidFilterValue: {
    name: "InvalidFilterValue",
    code: "InvalidFilterValue",
    retryable: null,
    schema: Schemas.InvalidFilterValue,
  },
  AutomationExecutionNotFoundException: {
    name: "AutomationExecutionNotFoundException",
    code: "AutomationExecutionNotFound",
    retryable: null,
    schema: Schemas.AutomationExecutionNotFoundException,
  },
  InvalidPermissionType: {
    name: "InvalidPermissionType",
    code: "InvalidPermissionType",
    retryable: null,
    schema: Schemas.InvalidPermissionType,
  },
  UnsupportedOperatingSystem: {
    name: "UnsupportedOperatingSystem",
    code: "UnsupportedOperatingSystem",
    retryable: null,
    schema: Schemas.UnsupportedOperatingSystem,
  },
  InvalidInstanceInformationFilterValue: {
    name: "InvalidInstanceInformationFilterValue",
    code: "InvalidInstanceInformationFilterValue",
    retryable: null,
    schema: Schemas.InvalidInstanceInformationFilterValue,
  },
  InvalidInstancePropertyFilterValue: {
    name: "InvalidInstancePropertyFilterValue",
    code: "InvalidInstancePropertyFilterValue",
    retryable: null,
    schema: Schemas.InvalidInstancePropertyFilterValue,
  },
  InvalidDeletionIdException: {
    name: "InvalidDeletionIdException",
    code: "InvalidDeletionId",
    retryable: null,
    schema: Schemas.InvalidDeletionIdException,
  },
  InvalidFilterOption: {
    name: "InvalidFilterOption",
    code: "InvalidFilterOption",
    retryable: null,
    schema: Schemas.InvalidFilterOption,
  },
  OpsItemRelatedItemAssociationNotFoundException: {
    name: "OpsItemRelatedItemAssociationNotFoundException",
    code: "OpsItemRelatedItemAssociationNotFoundException",
    retryable: null,
    schema: Schemas.OpsItemRelatedItemAssociationNotFoundException,
  },
  AccessDeniedException: {
    name: "AccessDeniedException",
    retryable: null,
    schema: Schemas.AccessDeniedException,
  },
  ThrottlingException: {
    name: "ThrottlingException",
    retryable: null,
    schema: Schemas.ThrottlingException,
  },
  ValidationException: {
    name: "ValidationException",
    code: "ValidationException",
    retryable: null,
    schema: Schemas.ValidationException,
  },
  InvalidDocumentType: {
    name: "InvalidDocumentType",
    code: "InvalidDocumentType",
    retryable: null,
    schema: Schemas.InvalidDocumentType,
  },
  UnsupportedCalendarException: {
    name: "UnsupportedCalendarException",
    code: "UnsupportedCalendarException",
    retryable: null,
    schema: Schemas.UnsupportedCalendarException,
  },
  InvalidPluginName: {
    name: "InvalidPluginName",
    code: "InvalidPluginName",
    retryable: null,
    schema: Schemas.InvalidPluginName,
  },
  InvocationDoesNotExist: {
    name: "InvocationDoesNotExist",
    code: "InvocationDoesNotExist",
    retryable: null,
    schema: Schemas.InvocationDoesNotExist,
  },
  UnsupportedFeatureRequiredException: {
    name: "UnsupportedFeatureRequiredException",
    code: "UnsupportedFeatureRequiredException",
    retryable: null,
    schema: Schemas.UnsupportedFeatureRequiredException,
  },
  InvalidAggregatorException: {
    name: "InvalidAggregatorException",
    code: "InvalidAggregator",
    retryable: null,
    schema: Schemas.InvalidAggregatorException,
  },
  InvalidInventoryGroupException: {
    name: "InvalidInventoryGroupException",
    code: "InvalidInventoryGroup",
    retryable: null,
    schema: Schemas.InvalidInventoryGroupException,
  },
  InvalidResultAttributeException: {
    name: "InvalidResultAttributeException",
    code: "InvalidResultAttribute",
    retryable: null,
    schema: Schemas.InvalidResultAttributeException,
  },
  InvalidKeyId: {
    name: "InvalidKeyId",
    code: "InvalidKeyId",
    retryable: null,
    schema: Schemas.InvalidKeyId,
  },
  ParameterVersionNotFound: {
    name: "ParameterVersionNotFound",
    code: "ParameterVersionNotFound",
    retryable: null,
    schema: Schemas.ParameterVersionNotFound,
  },
  ServiceSettingNotFound: {
    name: "ServiceSettingNotFound",
    code: "ServiceSettingNotFound",
    retryable: null,
    schema: Schemas.ServiceSettingNotFound,
  },
  ParameterVersionLabelLimitExceeded: {
    name: "ParameterVersionLabelLimitExceeded",
    code: "ParameterVersionLabelLimitExceeded",
    retryable: null,
    schema: Schemas.ParameterVersionLabelLimitExceeded,
  },
  UnsupportedOperationException: {
    name: "UnsupportedOperationException",
    code: "UnsupportedOperation",
    retryable: null,
    schema: Schemas.UnsupportedOperationException,
  },
  DocumentPermissionLimit: {
    name: "DocumentPermissionLimit",
    code: "DocumentPermissionLimit",
    retryable: null,
    schema: Schemas.DocumentPermissionLimit,
  },
  ComplianceTypeCountLimitExceededException: {
    name: "ComplianceTypeCountLimitExceededException",
    code: "ComplianceTypeCountLimitExceeded",
    retryable: null,
    schema: Schemas.ComplianceTypeCountLimitExceededException,
  },
  InvalidItemContentException: {
    name: "InvalidItemContentException",
    code: "InvalidItemContent",
    retryable: null,
    schema: Schemas.InvalidItemContentException,
  },
  ItemSizeLimitExceededException: {
    name: "ItemSizeLimitExceededException",
    code: "ItemSizeLimitExceeded",
    retryable: null,
    schema: Schemas.ItemSizeLimitExceededException,
  },
  TotalSizeLimitExceededException: {
    name: "TotalSizeLimitExceededException",
    code: "TotalSizeLimitExceeded",
    retryable: null,
    schema: Schemas.TotalSizeLimitExceededException,
  },
  CustomSchemaCountLimitExceededException: {
    name: "CustomSchemaCountLimitExceededException",
    code: "CustomSchemaCountLimitExceeded",
    retryable: null,
    schema: Schemas.CustomSchemaCountLimitExceededException,
  },
  InvalidInventoryItemContextException: {
    name: "InvalidInventoryItemContextException",
    code: "InvalidInventoryItemContext",
    retryable: null,
    schema: Schemas.InvalidInventoryItemContextException,
  },
  ItemContentMismatchException: {
    name: "ItemContentMismatchException",
    code: "ItemContentMismatch",
    retryable: null,
    schema: Schemas.ItemContentMismatchException,
  },
  SubTypeCountLimitExceededException: {
    name: "SubTypeCountLimitExceededException",
    code: "SubTypeCountLimitExceeded",
    retryable: null,
    schema: Schemas.SubTypeCountLimitExceededException,
  },
  UnsupportedInventoryItemContextException: {
    name: "UnsupportedInventoryItemContextException",
    code: "UnsupportedInventoryItemContext",
    retryable: null,
    schema: Schemas.UnsupportedInventoryItemContextException,
  },
  UnsupportedInventorySchemaVersionException: {
    name: "UnsupportedInventorySchemaVersionException",
    code: "UnsupportedInventorySchemaVersion",
    retryable: null,
    schema: Schemas.UnsupportedInventorySchemaVersionException,
  },
  HierarchyLevelLimitExceededException: {
    name: "HierarchyLevelLimitExceededException",
    code: "HierarchyLevelLimitExceededException",
    retryable: null,
    schema: Schemas.HierarchyLevelLimitExceededException,
  },
  HierarchyTypeMismatchException: {
    name: "HierarchyTypeMismatchException",
    code: "HierarchyTypeMismatchException",
    retryable: null,
    schema: Schemas.HierarchyTypeMismatchException,
  },
  IncompatiblePolicyException: {
    name: "IncompatiblePolicyException",
    code: "IncompatiblePolicyException",
    retryable: null,
    schema: Schemas.IncompatiblePolicyException,
  },
  InvalidAllowedPatternException: {
    name: "InvalidAllowedPatternException",
    code: "InvalidAllowedPatternException",
    retryable: null,
    schema: Schemas.InvalidAllowedPatternException,
  },
  InvalidPolicyAttributeException: {
    name: "InvalidPolicyAttributeException",
    code: "InvalidPolicyAttributeException",
    retryable: null,
    schema: Schemas.InvalidPolicyAttributeException,
  },
  InvalidPolicyTypeException: {
    name: "InvalidPolicyTypeException",
    code: "InvalidPolicyTypeException",
    retryable: null,
    schema: Schemas.InvalidPolicyTypeException,
  },
  ParameterAlreadyExists: {
    name: "ParameterAlreadyExists",
    code: "ParameterAlreadyExists",
    retryable: null,
    schema: Schemas.ParameterAlreadyExists,
  },
  ParameterLimitExceeded: {
    name: "ParameterLimitExceeded",
    code: "ParameterLimitExceeded",
    retryable: null,
    schema: Schemas.ParameterLimitExceeded,
  },
  ParameterMaxVersionLimitExceeded: {
    name: "ParameterMaxVersionLimitExceeded",
    code: "ParameterMaxVersionLimitExceeded",
    retryable: null,
    schema: Schemas.ParameterMaxVersionLimitExceeded,
  },
  ParameterPatternMismatchException: {
    name: "ParameterPatternMismatchException",
    code: "ParameterPatternMismatchException",
    retryable: null,
    schema: Schemas.ParameterPatternMismatchException,
  },
  PoliciesLimitExceededException: {
    name: "PoliciesLimitExceededException",
    code: "PoliciesLimitExceededException",
    retryable: null,
    schema: Schemas.PoliciesLimitExceededException,
  },
  UnsupportedParameterType: {
    name: "UnsupportedParameterType",
    code: "UnsupportedParameterType",
    retryable: null,
    schema: Schemas.UnsupportedParameterType,
  },
  ResourcePolicyLimitExceededException: {
    name: "ResourcePolicyLimitExceededException",
    code: "ResourcePolicyLimitExceededException",
    retryable: null,
    schema: Schemas.ResourcePolicyLimitExceededException,
  },
  AlreadyExistsException: {
    name: "AlreadyExistsException",
    code: "AlreadyExistsException",
    retryable: null,
    schema: Schemas.AlreadyExistsException,
  },
  FeatureNotAvailableException: {
    name: "FeatureNotAvailableException",
    code: "FeatureNotAvailableException",
    retryable: null,
    schema: Schemas.FeatureNotAvailableException,
  },
  AutomationStepNotFoundException: {
    name: "AutomationStepNotFoundException",
    code: "AutomationStepNotFoundException",
    retryable: null,
    schema: Schemas.AutomationStepNotFoundException,
  },
  InvalidAutomationSignalException: {
    name: "InvalidAutomationSignalException",
    code: "InvalidAutomationSignalException",
    retryable: null,
    schema: Schemas.InvalidAutomationSignalException,
  },
  InvalidNotificationConfig: {
    name: "InvalidNotificationConfig",
    code: "InvalidNotificationConfig",
    retryable: null,
    schema: Schemas.InvalidNotificationConfig,
  },
  InvalidOutputFolder: {
    name: "InvalidOutputFolder",
    code: "InvalidOutputFolder",
    retryable: null,
    schema: Schemas.InvalidOutputFolder,
  },
  InvalidRole: {
    name: "InvalidRole",
    code: "InvalidRole",
    retryable: null,
    schema: Schemas.InvalidRole,
  },
  InvalidAssociation: {
    name: "InvalidAssociation",
    code: "InvalidAssociation",
    retryable: null,
    schema: Schemas.InvalidAssociation,
  },
  AutomationDefinitionNotFoundException: {
    name: "AutomationDefinitionNotFoundException",
    code: "AutomationDefinitionNotFound",
    retryable: null,
    schema: Schemas.AutomationDefinitionNotFoundException,
  },
  AutomationDefinitionVersionNotFoundException: {
    name: "AutomationDefinitionVersionNotFoundException",
    code: "AutomationDefinitionVersionNotFound",
    retryable: null,
    schema: Schemas.AutomationDefinitionVersionNotFoundException,
  },
  AutomationExecutionLimitExceededException: {
    name: "AutomationExecutionLimitExceededException",
    code: "AutomationExecutionLimitExceeded",
    retryable: null,
    schema: Schemas.AutomationExecutionLimitExceededException,
  },
  InvalidAutomationExecutionParametersException: {
    name: "InvalidAutomationExecutionParametersException",
    code: "InvalidAutomationExecutionParameters",
    retryable: null,
    schema: Schemas.InvalidAutomationExecutionParametersException,
  },
  AutomationDefinitionNotApprovedException: {
    name: "AutomationDefinitionNotApprovedException",
    code: "AutomationDefinitionNotApproved",
    retryable: null,
    schema: Schemas.AutomationDefinitionNotApprovedException,
  },
  TargetNotConnected: {
    name: "TargetNotConnected",
    code: "TargetNotConnected",
    retryable: null,
    schema: Schemas.TargetNotConnected,
  },
  InvalidAutomationStatusUpdateException: {
    name: "InvalidAutomationStatusUpdateException",
    code: "InvalidAutomationStatusUpdateException",
    retryable: null,
    schema: Schemas.InvalidAutomationStatusUpdateException,
  },
  AssociationVersionLimitExceeded: {
    name: "AssociationVersionLimitExceeded",
    code: "AssociationVersionLimitExceeded",
    retryable: null,
    schema: Schemas.AssociationVersionLimitExceeded,
  },
  InvalidUpdate: {
    name: "InvalidUpdate",
    code: "InvalidUpdate",
    retryable: null,
    schema: Schemas.InvalidUpdate,
  },
  StatusUnchanged: {
    name: "StatusUnchanged",
    code: "StatusUnchanged",
    retryable: null,
    schema: Schemas.StatusUnchanged,
  },
  DocumentVersionLimitExceeded: {
    name: "DocumentVersionLimitExceeded",
    code: "DocumentVersionLimitExceeded",
    retryable: null,
    schema: Schemas.DocumentVersionLimitExceeded,
  },
  DuplicateDocumentContent: {
    name: "DuplicateDocumentContent",
    code: "DuplicateDocumentContent",
    retryable: null,
    schema: Schemas.DuplicateDocumentContent,
  },
  DuplicateDocumentVersionName: {
    name: "DuplicateDocumentVersionName",
    code: "DuplicateDocumentVersionName",
    retryable: null,
    schema: Schemas.DuplicateDocumentVersionName,
  },
  OpsMetadataKeyLimitExceededException: {
    name: "OpsMetadataKeyLimitExceededException",
    code: "OpsMetadataKeyLimitExceededException",
    retryable: null,
    schema: Schemas.OpsMetadataKeyLimitExceededException,
  },
  ResourceDataSyncConflictException: {
    name: "ResourceDataSyncConflictException",
    code: "ResourceDataSyncConflictException",
    retryable: null,
    schema: Schemas.ResourceDataSyncConflictException,
  },
};

const addTagsToResourceOperation = {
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
    ssmErrors.InvalidResourceId,
    ssmErrors.InvalidResourceType,
    ssmErrors.TooManyTagsError,
    ssmErrors.TooManyUpdates,
    ssmErrors.InternalServerError,
  ],
} as const;

const associateOpsItemRelatedItemOperation = {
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
    ssmErrors.OpsItemConflictException,
    ssmErrors.OpsItemInvalidParameterException,
    ssmErrors.OpsItemLimitExceededException,
    ssmErrors.OpsItemNotFoundException,
    ssmErrors.OpsItemRelatedItemAlreadyExistsException,
    ssmErrors.InternalServerError,
  ],
} as const;

const cancelCommandOperation = {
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
    ssmErrors.DuplicateInstanceId,
    ssmErrors.InvalidCommandId,
    ssmErrors.InvalidInstanceId,
    ssmErrors.InternalServerError,
  ],
} as const;

const cancelMaintenanceWindowExecutionOperation = {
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
  errors: [ssmErrors.DoesNotExistException, ssmErrors.InternalServerError],
} as const;

const createActivationOperation = {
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
  errors: [ssmErrors.InvalidParameters, ssmErrors.InternalServerError],
} as const;

const createAssociationOperation = {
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
    ssmErrors.AssociationAlreadyExists,
    ssmErrors.AssociationLimitExceeded,
    ssmErrors.InvalidDocument,
    ssmErrors.InvalidDocumentVersion,
    ssmErrors.InvalidInstanceId,
    ssmErrors.InvalidOutputLocation,
    ssmErrors.InvalidParameters,
    ssmErrors.InvalidSchedule,
    ssmErrors.InvalidTag,
    ssmErrors.InvalidTarget,
    ssmErrors.InvalidTargetMaps,
    ssmErrors.UnsupportedPlatformType,
    ssmErrors.InternalServerError,
  ],
} as const;

const createAssociationBatchOperation = {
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
    ssmErrors.AssociationLimitExceeded,
    ssmErrors.DuplicateInstanceId,
    ssmErrors.InvalidDocument,
    ssmErrors.InvalidDocumentVersion,
    ssmErrors.InvalidInstanceId,
    ssmErrors.InvalidOutputLocation,
    ssmErrors.InvalidParameters,
    ssmErrors.InvalidSchedule,
    ssmErrors.InvalidTarget,
    ssmErrors.InvalidTargetMaps,
    ssmErrors.UnsupportedPlatformType,
    ssmErrors.InternalServerError,
  ],
} as const;

const createCloudConnectorOperation = {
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
    ssmErrors.ConflictException,
    ssmErrors.ServiceQuotaExceededException,
    ssmErrors.InternalServerError,
  ],
} as const;

const createDocumentOperation = {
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
    ssmErrors.DocumentAlreadyExists,
    ssmErrors.DocumentLimitExceeded,
    ssmErrors.InvalidDocumentContent,
    ssmErrors.InvalidDocumentSchemaVersion,
    ssmErrors.MaxDocumentSizeExceeded,
    ssmErrors.NoLongerSupportedException,
    ssmErrors.TooManyUpdates,
    ssmErrors.InternalServerError,
  ],
} as const;

const createMaintenanceWindowOperation = {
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
    ssmErrors.IdempotentParameterMismatch,
    ssmErrors.ResourceLimitExceededException,
    ssmErrors.InternalServerError,
  ],
} as const;

const createOpsItemOperation = {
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
    ssmErrors.OpsItemAccessDeniedException,
    ssmErrors.OpsItemAlreadyExistsException,
    ssmErrors.OpsItemInvalidParameterException,
    ssmErrors.OpsItemLimitExceededException,
    ssmErrors.InternalServerError,
  ],
} as const;

const createOpsMetadataOperation = {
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
    ssmErrors.OpsMetadataAlreadyExistsException,
    ssmErrors.OpsMetadataInvalidArgumentException,
    ssmErrors.OpsMetadataLimitExceededException,
    ssmErrors.OpsMetadataTooManyUpdatesException,
    ssmErrors.InternalServerError,
  ],
} as const;

const createPatchBaselineOperation = {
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
    ssmErrors.IdempotentParameterMismatch,
    ssmErrors.ResourceLimitExceededException,
    ssmErrors.InternalServerError,
  ],
} as const;

const createResourceDataSyncOperation = {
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
    ssmErrors.ResourceDataSyncAlreadyExistsException,
    ssmErrors.ResourceDataSyncCountExceededException,
    ssmErrors.ResourceDataSyncInvalidConfigurationException,
    ssmErrors.InternalServerError,
  ],
} as const;

const deleteActivationOperation = {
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
    ssmErrors.InvalidActivation,
    ssmErrors.InvalidActivationId,
    ssmErrors.TooManyUpdates,
    ssmErrors.InternalServerError,
  ],
} as const;

const deleteAssociationOperation = {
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
    ssmErrors.AssociationDoesNotExist,
    ssmErrors.InvalidDocument,
    ssmErrors.InvalidInstanceId,
    ssmErrors.TooManyUpdates,
    ssmErrors.InternalServerError,
  ],
} as const;

const deleteCloudConnectorOperation = {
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
    ssmErrors.ConflictException,
    ssmErrors.ResourceNotFoundException,
    ssmErrors.InternalServerError,
  ],
} as const;

const deleteDocumentOperation = {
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
    ssmErrors.AssociatedInstances,
    ssmErrors.InvalidDocument,
    ssmErrors.InvalidDocumentOperation,
    ssmErrors.TooManyUpdates,
    ssmErrors.InternalServerError,
  ],
} as const;

const deleteInventoryOperation = {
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
    ssmErrors.InvalidDeleteInventoryParametersException,
    ssmErrors.InvalidInventoryRequestException,
    ssmErrors.InvalidOptionException,
    ssmErrors.InvalidTypeNameException,
    ssmErrors.InternalServerError,
  ],
} as const;

const deleteMaintenanceWindowOperation = {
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
  errors: [ssmErrors.InternalServerError],
} as const;

const deleteOpsItemOperation = {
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
    ssmErrors.OpsItemInvalidParameterException,
    ssmErrors.InternalServerError,
  ],
} as const;

const deleteOpsMetadataOperation = {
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
    ssmErrors.OpsMetadataInvalidArgumentException,
    ssmErrors.OpsMetadataNotFoundException,
    ssmErrors.InternalServerError,
  ],
} as const;

const deleteParameterOperation = {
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
  errors: [ssmErrors.ParameterNotFound, ssmErrors.InternalServerError],
} as const;

const deleteParametersOperation = {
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
  errors: [ssmErrors.InternalServerError],
} as const;

const deletePatchBaselineOperation = {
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
  errors: [ssmErrors.ResourceInUseException, ssmErrors.InternalServerError],
} as const;

const deleteResourceDataSyncOperation = {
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
    ssmErrors.ResourceDataSyncInvalidConfigurationException,
    ssmErrors.ResourceDataSyncNotFoundException,
    ssmErrors.InternalServerError,
  ],
} as const;

const deleteResourcePolicyOperation = {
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
    ssmErrors.MalformedResourcePolicyDocumentException,
    ssmErrors.ResourceNotFoundException,
    ssmErrors.ResourcePolicyConflictException,
    ssmErrors.ResourcePolicyInvalidParameterException,
    ssmErrors.ResourcePolicyNotFoundException,
    ssmErrors.InternalServerError,
  ],
} as const;

const deregisterManagedInstanceOperation = {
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
  errors: [ssmErrors.InvalidInstanceId, ssmErrors.InternalServerError],
} as const;

const deregisterPatchBaselineForPatchGroupOperation = {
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
  errors: [ssmErrors.InvalidResourceId, ssmErrors.InternalServerError],
} as const;

const deregisterTargetFromMaintenanceWindowOperation = {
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
    ssmErrors.DoesNotExistException,
    ssmErrors.TargetInUseException,
    ssmErrors.InternalServerError,
  ],
} as const;

const deregisterTaskFromMaintenanceWindowOperation = {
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
  errors: [ssmErrors.DoesNotExistException, ssmErrors.InternalServerError],
} as const;

const describeActivationsOperation = {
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
    ssmErrors.InvalidFilter,
    ssmErrors.InvalidNextToken,
    ssmErrors.InternalServerError,
  ],
} as const;

const describeAssociationOperation = {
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
    ssmErrors.AssociationDoesNotExist,
    ssmErrors.InvalidAssociationVersion,
    ssmErrors.InvalidDocument,
    ssmErrors.InvalidInstanceId,
    ssmErrors.InternalServerError,
  ],
} as const;

const describeAssociationExecutionTargetsOperation = {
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
    ssmErrors.AssociationDoesNotExist,
    ssmErrors.AssociationExecutionDoesNotExist,
    ssmErrors.InvalidNextToken,
    ssmErrors.InternalServerError,
  ],
} as const;

const describeAssociationExecutionsOperation = {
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
    ssmErrors.AssociationDoesNotExist,
    ssmErrors.InvalidNextToken,
    ssmErrors.InternalServerError,
  ],
} as const;

const describeAutomationExecutionsOperation = {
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
    ssmErrors.InvalidFilterKey,
    ssmErrors.InvalidFilterValue,
    ssmErrors.InvalidNextToken,
    ssmErrors.InternalServerError,
  ],
} as const;

const describeAutomationStepExecutionsOperation = {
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
    ssmErrors.AutomationExecutionNotFoundException,
    ssmErrors.InvalidFilterKey,
    ssmErrors.InvalidFilterValue,
    ssmErrors.InvalidNextToken,
    ssmErrors.InternalServerError,
  ],
} as const;

const describeAvailablePatchesOperation = {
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
  errors: [ssmErrors.InternalServerError],
} as const;

const describeDocumentOperation = {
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
    ssmErrors.InvalidDocument,
    ssmErrors.InvalidDocumentVersion,
    ssmErrors.InternalServerError,
  ],
} as const;

const describeDocumentPermissionOperation = {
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
    ssmErrors.InvalidDocument,
    ssmErrors.InvalidDocumentOperation,
    ssmErrors.InvalidNextToken,
    ssmErrors.InvalidPermissionType,
    ssmErrors.InternalServerError,
  ],
} as const;

const describeEffectiveInstanceAssociationsOperation = {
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
    ssmErrors.InvalidInstanceId,
    ssmErrors.InvalidNextToken,
    ssmErrors.InternalServerError,
  ],
} as const;

const describeEffectivePatchesForPatchBaselineOperation = {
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
    ssmErrors.DoesNotExistException,
    ssmErrors.InvalidResourceId,
    ssmErrors.UnsupportedOperatingSystem,
    ssmErrors.InternalServerError,
  ],
} as const;

const describeInstanceAssociationsStatusOperation = {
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
    ssmErrors.InvalidInstanceId,
    ssmErrors.InvalidNextToken,
    ssmErrors.InternalServerError,
  ],
} as const;

const describeInstanceInformationOperation = {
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
    ssmErrors.InvalidFilterKey,
    ssmErrors.InvalidInstanceId,
    ssmErrors.InvalidInstanceInformationFilterValue,
    ssmErrors.InvalidNextToken,
    ssmErrors.InternalServerError,
  ],
} as const;

const describeInstancePatchStatesOperation = {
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
  errors: [ssmErrors.InvalidNextToken, ssmErrors.InternalServerError],
} as const;

const describeInstancePatchStatesForPatchGroupOperation = {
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
    ssmErrors.InvalidFilter,
    ssmErrors.InvalidNextToken,
    ssmErrors.InternalServerError,
  ],
} as const;

const describeInstancePatchesOperation = {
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
    ssmErrors.InvalidFilter,
    ssmErrors.InvalidInstanceId,
    ssmErrors.InvalidNextToken,
    ssmErrors.InternalServerError,
  ],
} as const;

const describeInstancePropertiesOperation = {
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
    ssmErrors.InvalidActivationId,
    ssmErrors.InvalidDocument,
    ssmErrors.InvalidFilterKey,
    ssmErrors.InvalidInstanceId,
    ssmErrors.InvalidInstancePropertyFilterValue,
    ssmErrors.InvalidNextToken,
    ssmErrors.InternalServerError,
  ],
} as const;

const describeInventoryDeletionsOperation = {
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
    ssmErrors.InvalidDeletionIdException,
    ssmErrors.InvalidNextToken,
    ssmErrors.InternalServerError,
  ],
} as const;

const describeMaintenanceWindowExecutionTaskInvocationsOperation = {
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
  errors: [ssmErrors.DoesNotExistException, ssmErrors.InternalServerError],
} as const;

const describeMaintenanceWindowExecutionTasksOperation = {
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
  errors: [ssmErrors.DoesNotExistException, ssmErrors.InternalServerError],
} as const;

const describeMaintenanceWindowExecutionsOperation = {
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
  errors: [ssmErrors.InternalServerError],
} as const;

const describeMaintenanceWindowScheduleOperation = {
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
  errors: [ssmErrors.DoesNotExistException, ssmErrors.InternalServerError],
} as const;

const describeMaintenanceWindowTargetsOperation = {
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
  errors: [ssmErrors.DoesNotExistException, ssmErrors.InternalServerError],
} as const;

const describeMaintenanceWindowTasksOperation = {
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
  errors: [ssmErrors.DoesNotExistException, ssmErrors.InternalServerError],
} as const;

const describeMaintenanceWindowsOperation = {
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
  errors: [ssmErrors.InternalServerError],
} as const;

const describeMaintenanceWindowsForTargetOperation = {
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
  errors: [ssmErrors.InternalServerError],
} as const;

const describeOpsItemsOperation = {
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
  errors: [ssmErrors.InternalServerError],
} as const;

const describeParametersOperation = {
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
    ssmErrors.InvalidFilterKey,
    ssmErrors.InvalidFilterOption,
    ssmErrors.InvalidFilterValue,
    ssmErrors.InvalidNextToken,
    ssmErrors.InternalServerError,
  ],
} as const;

const describePatchBaselinesOperation = {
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
  errors: [ssmErrors.InternalServerError],
} as const;

const describePatchGroupStateOperation = {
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
  errors: [ssmErrors.InvalidNextToken, ssmErrors.InternalServerError],
} as const;

const describePatchGroupsOperation = {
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
  errors: [ssmErrors.InternalServerError],
} as const;

const describePatchPropertiesOperation = {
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
  errors: [ssmErrors.InternalServerError],
} as const;

const describeSessionsOperation = {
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
    ssmErrors.InvalidFilterKey,
    ssmErrors.InvalidNextToken,
    ssmErrors.InternalServerError,
  ],
} as const;

const disassociateOpsItemRelatedItemOperation = {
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
    ssmErrors.OpsItemConflictException,
    ssmErrors.OpsItemInvalidParameterException,
    ssmErrors.OpsItemNotFoundException,
    ssmErrors.OpsItemRelatedItemAssociationNotFoundException,
    ssmErrors.InternalServerError,
  ],
} as const;

const getAccessTokenOperation = {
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
    ssmErrors.AccessDeniedException,
    ssmErrors.ResourceNotFoundException,
    ssmErrors.ThrottlingException,
    ssmErrors.ValidationException,
    ssmErrors.InternalServerError,
  ],
} as const;

const getAutomationExecutionOperation = {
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
    ssmErrors.AutomationExecutionNotFoundException,
    ssmErrors.InternalServerError,
  ],
} as const;

const getCalendarStateOperation = {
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
    ssmErrors.InvalidDocument,
    ssmErrors.InvalidDocumentType,
    ssmErrors.UnsupportedCalendarException,
    ssmErrors.InternalServerError,
  ],
} as const;

const getCloudConnectorOperation = {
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
  errors: [ssmErrors.ResourceNotFoundException, ssmErrors.InternalServerError],
} as const;

const getCommandInvocationOperation = {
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
    ssmErrors.InvalidCommandId,
    ssmErrors.InvalidInstanceId,
    ssmErrors.InvalidPluginName,
    ssmErrors.InvocationDoesNotExist,
    ssmErrors.InternalServerError,
  ],
} as const;

const getConnectionStatusOperation = {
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
  errors: [ssmErrors.InternalServerError],
} as const;

const getDefaultPatchBaselineOperation = {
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
  errors: [ssmErrors.InternalServerError],
} as const;

const getDeployablePatchSnapshotForInstanceOperation = {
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
    ssmErrors.UnsupportedFeatureRequiredException,
    ssmErrors.UnsupportedOperatingSystem,
    ssmErrors.InternalServerError,
  ],
} as const;

const getDocumentOperation = {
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
    ssmErrors.InvalidDocument,
    ssmErrors.InvalidDocumentVersion,
    ssmErrors.InternalServerError,
  ],
} as const;

const getExecutionPreviewOperation = {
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
  errors: [ssmErrors.ResourceNotFoundException, ssmErrors.InternalServerError],
} as const;

const getInventoryOperation = {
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
    ssmErrors.InvalidAggregatorException,
    ssmErrors.InvalidFilter,
    ssmErrors.InvalidInventoryGroupException,
    ssmErrors.InvalidNextToken,
    ssmErrors.InvalidResultAttributeException,
    ssmErrors.InvalidTypeNameException,
    ssmErrors.InternalServerError,
  ],
} as const;

const getInventorySchemaOperation = {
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
    ssmErrors.InvalidNextToken,
    ssmErrors.InvalidTypeNameException,
    ssmErrors.InternalServerError,
  ],
} as const;

const getMaintenanceWindowOperation = {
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
  errors: [ssmErrors.DoesNotExistException, ssmErrors.InternalServerError],
} as const;

const getMaintenanceWindowExecutionOperation = {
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
  errors: [ssmErrors.DoesNotExistException, ssmErrors.InternalServerError],
} as const;

const getMaintenanceWindowExecutionTaskOperation = {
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
  errors: [ssmErrors.DoesNotExistException, ssmErrors.InternalServerError],
} as const;

const getMaintenanceWindowExecutionTaskInvocationOperation = {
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
  errors: [ssmErrors.DoesNotExistException, ssmErrors.InternalServerError],
} as const;

const getMaintenanceWindowTaskOperation = {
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
  errors: [ssmErrors.DoesNotExistException, ssmErrors.InternalServerError],
} as const;

const getOpsItemOperation = {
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
    ssmErrors.OpsItemAccessDeniedException,
    ssmErrors.OpsItemNotFoundException,
    ssmErrors.InternalServerError,
  ],
} as const;

const getOpsMetadataOperation = {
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
    ssmErrors.OpsMetadataInvalidArgumentException,
    ssmErrors.OpsMetadataNotFoundException,
    ssmErrors.InternalServerError,
  ],
} as const;

const getOpsSummaryOperation = {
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
    ssmErrors.InvalidAggregatorException,
    ssmErrors.InvalidFilter,
    ssmErrors.InvalidNextToken,
    ssmErrors.InvalidTypeNameException,
    ssmErrors.ResourceDataSyncNotFoundException,
    ssmErrors.InternalServerError,
  ],
} as const;

const getParameterOperation = {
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
    ssmErrors.InvalidKeyId,
    ssmErrors.ParameterNotFound,
    ssmErrors.ParameterVersionNotFound,
    ssmErrors.InternalServerError,
  ],
} as const;

const getParameterHistoryOperation = {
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
    ssmErrors.InvalidKeyId,
    ssmErrors.InvalidNextToken,
    ssmErrors.ParameterNotFound,
    ssmErrors.InternalServerError,
  ],
} as const;

const getParametersOperation = {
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
  errors: [ssmErrors.InvalidKeyId, ssmErrors.InternalServerError],
} as const;

const getParametersByPathOperation = {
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
    ssmErrors.InvalidFilterKey,
    ssmErrors.InvalidFilterOption,
    ssmErrors.InvalidFilterValue,
    ssmErrors.InvalidKeyId,
    ssmErrors.InvalidNextToken,
    ssmErrors.InternalServerError,
  ],
} as const;

const getPatchBaselineOperation = {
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
    ssmErrors.DoesNotExistException,
    ssmErrors.InvalidResourceId,
    ssmErrors.InternalServerError,
  ],
} as const;

const getPatchBaselineForPatchGroupOperation = {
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
  errors: [ssmErrors.InternalServerError],
} as const;

const getResourcePoliciesOperation = {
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
    ssmErrors.ResourceNotFoundException,
    ssmErrors.ResourcePolicyInvalidParameterException,
    ssmErrors.InternalServerError,
  ],
} as const;

const getServiceSettingOperation = {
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
  errors: [ssmErrors.ServiceSettingNotFound, ssmErrors.InternalServerError],
} as const;

const labelParameterVersionOperation = {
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
    ssmErrors.ParameterNotFound,
    ssmErrors.ParameterVersionLabelLimitExceeded,
    ssmErrors.ParameterVersionNotFound,
    ssmErrors.TooManyUpdates,
    ssmErrors.InternalServerError,
  ],
} as const;

const listAssociationVersionsOperation = {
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
    ssmErrors.AssociationDoesNotExist,
    ssmErrors.InvalidNextToken,
    ssmErrors.InternalServerError,
  ],
} as const;

const listAssociationsOperation = {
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
  errors: [ssmErrors.InvalidNextToken, ssmErrors.InternalServerError],
} as const;

const listCloudConnectorsOperation = {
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
  errors: [ssmErrors.InternalServerError],
} as const;

const listCommandInvocationsOperation = {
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
    ssmErrors.InvalidCommandId,
    ssmErrors.InvalidFilterKey,
    ssmErrors.InvalidInstanceId,
    ssmErrors.InvalidNextToken,
    ssmErrors.InternalServerError,
  ],
} as const;

const listCommandsOperation = {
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
    ssmErrors.InvalidCommandId,
    ssmErrors.InvalidFilterKey,
    ssmErrors.InvalidInstanceId,
    ssmErrors.InvalidNextToken,
    ssmErrors.InternalServerError,
  ],
} as const;

const listComplianceItemsOperation = {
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
    ssmErrors.InvalidFilter,
    ssmErrors.InvalidNextToken,
    ssmErrors.InvalidResourceId,
    ssmErrors.InvalidResourceType,
    ssmErrors.InternalServerError,
  ],
} as const;

const listComplianceSummariesOperation = {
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
    ssmErrors.InvalidFilter,
    ssmErrors.InvalidNextToken,
    ssmErrors.InternalServerError,
  ],
} as const;

const listDocumentMetadataHistoryOperation = {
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
    ssmErrors.InvalidDocument,
    ssmErrors.InvalidDocumentVersion,
    ssmErrors.InvalidNextToken,
    ssmErrors.InternalServerError,
  ],
} as const;

const listDocumentVersionsOperation = {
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
    ssmErrors.InvalidDocument,
    ssmErrors.InvalidNextToken,
    ssmErrors.InternalServerError,
  ],
} as const;

const listDocumentsOperation = {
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
    ssmErrors.InvalidFilterKey,
    ssmErrors.InvalidNextToken,
    ssmErrors.InternalServerError,
  ],
} as const;

const listInventoryEntriesOperation = {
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
    ssmErrors.InvalidFilter,
    ssmErrors.InvalidInstanceId,
    ssmErrors.InvalidNextToken,
    ssmErrors.InvalidTypeNameException,
    ssmErrors.InternalServerError,
  ],
} as const;

const listNodesOperation = {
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
    ssmErrors.InvalidFilter,
    ssmErrors.InvalidNextToken,
    ssmErrors.ResourceDataSyncNotFoundException,
    ssmErrors.UnsupportedOperationException,
    ssmErrors.InternalServerError,
  ],
} as const;

const listNodesSummaryOperation = {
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
    ssmErrors.InvalidAggregatorException,
    ssmErrors.InvalidFilter,
    ssmErrors.InvalidNextToken,
    ssmErrors.ResourceDataSyncNotFoundException,
    ssmErrors.UnsupportedOperationException,
    ssmErrors.InternalServerError,
  ],
} as const;

const listOpsItemEventsOperation = {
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
    ssmErrors.OpsItemInvalidParameterException,
    ssmErrors.OpsItemLimitExceededException,
    ssmErrors.OpsItemNotFoundException,
    ssmErrors.InternalServerError,
  ],
} as const;

const listOpsItemRelatedItemsOperation = {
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
    ssmErrors.OpsItemInvalidParameterException,
    ssmErrors.InternalServerError,
  ],
} as const;

const listOpsMetadataOperation = {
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
    ssmErrors.OpsMetadataInvalidArgumentException,
    ssmErrors.InternalServerError,
  ],
} as const;

const listResourceComplianceSummariesOperation = {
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
    ssmErrors.InvalidFilter,
    ssmErrors.InvalidNextToken,
    ssmErrors.InternalServerError,
  ],
} as const;

const listResourceDataSyncOperation = {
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
    ssmErrors.InvalidNextToken,
    ssmErrors.ResourceDataSyncInvalidConfigurationException,
    ssmErrors.InternalServerError,
  ],
} as const;

const listTagsForResourceOperation = {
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
    ssmErrors.InvalidResourceId,
    ssmErrors.InvalidResourceType,
    ssmErrors.InternalServerError,
  ],
} as const;

const modifyDocumentPermissionOperation = {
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
    ssmErrors.DocumentLimitExceeded,
    ssmErrors.DocumentPermissionLimit,
    ssmErrors.InvalidDocument,
    ssmErrors.InvalidPermissionType,
    ssmErrors.InternalServerError,
  ],
} as const;

const putComplianceItemsOperation = {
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
    ssmErrors.ComplianceTypeCountLimitExceededException,
    ssmErrors.InvalidItemContentException,
    ssmErrors.InvalidResourceId,
    ssmErrors.InvalidResourceType,
    ssmErrors.ItemSizeLimitExceededException,
    ssmErrors.TotalSizeLimitExceededException,
    ssmErrors.InternalServerError,
  ],
} as const;

const putInventoryOperation = {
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
    ssmErrors.CustomSchemaCountLimitExceededException,
    ssmErrors.InvalidInstanceId,
    ssmErrors.InvalidInventoryItemContextException,
    ssmErrors.InvalidItemContentException,
    ssmErrors.InvalidTypeNameException,
    ssmErrors.ItemContentMismatchException,
    ssmErrors.ItemSizeLimitExceededException,
    ssmErrors.SubTypeCountLimitExceededException,
    ssmErrors.TotalSizeLimitExceededException,
    ssmErrors.UnsupportedInventoryItemContextException,
    ssmErrors.UnsupportedInventorySchemaVersionException,
    ssmErrors.InternalServerError,
  ],
} as const;

const putParameterOperation = {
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
    ssmErrors.HierarchyLevelLimitExceededException,
    ssmErrors.HierarchyTypeMismatchException,
    ssmErrors.IncompatiblePolicyException,
    ssmErrors.InvalidAllowedPatternException,
    ssmErrors.InvalidKeyId,
    ssmErrors.InvalidPolicyAttributeException,
    ssmErrors.InvalidPolicyTypeException,
    ssmErrors.ParameterAlreadyExists,
    ssmErrors.ParameterLimitExceeded,
    ssmErrors.ParameterMaxVersionLimitExceeded,
    ssmErrors.ParameterPatternMismatchException,
    ssmErrors.PoliciesLimitExceededException,
    ssmErrors.TooManyUpdates,
    ssmErrors.UnsupportedParameterType,
    ssmErrors.InternalServerError,
  ],
} as const;

const putResourcePolicyOperation = {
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
    ssmErrors.MalformedResourcePolicyDocumentException,
    ssmErrors.ResourceNotFoundException,
    ssmErrors.ResourcePolicyConflictException,
    ssmErrors.ResourcePolicyInvalidParameterException,
    ssmErrors.ResourcePolicyLimitExceededException,
    ssmErrors.ResourcePolicyNotFoundException,
    ssmErrors.InternalServerError,
  ],
} as const;

const registerDefaultPatchBaselineOperation = {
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
    ssmErrors.DoesNotExistException,
    ssmErrors.InvalidResourceId,
    ssmErrors.InternalServerError,
  ],
} as const;

const registerPatchBaselineForPatchGroupOperation = {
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
    ssmErrors.AlreadyExistsException,
    ssmErrors.DoesNotExistException,
    ssmErrors.InvalidResourceId,
    ssmErrors.ResourceLimitExceededException,
    ssmErrors.InternalServerError,
  ],
} as const;

const registerTargetWithMaintenanceWindowOperation = {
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
    ssmErrors.DoesNotExistException,
    ssmErrors.IdempotentParameterMismatch,
    ssmErrors.ResourceLimitExceededException,
    ssmErrors.InternalServerError,
  ],
} as const;

const registerTaskWithMaintenanceWindowOperation = {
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
    ssmErrors.DoesNotExistException,
    ssmErrors.FeatureNotAvailableException,
    ssmErrors.IdempotentParameterMismatch,
    ssmErrors.ResourceLimitExceededException,
    ssmErrors.InternalServerError,
  ],
} as const;

const removeTagsFromResourceOperation = {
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
    ssmErrors.InvalidResourceId,
    ssmErrors.InvalidResourceType,
    ssmErrors.TooManyUpdates,
    ssmErrors.InternalServerError,
  ],
} as const;

const resetServiceSettingOperation = {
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
    ssmErrors.ServiceSettingNotFound,
    ssmErrors.TooManyUpdates,
    ssmErrors.InternalServerError,
  ],
} as const;

const resumeSessionOperation = {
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
  errors: [ssmErrors.DoesNotExistException, ssmErrors.InternalServerError],
} as const;

const sendAutomationSignalOperation = {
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
    ssmErrors.AutomationExecutionNotFoundException,
    ssmErrors.AutomationStepNotFoundException,
    ssmErrors.InvalidAutomationSignalException,
    ssmErrors.InternalServerError,
  ],
} as const;

const sendCommandOperation = {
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
    ssmErrors.DuplicateInstanceId,
    ssmErrors.InvalidDocument,
    ssmErrors.InvalidDocumentVersion,
    ssmErrors.InvalidInstanceId,
    ssmErrors.InvalidNotificationConfig,
    ssmErrors.InvalidOutputFolder,
    ssmErrors.InvalidParameters,
    ssmErrors.InvalidRole,
    ssmErrors.MaxDocumentSizeExceeded,
    ssmErrors.UnsupportedPlatformType,
    ssmErrors.InternalServerError,
  ],
} as const;

const startAccessRequestOperation = {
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
    ssmErrors.AccessDeniedException,
    ssmErrors.ResourceNotFoundException,
    ssmErrors.ServiceQuotaExceededException,
    ssmErrors.ThrottlingException,
    ssmErrors.ValidationException,
    ssmErrors.InternalServerError,
  ],
} as const;

const startAssociationsOnceOperation = {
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
  errors: [ssmErrors.AssociationDoesNotExist, ssmErrors.InvalidAssociation],
} as const;

const startAutomationExecutionOperation = {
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
    ssmErrors.AutomationDefinitionNotFoundException,
    ssmErrors.AutomationDefinitionVersionNotFoundException,
    ssmErrors.AutomationExecutionLimitExceededException,
    ssmErrors.IdempotentParameterMismatch,
    ssmErrors.InvalidAutomationExecutionParametersException,
    ssmErrors.InvalidTarget,
    ssmErrors.InternalServerError,
  ],
} as const;

const startChangeRequestExecutionOperation = {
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
    ssmErrors.AutomationDefinitionNotApprovedException,
    ssmErrors.AutomationDefinitionNotFoundException,
    ssmErrors.AutomationDefinitionVersionNotFoundException,
    ssmErrors.AutomationExecutionLimitExceededException,
    ssmErrors.IdempotentParameterMismatch,
    ssmErrors.InvalidAutomationExecutionParametersException,
    ssmErrors.NoLongerSupportedException,
    ssmErrors.InternalServerError,
  ],
} as const;

const startExecutionPreviewOperation = {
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
  errors: [ssmErrors.ValidationException, ssmErrors.InternalServerError],
} as const;

const startSessionOperation = {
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
    ssmErrors.InvalidDocument,
    ssmErrors.TargetNotConnected,
    ssmErrors.InternalServerError,
  ],
} as const;

const stopAutomationExecutionOperation = {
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
    ssmErrors.AutomationExecutionNotFoundException,
    ssmErrors.InvalidAutomationStatusUpdateException,
    ssmErrors.InternalServerError,
  ],
} as const;

const terminateSessionOperation = {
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
  errors: [ssmErrors.InternalServerError],
} as const;

const unlabelParameterVersionOperation = {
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
    ssmErrors.ParameterNotFound,
    ssmErrors.ParameterVersionNotFound,
    ssmErrors.TooManyUpdates,
    ssmErrors.InternalServerError,
  ],
} as const;

const updateAssociationOperation = {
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
    ssmErrors.AssociationDoesNotExist,
    ssmErrors.AssociationVersionLimitExceeded,
    ssmErrors.InvalidAssociationVersion,
    ssmErrors.InvalidDocument,
    ssmErrors.InvalidDocumentVersion,
    ssmErrors.InvalidOutputLocation,
    ssmErrors.InvalidParameters,
    ssmErrors.InvalidSchedule,
    ssmErrors.InvalidTarget,
    ssmErrors.InvalidTargetMaps,
    ssmErrors.InvalidUpdate,
    ssmErrors.TooManyUpdates,
    ssmErrors.InternalServerError,
  ],
} as const;

const updateAssociationStatusOperation = {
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
    ssmErrors.AssociationDoesNotExist,
    ssmErrors.InvalidDocument,
    ssmErrors.InvalidInstanceId,
    ssmErrors.StatusUnchanged,
    ssmErrors.TooManyUpdates,
    ssmErrors.InternalServerError,
  ],
} as const;

const updateCloudConnectorOperation = {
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
    ssmErrors.ConflictException,
    ssmErrors.ResourceNotFoundException,
    ssmErrors.InternalServerError,
  ],
} as const;

const updateDocumentOperation = {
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
    ssmErrors.DocumentVersionLimitExceeded,
    ssmErrors.DuplicateDocumentContent,
    ssmErrors.DuplicateDocumentVersionName,
    ssmErrors.InvalidDocument,
    ssmErrors.InvalidDocumentContent,
    ssmErrors.InvalidDocumentOperation,
    ssmErrors.InvalidDocumentSchemaVersion,
    ssmErrors.InvalidDocumentVersion,
    ssmErrors.MaxDocumentSizeExceeded,
    ssmErrors.InternalServerError,
  ],
} as const;

const updateDocumentDefaultVersionOperation = {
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
    ssmErrors.InvalidDocument,
    ssmErrors.InvalidDocumentSchemaVersion,
    ssmErrors.InvalidDocumentVersion,
    ssmErrors.InternalServerError,
  ],
} as const;

const updateDocumentMetadataOperation = {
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
    ssmErrors.InvalidDocument,
    ssmErrors.InvalidDocumentOperation,
    ssmErrors.InvalidDocumentVersion,
    ssmErrors.TooManyUpdates,
    ssmErrors.InternalServerError,
  ],
} as const;

const updateMaintenanceWindowOperation = {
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
  errors: [ssmErrors.DoesNotExistException, ssmErrors.InternalServerError],
} as const;

const updateMaintenanceWindowTargetOperation = {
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
  errors: [ssmErrors.DoesNotExistException, ssmErrors.InternalServerError],
} as const;

const updateMaintenanceWindowTaskOperation = {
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
  errors: [ssmErrors.DoesNotExistException, ssmErrors.InternalServerError],
} as const;

const updateManagedInstanceRoleOperation = {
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
  errors: [ssmErrors.InvalidInstanceId, ssmErrors.InternalServerError],
} as const;

const updateOpsItemOperation = {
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
    ssmErrors.OpsItemAccessDeniedException,
    ssmErrors.OpsItemAlreadyExistsException,
    ssmErrors.OpsItemConflictException,
    ssmErrors.OpsItemInvalidParameterException,
    ssmErrors.OpsItemLimitExceededException,
    ssmErrors.OpsItemNotFoundException,
    ssmErrors.InternalServerError,
  ],
} as const;

const updateOpsMetadataOperation = {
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
    ssmErrors.OpsMetadataInvalidArgumentException,
    ssmErrors.OpsMetadataKeyLimitExceededException,
    ssmErrors.OpsMetadataNotFoundException,
    ssmErrors.OpsMetadataTooManyUpdatesException,
    ssmErrors.InternalServerError,
  ],
} as const;

const updatePatchBaselineOperation = {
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
  errors: [ssmErrors.DoesNotExistException, ssmErrors.InternalServerError],
} as const;

const updateResourceDataSyncOperation = {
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
    ssmErrors.ResourceDataSyncConflictException,
    ssmErrors.ResourceDataSyncInvalidConfigurationException,
    ssmErrors.ResourceDataSyncNotFoundException,
    ssmErrors.InternalServerError,
  ],
} as const;

const updateServiceSettingOperation = {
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
    ssmErrors.ServiceSettingNotFound,
    ssmErrors.TooManyUpdates,
    ssmErrors.InternalServerError,
  ],
} as const;

const validateCloudConnectorOperation = {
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
  errors: [ssmErrors.ResourceNotFoundException, ssmErrors.InternalServerError],
} as const;

/** The makeSSMClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSSMClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(ssmService);
  const bindOperationPages = aws.bindOperationPages(ssmService);
  return {
    /** Adds or overwrites one or more tags for the specified resource. Tags are metadata that you can assign to your automations, documents, managed nodes, maintenance windows, Parameter Store parameters, and patch baselines. Tags enable you to categorize your resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. For example, you could define a set of tags for your account's managed nodes that helps you track each node's owner and stack level. For example: Success means AWS accepted the request. */
    addTagsToResource: bindOperation(addTagsToResourceOperation),
    /** Associates a related item to a Systems Manager OpsCenter OpsItem. For example, you can associate an Incident Manager incident or analysis with an OpsItem. Incident Manager and OpsCenter are tools in Amazon Web Services Systems Manager. */
    associateOpsItemRelatedItem: bindOperation(
      associateOpsItemRelatedItemOperation,
    ),
    /** Attempts to cancel the command specified by the Command ID. There is no guarantee that the command will be terminated and the underlying process stopped. Success means AWS accepted the request. */
    cancelCommand: bindOperation(cancelCommandOperation),
    /** Stops a maintenance window execution that is already in progress and cancels any tasks in the window that haven't already starting running. Tasks already in progress will continue to completion. */
    cancelMaintenanceWindowExecution: bindOperation(
      cancelMaintenanceWindowExecutionOperation,
    ),
    /** Generates an activation code and activation ID you can use to register your on-premises servers, edge devices, or virtual machine (VM) with Amazon Web Services Systems Manager. Registering these machines with Systems Manager makes it possible to manage them using Systems Manager tools. You use the activation code and ID when installing SSM Agent on machines in your hybrid environment. For more information about requirements for managing on-premises machines using Systems Manager, see Using Amazon Web Services Systems Manager in hybrid and multicloud environments in the Amazon Web Services Systems Manager User Guide. */
    createActivation: bindOperation(createActivationOperation),
    /** A State Manager association defines the state that you want to maintain on your managed nodes. For example, an association can specify that anti-virus software must be installed and running on your managed nodes, or that certain ports must be closed. For static targets, the association specifies a schedule for when the configuration is reapplied. For dynamic targets, such as an Amazon Web Services resource group or an Amazon Web Services autoscaling group, State Manager, a tool in Amazon Web Services Systems Manager applies the configuration when new managed nodes are added to the group. The association also specifies actions to take when applying the configuration. For example, an association for anti-virus software might run once a day. If the software isn't installed, then State Manager installs it. If the software is installed, but the service isn't running, then the association might instruct State Manager to start the service. */
    createAssociation: bindOperation(createAssociationOperation),
    /** Associates the specified Amazon Web Services Systems Manager document (SSM document) with the specified managed nodes or targets. */
    createAssociationBatch: bindOperation(createAssociationBatchOperation),
    /** Creates a cloud connector that establishes a connection between Systems Manager and a third-party cloud environment. */
    createCloudConnector: bindOperation(createCloudConnectorOperation),
    /** Creates a Amazon Web Services Systems Manager (SSM document). An SSM document defines the actions that Systems Manager performs on your managed nodes. For more information about SSM documents, including information about supported schemas, features, and syntax, see Amazon Web Services Systems Manager Documents in the Amazon Web Services Systems Manager User Guide. */
    createDocument: bindOperation(createDocumentOperation),
    /** Creates a new maintenance window. */
    createMaintenanceWindow: bindOperation(createMaintenanceWindowOperation),
    /** Creates a new OpsItem. You must have permission in Identity and Access Management (IAM) to create a new OpsItem. For more information, see Set up OpsCenter in the Amazon Web Services Systems Manager User Guide. */
    createOpsItem: bindOperation(createOpsItemOperation),
    /** If you create a new application in Application Manager, Amazon Web Services Systems Manager calls this API operation to specify information about the new application, including the application type. */
    createOpsMetadata: bindOperation(createOpsMetadataOperation),
    /** Creates a patch baseline. */
    createPatchBaseline: bindOperation(createPatchBaselineOperation),
    /** A resource data sync helps you view data from multiple sources in a single location. Amazon Web Services Systems Manager offers two types of resource data sync: SyncToDestination and SyncFromSource. Success means AWS accepted the request. */
    createResourceDataSync: bindOperation(createResourceDataSyncOperation),
    /** Deletes an activation. You aren't required to delete an activation. If you delete an activation, you can no longer use it to register additional managed nodes. Deleting an activation doesn't de-register managed nodes. You must manually de-register managed nodes. Success means AWS accepted the request. */
    deleteActivation: bindOperation(deleteActivationOperation),
    /** Disassociates the specified Amazon Web Services Systems Manager document (SSM document) from the specified managed node. If you created the association by using the Targets parameter, then you must delete the association by using the association ID. Success means AWS accepted the request. */
    deleteAssociation: bindOperation(deleteAssociationOperation),
    /** Deletes a cloud connector. */
    deleteCloudConnector: bindOperation(deleteCloudConnectorOperation),
    /** Deletes the Amazon Web Services Systems Manager document (SSM document) and all managed node associations to the document. Success means AWS accepted the request. */
    deleteDocument: bindOperation(deleteDocumentOperation),
    /** Delete a custom inventory type or the data associated with a custom Inventory type. Deleting a custom inventory type is also referred to as deleting a custom inventory schema. */
    deleteInventory: bindOperation(deleteInventoryOperation),
    /** Deletes a maintenance window. */
    deleteMaintenanceWindow: bindOperation(deleteMaintenanceWindowOperation),
    /** Delete an OpsItem. You must have permission in Identity and Access Management (IAM) to delete an OpsItem. Success means AWS accepted the request. */
    deleteOpsItem: bindOperation(deleteOpsItemOperation),
    /** Delete OpsMetadata related to an application. Success means AWS accepted the request. */
    deleteOpsMetadata: bindOperation(deleteOpsMetadataOperation),
    /** Delete a parameter from the system. After deleting a parameter, wait for at least 30 seconds to create a parameter with the same name. Success means AWS accepted the request. */
    deleteParameter: bindOperation(deleteParameterOperation),
    /** Delete a list of parameters. After deleting a parameter, wait for at least 30 seconds to create a parameter with the same name. */
    deleteParameters: bindOperation(deleteParametersOperation),
    /** Deletes a patch baseline. */
    deletePatchBaseline: bindOperation(deletePatchBaselineOperation),
    /** Deletes a resource data sync configuration. After the configuration is deleted, changes to data on managed nodes are no longer synced to or from the target. Deleting a sync configuration doesn't delete data. Success means AWS accepted the request. */
    deleteResourceDataSync: bindOperation(deleteResourceDataSyncOperation),
    /** Deletes a Systems Manager resource policy. A resource policy helps you to define the IAM entity (for example, an Amazon Web Services account) that can manage your Systems Manager resources. The following resources support Systems Manager resource policies. Success means AWS accepted the request. */
    deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation),
    /** Removes the server or virtual machine from the list of registered servers. Success means AWS accepted the request. */
    deregisterManagedInstance: bindOperation(
      deregisterManagedInstanceOperation,
    ),
    /** Removes a patch group from a patch baseline. */
    deregisterPatchBaselineForPatchGroup: bindOperation(
      deregisterPatchBaselineForPatchGroupOperation,
    ),
    /** Removes a target from a maintenance window. */
    deregisterTargetFromMaintenanceWindow: bindOperation(
      deregisterTargetFromMaintenanceWindowOperation,
    ),
    /** Removes a task from a maintenance window. */
    deregisterTaskFromMaintenanceWindow: bindOperation(
      deregisterTaskFromMaintenanceWindowOperation,
    ),
    /** Describes details about the activation, such as the date and time the activation was created, its expiration date, the Identity and Access Management (IAM) role assigned to the managed nodes in the activation, and the number of nodes registered by using this activation. This call returns one page. Use describeActivationsPages to read subsequent pages. */
    describeActivations: bindOperation(describeActivationsOperation),
    /** Describes the association for the specified target or managed node. If you created the association by using the Targets parameter, then you must retrieve the association by using the association ID. */
    describeAssociation: bindOperation(describeAssociationOperation),
    /** Views information about a specific execution of a specific association. This call returns one page. Use describeAssociationExecutionTargetsPages to read subsequent pages. */
    describeAssociationExecutionTargets: bindOperation(
      describeAssociationExecutionTargetsOperation,
    ),
    /** Views all executions for a specific association ID. This call returns one page. Use describeAssociationExecutionsPages to read subsequent pages. */
    describeAssociationExecutions: bindOperation(
      describeAssociationExecutionsOperation,
    ),
    /** Provides details about all active and terminated Automation executions. This call returns one page. Use describeAutomationExecutionsPages to read subsequent pages. */
    describeAutomationExecutions: bindOperation(
      describeAutomationExecutionsOperation,
    ),
    /** Information about all active and terminated step executions in an Automation workflow. This call returns one page. Use describeAutomationStepExecutionsPages to read subsequent pages. */
    describeAutomationStepExecutions: bindOperation(
      describeAutomationStepExecutionsOperation,
    ),
    /** Lists all patches eligible to be included in a patch baseline. This call returns one page. Use describeAvailablePatchesPages to read subsequent pages. */
    describeAvailablePatches: bindOperation(describeAvailablePatchesOperation),
    /** Describes the specified Amazon Web Services Systems Manager document (SSM document). */
    describeDocument: bindOperation(describeDocumentOperation),
    /** Describes the permissions for a Amazon Web Services Systems Manager document (SSM document). If you created the document, you are the owner. If a document is shared, it can either be shared privately (by specifying a user's Amazon Web Services account ID) or publicly (All). */
    describeDocumentPermission: bindOperation(
      describeDocumentPermissionOperation,
    ),
    /** All associations for the managed nodes. This call returns one page. Use describeEffectiveInstanceAssociationsPages to read subsequent pages. */
    describeEffectiveInstanceAssociations: bindOperation(
      describeEffectiveInstanceAssociationsOperation,
    ),
    /** Retrieves the current effective patches (the patch and the approval state) for the specified patch baseline. Applies to patch baselines for Windows only. This call returns one page. Use describeEffectivePatchesForPatchBaselinePages to read subsequent pages. */
    describeEffectivePatchesForPatchBaseline: bindOperation(
      describeEffectivePatchesForPatchBaselineOperation,
    ),
    /** The status of the associations for the managed nodes. This call returns one page. Use describeInstanceAssociationsStatusPages to read subsequent pages. */
    describeInstanceAssociationsStatus: bindOperation(
      describeInstanceAssociationsStatusOperation,
    ),
    /** Provides information about one or more of your managed nodes, including the operating system platform, SSM Agent version, association status, and IP address. This operation does not return information for nodes that are either Stopped or Terminated. This call returns one page. Use describeInstanceInformationPages to read subsequent pages. */
    describeInstanceInformation: bindOperation(
      describeInstanceInformationOperation,
    ),
    /** Retrieves the high-level patch state of one or more managed nodes. This call returns one page. Use describeInstancePatchStatesPages to read subsequent pages. */
    describeInstancePatchStates: bindOperation(
      describeInstancePatchStatesOperation,
    ),
    /** Retrieves the high-level patch state for the managed nodes in the specified patch group. This call returns one page. Use describeInstancePatchStatesForPatchGroupPages to read subsequent pages. */
    describeInstancePatchStatesForPatchGroup: bindOperation(
      describeInstancePatchStatesForPatchGroupOperation,
    ),
    /** Retrieves information about the patches on the specified managed node and their state relative to the patch baseline being used for the node. This call returns one page. Use describeInstancePatchesPages to read subsequent pages. */
    describeInstancePatches: bindOperation(describeInstancePatchesOperation),
    /** An API operation used by the Systems Manager console to display information about Systems Manager managed nodes. This call returns one page. Use describeInstancePropertiesPages to read subsequent pages. */
    describeInstanceProperties: bindOperation(
      describeInstancePropertiesOperation,
    ),
    /** Describes a specific delete inventory operation. This call returns one page. Use describeInventoryDeletionsPages to read subsequent pages. */
    describeInventoryDeletions: bindOperation(
      describeInventoryDeletionsOperation,
    ),
    /** Retrieves the individual task executions (one per target) for a particular task run as part of a maintenance window execution. This call returns one page. Use describeMaintenanceWindowExecutionTaskInvocationsPages to read subsequent pages. */
    describeMaintenanceWindowExecutionTaskInvocations: bindOperation(
      describeMaintenanceWindowExecutionTaskInvocationsOperation,
    ),
    /** For a given maintenance window execution, lists the tasks that were run. This call returns one page. Use describeMaintenanceWindowExecutionTasksPages to read subsequent pages. */
    describeMaintenanceWindowExecutionTasks: bindOperation(
      describeMaintenanceWindowExecutionTasksOperation,
    ),
    /** Lists the executions of a maintenance window. This includes information about when the maintenance window was scheduled to be active, and information about tasks registered and run with the maintenance window. This call returns one page. Use describeMaintenanceWindowExecutionsPages to read subsequent pages. */
    describeMaintenanceWindowExecutions: bindOperation(
      describeMaintenanceWindowExecutionsOperation,
    ),
    /** Retrieves information about upcoming executions of a maintenance window. This call returns one page. Use describeMaintenanceWindowSchedulePages to read subsequent pages. */
    describeMaintenanceWindowSchedule: bindOperation(
      describeMaintenanceWindowScheduleOperation,
    ),
    /** Lists the targets registered with the maintenance window. This call returns one page. Use describeMaintenanceWindowTargetsPages to read subsequent pages. */
    describeMaintenanceWindowTargets: bindOperation(
      describeMaintenanceWindowTargetsOperation,
    ),
    /** Lists the tasks in a maintenance window. This call returns one page. Use describeMaintenanceWindowTasksPages to read subsequent pages. */
    describeMaintenanceWindowTasks: bindOperation(
      describeMaintenanceWindowTasksOperation,
    ),
    /** Retrieves the maintenance windows in an Amazon Web Services account. This call returns one page. Use describeMaintenanceWindowsPages to read subsequent pages. */
    describeMaintenanceWindows: bindOperation(
      describeMaintenanceWindowsOperation,
    ),
    /** Retrieves information about the maintenance window targets or tasks that a managed node is associated with. This call returns one page. Use describeMaintenanceWindowsForTargetPages to read subsequent pages. */
    describeMaintenanceWindowsForTarget: bindOperation(
      describeMaintenanceWindowsForTargetOperation,
    ),
    /** Query a set of OpsItems. You must have permission in Identity and Access Management (IAM) to query a list of OpsItems. For more information, see Set up OpsCenter in the Amazon Web Services Systems Manager User Guide. This call returns one page. Use describeOpsItemsPages to read subsequent pages. */
    describeOpsItems: bindOperation(describeOpsItemsOperation),
    /** Lists the parameters in your Amazon Web Services account or the parameters shared with you when you enable the Shared option. This call returns one page. Use describeParametersPages to read subsequent pages. */
    describeParameters: bindOperation(describeParametersOperation),
    /** Lists the patch baselines in your Amazon Web Services account. This call returns one page. Use describePatchBaselinesPages to read subsequent pages. */
    describePatchBaselines: bindOperation(describePatchBaselinesOperation),
    /** Returns high-level aggregated patch compliance state information for a patch group. */
    describePatchGroupState: bindOperation(describePatchGroupStateOperation),
    /** Lists all patch groups that have been registered with patch baselines. This call returns one page. Use describePatchGroupsPages to read subsequent pages. */
    describePatchGroups: bindOperation(describePatchGroupsOperation),
    /** Lists the properties of available patches organized by product, product family, classification, severity, and other properties of available patches. You can use the reported properties in the filters you specify in requests for operations such as CreatePatchBaseline, UpdatePatchBaseline, DescribeAvailablePatches, and DescribePatchBaselines. This call returns one page. Use describePatchPropertiesPages to read subsequent pages. */
    describePatchProperties: bindOperation(describePatchPropertiesOperation),
    /** Retrieves a list of all active sessions (both connected and disconnected) or terminated sessions from the past 30 days. This call returns one page. Use describeSessionsPages to read subsequent pages. */
    describeSessions: bindOperation(describeSessionsOperation),
    /** Deletes the association between an OpsItem and a related item. For example, this API operation can delete an Incident Manager incident from an OpsItem. Incident Manager is a tool in Amazon Web Services Systems Manager. Success means AWS accepted the request. */
    disassociateOpsItemRelatedItem: bindOperation(
      disassociateOpsItemRelatedItemOperation,
    ),
    /** Returns a credentials set to be used with just-in-time node access. */
    getAccessToken: bindOperation(getAccessTokenOperation),
    /** Get detailed information about a particular Automation execution. */
    getAutomationExecution: bindOperation(getAutomationExecutionOperation),
    /** Gets the state of a Amazon Web Services Systems Manager change calendar at the current time or a specified time. If you specify a time, GetCalendarState returns the state of the calendar at that specific time, and returns the next time that the change calendar state will transition. If you don't specify a time, GetCalendarState uses the current time. Change Calendar entries have two possible states: OPEN or CLOSED. */
    getCalendarState: bindOperation(getCalendarStateOperation),
    /** Returns detailed information about a cloud connector. */
    getCloudConnector: bindOperation(getCloudConnectorOperation),
    /** Returns detailed information about command execution for an invocation or plugin. The Run Command API follows an eventual consistency model, due to the distributed nature of the system supporting the API. This means that the result of an API command you run that affects your resources might not be immediately visible to all subsequent commands you run. You should keep this in mind when you carry out an API command that immediately follows a previous API command. */
    getCommandInvocation: bindOperation(getCommandInvocationOperation),
    /** Retrieves the Session Manager connection status for a managed node to determine whether it is running and ready to receive Session Manager connections. */
    getConnectionStatus: bindOperation(getConnectionStatusOperation),
    /** Retrieves the default patch baseline. Amazon Web Services Systems Manager supports creating multiple default patch baselines. For example, you can create a default patch baseline for each operating system. */
    getDefaultPatchBaseline: bindOperation(getDefaultPatchBaselineOperation),
    /** Retrieves the current snapshot for the patch baseline the managed node uses. This API is primarily used by the AWS-RunPatchBaseline Systems Manager document (SSM document). */
    getDeployablePatchSnapshotForInstance: bindOperation(
      getDeployablePatchSnapshotForInstanceOperation,
    ),
    /** Gets the contents of the specified Amazon Web Services Systems Manager document (SSM document). */
    getDocument: bindOperation(getDocumentOperation),
    /** Initiates the process of retrieving an existing preview that shows the effects that running a specified Automation runbook would have on the targeted resources. */
    getExecutionPreview: bindOperation(getExecutionPreviewOperation),
    /** Query inventory information. This includes managed node status, such as Stopped or Terminated. This call returns one page. Use getInventoryPages to read subsequent pages. */
    getInventory: bindOperation(getInventoryOperation),
    /** Return a list of inventory type names for the account, or return a list of attribute names for a specific Inventory item type. This call returns one page. Use getInventorySchemaPages to read subsequent pages. */
    getInventorySchema: bindOperation(getInventorySchemaOperation),
    /** Retrieves a maintenance window. */
    getMaintenanceWindow: bindOperation(getMaintenanceWindowOperation),
    /** Retrieves details about a specific a maintenance window execution. */
    getMaintenanceWindowExecution: bindOperation(
      getMaintenanceWindowExecutionOperation,
    ),
    /** Retrieves the details about a specific task run as part of a maintenance window execution. */
    getMaintenanceWindowExecutionTask: bindOperation(
      getMaintenanceWindowExecutionTaskOperation,
    ),
    /** Retrieves information about a specific task running on a specific target. */
    getMaintenanceWindowExecutionTaskInvocation: bindOperation(
      getMaintenanceWindowExecutionTaskInvocationOperation,
    ),
    /** Retrieves the details of a maintenance window task. */
    getMaintenanceWindowTask: bindOperation(getMaintenanceWindowTaskOperation),
    /** Get information about an OpsItem by using the ID. You must have permission in Identity and Access Management (IAM) to view information about an OpsItem. For more information, see Set up OpsCenter in the Amazon Web Services Systems Manager User Guide. */
    getOpsItem: bindOperation(getOpsItemOperation),
    /** View operational metadata related to an application in Application Manager. */
    getOpsMetadata: bindOperation(getOpsMetadataOperation),
    /** View a summary of operations metadata (OpsData) based on specified filters and aggregators. OpsData can include information about Amazon Web Services Systems Manager OpsCenter operational workitems (OpsItems) as well as information about any Amazon Web Services resource or service configured to report OpsData to Amazon Web Services Systems Manager Explorer. This call returns one page. Use getOpsSummaryPages to read subsequent pages. */
    getOpsSummary: bindOperation(getOpsSummaryOperation),
    /** Get information about a single parameter by specifying the parameter name. */
    getParameter: bindOperation(getParameterOperation),
    /** Retrieves the history of all changes to a parameter. This call returns one page. Use getParameterHistoryPages to read subsequent pages. */
    getParameterHistory: bindOperation(getParameterHistoryOperation),
    /** Get information about one or more parameters by specifying multiple parameter names. */
    getParameters: bindOperation(getParametersOperation),
    /** Retrieve information about one or more parameters under a specified level in a hierarchy. This call returns one page. Use getParametersByPathPages to read subsequent pages. */
    getParametersByPath: bindOperation(getParametersByPathOperation),
    /** Retrieves information about a patch baseline. */
    getPatchBaseline: bindOperation(getPatchBaselineOperation),
    /** Retrieves the patch baseline that should be used for the specified patch group. */
    getPatchBaselineForPatchGroup: bindOperation(
      getPatchBaselineForPatchGroupOperation,
    ),
    /** Returns an array of the Policy object. This call returns one page. Use getResourcePoliciesPages to read subsequent pages. */
    getResourcePolicies: bindOperation(getResourcePoliciesOperation),
    /** ServiceSetting is an account-level setting for an Amazon Web Services service. This setting defines how a user interacts with or uses a service or a feature of a service. For example, if an Amazon Web Services service charges money to the account based on feature or service usage, then the Amazon Web Services service team might create a default setting of false. This means the user can't use this feature unless they change the setting to true and intentionally opt in for a paid feature. */
    getServiceSetting: bindOperation(getServiceSettingOperation),
    /** A parameter label is a user-defined alias to help you manage different versions of a parameter. When you modify a parameter, Amazon Web Services Systems Manager automatically saves a new version and increments the version number by one. A label can help you remember the purpose of a parameter when there are multiple versions. */
    labelParameterVersion: bindOperation(labelParameterVersionOperation),
    /** Retrieves all versions of an association for a specific association ID. This call returns one page. Use listAssociationVersionsPages to read subsequent pages. */
    listAssociationVersions: bindOperation(listAssociationVersionsOperation),
    /** Returns all State Manager associations in the current Amazon Web Services account and Amazon Web Services Region. You can limit the results to a specific State Manager association document or managed node by specifying a filter. State Manager is a tool in Amazon Web Services Systems Manager. This call returns one page. Use listAssociationsPages to read subsequent pages. */
    listAssociations: bindOperation(listAssociationsOperation),
    /** Returns a list of cloud connectors in the current Amazon Web Services account and Amazon Web Services Region. This call returns one page. Use listCloudConnectorsPages to read subsequent pages. */
    listCloudConnectors: bindOperation(listCloudConnectorsOperation),
    /** An invocation is copy of a command sent to a specific managed node. A command can apply to one or more managed nodes. A command invocation applies to one managed node. For example, if a user runs SendCommand against three managed nodes, then a command invocation is created for each requested managed node ID. ListCommandInvocations provide status about command execution. This call returns one page. Use listCommandInvocationsPages to read subsequent pages. */
    listCommandInvocations: bindOperation(listCommandInvocationsOperation),
    /** Lists the commands requested by users of the Amazon Web Services account. This call returns one page. Use listCommandsPages to read subsequent pages. */
    listCommands: bindOperation(listCommandsOperation),
    /** For a specified resource ID, this API operation returns a list of compliance statuses for different resource types. Currently, you can only specify one resource ID per call. List results depend on the criteria specified in the filter. This call returns one page. Use listComplianceItemsPages to read subsequent pages. */
    listComplianceItems: bindOperation(listComplianceItemsOperation),
    /** Returns a summary count of compliant and non-compliant resources for a compliance type. For example, this call can return State Manager associations, patches, or custom compliance types according to the filter criteria that you specify. This call returns one page. Use listComplianceSummariesPages to read subsequent pages. */
    listComplianceSummaries: bindOperation(listComplianceSummariesOperation),
    /** Amazon Web Services Systems Manager Change Manager is no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services Systems Manager Change Manager availability change. */
    listDocumentMetadataHistory: bindOperation(
      listDocumentMetadataHistoryOperation,
    ),
    /** List all versions for a document. This call returns one page. Use listDocumentVersionsPages to read subsequent pages. */
    listDocumentVersions: bindOperation(listDocumentVersionsOperation),
    /** Returns all Systems Manager (SSM) documents in the current Amazon Web Services account and Amazon Web Services Region. You can limit the results of this request by using a filter. This call returns one page. Use listDocumentsPages to read subsequent pages. */
    listDocuments: bindOperation(listDocumentsOperation),
    /** A list of inventory items returned by the request. */
    listInventoryEntries: bindOperation(listInventoryEntriesOperation),
    /** Takes in filters and returns a list of managed nodes matching the filter criteria. This call returns one page. Use listNodesPages to read subsequent pages. */
    listNodes: bindOperation(listNodesOperation),
    /** Generates a summary of managed instance/node metadata based on the filters and aggregators you specify. Results are grouped by the input aggregator you specify. This call returns one page. Use listNodesSummaryPages to read subsequent pages. */
    listNodesSummary: bindOperation(listNodesSummaryOperation),
    /** Returns a list of all OpsItem events in the current Amazon Web Services Region and Amazon Web Services account. You can limit the results to events associated with specific OpsItems by specifying a filter. This call returns one page. Use listOpsItemEventsPages to read subsequent pages. */
    listOpsItemEvents: bindOperation(listOpsItemEventsOperation),
    /** Lists all related-item resources associated with a Systems Manager OpsCenter OpsItem. OpsCenter is a tool in Amazon Web Services Systems Manager. This call returns one page. Use listOpsItemRelatedItemsPages to read subsequent pages. */
    listOpsItemRelatedItems: bindOperation(listOpsItemRelatedItemsOperation),
    /** Amazon Web Services Systems Manager calls this API operation when displaying all Application Manager OpsMetadata objects or blobs. This call returns one page. Use listOpsMetadataPages to read subsequent pages. */
    listOpsMetadata: bindOperation(listOpsMetadataOperation),
    /** Returns a resource-level summary count. The summary includes information about compliant and non-compliant statuses and detailed compliance-item severity counts, according to the filter criteria you specify. This call returns one page. Use listResourceComplianceSummariesPages to read subsequent pages. */
    listResourceComplianceSummaries: bindOperation(
      listResourceComplianceSummariesOperation,
    ),
    /** Lists your resource data sync configurations. Includes information about the last time a sync attempted to start, the last sync status, and the last time a sync successfully completed. This call returns one page. Use listResourceDataSyncPages to read subsequent pages. */
    listResourceDataSync: bindOperation(listResourceDataSyncOperation),
    /** Returns a list of the tags assigned to the specified resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation),
    /** Shares a Amazon Web Services Systems Manager document (SSM document)publicly or privately. If you share a document privately, you must specify the Amazon Web Services user IDs for those people who can use the document. If you share a document publicly, you must specify All as the account ID. Success means AWS accepted the request. */
    modifyDocumentPermission: bindOperation(modifyDocumentPermissionOperation),
    /** Registers a compliance type and other compliance details on a designated resource. This operation lets you register custom compliance details with a resource. This call overwrites existing compliance information on the resource, so you must provide a full list of compliance items each time that you send the request. Success means AWS accepted the request. */
    putComplianceItems: bindOperation(putComplianceItemsOperation),
    /** Bulk update custom inventory items on one or more managed nodes. The request adds an inventory item, if it doesn't already exist, or updates an inventory item, if it does exist. */
    putInventory: bindOperation(putInventoryOperation),
    /** Create or update a parameter in Parameter Store. */
    putParameter: bindOperation(putParameterOperation),
    /** Creates or updates a Systems Manager resource policy. A resource policy helps you to define the IAM entity (for example, an Amazon Web Services account) that can manage your Systems Manager resources. The following resources support Systems Manager resource policies. */
    putResourcePolicy: bindOperation(putResourcePolicyOperation),
    /** Defines the default patch baseline for the relevant operating system. */
    registerDefaultPatchBaseline: bindOperation(
      registerDefaultPatchBaselineOperation,
    ),
    /** Registers a patch baseline for a patch group. */
    registerPatchBaselineForPatchGroup: bindOperation(
      registerPatchBaselineForPatchGroupOperation,
    ),
    /** Registers a target with a maintenance window. */
    registerTargetWithMaintenanceWindow: bindOperation(
      registerTargetWithMaintenanceWindowOperation,
    ),
    /** Adds a new task to a maintenance window. */
    registerTaskWithMaintenanceWindow: bindOperation(
      registerTaskWithMaintenanceWindowOperation,
    ),
    /** Removes tag keys from the specified resource. Success means AWS accepted the request. */
    removeTagsFromResource: bindOperation(removeTagsFromResourceOperation),
    /** ServiceSetting is an account-level setting for an Amazon Web Services service. This setting defines how a user interacts with or uses a service or a feature of a service. For example, if an Amazon Web Services service charges money to the account based on feature or service usage, then the Amazon Web Services service team might create a default setting of "false". This means the user can't use this feature unless they change the setting to "true" and intentionally opt in for a paid feature. */
    resetServiceSetting: bindOperation(resetServiceSettingOperation),
    /** Reconnects a session to a managed node after it has been disconnected. Connections can be resumed for disconnected sessions, but not terminated sessions. */
    resumeSession: bindOperation(resumeSessionOperation),
    /** Sends a signal to an Automation execution to change the current behavior or status of the execution. Success means AWS accepted the request. */
    sendAutomationSignal: bindOperation(sendAutomationSignalOperation),
    /** Runs commands on one or more managed nodes. */
    sendCommand: bindOperation(sendCommandOperation),
    /** Starts the workflow for just-in-time node access sessions. */
    startAccessRequest: bindOperation(startAccessRequestOperation),
    /** Runs an association immediately and only one time. This operation can be helpful when troubleshooting associations. Success means AWS accepted the request. */
    startAssociationsOnce: bindOperation(startAssociationsOnceOperation),
    /** Initiates execution of an Automation runbook. */
    startAutomationExecution: bindOperation(startAutomationExecutionOperation),
    /** Amazon Web Services Systems Manager Change Manager is no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services Systems Manager Change Manager availability change. */
    startChangeRequestExecution: bindOperation(
      startChangeRequestExecutionOperation,
    ),
    /** Initiates the process of creating a preview showing the effects that running a specified Automation runbook would have on the targeted resources. */
    startExecutionPreview: bindOperation(startExecutionPreviewOperation),
    /** Initiates a connection to a target (for example, a managed node) for a Session Manager session. Returns a URL and token that can be used to open a WebSocket connection for sending input and receiving outputs. */
    startSession: bindOperation(startSessionOperation),
    /** Stop an Automation that is currently running. Success means AWS accepted the request. */
    stopAutomationExecution: bindOperation(stopAutomationExecutionOperation),
    /** Permanently ends a session and closes the data connection between the Session Manager client and SSM Agent on the managed node. A terminated session can't be resumed. */
    terminateSession: bindOperation(terminateSessionOperation),
    /** Remove a label or labels from a parameter. */
    unlabelParameterVersion: bindOperation(unlabelParameterVersionOperation),
    /** Updates an association. You can update the association name and version, the document version, schedule, parameters, and Amazon Simple Storage Service (Amazon S3) output. When you call UpdateAssociation, the system removes all optional parameters from the request and overwrites the association with null values for those parameters. This is by design. You must specify all optional parameters in the call, even if you are not changing the parameters. This includes the Name parameter. Before calling this API action, we recommend that you call the DescribeAssociation API operation and make a note of all optional parameters required for your UpdateAssociation call. */
    updateAssociation: bindOperation(updateAssociationOperation),
    /** Updates the status of the Amazon Web Services Systems Manager document (SSM document) associated with the specified managed node. */
    updateAssociationStatus: bindOperation(updateAssociationStatusOperation),
    /** Updates an existing cloud connector with new configuration details. */
    updateCloudConnector: bindOperation(updateCloudConnectorOperation),
    /** Updates one or more values for an SSM document. */
    updateDocument: bindOperation(updateDocumentOperation),
    /** Set the default version of a document. */
    updateDocumentDefaultVersion: bindOperation(
      updateDocumentDefaultVersionOperation,
    ),
    /** Amazon Web Services Systems Manager Change Manager is no longer open to new customers. Existing customers can continue to use the service as normal. For more information, see Amazon Web Services Systems Manager Change Manager availability change. Success means AWS accepted the request. */
    updateDocumentMetadata: bindOperation(updateDocumentMetadataOperation),
    /** Updates an existing maintenance window. Only specified parameters are modified. */
    updateMaintenanceWindow: bindOperation(updateMaintenanceWindowOperation),
    /** Modifies the target of an existing maintenance window. You can change the following: */
    updateMaintenanceWindowTarget: bindOperation(
      updateMaintenanceWindowTargetOperation,
    ),
    /** Modifies a task assigned to a maintenance window. You can't change the task type, but you can change the following values: */
    updateMaintenanceWindowTask: bindOperation(
      updateMaintenanceWindowTaskOperation,
    ),
    /** Changes the Identity and Access Management (IAM) role that is assigned to the on-premises server, edge device, or virtual machines (VM). IAM roles are first assigned to these hybrid nodes during the activation process. For more information, see CreateActivation. Success means AWS accepted the request. */
    updateManagedInstanceRole: bindOperation(
      updateManagedInstanceRoleOperation,
    ),
    /** Edit or change an OpsItem. You must have permission in Identity and Access Management (IAM) to update an OpsItem. For more information, see Set up OpsCenter in the Amazon Web Services Systems Manager User Guide. Success means AWS accepted the request. */
    updateOpsItem: bindOperation(updateOpsItemOperation),
    /** Amazon Web Services Systems Manager calls this API operation when you edit OpsMetadata in Application Manager. */
    updateOpsMetadata: bindOperation(updateOpsMetadataOperation),
    /** Modifies an existing patch baseline. Fields not specified in the request are left unchanged. */
    updatePatchBaseline: bindOperation(updatePatchBaselineOperation),
    /** Update a resource data sync. After you create a resource data sync for a Region, you can't change the account options for that sync. For example, if you create a sync in the us-east-2 (Ohio) Region and you choose the Include only the current account option, you can't edit that sync later and choose the Include all accounts from my Organizations configuration option. Instead, you must delete the first resource data sync, and create a new one. Success means AWS accepted the request. */
    updateResourceDataSync: bindOperation(updateResourceDataSyncOperation),
    /** ServiceSetting is an account-level setting for an Amazon Web Services service. This setting defines how a user interacts with or uses a service or a feature of a service. For example, if an Amazon Web Services service charges money to the account based on feature or service usage, then the Amazon Web Services service team might create a default setting of "false". This means the user can't use this feature unless they change the setting to "true" and intentionally opt in for a paid feature. Success means AWS accepted the request. */
    updateServiceSetting: bindOperation(updateServiceSettingOperation),
    /** Validates the configuration and connectivity of a cloud connector. This call returns one page. Use validateCloudConnectorPages to read subsequent pages. */
    validateCloudConnector: bindOperation(validateCloudConnectorOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeActivationsPages: bindOperationPages(describeActivationsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAssociationExecutionTargetsPages: bindOperationPages(
      describeAssociationExecutionTargetsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAssociationExecutionsPages: bindOperationPages(
      describeAssociationExecutionsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAutomationExecutionsPages: bindOperationPages(
      describeAutomationExecutionsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAutomationStepExecutionsPages: bindOperationPages(
      describeAutomationStepExecutionsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAvailablePatchesPages: bindOperationPages(
      describeAvailablePatchesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeEffectiveInstanceAssociationsPages: bindOperationPages(
      describeEffectiveInstanceAssociationsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeEffectivePatchesForPatchBaselinePages: bindOperationPages(
      describeEffectivePatchesForPatchBaselineOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInstanceAssociationsStatusPages: bindOperationPages(
      describeInstanceAssociationsStatusOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInstanceInformationPages: bindOperationPages(
      describeInstanceInformationOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInstancePatchStatesPages: bindOperationPages(
      describeInstancePatchStatesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInstancePatchStatesForPatchGroupPages: bindOperationPages(
      describeInstancePatchStatesForPatchGroupOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInstancePatchesPages: bindOperationPages(
      describeInstancePatchesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInstancePropertiesPages: bindOperationPages(
      describeInstancePropertiesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInventoryDeletionsPages: bindOperationPages(
      describeInventoryDeletionsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeMaintenanceWindowExecutionTaskInvocationsPages: bindOperationPages(
      describeMaintenanceWindowExecutionTaskInvocationsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeMaintenanceWindowExecutionTasksPages: bindOperationPages(
      describeMaintenanceWindowExecutionTasksOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeMaintenanceWindowExecutionsPages: bindOperationPages(
      describeMaintenanceWindowExecutionsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeMaintenanceWindowSchedulePages: bindOperationPages(
      describeMaintenanceWindowScheduleOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeMaintenanceWindowTargetsPages: bindOperationPages(
      describeMaintenanceWindowTargetsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeMaintenanceWindowTasksPages: bindOperationPages(
      describeMaintenanceWindowTasksOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeMaintenanceWindowsPages: bindOperationPages(
      describeMaintenanceWindowsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeMaintenanceWindowsForTargetPages: bindOperationPages(
      describeMaintenanceWindowsForTargetOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeOpsItemsPages: bindOperationPages(describeOpsItemsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeParametersPages: bindOperationPages(describeParametersOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describePatchBaselinesPages: bindOperationPages(
      describePatchBaselinesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describePatchGroupsPages: bindOperationPages(describePatchGroupsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describePatchPropertiesPages: bindOperationPages(
      describePatchPropertiesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSessionsPages: bindOperationPages(describeSessionsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getInventoryPages: bindOperationPages(getInventoryOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getInventorySchemaPages: bindOperationPages(getInventorySchemaOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getOpsSummaryPages: bindOperationPages(getOpsSummaryOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getParameterHistoryPages: bindOperationPages(getParameterHistoryOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getParametersByPathPages: bindOperationPages(getParametersByPathOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getResourcePoliciesPages: bindOperationPages(getResourcePoliciesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAssociationVersionsPages: bindOperationPages(
      listAssociationVersionsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAssociationsPages: bindOperationPages(listAssociationsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCloudConnectorsPages: bindOperationPages(listCloudConnectorsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCommandInvocationsPages: bindOperationPages(
      listCommandInvocationsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCommandsPages: bindOperationPages(listCommandsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listComplianceItemsPages: bindOperationPages(listComplianceItemsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listComplianceSummariesPages: bindOperationPages(
      listComplianceSummariesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDocumentVersionsPages: bindOperationPages(
      listDocumentVersionsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDocumentsPages: bindOperationPages(listDocumentsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listNodesPages: bindOperationPages(listNodesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listNodesSummaryPages: bindOperationPages(listNodesSummaryOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listOpsItemEventsPages: bindOperationPages(listOpsItemEventsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listOpsItemRelatedItemsPages: bindOperationPages(
      listOpsItemRelatedItemsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listOpsMetadataPages: bindOperationPages(listOpsMetadataOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResourceComplianceSummariesPages: bindOperationPages(
      listResourceComplianceSummariesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResourceDataSyncPages: bindOperationPages(
      listResourceDataSyncOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    validateCloudConnectorPages: bindOperationPages(
      validateCloudConnectorOperation,
    ),
  };
});
