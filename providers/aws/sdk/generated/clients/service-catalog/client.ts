import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AcceptPortfolioShareInput,
  AssociateBudgetWithResourceInput,
  AssociatePrincipalWithPortfolioInput,
  AssociateProductWithPortfolioInput,
  AssociateServiceActionWithProvisioningArtifactInput,
  AssociateTagOptionWithResourceInput,
  BatchAssociateServiceActionWithProvisioningArtifactInput,
  BatchAssociateServiceActionWithProvisioningArtifactOutput,
  BatchDisassociateServiceActionFromProvisioningArtifactInput,
  BatchDisassociateServiceActionFromProvisioningArtifactOutput,
  CopyProductInput,
  CopyProductOutput,
  CreateConstraintInput,
  CreateConstraintOutput,
  CreatePortfolioInput,
  CreatePortfolioOutput,
  CreatePortfolioShareInput,
  CreatePortfolioShareOutput,
  CreateProductInput,
  CreateProductOutput,
  CreateProvisionedProductPlanInput,
  CreateProvisionedProductPlanOutput,
  CreateProvisioningArtifactInput,
  CreateProvisioningArtifactOutput,
  CreateServiceActionInput,
  CreateServiceActionOutput,
  CreateTagOptionInput,
  CreateTagOptionOutput,
  DeleteConstraintInput,
  DeletePortfolioInput,
  DeletePortfolioShareInput,
  DeletePortfolioShareOutput,
  DeleteProductInput,
  DeleteProvisionedProductPlanInput,
  DeleteProvisioningArtifactInput,
  DeleteServiceActionInput,
  DeleteTagOptionInput,
  DescribeConstraintInput,
  DescribeConstraintOutput,
  DescribeCopyProductStatusInput,
  DescribeCopyProductStatusOutput,
  DescribePortfolioInput,
  DescribePortfolioOutput,
  DescribePortfolioShareStatusInput,
  DescribePortfolioShareStatusOutput,
  DescribePortfolioSharesInput,
  DescribePortfolioSharesOutput,
  DescribeProductAsAdminInput,
  DescribeProductAsAdminOutput,
  DescribeProductInput,
  DescribeProductOutput,
  DescribeProductViewInput,
  DescribeProductViewOutput,
  DescribeProvisionedProductInput,
  DescribeProvisionedProductOutput,
  DescribeProvisionedProductPlanInput,
  DescribeProvisionedProductPlanOutput,
  DescribeProvisioningArtifactInput,
  DescribeProvisioningArtifactOutput,
  DescribeProvisioningParametersInput,
  DescribeProvisioningParametersOutput,
  DescribeRecordInput,
  DescribeRecordOutput,
  DescribeServiceActionExecutionParametersInput,
  DescribeServiceActionExecutionParametersOutput,
  DescribeServiceActionInput,
  DescribeServiceActionOutput,
  DescribeTagOptionInput,
  DescribeTagOptionOutput,
  DisableAWSOrganizationsAccessInput,
  DisassociateBudgetFromResourceInput,
  DisassociatePrincipalFromPortfolioInput,
  DisassociateProductFromPortfolioInput,
  DisassociateServiceActionFromProvisioningArtifactInput,
  DisassociateTagOptionFromResourceInput,
  DuplicateResourceException,
  EnableAWSOrganizationsAccessInput,
  ExecuteProvisionedProductPlanInput,
  ExecuteProvisionedProductPlanOutput,
  ExecuteProvisionedProductServiceActionInput,
  ExecuteProvisionedProductServiceActionOutput,
  GetAWSOrganizationsAccessStatusInput,
  GetAWSOrganizationsAccessStatusOutput,
  GetProvisionedProductOutputsInput,
  GetProvisionedProductOutputsOutput,
  ImportAsProvisionedProductInput,
  ImportAsProvisionedProductOutput,
  InvalidParametersException,
  InvalidStateException,
  LimitExceededException,
  ListAcceptedPortfolioSharesInput,
  ListAcceptedPortfolioSharesOutput,
  ListBudgetsForResourceInput,
  ListBudgetsForResourceOutput,
  ListConstraintsForPortfolioInput,
  ListConstraintsForPortfolioOutput,
  ListLaunchPathsInput,
  ListLaunchPathsOutput,
  ListOrganizationPortfolioAccessInput,
  ListOrganizationPortfolioAccessOutput,
  ListPortfolioAccessInput,
  ListPortfolioAccessOutput,
  ListPortfoliosForProductInput,
  ListPortfoliosForProductOutput,
  ListPortfoliosInput,
  ListPortfoliosOutput,
  ListPrincipalsForPortfolioInput,
  ListPrincipalsForPortfolioOutput,
  ListProvisionedProductPlansInput,
  ListProvisionedProductPlansOutput,
  ListProvisioningArtifactsForServiceActionInput,
  ListProvisioningArtifactsForServiceActionOutput,
  ListProvisioningArtifactsInput,
  ListProvisioningArtifactsOutput,
  ListRecordHistoryInput,
  ListRecordHistoryOutput,
  ListResourcesForTagOptionInput,
  ListResourcesForTagOptionOutput,
  ListServiceActionsForProvisioningArtifactInput,
  ListServiceActionsForProvisioningArtifactOutput,
  ListServiceActionsInput,
  ListServiceActionsOutput,
  ListStackInstancesForProvisionedProductInput,
  ListStackInstancesForProvisionedProductOutput,
  ListTagOptionsInput,
  ListTagOptionsOutput,
  NotifyProvisionProductEngineWorkflowResultInput,
  NotifyTerminateProvisionedProductEngineWorkflowResultInput,
  NotifyUpdateProvisionedProductEngineWorkflowResultInput,
  OperationNotSupportedException,
  ProvisionProductInput,
  ProvisionProductOutput,
  RejectPortfolioShareInput,
  ResourceInUseException,
  ResourceNotFoundException,
  ScanProvisionedProductsInput,
  ScanProvisionedProductsOutput,
  SearchProductsAsAdminInput,
  SearchProductsAsAdminOutput,
  SearchProductsInput,
  SearchProductsOutput,
  SearchProvisionedProductsInput,
  SearchProvisionedProductsOutput,
  TagOptionNotMigratedException,
  TerminateProvisionedProductInput,
  TerminateProvisionedProductOutput,
  UpdateConstraintInput,
  UpdateConstraintOutput,
  UpdatePortfolioInput,
  UpdatePortfolioOutput,
  UpdatePortfolioShareInput,
  UpdatePortfolioShareOutput,
  UpdateProductInput,
  UpdateProductOutput,
  UpdateProvisionedProductInput,
  UpdateProvisionedProductOutput,
  UpdateProvisionedProductPropertiesInput,
  UpdateProvisionedProductPropertiesOutput,
  UpdateProvisioningArtifactInput,
  UpdateProvisioningArtifactOutput,
  UpdateServiceActionInput,
  UpdateServiceActionOutput,
  UpdateTagOptionInput,
  UpdateTagOptionOutput,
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
  schema: InvalidParametersException,
};

const serviceCatalogErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const serviceCatalogErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const serviceCatalogErrorDuplicateResourceException = {
  name: "DuplicateResourceException",
  retryable: null,
  schema: DuplicateResourceException,
};

const serviceCatalogErrorInvalidStateException = {
  name: "InvalidStateException",
  retryable: null,
  schema: InvalidStateException,
};

const serviceCatalogErrorTagOptionNotMigratedException = {
  name: "TagOptionNotMigratedException",
  retryable: null,
  schema: TagOptionNotMigratedException,
};

const serviceCatalogErrorOperationNotSupportedException = {
  name: "OperationNotSupportedException",
  retryable: null,
  schema: OperationNotSupportedException,
};

const serviceCatalogErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: ResourceInUseException,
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
      payload: AcceptPortfolioShareInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AcceptPortfolioShareInput,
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
      payload: AssociateBudgetWithResourceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateBudgetWithResourceInput,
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
      payload: AssociatePrincipalWithPortfolioInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociatePrincipalWithPortfolioInput,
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
      payload: AssociateProductWithPortfolioInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateProductWithPortfolioInput,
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
      payload: AssociateServiceActionWithProvisioningArtifactInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateServiceActionWithProvisioningArtifactInput,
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
      payload: AssociateTagOptionWithResourceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateTagOptionWithResourceInput,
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
      payload: BatchAssociateServiceActionWithProvisioningArtifactInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchAssociateServiceActionWithProvisioningArtifactInput,
    output: BatchAssociateServiceActionWithProvisioningArtifactOutput,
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
      payload: BatchDisassociateServiceActionFromProvisioningArtifactInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchDisassociateServiceActionFromProvisioningArtifactInput,
    output: BatchDisassociateServiceActionFromProvisioningArtifactOutput,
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
      payload: CopyProductInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CopyProductInput,
    output: CopyProductOutput,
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
      payload: CreateConstraintInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateConstraintInput,
    output: CreateConstraintOutput,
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
      payload: CreatePortfolioInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreatePortfolioInput,
    output: CreatePortfolioOutput,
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
      payload: CreatePortfolioShareInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreatePortfolioShareInput,
    output: CreatePortfolioShareOutput,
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
      payload: CreateProductInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateProductInput,
    output: CreateProductOutput,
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
      payload: CreateProvisionedProductPlanInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateProvisionedProductPlanInput,
    output: CreateProvisionedProductPlanOutput,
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
      payload: CreateProvisioningArtifactInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateProvisioningArtifactInput,
    output: CreateProvisioningArtifactOutput,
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
      payload: CreateServiceActionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateServiceActionInput,
    output: CreateServiceActionOutput,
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
      payload: CreateTagOptionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateTagOptionInput,
    output: CreateTagOptionOutput,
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
      payload: DeleteConstraintInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteConstraintInput,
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
      payload: DeletePortfolioInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeletePortfolioInput,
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
      payload: DeletePortfolioShareInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeletePortfolioShareInput,
    output: DeletePortfolioShareOutput,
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
      payload: DeleteProductInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteProductInput,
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
      payload: DeleteProvisionedProductPlanInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteProvisionedProductPlanInput,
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
      payload: DeleteProvisioningArtifactInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteProvisioningArtifactInput,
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
      payload: DeleteServiceActionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteServiceActionInput,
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
      payload: DeleteTagOptionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteTagOptionInput,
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
      payload: DescribeConstraintInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeConstraintInput,
    output: DescribeConstraintOutput,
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
      payload: DescribeCopyProductStatusInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeCopyProductStatusInput,
    output: DescribeCopyProductStatusOutput,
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
      payload: DescribePortfolioInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribePortfolioInput,
    output: DescribePortfolioOutput,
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
      payload: DescribePortfolioShareStatusInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribePortfolioShareStatusInput,
    output: DescribePortfolioShareStatusOutput,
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
      payload: DescribePortfolioSharesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribePortfolioSharesInput,
    output: DescribePortfolioSharesOutput,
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
      payload: DescribeProductInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeProductInput,
    output: DescribeProductOutput,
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
      payload: DescribeProductAsAdminInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeProductAsAdminInput,
    output: DescribeProductAsAdminOutput,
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
      payload: DescribeProductViewInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeProductViewInput,
    output: DescribeProductViewOutput,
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
      payload: DescribeProvisionedProductInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeProvisionedProductInput,
    output: DescribeProvisionedProductOutput,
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
      payload: DescribeProvisionedProductPlanInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeProvisionedProductPlanInput,
    output: DescribeProvisionedProductPlanOutput,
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
      payload: DescribeProvisioningArtifactInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeProvisioningArtifactInput,
    output: DescribeProvisioningArtifactOutput,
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
      payload: DescribeProvisioningParametersInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeProvisioningParametersInput,
    output: DescribeProvisioningParametersOutput,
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
      payload: DescribeRecordInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeRecordInput,
    output: DescribeRecordOutput,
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
      payload: DescribeServiceActionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeServiceActionInput,
    output: DescribeServiceActionOutput,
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
      payload: DescribeServiceActionExecutionParametersInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeServiceActionExecutionParametersInput,
    output: DescribeServiceActionExecutionParametersOutput,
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
      payload: DescribeTagOptionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeTagOptionInput,
    output: DescribeTagOptionOutput,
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
      payload: DisableAWSOrganizationsAccessInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisableAWSOrganizationsAccessInput,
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
      payload: DisassociateBudgetFromResourceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisassociateBudgetFromResourceInput,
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
      payload: DisassociatePrincipalFromPortfolioInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisassociatePrincipalFromPortfolioInput,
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
      payload: DisassociateProductFromPortfolioInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisassociateProductFromPortfolioInput,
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
      payload: DisassociateServiceActionFromProvisioningArtifactInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisassociateServiceActionFromProvisioningArtifactInput,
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
      payload: DisassociateTagOptionFromResourceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisassociateTagOptionFromResourceInput,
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
      payload: EnableAWSOrganizationsAccessInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: EnableAWSOrganizationsAccessInput,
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
      payload: ExecuteProvisionedProductPlanInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ExecuteProvisionedProductPlanInput,
    output: ExecuteProvisionedProductPlanOutput,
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
      payload: ExecuteProvisionedProductServiceActionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ExecuteProvisionedProductServiceActionInput,
    output: ExecuteProvisionedProductServiceActionOutput,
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
      payload: GetAWSOrganizationsAccessStatusInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetAWSOrganizationsAccessStatusInput,
    output: GetAWSOrganizationsAccessStatusOutput,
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
      payload: GetProvisionedProductOutputsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetProvisionedProductOutputsInput,
    output: GetProvisionedProductOutputsOutput,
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
      payload: ImportAsProvisionedProductInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ImportAsProvisionedProductInput,
    output: ImportAsProvisionedProductOutput,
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
      payload: ListAcceptedPortfolioSharesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAcceptedPortfolioSharesInput,
    output: ListAcceptedPortfolioSharesOutput,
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
      payload: ListBudgetsForResourceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListBudgetsForResourceInput,
    output: ListBudgetsForResourceOutput,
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
      payload: ListConstraintsForPortfolioInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListConstraintsForPortfolioInput,
    output: ListConstraintsForPortfolioOutput,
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
      payload: ListLaunchPathsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListLaunchPathsInput,
    output: ListLaunchPathsOutput,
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
      payload: ListOrganizationPortfolioAccessInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListOrganizationPortfolioAccessInput,
    output: ListOrganizationPortfolioAccessOutput,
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
      payload: ListPortfolioAccessInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListPortfolioAccessInput,
    output: ListPortfolioAccessOutput,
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
      payload: ListPortfoliosInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListPortfoliosInput,
    output: ListPortfoliosOutput,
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
      payload: ListPortfoliosForProductInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListPortfoliosForProductInput,
    output: ListPortfoliosForProductOutput,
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
      payload: ListPrincipalsForPortfolioInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListPrincipalsForPortfolioInput,
    output: ListPrincipalsForPortfolioOutput,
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
    pagination: {
      inputToken: "PageToken",
      outputToken: "NextPageToken",
    },
    requestFields: {
      payload: ListProvisionedProductPlansInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListProvisionedProductPlansInput,
    output: ListProvisionedProductPlansOutput,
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
      payload: ListProvisioningArtifactsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListProvisioningArtifactsInput,
    output: ListProvisioningArtifactsOutput,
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
      payload: ListProvisioningArtifactsForServiceActionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListProvisioningArtifactsForServiceActionInput,
    output: ListProvisioningArtifactsForServiceActionOutput,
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
    pagination: {
      inputToken: "PageToken",
      outputToken: "NextPageToken",
    },
    requestFields: {
      payload: ListRecordHistoryInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListRecordHistoryInput,
    output: ListRecordHistoryOutput,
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
      payload: ListResourcesForTagOptionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListResourcesForTagOptionInput,
    output: ListResourcesForTagOptionOutput,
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
      payload: ListServiceActionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListServiceActionsInput,
    output: ListServiceActionsOutput,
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
      payload: ListServiceActionsForProvisioningArtifactInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListServiceActionsForProvisioningArtifactInput,
    output: ListServiceActionsForProvisioningArtifactOutput,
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
    pagination: {
      inputToken: "PageToken",
      outputToken: "NextPageToken",
    },
    requestFields: {
      payload: ListStackInstancesForProvisionedProductInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListStackInstancesForProvisionedProductInput,
    output: ListStackInstancesForProvisionedProductOutput,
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
      payload: ListTagOptionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTagOptionsInput,
    output: ListTagOptionsOutput,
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
      payload: NotifyProvisionProductEngineWorkflowResultInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: NotifyProvisionProductEngineWorkflowResultInput,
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
      payload: NotifyTerminateProvisionedProductEngineWorkflowResultInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: NotifyTerminateProvisionedProductEngineWorkflowResultInput,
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
      payload: NotifyUpdateProvisionedProductEngineWorkflowResultInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: NotifyUpdateProvisionedProductEngineWorkflowResultInput,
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
      payload: ProvisionProductInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ProvisionProductInput,
    output: ProvisionProductOutput,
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
      payload: RejectPortfolioShareInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RejectPortfolioShareInput,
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
    pagination: {
      inputToken: "PageToken",
      outputToken: "NextPageToken",
    },
    requestFields: {
      payload: ScanProvisionedProductsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ScanProvisionedProductsInput,
    output: ScanProvisionedProductsOutput,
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
      payload: SearchProductsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SearchProductsInput,
    output: SearchProductsOutput,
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
      payload: SearchProductsAsAdminInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SearchProductsAsAdminInput,
    output: SearchProductsAsAdminOutput,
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
      payload: SearchProvisionedProductsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SearchProvisionedProductsInput,
    output: SearchProvisionedProductsOutput,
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
      payload: TerminateProvisionedProductInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TerminateProvisionedProductInput,
    output: TerminateProvisionedProductOutput,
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
      payload: UpdateConstraintInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateConstraintInput,
    output: UpdateConstraintOutput,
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
      payload: UpdatePortfolioInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdatePortfolioInput,
    output: UpdatePortfolioOutput,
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
      payload: UpdatePortfolioShareInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdatePortfolioShareInput,
    output: UpdatePortfolioShareOutput,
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
      payload: UpdateProductInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateProductInput,
    output: UpdateProductOutput,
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
      payload: UpdateProvisionedProductInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateProvisionedProductInput,
    output: UpdateProvisionedProductOutput,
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
      payload: UpdateProvisionedProductPropertiesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateProvisionedProductPropertiesInput,
    output: UpdateProvisionedProductPropertiesOutput,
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
      payload: UpdateProvisioningArtifactInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateProvisioningArtifactInput,
    output: UpdateProvisioningArtifactOutput,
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
      payload: UpdateServiceActionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateServiceActionInput,
    output: UpdateServiceActionOutput,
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
      payload: UpdateTagOptionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateTagOptionInput,
    output: UpdateTagOptionOutput,
    errors: [
      serviceCatalogErrorDuplicateResourceException,
      serviceCatalogErrorInvalidParametersException,
      serviceCatalogErrorResourceNotFoundException,
      serviceCatalogErrorTagOptionNotMigratedException,
    ],
  }) as const;

/** Accepts an offer to share the specified portfolio. Success means AWS accepted the request. */
export const makeAcceptPortfolioShare = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(acceptPortfolioShareOperation()),
  );

/** Associates the specified budget with the specified resource. Success means AWS accepted the request. */
export const makeAssociateBudgetWithResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      associateBudgetWithResourceOperation(),
    ),
  );

