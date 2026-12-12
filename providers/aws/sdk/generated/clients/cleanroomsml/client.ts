import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  CancelTrainedModelInferenceJobRequest as Schemas_CancelTrainedModelInferenceJobRequest,
  CancelTrainedModelRequest as Schemas_CancelTrainedModelRequest,
  ConflictException as Schemas_ConflictException,
  CreateAudienceModelRequest as Schemas_CreateAudienceModelRequest,
  CreateAudienceModelResponseContent as Schemas_CreateAudienceModelResponseContent,
  CreateConfiguredAudienceModelRequest as Schemas_CreateConfiguredAudienceModelRequest,
  CreateConfiguredAudienceModelResponseContent as Schemas_CreateConfiguredAudienceModelResponseContent,
  CreateConfiguredModelAlgorithmAssociationRequest as Schemas_CreateConfiguredModelAlgorithmAssociationRequest,
  CreateConfiguredModelAlgorithmAssociationResponseContent as Schemas_CreateConfiguredModelAlgorithmAssociationResponseContent,
  CreateConfiguredModelAlgorithmRequest as Schemas_CreateConfiguredModelAlgorithmRequest,
  CreateConfiguredModelAlgorithmResponseContent as Schemas_CreateConfiguredModelAlgorithmResponseContent,
  CreateMLInputChannelRequest as Schemas_CreateMLInputChannelRequest,
  CreateMLInputChannelResponseContent as Schemas_CreateMLInputChannelResponseContent,
  CreateTrainedModelRequest as Schemas_CreateTrainedModelRequest,
  CreateTrainedModelResponseContent as Schemas_CreateTrainedModelResponseContent,
  CreateTrainingDatasetRequest as Schemas_CreateTrainingDatasetRequest,
  CreateTrainingDatasetResponseContent as Schemas_CreateTrainingDatasetResponseContent,
  DeleteAudienceGenerationJobRequest as Schemas_DeleteAudienceGenerationJobRequest,
  DeleteAudienceModelRequest as Schemas_DeleteAudienceModelRequest,
  DeleteConfiguredAudienceModelPolicyRequest as Schemas_DeleteConfiguredAudienceModelPolicyRequest,
  DeleteConfiguredAudienceModelRequest as Schemas_DeleteConfiguredAudienceModelRequest,
  DeleteConfiguredModelAlgorithmAssociationRequest as Schemas_DeleteConfiguredModelAlgorithmAssociationRequest,
  DeleteConfiguredModelAlgorithmRequest as Schemas_DeleteConfiguredModelAlgorithmRequest,
  DeleteMLConfigurationRequest as Schemas_DeleteMLConfigurationRequest,
  DeleteMLInputChannelDataRequest as Schemas_DeleteMLInputChannelDataRequest,
  DeleteTrainedModelOutputRequest as Schemas_DeleteTrainedModelOutputRequest,
  DeleteTrainingDatasetRequest as Schemas_DeleteTrainingDatasetRequest,
  GetAudienceGenerationJobRequest as Schemas_GetAudienceGenerationJobRequest,
  GetAudienceGenerationJobResponseContent as Schemas_GetAudienceGenerationJobResponseContent,
  GetAudienceModelRequest as Schemas_GetAudienceModelRequest,
  GetAudienceModelResponseContent as Schemas_GetAudienceModelResponseContent,
  GetCollaborationConfiguredModelAlgorithmAssociationRequest as Schemas_GetCollaborationConfiguredModelAlgorithmAssociationRequest,
  GetCollaborationConfiguredModelAlgorithmAssociationResponseContent as Schemas_GetCollaborationConfiguredModelAlgorithmAssociationResponseContent,
  GetCollaborationMLInputChannelRequest as Schemas_GetCollaborationMLInputChannelRequest,
  GetCollaborationMLInputChannelResponseContent as Schemas_GetCollaborationMLInputChannelResponseContent,
  GetCollaborationTrainedModelRequest as Schemas_GetCollaborationTrainedModelRequest,
  GetCollaborationTrainedModelResponseContent as Schemas_GetCollaborationTrainedModelResponseContent,
  GetConfiguredAudienceModelPolicyRequest as Schemas_GetConfiguredAudienceModelPolicyRequest,
  GetConfiguredAudienceModelPolicyResponseContent as Schemas_GetConfiguredAudienceModelPolicyResponseContent,
  GetConfiguredAudienceModelRequest as Schemas_GetConfiguredAudienceModelRequest,
  GetConfiguredAudienceModelResponseContent as Schemas_GetConfiguredAudienceModelResponseContent,
  GetConfiguredModelAlgorithmAssociationRequest as Schemas_GetConfiguredModelAlgorithmAssociationRequest,
  GetConfiguredModelAlgorithmAssociationResponseContent as Schemas_GetConfiguredModelAlgorithmAssociationResponseContent,
  GetConfiguredModelAlgorithmRequest as Schemas_GetConfiguredModelAlgorithmRequest,
  GetConfiguredModelAlgorithmResponseContent as Schemas_GetConfiguredModelAlgorithmResponseContent,
  GetMLConfigurationRequest as Schemas_GetMLConfigurationRequest,
  GetMLConfigurationResponseContent as Schemas_GetMLConfigurationResponseContent,
  GetMLInputChannelRequest as Schemas_GetMLInputChannelRequest,
  GetMLInputChannelResponseContent as Schemas_GetMLInputChannelResponseContent,
  GetTrainedModelInferenceJobRequest as Schemas_GetTrainedModelInferenceJobRequest,
  GetTrainedModelInferenceJobResponseContent as Schemas_GetTrainedModelInferenceJobResponseContent,
  GetTrainedModelRequest as Schemas_GetTrainedModelRequest,
  GetTrainedModelResponseContent as Schemas_GetTrainedModelResponseContent,
  GetTrainingDatasetRequest as Schemas_GetTrainingDatasetRequest,
  GetTrainingDatasetResponseContent as Schemas_GetTrainingDatasetResponseContent,
  InternalServiceException as Schemas_InternalServiceException,
  ListAudienceExportJobsRequest as Schemas_ListAudienceExportJobsRequest,
  ListAudienceExportJobsResponseContent as Schemas_ListAudienceExportJobsResponseContent,
  ListAudienceGenerationJobsRequest as Schemas_ListAudienceGenerationJobsRequest,
  ListAudienceGenerationJobsResponseContent as Schemas_ListAudienceGenerationJobsResponseContent,
  ListAudienceModelsRequest as Schemas_ListAudienceModelsRequest,
  ListAudienceModelsResponseContent as Schemas_ListAudienceModelsResponseContent,
  ListCollaborationConfiguredModelAlgorithmAssociationsRequest as Schemas_ListCollaborationConfiguredModelAlgorithmAssociationsRequest,
  ListCollaborationConfiguredModelAlgorithmAssociationsResponseContent as Schemas_ListCollaborationConfiguredModelAlgorithmAssociationsResponseContent,
  ListCollaborationMLInputChannelsRequest as Schemas_ListCollaborationMLInputChannelsRequest,
  ListCollaborationMLInputChannelsResponseContent as Schemas_ListCollaborationMLInputChannelsResponseContent,
  ListCollaborationTrainedModelExportJobsRequest as Schemas_ListCollaborationTrainedModelExportJobsRequest,
  ListCollaborationTrainedModelExportJobsResponseContent as Schemas_ListCollaborationTrainedModelExportJobsResponseContent,
  ListCollaborationTrainedModelInferenceJobsRequest as Schemas_ListCollaborationTrainedModelInferenceJobsRequest,
  ListCollaborationTrainedModelInferenceJobsResponseContent as Schemas_ListCollaborationTrainedModelInferenceJobsResponseContent,
  ListCollaborationTrainedModelsRequest as Schemas_ListCollaborationTrainedModelsRequest,
  ListCollaborationTrainedModelsResponseContent as Schemas_ListCollaborationTrainedModelsResponseContent,
  ListConfiguredAudienceModelsRequest as Schemas_ListConfiguredAudienceModelsRequest,
  ListConfiguredAudienceModelsResponseContent as Schemas_ListConfiguredAudienceModelsResponseContent,
  ListConfiguredModelAlgorithmAssociationsRequest as Schemas_ListConfiguredModelAlgorithmAssociationsRequest,
  ListConfiguredModelAlgorithmAssociationsResponseContent as Schemas_ListConfiguredModelAlgorithmAssociationsResponseContent,
  ListConfiguredModelAlgorithmsRequest as Schemas_ListConfiguredModelAlgorithmsRequest,
  ListConfiguredModelAlgorithmsResponseContent as Schemas_ListConfiguredModelAlgorithmsResponseContent,
  ListMLInputChannelsRequest as Schemas_ListMLInputChannelsRequest,
  ListMLInputChannelsResponseContent as Schemas_ListMLInputChannelsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListTrainedModelInferenceJobsRequest as Schemas_ListTrainedModelInferenceJobsRequest,
  ListTrainedModelInferenceJobsResponseContent as Schemas_ListTrainedModelInferenceJobsResponseContent,
  ListTrainedModelsRequest as Schemas_ListTrainedModelsRequest,
  ListTrainedModelsResponseContent as Schemas_ListTrainedModelsResponseContent,
  ListTrainedModelVersionsRequest as Schemas_ListTrainedModelVersionsRequest,
  ListTrainedModelVersionsResponseContent as Schemas_ListTrainedModelVersionsResponseContent,
  ListTrainingDatasetsRequest as Schemas_ListTrainingDatasetsRequest,
  ListTrainingDatasetsResponseContent as Schemas_ListTrainingDatasetsResponseContent,
  PutConfiguredAudienceModelPolicyRequest as Schemas_PutConfiguredAudienceModelPolicyRequest,
  PutConfiguredAudienceModelPolicyResponseContent as Schemas_PutConfiguredAudienceModelPolicyResponseContent,
  PutMLConfigurationRequest as Schemas_PutMLConfigurationRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartAudienceExportJobRequest as Schemas_StartAudienceExportJobRequest,
  StartAudienceGenerationJobRequest as Schemas_StartAudienceGenerationJobRequest,
  StartAudienceGenerationJobResponseContent as Schemas_StartAudienceGenerationJobResponseContent,
  StartTrainedModelExportJobRequest as Schemas_StartTrainedModelExportJobRequest,
  StartTrainedModelInferenceJobRequest as Schemas_StartTrainedModelInferenceJobRequest,
  StartTrainedModelInferenceJobResponseContent as Schemas_StartTrainedModelInferenceJobResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateConfiguredAudienceModelRequest as Schemas_UpdateConfiguredAudienceModelRequest,
  UpdateConfiguredAudienceModelResponseContent as Schemas_UpdateConfiguredAudienceModelResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const cleanRoomsMlService: AwsServiceDefinition = {
  service: "com.amazonaws.cleanroomsml#AWSStarkControlService",
  version: "2023-09-06",
  protocol: "restJson1",
  signingName: "cleanrooms-ml",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cleanrooms-ml.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cleanrooms-ml.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cleanrooms-ml.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cleanrooms-ml.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cleanrooms-ml.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cleanrooms-ml.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cleanrooms-ml-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cleanrooms-ml-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cleanrooms-ml-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cleanrooms-ml-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cleanrooms-ml-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cleanrooms-ml-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cleanrooms-ml.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cleanrooms-ml.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cleanrooms-ml.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cleanrooms-ml.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cleanrooms-ml.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cleanrooms-ml.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cleanrooms-ml-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cleanrooms-ml-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cleanrooms-ml-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cleanrooms-ml-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cleanrooms-ml-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cleanrooms-ml-fips.{region}.api.amazonwebservices.eu",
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

const cleanRoomsMlErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const cleanRoomsMlErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const cleanRoomsMlErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const cleanRoomsMlErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const cleanRoomsMlErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const cleanRoomsMlErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const cleanRoomsMlErrorInternalServiceException = {
  name: "InternalServiceException",
  retryable: null,
  schema: Schemas_InternalServiceException,
};

const cancelTrainedModelOperation = () =>
  ({
    name: "CancelTrainedModel",
    method: "PATCH",
    path: "/memberships/:membershipIdentifier/trained-models/:trainedModelArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelTrainedModelRequest.mapFields(
        FxStruct_pick(["membershipIdentifier", "trainedModelArn"]),
      ),
      query: Schemas_CancelTrainedModelRequest.mapFields(
        FxStruct_pick(["versionIdentifier"]),
      ),
    },
    input: Schemas_CancelTrainedModelRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorConflictException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const cancelTrainedModelInferenceJobOperation = () =>
  ({
    name: "CancelTrainedModelInferenceJob",
    method: "PATCH",
    path: "/memberships/:membershipIdentifier/trained-model-inference-jobs/:trainedModelInferenceJobArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelTrainedModelInferenceJobRequest.mapFields(
        FxStruct_pick(["membershipIdentifier", "trainedModelInferenceJobArn"]),
      ),
    },
    input: Schemas_CancelTrainedModelInferenceJobRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorConflictException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const createAudienceModelOperation = () =>
  ({
    name: "CreateAudienceModel",
    method: "POST",
    path: "/audience-model",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateAudienceModelRequest.mapFields(
        FxStruct_pick([
          "trainingDataEndTime",
          "trainingDatasetArn",
          "kmsKeyArn",
          "name",
          "description",
          "trainingDataStartTime",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateAudienceModelRequest,
    output: Schemas_CreateAudienceModelResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorConflictException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorServiceQuotaExceededException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const createConfiguredAudienceModelOperation = () =>
  ({
    name: "CreateConfiguredAudienceModel",
    method: "POST",
    path: "/configured-audience-model",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateConfiguredAudienceModelRequest.mapFields(
        FxStruct_pick([
          "audienceSizeConfig",
          "minMatchingSeedSize",
          "childResourceTagOnCreatePolicy",
          "outputConfig",
          "name",
          "description",
          "audienceModelArn",
          "sharedAudienceMetrics",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateConfiguredAudienceModelRequest,
    output: Schemas_CreateConfiguredAudienceModelResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorConflictException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorServiceQuotaExceededException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const createConfiguredModelAlgorithmOperation = () =>
  ({
    name: "CreateConfiguredModelAlgorithm",
    method: "POST",
    path: "/configured-model-algorithms",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateConfiguredModelAlgorithmRequest.mapFields(
        FxStruct_pick([
          "trainingContainerConfig",
          "inferenceContainerConfig",
          "roleArn",
          "kmsKeyArn",
          "name",
          "description",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateConfiguredModelAlgorithmRequest,
    output: Schemas_CreateConfiguredModelAlgorithmResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorConflictException,
      cleanRoomsMlErrorServiceQuotaExceededException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const createConfiguredModelAlgorithmAssociationOperation = () =>
  ({
    name: "CreateConfiguredModelAlgorithmAssociation",
    method: "POST",
    path: "/memberships/:membershipIdentifier/configured-model-algorithm-associations",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_CreateConfiguredModelAlgorithmAssociationRequest.mapFields(
          FxStruct_pick(["membershipIdentifier"]),
        ),
      payload:
        Schemas_CreateConfiguredModelAlgorithmAssociationRequest.mapFields(
          FxStruct_pick([
            "configuredModelAlgorithmArn",
            "name",
            "description",
            "privacyConfiguration",
            "tags",
          ]),
        ),
    },
    input: Schemas_CreateConfiguredModelAlgorithmAssociationRequest,
    output: Schemas_CreateConfiguredModelAlgorithmAssociationResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorConflictException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorServiceQuotaExceededException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const createMLInputChannelOperation = () =>
  ({
    name: "CreateMLInputChannel",
    method: "POST",
    path: "/memberships/:membershipIdentifier/ml-input-channels",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateMLInputChannelRequest.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
      payload: Schemas_CreateMLInputChannelRequest.mapFields(
        FxStruct_pick([
          "retentionInDays",
          "configuredModelAlgorithmAssociations",
          "kmsKeyArn",
          "name",
          "payerConfiguration",
          "description",
          "inputChannel",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateMLInputChannelRequest,
    output: Schemas_CreateMLInputChannelResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorConflictException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorServiceQuotaExceededException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const createTrainedModelOperation = () =>
  ({
    name: "CreateTrainedModel",
    method: "POST",
    path: "/memberships/:membershipIdentifier/trained-models",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateTrainedModelRequest.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
      payload: Schemas_CreateTrainedModelRequest.mapFields(
        FxStruct_pick([
          "trainingInputMode",
          "kmsKeyArn",
          "stoppingCondition",
          "description",
          "configuredModelAlgorithmAssociationArn",
          "tags",
          "environment",
          "resourceConfig",
          "mlModelTrainingPayerAccountId",
          "incrementalTrainingDataChannels",
          "name",
          "hyperparameters",
          "dataChannels",
        ]),
      ),
    },
    input: Schemas_CreateTrainedModelRequest,
    output: Schemas_CreateTrainedModelResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorConflictException,
      cleanRoomsMlErrorInternalServiceException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorServiceQuotaExceededException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const createTrainingDatasetOperation = () =>
  ({
    name: "CreateTrainingDataset",
    method: "POST",
    path: "/training-dataset",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateTrainingDatasetRequest.mapFields(
        FxStruct_pick([
          "roleArn",
          "name",
          "trainingData",
          "description",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateTrainingDatasetRequest,
    output: Schemas_CreateTrainingDatasetResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorConflictException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const deleteAudienceGenerationJobOperation = () =>
  ({
    name: "DeleteAudienceGenerationJob",
    method: "DELETE",
    path: "/audience-generation-job/:audienceGenerationJobArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteAudienceGenerationJobRequest.mapFields(
        FxStruct_pick(["audienceGenerationJobArn"]),
      ),
    },
    input: Schemas_DeleteAudienceGenerationJobRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorConflictException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const deleteAudienceModelOperation = () =>
  ({
    name: "DeleteAudienceModel",
    method: "DELETE",
    path: "/audience-model/:audienceModelArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteAudienceModelRequest.mapFields(
        FxStruct_pick(["audienceModelArn"]),
      ),
    },
    input: Schemas_DeleteAudienceModelRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorConflictException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const deleteConfiguredAudienceModelOperation = () =>
  ({
    name: "DeleteConfiguredAudienceModel",
    method: "DELETE",
    path: "/configured-audience-model/:configuredAudienceModelArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteConfiguredAudienceModelRequest.mapFields(
        FxStruct_pick(["configuredAudienceModelArn"]),
      ),
    },
    input: Schemas_DeleteConfiguredAudienceModelRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorConflictException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const deleteConfiguredAudienceModelPolicyOperation = () =>
  ({
    name: "DeleteConfiguredAudienceModelPolicy",
    method: "DELETE",
    path: "/configured-audience-model/:configuredAudienceModelArn/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteConfiguredAudienceModelPolicyRequest.mapFields(
        FxStruct_pick(["configuredAudienceModelArn"]),
      ),
    },
    input: Schemas_DeleteConfiguredAudienceModelPolicyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const deleteConfiguredModelAlgorithmOperation = () =>
  ({
    name: "DeleteConfiguredModelAlgorithm",
    method: "DELETE",
    path: "/configured-model-algorithms/:configuredModelAlgorithmArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteConfiguredModelAlgorithmRequest.mapFields(
        FxStruct_pick(["configuredModelAlgorithmArn"]),
      ),
    },
    input: Schemas_DeleteConfiguredModelAlgorithmRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorConflictException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const deleteConfiguredModelAlgorithmAssociationOperation = () =>
  ({
    name: "DeleteConfiguredModelAlgorithmAssociation",
    method: "DELETE",
    path: "/memberships/:membershipIdentifier/configured-model-algorithm-associations/:configuredModelAlgorithmAssociationArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_DeleteConfiguredModelAlgorithmAssociationRequest.mapFields(
          FxStruct_pick([
            "membershipIdentifier",
            "configuredModelAlgorithmAssociationArn",
          ]),
        ),
    },
    input: Schemas_DeleteConfiguredModelAlgorithmAssociationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorConflictException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const deleteMLConfigurationOperation = () =>
  ({
    name: "DeleteMLConfiguration",
    method: "DELETE",
    path: "/memberships/:membershipIdentifier/ml-configurations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteMLConfigurationRequest.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
    },
    input: Schemas_DeleteMLConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const deleteMLInputChannelDataOperation = () =>
  ({
    name: "DeleteMLInputChannelData",
    method: "DELETE",
    path: "/memberships/:membershipIdentifier/ml-input-channels/:mlInputChannelArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteMLInputChannelDataRequest.mapFields(
        FxStruct_pick(["membershipIdentifier", "mlInputChannelArn"]),
      ),
    },
    input: Schemas_DeleteMLInputChannelDataRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorConflictException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const deleteTrainedModelOutputOperation = () =>
  ({
    name: "DeleteTrainedModelOutput",
    method: "DELETE",
    path: "/memberships/:membershipIdentifier/trained-models/:trainedModelArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteTrainedModelOutputRequest.mapFields(
        FxStruct_pick(["membershipIdentifier", "trainedModelArn"]),
      ),
      query: Schemas_DeleteTrainedModelOutputRequest.mapFields(
        FxStruct_pick(["versionIdentifier"]),
      ),
    },
    input: Schemas_DeleteTrainedModelOutputRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorConflictException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const deleteTrainingDatasetOperation = () =>
  ({
    name: "DeleteTrainingDataset",
    method: "DELETE",
    path: "/training-dataset/:trainingDatasetArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteTrainingDatasetRequest.mapFields(
        FxStruct_pick(["trainingDatasetArn"]),
      ),
    },
    input: Schemas_DeleteTrainingDatasetRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorConflictException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const getAudienceGenerationJobOperation = () =>
  ({
    name: "GetAudienceGenerationJob",
    method: "GET",
    path: "/audience-generation-job/:audienceGenerationJobArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAudienceGenerationJobRequest.mapFields(
        FxStruct_pick(["audienceGenerationJobArn"]),
      ),
    },
    input: Schemas_GetAudienceGenerationJobRequest,
    output: Schemas_GetAudienceGenerationJobResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const getAudienceModelOperation = () =>
  ({
    name: "GetAudienceModel",
    method: "GET",
    path: "/audience-model/:audienceModelArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAudienceModelRequest.mapFields(
        FxStruct_pick(["audienceModelArn"]),
      ),
    },
    input: Schemas_GetAudienceModelRequest,
    output: Schemas_GetAudienceModelResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const getCollaborationConfiguredModelAlgorithmAssociationOperation = () =>
  ({
    name: "GetCollaborationConfiguredModelAlgorithmAssociation",
    method: "GET",
    path: "/collaborations/:collaborationIdentifier/configured-model-algorithm-associations/:configuredModelAlgorithmAssociationArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_GetCollaborationConfiguredModelAlgorithmAssociationRequest.mapFields(
          FxStruct_pick([
            "collaborationIdentifier",
            "configuredModelAlgorithmAssociationArn",
          ]),
        ),
    },
    input: Schemas_GetCollaborationConfiguredModelAlgorithmAssociationRequest,
    output:
      Schemas_GetCollaborationConfiguredModelAlgorithmAssociationResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const getCollaborationMLInputChannelOperation = () =>
  ({
    name: "GetCollaborationMLInputChannel",
    method: "GET",
    path: "/collaborations/:collaborationIdentifier/ml-input-channels/:mlInputChannelArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCollaborationMLInputChannelRequest.mapFields(
        FxStruct_pick(["collaborationIdentifier", "mlInputChannelArn"]),
      ),
    },
    input: Schemas_GetCollaborationMLInputChannelRequest,
    output: Schemas_GetCollaborationMLInputChannelResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const getCollaborationTrainedModelOperation = () =>
  ({
    name: "GetCollaborationTrainedModel",
    method: "GET",
    path: "/collaborations/:collaborationIdentifier/trained-models/:trainedModelArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCollaborationTrainedModelRequest.mapFields(
        FxStruct_pick(["trainedModelArn", "collaborationIdentifier"]),
      ),
      query: Schemas_GetCollaborationTrainedModelRequest.mapFields(
        FxStruct_pick(["versionIdentifier"]),
      ),
    },
    input: Schemas_GetCollaborationTrainedModelRequest,
    output: Schemas_GetCollaborationTrainedModelResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const getConfiguredAudienceModelOperation = () =>
  ({
    name: "GetConfiguredAudienceModel",
    method: "GET",
    path: "/configured-audience-model/:configuredAudienceModelArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetConfiguredAudienceModelRequest.mapFields(
        FxStruct_pick(["configuredAudienceModelArn"]),
      ),
    },
    input: Schemas_GetConfiguredAudienceModelRequest,
    output: Schemas_GetConfiguredAudienceModelResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const getConfiguredAudienceModelPolicyOperation = () =>
  ({
    name: "GetConfiguredAudienceModelPolicy",
    method: "GET",
    path: "/configured-audience-model/:configuredAudienceModelArn/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetConfiguredAudienceModelPolicyRequest.mapFields(
        FxStruct_pick(["configuredAudienceModelArn"]),
      ),
    },
    input: Schemas_GetConfiguredAudienceModelPolicyRequest,
    output: Schemas_GetConfiguredAudienceModelPolicyResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const getConfiguredModelAlgorithmOperation = () =>
  ({
    name: "GetConfiguredModelAlgorithm",
    method: "GET",
    path: "/configured-model-algorithms/:configuredModelAlgorithmArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetConfiguredModelAlgorithmRequest.mapFields(
        FxStruct_pick(["configuredModelAlgorithmArn"]),
      ),
    },
    input: Schemas_GetConfiguredModelAlgorithmRequest,
    output: Schemas_GetConfiguredModelAlgorithmResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const getConfiguredModelAlgorithmAssociationOperation = () =>
  ({
    name: "GetConfiguredModelAlgorithmAssociation",
    method: "GET",
    path: "/memberships/:membershipIdentifier/configured-model-algorithm-associations/:configuredModelAlgorithmAssociationArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetConfiguredModelAlgorithmAssociationRequest.mapFields(
        FxStruct_pick([
          "membershipIdentifier",
          "configuredModelAlgorithmAssociationArn",
        ]),
      ),
    },
    input: Schemas_GetConfiguredModelAlgorithmAssociationRequest,
    output: Schemas_GetConfiguredModelAlgorithmAssociationResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const getMLConfigurationOperation = () =>
  ({
    name: "GetMLConfiguration",
    method: "GET",
    path: "/memberships/:membershipIdentifier/ml-configurations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMLConfigurationRequest.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
    },
    input: Schemas_GetMLConfigurationRequest,
    output: Schemas_GetMLConfigurationResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const getMLInputChannelOperation = () =>
  ({
    name: "GetMLInputChannel",
    method: "GET",
    path: "/memberships/:membershipIdentifier/ml-input-channels/:mlInputChannelArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMLInputChannelRequest.mapFields(
        FxStruct_pick(["membershipIdentifier", "mlInputChannelArn"]),
      ),
    },
    input: Schemas_GetMLInputChannelRequest,
    output: Schemas_GetMLInputChannelResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const getTrainedModelOperation = () =>
  ({
    name: "GetTrainedModel",
    method: "GET",
    path: "/memberships/:membershipIdentifier/trained-models/:trainedModelArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetTrainedModelRequest.mapFields(
        FxStruct_pick(["membershipIdentifier", "trainedModelArn"]),
      ),
      query: Schemas_GetTrainedModelRequest.mapFields(
        FxStruct_pick(["versionIdentifier"]),
      ),
    },
    input: Schemas_GetTrainedModelRequest,
    output: Schemas_GetTrainedModelResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const getTrainedModelInferenceJobOperation = () =>
  ({
    name: "GetTrainedModelInferenceJob",
    method: "GET",
    path: "/memberships/:membershipIdentifier/trained-model-inference-jobs/:trainedModelInferenceJobArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetTrainedModelInferenceJobRequest.mapFields(
        FxStruct_pick(["membershipIdentifier", "trainedModelInferenceJobArn"]),
      ),
    },
    input: Schemas_GetTrainedModelInferenceJobRequest,
    output: Schemas_GetTrainedModelInferenceJobResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const getTrainingDatasetOperation = () =>
  ({
    name: "GetTrainingDataset",
    method: "GET",
    path: "/training-dataset/:trainingDatasetArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetTrainingDatasetRequest.mapFields(
        FxStruct_pick(["trainingDatasetArn"]),
      ),
    },
    input: Schemas_GetTrainingDatasetRequest,
    output: Schemas_GetTrainingDatasetResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const listAudienceExportJobsOperation = () =>
  ({
    name: "ListAudienceExportJobs",
    method: "GET",
    path: "/audience-export-job",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAudienceExportJobsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "audienceGenerationJobArn"]),
      ),
    },
    input: Schemas_ListAudienceExportJobsRequest,
    output: Schemas_ListAudienceExportJobsResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const listAudienceGenerationJobsOperation = () =>
  ({
    name: "ListAudienceGenerationJobs",
    method: "GET",
    path: "/audience-generation-job",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAudienceGenerationJobsRequest.mapFields(
        FxStruct_pick([
          "configuredAudienceModelArn",
          "nextToken",
          "maxResults",
          "collaborationId",
        ]),
      ),
    },
    input: Schemas_ListAudienceGenerationJobsRequest,
    output: Schemas_ListAudienceGenerationJobsResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const listAudienceModelsOperation = () =>
  ({
    name: "ListAudienceModels",
    method: "GET",
    path: "/audience-model",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAudienceModelsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListAudienceModelsRequest,
    output: Schemas_ListAudienceModelsResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const listCollaborationConfiguredModelAlgorithmAssociationsOperation = () =>
  ({
    name: "ListCollaborationConfiguredModelAlgorithmAssociations",
    method: "GET",
    path: "/collaborations/:collaborationIdentifier/configured-model-algorithm-associations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_ListCollaborationConfiguredModelAlgorithmAssociationsRequest.mapFields(
          FxStruct_pick(["collaborationIdentifier"]),
        ),
      query:
        Schemas_ListCollaborationConfiguredModelAlgorithmAssociationsRequest.mapFields(
          FxStruct_pick(["nextToken", "maxResults"]),
        ),
    },
    input: Schemas_ListCollaborationConfiguredModelAlgorithmAssociationsRequest,
    output:
      Schemas_ListCollaborationConfiguredModelAlgorithmAssociationsResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const listCollaborationMLInputChannelsOperation = () =>
  ({
    name: "ListCollaborationMLInputChannels",
    method: "GET",
    path: "/collaborations/:collaborationIdentifier/ml-input-channels",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListCollaborationMLInputChannelsRequest.mapFields(
        FxStruct_pick(["collaborationIdentifier"]),
      ),
      query: Schemas_ListCollaborationMLInputChannelsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListCollaborationMLInputChannelsRequest,
    output: Schemas_ListCollaborationMLInputChannelsResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const listCollaborationTrainedModelExportJobsOperation = () =>
  ({
    name: "ListCollaborationTrainedModelExportJobs",
    method: "GET",
    path: "/collaborations/:collaborationIdentifier/trained-models/:trainedModelArn/export-jobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListCollaborationTrainedModelExportJobsRequest.mapFields(
        FxStruct_pick(["trainedModelArn", "collaborationIdentifier"]),
      ),
      query: Schemas_ListCollaborationTrainedModelExportJobsRequest.mapFields(
        FxStruct_pick([
          "nextToken",
          "maxResults",
          "trainedModelVersionIdentifier",
        ]),
      ),
    },
    input: Schemas_ListCollaborationTrainedModelExportJobsRequest,
    output: Schemas_ListCollaborationTrainedModelExportJobsResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const listCollaborationTrainedModelInferenceJobsOperation = () =>
  ({
    name: "ListCollaborationTrainedModelInferenceJobs",
    method: "GET",
    path: "/collaborations/:collaborationIdentifier/trained-model-inference-jobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_ListCollaborationTrainedModelInferenceJobsRequest.mapFields(
          FxStruct_pick(["collaborationIdentifier"]),
        ),
      query:
        Schemas_ListCollaborationTrainedModelInferenceJobsRequest.mapFields(
          FxStruct_pick([
            "nextToken",
            "maxResults",
            "trainedModelArn",
            "trainedModelVersionIdentifier",
          ]),
        ),
    },
    input: Schemas_ListCollaborationTrainedModelInferenceJobsRequest,
    output: Schemas_ListCollaborationTrainedModelInferenceJobsResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const listCollaborationTrainedModelsOperation = () =>
  ({
    name: "ListCollaborationTrainedModels",
    method: "GET",
    path: "/collaborations/:collaborationIdentifier/trained-models",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListCollaborationTrainedModelsRequest.mapFields(
        FxStruct_pick(["collaborationIdentifier"]),
      ),
      query: Schemas_ListCollaborationTrainedModelsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListCollaborationTrainedModelsRequest,
    output: Schemas_ListCollaborationTrainedModelsResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const listConfiguredAudienceModelsOperation = () =>
  ({
    name: "ListConfiguredAudienceModels",
    method: "GET",
    path: "/configured-audience-model",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListConfiguredAudienceModelsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListConfiguredAudienceModelsRequest,
    output: Schemas_ListConfiguredAudienceModelsResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const listConfiguredModelAlgorithmAssociationsOperation = () =>
  ({
    name: "ListConfiguredModelAlgorithmAssociations",
    method: "GET",
    path: "/memberships/:membershipIdentifier/configured-model-algorithm-associations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListConfiguredModelAlgorithmAssociationsRequest.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
      query: Schemas_ListConfiguredModelAlgorithmAssociationsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListConfiguredModelAlgorithmAssociationsRequest,
    output: Schemas_ListConfiguredModelAlgorithmAssociationsResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const listConfiguredModelAlgorithmsOperation = () =>
  ({
    name: "ListConfiguredModelAlgorithms",
    method: "GET",
    path: "/configured-model-algorithms",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListConfiguredModelAlgorithmsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListConfiguredModelAlgorithmsRequest,
    output: Schemas_ListConfiguredModelAlgorithmsResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const listMLInputChannelsOperation = () =>
  ({
    name: "ListMLInputChannels",
    method: "GET",
    path: "/memberships/:membershipIdentifier/ml-input-channels",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListMLInputChannelsRequest.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
      query: Schemas_ListMLInputChannelsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListMLInputChannelsRequest,
    output: Schemas_ListMLInputChannelsResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const listTrainedModelInferenceJobsOperation = () =>
  ({
    name: "ListTrainedModelInferenceJobs",
    method: "GET",
    path: "/memberships/:membershipIdentifier/trained-model-inference-jobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTrainedModelInferenceJobsRequest.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
      query: Schemas_ListTrainedModelInferenceJobsRequest.mapFields(
        FxStruct_pick([
          "nextToken",
          "maxResults",
          "trainedModelArn",
          "trainedModelVersionIdentifier",
        ]),
      ),
    },
    input: Schemas_ListTrainedModelInferenceJobsRequest,
    output: Schemas_ListTrainedModelInferenceJobsResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const listTrainedModelVersionsOperation = () =>
  ({
    name: "ListTrainedModelVersions",
    method: "GET",
    path: "/memberships/:membershipIdentifier/trained-models/:trainedModelArn/versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTrainedModelVersionsRequest.mapFields(
        FxStruct_pick(["membershipIdentifier", "trainedModelArn"]),
      ),
      query: Schemas_ListTrainedModelVersionsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "status"]),
      ),
    },
    input: Schemas_ListTrainedModelVersionsRequest,
    output: Schemas_ListTrainedModelVersionsResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const listTrainedModelsOperation = () =>
  ({
    name: "ListTrainedModels",
    method: "GET",
    path: "/memberships/:membershipIdentifier/trained-models",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTrainedModelsRequest.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
      query: Schemas_ListTrainedModelsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListTrainedModelsRequest,
    output: Schemas_ListTrainedModelsResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const listTrainingDatasetsOperation = () =>
  ({
    name: "ListTrainingDatasets",
    method: "GET",
    path: "/training-dataset",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListTrainingDatasetsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListTrainingDatasetsRequest,
    output: Schemas_ListTrainingDatasetsResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const putConfiguredAudienceModelPolicyOperation = () =>
  ({
    name: "PutConfiguredAudienceModelPolicy",
    method: "PUT",
    path: "/configured-audience-model/:configuredAudienceModelArn/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutConfiguredAudienceModelPolicyRequest.mapFields(
        FxStruct_pick(["configuredAudienceModelArn"]),
      ),
      payload: Schemas_PutConfiguredAudienceModelPolicyRequest.mapFields(
        FxStruct_pick([
          "policyExistenceCondition",
          "previousPolicyHash",
          "configuredAudienceModelPolicy",
        ]),
      ),
    },
    input: Schemas_PutConfiguredAudienceModelPolicyRequest,
    output: Schemas_PutConfiguredAudienceModelPolicyResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const putMLConfigurationOperation = () =>
  ({
    name: "PutMLConfiguration",
    method: "PUT",
    path: "/memberships/:membershipIdentifier/ml-configurations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutMLConfigurationRequest.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
      payload: Schemas_PutMLConfigurationRequest.mapFields(
        FxStruct_pick(["defaultOutputLocation"]),
      ),
    },
    input: Schemas_PutMLConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const startAudienceExportJobOperation = () =>
  ({
    name: "StartAudienceExportJob",
    method: "POST",
    path: "/audience-export-job",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartAudienceExportJobRequest.mapFields(
        FxStruct_pick([
          "audienceSize",
          "audienceGenerationJobArn",
          "name",
          "description",
        ]),
      ),
    },
    input: Schemas_StartAudienceExportJobRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorConflictException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorServiceQuotaExceededException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const startAudienceGenerationJobOperation = () =>
  ({
    name: "StartAudienceGenerationJob",
    method: "POST",
    path: "/audience-generation-job",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartAudienceGenerationJobRequest.mapFields(
        FxStruct_pick([
          "configuredAudienceModelArn",
          "includeSeedInOutput",
          "name",
          "description",
          "seedAudience",
          "collaborationId",
          "tags",
        ]),
      ),
    },
    input: Schemas_StartAudienceGenerationJobRequest,
    output: Schemas_StartAudienceGenerationJobResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorConflictException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorServiceQuotaExceededException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const startTrainedModelExportJobOperation = () =>
  ({
    name: "StartTrainedModelExportJob",
    method: "POST",
    path: "/memberships/:membershipIdentifier/trained-models/:trainedModelArn/export-jobs",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartTrainedModelExportJobRequest.mapFields(
        FxStruct_pick(["membershipIdentifier", "trainedModelArn"]),
      ),
      payload: Schemas_StartTrainedModelExportJobRequest.mapFields(
        FxStruct_pick([
          "name",
          "description",
          "outputConfiguration",
          "trainedModelVersionIdentifier",
        ]),
      ),
    },
    input: Schemas_StartTrainedModelExportJobRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorConflictException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const startTrainedModelInferenceJobOperation = () =>
  ({
    name: "StartTrainedModelInferenceJob",
    method: "POST",
    path: "/memberships/:membershipIdentifier/trained-model-inference-jobs",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartTrainedModelInferenceJobRequest.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
      payload: Schemas_StartTrainedModelInferenceJobRequest.mapFields(
        FxStruct_pick([
          "containerExecutionParameters",
          "kmsKeyArn",
          "description",
          "mlModelInferencePayerAccountId",
          "configuredModelAlgorithmAssociationArn",
          "tags",
          "environment",
          "resourceConfig",
          "name",
          "outputConfiguration",
          "trainedModelArn",
          "dataSource",
          "trainedModelVersionIdentifier",
        ]),
      ),
    },
    input: Schemas_StartTrainedModelInferenceJobRequest,
    output: Schemas_StartTrainedModelInferenceJobResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorConflictException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorServiceQuotaExceededException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

const updateConfiguredAudienceModelOperation = () =>
  ({
    name: "UpdateConfiguredAudienceModel",
    method: "PATCH",
    path: "/configured-audience-model/:configuredAudienceModelArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateConfiguredAudienceModelRequest.mapFields(
        FxStruct_pick(["configuredAudienceModelArn"]),
      ),
      payload: Schemas_UpdateConfiguredAudienceModelRequest.mapFields(
        FxStruct_pick([
          "audienceSizeConfig",
          "minMatchingSeedSize",
          "outputConfig",
          "description",
          "audienceModelArn",
          "sharedAudienceMetrics",
        ]),
      ),
    },
    input: Schemas_UpdateConfiguredAudienceModelRequest,
    output: Schemas_UpdateConfiguredAudienceModelResponseContent,
    errors: [
      cleanRoomsMlErrorAccessDeniedException,
      cleanRoomsMlErrorConflictException,
      cleanRoomsMlErrorResourceNotFoundException,
      cleanRoomsMlErrorThrottlingException,
      cleanRoomsMlErrorValidationException,
    ],
  }) as const;

/** Submits a request to cancel the trained model job. Success means AWS accepted the request. */
export const makeCancelTrainedModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(cancelTrainedModelOperation()),
  );

/** Submits a request to cancel a trained model inference job. Success means AWS accepted the request. */
export const makeCancelTrainedModelInferenceJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(
      cancelTrainedModelInferenceJobOperation(),
    ),
  );

/** Defines the information necessary to create an audience model. An audience model is a machine learning model that Clean Rooms ML trains to measure similarity between users. Clean Rooms ML manages training and storing the audience model. The audience model can be used in multiple calls to the StartAudienceGenerationJob API. */
export const makeCreateAudienceModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(createAudienceModelOperation()),
  );

/** Defines the information necessary to create a configured audience model. */
export const makeCreateConfiguredAudienceModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(
      createConfiguredAudienceModelOperation(),
    ),
  );

/** Creates a configured model algorithm using a container image stored in an ECR repository. */
export const makeCreateConfiguredModelAlgorithm = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(
      createConfiguredModelAlgorithmOperation(),
    ),
  );

/** Associates a configured model algorithm to a collaboration for use by any member of the collaboration. */
export const makeCreateConfiguredModelAlgorithmAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(
      createConfiguredModelAlgorithmAssociationOperation(),
    ),
  );

/** Provides the information to create an ML input channel. An ML input channel is the result of a query that can be used for ML modeling. */
export const makeCreateMLInputChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(createMLInputChannelOperation()),
  );

/** Creates a trained model from an associated configured model algorithm using data from any member of the collaboration. */
export const makeCreateTrainedModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(createTrainedModelOperation()),
  );

/** Defines the information necessary to create a training dataset. In Clean Rooms ML, the TrainingDataset is metadata that points to a Glue table, which is read only during AudienceModel creation. */
export const makeCreateTrainingDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(createTrainingDatasetOperation()),
  );

/** Deletes the specified audience generation job, and removes all data associated with the job. Success means AWS accepted the request. */
export const makeDeleteAudienceGenerationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(
      deleteAudienceGenerationJobOperation(),
    ),
  );

/** Specifies an audience model that you want to delete. You can't delete an audience model if there are any configured audience models that depend on the audience model. Success means AWS accepted the request. */
export const makeDeleteAudienceModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(deleteAudienceModelOperation()),
  );

/** Deletes the specified configured audience model. You can't delete a configured audience model if there are any lookalike models that use the configured audience model. If you delete a configured audience model, it will be removed from any collaborations that it is associated to. Success means AWS accepted the request. */
export const makeDeleteConfiguredAudienceModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(
      deleteConfiguredAudienceModelOperation(),
    ),
  );

/** Deletes the specified configured audience model policy. Success means AWS accepted the request. */
export const makeDeleteConfiguredAudienceModelPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(
      deleteConfiguredAudienceModelPolicyOperation(),
    ),
  );

/** Deletes a configured model algorithm. Success means AWS accepted the request. */
export const makeDeleteConfiguredModelAlgorithm = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(
      deleteConfiguredModelAlgorithmOperation(),
    ),
  );

/** Deletes a configured model algorithm association. Success means AWS accepted the request. */
export const makeDeleteConfiguredModelAlgorithmAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(
      deleteConfiguredModelAlgorithmAssociationOperation(),
    ),
  );

/** Deletes a ML modeling configuration. Success means AWS accepted the request. */
export const makeDeleteMLConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(deleteMLConfigurationOperation()),
  );

/** Provides the information necessary to delete an ML input channel. Success means AWS accepted the request. */
export const makeDeleteMLInputChannelData = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(deleteMLInputChannelDataOperation()),
  );

/** Deletes the model artifacts stored by the service. Success means AWS accepted the request. */
export const makeDeleteTrainedModelOutput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(deleteTrainedModelOutputOperation()),
  );

/** Specifies a training dataset that you want to delete. You can't delete a training dataset if there are any audience models that depend on the training dataset. In Clean Rooms ML, the TrainingDataset is metadata that points to a Glue table, which is read only during AudienceModel creation. This action deletes the metadata. Success means AWS accepted the request. */
export const makeDeleteTrainingDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(deleteTrainingDatasetOperation()),
  );

/** Returns information about an audience generation job. */
export const makeGetAudienceGenerationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(getAudienceGenerationJobOperation()),
  );

/** Returns information about an audience model */
export const makeGetAudienceModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(getAudienceModelOperation()),
  );

/** Returns information about the configured model algorithm association in a collaboration. */
export const makeGetCollaborationConfiguredModelAlgorithmAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(
      getCollaborationConfiguredModelAlgorithmAssociationOperation(),
    ),
  );

/** Returns information about a specific ML input channel in a collaboration. */
export const makeGetCollaborationMLInputChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(
      getCollaborationMLInputChannelOperation(),
    ),
  );

/** Returns information about a trained model in a collaboration. */
export const makeGetCollaborationTrainedModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(
      getCollaborationTrainedModelOperation(),
    ),
  );

/** Returns information about a specified configured audience model. */
export const makeGetConfiguredAudienceModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(
      getConfiguredAudienceModelOperation(),
    ),
  );

/** Returns information about a configured audience model policy. */
export const makeGetConfiguredAudienceModelPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(
      getConfiguredAudienceModelPolicyOperation(),
    ),
  );

/** Returns information about a configured model algorithm. */
export const makeGetConfiguredModelAlgorithm = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(
      getConfiguredModelAlgorithmOperation(),
    ),
  );

/** Returns information about a configured model algorithm association. */
export const makeGetConfiguredModelAlgorithmAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(
      getConfiguredModelAlgorithmAssociationOperation(),
    ),
  );

/** Returns information about a specific ML configuration. */
export const makeGetMLConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(getMLConfigurationOperation()),
  );

/** Returns information about an ML input channel. */
export const makeGetMLInputChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(getMLInputChannelOperation()),
  );

/** Returns information about a trained model. */
export const makeGetTrainedModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(getTrainedModelOperation()),
  );

/** Returns information about a trained model inference job. */
export const makeGetTrainedModelInferenceJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(
      getTrainedModelInferenceJobOperation(),
    ),
  );

/** Returns information about a training dataset. */
export const makeGetTrainingDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(getTrainingDatasetOperation()),
  );

/** Returns a list of the audience export jobs. This call returns one page. Use listAudienceExportJobsPages to read subsequent pages. */
export const makeListAudienceExportJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(listAudienceExportJobsOperation()),
  );

/** Returns a list of audience generation jobs. This call returns one page. Use listAudienceGenerationJobsPages to read subsequent pages. */
export const makeListAudienceGenerationJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(
      listAudienceGenerationJobsOperation(),
    ),
  );

/** Returns a list of audience models. This call returns one page. Use listAudienceModelsPages to read subsequent pages. */
export const makeListAudienceModels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(listAudienceModelsOperation()),
  );

/** Returns a list of the configured model algorithm associations in a collaboration. This call returns one page. Use listCollaborationConfiguredModelAlgorithmAssociationsPages to read subsequent pages. */
export const makeListCollaborationConfiguredModelAlgorithmAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(
      listCollaborationConfiguredModelAlgorithmAssociationsOperation(),
    ),
  );

/** Returns a list of the ML input channels in a collaboration. This call returns one page. Use listCollaborationMLInputChannelsPages to read subsequent pages. */
export const makeListCollaborationMLInputChannels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(
      listCollaborationMLInputChannelsOperation(),
    ),
  );

/** Returns a list of the export jobs for a trained model in a collaboration. This call returns one page. Use listCollaborationTrainedModelExportJobsPages to read subsequent pages. */
export const makeListCollaborationTrainedModelExportJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(
      listCollaborationTrainedModelExportJobsOperation(),
    ),
  );

/** Returns a list of trained model inference jobs in a specified collaboration. This call returns one page. Use listCollaborationTrainedModelInferenceJobsPages to read subsequent pages. */
export const makeListCollaborationTrainedModelInferenceJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(
      listCollaborationTrainedModelInferenceJobsOperation(),
    ),
  );

/** Returns a list of the trained models in a collaboration. This call returns one page. Use listCollaborationTrainedModelsPages to read subsequent pages. */
export const makeListCollaborationTrainedModels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(
      listCollaborationTrainedModelsOperation(),
    ),
  );

/** Returns a list of the configured audience models. This call returns one page. Use listConfiguredAudienceModelsPages to read subsequent pages. */
export const makeListConfiguredAudienceModels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(
      listConfiguredAudienceModelsOperation(),
    ),
  );

/** Returns a list of configured model algorithm associations. This call returns one page. Use listConfiguredModelAlgorithmAssociationsPages to read subsequent pages. */
export const makeListConfiguredModelAlgorithmAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(
      listConfiguredModelAlgorithmAssociationsOperation(),
    ),
  );

/** Returns a list of configured model algorithms. This call returns one page. Use listConfiguredModelAlgorithmsPages to read subsequent pages. */
export const makeListConfiguredModelAlgorithms = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(
      listConfiguredModelAlgorithmsOperation(),
    ),
  );

/** Returns a list of ML input channels. This call returns one page. Use listMLInputChannelsPages to read subsequent pages. */
export const makeListMLInputChannels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(listMLInputChannelsOperation()),
  );

/** Returns a list of tags for a provided resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(listTagsForResourceOperation()),
  );

/** Returns a list of trained model inference jobs that match the request parameters. This call returns one page. Use listTrainedModelInferenceJobsPages to read subsequent pages. */
export const makeListTrainedModelInferenceJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(
      listTrainedModelInferenceJobsOperation(),
    ),
  );

/** Returns a list of trained model versions for a specified trained model. This operation allows you to view all versions of a trained model, including information about their status and creation details. You can use this to track the evolution of your trained models and select specific versions for inference or further training. This call returns one page. Use listTrainedModelVersionsPages to read subsequent pages. */
export const makeListTrainedModelVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(listTrainedModelVersionsOperation()),
  );

/** Returns a list of trained models. This call returns one page. Use listTrainedModelsPages to read subsequent pages. */
export const makeListTrainedModels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(listTrainedModelsOperation()),
  );

