import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AcceptPortfolioShareInput as Schemas_AcceptPortfolioShareInput,
  AssociateBudgetWithResourceInput as Schemas_AssociateBudgetWithResourceInput,
  AssociatePrincipalWithPortfolioInput as Schemas_AssociatePrincipalWithPortfolioInput,
  AssociateProductWithPortfolioInput as Schemas_AssociateProductWithPortfolioInput,
  AssociateServiceActionWithProvisioningArtifactInput as Schemas_AssociateServiceActionWithProvisioningArtifactInput,
  AssociateTagOptionWithResourceInput as Schemas_AssociateTagOptionWithResourceInput,
  BatchAssociateServiceActionWithProvisioningArtifactInput as Schemas_BatchAssociateServiceActionWithProvisioningArtifactInput,
  BatchAssociateServiceActionWithProvisioningArtifactOutput as Schemas_BatchAssociateServiceActionWithProvisioningArtifactOutput,
  BatchDisassociateServiceActionFromProvisioningArtifactInput as Schemas_BatchDisassociateServiceActionFromProvisioningArtifactInput,
  BatchDisassociateServiceActionFromProvisioningArtifactOutput as Schemas_BatchDisassociateServiceActionFromProvisioningArtifactOutput,
  CopyProductInput as Schemas_CopyProductInput,
  CopyProductOutput as Schemas_CopyProductOutput,
  CreateConstraintInput as Schemas_CreateConstraintInput,
  CreateConstraintOutput as Schemas_CreateConstraintOutput,
  CreatePortfolioInput as Schemas_CreatePortfolioInput,
  CreatePortfolioOutput as Schemas_CreatePortfolioOutput,
  CreatePortfolioShareInput as Schemas_CreatePortfolioShareInput,
  CreatePortfolioShareOutput as Schemas_CreatePortfolioShareOutput,
  CreateProductInput as Schemas_CreateProductInput,
  CreateProductOutput as Schemas_CreateProductOutput,
  CreateProvisionedProductPlanInput as Schemas_CreateProvisionedProductPlanInput,
  CreateProvisionedProductPlanOutput as Schemas_CreateProvisionedProductPlanOutput,
  CreateProvisioningArtifactInput as Schemas_CreateProvisioningArtifactInput,
  CreateProvisioningArtifactOutput as Schemas_CreateProvisioningArtifactOutput,
  CreateServiceActionInput as Schemas_CreateServiceActionInput,
  CreateServiceActionOutput as Schemas_CreateServiceActionOutput,
  CreateTagOptionInput as Schemas_CreateTagOptionInput,
  CreateTagOptionOutput as Schemas_CreateTagOptionOutput,
  DeleteConstraintInput as Schemas_DeleteConstraintInput,
  DeletePortfolioInput as Schemas_DeletePortfolioInput,
  DeletePortfolioShareInput as Schemas_DeletePortfolioShareInput,
  DeletePortfolioShareOutput as Schemas_DeletePortfolioShareOutput,
  DeleteProductInput as Schemas_DeleteProductInput,
  DeleteProvisionedProductPlanInput as Schemas_DeleteProvisionedProductPlanInput,
  DeleteProvisioningArtifactInput as Schemas_DeleteProvisioningArtifactInput,
  DeleteServiceActionInput as Schemas_DeleteServiceActionInput,
  DeleteTagOptionInput as Schemas_DeleteTagOptionInput,
  DescribeConstraintInput as Schemas_DescribeConstraintInput,
  DescribeConstraintOutput as Schemas_DescribeConstraintOutput,
  DescribeCopyProductStatusInput as Schemas_DescribeCopyProductStatusInput,
  DescribeCopyProductStatusOutput as Schemas_DescribeCopyProductStatusOutput,
  DescribePortfolioInput as Schemas_DescribePortfolioInput,
  DescribePortfolioOutput as Schemas_DescribePortfolioOutput,
  DescribePortfolioShareStatusInput as Schemas_DescribePortfolioShareStatusInput,
  DescribePortfolioShareStatusOutput as Schemas_DescribePortfolioShareStatusOutput,
  DescribePortfolioSharesInput as Schemas_DescribePortfolioSharesInput,
  DescribePortfolioSharesOutput as Schemas_DescribePortfolioSharesOutput,
  DescribeProductAsAdminInput as Schemas_DescribeProductAsAdminInput,
  DescribeProductAsAdminOutput as Schemas_DescribeProductAsAdminOutput,
  DescribeProductInput as Schemas_DescribeProductInput,
  DescribeProductOutput as Schemas_DescribeProductOutput,
  DescribeProductViewInput as Schemas_DescribeProductViewInput,
  DescribeProductViewOutput as Schemas_DescribeProductViewOutput,
  DescribeProvisionedProductInput as Schemas_DescribeProvisionedProductInput,
  DescribeProvisionedProductOutput as Schemas_DescribeProvisionedProductOutput,
  DescribeProvisionedProductPlanInput as Schemas_DescribeProvisionedProductPlanInput,
  DescribeProvisionedProductPlanOutput as Schemas_DescribeProvisionedProductPlanOutput,
  DescribeProvisioningArtifactInput as Schemas_DescribeProvisioningArtifactInput,
  DescribeProvisioningArtifactOutput as Schemas_DescribeProvisioningArtifactOutput,
  DescribeProvisioningParametersInput as Schemas_DescribeProvisioningParametersInput,
  DescribeProvisioningParametersOutput as Schemas_DescribeProvisioningParametersOutput,
  DescribeRecordInput as Schemas_DescribeRecordInput,
  DescribeRecordOutput as Schemas_DescribeRecordOutput,
  DescribeServiceActionExecutionParametersInput as Schemas_DescribeServiceActionExecutionParametersInput,
  DescribeServiceActionExecutionParametersOutput as Schemas_DescribeServiceActionExecutionParametersOutput,
  DescribeServiceActionInput as Schemas_DescribeServiceActionInput,
  DescribeServiceActionOutput as Schemas_DescribeServiceActionOutput,
  DescribeTagOptionInput as Schemas_DescribeTagOptionInput,
  DescribeTagOptionOutput as Schemas_DescribeTagOptionOutput,
  DisableAWSOrganizationsAccessInput as Schemas_DisableAWSOrganizationsAccessInput,
  DisassociateBudgetFromResourceInput as Schemas_DisassociateBudgetFromResourceInput,
  DisassociatePrincipalFromPortfolioInput as Schemas_DisassociatePrincipalFromPortfolioInput,
  DisassociateProductFromPortfolioInput as Schemas_DisassociateProductFromPortfolioInput,
  DisassociateServiceActionFromProvisioningArtifactInput as Schemas_DisassociateServiceActionFromProvisioningArtifactInput,
  DisassociateTagOptionFromResourceInput as Schemas_DisassociateTagOptionFromResourceInput,
  DuplicateResourceException as Schemas_DuplicateResourceException,
  EnableAWSOrganizationsAccessInput as Schemas_EnableAWSOrganizationsAccessInput,
  ExecuteProvisionedProductPlanInput as Schemas_ExecuteProvisionedProductPlanInput,
  ExecuteProvisionedProductPlanOutput as Schemas_ExecuteProvisionedProductPlanOutput,
  ExecuteProvisionedProductServiceActionInput as Schemas_ExecuteProvisionedProductServiceActionInput,
  ExecuteProvisionedProductServiceActionOutput as Schemas_ExecuteProvisionedProductServiceActionOutput,
  GetAWSOrganizationsAccessStatusInput as Schemas_GetAWSOrganizationsAccessStatusInput,
  GetAWSOrganizationsAccessStatusOutput as Schemas_GetAWSOrganizationsAccessStatusOutput,
  GetProvisionedProductOutputsInput as Schemas_GetProvisionedProductOutputsInput,
  GetProvisionedProductOutputsOutput as Schemas_GetProvisionedProductOutputsOutput,
  ImportAsProvisionedProductInput as Schemas_ImportAsProvisionedProductInput,
  ImportAsProvisionedProductOutput as Schemas_ImportAsProvisionedProductOutput,
  InvalidParametersException as Schemas_InvalidParametersException,
  InvalidStateException as Schemas_InvalidStateException,
  LimitExceededException as Schemas_LimitExceededException,
  ListAcceptedPortfolioSharesInput as Schemas_ListAcceptedPortfolioSharesInput,
  ListAcceptedPortfolioSharesOutput as Schemas_ListAcceptedPortfolioSharesOutput,
  ListBudgetsForResourceInput as Schemas_ListBudgetsForResourceInput,
  ListBudgetsForResourceOutput as Schemas_ListBudgetsForResourceOutput,
  ListConstraintsForPortfolioInput as Schemas_ListConstraintsForPortfolioInput,
  ListConstraintsForPortfolioOutput as Schemas_ListConstraintsForPortfolioOutput,
  ListLaunchPathsInput as Schemas_ListLaunchPathsInput,
  ListLaunchPathsOutput as Schemas_ListLaunchPathsOutput,
  ListOrganizationPortfolioAccessInput as Schemas_ListOrganizationPortfolioAccessInput,
  ListOrganizationPortfolioAccessOutput as Schemas_ListOrganizationPortfolioAccessOutput,
  ListPortfolioAccessInput as Schemas_ListPortfolioAccessInput,
  ListPortfolioAccessOutput as Schemas_ListPortfolioAccessOutput,
  ListPortfoliosForProductInput as Schemas_ListPortfoliosForProductInput,
  ListPortfoliosForProductOutput as Schemas_ListPortfoliosForProductOutput,
  ListPortfoliosInput as Schemas_ListPortfoliosInput,
  ListPortfoliosOutput as Schemas_ListPortfoliosOutput,
  ListPrincipalsForPortfolioInput as Schemas_ListPrincipalsForPortfolioInput,
  ListPrincipalsForPortfolioOutput as Schemas_ListPrincipalsForPortfolioOutput,
  ListProvisionedProductPlansInput as Schemas_ListProvisionedProductPlansInput,
  ListProvisionedProductPlansOutput as Schemas_ListProvisionedProductPlansOutput,
  ListProvisioningArtifactsForServiceActionInput as Schemas_ListProvisioningArtifactsForServiceActionInput,
  ListProvisioningArtifactsForServiceActionOutput as Schemas_ListProvisioningArtifactsForServiceActionOutput,
  ListProvisioningArtifactsInput as Schemas_ListProvisioningArtifactsInput,
  ListProvisioningArtifactsOutput as Schemas_ListProvisioningArtifactsOutput,
  ListRecordHistoryInput as Schemas_ListRecordHistoryInput,
  ListRecordHistoryOutput as Schemas_ListRecordHistoryOutput,
  ListResourcesForTagOptionInput as Schemas_ListResourcesForTagOptionInput,
  ListResourcesForTagOptionOutput as Schemas_ListResourcesForTagOptionOutput,
  ListServiceActionsForProvisioningArtifactInput as Schemas_ListServiceActionsForProvisioningArtifactInput,
  ListServiceActionsForProvisioningArtifactOutput as Schemas_ListServiceActionsForProvisioningArtifactOutput,
  ListServiceActionsInput as Schemas_ListServiceActionsInput,
  ListServiceActionsOutput as Schemas_ListServiceActionsOutput,
  ListStackInstancesForProvisionedProductInput as Schemas_ListStackInstancesForProvisionedProductInput,
  ListStackInstancesForProvisionedProductOutput as Schemas_ListStackInstancesForProvisionedProductOutput,
  ListTagOptionsInput as Schemas_ListTagOptionsInput,
  ListTagOptionsOutput as Schemas_ListTagOptionsOutput,
  NotifyProvisionProductEngineWorkflowResultInput as Schemas_NotifyProvisionProductEngineWorkflowResultInput,
  NotifyTerminateProvisionedProductEngineWorkflowResultInput as Schemas_NotifyTerminateProvisionedProductEngineWorkflowResultInput,
  NotifyUpdateProvisionedProductEngineWorkflowResultInput as Schemas_NotifyUpdateProvisionedProductEngineWorkflowResultInput,
  OperationNotSupportedException as Schemas_OperationNotSupportedException,
  ProvisionProductInput as Schemas_ProvisionProductInput,
  ProvisionProductOutput as Schemas_ProvisionProductOutput,
  RejectPortfolioShareInput as Schemas_RejectPortfolioShareInput,
  ResourceInUseException as Schemas_ResourceInUseException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ScanProvisionedProductsInput as Schemas_ScanProvisionedProductsInput,
  ScanProvisionedProductsOutput as Schemas_ScanProvisionedProductsOutput,
  SearchProductsAsAdminInput as Schemas_SearchProductsAsAdminInput,
  SearchProductsAsAdminOutput as Schemas_SearchProductsAsAdminOutput,
  SearchProductsInput as Schemas_SearchProductsInput,
  SearchProductsOutput as Schemas_SearchProductsOutput,
  SearchProvisionedProductsInput as Schemas_SearchProvisionedProductsInput,
  SearchProvisionedProductsOutput as Schemas_SearchProvisionedProductsOutput,
  TagOptionNotMigratedException as Schemas_TagOptionNotMigratedException,
  TerminateProvisionedProductInput as Schemas_TerminateProvisionedProductInput,
  TerminateProvisionedProductOutput as Schemas_TerminateProvisionedProductOutput,
  UpdateConstraintInput as Schemas_UpdateConstraintInput,
  UpdateConstraintOutput as Schemas_UpdateConstraintOutput,
  UpdatePortfolioInput as Schemas_UpdatePortfolioInput,
  UpdatePortfolioOutput as Schemas_UpdatePortfolioOutput,
  UpdatePortfolioShareInput as Schemas_UpdatePortfolioShareInput,
  UpdatePortfolioShareOutput as Schemas_UpdatePortfolioShareOutput,
  UpdateProductInput as Schemas_UpdateProductInput,
  UpdateProductOutput as Schemas_UpdateProductOutput,
  UpdateProvisionedProductInput as Schemas_UpdateProvisionedProductInput,
  UpdateProvisionedProductOutput as Schemas_UpdateProvisionedProductOutput,
  UpdateProvisionedProductPropertiesInput as Schemas_UpdateProvisionedProductPropertiesInput,
  UpdateProvisionedProductPropertiesOutput as Schemas_UpdateProvisionedProductPropertiesOutput,
  UpdateProvisioningArtifactInput as Schemas_UpdateProvisioningArtifactInput,
  UpdateProvisioningArtifactOutput as Schemas_UpdateProvisioningArtifactOutput,
  UpdateServiceActionInput as Schemas_UpdateServiceActionInput,
  UpdateServiceActionOutput as Schemas_UpdateServiceActionOutput,
  UpdateTagOptionInput as Schemas_UpdateTagOptionInput,
  UpdateTagOptionOutput as Schemas_UpdateTagOptionOutput,
} from "./schemas.js";