/** Associates the specified principal ARN with the specified portfolio. Success means AWS accepted the request. */
export const makeAssociatePrincipalWithPortfolio = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      associatePrincipalWithPortfolioOperation(),
    ),
  );

/** Associates the specified product with the specified portfolio. Success means AWS accepted the request. */
export const makeAssociateProductWithPortfolio = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      associateProductWithPortfolioOperation(),
    ),
  );

/** Associates a self-service action with a provisioning artifact. Success means AWS accepted the request. */
export const makeAssociateServiceActionWithProvisioningArtifact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      associateServiceActionWithProvisioningArtifactOperation(),
    ),
  );

/** Associate the specified TagOption with the specified portfolio or product. Success means AWS accepted the request. */
export const makeAssociateTagOptionWithResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      associateTagOptionWithResourceOperation(),
    ),
  );

/** Associates multiple self-service actions with provisioning artifacts. */
export const makeBatchAssociateServiceActionWithProvisioningArtifact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      batchAssociateServiceActionWithProvisioningArtifactOperation(),
    ),
  );

/** Disassociates a batch of self-service actions from the specified provisioning artifact. */
export const makeBatchDisassociateServiceActionFromProvisioningArtifact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      batchDisassociateServiceActionFromProvisioningArtifactOperation(),
    ),
  );