/** Returns a list of training datasets. This call returns one page. Use listTrainingDatasetsPages to read subsequent pages. */
export const makeListTrainingDatasets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(listTrainingDatasetsOperation()),
  );

/** Create or update the resource policy for a configured audience model. */
export const makePutConfiguredAudienceModelPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(
      putConfiguredAudienceModelPolicyOperation(),
    ),
  );

/** Assigns information about an ML configuration. Success means AWS accepted the request. */
export const makePutMLConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(putMLConfigurationOperation()),
  );

/** Export an audience of a specified size after you have generated an audience. Success means AWS accepted the request. */
export const makeStartAudienceExportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(startAudienceExportJobOperation()),
  );

/** Information necessary to start the audience generation job. */
export const makeStartAudienceGenerationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(
      startAudienceGenerationJobOperation(),
    ),
  );

/** Provides the information necessary to start a trained model export job. Success means AWS accepted the request. */
export const makeStartTrainedModelExportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(
      startTrainedModelExportJobOperation(),
    ),
  );

/** Defines the information necessary to begin a trained model inference job. */
export const makeStartTrainedModelInferenceJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(
      startTrainedModelInferenceJobOperation(),
    ),
  );

/** Adds metadata tags to a specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(tagResourceOperation()),
  );

/** Removes metadata tags from a specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(untagResourceOperation()),
  );

/** Provides the information necessary to update a configured audience model. Updates that impact audience generation jobs take effect when a new job starts, but do not impact currently running jobs. */
export const makeUpdateConfiguredAudienceModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsMlService)(
      updateConfiguredAudienceModelOperation(),
    ),
  );