export const serviceCatalogService: AwsServiceDefinition = {
  service: "com.amazonaws.servicecatalog#AWS242ServiceCatalogService",
  version: "2015-12-10",
  protocol: "awsJson1_1",
  signingName: "servicecatalog",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://servicecatalog.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://servicecatalog.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://servicecatalog.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://servicecatalog.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://servicecatalog.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://servicecatalog.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://servicecatalog-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://servicecatalog-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://servicecatalog-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://servicecatalog-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://servicecatalog-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://servicecatalog-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://servicecatalog.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://servicecatalog.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://servicecatalog.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://servicecatalog.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://servicecatalog.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://servicecatalog.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://servicecatalog-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://servicecatalog-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://servicecatalog-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://servicecatalog-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://servicecatalog-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://servicecatalog-fips.{region}.api.amazonwebservices.eu",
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

const serviceCatalogErrorInvalidParametersException = {
  name: "InvalidParametersException",
  retryable: null,
  schema: Schemas_InvalidParametersException,
};

const serviceCatalogErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const serviceCatalogErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const serviceCatalogErrorDuplicateResourceException = {
  name: "DuplicateResourceException",
  retryable: null,
  schema: Schemas_DuplicateResourceException,
};

const serviceCatalogErrorInvalidStateException = {
  name: "InvalidStateException",
  retryable: null,
  schema: Schemas_InvalidStateException,
};

const serviceCatalogErrorTagOptionNotMigratedException = {
  name: "TagOptionNotMigratedException",
  retryable: null,
  schema: Schemas_TagOptionNotMigratedException,
};

const serviceCatalogErrorOperationNotSupportedException = {
  name: "OperationNotSupportedException",
  retryable: null,
  schema: Schemas_OperationNotSupportedException,
};

const serviceCatalogErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: Schemas_ResourceInUseException,
};