/** Copies the specified source product to the specified target product or a new product. */
export const makeCopyProduct = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(copyProductOperation()),
  );

/** Creates a constraint. */
export const makeCreateConstraint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(createConstraintOperation()),
  );

/** Creates a portfolio. */
export const makeCreatePortfolio = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(createPortfolioOperation()),
  );

/** Shares the specified portfolio with the specified account or organization node. Shares to an organization node can only be created by the management account of an organization or by a delegated administrator. You can share portfolios to an organization, an organizational unit, or a specific account. */
export const makeCreatePortfolioShare = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(createPortfolioShareOperation()),
  );

/** Creates a product. */
export const makeCreateProduct = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(createProductOperation()),
  );

/** Creates a plan. */
export const makeCreateProvisionedProductPlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      createProvisionedProductPlanOperation(),
    ),
  );

/** Creates a provisioning artifact (also known as a version) for the specified product. */
export const makeCreateProvisioningArtifact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      createProvisioningArtifactOperation(),
    ),
  );

/** Creates a self-service action. */
export const makeCreateServiceAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(createServiceActionOperation()),
  );

/** Creates a TagOption. */
export const makeCreateTagOption = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(createTagOptionOperation()),
  );

/** Deletes the specified constraint. Success means AWS accepted the request. */
export const makeDeleteConstraint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(deleteConstraintOperation()),
  );

