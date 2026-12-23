import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  AssociatePublisherRequest,
  AssociatePublisherResponseContent,
  ConflictException,
  CreatePublisherRequest,
  CreatePublisherResponseContent,
  CreateRegistryRecordRequest,
  CreateRegistryRecordResponseContent,
  CreateRegistryRequest,
  CreateRegistryResponseContent,
  DeletePublisherRequest,
  DeleteRegistryRecordRequest,
  DeleteRegistryRequest,
  DeleteRegistryResponseContent,
  DependencyException,
  DisassociatePublisherRequest,
  GetPublisherRequest,
  GetPublisherResponseContent,
  GetRegistryRecordRequest,
  GetRegistryRecordResponseContent,
  GetRegistryRequest,
  GetRegistryResponseContent,
  InternalServerException,
  ListPublisherAssociationsRequest,
  ListPublisherAssociationsResponseContent,
  ListPublishersRequest,
  ListPublishersResponseContent,
  ListRegistriesRequest,
  ListRegistriesResponseContent,
  ListRegistryRecordsRequest,
  ListRegistryRecordsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  QuarantineRegisteredWorkloadRequest,
  QuarantineRegisteredWorkloadResponseContent,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  SubmitRegistryRecordForApprovalRequest,
  SubmitRegistryRecordForApprovalResponseContent,
  TagResourceRequest,
  ThrottlingException,
  UnquarantineRegisteredWorkloadRequest,
  UnquarantineRegisteredWorkloadResponseContent,
  UntagResourceRequest,
  UpdatePublisherAssociationApprovalStatusRequest,
  UpdateRegistryRecordRequest,
  UpdateRegistryRecordResponseContent,
  UpdateRegistryRecordStatusRequest,
  UpdateRegistryRecordStatusResponseContent,
  UpdateRegistryRequest,
  UpdateRegistryResponseContent,
  ValidatePublisherRequest,
  ValidatePublisherResponseContent,
  ValidationException,
} from "./schemas.js";