const acceptPortfolioShareOperation = () =>
  ({
    name: "AcceptPortfolioShare",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.AcceptPortfolioShare",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AcceptPortfolioShareInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AcceptPortfolioShareInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorLimitExceededException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const associateBudgetWithResourceOperation = () =>
  ({
    name: "AssociateBudgetWithResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.AssociateBudgetWithResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AssociateBudgetWithResourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AssociateBudgetWithResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceCatalogErrorDuplicateResourceException,
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorLimitExceededException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const associatePrincipalWithPortfolioOperation = () =>
  ({
    name: "AssociatePrincipalWithPortfolio",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWS242ServiceCatalogService.AssociatePrincipalWithPortfolio",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AssociatePrincipalWithPortfolioInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AssociatePrincipalWithPortfolioInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorLimitExceededException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const associateProductWithPortfolioOperation = () =>
  ({
    name: "AssociateProductWithPortfolio",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWS242ServiceCatalogService.AssociateProductWithPortfolio",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AssociateProductWithPortfolioInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AssociateProductWithPortfolioInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorLimitExceededException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const associateServiceActionWithProvisioningArtifactOperation = () =>
  ({
    name: "AssociateServiceActionWithProvisioningArtifact",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["IdempotencyToken"],
    requestFields: {
      payload: Schemas_AssociateServiceActionWithProvisioningArtifactInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AssociateServiceActionWithProvisioningArtifactInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceCatalogErrorDuplicateResourceException,
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorLimitExceededException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const associateTagOptionWithResourceOperation = () =>
  ({
    name: "AssociateTagOptionWithResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWS242ServiceCatalogService.AssociateTagOptionWithResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AssociateTagOptionWithResourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AssociateTagOptionWithResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceCatalogErrorDuplicateResourceException,
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorInvalidStateException,
      serviceCatalogErrorLimitExceededException,
      serviceCatalogErrorResourceNotFoundException,
      serviceCatalogErrorTagOptionNotMigratedException,
    ],
  }) as const;

const batchAssociateServiceActionWithProvisioningArtifactOperation = () =>
  ({
    name: "BatchAssociateServiceActionWithProvisioningArtifact",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload:
        Schemas_BatchAssociateServiceActionWithProvisioningArtifactInput.pipe(
          HttpApiSchema_asJson({
            contentType: "application/x-amz-json-1.1",
          }),
        ),
    },
    input: Schemas_BatchAssociateServiceActionWithProvisioningArtifactInput,
    output: Schemas_BatchAssociateServiceActionWithProvisioningArtifactOutput,
    errors: [serviceCatalogErrorInvalidParametersException],
  }) as const;

const batchDisassociateServiceActionFromProvisioningArtifactOperation = () =>
  ({
    name: "BatchDisassociateServiceActionFromProvisioningArtifact",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload:
        Schemas_BatchDisassociateServiceActionFromProvisioningArtifactInput.pipe(
          HttpApiSchema_asJson({
            contentType: "application/x-amz-json-1.1",
          }),
        ),
    },
    input: Schemas_BatchDisassociateServiceActionFromProvisioningArtifactInput,
    output:
      Schemas_BatchDisassociateServiceActionFromProvisioningArtifactOutput,
    errors: [serviceCatalogErrorInvalidParametersException],
  }) as const;

const copyProductOperation = () =>
  ({
    name: "CopyProduct",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.CopyProduct",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["IdempotencyToken"],
    requestFields: {
      payload: Schemas_CopyProductInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CopyProductInput,
    output: Schemas_CopyProductOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const createConstraintOperation = () =>
  ({
    name: "CreateConstraint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.CreateConstraint",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["IdempotencyToken"],
    requestFields: {
      payload: Schemas_CreateConstraintInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateConstraintInput,
    output: Schemas_CreateConstraintOutput,
    errors: [
      serviceCatalogErrorDuplicateResourceException,
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorLimitExceededException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const createPortfolioOperation = () =>
  ({
    name: "CreatePortfolio",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.CreatePortfolio",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["IdempotencyToken"],
    requestFields: {
      payload: Schemas_CreatePortfolioInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreatePortfolioInput,
    output: Schemas_CreatePortfolioOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorLimitExceededException,
      serviceCatalogErrorTagOptionNotMigratedException,
    ],
  }) as const;

const createPortfolioShareOperation = () =>
  ({
    name: "CreatePortfolioShare",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.CreatePortfolioShare",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreatePortfolioShareInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreatePortfolioShareInput,
    output: Schemas_CreatePortfolioShareOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorInvalidStateException,
      serviceCatalogErrorLimitExceededException,
      serviceCatalogErrorOperationNotSupportedException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const createProductOperation = () =>
  ({
    name: "CreateProduct",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.CreateProduct",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["IdempotencyToken"],
    requestFields: {
      payload: Schemas_CreateProductInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateProductInput,
    output: Schemas_CreateProductOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorLimitExceededException,
      serviceCatalogErrorTagOptionNotMigratedException,
    ],
  }) as const;

const createProvisionedProductPlanOperation = () =>
  ({
    name: "CreateProvisionedProductPlan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWS242ServiceCatalogService.CreateProvisionedProductPlan",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["IdempotencyToken"],
    requestFields: {
      payload: Schemas_CreateProvisionedProductPlanInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateProvisionedProductPlanInput,
    output: Schemas_CreateProvisionedProductPlanOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorInvalidStateException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const createProvisioningArtifactOperation = () =>
  ({
    name: "CreateProvisioningArtifact",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.CreateProvisioningArtifact",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["IdempotencyToken"],
    requestFields: {
      payload: Schemas_CreateProvisioningArtifactInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateProvisioningArtifactInput,
    output: Schemas_CreateProvisioningArtifactOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorLimitExceededException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const createServiceActionOperation = () =>
  ({
    name: "CreateServiceAction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.CreateServiceAction",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["IdempotencyToken"],
    requestFields: {
      payload: Schemas_CreateServiceActionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateServiceActionInput,
    output: Schemas_CreateServiceActionOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorLimitExceededException,
    ],
  }) as const;

const createTagOptionOperation = () =>
  ({
    name: "CreateTagOption",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.CreateTagOption",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateTagOptionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateTagOptionInput,
    output: Schemas_CreateTagOptionOutput,
    errors: [
      serviceCatalogErrorDuplicateResourceException,
      serviceCatalogErrorLimitExceededException,
      serviceCatalogErrorTagOptionNotMigratedException,
    ],
  }) as const;

const deleteConstraintOperation = () =>
  ({
    name: "DeleteConstraint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.DeleteConstraint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteConstraintInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteConstraintInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const deletePortfolioOperation = () =>
  ({
    name: "DeletePortfolio",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.DeletePortfolio",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeletePortfolioInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeletePortfolioInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceInUseException,
      serviceCatalogErrorResourceNotFoundException,
      serviceCatalogErrorTagOptionNotMigratedException,
    ],
  }) as const;

const deletePortfolioShareOperation = () =>
  ({
    name: "DeletePortfolioShare",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.DeletePortfolioShare",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeletePortfolioShareInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeletePortfolioShareInput,
    output: Schemas_DeletePortfolioShareOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorInvalidStateException,
      serviceCatalogErrorOperationNotSupportedException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const deleteProductOperation = () =>
  ({
    name: "DeleteProduct",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.DeleteProduct",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteProductInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteProductInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceInUseException,
      serviceCatalogErrorResourceNotFoundException,
      serviceCatalogErrorTagOptionNotMigratedException,
    ],
  }) as const;

const deleteProvisionedProductPlanOperation = () =>
  ({
    name: "DeleteProvisionedProductPlan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWS242ServiceCatalogService.DeleteProvisionedProductPlan",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteProvisionedProductPlanInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteProvisionedProductPlanInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const deleteProvisioningArtifactOperation = () =>
  ({
    name: "DeleteProvisioningArtifact",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.DeleteProvisioningArtifact",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteProvisioningArtifactInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteProvisioningArtifactInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceInUseException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const deleteServiceActionOperation = () =>
  ({
    name: "DeleteServiceAction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.DeleteServiceAction",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["IdempotencyToken"],
    requestFields: {
      payload: Schemas_DeleteServiceActionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteServiceActionInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceInUseException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const deleteTagOptionOperation = () =>
  ({
    name: "DeleteTagOption",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.DeleteTagOption",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteTagOptionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteTagOptionInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceCatalogErrorResourceInUseException,
      serviceCatalogErrorResourceNotFoundException,
      serviceCatalogErrorTagOptionNotMigratedException,
    ],
  }) as const;

const describeConstraintOperation = () =>
  ({
    name: "DescribeConstraint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.DescribeConstraint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeConstraintInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeConstraintInput,
    output: Schemas_DescribeConstraintOutput,
    errors: [serviceCatalogErrorResourceNotFoundException],
  }) as const;

const describeCopyProductStatusOperation = () =>
  ({
    name: "DescribeCopyProductStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.DescribeCopyProductStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeCopyProductStatusInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeCopyProductStatusInput,
    output: Schemas_DescribeCopyProductStatusOutput,
    errors: [serviceCatalogErrorResourceNotFoundException],
  }) as const;

const describePortfolioOperation = () =>
  ({
    name: "DescribePortfolio",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.DescribePortfolio",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribePortfolioInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribePortfolioInput,
    output: Schemas_DescribePortfolioOutput,
    errors: [serviceCatalogErrorResourceNotFoundException],
  }) as const;

const describePortfolioShareStatusOperation = () =>
  ({
    name: "DescribePortfolioShareStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWS242ServiceCatalogService.DescribePortfolioShareStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribePortfolioShareStatusInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribePortfolioShareStatusInput,
    output: Schemas_DescribePortfolioShareStatusOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorOperationNotSupportedException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const describePortfolioSharesOperation = () =>
  ({
    name: "DescribePortfolioShares",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.DescribePortfolioShares",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "PageToken",
      outputToken: "NextPageToken",
    },
    requestFields: {
      payload: Schemas_DescribePortfolioSharesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribePortfolioSharesInput,
    output: Schemas_DescribePortfolioSharesOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const describeProductOperation = () =>
  ({
    name: "DescribeProduct",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.DescribeProduct",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeProductInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeProductInput,
    output: Schemas_DescribeProductOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const describeProductAsAdminOperation = () =>
  ({
    name: "DescribeProductAsAdmin",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.DescribeProductAsAdmin",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeProductAsAdminInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeProductAsAdminInput,
    output: Schemas_DescribeProductAsAdminOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const describeProductViewOperation = () =>
  ({
    name: "DescribeProductView",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.DescribeProductView",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeProductViewInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeProductViewInput,
    output: Schemas_DescribeProductViewOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const describeProvisionedProductOperation = () =>
  ({
    name: "DescribeProvisionedProduct",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.DescribeProvisionedProduct",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeProvisionedProductInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeProvisionedProductInput,
    output: Schemas_DescribeProvisionedProductOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const describeProvisionedProductPlanOperation = () =>
  ({
    name: "DescribeProvisionedProductPlan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWS242ServiceCatalogService.DescribeProvisionedProductPlan",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeProvisionedProductPlanInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeProvisionedProductPlanInput,
    output: Schemas_DescribeProvisionedProductPlanOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const describeProvisioningArtifactOperation = () =>
  ({
    name: "DescribeProvisioningArtifact",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWS242ServiceCatalogService.DescribeProvisioningArtifact",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeProvisioningArtifactInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeProvisioningArtifactInput,
    output: Schemas_DescribeProvisioningArtifactOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const describeProvisioningParametersOperation = () =>
  ({
    name: "DescribeProvisioningParameters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWS242ServiceCatalogService.DescribeProvisioningParameters",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeProvisioningParametersInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeProvisioningParametersInput,
    output: Schemas_DescribeProvisioningParametersOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const describeRecordOperation = () =>
  ({
    name: "DescribeRecord",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.DescribeRecord",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeRecordInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeRecordInput,
    output: Schemas_DescribeRecordOutput,
    errors: [serviceCatalogErrorResourceNotFoundException],
  }) as const;

const describeServiceActionOperation = () =>
  ({
    name: "DescribeServiceAction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.DescribeServiceAction",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeServiceActionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeServiceActionInput,
    output: Schemas_DescribeServiceActionOutput,
    errors: [serviceCatalogErrorResourceNotFoundException],
  }) as const;

const describeServiceActionExecutionParametersOperation = () =>
  ({
    name: "DescribeServiceActionExecutionParameters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeServiceActionExecutionParametersInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeServiceActionExecutionParametersInput,
    output: Schemas_DescribeServiceActionExecutionParametersOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const describeTagOptionOperation = () =>
  ({
    name: "DescribeTagOption",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.DescribeTagOption",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeTagOptionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeTagOptionInput,
    output: Schemas_DescribeTagOptionOutput,
    errors: [
      serviceCatalogErrorResourceNotFoundException,
      serviceCatalogErrorTagOptionNotMigratedException,
    ],
  }) as const;

const disableAWSOrganizationsAccessOperation = () =>
  ({
    name: "DisableAWSOrganizationsAccess",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWS242ServiceCatalogService.DisableAWSOrganizationsAccess",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisableAWSOrganizationsAccessInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisableAWSOrganizationsAccessInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceCatalogErrorInvalidStateException,
      serviceCatalogErrorOperationNotSupportedException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const disassociateBudgetFromResourceOperation = () =>
  ({
    name: "DisassociateBudgetFromResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWS242ServiceCatalogService.DisassociateBudgetFromResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisassociateBudgetFromResourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisassociateBudgetFromResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [serviceCatalogErrorResourceNotFoundException],
  }) as const;

const disassociatePrincipalFromPortfolioOperation = () =>
  ({
    name: "DisassociatePrincipalFromPortfolio",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisassociatePrincipalFromPortfolioInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisassociatePrincipalFromPortfolioInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const disassociateProductFromPortfolioOperation = () =>
  ({
    name: "DisassociateProductFromPortfolio",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWS242ServiceCatalogService.DisassociateProductFromPortfolio",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisassociateProductFromPortfolioInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisassociateProductFromPortfolioInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceInUseException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const disassociateServiceActionFromProvisioningArtifactOperation = () =>
  ({
    name: "DisassociateServiceActionFromProvisioningArtifact",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["IdempotencyToken"],
    requestFields: {
      payload:
        Schemas_DisassociateServiceActionFromProvisioningArtifactInput.pipe(
          HttpApiSchema_asJson({
            contentType: "application/x-amz-json-1.1",
          }),
        ),
    },
    input: Schemas_DisassociateServiceActionFromProvisioningArtifactInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const disassociateTagOptionFromResourceOperation = () =>
  ({
    name: "DisassociateTagOptionFromResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWS242ServiceCatalogService.DisassociateTagOptionFromResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisassociateTagOptionFromResourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisassociateTagOptionFromResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceCatalogErrorResourceNotFoundException,
      serviceCatalogErrorTagOptionNotMigratedException,
    ],
  }) as const;

const enableAWSOrganizationsAccessOperation = () =>
  ({
    name: "EnableAWSOrganizationsAccess",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWS242ServiceCatalogService.EnableAWSOrganizationsAccess",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_EnableAWSOrganizationsAccessInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_EnableAWSOrganizationsAccessInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceCatalogErrorInvalidStateException,
      serviceCatalogErrorOperationNotSupportedException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const executeProvisionedProductPlanOperation = () =>
  ({
    name: "ExecuteProvisionedProductPlan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWS242ServiceCatalogService.ExecuteProvisionedProductPlan",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["IdempotencyToken"],
    requestFields: {
      payload: Schemas_ExecuteProvisionedProductPlanInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ExecuteProvisionedProductPlanInput,
    output: Schemas_ExecuteProvisionedProductPlanOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorInvalidStateException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const executeProvisionedProductServiceActionOperation = () =>
  ({
    name: "ExecuteProvisionedProductServiceAction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ExecuteToken"],
    requestFields: {
      payload: Schemas_ExecuteProvisionedProductServiceActionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ExecuteProvisionedProductServiceActionInput,
    output: Schemas_ExecuteProvisionedProductServiceActionOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorInvalidStateException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const getAWSOrganizationsAccessStatusOperation = () =>
  ({
    name: "GetAWSOrganizationsAccessStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetAWSOrganizationsAccessStatusInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetAWSOrganizationsAccessStatusInput,
    output: Schemas_GetAWSOrganizationsAccessStatusOutput,
    errors: [
      serviceCatalogErrorOperationNotSupportedException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const getProvisionedProductOutputsOperation = () =>
  ({
    name: "GetProvisionedProductOutputs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWS242ServiceCatalogService.GetProvisionedProductOutputs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "PageToken",
      outputToken: "NextPageToken",
    },
    requestFields: {
      payload: Schemas_GetProvisionedProductOutputsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetProvisionedProductOutputsInput,
    output: Schemas_GetProvisionedProductOutputsOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const importAsProvisionedProductOperation = () =>
  ({
    name: "ImportAsProvisionedProduct",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.ImportAsProvisionedProduct",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["IdempotencyToken"],
    requestFields: {
      payload: Schemas_ImportAsProvisionedProductInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ImportAsProvisionedProductInput,
    output: Schemas_ImportAsProvisionedProductOutput,
    errors: [
      serviceCatalogErrorDuplicateResourceException,
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorInvalidStateException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const listAcceptedPortfolioSharesOperation = () =>
  ({
    name: "ListAcceptedPortfolioShares",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.ListAcceptedPortfolioShares",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "PageToken",
      outputToken: "NextPageToken",
    },
    requestFields: {
      payload: Schemas_ListAcceptedPortfolioSharesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListAcceptedPortfolioSharesInput,
    output: Schemas_ListAcceptedPortfolioSharesOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorOperationNotSupportedException,
    ],
  }) as const;

const listBudgetsForResourceOperation = () =>
  ({
    name: "ListBudgetsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.ListBudgetsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "PageToken",
      outputToken: "NextPageToken",
    },
    requestFields: {
      payload: Schemas_ListBudgetsForResourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListBudgetsForResourceInput,
    output: Schemas_ListBudgetsForResourceOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const listConstraintsForPortfolioOperation = () =>
  ({
    name: "ListConstraintsForPortfolio",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.ListConstraintsForPortfolio",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "PageToken",
      outputToken: "NextPageToken",
    },
    requestFields: {
      payload: Schemas_ListConstraintsForPortfolioInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListConstraintsForPortfolioInput,
    output: Schemas_ListConstraintsForPortfolioOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const listLaunchPathsOperation = () =>
  ({
    name: "ListLaunchPaths",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.ListLaunchPaths",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "PageToken",
      outputToken: "NextPageToken",
    },
    requestFields: {
      payload: Schemas_ListLaunchPathsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListLaunchPathsInput,
    output: Schemas_ListLaunchPathsOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const listOrganizationPortfolioAccessOperation = () =>
  ({
    name: "ListOrganizationPortfolioAccess",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWS242ServiceCatalogService.ListOrganizationPortfolioAccess",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "PageToken",
      outputToken: "NextPageToken",
    },
    requestFields: {
      payload: Schemas_ListOrganizationPortfolioAccessInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListOrganizationPortfolioAccessInput,
    output: Schemas_ListOrganizationPortfolioAccessOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorOperationNotSupportedException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const listPortfolioAccessOperation = () =>
  ({
    name: "ListPortfolioAccess",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.ListPortfolioAccess",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "PageToken",
      outputToken: "NextPageToken",
    },
    requestFields: {
      payload: Schemas_ListPortfolioAccessInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListPortfolioAccessInput,
    output: Schemas_ListPortfolioAccessOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const listPortfoliosOperation = () =>
  ({
    name: "ListPortfolios",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.ListPortfolios",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "PageToken",
      outputToken: "NextPageToken",
    },
    requestFields: {
      payload: Schemas_ListPortfoliosInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListPortfoliosInput,
    output: Schemas_ListPortfoliosOutput,
    errors: [serviceCatalogErrorInvalidParametersException],
  }) as const;

const listPortfoliosForProductOperation = () =>
  ({
    name: "ListPortfoliosForProduct",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.ListPortfoliosForProduct",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "PageToken",
      outputToken: "NextPageToken",
    },
    requestFields: {
      payload: Schemas_ListPortfoliosForProductInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListPortfoliosForProductInput,
    output: Schemas_ListPortfoliosForProductOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const listPrincipalsForPortfolioOperation = () =>
  ({
    name: "ListPrincipalsForPortfolio",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.ListPrincipalsForPortfolio",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "PageToken",
      outputToken: "NextPageToken",
    },
    requestFields: {
      payload: Schemas_ListPrincipalsForPortfolioInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListPrincipalsForPortfolioInput,
    output: Schemas_ListPrincipalsForPortfolioOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const listProvisionedProductPlansOperation = () =>
  ({
    name: "ListProvisionedProductPlans",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.ListProvisionedProductPlans",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListProvisionedProductPlansInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListProvisionedProductPlansInput,
    output: Schemas_ListProvisionedProductPlansOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const listProvisioningArtifactsOperation = () =>
  ({
    name: "ListProvisioningArtifacts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.ListProvisioningArtifacts",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListProvisioningArtifactsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListProvisioningArtifactsInput,
    output: Schemas_ListProvisioningArtifactsOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const listProvisioningArtifactsForServiceActionOperation = () =>
  ({
    name: "ListProvisioningArtifactsForServiceAction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "PageToken",
      outputToken: "NextPageToken",
    },
    requestFields: {
      payload: Schemas_ListProvisioningArtifactsForServiceActionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListProvisioningArtifactsForServiceActionInput,
    output: Schemas_ListProvisioningArtifactsForServiceActionOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const listRecordHistoryOperation = () =>
  ({
    name: "ListRecordHistory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.ListRecordHistory",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListRecordHistoryInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListRecordHistoryInput,
    output: Schemas_ListRecordHistoryOutput,
    errors: [serviceCatalogErrorInvalidParametersException],
  }) as const;

const listResourcesForTagOptionOperation = () =>
  ({
    name: "ListResourcesForTagOption",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.ListResourcesForTagOption",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "PageToken",
      outputToken: "PageToken",
    },
    requestFields: {
      payload: Schemas_ListResourcesForTagOptionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListResourcesForTagOptionInput,
    output: Schemas_ListResourcesForTagOptionOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
      serviceCatalogErrorTagOptionNotMigratedException,
    ],
  }) as const;

const listServiceActionsOperation = () =>
  ({
    name: "ListServiceActions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.ListServiceActions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "PageToken",
      outputToken: "NextPageToken",
    },
    requestFields: {
      payload: Schemas_ListServiceActionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListServiceActionsInput,
    output: Schemas_ListServiceActionsOutput,
    errors: [serviceCatalogErrorInvalidParametersException],
  }) as const;

const listServiceActionsForProvisioningArtifactOperation = () =>
  ({
    name: "ListServiceActionsForProvisioningArtifact",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "PageToken",
      outputToken: "NextPageToken",
    },
    requestFields: {
      payload: Schemas_ListServiceActionsForProvisioningArtifactInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListServiceActionsForProvisioningArtifactInput,
    output: Schemas_ListServiceActionsForProvisioningArtifactOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const listStackInstancesForProvisionedProductOperation = () =>
  ({
    name: "ListStackInstancesForProvisionedProduct",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListStackInstancesForProvisionedProductInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListStackInstancesForProvisionedProductInput,
    output: Schemas_ListStackInstancesForProvisionedProductOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const listTagOptionsOperation = () =>
  ({
    name: "ListTagOptions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.ListTagOptions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "PageToken",
      outputToken: "PageToken",
    },
    requestFields: {
      payload: Schemas_ListTagOptionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTagOptionsInput,
    output: Schemas_ListTagOptionsOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorTagOptionNotMigratedException,
    ],
  }) as const;

const notifyProvisionProductEngineWorkflowResultOperation = () =>
  ({
    name: "NotifyProvisionProductEngineWorkflowResult",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["IdempotencyToken"],
    requestFields: {
      payload: Schemas_NotifyProvisionProductEngineWorkflowResultInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_NotifyProvisionProductEngineWorkflowResultInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const notifyTerminateProvisionedProductEngineWorkflowResultOperation = () =>
  ({
    name: "NotifyTerminateProvisionedProductEngineWorkflowResult",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["IdempotencyToken"],
    requestFields: {
      payload:
        Schemas_NotifyTerminateProvisionedProductEngineWorkflowResultInput.pipe(
          HttpApiSchema_asJson({
            contentType: "application/x-amz-json-1.1",
          }),
        ),
    },
    input: Schemas_NotifyTerminateProvisionedProductEngineWorkflowResultInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const notifyUpdateProvisionedProductEngineWorkflowResultOperation = () =>
  ({
    name: "NotifyUpdateProvisionedProductEngineWorkflowResult",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["IdempotencyToken"],
    requestFields: {
      payload:
        Schemas_NotifyUpdateProvisionedProductEngineWorkflowResultInput.pipe(
          HttpApiSchema_asJson({
            contentType: "application/x-amz-json-1.1",
          }),
        ),
    },
    input: Schemas_NotifyUpdateProvisionedProductEngineWorkflowResultInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const provisionProductOperation = () =>
  ({
    name: "ProvisionProduct",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.ProvisionProduct",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ProvisionToken"],
    requestFields: {
      payload: Schemas_ProvisionProductInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ProvisionProductInput,
    output: Schemas_ProvisionProductOutput,
    errors: [
      serviceCatalogErrorDuplicateResourceException,
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const rejectPortfolioShareOperation = () =>
  ({
    name: "RejectPortfolioShare",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.RejectPortfolioShare",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RejectPortfolioShareInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RejectPortfolioShareInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [serviceCatalogErrorResourceNotFoundException],
  }) as const;

const scanProvisionedProductsOperation = () =>
  ({
    name: "ScanProvisionedProducts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.ScanProvisionedProducts",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ScanProvisionedProductsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ScanProvisionedProductsInput,
    output: Schemas_ScanProvisionedProductsOutput,
    errors: [serviceCatalogErrorInvalidParametersException],
  }) as const;

const searchProductsOperation = () =>
  ({
    name: "SearchProducts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.SearchProducts",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "PageToken",
      outputToken: "NextPageToken",
    },
    requestFields: {
      payload: Schemas_SearchProductsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_SearchProductsInput,
    output: Schemas_SearchProductsOutput,
    errors: [serviceCatalogErrorInvalidParametersException],
  }) as const;

const searchProductsAsAdminOperation = () =>
  ({
    name: "SearchProductsAsAdmin",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.SearchProductsAsAdmin",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "PageToken",
      outputToken: "NextPageToken",
    },
    requestFields: {
      payload: Schemas_SearchProductsAsAdminInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_SearchProductsAsAdminInput,
    output: Schemas_SearchProductsAsAdminOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const searchProvisionedProductsOperation = () =>
  ({
    name: "SearchProvisionedProducts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.SearchProvisionedProducts",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "PageToken",
      outputToken: "NextPageToken",
    },
    requestFields: {
      payload: Schemas_SearchProvisionedProductsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_SearchProvisionedProductsInput,
    output: Schemas_SearchProvisionedProductsOutput,
    errors: [serviceCatalogErrorInvalidParametersException],
  }) as const;

const terminateProvisionedProductOperation = () =>
  ({
    name: "TerminateProvisionedProduct",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.TerminateProvisionedProduct",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["TerminateToken"],
    requestFields: {
      payload: Schemas_TerminateProvisionedProductInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TerminateProvisionedProductInput,
    output: Schemas_TerminateProvisionedProductOutput,
    errors: [serviceCatalogErrorResourceNotFoundException],
  }) as const;

const updateConstraintOperation = () =>
  ({
    name: "UpdateConstraint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.UpdateConstraint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateConstraintInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateConstraintInput,
    output: Schemas_UpdateConstraintOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const updatePortfolioOperation = () =>
  ({
    name: "UpdatePortfolio",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.UpdatePortfolio",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdatePortfolioInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdatePortfolioInput,
    output: Schemas_UpdatePortfolioOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorLimitExceededException,
      serviceCatalogErrorResourceNotFoundException,
      serviceCatalogErrorTagOptionNotMigratedException,
    ],
  }) as const;

const updatePortfolioShareOperation = () =>
  ({
    name: "UpdatePortfolioShare",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.UpdatePortfolioShare",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdatePortfolioShareInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdatePortfolioShareInput,
    output: Schemas_UpdatePortfolioShareOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorInvalidStateException,
      serviceCatalogErrorOperationNotSupportedException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const updateProductOperation = () =>
  ({
    name: "UpdateProduct",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.UpdateProduct",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateProductInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateProductInput,
    output: Schemas_UpdateProductOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
      serviceCatalogErrorTagOptionNotMigratedException,
    ],
  }) as const;

const updateProvisionedProductOperation = () =>
  ({
    name: "UpdateProvisionedProduct",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.UpdateProvisionedProduct",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["UpdateToken"],
    requestFields: {
      payload: Schemas_UpdateProvisionedProductInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateProvisionedProductInput,
    output: Schemas_UpdateProvisionedProductOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const updateProvisionedProductPropertiesOperation = () =>
  ({
    name: "UpdateProvisionedProductProperties",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWS242ServiceCatalogService.UpdateProvisionedProductProperties",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["IdempotencyToken"],
    requestFields: {
      payload: Schemas_UpdateProvisionedProductPropertiesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateProvisionedProductPropertiesInput,
    output: Schemas_UpdateProvisionedProductPropertiesOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorInvalidStateException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const updateProvisioningArtifactOperation = () =>
  ({
    name: "UpdateProvisioningArtifact",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.UpdateProvisioningArtifact",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateProvisioningArtifactInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateProvisioningArtifactInput,
    output: Schemas_UpdateProvisioningArtifactOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const updateServiceActionOperation = () =>
  ({
    name: "UpdateServiceAction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.UpdateServiceAction",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateServiceActionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateServiceActionInput,
    output: Schemas_UpdateServiceActionOutput,
    errors: [
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
    ],
  }) as const;

const updateTagOptionOperation = () =>
  ({
    name: "UpdateTagOption",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWS242ServiceCatalogService.UpdateTagOption",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateTagOptionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateTagOptionInput,
    output: Schemas_UpdateTagOptionOutput,
    errors: [
      serviceCatalogErrorDuplicateResourceException,
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
      serviceCatalogErrorTagOptionNotMigratedException,
    ],
  }) as const;

/** Accepts an offer to share the specified portfolio. Success means AWS accepted the request. */
export const makeAcceptPortfolioShare = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(acceptPortfolioShareOperation()),
  );

/** Associates the specified budget with the specified resource. Success means AWS accepted the request. */
export const makeAssociateBudgetWithResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      associateBudgetWithResourceOperation(),
    ),
  );

/** Associates the specified principal ARN with the specified portfolio. Success means AWS accepted the request. */
export const makeAssociatePrincipalWithPortfolio = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      associatePrincipalWithPortfolioOperation(),
    ),
  );

/** Associates the specified product with the specified portfolio. Success means AWS accepted the request. */
export const makeAssociateProductWithPortfolio = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      associateProductWithPortfolioOperation(),
    ),
  );

/** Associates a self-service action with a provisioning artifact. Success means AWS accepted the request. */
export const makeAssociateServiceActionWithProvisioningArtifact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      associateServiceActionWithProvisioningArtifactOperation(),
    ),
  );

/** Associate the specified TagOption with the specified portfolio or product. Success means AWS accepted the request. */
export const makeAssociateTagOptionWithResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      associateTagOptionWithResourceOperation(),
    ),
  );

/** Associates multiple self-service actions with provisioning artifacts. */
export const makeBatchAssociateServiceActionWithProvisioningArtifact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      batchAssociateServiceActionWithProvisioningArtifactOperation(),
    ),
  );

/** Disassociates a batch of self-service actions from the specified provisioning artifact. */
export const makeBatchDisassociateServiceActionFromProvisioningArtifact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      batchDisassociateServiceActionFromProvisioningArtifactOperation(),
    ),
  );

/** Copies the specified source product to the specified target product or a new product. */
export const makeCopyProduct = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(copyProductOperation()),
  );

/** Creates a constraint. */
export const makeCreateConstraint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(createConstraintOperation()),
  );

/** Creates a portfolio. */
export const makeCreatePortfolio = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(createPortfolioOperation()),
  );

/** Shares the specified portfolio with the specified account or organization node. Shares to an organization node can only be created by the management account of an organization or by a delegated administrator. You can share portfolios to an organization, an organizational unit, or a specific account. */
export const makeCreatePortfolioShare = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(createPortfolioShareOperation()),
  );

/** Creates a product. */
export const makeCreateProduct = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(createProductOperation()),
  );

/** Creates a plan. */
export const makeCreateProvisionedProductPlan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      createProvisionedProductPlanOperation(),
    ),
  );

/** Creates a provisioning artifact (also known as a version) for the specified product. */
export const makeCreateProvisioningArtifact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      createProvisioningArtifactOperation(),
    ),
  );

/** Creates a self-service action. */
export const makeCreateServiceAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(createServiceActionOperation()),
  );

/** Creates a TagOption. */
export const makeCreateTagOption = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(createTagOptionOperation()),
  );

/** Deletes the specified constraint. Success means AWS accepted the request. */
export const makeDeleteConstraint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(deleteConstraintOperation()),
  );

/** Deletes the specified portfolio. Success means AWS accepted the request. */
export const makeDeletePortfolio = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(deletePortfolioOperation()),
  );

/** Stops sharing the specified portfolio with the specified account or organization node. Shares to an organization node can only be deleted by the management account of an organization or by a delegated administrator. */
export const makeDeletePortfolioShare = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(deletePortfolioShareOperation()),
  );

/** Deletes the specified product. Success means AWS accepted the request. */
export const makeDeleteProduct = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(deleteProductOperation()),
  );

/** Deletes the specified plan. Success means AWS accepted the request. */
export const makeDeleteProvisionedProductPlan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      deleteProvisionedProductPlanOperation(),
    ),
  );

/** Deletes the specified provisioning artifact (also known as a version) for the specified product. Success means AWS accepted the request. */
export const makeDeleteProvisioningArtifact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      deleteProvisioningArtifactOperation(),
    ),
  );

/** Deletes a self-service action. Success means AWS accepted the request. */
export const makeDeleteServiceAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(deleteServiceActionOperation()),
  );

/** Deletes the specified TagOption. Success means AWS accepted the request. */
export const makeDeleteTagOption = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(deleteTagOptionOperation()),
  );

/** Gets information about the specified constraint. */
export const makeDescribeConstraint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(describeConstraintOperation()),
  );

/** Gets the status of the specified copy product operation. */
export const makeDescribeCopyProductStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      describeCopyProductStatusOperation(),
    ),
  );

/** Gets information about the specified portfolio. */
export const makeDescribePortfolio = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(describePortfolioOperation()),
  );

/** Gets the status of the specified portfolio share operation. This API can only be called by the management account in the organization or by a delegated admin. */
export const makeDescribePortfolioShareStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      describePortfolioShareStatusOperation(),
    ),
  );

/** Returns a summary of each of the portfolio shares that were created for the specified portfolio. This call returns one page. Use describePortfolioSharesPages to read subsequent pages. */
export const makeDescribePortfolioShares = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      describePortfolioSharesOperation(),
    ),
  );

/** Gets information about the specified product. */
export const makeDescribeProduct = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(describeProductOperation()),
  );

/** Gets information about the specified product. This operation is run with administrator access. */
export const makeDescribeProductAsAdmin = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(describeProductAsAdminOperation()),
  );

/** Gets information about the specified product. */
export const makeDescribeProductView = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(describeProductViewOperation()),
  );

/** Gets information about the specified provisioned product. */
export const makeDescribeProvisionedProduct = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      describeProvisionedProductOperation(),
    ),
  );

/** Gets information about the resource changes for the specified plan. */
export const makeDescribeProvisionedProductPlan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      describeProvisionedProductPlanOperation(),
    ),
  );

/** Gets information about the specified provisioning artifact (also known as a version) for the specified product. */
export const makeDescribeProvisioningArtifact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      describeProvisioningArtifactOperation(),
    ),
  );

/** Gets information about the configuration required to provision the specified product using the specified provisioning artifact. */
export const makeDescribeProvisioningParameters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      describeProvisioningParametersOperation(),
    ),
  );

/** Gets information about the specified request operation. */
export const makeDescribeRecord = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(describeRecordOperation()),
  );

/** Describes a self-service action. */
export const makeDescribeServiceAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(describeServiceActionOperation()),
  );

/** Finds the default parameters for a specific self-service action on a specific provisioned product and returns a map of the results to the user. */
export const makeDescribeServiceActionExecutionParameters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      describeServiceActionExecutionParametersOperation(),
    ),
  );

/** Gets information about the specified TagOption. */
export const makeDescribeTagOption = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(describeTagOptionOperation()),
  );

/** Disable portfolio sharing through the Organizations service. This command will not delete your current shares, but prevents you from creating new shares throughout your organization. Current shares are not kept in sync with your organization structure if the structure changes after calling this API. Only the management account in the organization can call this API. Success means AWS accepted the request. */
export const makeDisableAWSOrganizationsAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      disableAWSOrganizationsAccessOperation(),
    ),
  );

/** Disassociates the specified budget from the specified resource. Success means AWS accepted the request. */
export const makeDisassociateBudgetFromResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      disassociateBudgetFromResourceOperation(),
    ),
  );

/** Disassociates a previously associated principal ARN from a specified portfolio. Success means AWS accepted the request. */
export const makeDisassociatePrincipalFromPortfolio = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      disassociatePrincipalFromPortfolioOperation(),
    ),
  );

/** Disassociates the specified product from the specified portfolio. Success means AWS accepted the request. */
export const makeDisassociateProductFromPortfolio = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      disassociateProductFromPortfolioOperation(),
    ),
  );

/** Disassociates the specified self-service action association from the specified provisioning artifact. Success means AWS accepted the request. */
export const makeDisassociateServiceActionFromProvisioningArtifact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      disassociateServiceActionFromProvisioningArtifactOperation(),
    ),
  );

/** Disassociates the specified TagOption from the specified resource. Success means AWS accepted the request. */
export const makeDisassociateTagOptionFromResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      disassociateTagOptionFromResourceOperation(),
    ),
  );

/** Enable portfolio sharing feature through Organizations. This API will allow Service Catalog to receive updates on your organization in order to sync your shares with the current structure. This API can only be called by the management account in the organization. Success means AWS accepted the request. */
export const makeEnableAWSOrganizationsAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      enableAWSOrganizationsAccessOperation(),
    ),
  );

/** Provisions or modifies a product based on the resource changes for the specified plan. */
export const makeExecuteProvisionedProductPlan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      executeProvisionedProductPlanOperation(),
    ),
  );

/** Executes a self-service action against a provisioned product. */
export const makeExecuteProvisionedProductServiceAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      executeProvisionedProductServiceActionOperation(),
    ),
  );

/** Get the Access Status for Organizations portfolio share feature. This API can only be called by the management account in the organization or by a delegated admin. */
export const makeGetAWSOrganizationsAccessStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      getAWSOrganizationsAccessStatusOperation(),
    ),
  );

/** This API takes either a ProvisonedProductId or a ProvisionedProductName, along with a list of one or more output keys, and responds with the key/value pairs of those outputs. This call returns one page. Use getProvisionedProductOutputsPages to read subsequent pages. */
export const makeGetProvisionedProductOutputs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      getProvisionedProductOutputsOperation(),
    ),
  );

/** Requests the import of a resource as an Service Catalog provisioned product that is associated to an Service Catalog product and provisioning artifact. Once imported, all supported governance actions are supported on the provisioned product. */
export const makeImportAsProvisionedProduct = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      importAsProvisionedProductOperation(),
    ),
  );

/** Lists all imported portfolios for which account-to-account shares were accepted by this account. By specifying the PortfolioShareType, you can list portfolios for which organizational shares were accepted by this account. This call returns one page. Use listAcceptedPortfolioSharesPages to read subsequent pages. */
export const makeListAcceptedPortfolioShares = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      listAcceptedPortfolioSharesOperation(),
    ),
  );

/** Lists all the budgets associated to the specified resource. This call returns one page. Use listBudgetsForResourcePages to read subsequent pages. */
export const makeListBudgetsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(listBudgetsForResourceOperation()),
  );

/** Lists the constraints for the specified portfolio and product. This call returns one page. Use listConstraintsForPortfolioPages to read subsequent pages. */
export const makeListConstraintsForPortfolio = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      listConstraintsForPortfolioOperation(),
    ),
  );

/** Lists the paths to the specified product. A path describes how the user gets access to a specified product and is necessary when provisioning a product. A path also determines the constraints that are put on a product. A path is dependent on a specific product, porfolio, and principal. This call returns one page. Use listLaunchPathsPages to read subsequent pages. */
export const makeListLaunchPaths = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(listLaunchPathsOperation()),
  );

/** Lists the organization nodes that have access to the specified portfolio. This API can only be called by the management account in the organization or by a delegated admin. This call returns one page. Use listOrganizationPortfolioAccessPages to read subsequent pages. */
export const makeListOrganizationPortfolioAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      listOrganizationPortfolioAccessOperation(),
    ),
  );

/** Lists the account IDs that have access to the specified portfolio. This call returns one page. Use listPortfolioAccessPages to read subsequent pages. */
export const makeListPortfolioAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(listPortfolioAccessOperation()),
  );

/** Lists all portfolios in the catalog. This call returns one page. Use listPortfoliosPages to read subsequent pages. */
export const makeListPortfolios = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(listPortfoliosOperation()),
  );

/** Lists all portfolios that the specified product is associated with. This call returns one page. Use listPortfoliosForProductPages to read subsequent pages. */
export const makeListPortfoliosForProduct = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      listPortfoliosForProductOperation(),
    ),
  );

/** Lists all PrincipalARNs and corresponding PrincipalTypes associated with the specified portfolio. This call returns one page. Use listPrincipalsForPortfolioPages to read subsequent pages. */
export const makeListPrincipalsForPortfolio = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      listPrincipalsForPortfolioOperation(),
    ),
  );

/** Lists the plans for the specified provisioned product or all plans to which the user has access. */
export const makeListProvisionedProductPlans = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      listProvisionedProductPlansOperation(),
    ),
  );

/** Lists all provisioning artifacts (also known as versions) for the specified product. */
export const makeListProvisioningArtifacts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      listProvisioningArtifactsOperation(),
    ),
  );

/** Lists all provisioning artifacts (also known as versions) for the specified self-service action. This call returns one page. Use listProvisioningArtifactsForServiceActionPages to read subsequent pages. */
export const makeListProvisioningArtifactsForServiceAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      listProvisioningArtifactsForServiceActionOperation(),
    ),
  );

/** Lists the specified requests or all performed requests. */
export const makeListRecordHistory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(listRecordHistoryOperation()),
  );

/** Lists the resources associated with the specified TagOption. This call returns one page. Use listResourcesForTagOptionPages to read subsequent pages. */
export const makeListResourcesForTagOption = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      listResourcesForTagOptionOperation(),
    ),
  );

/** Lists all self-service actions. This call returns one page. Use listServiceActionsPages to read subsequent pages. */
export const makeListServiceActions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(listServiceActionsOperation()),
  );

/** Returns a paginated list of self-service actions associated with the specified Product ID and Provisioning Artifact ID. This call returns one page. Use listServiceActionsForProvisioningArtifactPages to read subsequent pages. */
export const makeListServiceActionsForProvisioningArtifact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      listServiceActionsForProvisioningArtifactOperation(),
    ),
  );

/** Returns summary information about stack instances that are associated with the specified CFN_STACKSET type provisioned product. You can filter for stack instances that are associated with a specific Amazon Web Services account name or Region. */
export const makeListStackInstancesForProvisionedProduct = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      listStackInstancesForProvisionedProductOperation(),
    ),
  );

/** Lists the specified TagOptions or all TagOptions. This call returns one page. Use listTagOptionsPages to read subsequent pages. */
export const makeListTagOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(listTagOptionsOperation()),
  );

/** Notifies the result of the provisioning engine execution. Success means AWS accepted the request. */
export const makeNotifyProvisionProductEngineWorkflowResult = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      notifyProvisionProductEngineWorkflowResultOperation(),
    ),
  );

/** Notifies the result of the terminate engine execution. Success means AWS accepted the request. */
export const makeNotifyTerminateProvisionedProductEngineWorkflowResult = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      notifyTerminateProvisionedProductEngineWorkflowResultOperation(),
    ),
  );

/** Notifies the result of the update engine execution. Success means AWS accepted the request. */
export const makeNotifyUpdateProvisionedProductEngineWorkflowResult = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      notifyUpdateProvisionedProductEngineWorkflowResultOperation(),
    ),
  );