/** Deletes the specified portfolio. Success means AWS accepted the request. */
export const makeDeletePortfolio = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(deletePortfolioOperation()),
  );

/** Stops sharing the specified portfolio with the specified account or organization node. Shares to an organization node can only be deleted by the management account of an organization or by a delegated administrator. */
export const makeDeletePortfolioShare = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(deletePortfolioShareOperation()),
  );

/** Deletes the specified product. Success means AWS accepted the request. */
export const makeDeleteProduct = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(deleteProductOperation()),
  );

/** Deletes the specified plan. Success means AWS accepted the request. */
export const makeDeleteProvisionedProductPlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      deleteProvisionedProductPlanOperation(),
    ),
  );

/** Deletes the specified provisioning artifact (also known as a version) for the specified product. Success means AWS accepted the request. */
export const makeDeleteProvisioningArtifact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      deleteProvisioningArtifactOperation(),
    ),
  );

/** Deletes a self-service action. Success means AWS accepted the request. */
export const makeDeleteServiceAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(deleteServiceActionOperation()),
  );

/** Deletes the specified TagOption. Success means AWS accepted the request. */
export const makeDeleteTagOption = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(deleteTagOptionOperation()),
  );

/** Gets information about the specified constraint. */
export const makeDescribeConstraint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(describeConstraintOperation()),
  );

/** Gets the status of the specified copy product operation. */
export const makeDescribeCopyProductStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      describeCopyProductStatusOperation(),
    ),
  );

/** Gets information about the specified portfolio. */
export const makeDescribePortfolio = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(describePortfolioOperation()),
  );

/** Gets the status of the specified portfolio share operation. This API can only be called by the management account in the organization or by a delegated admin. */
export const makeDescribePortfolioShareStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      describePortfolioShareStatusOperation(),
    ),
  );

/** Returns a summary of each of the portfolio shares that were created for the specified portfolio. This call returns one page. Use describePortfolioSharesPages to read subsequent pages. */
export const makeDescribePortfolioShares = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      describePortfolioSharesOperation(),
    ),
  );

/** Gets information about the specified product. */
export const makeDescribeProduct = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(describeProductOperation()),
  );

/** Gets information about the specified product. This operation is run with administrator access. */
export const makeDescribeProductAsAdmin = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(describeProductAsAdminOperation()),
  );

/** Gets information about the specified product. */
export const makeDescribeProductView = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(describeProductViewOperation()),
  );

/** Gets information about the specified provisioned product. */
export const makeDescribeProvisionedProduct = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      describeProvisionedProductOperation(),
    ),
  );

/** Gets information about the resource changes for the specified plan. */
export const makeDescribeProvisionedProductPlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      describeProvisionedProductPlanOperation(),
    ),
  );

