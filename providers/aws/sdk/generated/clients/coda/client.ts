import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AcceptDelegationInput,
  AcceptDelegationOutput,
  AcceptDelegationRenewalInput,
  AcceptDelegationRenewalOutput,
  AccessDeniedException,
  AssociateCapabilityGrantInput,
  CancelDelegationInput,
  CancelDelegationOutput,
  ConflictException,
  CreateAccessGroupInput,
  CreateAccessGroupOutput,
  CreateCapabilityInput,
  CreateCapabilityOutput,
  CreateDelegationInput,
  CreateDelegationOutput,
  CreateDelegationRenewalInput,
  CreateDelegationRenewalOutput,
  CreatePackageInput,
  CreatePackageOutput,
  DeleteAccessGroupInput,
  DeleteCapabilityInput,
  DeletePackageInput,
  DisassociateCapabilityGrantInput,
  GetAccessGroupInput,
  GetAccessGroupOutput,
  GetAccessGroupPolicyInput,
  GetAccessGroupPolicyOutput,
  GetCapabilityGrantInput,
  GetCapabilityGrantOutput,
  GetCapabilityInput,
  GetCapabilityOutput,
  GetDelegationInput,
  GetDelegationOutput,
  GetLinkedAccountInput,
  GetLinkedAccountOutput,
  GetPackageInput,
  GetPackageOutput,
  GetSettingsInput,
  GetSettingsOutput,
  InternalServerException,
  ListAccessGroupsInput,
  ListAccessGroupsOutput,
  ListCapabilitiesInput,
  ListCapabilitiesOutput,
  ListCapabilityGrantsInput,
  ListCapabilityGrantsOutput,
  ListDelegationsInput,
  ListDelegationsOutput,
  ListLinkedAccountsInput,
  ListLinkedAccountsOutput,
  ListPackagesInput,
  ListPackagesOutput,
  ListTagsForResourceInput,
  ListTagsForResourceOutput,
  PutAccessGroupPolicyInput,
  RejectDelegationInput,
  RejectDelegationOutput,
  RejectDelegationRenewalInput,
  RejectDelegationRenewalOutput,
  ResourceNotFoundException,
  RevokeDelegationInput,
  RevokeDelegationOutput,
  ServiceQuotaExceededException,
  TagResourceInput,
  ThrottlingException,
  UntagResourceInput,
  UpdateAccessGroupInput,
  UpdateAccessGroupOutput,
  UpdateLinkedAccountInput,
  UpdateLinkedAccountOutput,
  UpdateSettingsInput,
  UpdateSettingsOutput,
  ValidationException,
} from "./schemas.js";

export const codaService: AwsServiceDefinition = {
  service: "com.amazonaws.coda#CODA_20261007",
  version: "2026-10-07",
  protocol: "awsJson1_0",
  signingName: "coda",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://coda.global.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1"],
        url: "https://coda.global.api.aws",
      },
      {
        locations: ["us-gov-west-1"],
        url: "https://coda.us-gov.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://coda.us-gov.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://coda.global.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://coda.global.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://coda.global.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://coda.global.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://coda.global.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://coda.global.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://coda.global.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://coda.global.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://coda.global.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://coda-fips.global.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1"],
        url: "https://coda-fips.global.api.aws",
      },
      {
        locations: ["us-gov-west-1"],
        url: "https://coda-fips.us-gov.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://coda-fips.us-gov.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://coda-fips.global.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://coda-fips.global.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://coda-fips.global.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://coda-fips.global.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://coda-fips.global.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://coda-fips.global.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://coda-fips.global.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://coda-fips.global.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://coda-fips.global.api.amazonwebservices.eu",
      },
    ],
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

const codaErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const codaErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const codaErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const codaErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const codaErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const codaErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const codaErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const acceptDelegationOperation = () =>
  ({
    name: "AcceptDelegation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.AcceptDelegation",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: AcceptDelegationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: AcceptDelegationInput,
    output: AcceptDelegationOutput,
    errors: [
      codaErrorAccessDeniedException,
      codaErrorConflictException,
      codaErrorResourceNotFoundException,
      codaErrorServiceQuotaExceededException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const acceptDelegationRenewalOperation = () =>
  ({
    name: "AcceptDelegationRenewal",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.AcceptDelegationRenewal",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: AcceptDelegationRenewalInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: AcceptDelegationRenewalInput,
    output: AcceptDelegationRenewalOutput,
    errors: [
      codaErrorAccessDeniedException,
      codaErrorConflictException,
      codaErrorResourceNotFoundException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const associateCapabilityGrantOperation = () =>
  ({
    name: "AssociateCapabilityGrant",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.AssociateCapabilityGrant",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: AssociateCapabilityGrantInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: AssociateCapabilityGrantInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      codaErrorAccessDeniedException,
      codaErrorConflictException,
      codaErrorResourceNotFoundException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const cancelDelegationOperation = () =>
  ({
    name: "CancelDelegation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.CancelDelegation",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CancelDelegationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CancelDelegationInput,
    output: CancelDelegationOutput,
    errors: [
      codaErrorAccessDeniedException,
      codaErrorConflictException,
      codaErrorResourceNotFoundException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const createAccessGroupOperation = () =>
  ({
    name: "CreateAccessGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.CreateAccessGroup",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateAccessGroupInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateAccessGroupInput,
    output: CreateAccessGroupOutput,
    errors: [
      codaErrorAccessDeniedException,
      codaErrorConflictException,
      codaErrorServiceQuotaExceededException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const createCapabilityOperation = () =>
  ({
    name: "CreateCapability",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.CreateCapability",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateCapabilityInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateCapabilityInput,
    output: CreateCapabilityOutput,
    errors: [
      codaErrorAccessDeniedException,
      codaErrorConflictException,
      codaErrorServiceQuotaExceededException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const createDelegationOperation = () =>
  ({
    name: "CreateDelegation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.CreateDelegation",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateDelegationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateDelegationInput,
    output: CreateDelegationOutput,
    errors: [
      codaErrorAccessDeniedException,
      codaErrorConflictException,
      codaErrorResourceNotFoundException,
      codaErrorServiceQuotaExceededException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const createDelegationRenewalOperation = () =>
  ({
    name: "CreateDelegationRenewal",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.CreateDelegationRenewal",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateDelegationRenewalInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateDelegationRenewalInput,
    output: CreateDelegationRenewalOutput,
    errors: [
      codaErrorAccessDeniedException,
      codaErrorConflictException,
      codaErrorResourceNotFoundException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const createPackageOperation = () =>
  ({
    name: "CreatePackage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.CreatePackage",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreatePackageInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreatePackageInput,
    output: CreatePackageOutput,
    errors: [
      codaErrorAccessDeniedException,
      codaErrorConflictException,
      codaErrorResourceNotFoundException,
      codaErrorServiceQuotaExceededException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const deleteAccessGroupOperation = () =>
  ({
    name: "DeleteAccessGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.DeleteAccessGroup",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: DeleteAccessGroupInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteAccessGroupInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      codaErrorAccessDeniedException,
      codaErrorConflictException,
      codaErrorResourceNotFoundException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const deleteCapabilityOperation = () =>
  ({
    name: "DeleteCapability",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.DeleteCapability",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: DeleteCapabilityInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteCapabilityInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      codaErrorAccessDeniedException,
      codaErrorConflictException,
      codaErrorResourceNotFoundException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const deletePackageOperation = () =>
  ({
    name: "DeletePackage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.DeletePackage",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: DeletePackageInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeletePackageInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      codaErrorAccessDeniedException,
      codaErrorConflictException,
      codaErrorResourceNotFoundException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const disassociateCapabilityGrantOperation = () =>
  ({
    name: "DisassociateCapabilityGrant",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.DisassociateCapabilityGrant",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: DisassociateCapabilityGrantInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DisassociateCapabilityGrantInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      codaErrorAccessDeniedException,
      codaErrorConflictException,
      codaErrorResourceNotFoundException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const getAccessGroupOperation = () =>
  ({
    name: "GetAccessGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.GetAccessGroup",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetAccessGroupInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetAccessGroupInput,
    output: GetAccessGroupOutput,
    errors: [
      codaErrorAccessDeniedException,
      codaErrorResourceNotFoundException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const getAccessGroupPolicyOperation = () =>
  ({
    name: "GetAccessGroupPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.GetAccessGroupPolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetAccessGroupPolicyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetAccessGroupPolicyInput,
    output: GetAccessGroupPolicyOutput,
    errors: [
      codaErrorAccessDeniedException,
      codaErrorResourceNotFoundException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const getCapabilityOperation = () =>
  ({
    name: "GetCapability",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.GetCapability",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetCapabilityInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetCapabilityInput,
    output: GetCapabilityOutput,
    errors: [
      codaErrorAccessDeniedException,
      codaErrorResourceNotFoundException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const getCapabilityGrantOperation = () =>
  ({
    name: "GetCapabilityGrant",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.GetCapabilityGrant",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetCapabilityGrantInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetCapabilityGrantInput,
    output: GetCapabilityGrantOutput,
    errors: [
      codaErrorAccessDeniedException,
      codaErrorResourceNotFoundException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const getDelegationOperation = () =>
  ({
    name: "GetDelegation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.GetDelegation",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetDelegationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetDelegationInput,
    output: GetDelegationOutput,
    errors: [
      codaErrorAccessDeniedException,
      codaErrorResourceNotFoundException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const getLinkedAccountOperation = () =>
  ({
    name: "GetLinkedAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.GetLinkedAccount",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetLinkedAccountInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetLinkedAccountInput,
    output: GetLinkedAccountOutput,
    errors: [
      codaErrorAccessDeniedException,
      codaErrorResourceNotFoundException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const getPackageOperation = () =>
  ({
    name: "GetPackage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.GetPackage",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetPackageInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetPackageInput,
    output: GetPackageOutput,
    errors: [
      codaErrorAccessDeniedException,
      codaErrorResourceNotFoundException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const getSettingsOperation = () =>
  ({
    name: "GetSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.GetSettings",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetSettingsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetSettingsInput,
    output: GetSettingsOutput,
    errors: [
      codaErrorAccessDeniedException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const listAccessGroupsOperation = () =>
  ({
    name: "ListAccessGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.ListAccessGroups",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListAccessGroupsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListAccessGroupsInput,
    output: ListAccessGroupsOutput,
    errors: [
      codaErrorAccessDeniedException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const listCapabilitiesOperation = () =>
  ({
    name: "ListCapabilities",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.ListCapabilities",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListCapabilitiesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListCapabilitiesInput,
    output: ListCapabilitiesOutput,
    errors: [
      codaErrorAccessDeniedException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const listCapabilityGrantsOperation = () =>
  ({
    name: "ListCapabilityGrants",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.ListCapabilityGrants",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListCapabilityGrantsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListCapabilityGrantsInput,
    output: ListCapabilityGrantsOutput,
    errors: [
      codaErrorAccessDeniedException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const listDelegationsOperation = () =>
  ({
    name: "ListDelegations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.ListDelegations",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListDelegationsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListDelegationsInput,
    output: ListDelegationsOutput,
    errors: [
      codaErrorAccessDeniedException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const listLinkedAccountsOperation = () =>
  ({
    name: "ListLinkedAccounts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.ListLinkedAccounts",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListLinkedAccountsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListLinkedAccountsInput,
    output: ListLinkedAccountsOutput,
    errors: [
      codaErrorAccessDeniedException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const listPackagesOperation = () =>
  ({
    name: "ListPackages",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.ListPackages",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListPackagesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListPackagesInput,
    output: ListPackagesOutput,
    errors: [
      codaErrorAccessDeniedException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.ListTagsForResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: ListTagsForResourceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListTagsForResourceInput,
    output: ListTagsForResourceOutput,
    errors: [
      codaErrorAccessDeniedException,
      codaErrorResourceNotFoundException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const putAccessGroupPolicyOperation = () =>
  ({
    name: "PutAccessGroupPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.PutAccessGroupPolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: PutAccessGroupPolicyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: PutAccessGroupPolicyInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      codaErrorAccessDeniedException,
      codaErrorConflictException,
      codaErrorResourceNotFoundException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const rejectDelegationOperation = () =>
  ({
    name: "RejectDelegation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.RejectDelegation",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: RejectDelegationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: RejectDelegationInput,
    output: RejectDelegationOutput,
    errors: [
      codaErrorAccessDeniedException,
      codaErrorConflictException,
      codaErrorResourceNotFoundException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const rejectDelegationRenewalOperation = () =>
  ({
    name: "RejectDelegationRenewal",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.RejectDelegationRenewal",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: RejectDelegationRenewalInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: RejectDelegationRenewalInput,
    output: RejectDelegationRenewalOutput,
    errors: [
      codaErrorAccessDeniedException,
      codaErrorConflictException,
      codaErrorResourceNotFoundException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const revokeDelegationOperation = () =>
  ({
    name: "RevokeDelegation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.RevokeDelegation",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: RevokeDelegationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: RevokeDelegationInput,
    output: RevokeDelegationOutput,
    errors: [
      codaErrorAccessDeniedException,
      codaErrorConflictException,
      codaErrorResourceNotFoundException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.TagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: TagResourceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: TagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      codaErrorAccessDeniedException,
      codaErrorConflictException,
      codaErrorResourceNotFoundException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.UntagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: UntagResourceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UntagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      codaErrorAccessDeniedException,
      codaErrorConflictException,
      codaErrorResourceNotFoundException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const updateAccessGroupOperation = () =>
  ({
    name: "UpdateAccessGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.UpdateAccessGroup",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: UpdateAccessGroupInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateAccessGroupInput,
    output: UpdateAccessGroupOutput,
    errors: [
      codaErrorAccessDeniedException,
      codaErrorConflictException,
      codaErrorResourceNotFoundException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const updateLinkedAccountOperation = () =>
  ({
    name: "UpdateLinkedAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.UpdateLinkedAccount",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: UpdateLinkedAccountInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateLinkedAccountInput,
    output: UpdateLinkedAccountOutput,
    errors: [
      codaErrorAccessDeniedException,
      codaErrorConflictException,
      codaErrorResourceNotFoundException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

const updateSettingsOperation = () =>
  ({
    name: "UpdateSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODA_20261007.UpdateSettings",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: UpdateSettingsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateSettingsInput,
    output: UpdateSettingsOutput,
    errors: [
      codaErrorAccessDeniedException,
      codaErrorConflictException,
      codaErrorThrottlingException,
      codaErrorValidationException,
      codaErrorInternalServerException,
    ],
  }) as const;

/** Accepts a delegation that was offered to your account or organization. Only the customer that the delegation targets can call this operation, and only while the delegation is REQUESTED. If the delegation is already ACCEPTED, the operation returns it unchanged. For any other status, the operation fails with ConflictException. */
export const makeAcceptDelegation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(acceptDelegationOperation()),
  );

/** Accepts a pending renewal and changes the delegation's expiration to its ProposedExpiresAt value. Only the customer that the delegation targets can call this operation, and only while the delegation is ACCEPTED, has not expired, and has a pending renewal. Otherwise, the operation fails with ConflictException. */
export const makeAcceptDelegationRenewal = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(acceptDelegationRenewalOperation()),
  );

/** Associates a capability grant with an access group. The capability grant must be ACTIVE. Success means AWS accepted the request. */
export const makeAssociateCapabilityGrant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(associateCapabilityGrantOperation()),
  );

/** Cancels a delegation that you offered. Only the service provider that created the delegation can call this operation, and only while the delegation is REQUESTED. If the delegation is already CANCELLED, the operation returns it unchanged. For any other status, the operation fails with ConflictException. */
export const makeCancelDelegation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(cancelDelegationOperation()),
  );

/** Creates an access group. The default resource policy of the access group allows principals in your account to call the IssueGrantContext operation of IAM CODA Access if their identity-based policies also allow it. */
export const makeCreateAccessGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(createAccessGroupOperation()),
  );

/** Creates a capability: a permission template that you can bundle in a package and delegate. If the request would exceed your quota for capabilities, the operation fails with ServiceQuotaExceededException. */
export const makeCreateCapability = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(createCapabilityOperation()),
  );

/** Offers a package of capabilities to a customer account, or to an organization or organizational units (OUs) in Organizations. Your account must have an eligible Amazon Web Services Support plan; otherwise, the operation fails with AccessDeniedException. The delegation starts in REQUESTED status. If the customer does not accept or reject it within 7 days, it moves to REQUEST_EXPIRED. If the request would exceed your quota for pending delegations, or for the rate of delegations offered to the same target account, the operation fails with ServiceQuotaExceededException. */
export const makeCreateDelegation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(createDelegationOperation()),
  );

/** Proposes a new expiration date for a delegation. Only the service provider that created the delegation can call this operation, and only while the delegation is ACCEPTED, has not expired, and has no pending renewal. Otherwise, the operation fails with ConflictException. Your account must have an eligible Amazon Web Services Support plan; otherwise, the operation fails with AccessDeniedException. */
export const makeCreateDelegationRenewal = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(createDelegationRenewalOperation()),
  );

/** Creates a package bundling one or more capabilities. */
export const makeCreatePackage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(createPackageOperation()),
  );

/** Deletes the specified access group. If capability grants are associated with the access group, or a delegation in REQUESTED, ACCEPTED, or SUSPENDED status references it, the operation fails with ConflictException. Success means AWS accepted the request. */
export const makeDeleteAccessGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(deleteAccessGroupOperation()),
  );

/** Deletes the specified capability. If a package includes the capability, or a delegation in REQUESTED, ACCEPTED, or SUSPENDED status references it, the operation fails with ConflictException. You cannot delete an Amazon Web Services managed capability. Success means AWS accepted the request. */
export const makeDeleteCapability = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(deleteCapabilityOperation()),
  );

/** Deletes the specified package. If a delegation in REQUESTED, ACCEPTED, or SUSPENDED status references it, the operation fails with ConflictException. Success means AWS accepted the request. */
export const makeDeletePackage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(deletePackageOperation()),
  );

/** Disassociates a capability grant from an access group. If the capability grant is not associated with the access group, the operation fails with ResourceNotFoundException. Success means AWS accepted the request. */
export const makeDisassociateCapabilityGrant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(disassociateCapabilityGrantOperation()),
  );

/** Returns the specified access group. */
export const makeGetAccessGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(getAccessGroupOperation()),
  );

/** Returns the resource policy of the specified access group. */
export const makeGetAccessGroupPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(getAccessGroupPolicyOperation()),
  );

/** Returns the specified capability. */
export const makeGetCapability = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(getCapabilityOperation()),
  );

/** Returns the specified capability grant. */
export const makeGetCapabilityGrant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(getCapabilityGrantOperation()),
  );

/** Returns the specified delegation, including the permissions that each capability provisions. */
export const makeGetDelegation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(getDelegationOperation()),
  );

/** Returns the specified linked account. */
export const makeGetLinkedAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(getLinkedAccountOperation()),
  );

/** Returns the specified package. */
export const makeGetPackage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(getPackageOperation()),
  );

/** Returns the settings of your service provider account, including the session context mapping. */
export const makeGetSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(getSettingsOperation()),
  );

/** Lists your access groups. This call returns one page. Use listAccessGroupsPages to read subsequent pages. */
export const makeListAccessGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(listAccessGroupsOperation()),
  );

/** Lists your capabilities or Amazon Web Services managed capabilities. This call returns one page. Use listCapabilitiesPages to read subsequent pages. */
export const makeListCapabilities = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(listCapabilitiesOperation()),
  );

/** Lists your capability grants. The target account of a delegation can list that delegation's grants; see CapabilityArn. This call returns one page. Use listCapabilityGrantsPages to read subsequent pages. */
export const makeListCapabilityGrants = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(listCapabilityGrantsOperation()),
  );

/** Lists the delegations that you offered (OUTGOING) or that target your account (INCOMING). This call returns one page. Use listDelegationsPages to read subsequent pages. */
export const makeListDelegations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(listDelegationsOperation()),
  );

/** Lists your linked accounts, which are the accounts that you have capability grants for. This call returns one page. Use listLinkedAccountsPages to read subsequent pages. */
export const makeListLinkedAccounts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(listLinkedAccountsOperation()),
  );

/** Lists your packages. This call returns one page. Use listPackagesPages to read subsequent pages. */
export const makeListPackages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(listPackagesOperation()),
  );

/** Lists the tags attached to the specified resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(listTagsForResourceOperation()),
  );

/** Sets the resource policy of the specified access group. The change can take a short time to apply to calls to the IssueGrantContext operation of IAM CODA Access. Success means AWS accepted the request. */
export const makePutAccessGroupPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(putAccessGroupPolicyOperation()),
  );

/** Rejects a delegation that was offered to your account or organization. Only the customer that the delegation targets can call this operation, and only while the delegation is REQUESTED. If the delegation is already REJECTED, the operation returns it unchanged. For any other status, the operation fails with ConflictException. */
export const makeRejectDelegation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(rejectDelegationOperation()),
  );

/** Rejects a pending renewal. The delegation keeps its current ExpiresAt value. Only the customer that the delegation targets can call this operation, and only while the delegation is ACCEPTED and has a pending renewal. Otherwise, the operation fails with ConflictException. */
export const makeRejectDelegationRenewal = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(rejectDelegationRenewalOperation()),
  );

/** Revokes a delegation. Only the service provider that created the delegation or the customer that it targets can call this operation, and only while the delegation is ACCEPTED. If the delegation is already REVOKED, the operation returns it unchanged. For any other status, the operation fails with ConflictException. */
export const makeRevokeDelegation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(revokeDelegationOperation()),
  );

/** Adds or overwrites tags on the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(tagResourceOperation()),
  );

/** Removes the specified tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(untagResourceOperation()),
  );

/** Updates the name or description of the specified access group. */
export const makeUpdateAccessGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(updateAccessGroupOperation()),
  );

/** Updates the display name of the specified linked account. */
export const makeUpdateLinkedAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(updateLinkedAccountOperation()),
  );

/** Replaces the session context mapping of your service provider account. The operation replaces the entire mapping. */
export const makeUpdateSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codaService)(updateSettingsOperation()),
  );

/** The makeCODAClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCODAClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(codaService);
  const bindOperationPages = aws.bindOperationPages(codaService);
  const listAccessGroupsOperationDefinition = listAccessGroupsOperation();
  const listCapabilitiesOperationDefinition = listCapabilitiesOperation();
  const listCapabilityGrantsOperationDefinition =
    listCapabilityGrantsOperation();
  const listDelegationsOperationDefinition = listDelegationsOperation();
  const listLinkedAccountsOperationDefinition = listLinkedAccountsOperation();
  const listPackagesOperationDefinition = listPackagesOperation();
  return {
    /** Accepts a delegation that was offered to your account or organization. Only the customer that the delegation targets can call this operation, and only while the delegation is REQUESTED. If the delegation is already ACCEPTED, the operation returns it unchanged. For any other status, the operation fails with ConflictException. */
    acceptDelegation: bindOperation(acceptDelegationOperation()),
    /** Accepts a pending renewal and changes the delegation's expiration to its ProposedExpiresAt value. Only the customer that the delegation targets can call this operation, and only while the delegation is ACCEPTED, has not expired, and has a pending renewal. Otherwise, the operation fails with ConflictException. */
    acceptDelegationRenewal: bindOperation(acceptDelegationRenewalOperation()),
    /** Associates a capability grant with an access group. The capability grant must be ACTIVE. Success means AWS accepted the request. */
    associateCapabilityGrant: bindOperation(
      associateCapabilityGrantOperation(),
    ),
    /** Cancels a delegation that you offered. Only the service provider that created the delegation can call this operation, and only while the delegation is REQUESTED. If the delegation is already CANCELLED, the operation returns it unchanged. For any other status, the operation fails with ConflictException. */
    cancelDelegation: bindOperation(cancelDelegationOperation()),
    /** Creates an access group. The default resource policy of the access group allows principals in your account to call the IssueGrantContext operation of IAM CODA Access if their identity-based policies also allow it. */
    createAccessGroup: bindOperation(createAccessGroupOperation()),
    /** Creates a capability: a permission template that you can bundle in a package and delegate. If the request would exceed your quota for capabilities, the operation fails with ServiceQuotaExceededException. */
    createCapability: bindOperation(createCapabilityOperation()),
    /** Offers a package of capabilities to a customer account, or to an organization or organizational units (OUs) in Organizations. Your account must have an eligible Amazon Web Services Support plan; otherwise, the operation fails with AccessDeniedException. The delegation starts in REQUESTED status. If the customer does not accept or reject it within 7 days, it moves to REQUEST_EXPIRED. If the request would exceed your quota for pending delegations, or for the rate of delegations offered to the same target account, the operation fails with ServiceQuotaExceededException. */
    createDelegation: bindOperation(createDelegationOperation()),
    /** Proposes a new expiration date for a delegation. Only the service provider that created the delegation can call this operation, and only while the delegation is ACCEPTED, has not expired, and has no pending renewal. Otherwise, the operation fails with ConflictException. Your account must have an eligible Amazon Web Services Support plan; otherwise, the operation fails with AccessDeniedException. */
    createDelegationRenewal: bindOperation(createDelegationRenewalOperation()),
    /** Creates a package bundling one or more capabilities. */
    createPackage: bindOperation(createPackageOperation()),
    /** Deletes the specified access group. If capability grants are associated with the access group, or a delegation in REQUESTED, ACCEPTED, or SUSPENDED status references it, the operation fails with ConflictException. Success means AWS accepted the request. */
    deleteAccessGroup: bindOperation(deleteAccessGroupOperation()),
    /** Deletes the specified capability. If a package includes the capability, or a delegation in REQUESTED, ACCEPTED, or SUSPENDED status references it, the operation fails with ConflictException. You cannot delete an Amazon Web Services managed capability. Success means AWS accepted the request. */
    deleteCapability: bindOperation(deleteCapabilityOperation()),
    /** Deletes the specified package. If a delegation in REQUESTED, ACCEPTED, or SUSPENDED status references it, the operation fails with ConflictException. Success means AWS accepted the request. */
    deletePackage: bindOperation(deletePackageOperation()),
    /** Disassociates a capability grant from an access group. If the capability grant is not associated with the access group, the operation fails with ResourceNotFoundException. Success means AWS accepted the request. */
    disassociateCapabilityGrant: bindOperation(
      disassociateCapabilityGrantOperation(),
    ),
    /** Returns the specified access group. */
    getAccessGroup: bindOperation(getAccessGroupOperation()),
    /** Returns the resource policy of the specified access group. */
    getAccessGroupPolicy: bindOperation(getAccessGroupPolicyOperation()),
    /** Returns the specified capability. */
    getCapability: bindOperation(getCapabilityOperation()),
    /** Returns the specified capability grant. */
    getCapabilityGrant: bindOperation(getCapabilityGrantOperation()),
    /** Returns the specified delegation, including the permissions that each capability provisions. */
    getDelegation: bindOperation(getDelegationOperation()),
    /** Returns the specified linked account. */
    getLinkedAccount: bindOperation(getLinkedAccountOperation()),
    /** Returns the specified package. */
    getPackage: bindOperation(getPackageOperation()),
    /** Returns the settings of your service provider account, including the session context mapping. */
    getSettings: bindOperation(getSettingsOperation()),
    /** Lists your access groups. This call returns one page. Use listAccessGroupsPages to read subsequent pages. */
    listAccessGroups: bindOperation(listAccessGroupsOperationDefinition),
    /** Lists your capabilities or Amazon Web Services managed capabilities. This call returns one page. Use listCapabilitiesPages to read subsequent pages. */
    listCapabilities: bindOperation(listCapabilitiesOperationDefinition),
    /** Lists your capability grants. The target account of a delegation can list that delegation's grants; see CapabilityArn. This call returns one page. Use listCapabilityGrantsPages to read subsequent pages. */
    listCapabilityGrants: bindOperation(
      listCapabilityGrantsOperationDefinition,
    ),
    /** Lists the delegations that you offered (OUTGOING) or that target your account (INCOMING). This call returns one page. Use listDelegationsPages to read subsequent pages. */
    listDelegations: bindOperation(listDelegationsOperationDefinition),
    /** Lists your linked accounts, which are the accounts that you have capability grants for. This call returns one page. Use listLinkedAccountsPages to read subsequent pages. */
    listLinkedAccounts: bindOperation(listLinkedAccountsOperationDefinition),
    /** Lists your packages. This call returns one page. Use listPackagesPages to read subsequent pages. */
    listPackages: bindOperation(listPackagesOperationDefinition),
    /** Lists the tags attached to the specified resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Sets the resource policy of the specified access group. The change can take a short time to apply to calls to the IssueGrantContext operation of IAM CODA Access. Success means AWS accepted the request. */
    putAccessGroupPolicy: bindOperation(putAccessGroupPolicyOperation()),
    /** Rejects a delegation that was offered to your account or organization. Only the customer that the delegation targets can call this operation, and only while the delegation is REQUESTED. If the delegation is already REJECTED, the operation returns it unchanged. For any other status, the operation fails with ConflictException. */
    rejectDelegation: bindOperation(rejectDelegationOperation()),
    /** Rejects a pending renewal. The delegation keeps its current ExpiresAt value. Only the customer that the delegation targets can call this operation, and only while the delegation is ACCEPTED and has a pending renewal. Otherwise, the operation fails with ConflictException. */
    rejectDelegationRenewal: bindOperation(rejectDelegationRenewalOperation()),
    /** Revokes a delegation. Only the service provider that created the delegation or the customer that it targets can call this operation, and only while the delegation is ACCEPTED. If the delegation is already REVOKED, the operation returns it unchanged. For any other status, the operation fails with ConflictException. */
    revokeDelegation: bindOperation(revokeDelegationOperation()),
    /** Adds or overwrites tags on the specified resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes the specified tags from the specified resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates the name or description of the specified access group. */
    updateAccessGroup: bindOperation(updateAccessGroupOperation()),
    /** Updates the display name of the specified linked account. */
    updateLinkedAccount: bindOperation(updateLinkedAccountOperation()),
    /** Replaces the session context mapping of your service provider account. The operation replaces the entire mapping. */
    updateSettings: bindOperation(updateSettingsOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccessGroupsPages: bindOperationPages(
      listAccessGroupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCapabilitiesPages: bindOperationPages(
      listCapabilitiesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCapabilityGrantsPages: bindOperationPages(
      listCapabilityGrantsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDelegationsPages: bindOperationPages(
      listDelegationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listLinkedAccountsPages: bindOperationPages(
      listLinkedAccountsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPackagesPages: bindOperationPages(listPackagesOperationDefinition),
  };
});