export const agentRegistryControlService: AwsServiceDefinition = {
  service: "com.amazonaws.agentregistrycontrol#AgentRegistryControl",
  version: "2025-12-01",
  protocol: "restJson1",
  signingName: "agent-registry",
  routes: {
    standard: [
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
        url: "https://agent-registry-control.{region}.api.aws",
      },
    ],
    fips: [],
    dualStack: [],
    fipsDualStack: [],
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

const agentRegistryControlErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const agentRegistryControlErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const agentRegistryControlErrorDependencyException = {
  name: "DependencyException",
  retryable: {},
  schema: DependencyException,
};

const agentRegistryControlErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const agentRegistryControlErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const agentRegistryControlErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const agentRegistryControlErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const agentRegistryControlErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const associatePublisherOperation = () =>
  ({
    name: "AssociatePublisher",
    method: "POST",
    path: "/associations",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: AssociatePublisherRequest.mapFields(
        pick([
          "clientToken",
          "subdomain",
          "recordArn",
          "categories",
          "publisherArn",
        ]),
      ),
    },
    input: AssociatePublisherRequest,
    output: AssociatePublisherResponseContent,
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorConflictException,
      agentRegistryControlErrorDependencyException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorServiceQuotaExceededException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const createPublisherOperation = () =>
  ({
    name: "CreatePublisher",
    method: "POST",
    path: "/publishers",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreatePublisherRequest.mapFields(
        pick(["clientToken", "value", "tags"]),
      ),
    },
    input: CreatePublisherRequest,
    output: CreatePublisherResponseContent,
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorConflictException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorServiceQuotaExceededException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const createRegistryOperation = () =>
  ({
    name: "CreateRegistry",
    method: "POST",
    path: "/registries",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: CreateRegistryRequest.mapFields(
        pick([
          "discoveryConfiguration",
          "customMetadataSchemaConfiguration",
          "clientToken",
          "autoDetectionConfiguration",
          "name",
          "description",
          "encryptionConfiguration",
          "recordVisibilityConfiguration",
          "approvalConfiguration",
          "tags",
        ]),
      ),
    },
    input: CreateRegistryRequest,
    output: CreateRegistryResponseContent,
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorConflictException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorServiceQuotaExceededException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const createRegistryRecordOperation = () =>
  ({
    name: "CreateRegistryRecord",
    method: "POST",
    path: "/registries/:registryId/records",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: CreateRegistryRecordRequest.mapFields(pick(["registryId"])),
      payload: CreateRegistryRecordRequest.mapFields(
        pick([
          "artifact",
          "descriptors",
          "recordVersion",
          "provenance",
          "displayName",
          "recordType",
          "clientToken",
          "name",
          "customMetadata",
          "description",
          "tags",
        ]),
      ),
    },
    input: CreateRegistryRecordRequest,
    output: CreateRegistryRecordResponseContent,
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorConflictException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorResourceNotFoundException,
      agentRegistryControlErrorServiceQuotaExceededException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const deletePublisherOperation = () =>
  ({
    name: "DeletePublisher",
    method: "DELETE",
    path: "/publishers/:publisherArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeletePublisherRequest.mapFields(pick(["publisherArn"])),
    },
    input: DeletePublisherRequest,
    output: Empty(204),
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorConflictException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorResourceNotFoundException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const deleteRegistryOperation = () =>
  ({
    name: "DeleteRegistry",
    method: "DELETE",
    path: "/registries/:registryId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteRegistryRequest.mapFields(pick(["registryId"])),
    },
    input: DeleteRegistryRequest,
    output: DeleteRegistryResponseContent,
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorConflictException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorResourceNotFoundException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const deleteRegistryRecordOperation = () =>
  ({
    name: "DeleteRegistryRecord",
    method: "DELETE",
    path: "/registries/:registryId/records/:recordId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteRegistryRecordRequest.mapFields(
        pick(["recordId", "registryId"]),
      ),
    },
    input: DeleteRegistryRecordRequest,
    output: Empty(200),
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorConflictException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorResourceNotFoundException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const disassociatePublisherOperation = () =>
  ({
    name: "DisassociatePublisher",
    method: "DELETE",
    path: "/associations/{recordArn+}",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DisassociatePublisherRequest.mapFields(pick(["recordArn"])),
    },
    input: DisassociatePublisherRequest,
    output: Empty(204),
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const getPublisherOperation = () =>
  ({
    name: "GetPublisher",
    method: "GET",
    path: "/publishers/:publisherArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetPublisherRequest.mapFields(pick(["publisherArn"])),
    },
    input: GetPublisherRequest,
    output: GetPublisherResponseContent,
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorResourceNotFoundException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const getRegistryOperation = () =>
  ({
    name: "GetRegistry",
    method: "GET",
    path: "/registries/:registryId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetRegistryRequest.mapFields(pick(["registryId"])),
    },
    input: GetRegistryRequest,
    output: GetRegistryResponseContent,
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorResourceNotFoundException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const getRegistryRecordOperation = () =>
  ({
    name: "GetRegistryRecord",
    method: "GET",
    path: "/registries/:registryId/records/:recordId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetRegistryRecordRequest.mapFields(
        pick(["recordId", "registryId"]),
      ),
    },
    input: GetRegistryRecordRequest,
    output: GetRegistryRecordResponseContent,
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorConflictException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorResourceNotFoundException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const listPublisherAssociationsOperation = () =>
  ({
    name: "ListPublisherAssociations",
    method: "GET",
    path: "/associations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListPublisherAssociationsRequest.mapFields(
        pick(["maxResults", "nextToken", "publisherArn"]),
      ),
    },
    input: ListPublisherAssociationsRequest,
    output: ListPublisherAssociationsResponseContent,
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const listPublishersOperation = () =>
  ({
    name: "ListPublishers",
    method: "GET",
    path: "/publishers",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListPublishersRequest.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListPublishersRequest,
    output: ListPublishersResponseContent,
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const listRegistriesOperation = () =>
  ({
    name: "ListRegistries",
    method: "POST",
    path: "/registries-list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListRegistriesRequest.mapFields(
        pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: ListRegistriesRequest,
    output: ListRegistriesResponseContent,
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const listRegistryRecordsOperation = () =>
  ({
    name: "ListRegistryRecords",
    method: "POST",
    path: "/registries/:registryId/records-list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListRegistryRecordsRequest.mapFields(pick(["registryId"])),
      payload: ListRegistryRecordsRequest.mapFields(
        pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: ListRegistryRecordsRequest,
    output: ListRegistryRecordsResponseContent,
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorConflictException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorResourceNotFoundException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/{resourceArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorResourceNotFoundException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const quarantineRegisteredWorkloadOperation = () =>
  ({
    name: "QuarantineRegisteredWorkload",
    method: "POST",
    path: "/registries/:registryId/records/:recordId/quarantine",
    rest: {
      status: 202,
    },
    requestFields: {
      params: QuarantineRegisteredWorkloadRequest.mapFields(
        pick(["recordId", "registryId"]),
      ),
      payload: QuarantineRegisteredWorkloadRequest.mapFields(pick(["reason"])),
    },
    input: QuarantineRegisteredWorkloadRequest,
    output: QuarantineRegisteredWorkloadResponseContent,
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorConflictException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorResourceNotFoundException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const submitRegistryRecordForApprovalOperation = () =>
  ({
    name: "SubmitRegistryRecordForApproval",
    method: "POST",
    path: "/registries/:registryId/records/:recordId/submit-for-approval",
    rest: {
      status: 202,
    },
    requestFields: {
      params: SubmitRegistryRecordForApprovalRequest.mapFields(
        pick(["recordId", "registryId"]),
      ),
    },
    input: SubmitRegistryRecordForApprovalRequest,
    output: SubmitRegistryRecordForApprovalResponseContent,
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorConflictException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorResourceNotFoundException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/{resourceArn+}",
    rest: {
      status: 204,
    },
    requestFields: {
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(204),
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorResourceNotFoundException,
      agentRegistryControlErrorServiceQuotaExceededException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const unquarantineRegisteredWorkloadOperation = () =>
  ({
    name: "UnquarantineRegisteredWorkload",
    method: "POST",
    path: "/registries/:registryId/records/:recordId/unquarantine",
    rest: {
      status: 202,
    },
    requestFields: {
      params: UnquarantineRegisteredWorkloadRequest.mapFields(
        pick(["recordId", "registryId"]),
      ),
    },
    input: UnquarantineRegisteredWorkloadRequest,
    output: UnquarantineRegisteredWorkloadResponseContent,
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorConflictException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorResourceNotFoundException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/{resourceArn+}",
    rest: {
      status: 204,
    },
    requestFields: {
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(204),
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorResourceNotFoundException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const updatePublisherAssociationApprovalStatusOperation = () =>
  ({
    name: "UpdatePublisherAssociationApprovalStatus",
    method: "PATCH",
    path: "/associations/{recordArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdatePublisherAssociationApprovalStatusRequest.mapFields(
        pick(["recordArn"]),
      ),
      payload: UpdatePublisherAssociationApprovalStatusRequest.mapFields(
        pick(["approvalStatus", "approvalStatusReason"]),
      ),
    },
    input: UpdatePublisherAssociationApprovalStatusRequest,
    output: Empty(200),
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorConflictException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const updateRegistryOperation = () =>
  ({
    name: "UpdateRegistry",
    method: "PATCH",
    path: "/registries/:registryId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: UpdateRegistryRequest.mapFields(pick(["registryId"])),
      payload: UpdateRegistryRequest.mapFields(
        pick([
          "discoveryConfiguration",
          "customMetadataSchemaConfiguration",
          "autoDetectionConfiguration",
          "name",
          "description",
          "recordVisibilityConfiguration",
          "approvalConfiguration",
        ]),
      ),
    },
    input: UpdateRegistryRequest,
    output: UpdateRegistryResponseContent,
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorConflictException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorResourceNotFoundException,
      agentRegistryControlErrorServiceQuotaExceededException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const updateRegistryRecordOperation = () =>
  ({
    name: "UpdateRegistryRecord",
    method: "PATCH",
    path: "/registries/:registryId/records/:recordId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: UpdateRegistryRecordRequest.mapFields(
        pick(["registryId", "recordId"]),
      ),
      payload: UpdateRegistryRecordRequest.mapFields(
        pick([
          "displayName",
          "recordType",
          "description",
          "artifact",
          "descriptors",
          "forceAuthentication",
          "recordVersion",
          "provenance",
          "triggerSynchronization",
          "name",
          "customMetadata",
        ]),
      ),
    },
    input: UpdateRegistryRecordRequest,
    output: UpdateRegistryRecordResponseContent,
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorConflictException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorResourceNotFoundException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const updateRegistryRecordStatusOperation = () =>
  ({
    name: "UpdateRegistryRecordStatus",
    method: "PATCH",
    path: "/registries/:registryId/records/:recordId/status",
    rest: {
      status: 202,
    },
    requestFields: {
      params: UpdateRegistryRecordStatusRequest.mapFields(
        pick(["recordId", "registryId"]),
      ),
      payload: UpdateRegistryRecordStatusRequest.mapFields(
        pick(["statusReason", "status"]),
      ),
    },
    input: UpdateRegistryRecordStatusRequest,
    output: UpdateRegistryRecordStatusResponseContent,
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorConflictException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorResourceNotFoundException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const validatePublisherOperation = () =>
  ({
    name: "ValidatePublisher",
    method: "POST",
    path: "/publishers/:publisherArn/verification",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ValidatePublisherRequest.mapFields(pick(["publisherArn"])),
    },
    input: ValidatePublisherRequest,
    output: ValidatePublisherResponseContent,
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorConflictException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

/** Associates a registry record in Amazon Web Services Agent Registry with a publisher and assigns the record a public identifier under the publisher's verified domain. The registry record must be APPROVED, and the publisher must be ACTIVE. A registry record supports only one publisher association. The new association starts in PENDING_APPROVAL. A curator approves or rejects it by calling UpdatePublisherAssociationApprovalStatus. */
export const makeAssociatePublisher = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(
      associatePublisherOperation(),
    ),
  );

/** Creates a publisher for a domain that you control. With a publisher, you can assign public identifiers under your domain to registry records. The publisher starts in ACTION_REQUIRED and becomes ACTIVE after you complete the domainChallenge in the response. */
export const makeCreatePublisher = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(createPublisherOperation()),
  );

/** Creates a new registry, a catalog that organizes registry records and defines their discovery authorization and record approval behavior. Creation is asynchronous: the registry begins in the CREATING status and becomes usable once it reaches READY. */
export const makeCreateRegistry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(createRegistryOperation()),
  );

/** Creates a registry record within a registry. A registry record describes a discoverable resource, such as an MCP server, an agent, an agent skill, or a custom resource. For an agent skill, you can upload a skill package in artifact, or synchronize the skill from an Amazon S3 or GitHub source. Creation is asynchronous: the operation returns the record with the CREATING status while the registry processes it. If a GitHub user must first authorize access to the source, the operation returns the record with the CREATE_PENDING_AUTH status instead. */
export const makeCreateRegistryRecord = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(
      createRegistryRecordOperation(),
    ),
  );

/** Deletes a publisher. You can't delete a publisher that has registry record associations. Call DisassociatePublisher for each associated registry record first. The request fails with ConflictException while the publisher has associations or while another delete of the publisher is in progress. Association removals can take a few seconds to take effect, so a delete that follows a disassociation can briefly fail with ConflictException. Retry after a short wait. If the publisher ARN is in your account and the publisher doesn't exist, the request fails with ResourceNotFoundException. Success means AWS accepted the request. */
export const makeDeletePublisher = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(deletePublisherOperation()),
  );

/** Deletes a registry. Deletion is asynchronous: the registry transitions to the DELETING status and is removed along with its registry records. */
export const makeDeleteRegistry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(deleteRegistryOperation()),
  );

/** Deletes a registry record Success means AWS accepted the request. */
export const makeDeleteRegistryRecord = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(
      deleteRegistryRecordOperation(),
    ),
  );

/** Removes the publisher association from a registry record and releases the record's public identifier. Disassociating a registry record that has no association succeeds. If another account created the association, the request fails with AccessDeniedException. Success means AWS accepted the request. */
export const makeDisassociatePublisher = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(
      disassociatePublisherOperation(),
    ),
  );

/** Gets a publisher, including its domain verification status and the Domain Name System (DNS) challenge for its domain. If the publisher ARN is in your account and the publisher doesn't exist, the request fails with ResourceNotFoundException. */
export const makeGetPublisher = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(getPublisherOperation()),
  );

/** Gets a registry by identifier (ARN or ID) */
export const makeGetRegistry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(getRegistryOperation()),
  );

/** Retrieves the details of a registry record. The response describes the record's latest revision, including a revision that isn't approved yet. For a skill record, the operation also returns the skill package in artifact and the source that the registry last synchronized the skill from in synchronizedSource. */
export const makeGetRegistryRecord = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(
      getRegistryRecordOperation(),
    ),
  );

/** Lists the registry record associations that your account created. Specify publisherArn to list only the associations for that publisher, or omit it to list associations across all of your publishers. Results are eventually consistent, so an association that you just created or removed can take a few seconds to appear in or disappear from the list. This call returns one page. Use listPublisherAssociationsPages to read subsequent pages. */
export const makeListPublisherAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(
      listPublisherAssociationsOperation(),
    ),
  );

/** Lists the publishers that your account owns, followed by the ACTIVE publishers that are shared with your account. This call returns one page. Use listPublishersPages to read subsequent pages. */
export const makeListPublishers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(listPublishersOperation()),
  );

/** Lists the registries in the caller's account and Region, with optional filtering by status and discovery authorizer type This call returns one page. Use listRegistriesPages to read subsequent pages. */
export const makeListRegistries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(listRegistriesOperation()),
  );

/** Lists the registry records within a registry, with optional filtering by name, status, and record type This call returns one page. Use listRegistryRecordsPages to read subsequent pages. */
export const makeListRegistryRecords = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(
      listRegistryRecordsOperation(),
    ),
  );

/** Lists the tags associated with the specified Amazon Web Services Agent Registry resource. Returns the current tag key-value pairs on the resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(
      listTagsForResourceOperation(),
    ),
  );

/** Quarantines the workload that a registry record describes. The service denies invocations of the workload and stops its active sessions. The operation is asynchronous, so call GetRegistryRecord to check the quarantine status. */
export const makeQuarantineRegisteredWorkload = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(
      quarantineRegisteredWorkloadOperation(),
    ),
  );

/** Submits a DRAFT registry record for approval, moving it into the registry's approval workflow. Depending on the registry's approval configuration, the record is either auto-approved or set to PENDING_APPROVAL for a curator to approve or reject. */
export const makeSubmitRegistryRecordForApproval = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(
      submitRegistryRecordForApprovalOperation(),
    ),
  );

/** Adds or overwrites one or more tags for the specified Amazon Web Services Agent Registry resource. Tags are key-value pairs that you can use to categorize and manage Amazon Web Services resources. If a tag with the same key already exists on the resource, the service replaces its value with the value you specify. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(tagResourceOperation()),
  );

/** Lifts the quarantine on the workload that a registry record describes. You can call this operation from any registry that has auto-detection enabled and whose auto-detected record comes from the quarantined workload. This operation is asynchronous. Call GetRegistryRecord to confirm that the record no longer has a quarantine status. */
export const makeUnquarantineRegisteredWorkload = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(
      unquarantineRegisteredWorkloadOperation(),
    ),
  );

/** Removes one or more tags from the specified Amazon Web Services Agent Registry resource. The operation removes only the tags whose keys you supply; other tags on the resource remain unchanged. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(untagResourceOperation()),
  );

/** Records a curator's decision, APPROVED or REJECTED, on the publisher association of a registry record. Repeating the decision that the association already has changes nothing. The same approvalStatus with a different approvalStatusReason updates the reason. If you have no access to a publisher association for the registry record, the request fails with AccessDeniedException. The request fails with ConflictException if the association isn't in a status that accepts the decision, such as SUSPENDED, or if it changed while the request was being applied. Get the association again before you decide whether to resubmit. Success means AWS accepted the request. */
export const makeUpdatePublisherAssociationApprovalStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(
      updatePublisherAssociationApprovalStatusOperation(),
    ),
  );

/** Updates an existing registry. This operation uses PATCH semantics: specify only the fields you want to change, and omit the rest to leave them unchanged. Updates are applied asynchronously and the registry transitions to the UPDATING status while they are processed. */
export const makeUpdateRegistry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(updateRegistryOperation()),
  );

/** Updates a registry record. The update is asynchronous: the operation returns the record with the UPDATING status while the registry processes it. If a GitHub user must first authorize access to the record's skill source, the operation returns the record with the UPDATE_PENDING_AUTH status instead. Fields that use update wrappers follow PATCH semantics: omit the field to leave it unchanged. */
export const makeUpdateRegistryRecord = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(
      updateRegistryRecordOperation(),
    ),
  );

/** Updates the status of a registry record as part of the registry's curation workflow, for example to approve or reject a record that is pending approval, or to deprecate an approved record so that it is no longer discoverable */
export const makeUpdateRegistryRecordStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(
      updateRegistryRecordStatusOperation(),
    ),
  );

/** Restarts domain verification for a publisher that is FAILED or SUSPENDED. The publisher returns to ACTION_REQUIRED with a new domainChallenge, which the response includes. Update the Domain Name System (DNS) TXT record with the new recordValue. The previous value no longer verifies the domain. The request fails with ConflictException if the publisher is ACTIVE, verification is already in progress (ACTION_REQUIRED), or the publisher is being deleted. */
export const makeValidatePublisher = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(
      validatePublisherOperation(),
    ),
  );

/** The makeAgentRegistryControlClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAgentRegistryControlClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(agentRegistryControlService);
    const bindOperationPages = aws.bindOperationPages(
      agentRegistryControlService,
    );
    const listPublisherAssociationsOperationDefinition =
      listPublisherAssociationsOperation();
    const listPublishersOperationDefinition = listPublishersOperation();
    const listRegistriesOperationDefinition = listRegistriesOperation();
    const listRegistryRecordsOperationDefinition =
      listRegistryRecordsOperation();
    return {
      /** Associates a registry record in Amazon Web Services Agent Registry with a publisher and assigns the record a public identifier under the publisher's verified domain. The registry record must be APPROVED, and the publisher must be ACTIVE. A registry record supports only one publisher association. The new association starts in PENDING_APPROVAL. A curator approves or rejects it by calling UpdatePublisherAssociationApprovalStatus. */
      associatePublisher: bindOperation(associatePublisherOperation()),
      /** Creates a publisher for a domain that you control. With a publisher, you can assign public identifiers under your domain to registry records. The publisher starts in ACTION_REQUIRED and becomes ACTIVE after you complete the domainChallenge in the response. */
      createPublisher: bindOperation(createPublisherOperation()),
      /** Creates a new registry, a catalog that organizes registry records and defines their discovery authorization and record approval behavior. Creation is asynchronous: the registry begins in the CREATING status and becomes usable once it reaches READY. */
      createRegistry: bindOperation(createRegistryOperation()),
      /** Creates a registry record within a registry. A registry record describes a discoverable resource, such as an MCP server, an agent, an agent skill, or a custom resource. For an agent skill, you can upload a skill package in artifact, or synchronize the skill from an Amazon S3 or GitHub source. Creation is asynchronous: the operation returns the record with the CREATING status while the registry processes it. If a GitHub user must first authorize access to the source, the operation returns the record with the CREATE_PENDING_AUTH status instead. */
      createRegistryRecord: bindOperation(createRegistryRecordOperation()),
      /** Deletes a publisher. You can't delete a publisher that has registry record associations. Call DisassociatePublisher for each associated registry record first. The request fails with ConflictException while the publisher has associations or while another delete of the publisher is in progress. Association removals can take a few seconds to take effect, so a delete that follows a disassociation can briefly fail with ConflictException. Retry after a short wait. If the publisher ARN is in your account and the publisher doesn't exist, the request fails with ResourceNotFoundException. Success means AWS accepted the request. */
      deletePublisher: bindOperation(deletePublisherOperation()),
      /** Deletes a registry. Deletion is asynchronous: the registry transitions to the DELETING status and is removed along with its registry records. */
      deleteRegistry: bindOperation(deleteRegistryOperation()),
      /** Deletes a registry record Success means AWS accepted the request. */
      deleteRegistryRecord: bindOperation(deleteRegistryRecordOperation()),
      /** Removes the publisher association from a registry record and releases the record's public identifier. Disassociating a registry record that has no association succeeds. If another account created the association, the request fails with AccessDeniedException. Success means AWS accepted the request. */
      disassociatePublisher: bindOperation(disassociatePublisherOperation()),
      /** Gets a publisher, including its domain verification status and the Domain Name System (DNS) challenge for its domain. If the publisher ARN is in your account and the publisher doesn't exist, the request fails with ResourceNotFoundException. */
      getPublisher: bindOperation(getPublisherOperation()),
      /** Gets a registry by identifier (ARN or ID) */
      getRegistry: bindOperation(getRegistryOperation()),
      /** Retrieves the details of a registry record. The response describes the record's latest revision, including a revision that isn't approved yet. For a skill record, the operation also returns the skill package in artifact and the source that the registry last synchronized the skill from in synchronizedSource. */
      getRegistryRecord: bindOperation(getRegistryRecordOperation()),
      /** Lists the registry record associations that your account created. Specify publisherArn to list only the associations for that publisher, or omit it to list associations across all of your publishers. Results are eventually consistent, so an association that you just created or removed can take a few seconds to appear in or disappear from the list. This call returns one page. Use listPublisherAssociationsPages to read subsequent pages. */
      listPublisherAssociations: bindOperation(
        listPublisherAssociationsOperationDefinition,
      ),
      /** Lists the publishers that your account owns, followed by the ACTIVE publishers that are shared with your account. This call returns one page. Use listPublishersPages to read subsequent pages. */
      listPublishers: bindOperation(listPublishersOperationDefinition),
      /** Lists the registries in the caller's account and Region, with optional filtering by status and discovery authorizer type This call returns one page. Use listRegistriesPages to read subsequent pages. */
      listRegistries: bindOperation(listRegistriesOperationDefinition),
      /** Lists the registry records within a registry, with optional filtering by name, status, and record type This call returns one page. Use listRegistryRecordsPages to read subsequent pages. */
      listRegistryRecords: bindOperation(
        listRegistryRecordsOperationDefinition,
      ),
      /** Lists the tags associated with the specified Amazon Web Services Agent Registry resource. Returns the current tag key-value pairs on the resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Quarantines the workload that a registry record describes. The service denies invocations of the workload and stops its active sessions. The operation is asynchronous, so call GetRegistryRecord to check the quarantine status. */
      quarantineRegisteredWorkload: bindOperation(
        quarantineRegisteredWorkloadOperation(),
      ),
      /** Submits a DRAFT registry record for approval, moving it into the registry's approval workflow. Depending on the registry's approval configuration, the record is either auto-approved or set to PENDING_APPROVAL for a curator to approve or reject. */
      submitRegistryRecordForApproval: bindOperation(
        submitRegistryRecordForApprovalOperation(),
      ),
      /** Adds or overwrites one or more tags for the specified Amazon Web Services Agent Registry resource. Tags are key-value pairs that you can use to categorize and manage Amazon Web Services resources. If a tag with the same key already exists on the resource, the service replaces its value with the value you specify. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Lifts the quarantine on the workload that a registry record describes. You can call this operation from any registry that has auto-detection enabled and whose auto-detected record comes from the quarantined workload. This operation is asynchronous. Call GetRegistryRecord to confirm that the record no longer has a quarantine status. */
      unquarantineRegisteredWorkload: bindOperation(
        unquarantineRegisteredWorkloadOperation(),
      ),
      /** Removes one or more tags from the specified Amazon Web Services Agent Registry resource. The operation removes only the tags whose keys you supply; other tags on the resource remain unchanged. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Records a curator's decision, APPROVED or REJECTED, on the publisher association of a registry record. Repeating the decision that the association already has changes nothing. The same approvalStatus with a different approvalStatusReason updates the reason. If you have no access to a publisher association for the registry record, the request fails with AccessDeniedException. The request fails with ConflictException if the association isn't in a status that accepts the decision, such as SUSPENDED, or if it changed while the request was being applied. Get the association again before you decide whether to resubmit. Success means AWS accepted the request. */
      updatePublisherAssociationApprovalStatus: bindOperation(
        updatePublisherAssociationApprovalStatusOperation(),
      ),
      /** Updates an existing registry. This operation uses PATCH semantics: specify only the fields you want to change, and omit the rest to leave them unchanged. Updates are applied asynchronously and the registry transitions to the UPDATING status while they are processed. */
      updateRegistry: bindOperation(updateRegistryOperation()),
      /** Updates a registry record. The update is asynchronous: the operation returns the record with the UPDATING status while the registry processes it. If a GitHub user must first authorize access to the record's skill source, the operation returns the record with the UPDATE_PENDING_AUTH status instead. Fields that use update wrappers follow PATCH semantics: omit the field to leave it unchanged. */
      updateRegistryRecord: bindOperation(updateRegistryRecordOperation()),
      /** Updates the status of a registry record as part of the registry's curation workflow, for example to approve or reject a record that is pending approval, or to deprecate an approved record so that it is no longer discoverable */
      updateRegistryRecordStatus: bindOperation(
        updateRegistryRecordStatusOperation(),
      ),
      /** Restarts domain verification for a publisher that is FAILED or SUSPENDED. The publisher returns to ACTION_REQUIRED with a new domainChallenge, which the response includes. Update the Domain Name System (DNS) TXT record with the new recordValue. The previous value no longer verifies the domain. The request fails with ConflictException if the publisher is ACTIVE, verification is already in progress (ACTION_REQUIRED), or the publisher is being deleted. */
      validatePublisher: bindOperation(validatePublisherOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPublisherAssociationsPages: bindOperationPages(
        listPublisherAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPublishersPages: bindOperationPages(
        listPublishersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRegistriesPages: bindOperationPages(
        listRegistriesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRegistryRecordsPages: bindOperationPages(
        listRegistryRecordsOperationDefinition,
      ),
    };
  },
);