/** Gets information about the specified provisioning artifact (also known as a version) for the specified product. */
export const makeDescribeProvisioningArtifact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      describeProvisioningArtifactOperation(),
    ),
  );

/** Gets information about the configuration required to provision the specified product using the specified provisioning artifact. */
export const makeDescribeProvisioningParameters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      describeProvisioningParametersOperation(),
    ),
  );

/** Gets information about the specified request operation. */
export const makeDescribeRecord = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(describeRecordOperation()),
  );

/** Describes a self-service action. */
export const makeDescribeServiceAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(describeServiceActionOperation()),
  );

/** Finds the default parameters for a specific self-service action on a specific provisioned product and returns a map of the results to the user. */
export const makeDescribeServiceActionExecutionParameters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      describeServiceActionExecutionParametersOperation(),
    ),
  );

/** Gets information about the specified TagOption. */
export const makeDescribeTagOption = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(describeTagOptionOperation()),
  );

/** Disable portfolio sharing through the Organizations service. This command will not delete your current shares, but prevents you from creating new shares throughout your organization. Current shares are not kept in sync with your organization structure if the structure changes after calling this API. Only the management account in the organization can call this API. Success means AWS accepted the request. */
export const makeDisableAWSOrganizationsAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      disableAWSOrganizationsAccessOperation(),
    ),
  );

/** Disassociates the specified budget from the specified resource. Success means AWS accepted the request. */
export const makeDisassociateBudgetFromResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      disassociateBudgetFromResourceOperation(),
    ),
  );

/** Disassociates a previously associated principal ARN from a specified portfolio. Success means AWS accepted the request. */
export const makeDisassociatePrincipalFromPortfolio = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      disassociatePrincipalFromPortfolioOperation(),
    ),
  );

/** Disassociates the specified product from the specified portfolio. Success means AWS accepted the request. */
export const makeDisassociateProductFromPortfolio = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      disassociateProductFromPortfolioOperation(),
    ),
  );

/** Disassociates the specified self-service action association from the specified provisioning artifact. Success means AWS accepted the request. */
export const makeDisassociateServiceActionFromProvisioningArtifact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      disassociateServiceActionFromProvisioningArtifactOperation(),
    ),
  );

/** Disassociates the specified TagOption from the specified resource. Success means AWS accepted the request. */
export const makeDisassociateTagOptionFromResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      disassociateTagOptionFromResourceOperation(),
    ),
  );

/** Enable portfolio sharing feature through Organizations. This API will allow Service Catalog to receive updates on your organization in order to sync your shares with the current structure. This API can only be called by the management account in the organization. Success means AWS accepted the request. */
export const makeEnableAWSOrganizationsAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      enableAWSOrganizationsAccessOperation(),
    ),
  );

/** Provisions or modifies a product based on the resource changes for the specified plan. */
export const makeExecuteProvisionedProductPlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      executeProvisionedProductPlanOperation(),
    ),
  );

/** Executes a self-service action against a provisioned product. */
export const makeExecuteProvisionedProductServiceAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      executeProvisionedProductServiceActionOperation(),
    ),
  );

/** Get the Access Status for Organizations portfolio share feature. This API can only be called by the management account in the organization or by a delegated admin. */
export const makeGetAWSOrganizationsAccessStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      getAWSOrganizationsAccessStatusOperation(),
    ),
  );

/** This API takes either a ProvisonedProductId or a ProvisionedProductName, along with a list of one or more output keys, and responds with the key/value pairs of those outputs. This call returns one page. Use getProvisionedProductOutputsPages to read subsequent pages. */
export const makeGetProvisionedProductOutputs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      getProvisionedProductOutputsOperation(),
    ),
  );

/** Requests the import of a resource as an Service Catalog provisioned product that is associated to an Service Catalog product and provisioning artifact. Once imported, all supported governance actions are supported on the provisioned product. */
export const makeImportAsProvisionedProduct = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      importAsProvisionedProductOperation(),
    ),
  );

/** Lists all imported portfolios for which account-to-account shares were accepted by this account. By specifying the PortfolioShareType, you can list portfolios for which organizational shares were accepted by this account. This call returns one page. Use listAcceptedPortfolioSharesPages to read subsequent pages. */
export const makeListAcceptedPortfolioShares = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      listAcceptedPortfolioSharesOperation(),
    ),
  );

/** Lists all the budgets associated to the specified resource. This call returns one page. Use listBudgetsForResourcePages to read subsequent pages. */
export const makeListBudgetsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(listBudgetsForResourceOperation()),
  );

/** Lists the constraints for the specified portfolio and product. This call returns one page. Use listConstraintsForPortfolioPages to read subsequent pages. */
export const makeListConstraintsForPortfolio = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      listConstraintsForPortfolioOperation(),
    ),
  );

/** Lists the paths to the specified product. A path describes how the user gets access to a specified product and is necessary when provisioning a product. A path also determines the constraints that are put on a product. A path is dependent on a specific product, porfolio, and principal. This call returns one page. Use listLaunchPathsPages to read subsequent pages. */
export const makeListLaunchPaths = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(listLaunchPathsOperation()),
  );