/** Provisions the specified product. */
export const makeProvisionProduct = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(provisionProductOperation()),
  );

/** Rejects an offer to share the specified portfolio. Success means AWS accepted the request. */
export const makeRejectPortfolioShare = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(rejectPortfolioShareOperation()),
  );

/** Lists the provisioned products that are available (not terminated). */
export const makeScanProvisionedProducts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      scanProvisionedProductsOperation(),
    ),
  );

/** Gets information about the products to which the caller has access. This call returns one page. Use searchProductsPages to read subsequent pages. */
export const makeSearchProducts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(searchProductsOperation()),
  );

/** Gets information about the products for the specified portfolio or all products. This call returns one page. Use searchProductsAsAdminPages to read subsequent pages. */
export const makeSearchProductsAsAdmin = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(searchProductsAsAdminOperation()),
  );

/** Gets information about the provisioned products that meet the specified criteria. This call returns one page. Use searchProvisionedProductsPages to read subsequent pages. */
export const makeSearchProvisionedProducts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      searchProvisionedProductsOperation(),
    ),
  );

/** Terminates the specified provisioned product. */
export const makeTerminateProvisionedProduct = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      terminateProvisionedProductOperation(),
    ),
  );

/** Updates the specified constraint. */
export const makeUpdateConstraint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(updateConstraintOperation()),
  );