/** The makeCleanRoomsMLClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCleanRoomsMLClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(cleanRoomsMlService);
    const bindOperationPages = aws.bindOperationPages(cleanRoomsMlService);
    const listAudienceExportJobsOperationDefinition =
      listAudienceExportJobsOperation();
    const listAudienceGenerationJobsOperationDefinition =
      listAudienceGenerationJobsOperation();
    const listAudienceModelsOperationDefinition = listAudienceModelsOperation();
    const listCollaborationConfiguredModelAlgorithmAssociationsOperationDefinition =
      listCollaborationConfiguredModelAlgorithmAssociationsOperation();
    const listCollaborationMLInputChannelsOperationDefinition =
      listCollaborationMLInputChannelsOperation();
    const listCollaborationTrainedModelExportJobsOperationDefinition =
      listCollaborationTrainedModelExportJobsOperation();
    const listCollaborationTrainedModelInferenceJobsOperationDefinition =
      listCollaborationTrainedModelInferenceJobsOperation();
    const listCollaborationTrainedModelsOperationDefinition =
      listCollaborationTrainedModelsOperation();
    const listConfiguredAudienceModelsOperationDefinition =
      listConfiguredAudienceModelsOperation();
    const listConfiguredModelAlgorithmAssociationsOperationDefinition =
      listConfiguredModelAlgorithmAssociationsOperation();
    const listConfiguredModelAlgorithmsOperationDefinition =
      listConfiguredModelAlgorithmsOperation();
    const listMLInputChannelsOperationDefinition =
      listMLInputChannelsOperation();
    const listTrainedModelInferenceJobsOperationDefinition =
      listTrainedModelInferenceJobsOperation();
    const listTrainedModelVersionsOperationDefinition =
      listTrainedModelVersionsOperation();
    const listTrainedModelsOperationDefinition = listTrainedModelsOperation();
    const listTrainingDatasetsOperationDefinition =
      listTrainingDatasetsOperation();
    return {
      /** Submits a request to cancel the trained model job. Success means AWS accepted the request. */
      cancelTrainedModel: bindOperation(cancelTrainedModelOperation()),
      /** Submits a request to cancel a trained model inference job. Success means AWS accepted the request. */
      cancelTrainedModelInferenceJob: bindOperation(
        cancelTrainedModelInferenceJobOperation(),
      ),
      /** Defines the information necessary to create an audience model. An audience model is a machine learning model that Clean Rooms ML trains to measure similarity between users. Clean Rooms ML manages training and storing the audience model. The audience model can be used in multiple calls to the StartAudienceGenerationJob API. */
      createAudienceModel: bindOperation(createAudienceModelOperation()),
      /** Defines the information necessary to create a configured audience model. */
      createConfiguredAudienceModel: bindOperation(
        createConfiguredAudienceModelOperation(),
      ),
      /** Creates a configured model algorithm using a container image stored in an ECR repository. */
      createConfiguredModelAlgorithm: bindOperation(
        createConfiguredModelAlgorithmOperation(),
      ),
      /** Associates a configured model algorithm to a collaboration for use by any member of the collaboration. */
      createConfiguredModelAlgorithmAssociation: bindOperation(
        createConfiguredModelAlgorithmAssociationOperation(),
      ),
      /** Provides the information to create an ML input channel. An ML input channel is the result of a query that can be used for ML modeling. */
      createMLInputChannel: bindOperation(createMLInputChannelOperation()),
      /** Creates a trained model from an associated configured model algorithm using data from any member of the collaboration. */
      createTrainedModel: bindOperation(createTrainedModelOperation()),
      /** Defines the information necessary to create a training dataset. In Clean Rooms ML, the TrainingDataset is metadata that points to a Glue table, which is read only during AudienceModel creation. */
      createTrainingDataset: bindOperation(createTrainingDatasetOperation()),
      /** Deletes the specified audience generation job, and removes all data associated with the job. Success means AWS accepted the request. */
      deleteAudienceGenerationJob: bindOperation(
        deleteAudienceGenerationJobOperation(),
      ),
      /** Specifies an audience model that you want to delete. You can't delete an audience model if there are any configured audience models that depend on the audience model. Success means AWS accepted the request. */
      deleteAudienceModel: bindOperation(deleteAudienceModelOperation()),
      /** Deletes the specified configured audience model. You can't delete a configured audience model if there are any lookalike models that use the configured audience model. If you delete a configured audience model, it will be removed from any collaborations that it is associated to. Success means AWS accepted the request. */
      deleteConfiguredAudienceModel: bindOperation(
        deleteConfiguredAudienceModelOperation(),
      ),
      /** Deletes the specified configured audience model policy. Success means AWS accepted the request. */
      deleteConfiguredAudienceModelPolicy: bindOperation(
        deleteConfiguredAudienceModelPolicyOperation(),
      ),
      /** Deletes a configured model algorithm. Success means AWS accepted the request. */
      deleteConfiguredModelAlgorithm: bindOperation(
        deleteConfiguredModelAlgorithmOperation(),
      ),
      /** Deletes a configured model algorithm association. Success means AWS accepted the request. */
      deleteConfiguredModelAlgorithmAssociation: bindOperation(
        deleteConfiguredModelAlgorithmAssociationOperation(),
      ),
      /** Deletes a ML modeling configuration. Success means AWS accepted the request. */
      deleteMLConfiguration: bindOperation(deleteMLConfigurationOperation()),
      /** Provides the information necessary to delete an ML input channel. Success means AWS accepted the request. */
      deleteMLInputChannelData: bindOperation(
        deleteMLInputChannelDataOperation(),
      ),
      /** Deletes the model artifacts stored by the service. Success means AWS accepted the request. */
      deleteTrainedModelOutput: bindOperation(
        deleteTrainedModelOutputOperation(),
      ),
      /** Specifies a training dataset that you want to delete. You can't delete a training dataset if there are any audience models that depend on the training dataset. In Clean Rooms ML, the TrainingDataset is metadata that points to a Glue table, which is read only during AudienceModel creation. This action deletes the metadata. Success means AWS accepted the request. */
      deleteTrainingDataset: bindOperation(deleteTrainingDatasetOperation()),
      /** Returns information about an audience generation job. */
      getAudienceGenerationJob: bindOperation(
        getAudienceGenerationJobOperation(),
      ),
      /** Returns information about an audience model */
      getAudienceModel: bindOperation(getAudienceModelOperation()),
      /** Returns information about the configured model algorithm association in a collaboration. */
      getCollaborationConfiguredModelAlgorithmAssociation: bindOperation(
        getCollaborationConfiguredModelAlgorithmAssociationOperation(),
      ),
      /** Returns information about a specific ML input channel in a collaboration. */
      getCollaborationMLInputChannel: bindOperation(
        getCollaborationMLInputChannelOperation(),
      ),
      /** Returns information about a trained model in a collaboration. */
      getCollaborationTrainedModel: bindOperation(
        getCollaborationTrainedModelOperation(),
      ),
      /** Returns information about a specified configured audience model. */
      getConfiguredAudienceModel: bindOperation(
        getConfiguredAudienceModelOperation(),
      ),
      /** Returns information about a configured audience model policy. */
      getConfiguredAudienceModelPolicy: bindOperation(
        getConfiguredAudienceModelPolicyOperation(),
      ),
      /** Returns information about a configured model algorithm. */
      getConfiguredModelAlgorithm: bindOperation(
        getConfiguredModelAlgorithmOperation(),
      ),
      /** Returns information about a configured model algorithm association. */
      getConfiguredModelAlgorithmAssociation: bindOperation(
        getConfiguredModelAlgorithmAssociationOperation(),
      ),
      /** Returns information about a specific ML configuration. */
      getMLConfiguration: bindOperation(getMLConfigurationOperation()),
      /** Returns information about an ML input channel. */
      getMLInputChannel: bindOperation(getMLInputChannelOperation()),
      /** Returns information about a trained model. */
      getTrainedModel: bindOperation(getTrainedModelOperation()),
      /** Returns information about a trained model inference job. */
      getTrainedModelInferenceJob: bindOperation(
        getTrainedModelInferenceJobOperation(),
      ),
      /** Returns information about a training dataset. */
      getTrainingDataset: bindOperation(getTrainingDatasetOperation()),
      /** Returns a list of the audience export jobs. This call returns one page. Use listAudienceExportJobsPages to read subsequent pages. */
      listAudienceExportJobs: bindOperation(
        listAudienceExportJobsOperationDefinition,
      ),
      /** Returns a list of audience generation jobs. This call returns one page. Use listAudienceGenerationJobsPages to read subsequent pages. */
      listAudienceGenerationJobs: bindOperation(
        listAudienceGenerationJobsOperationDefinition,
      ),
      /** Returns a list of audience models. This call returns one page. Use listAudienceModelsPages to read subsequent pages. */
      listAudienceModels: bindOperation(listAudienceModelsOperationDefinition),
      /** Returns a list of the configured model algorithm associations in a collaboration. This call returns one page. Use listCollaborationConfiguredModelAlgorithmAssociationsPages to read subsequent pages. */
      listCollaborationConfiguredModelAlgorithmAssociations: bindOperation(
        listCollaborationConfiguredModelAlgorithmAssociationsOperationDefinition,
      ),
      /** Returns a list of the ML input channels in a collaboration. This call returns one page. Use listCollaborationMLInputChannelsPages to read subsequent pages. */
      listCollaborationMLInputChannels: bindOperation(
        listCollaborationMLInputChannelsOperationDefinition,
      ),
      /** Returns a list of the export jobs for a trained model in a collaboration. This call returns one page. Use listCollaborationTrainedModelExportJobsPages to read subsequent pages. */
      listCollaborationTrainedModelExportJobs: bindOperation(
        listCollaborationTrainedModelExportJobsOperationDefinition,
      ),
      /** Returns a list of trained model inference jobs in a specified collaboration. This call returns one page. Use listCollaborationTrainedModelInferenceJobsPages to read subsequent pages. */
      listCollaborationTrainedModelInferenceJobs: bindOperation(
        listCollaborationTrainedModelInferenceJobsOperationDefinition,
      ),
      /** Returns a list of the trained models in a collaboration. This call returns one page. Use listCollaborationTrainedModelsPages to read subsequent pages. */
      listCollaborationTrainedModels: bindOperation(
        listCollaborationTrainedModelsOperationDefinition,
      ),
      /** Returns a list of the configured audience models. This call returns one page. Use listConfiguredAudienceModelsPages to read subsequent pages. */
      listConfiguredAudienceModels: bindOperation(
        listConfiguredAudienceModelsOperationDefinition,
      ),
      /** Returns a list of configured model algorithm associations. This call returns one page. Use listConfiguredModelAlgorithmAssociationsPages to read subsequent pages. */
      listConfiguredModelAlgorithmAssociations: bindOperation(
        listConfiguredModelAlgorithmAssociationsOperationDefinition,
      ),
      /** Returns a list of configured model algorithms. This call returns one page. Use listConfiguredModelAlgorithmsPages to read subsequent pages. */
      listConfiguredModelAlgorithms: bindOperation(
        listConfiguredModelAlgorithmsOperationDefinition,
      ),
      /** Returns a list of ML input channels. This call returns one page. Use listMLInputChannelsPages to read subsequent pages. */
      listMLInputChannels: bindOperation(
        listMLInputChannelsOperationDefinition,
      ),
      /** Returns a list of tags for a provided resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Returns a list of trained model inference jobs that match the request parameters. This call returns one page. Use listTrainedModelInferenceJobsPages to read subsequent pages. */
      listTrainedModelInferenceJobs: bindOperation(
        listTrainedModelInferenceJobsOperationDefinition,
      ),
      /** Returns a list of trained model versions for a specified trained model. This operation allows you to view all versions of a trained model, including information about their status and creation details. You can use this to track the evolution of your trained models and select specific versions for inference or further training. This call returns one page. Use listTrainedModelVersionsPages to read subsequent pages. */
      listTrainedModelVersions: bindOperation(
        listTrainedModelVersionsOperationDefinition,
      ),
      /** Returns a list of trained models. This call returns one page. Use listTrainedModelsPages to read subsequent pages. */
      listTrainedModels: bindOperation(listTrainedModelsOperationDefinition),
      /** Returns a list of training datasets. This call returns one page. Use listTrainingDatasetsPages to read subsequent pages. */
      listTrainingDatasets: bindOperation(
        listTrainingDatasetsOperationDefinition,
      ),
      /** Create or update the resource policy for a configured audience model. */
      putConfiguredAudienceModelPolicy: bindOperation(
        putConfiguredAudienceModelPolicyOperation(),
      ),
      /** Assigns information about an ML configuration. Success means AWS accepted the request. */
      putMLConfiguration: bindOperation(putMLConfigurationOperation()),
      /** Export an audience of a specified size after you have generated an audience. Success means AWS accepted the request. */
      startAudienceExportJob: bindOperation(startAudienceExportJobOperation()),
      /** Information necessary to start the audience generation job. */
      startAudienceGenerationJob: bindOperation(
        startAudienceGenerationJobOperation(),
      ),
      /** Provides the information necessary to start a trained model export job. Success means AWS accepted the request. */
      startTrainedModelExportJob: bindOperation(
        startTrainedModelExportJobOperation(),
      ),
      /** Defines the information necessary to begin a trained model inference job. */
      startTrainedModelInferenceJob: bindOperation(
        startTrainedModelInferenceJobOperation(),
      ),
      /** Adds metadata tags to a specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes metadata tags from a specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Provides the information necessary to update a configured audience model. Updates that impact audience generation jobs take effect when a new job starts, but do not impact currently running jobs. */
      updateConfiguredAudienceModel: bindOperation(
        updateConfiguredAudienceModelOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAudienceExportJobsPages: bindOperationPages(
        listAudienceExportJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAudienceGenerationJobsPages: bindOperationPages(
        listAudienceGenerationJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAudienceModelsPages: bindOperationPages(
        listAudienceModelsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCollaborationConfiguredModelAlgorithmAssociationsPages:
        bindOperationPages(
          listCollaborationConfiguredModelAlgorithmAssociationsOperationDefinition,
        ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCollaborationMLInputChannelsPages: bindOperationPages(
        listCollaborationMLInputChannelsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCollaborationTrainedModelExportJobsPages: bindOperationPages(
        listCollaborationTrainedModelExportJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCollaborationTrainedModelInferenceJobsPages: bindOperationPages(
        listCollaborationTrainedModelInferenceJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCollaborationTrainedModelsPages: bindOperationPages(
        listCollaborationTrainedModelsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConfiguredAudienceModelsPages: bindOperationPages(
        listConfiguredAudienceModelsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConfiguredModelAlgorithmAssociationsPages: bindOperationPages(
        listConfiguredModelAlgorithmAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConfiguredModelAlgorithmsPages: bindOperationPages(
        listConfiguredModelAlgorithmsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMLInputChannelsPages: bindOperationPages(
        listMLInputChannelsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTrainedModelInferenceJobsPages: bindOperationPages(
        listTrainedModelInferenceJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTrainedModelVersionsPages: bindOperationPages(
        listTrainedModelVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTrainedModelsPages: bindOperationPages(
        listTrainedModelsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTrainingDatasetsPages: bindOperationPages(
        listTrainingDatasetsOperationDefinition,
      ),
    };
  },
);