/** Lists the organization nodes that have access to the specified portfolio. This API can only be called by the management account in the organization or by a delegated admin. This call returns one page. Use listOrganizationPortfolioAccessPages to read subsequent pages. */
export const makeListOrganizationPortfolioAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      listOrganizationPortfolioAccessOperation(),
    ),
  );

/** Lists the account IDs that have access to the specified portfolio. This call returns one page. Use listPortfolioAccessPages to read subsequent pages. */
export const makeListPortfolioAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(listPortfolioAccessOperation()),
  );

/** Lists all portfolios in the catalog. This call returns one page. Use listPortfoliosPages to read subsequent pages. */
export const makeListPortfolios = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(listPortfoliosOperation()),
  );

/** Lists all portfolios that the specified product is associated with. This call returns one page. Use listPortfoliosForProductPages to read subsequent pages. */
export const makeListPortfoliosForProduct = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      listPortfoliosForProductOperation(),
    ),
  );

/** Lists all PrincipalARNs and corresponding PrincipalTypes associated with the specified portfolio. This call returns one page. Use listPrincipalsForPortfolioPages to read subsequent pages. */
export const makeListPrincipalsForPortfolio = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      listPrincipalsForPortfolioOperation(),
    ),
  );

/** Lists the plans for the specified provisioned product or all plans to which the user has access. This call returns one page. Use listProvisionedProductPlansPages to read subsequent pages. */
export const makeListProvisionedProductPlans = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      listProvisionedProductPlansOperation(),
    ),
  );

/** Lists all provisioning artifacts (also known as versions) for the specified product. */
export const makeListProvisioningArtifacts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      listProvisioningArtifactsOperation(),
    ),
  );

/** Lists all provisioning artifacts (also known as versions) for the specified self-service action. This call returns one page. Use listProvisioningArtifactsForServiceActionPages to read subsequent pages. */
export const makeListProvisioningArtifactsForServiceAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      listProvisioningArtifactsForServiceActionOperation(),
    ),
  );

/** Lists the specified requests or all performed requests. This call returns one page. Use listRecordHistoryPages to read subsequent pages. */
export const makeListRecordHistory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(listRecordHistoryOperation()),
  );

/** Lists the resources associated with the specified TagOption. This call returns one page. Use listResourcesForTagOptionPages to read subsequent pages. */
export const makeListResourcesForTagOption = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      listResourcesForTagOptionOperation(),
    ),
  );

/** Lists all self-service actions. This call returns one page. Use listServiceActionsPages to read subsequent pages. */
export const makeListServiceActions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(listServiceActionsOperation()),
  );

/** Returns a paginated list of self-service actions associated with the specified Product ID and Provisioning Artifact ID. This call returns one page. Use listServiceActionsForProvisioningArtifactPages to read subsequent pages. */
export const makeListServiceActionsForProvisioningArtifact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      listServiceActionsForProvisioningArtifactOperation(),
    ),
  );

/** Returns summary information about stack instances that are associated with the specified CFN_STACKSET type provisioned product. You can filter for stack instances that are associated with a specific Amazon Web Services account name or Region. This call returns one page. Use listStackInstancesForProvisionedProductPages to read subsequent pages. */
export const makeListStackInstancesForProvisionedProduct = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      listStackInstancesForProvisionedProductOperation(),
    ),
  );

/** Lists the specified TagOptions or all TagOptions. This call returns one page. Use listTagOptionsPages to read subsequent pages. */
export const makeListTagOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(listTagOptionsOperation()),
  );

/** Notifies the result of the provisioning engine execution. Success means AWS accepted the request. */
export const makeNotifyProvisionProductEngineWorkflowResult = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      notifyProvisionProductEngineWorkflowResultOperation(),
    ),
  );

/** Notifies the result of the terminate engine execution. Success means AWS accepted the request. */
export const makeNotifyTerminateProvisionedProductEngineWorkflowResult = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      notifyTerminateProvisionedProductEngineWorkflowResultOperation(),
    ),
  );

/** Notifies the result of the update engine execution. Success means AWS accepted the request. */
export const makeNotifyUpdateProvisionedProductEngineWorkflowResult = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      notifyUpdateProvisionedProductEngineWorkflowResultOperation(),
    ),
  );

/** Provisions the specified product. */
export const makeProvisionProduct = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(provisionProductOperation()),
  );

/** Rejects an offer to share the specified portfolio. Success means AWS accepted the request. */
export const makeRejectPortfolioShare = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(rejectPortfolioShareOperation()),
  );

/** Lists the provisioned products that are available (not terminated). This call returns one page. Use scanProvisionedProductsPages to read subsequent pages. */
export const makeScanProvisionedProducts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      scanProvisionedProductsOperation(),
    ),
  );

/** Gets information about the products to which the caller has access. This call returns one page. Use searchProductsPages to read subsequent pages. */
export const makeSearchProducts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(searchProductsOperation()),
  );