/** Updates the specified portfolio. */
export const makeUpdatePortfolio = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(updatePortfolioOperation()),
  );

/** Updates the specified portfolio share. You can use this API to enable or disable TagOptions sharing or Principal sharing for an existing portfolio share. */
export const makeUpdatePortfolioShare = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(updatePortfolioShareOperation()),
  );

/** Updates the specified product. */
export const makeUpdateProduct = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(updateProductOperation()),
  );

/** Requests updates to the configuration of the specified provisioned product. */
export const makeUpdateProvisionedProduct = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      updateProvisionedProductOperation(),
    ),
  );

/** Requests updates to the properties of the specified provisioned product. */
export const makeUpdateProvisionedProductProperties = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      updateProvisionedProductPropertiesOperation(),
    ),
  );

/** Updates the specified provisioning artifact (also known as a version) for the specified product. */
export const makeUpdateProvisioningArtifact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      updateProvisioningArtifactOperation(),
    ),
  );

/** Updates a self-service action. */
export const makeUpdateServiceAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(updateServiceActionOperation()),
  );

/** Updates the specified TagOption. */
export const makeUpdateTagOption = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(updateTagOptionOperation()),
  );

/** The makeServiceCatalogClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeServiceCatalogClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(serviceCatalogService);
    const bindOperationPages = aws.bindOperationPages(serviceCatalogService);
    const describePortfolioSharesOperationDefinition =
      describePortfolioSharesOperation();
    const getProvisionedProductOutputsOperationDefinition =
      getProvisionedProductOutputsOperation();
    const listAcceptedPortfolioSharesOperationDefinition =
      listAcceptedPortfolioSharesOperation();
    const listBudgetsForResourceOperationDefinition =
      listBudgetsForResourceOperation();
    const listConstraintsForPortfolioOperationDefinition =
      listConstraintsForPortfolioOperation();
    const listLaunchPathsOperationDefinition = listLaunchPathsOperation();
    const listOrganizationPortfolioAccessOperationDefinition =
      listOrganizationPortfolioAccessOperation();
    const listPortfolioAccessOperationDefinition =
      listPortfolioAccessOperation();
    const listPortfoliosOperationDefinition = listPortfoliosOperation();
    const listPortfoliosForProductOperationDefinition =
      listPortfoliosForProductOperation();
    const listPrincipalsForPortfolioOperationDefinition =
      listPrincipalsForPortfolioOperation();
    const listProvisioningArtifactsForServiceActionOperationDefinition =
      listProvisioningArtifactsForServiceActionOperation();
    const listResourcesForTagOptionOperationDefinition =
      listResourcesForTagOptionOperation();
    const listServiceActionsOperationDefinition = listServiceActionsOperation();
    const listServiceActionsForProvisioningArtifactOperationDefinition =
      listServiceActionsForProvisioningArtifactOperation();
    const listTagOptionsOperationDefinition = listTagOptionsOperation();
    const searchProductsOperationDefinition = searchProductsOperation();
    const searchProductsAsAdminOperationDefinition =
      searchProductsAsAdminOperation();
    const searchProvisionedProductsOperationDefinition =
      searchProvisionedProductsOperation();
    return {
      /** Accepts an offer to share the specified portfolio. Success means AWS accepted the request. */
      acceptPortfolioShare: bindOperation(acceptPortfolioShareOperation()),
      /** Associates the specified budget with the specified resource. Success means AWS accepted the request. */
      associateBudgetWithResource: bindOperation(
        associateBudgetWithResourceOperation(),
      ),
      /** Associates the specified principal ARN with the specified portfolio. Success means AWS accepted the request. */
      associatePrincipalWithPortfolio: bindOperation(
        associatePrincipalWithPortfolioOperation(),
      ),
      /** Associates the specified product with the specified portfolio. Success means AWS accepted the request. */
      associateProductWithPortfolio: bindOperation(
        associateProductWithPortfolioOperation(),
      ),
      /** Associates a self-service action with a provisioning artifact. Success means AWS accepted the request. */
      associateServiceActionWithProvisioningArtifact: bindOperation(
        associateServiceActionWithProvisioningArtifactOperation(),
      ),
      /** Associate the specified TagOption with the specified portfolio or product. Success means AWS accepted the request. */
      associateTagOptionWithResource: bindOperation(
        associateTagOptionWithResourceOperation(),
      ),
      /** Associates multiple self-service actions with provisioning artifacts. */
      batchAssociateServiceActionWithProvisioningArtifact: bindOperation(
        batchAssociateServiceActionWithProvisioningArtifactOperation(),
      ),
      /** Disassociates a batch of self-service actions from the specified provisioning artifact. */
      batchDisassociateServiceActionFromProvisioningArtifact: bindOperation(
        batchDisassociateServiceActionFromProvisioningArtifactOperation(),
      ),
      /** Copies the specified source product to the specified target product or a new product. */
      copyProduct: bindOperation(copyProductOperation()),
      /** Creates a constraint. */
      createConstraint: bindOperation(createConstraintOperation()),
      /** Creates a portfolio. */
      createPortfolio: bindOperation(createPortfolioOperation()),
      /** Shares the specified portfolio with the specified account or organization node. Shares to an organization node can only be created by the management account of an organization or by a delegated administrator. You can share portfolios to an organization, an organizational unit, or a specific account. */
      createPortfolioShare: bindOperation(createPortfolioShareOperation()),
      /** Creates a product. */
      createProduct: bindOperation(createProductOperation()),
      /** Creates a plan. */
      createProvisionedProductPlan: bindOperation(
        createProvisionedProductPlanOperation(),
      ),
      /** Creates a provisioning artifact (also known as a version) for the specified product. */
      createProvisioningArtifact: bindOperation(
        createProvisioningArtifactOperation(),
      ),
      /** Creates a self-service action. */
      createServiceAction: bindOperation(createServiceActionOperation()),
      /** Creates a TagOption. */
      createTagOption: bindOperation(createTagOptionOperation()),
      /** Deletes the specified constraint. Success means AWS accepted the request. */
      deleteConstraint: bindOperation(deleteConstraintOperation()),
      /** Deletes the specified portfolio. Success means AWS accepted the request. */
      deletePortfolio: bindOperation(deletePortfolioOperation()),
      /** Stops sharing the specified portfolio with the specified account or organization node. Shares to an organization node can only be deleted by the management account of an organization or by a delegated administrator. */
      deletePortfolioShare: bindOperation(deletePortfolioShareOperation()),
      /** Deletes the specified product. Success means AWS accepted the request. */
      deleteProduct: bindOperation(deleteProductOperation()),
      /** Deletes the specified plan. Success means AWS accepted the request. */
      deleteProvisionedProductPlan: bindOperation(
        deleteProvisionedProductPlanOperation(),
      ),
      /** Deletes the specified provisioning artifact (also known as a version) for the specified product. Success means AWS accepted the request. */
      deleteProvisioningArtifact: bindOperation(
        deleteProvisioningArtifactOperation(),
      ),
      /** Deletes a self-service action. Success means AWS accepted the request. */
      deleteServiceAction: bindOperation(deleteServiceActionOperation()),
      /** Deletes the specified TagOption. Success means AWS accepted the request. */
      deleteTagOption: bindOperation(deleteTagOptionOperation()),
      /** Gets information about the specified constraint. */
      describeConstraint: bindOperation(describeConstraintOperation()),
      /** Gets the status of the specified copy product operation. */
      describeCopyProductStatus: bindOperation(
        describeCopyProductStatusOperation(),
      ),
      /** Gets information about the specified portfolio. */
      describePortfolio: bindOperation(describePortfolioOperation()),
      /** Gets the status of the specified portfolio share operation. This API can only be called by the management account in the organization or by a delegated admin. */
      describePortfolioShareStatus: bindOperation(
        describePortfolioShareStatusOperation(),
      ),
      /** Returns a summary of each of the portfolio shares that were created for the specified portfolio. This call returns one page. Use describePortfolioSharesPages to read subsequent pages. */
      describePortfolioShares: bindOperation(
        describePortfolioSharesOperationDefinition,
      ),
      /** Gets information about the specified product. */
      describeProduct: bindOperation(describeProductOperation()),
      /** Gets information about the specified product. This operation is run with administrator access. */
      describeProductAsAdmin: bindOperation(describeProductAsAdminOperation()),
      /** Gets information about the specified product. */
      describeProductView: bindOperation(describeProductViewOperation()),
      /** Gets information about the specified provisioned product. */
      describeProvisionedProduct: bindOperation(
        describeProvisionedProductOperation(),
      ),
      /** Gets information about the resource changes for the specified plan. */
      describeProvisionedProductPlan: bindOperation(
        describeProvisionedProductPlanOperation(),
      ),
      /** Gets information about the specified provisioning artifact (also known as a version) for the specified product. */
      describeProvisioningArtifact: bindOperation(
        describeProvisioningArtifactOperation(),
      ),
      /** Gets information about the configuration required to provision the specified product using the specified provisioning artifact. */
      describeProvisioningParameters: bindOperation(
        describeProvisioningParametersOperation(),
      ),
      /** Gets information about the specified request operation. */
      describeRecord: bindOperation(describeRecordOperation()),
      /** Describes a self-service action. */
      describeServiceAction: bindOperation(describeServiceActionOperation()),
      /** Finds the default parameters for a specific self-service action on a specific provisioned product and returns a map of the results to the user. */
      describeServiceActionExecutionParameters: bindOperation(
        describeServiceActionExecutionParametersOperation(),
      ),
      /** Gets information about the specified TagOption. */
      describeTagOption: bindOperation(describeTagOptionOperation()),
      /** Disable portfolio sharing through the Organizations service. This command will not delete your current shares, but prevents you from creating new shares throughout your organization. Current shares are not kept in sync with your organization structure if the structure changes after calling this API. Only the management account in the organization can call this API. Success means AWS accepted the request. */
      disableAWSOrganizationsAccess: bindOperation(
        disableAWSOrganizationsAccessOperation(),
      ),
      /** Disassociates the specified budget from the specified resource. Success means AWS accepted the request. */
      disassociateBudgetFromResource: bindOperation(
        disassociateBudgetFromResourceOperation(),
      ),
      /** Disassociates a previously associated principal ARN from a specified portfolio. Success means AWS accepted the request. */
      disassociatePrincipalFromPortfolio: bindOperation(
        disassociatePrincipalFromPortfolioOperation(),
      ),
      /** Disassociates the specified product from the specified portfolio. Success means AWS accepted the request. */
      disassociateProductFromPortfolio: bindOperation(
        disassociateProductFromPortfolioOperation(),
      ),
      /** Disassociates the specified self-service action association from the specified provisioning artifact. Success means AWS accepted the request. */
      disassociateServiceActionFromProvisioningArtifact: bindOperation(
        disassociateServiceActionFromProvisioningArtifactOperation(),
      ),
      /** Disassociates the specified TagOption from the specified resource. Success means AWS accepted the request. */
      disassociateTagOptionFromResource: bindOperation(
        disassociateTagOptionFromResourceOperation(),
      ),
      /** Enable portfolio sharing feature through Organizations. This API will allow Service Catalog to receive updates on your organization in order to sync your shares with the current structure. This API can only be called by the management account in the organization. Success means AWS accepted the request. */
      enableAWSOrganizationsAccess: bindOperation(
        enableAWSOrganizationsAccessOperation(),
      ),
      /** Provisions or modifies a product based on the resource changes for the specified plan. */
      executeProvisionedProductPlan: bindOperation(
        executeProvisionedProductPlanOperation(),
      ),
      /** Executes a self-service action against a provisioned product. */
      executeProvisionedProductServiceAction: bindOperation(
        executeProvisionedProductServiceActionOperation(),
      ),
      /** Get the Access Status for Organizations portfolio share feature. This API can only be called by the management account in the organization or by a delegated admin. */
      getAWSOrganizationsAccessStatus: bindOperation(
        getAWSOrganizationsAccessStatusOperation(),
      ),
      /** This API takes either a ProvisonedProductId or a ProvisionedProductName, along with a list of one or more output keys, and responds with the key/value pairs of those outputs. This call returns one page. Use getProvisionedProductOutputsPages to read subsequent pages. */
      getProvisionedProductOutputs: bindOperation(
        getProvisionedProductOutputsOperationDefinition,
      ),
      /** Requests the import of a resource as an Service Catalog provisioned product that is associated to an Service Catalog product and provisioning artifact. Once imported, all supported governance actions are supported on the provisioned product. */
      importAsProvisionedProduct: bindOperation(
        importAsProvisionedProductOperation(),
      ),
      /** Lists all imported portfolios for which account-to-account shares were accepted by this account. By specifying the PortfolioShareType, you can list portfolios for which organizational shares were accepted by this account. This call returns one page. Use listAcceptedPortfolioSharesPages to read subsequent pages. */
      listAcceptedPortfolioShares: bindOperation(
        listAcceptedPortfolioSharesOperationDefinition,
      ),
      /** Lists all the budgets associated to the specified resource. This call returns one page. Use listBudgetsForResourcePages to read subsequent pages. */
      listBudgetsForResource: bindOperation(
        listBudgetsForResourceOperationDefinition,
      ),
      /** Lists the constraints for the specified portfolio and product. This call returns one page. Use listConstraintsForPortfolioPages to read subsequent pages. */
      listConstraintsForPortfolio: bindOperation(
        listConstraintsForPortfolioOperationDefinition,
      ),
      /** Lists the paths to the specified product. A path describes how the user gets access to a specified product and is necessary when provisioning a product. A path also determines the constraints that are put on a product. A path is dependent on a specific product, porfolio, and principal. This call returns one page. Use listLaunchPathsPages to read subsequent pages. */
      listLaunchPaths: bindOperation(listLaunchPathsOperationDefinition),
      /** Lists the organization nodes that have access to the specified portfolio. This API can only be called by the management account in the organization or by a delegated admin. This call returns one page. Use listOrganizationPortfolioAccessPages to read subsequent pages. */
      listOrganizationPortfolioAccess: bindOperation(
        listOrganizationPortfolioAccessOperationDefinition,
      ),
      /** Lists the account IDs that have access to the specified portfolio. This call returns one page. Use listPortfolioAccessPages to read subsequent pages. */
      listPortfolioAccess: bindOperation(
        listPortfolioAccessOperationDefinition,
      ),
      /** Lists all portfolios in the catalog. This call returns one page. Use listPortfoliosPages to read subsequent pages. */
      listPortfolios: bindOperation(listPortfoliosOperationDefinition),
      /** Lists all portfolios that the specified product is associated with. This call returns one page. Use listPortfoliosForProductPages to read subsequent pages. */
      listPortfoliosForProduct: bindOperation(
        listPortfoliosForProductOperationDefinition,
      ),
      /** Lists all PrincipalARNs and corresponding PrincipalTypes associated with the specified portfolio. This call returns one page. Use listPrincipalsForPortfolioPages to read subsequent pages. */
      listPrincipalsForPortfolio: bindOperation(
        listPrincipalsForPortfolioOperationDefinition,
      ),
      /** Lists the plans for the specified provisioned product or all plans to which the user has access. */
      listProvisionedProductPlans: bindOperation(
        listProvisionedProductPlansOperation(),
      ),
      /** Lists all provisioning artifacts (also known as versions) for the specified product. */
      listProvisioningArtifacts: bindOperation(
        listProvisioningArtifactsOperation(),
      ),
      /** Lists all provisioning artifacts (also known as versions) for the specified self-service action. This call returns one page. Use listProvisioningArtifactsForServiceActionPages to read subsequent pages. */
      listProvisioningArtifactsForServiceAction: bindOperation(
        listProvisioningArtifactsForServiceActionOperationDefinition,
      ),
      /** Lists the specified requests or all performed requests. */
      listRecordHistory: bindOperation(listRecordHistoryOperation()),
      /** Lists the resources associated with the specified TagOption. This call returns one page. Use listResourcesForTagOptionPages to read subsequent pages. */
      listResourcesForTagOption: bindOperation(
        listResourcesForTagOptionOperationDefinition,
      ),
      /** Lists all self-service actions. This call returns one page. Use listServiceActionsPages to read subsequent pages. */
      listServiceActions: bindOperation(listServiceActionsOperationDefinition),
      /** Returns a paginated list of self-service actions associated with the specified Product ID and Provisioning Artifact ID. This call returns one page. Use listServiceActionsForProvisioningArtifactPages to read subsequent pages. */
      listServiceActionsForProvisioningArtifact: bindOperation(
        listServiceActionsForProvisioningArtifactOperationDefinition,
      ),
      /** Returns summary information about stack instances that are associated with the specified CFN_STACKSET type provisioned product. You can filter for stack instances that are associated with a specific Amazon Web Services account name or Region. */
      listStackInstancesForProvisionedProduct: bindOperation(
        listStackInstancesForProvisionedProductOperation(),
      ),
      /** Lists the specified TagOptions or all TagOptions. This call returns one page. Use listTagOptionsPages to read subsequent pages. */
      listTagOptions: bindOperation(listTagOptionsOperationDefinition),
      /** Notifies the result of the provisioning engine execution. Success means AWS accepted the request. */
      notifyProvisionProductEngineWorkflowResult: bindOperation(
        notifyProvisionProductEngineWorkflowResultOperation(),
      ),
      /** Notifies the result of the terminate engine execution. Success means AWS accepted the request. */
      notifyTerminateProvisionedProductEngineWorkflowResult: bindOperation(
        notifyTerminateProvisionedProductEngineWorkflowResultOperation(),
      ),
      /** Notifies the result of the update engine execution. Success means AWS accepted the request. */
      notifyUpdateProvisionedProductEngineWorkflowResult: bindOperation(
        notifyUpdateProvisionedProductEngineWorkflowResultOperation(),
      ),
      /** Provisions the specified product. */
      provisionProduct: bindOperation(provisionProductOperation()),
      /** Rejects an offer to share the specified portfolio. Success means AWS accepted the request. */
      rejectPortfolioShare: bindOperation(rejectPortfolioShareOperation()),
      /** Lists the provisioned products that are available (not terminated). */
      scanProvisionedProducts: bindOperation(
        scanProvisionedProductsOperation(),
      ),
      /** Gets information about the products to which the caller has access. This call returns one page. Use searchProductsPages to read subsequent pages. */
      searchProducts: bindOperation(searchProductsOperationDefinition),
      /** Gets information about the products for the specified portfolio or all products. This call returns one page. Use searchProductsAsAdminPages to read subsequent pages. */
      searchProductsAsAdmin: bindOperation(
        searchProductsAsAdminOperationDefinition,
      ),
      /** Gets information about the provisioned products that meet the specified criteria. This call returns one page. Use searchProvisionedProductsPages to read subsequent pages. */
      searchProvisionedProducts: bindOperation(
        searchProvisionedProductsOperationDefinition,
      ),
      /** Terminates the specified provisioned product. */
      terminateProvisionedProduct: bindOperation(
        terminateProvisionedProductOperation(),
      ),
      /** Updates the specified constraint. */
      updateConstraint: bindOperation(updateConstraintOperation()),
      /** Updates the specified portfolio. */
      updatePortfolio: bindOperation(updatePortfolioOperation()),
      /** Updates the specified portfolio share. You can use this API to enable or disable TagOptions sharing or Principal sharing for an existing portfolio share. */
      updatePortfolioShare: bindOperation(updatePortfolioShareOperation()),
      /** Updates the specified product. */
      updateProduct: bindOperation(updateProductOperation()),
      /** Requests updates to the configuration of the specified provisioned product. */
      updateProvisionedProduct: bindOperation(
        updateProvisionedProductOperation(),
      ),
      /** Requests updates to the properties of the specified provisioned product. */
      updateProvisionedProductProperties: bindOperation(
        updateProvisionedProductPropertiesOperation(),
      ),
      /** Updates the specified provisioning artifact (also known as a version) for the specified product. */
      updateProvisioningArtifact: bindOperation(
        updateProvisioningArtifactOperation(),
      ),
      /** Updates a self-service action. */
      updateServiceAction: bindOperation(updateServiceActionOperation()),
      /** Updates the specified TagOption. */
      updateTagOption: bindOperation(updateTagOptionOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describePortfolioSharesPages: bindOperationPages(
        describePortfolioSharesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getProvisionedProductOutputsPages: bindOperationPages(
        getProvisionedProductOutputsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAcceptedPortfolioSharesPages: bindOperationPages(
        listAcceptedPortfolioSharesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBudgetsForResourcePages: bindOperationPages(
        listBudgetsForResourceOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConstraintsForPortfolioPages: bindOperationPages(
        listConstraintsForPortfolioOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLaunchPathsPages: bindOperationPages(
        listLaunchPathsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOrganizationPortfolioAccessPages: bindOperationPages(
        listOrganizationPortfolioAccessOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPortfolioAccessPages: bindOperationPages(
        listPortfolioAccessOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPortfoliosPages: bindOperationPages(
        listPortfoliosOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPortfoliosForProductPages: bindOperationPages(
        listPortfoliosForProductOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPrincipalsForPortfolioPages: bindOperationPages(
        listPrincipalsForPortfolioOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProvisioningArtifactsForServiceActionPages: bindOperationPages(
        listProvisioningArtifactsForServiceActionOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResourcesForTagOptionPages: bindOperationPages(
        listResourcesForTagOptionOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServiceActionsPages: bindOperationPages(
        listServiceActionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServiceActionsForProvisioningArtifactPages: bindOperationPages(
        listServiceActionsForProvisioningArtifactOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTagOptionsPages: bindOperationPages(
        listTagOptionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchProductsPages: bindOperationPages(
        searchProductsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchProductsAsAdminPages: bindOperationPages(
        searchProductsAsAdminOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchProvisionedProductsPages: bindOperationPages(
        searchProvisionedProductsOperationDefinition,
      ),
    };
  },
);