/** Gets information about the products for the specified portfolio or all products. This call returns one page. Use searchProductsAsAdminPages to read subsequent pages. */
export const makeSearchProductsAsAdmin = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(searchProductsAsAdminOperation()),
  );

/** Gets information about the provisioned products that meet the specified criteria. This call returns one page. Use searchProvisionedProductsPages to read subsequent pages. */
export const makeSearchProvisionedProducts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      searchProvisionedProductsOperation(),
    ),
  );

/** Terminates the specified provisioned product. */
export const makeTerminateProvisionedProduct = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      terminateProvisionedProductOperation(),
    ),
  );

/** Updates the specified constraint. */
export const makeUpdateConstraint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(updateConstraintOperation()),
  );

/** Updates the specified portfolio. */
export const makeUpdatePortfolio = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(updatePortfolioOperation()),
  );

/** Updates the specified portfolio share. You can use this API to enable or disable TagOptions sharing or Principal sharing for an existing portfolio share. */
export const makeUpdatePortfolioShare = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(updatePortfolioShareOperation()),
  );

/** Updates the specified product. */
export const makeUpdateProduct = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(updateProductOperation()),
  );

/** Requests updates to the configuration of the specified provisioned product. */
export const makeUpdateProvisionedProduct = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      updateProvisionedProductOperation(),
    ),
  );

/** Requests updates to the properties of the specified provisioned product. */
export const makeUpdateProvisionedProductProperties = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      updateProvisionedProductPropertiesOperation(),
    ),
  );

/** Updates the specified provisioning artifact (also known as a version) for the specified product. */
export const makeUpdateProvisioningArtifact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(
      updateProvisioningArtifactOperation(),
    ),
  );

/** Updates a self-service action. */
export const makeUpdateServiceAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(updateServiceActionOperation()),
  );

/** Updates the specified TagOption. */
export const makeUpdateTagOption = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogService)(updateTagOptionOperation()),
  );

/** The makeServiceCatalogClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeServiceCatalogClient = /* @__PURE__ */ map(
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
    const listProvisionedProductPlansOperationDefinition =
      listProvisionedProductPlansOperation();
    const listProvisioningArtifactsForServiceActionOperationDefinition =
      listProvisioningArtifactsForServiceActionOperation();
    const listRecordHistoryOperationDefinition = listRecordHistoryOperation();
    const listResourcesForTagOptionOperationDefinition =
      listResourcesForTagOptionOperation();
    const listServiceActionsOperationDefinition = listServiceActionsOperation();
    const listServiceActionsForProvisioningArtifactOperationDefinition =
      listServiceActionsForProvisioningArtifactOperation();
    const listStackInstancesForProvisionedProductOperationDefinition =
      listStackInstancesForProvisionedProductOperation();
    const listTagOptionsOperationDefinition = listTagOptionsOperation();
    const scanProvisionedProductsOperationDefinition =
      scanProvisionedProductsOperation();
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
      /** Lists the plans for the specified provisioned product or all plans to which the user has access. This call returns one page. Use listProvisionedProductPlansPages to read subsequent pages. */
      listProvisionedProductPlans: bindOperation(
        listProvisionedProductPlansOperationDefinition,
      ),
      /** Lists all provisioning artifacts (also known as versions) for the specified product. */
      listProvisioningArtifacts: bindOperation(
        listProvisioningArtifactsOperation(),
      ),
      /** Lists all provisioning artifacts (also known as versions) for the specified self-service action. This call returns one page. Use listProvisioningArtifactsForServiceActionPages to read subsequent pages. */
      listProvisioningArtifactsForServiceAction: bindOperation(
        listProvisioningArtifactsForServiceActionOperationDefinition,
      ),
      /** Lists the specified requests or all performed requests. This call returns one page. Use listRecordHistoryPages to read subsequent pages. */
      listRecordHistory: bindOperation(listRecordHistoryOperationDefinition),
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
      /** Returns summary information about stack instances that are associated with the specified CFN_STACKSET type provisioned product. You can filter for stack instances that are associated with a specific Amazon Web Services account name or Region. This call returns one page. Use listStackInstancesForProvisionedProductPages to read subsequent pages. */
      listStackInstancesForProvisionedProduct: bindOperation(
        listStackInstancesForProvisionedProductOperationDefinition,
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
      /** Lists the provisioned products that are available (not terminated). This call returns one page. Use scanProvisionedProductsPages to read subsequent pages. */
      scanProvisionedProducts: bindOperation(
        scanProvisionedProductsOperationDefinition,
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
      listProvisionedProductPlansPages: bindOperationPages(
        listProvisionedProductPlansOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProvisioningArtifactsForServiceActionPages: bindOperationPages(
        listProvisioningArtifactsForServiceActionOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRecordHistoryPages: bindOperationPages(
        listRecordHistoryOperationDefinition,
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
      listStackInstancesForProvisionedProductPages: bindOperationPages(
        listStackInstancesForProvisionedProductOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTagOptionsPages: bindOperationPages(
        listTagOptionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      scanProvisionedProductsPages: bindOperationPages(
        scanProvisionedProductsOperationDefinition,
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
