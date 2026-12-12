import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AssociateAccountsInput as Schemas_AssociateAccountsInput,
  AssociateAccountsResponseContent as Schemas_AssociateAccountsResponseContent,
  AssociatePricingRulesInput as Schemas_AssociatePricingRulesInput,
  AssociatePricingRulesResponseContent as Schemas_AssociatePricingRulesResponseContent,
  BatchAssociateResourcesToCustomLineItemInput as Schemas_BatchAssociateResourcesToCustomLineItemInput,
  BatchAssociateResourcesToCustomLineItemResponseContent as Schemas_BatchAssociateResourcesToCustomLineItemResponseContent,
  BatchDisassociateResourcesFromCustomLineItemInput as Schemas_BatchDisassociateResourcesFromCustomLineItemInput,
  BatchDisassociateResourcesFromCustomLineItemResponseContent as Schemas_BatchDisassociateResourcesFromCustomLineItemResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateBillingGroupInput as Schemas_CreateBillingGroupInput,
  CreateBillingGroupResponseContent as Schemas_CreateBillingGroupResponseContent,
  CreateCustomLineItemInput as Schemas_CreateCustomLineItemInput,
  CreateCustomLineItemResponseContent as Schemas_CreateCustomLineItemResponseContent,
  CreatePricingPlanInput as Schemas_CreatePricingPlanInput,
  CreatePricingPlanResponseContent as Schemas_CreatePricingPlanResponseContent,
  CreatePricingRuleInput as Schemas_CreatePricingRuleInput,
  CreatePricingRuleResponseContent as Schemas_CreatePricingRuleResponseContent,
  DeleteBillingGroupInput as Schemas_DeleteBillingGroupInput,
  DeleteBillingGroupResponseContent as Schemas_DeleteBillingGroupResponseContent,
  DeleteCustomLineItemInput as Schemas_DeleteCustomLineItemInput,
  DeleteCustomLineItemResponseContent as Schemas_DeleteCustomLineItemResponseContent,
  DeletePricingPlanInput as Schemas_DeletePricingPlanInput,
  DeletePricingPlanResponseContent as Schemas_DeletePricingPlanResponseContent,
  DeletePricingRuleInput as Schemas_DeletePricingRuleInput,
  DeletePricingRuleResponseContent as Schemas_DeletePricingRuleResponseContent,
  DisassociateAccountsInput as Schemas_DisassociateAccountsInput,
  DisassociateAccountsResponseContent as Schemas_DisassociateAccountsResponseContent,
  DisassociatePricingRulesInput as Schemas_DisassociatePricingRulesInput,
  DisassociatePricingRulesResponseContent as Schemas_DisassociatePricingRulesResponseContent,
  GetBillingGroupCostReportInput as Schemas_GetBillingGroupCostReportInput,
  GetBillingGroupCostReportResponseContent as Schemas_GetBillingGroupCostReportResponseContent,
  GetBillingTransferPreferenceInput as Schemas_GetBillingTransferPreferenceInput,
  GetBillingTransferPreferenceResponseContent as Schemas_GetBillingTransferPreferenceResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListAccountAssociationsInput as Schemas_ListAccountAssociationsInput,
  ListAccountAssociationsResponseContent as Schemas_ListAccountAssociationsResponseContent,
  ListBillingGroupCostReportsInput as Schemas_ListBillingGroupCostReportsInput,
  ListBillingGroupCostReportsResponseContent as Schemas_ListBillingGroupCostReportsResponseContent,
  ListBillingGroupsInput as Schemas_ListBillingGroupsInput,
  ListBillingGroupsResponseContent as Schemas_ListBillingGroupsResponseContent,
  ListCustomLineItemsInput as Schemas_ListCustomLineItemsInput,
  ListCustomLineItemsResponseContent as Schemas_ListCustomLineItemsResponseContent,
  ListCustomLineItemVersionsInput as Schemas_ListCustomLineItemVersionsInput,
  ListCustomLineItemVersionsResponseContent as Schemas_ListCustomLineItemVersionsResponseContent,
  ListPricingPlansAssociatedWithPricingRuleInput as Schemas_ListPricingPlansAssociatedWithPricingRuleInput,
  ListPricingPlansAssociatedWithPricingRuleResponseContent as Schemas_ListPricingPlansAssociatedWithPricingRuleResponseContent,
  ListPricingPlansInput as Schemas_ListPricingPlansInput,
  ListPricingPlansResponseContent as Schemas_ListPricingPlansResponseContent,
  ListPricingRulesAssociatedToPricingPlanInput as Schemas_ListPricingRulesAssociatedToPricingPlanInput,
  ListPricingRulesAssociatedToPricingPlanResponseContent as Schemas_ListPricingRulesAssociatedToPricingPlanResponseContent,
  ListPricingRulesInput as Schemas_ListPricingRulesInput,
  ListPricingRulesResponseContent as Schemas_ListPricingRulesResponseContent,
  ListResourcesAssociatedToCustomLineItemInput as Schemas_ListResourcesAssociatedToCustomLineItemInput,
  ListResourcesAssociatedToCustomLineItemResponseContent as Schemas_ListResourcesAssociatedToCustomLineItemResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceLimitExceededException as Schemas_ServiceLimitExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateBillingGroupInput as Schemas_UpdateBillingGroupInput,
  UpdateBillingGroupResponseContent as Schemas_UpdateBillingGroupResponseContent,
  UpdateBillingTransferPreferenceInput as Schemas_UpdateBillingTransferPreferenceInput,
  UpdateBillingTransferPreferenceResponseContent as Schemas_UpdateBillingTransferPreferenceResponseContent,
  UpdateCustomLineItemInput as Schemas_UpdateCustomLineItemInput,
  UpdateCustomLineItemResponseContent as Schemas_UpdateCustomLineItemResponseContent,
  UpdatePricingPlanInput as Schemas_UpdatePricingPlanInput,
  UpdatePricingPlanResponseContent as Schemas_UpdatePricingPlanResponseContent,
  UpdatePricingRuleInput as Schemas_UpdatePricingRuleInput,
  UpdatePricingRuleResponseContent as Schemas_UpdatePricingRuleResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const billingconductorService: AwsServiceDefinition = {
  service: "com.amazonaws.billingconductor#AWSBillingConductor",
  version: "2021-07-30",
  protocol: "restJson1",
  signingName: "billingconductor",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://billingconductor.us-east-1.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "aws-us-gov"],
        url: "https://billingconductor.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://billingconductor.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://billingconductor.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://billingconductor.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://billingconductor.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://billingconductor.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://billingconductor-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://billingconductor-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://billingconductor-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://billingconductor-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://billingconductor-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://billingconductor-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://billingconductor.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://billingconductor.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://billingconductor.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://billingconductor.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://billingconductor.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://billingconductor.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://billingconductor-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://billingconductor-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://billingconductor-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://billingconductor-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://billingconductor-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://billingconductor-fips.{region}.api.amazonwebservices.eu",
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

const billingconductorErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const billingconductorErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const billingconductorErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const billingconductorErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const billingconductorErrorServiceLimitExceededException = {
  name: "ServiceLimitExceededException",
  retryable: null,
  schema: Schemas_ServiceLimitExceededException,
};

const billingconductorErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const billingconductorErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const associateAccountsOperation = () =>
  ({
    name: "AssociateAccounts",
    method: "POST",
    path: "/associate-accounts",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_AssociateAccountsInput.mapFields(
        FxStruct_pick(["AccountIds", "Arn"]),
      ),
    },
    input: Schemas_AssociateAccountsInput,
    output: Schemas_AssociateAccountsResponseContent,
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorConflictException,
      billingconductorErrorInternalServerException,
      billingconductorErrorResourceNotFoundException,
      billingconductorErrorServiceLimitExceededException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const associatePricingRulesOperation = () =>
  ({
    name: "AssociatePricingRules",
    method: "PUT",
    path: "/associate-pricing-rules",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_AssociatePricingRulesInput.mapFields(
        FxStruct_pick(["PricingRuleArns", "Arn"]),
      ),
    },
    input: Schemas_AssociatePricingRulesInput,
    output: Schemas_AssociatePricingRulesResponseContent,
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorConflictException,
      billingconductorErrorInternalServerException,
      billingconductorErrorResourceNotFoundException,
      billingconductorErrorServiceLimitExceededException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const batchAssociateResourcesToCustomLineItemOperation = () =>
  ({
    name: "BatchAssociateResourcesToCustomLineItem",
    method: "PUT",
    path: "/batch-associate-resources-to-custom-line-item",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchAssociateResourcesToCustomLineItemInput.mapFields(
        FxStruct_pick(["BillingPeriodRange", "TargetArn", "ResourceArns"]),
      ),
    },
    input: Schemas_BatchAssociateResourcesToCustomLineItemInput,
    output: Schemas_BatchAssociateResourcesToCustomLineItemResponseContent,
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorConflictException,
      billingconductorErrorInternalServerException,
      billingconductorErrorResourceNotFoundException,
      billingconductorErrorServiceLimitExceededException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const batchDisassociateResourcesFromCustomLineItemOperation = () =>
  ({
    name: "BatchDisassociateResourcesFromCustomLineItem",
    method: "PUT",
    path: "/batch-disassociate-resources-from-custom-line-item",
    rest: {
      status: 200,
    },
    requestFields: {
      payload:
        Schemas_BatchDisassociateResourcesFromCustomLineItemInput.mapFields(
          FxStruct_pick(["BillingPeriodRange", "TargetArn", "ResourceArns"]),
        ),
    },
    input: Schemas_BatchDisassociateResourcesFromCustomLineItemInput,
    output: Schemas_BatchDisassociateResourcesFromCustomLineItemResponseContent,
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorConflictException,
      billingconductorErrorInternalServerException,
      billingconductorErrorResourceNotFoundException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const createBillingGroupOperation = () =>
  ({
    name: "CreateBillingGroup",
    method: "POST",
    path: "/create-billing-group",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_CreateBillingGroupInput.mapFields(
        FxStruct_pick(["ClientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          ClientToken: "X-Amzn-Client-Token",
        }),
      ),
      payload: Schemas_CreateBillingGroupInput.mapFields(
        FxStruct_pick([
          "PrimaryAccountId",
          "Description",
          "ComputationPreference",
          "AccountGrouping",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateBillingGroupInput,
    output: Schemas_CreateBillingGroupResponseContent,
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorConflictException,
      billingconductorErrorInternalServerException,
      billingconductorErrorServiceLimitExceededException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const createCustomLineItemOperation = () =>
  ({
    name: "CreateCustomLineItem",
    method: "POST",
    path: "/create-custom-line-item",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_CreateCustomLineItemInput.mapFields(
        FxStruct_pick(["ClientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          ClientToken: "X-Amzn-Client-Token",
        }),
      ),
      payload: Schemas_CreateCustomLineItemInput.mapFields(
        FxStruct_pick([
          "BillingPeriodRange",
          "Description",
          "AccountId",
          "PresentationDetails",
          "BillingGroupArn",
          "ComputationRule",
          "ChargeDetails",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateCustomLineItemInput,
    output: Schemas_CreateCustomLineItemResponseContent,
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorConflictException,
      billingconductorErrorInternalServerException,
      billingconductorErrorServiceLimitExceededException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const createPricingPlanOperation = () =>
  ({
    name: "CreatePricingPlan",
    method: "POST",
    path: "/create-pricing-plan",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_CreatePricingPlanInput.mapFields(
        FxStruct_pick(["ClientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          ClientToken: "X-Amzn-Client-Token",
        }),
      ),
      payload: Schemas_CreatePricingPlanInput.mapFields(
        FxStruct_pick(["Description", "PricingRuleArns", "Tags", "Name"]),
      ),
    },
    input: Schemas_CreatePricingPlanInput,
    output: Schemas_CreatePricingPlanResponseContent,
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorConflictException,
      billingconductorErrorInternalServerException,
      billingconductorErrorResourceNotFoundException,
      billingconductorErrorServiceLimitExceededException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const createPricingRuleOperation = () =>
  ({
    name: "CreatePricingRule",
    method: "POST",
    path: "/create-pricing-rule",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_CreatePricingRuleInput.mapFields(
        FxStruct_pick(["ClientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          ClientToken: "X-Amzn-Client-Token",
        }),
      ),
      payload: Schemas_CreatePricingRuleInput.mapFields(
        FxStruct_pick([
          "Type",
          "Description",
          "Scope",
          "Service",
          "ModifierPercentage",
          "Operation",
          "Tiering",
          "BillingEntity",
          "UsageType",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreatePricingRuleInput,
    output: Schemas_CreatePricingRuleResponseContent,
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorConflictException,
      billingconductorErrorInternalServerException,
      billingconductorErrorServiceLimitExceededException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const deleteBillingGroupOperation = () =>
  ({
    name: "DeleteBillingGroup",
    method: "POST",
    path: "/delete-billing-group",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteBillingGroupInput.mapFields(
        FxStruct_pick(["Arn"]),
      ),
    },
    input: Schemas_DeleteBillingGroupInput,
    output: Schemas_DeleteBillingGroupResponseContent,
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorInternalServerException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const deleteCustomLineItemOperation = () =>
  ({
    name: "DeleteCustomLineItem",
    method: "POST",
    path: "/delete-custom-line-item",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteCustomLineItemInput.mapFields(
        FxStruct_pick(["BillingPeriodRange", "Arn"]),
      ),
    },
    input: Schemas_DeleteCustomLineItemInput,
    output: Schemas_DeleteCustomLineItemResponseContent,
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorConflictException,
      billingconductorErrorInternalServerException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const deletePricingPlanOperation = () =>
  ({
    name: "DeletePricingPlan",
    method: "POST",
    path: "/delete-pricing-plan",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeletePricingPlanInput.mapFields(FxStruct_pick(["Arn"])),
    },
    input: Schemas_DeletePricingPlanInput,
    output: Schemas_DeletePricingPlanResponseContent,
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorConflictException,
      billingconductorErrorInternalServerException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const deletePricingRuleOperation = () =>
  ({
    name: "DeletePricingRule",
    method: "POST",
    path: "/delete-pricing-rule",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeletePricingRuleInput.mapFields(FxStruct_pick(["Arn"])),
    },
    input: Schemas_DeletePricingRuleInput,
    output: Schemas_DeletePricingRuleResponseContent,
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorConflictException,
      billingconductorErrorInternalServerException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const disassociateAccountsOperation = () =>
  ({
    name: "DisassociateAccounts",
    method: "POST",
    path: "/disassociate-accounts",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DisassociateAccountsInput.mapFields(
        FxStruct_pick(["AccountIds", "Arn"]),
      ),
    },
    input: Schemas_DisassociateAccountsInput,
    output: Schemas_DisassociateAccountsResponseContent,
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorConflictException,
      billingconductorErrorInternalServerException,
      billingconductorErrorResourceNotFoundException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const disassociatePricingRulesOperation = () =>
  ({
    name: "DisassociatePricingRules",
    method: "PUT",
    path: "/disassociate-pricing-rules",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DisassociatePricingRulesInput.mapFields(
        FxStruct_pick(["PricingRuleArns", "Arn"]),
      ),
    },
    input: Schemas_DisassociatePricingRulesInput,
    output: Schemas_DisassociatePricingRulesResponseContent,
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorConflictException,
      billingconductorErrorInternalServerException,
      billingconductorErrorResourceNotFoundException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const getBillingGroupCostReportOperation = () =>
  ({
    name: "GetBillingGroupCostReport",
    method: "POST",
    path: "/get-billing-group-cost-report",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetBillingGroupCostReportInput.mapFields(
        FxStruct_pick([
          "BillingPeriodRange",
          "GroupBy",
          "NextToken",
          "MaxResults",
          "Arn",
        ]),
      ),
    },
    input: Schemas_GetBillingGroupCostReportInput,
    output: Schemas_GetBillingGroupCostReportResponseContent,
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorInternalServerException,
      billingconductorErrorResourceNotFoundException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const getBillingTransferPreferenceOperation = () =>
  ({
    name: "GetBillingTransferPreference",
    method: "POST",
    path: "/get-billing-transfer-preference",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetBillingTransferPreferenceInput.mapFields(
        FxStruct_pick(["ResponsibilityTransferArn"]),
      ),
    },
    input: Schemas_GetBillingTransferPreferenceInput,
    output: Schemas_GetBillingTransferPreferenceResponseContent,
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorInternalServerException,
      billingconductorErrorResourceNotFoundException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const listAccountAssociationsOperation = () =>
  ({
    name: "ListAccountAssociations",
    method: "POST",
    path: "/list-account-associations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListAccountAssociationsInput.mapFields(
        FxStruct_pick(["Filters", "BillingPeriod", "NextToken"]),
      ),
    },
    input: Schemas_ListAccountAssociationsInput,
    output: Schemas_ListAccountAssociationsResponseContent,
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorInternalServerException,
      billingconductorErrorResourceNotFoundException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const listBillingGroupCostReportsOperation = () =>
  ({
    name: "ListBillingGroupCostReports",
    method: "POST",
    path: "/list-billing-group-cost-reports",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListBillingGroupCostReportsInput.mapFields(
        FxStruct_pick(["Filters", "BillingPeriod", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListBillingGroupCostReportsInput,
    output: Schemas_ListBillingGroupCostReportsResponseContent,
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorInternalServerException,
      billingconductorErrorResourceNotFoundException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const listBillingGroupsOperation = () =>
  ({
    name: "ListBillingGroups",
    method: "POST",
    path: "/list-billing-groups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListBillingGroupsInput.mapFields(
        FxStruct_pick(["Filters", "BillingPeriod", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListBillingGroupsInput,
    output: Schemas_ListBillingGroupsResponseContent,
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorInternalServerException,
      billingconductorErrorResourceNotFoundException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const listCustomLineItemVersionsOperation = () =>
  ({
    name: "ListCustomLineItemVersions",
    method: "POST",
    path: "/list-custom-line-item-versions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListCustomLineItemVersionsInput.mapFields(
        FxStruct_pick(["Filters", "NextToken", "MaxResults", "Arn"]),
      ),
    },
    input: Schemas_ListCustomLineItemVersionsInput,
    output: Schemas_ListCustomLineItemVersionsResponseContent,
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorInternalServerException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const listCustomLineItemsOperation = () =>
  ({
    name: "ListCustomLineItems",
    method: "POST",
    path: "/list-custom-line-items",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListCustomLineItemsInput.mapFields(
        FxStruct_pick(["Filters", "BillingPeriod", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListCustomLineItemsInput,
    output: Schemas_ListCustomLineItemsResponseContent,
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorInternalServerException,
      billingconductorErrorResourceNotFoundException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const listPricingPlansOperation = () =>
  ({
    name: "ListPricingPlans",
    method: "POST",
    path: "/list-pricing-plans",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListPricingPlansInput.mapFields(
        FxStruct_pick(["Filters", "BillingPeriod", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListPricingPlansInput,
    output: Schemas_ListPricingPlansResponseContent,
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorInternalServerException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const listPricingPlansAssociatedWithPricingRuleOperation = () =>
  ({
    name: "ListPricingPlansAssociatedWithPricingRule",
    method: "POST",
    path: "/list-pricing-plans-associated-with-pricing-rule",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListPricingPlansAssociatedWithPricingRuleInput.mapFields(
        FxStruct_pick([
          "BillingPeriod",
          "NextToken",
          "PricingRuleArn",
          "MaxResults",
        ]),
      ),
    },
    input: Schemas_ListPricingPlansAssociatedWithPricingRuleInput,
    output: Schemas_ListPricingPlansAssociatedWithPricingRuleResponseContent,
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorInternalServerException,
      billingconductorErrorResourceNotFoundException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const listPricingRulesOperation = () =>
  ({
    name: "ListPricingRules",
    method: "POST",
    path: "/list-pricing-rules",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListPricingRulesInput.mapFields(
        FxStruct_pick(["Filters", "BillingPeriod", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListPricingRulesInput,
    output: Schemas_ListPricingRulesResponseContent,
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorInternalServerException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const listPricingRulesAssociatedToPricingPlanOperation = () =>
  ({
    name: "ListPricingRulesAssociatedToPricingPlan",
    method: "POST",
    path: "/list-pricing-rules-associated-to-pricing-plan",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListPricingRulesAssociatedToPricingPlanInput.mapFields(
        FxStruct_pick([
          "PricingPlanArn",
          "BillingPeriod",
          "NextToken",
          "MaxResults",
        ]),
      ),
    },
    input: Schemas_ListPricingRulesAssociatedToPricingPlanInput,
    output: Schemas_ListPricingRulesAssociatedToPricingPlanResponseContent,
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorInternalServerException,
      billingconductorErrorResourceNotFoundException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const listResourcesAssociatedToCustomLineItemOperation = () =>
  ({
    name: "ListResourcesAssociatedToCustomLineItem",
    method: "POST",
    path: "/list-resources-associated-to-custom-line-item",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListResourcesAssociatedToCustomLineItemInput.mapFields(
        FxStruct_pick([
          "Filters",
          "BillingPeriod",
          "NextToken",
          "MaxResults",
          "Arn",
        ]),
      ),
    },
    input: Schemas_ListResourcesAssociatedToCustomLineItemInput,
    output: Schemas_ListResourcesAssociatedToCustomLineItemResponseContent,
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorInternalServerException,
      billingconductorErrorResourceNotFoundException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorInternalServerException,
      billingconductorErrorResourceNotFoundException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["Tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorInternalServerException,
      billingconductorErrorResourceNotFoundException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["TagKeys"]),
      ).pipe(
        FxSchema_encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorInternalServerException,
      billingconductorErrorResourceNotFoundException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const updateBillingGroupOperation = () =>
  ({
    name: "UpdateBillingGroup",
    method: "POST",
    path: "/update-billing-group",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateBillingGroupInput.mapFields(
        FxStruct_pick([
          "Status",
          "Description",
          "ComputationPreference",
          "Arn",
          "AccountGrouping",
          "Name",
        ]),
      ),
    },
    input: Schemas_UpdateBillingGroupInput,
    output: Schemas_UpdateBillingGroupResponseContent,
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorConflictException,
      billingconductorErrorInternalServerException,
      billingconductorErrorResourceNotFoundException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const updateBillingTransferPreferenceOperation = () =>
  ({
    name: "UpdateBillingTransferPreference",
    method: "PUT",
    path: "/update-billing-transfer-preference",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_UpdateBillingTransferPreferenceInput.mapFields(
        FxStruct_pick(["ClientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          ClientToken: "X-Amzn-Client-Token",
        }),
      ),
      payload: Schemas_UpdateBillingTransferPreferenceInput.mapFields(
        FxStruct_pick([
          "AutoBillingTransferBillingGroupCreation",
          "ResponsibilityTransferArn",
        ]),
      ),
    },
    input: Schemas_UpdateBillingTransferPreferenceInput,
    output: Schemas_UpdateBillingTransferPreferenceResponseContent,
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorConflictException,
      billingconductorErrorInternalServerException,
      billingconductorErrorResourceNotFoundException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const updateCustomLineItemOperation = () =>
  ({
    name: "UpdateCustomLineItem",
    method: "POST",
    path: "/update-custom-line-item",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateCustomLineItemInput.mapFields(
        FxStruct_pick([
          "BillingPeriodRange",
          "Description",
          "Arn",
          "ChargeDetails",
          "Name",
        ]),
      ),
    },
    input: Schemas_UpdateCustomLineItemInput,
    output: Schemas_UpdateCustomLineItemResponseContent,
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorConflictException,
      billingconductorErrorInternalServerException,
      billingconductorErrorResourceNotFoundException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const updatePricingPlanOperation = () =>
  ({
    name: "UpdatePricingPlan",
    method: "PUT",
    path: "/update-pricing-plan",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdatePricingPlanInput.mapFields(
        FxStruct_pick(["Description", "Arn", "Name"]),
      ),
    },
    input: Schemas_UpdatePricingPlanInput,
    output: Schemas_UpdatePricingPlanResponseContent,
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorConflictException,
      billingconductorErrorInternalServerException,
      billingconductorErrorResourceNotFoundException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

const updatePricingRuleOperation = () =>
  ({
    name: "UpdatePricingRule",
    method: "PUT",
    path: "/update-pricing-rule",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdatePricingRuleInput.mapFields(
        FxStruct_pick([
          "Type",
          "Description",
          "ModifierPercentage",
          "Arn",
          "Tiering",
          "Name",
        ]),
      ),
    },
    input: Schemas_UpdatePricingRuleInput,
    output: Schemas_UpdatePricingRuleResponseContent,
    errors: [
      billingconductorErrorAccessDeniedException,
      billingconductorErrorConflictException,
      billingconductorErrorInternalServerException,
      billingconductorErrorResourceNotFoundException,
      billingconductorErrorThrottlingException,
      billingconductorErrorValidationException,
    ],
  }) as const;

/** Connects an array of account IDs in a consolidated billing family to a predefined billing group. The account IDs must be a part of the consolidated billing family during the current month, and not already associated with another billing group. The maximum number of accounts that can be associated in one call is 30. */
export const makeAssociateAccounts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(associateAccountsOperation()),
  );

/** Connects an array of PricingRuleArns to a defined PricingPlan. The maximum number PricingRuleArn that can be associated in one call is 30. */
export const makeAssociatePricingRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(
      associatePricingRulesOperation(),
    ),
  );

/** Associates a batch of resources to a percentage custom line item. */
export const makeBatchAssociateResourcesToCustomLineItem = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(
      batchAssociateResourcesToCustomLineItemOperation(),
    ),
  );

/** Disassociates a batch of resources from a percentage custom line item. */
export const makeBatchDisassociateResourcesFromCustomLineItem = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(
      batchDisassociateResourcesFromCustomLineItemOperation(),
    ),
  );

/** Creates a billing group that resembles a consolidated billing family that Amazon Web Services charges, based off of the predefined pricing plan computation. */
export const makeCreateBillingGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(createBillingGroupOperation()),
  );

/** Creates a custom line item that can be used to create a one-time fixed charge that can be applied to a single billing group for the current or previous billing period. The one-time fixed charge is either a fee or discount. */
export const makeCreateCustomLineItem = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(createCustomLineItemOperation()),
  );

/** Creates a pricing plan that is used for computing Amazon Web Services charges for billing groups. */
export const makeCreatePricingPlan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(createPricingPlanOperation()),
  );

/** Creates a pricing rule can be associated to a pricing plan, or a set of pricing plans. */
export const makeCreatePricingRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(createPricingRuleOperation()),
  );

/** Deletes a billing group. */
export const makeDeleteBillingGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(deleteBillingGroupOperation()),
  );

/** Deletes the custom line item identified by the given ARN in the current, or previous billing period. */
export const makeDeleteCustomLineItem = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(deleteCustomLineItemOperation()),
  );

/** Deletes a pricing plan. The pricing plan must not be associated with any billing groups to delete successfully. */
export const makeDeletePricingPlan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(deletePricingPlanOperation()),
  );

/** Deletes the pricing rule that's identified by the input Amazon Resource Name (ARN). */
export const makeDeletePricingRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(deletePricingRuleOperation()),
  );

/** Removes the specified list of account IDs from the given billing group. */
export const makeDisassociateAccounts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(disassociateAccountsOperation()),
  );

/** Disassociates a list of pricing rules from a pricing plan. */
export const makeDisassociatePricingRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(
      disassociatePricingRulesOperation(),
    ),
  );

/** Retrieves the margin summary report, which includes the Amazon Web Services cost and charged amount (pro forma cost) by Amazon Web Services service for a specific billing group. This call returns one page. Use getBillingGroupCostReportPages to read subsequent pages. */
export const makeGetBillingGroupCostReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(
      getBillingGroupCostReportOperation(),
    ),
  );

/** Retrieves the auto billing group creation preference for a billing transfer. */
export const makeGetBillingTransferPreference = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(
      getBillingTransferPreferenceOperation(),
    ),
  );

/** This is a paginated call to list linked accounts that are linked to the payer account for the specified time period. If no information is provided, the current billing period is used. The response will optionally include the billing group that's associated with the linked account. This call returns one page. Use listAccountAssociationsPages to read subsequent pages. */
export const makeListAccountAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(
      listAccountAssociationsOperation(),
    ),
  );

/** A paginated call to retrieve a summary report of actual Amazon Web Services charges and the calculated Amazon Web Services charges based on the associated pricing plan of a billing group. This call returns one page. Use listBillingGroupCostReportsPages to read subsequent pages. */
export const makeListBillingGroupCostReports = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(
      listBillingGroupCostReportsOperation(),
    ),
  );

/** A paginated call to retrieve a list of billing groups for the given billing period. If you don't provide a billing group, the current billing period is used. This call returns one page. Use listBillingGroupsPages to read subsequent pages. */
export const makeListBillingGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(listBillingGroupsOperation()),
  );

/** A paginated call to get a list of all custom line item versions. This call returns one page. Use listCustomLineItemVersionsPages to read subsequent pages. */
export const makeListCustomLineItemVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(
      listCustomLineItemVersionsOperation(),
    ),
  );

/** A paginated call to get a list of all custom line items (FFLIs) for the given billing period. If you don't provide a billing period, the current billing period is used. This call returns one page. Use listCustomLineItemsPages to read subsequent pages. */
export const makeListCustomLineItems = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(listCustomLineItemsOperation()),
  );

/** A paginated call to get pricing plans for the given billing period. If you don't provide a billing period, the current billing period is used. This call returns one page. Use listPricingPlansPages to read subsequent pages. */
export const makeListPricingPlans = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(listPricingPlansOperation()),
  );

/** A list of the pricing plans that are associated with a pricing rule. This call returns one page. Use listPricingPlansAssociatedWithPricingRulePages to read subsequent pages. */
export const makeListPricingPlansAssociatedWithPricingRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(
      listPricingPlansAssociatedWithPricingRuleOperation(),
    ),
  );

/** Describes a pricing rule that can be associated to a pricing plan, or set of pricing plans. This call returns one page. Use listPricingRulesPages to read subsequent pages. */
export const makeListPricingRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(listPricingRulesOperation()),
  );

/** Lists the pricing rules that are associated with a pricing plan. This call returns one page. Use listPricingRulesAssociatedToPricingPlanPages to read subsequent pages. */
export const makeListPricingRulesAssociatedToPricingPlan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(
      listPricingRulesAssociatedToPricingPlanOperation(),
    ),
  );

/** List the resources that are associated to a custom line item. This call returns one page. Use listResourcesAssociatedToCustomLineItemPages to read subsequent pages. */
export const makeListResourcesAssociatedToCustomLineItem = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(
      listResourcesAssociatedToCustomLineItemOperation(),
    ),
  );

/** A list the tags for a resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(listTagsForResourceOperation()),
  );

/** Associates the specified tags to a resource with the specified resourceArn. If existing tags on a resource are not specified in the request parameters, they are not changed. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(tagResourceOperation()),
  );

/** Deletes specified tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(untagResourceOperation()),
  );

/** This updates an existing billing group. */
export const makeUpdateBillingGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(updateBillingGroupOperation()),
  );

/** Sets the auto billing group creation preference for a billing transfer. When the preference is enabled, Billing Conductor automatically creates an indirect billing transfer billing group in your account, with the pricing plan that you specify, for each account that transfers its bill to the bill source account of this billing transfer. The preference applies only to billing groups that are created after you enable it. */
export const makeUpdateBillingTransferPreference = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(
      updateBillingTransferPreferenceOperation(),
    ),
  );

/** Update an existing custom line item in the current or previous billing period. */
export const makeUpdateCustomLineItem = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(updateCustomLineItemOperation()),
  );

/** This updates an existing pricing plan. */
export const makeUpdatePricingPlan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(updatePricingPlanOperation()),
  );

/** Updates an existing pricing rule. */
export const makeUpdatePricingRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(billingconductorService)(updatePricingRuleOperation()),
  );

/** The makeBillingconductorClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeBillingconductorClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(billingconductorService);
    const bindOperationPages = aws.bindOperationPages(billingconductorService);
    const getBillingGroupCostReportOperationDefinition =
      getBillingGroupCostReportOperation();
    const listAccountAssociationsOperationDefinition =
      listAccountAssociationsOperation();
    const listBillingGroupCostReportsOperationDefinition =
      listBillingGroupCostReportsOperation();
    const listBillingGroupsOperationDefinition = listBillingGroupsOperation();
    const listCustomLineItemVersionsOperationDefinition =
      listCustomLineItemVersionsOperation();
    const listCustomLineItemsOperationDefinition =
      listCustomLineItemsOperation();
    const listPricingPlansOperationDefinition = listPricingPlansOperation();
    const listPricingPlansAssociatedWithPricingRuleOperationDefinition =
      listPricingPlansAssociatedWithPricingRuleOperation();
    const listPricingRulesOperationDefinition = listPricingRulesOperation();
    const listPricingRulesAssociatedToPricingPlanOperationDefinition =
      listPricingRulesAssociatedToPricingPlanOperation();
    const listResourcesAssociatedToCustomLineItemOperationDefinition =
      listResourcesAssociatedToCustomLineItemOperation();
    return {
      /** Connects an array of account IDs in a consolidated billing family to a predefined billing group. The account IDs must be a part of the consolidated billing family during the current month, and not already associated with another billing group. The maximum number of accounts that can be associated in one call is 30. */
      associateAccounts: bindOperation(associateAccountsOperation()),
      /** Connects an array of PricingRuleArns to a defined PricingPlan. The maximum number PricingRuleArn that can be associated in one call is 30. */
      associatePricingRules: bindOperation(associatePricingRulesOperation()),
      /** Associates a batch of resources to a percentage custom line item. */
      batchAssociateResourcesToCustomLineItem: bindOperation(
        batchAssociateResourcesToCustomLineItemOperation(),
      ),
      /** Disassociates a batch of resources from a percentage custom line item. */
      batchDisassociateResourcesFromCustomLineItem: bindOperation(
        batchDisassociateResourcesFromCustomLineItemOperation(),
      ),
      /** Creates a billing group that resembles a consolidated billing family that Amazon Web Services charges, based off of the predefined pricing plan computation. */
      createBillingGroup: bindOperation(createBillingGroupOperation()),
      /** Creates a custom line item that can be used to create a one-time fixed charge that can be applied to a single billing group for the current or previous billing period. The one-time fixed charge is either a fee or discount. */
      createCustomLineItem: bindOperation(createCustomLineItemOperation()),
      /** Creates a pricing plan that is used for computing Amazon Web Services charges for billing groups. */
      createPricingPlan: bindOperation(createPricingPlanOperation()),
      /** Creates a pricing rule can be associated to a pricing plan, or a set of pricing plans. */
      createPricingRule: bindOperation(createPricingRuleOperation()),
      /** Deletes a billing group. */
      deleteBillingGroup: bindOperation(deleteBillingGroupOperation()),
      /** Deletes the custom line item identified by the given ARN in the current, or previous billing period. */
      deleteCustomLineItem: bindOperation(deleteCustomLineItemOperation()),
      /** Deletes a pricing plan. The pricing plan must not be associated with any billing groups to delete successfully. */
      deletePricingPlan: bindOperation(deletePricingPlanOperation()),
      /** Deletes the pricing rule that's identified by the input Amazon Resource Name (ARN). */
      deletePricingRule: bindOperation(deletePricingRuleOperation()),
      /** Removes the specified list of account IDs from the given billing group. */
      disassociateAccounts: bindOperation(disassociateAccountsOperation()),
      /** Disassociates a list of pricing rules from a pricing plan. */
      disassociatePricingRules: bindOperation(
        disassociatePricingRulesOperation(),
      ),
      /** Retrieves the margin summary report, which includes the Amazon Web Services cost and charged amount (pro forma cost) by Amazon Web Services service for a specific billing group. This call returns one page. Use getBillingGroupCostReportPages to read subsequent pages. */
      getBillingGroupCostReport: bindOperation(
        getBillingGroupCostReportOperationDefinition,
      ),
      /** Retrieves the auto billing group creation preference for a billing transfer. */
      getBillingTransferPreference: bindOperation(
        getBillingTransferPreferenceOperation(),
      ),
      /** This is a paginated call to list linked accounts that are linked to the payer account for the specified time period. If no information is provided, the current billing period is used. The response will optionally include the billing group that's associated with the linked account. This call returns one page. Use listAccountAssociationsPages to read subsequent pages. */
      listAccountAssociations: bindOperation(
        listAccountAssociationsOperationDefinition,
      ),
      /** A paginated call to retrieve a summary report of actual Amazon Web Services charges and the calculated Amazon Web Services charges based on the associated pricing plan of a billing group. This call returns one page. Use listBillingGroupCostReportsPages to read subsequent pages. */
      listBillingGroupCostReports: bindOperation(
        listBillingGroupCostReportsOperationDefinition,
      ),
      /** A paginated call to retrieve a list of billing groups for the given billing period. If you don't provide a billing group, the current billing period is used. This call returns one page. Use listBillingGroupsPages to read subsequent pages. */
      listBillingGroups: bindOperation(listBillingGroupsOperationDefinition),
      /** A paginated call to get a list of all custom line item versions. This call returns one page. Use listCustomLineItemVersionsPages to read subsequent pages. */
      listCustomLineItemVersions: bindOperation(
        listCustomLineItemVersionsOperationDefinition,
      ),
      /** A paginated call to get a list of all custom line items (FFLIs) for the given billing period. If you don't provide a billing period, the current billing period is used. This call returns one page. Use listCustomLineItemsPages to read subsequent pages. */
      listCustomLineItems: bindOperation(
        listCustomLineItemsOperationDefinition,
      ),
      /** A paginated call to get pricing plans for the given billing period. If you don't provide a billing period, the current billing period is used. This call returns one page. Use listPricingPlansPages to read subsequent pages. */
      listPricingPlans: bindOperation(listPricingPlansOperationDefinition),
      /** A list of the pricing plans that are associated with a pricing rule. This call returns one page. Use listPricingPlansAssociatedWithPricingRulePages to read subsequent pages. */
      listPricingPlansAssociatedWithPricingRule: bindOperation(
        listPricingPlansAssociatedWithPricingRuleOperationDefinition,
      ),
      /** Describes a pricing rule that can be associated to a pricing plan, or set of pricing plans. This call returns one page. Use listPricingRulesPages to read subsequent pages. */
      listPricingRules: bindOperation(listPricingRulesOperationDefinition),
      /** Lists the pricing rules that are associated with a pricing plan. This call returns one page. Use listPricingRulesAssociatedToPricingPlanPages to read subsequent pages. */
      listPricingRulesAssociatedToPricingPlan: bindOperation(
        listPricingRulesAssociatedToPricingPlanOperationDefinition,
      ),
      /** List the resources that are associated to a custom line item. This call returns one page. Use listResourcesAssociatedToCustomLineItemPages to read subsequent pages. */
      listResourcesAssociatedToCustomLineItem: bindOperation(
        listResourcesAssociatedToCustomLineItemOperationDefinition,
      ),
      /** A list the tags for a resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Associates the specified tags to a resource with the specified resourceArn. If existing tags on a resource are not specified in the request parameters, they are not changed. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Deletes specified tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** This updates an existing billing group. */
      updateBillingGroup: bindOperation(updateBillingGroupOperation()),
      /** Sets the auto billing group creation preference for a billing transfer. When the preference is enabled, Billing Conductor automatically creates an indirect billing transfer billing group in your account, with the pricing plan that you specify, for each account that transfers its bill to the bill source account of this billing transfer. The preference applies only to billing groups that are created after you enable it. */
      updateBillingTransferPreference: bindOperation(
        updateBillingTransferPreferenceOperation(),
      ),
      /** Update an existing custom line item in the current or previous billing period. */
      updateCustomLineItem: bindOperation(updateCustomLineItemOperation()),
      /** This updates an existing pricing plan. */
      updatePricingPlan: bindOperation(updatePricingPlanOperation()),
      /** Updates an existing pricing rule. */
      updatePricingRule: bindOperation(updatePricingRuleOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getBillingGroupCostReportPages: bindOperationPages(
        getBillingGroupCostReportOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAccountAssociationsPages: bindOperationPages(
        listAccountAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBillingGroupCostReportsPages: bindOperationPages(
        listBillingGroupCostReportsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBillingGroupsPages: bindOperationPages(
        listBillingGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCustomLineItemVersionsPages: bindOperationPages(
        listCustomLineItemVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCustomLineItemsPages: bindOperationPages(
        listCustomLineItemsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPricingPlansPages: bindOperationPages(
        listPricingPlansOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPricingPlansAssociatedWithPricingRulePages: bindOperationPages(
        listPricingPlansAssociatedWithPricingRuleOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPricingRulesPages: bindOperationPages(
        listPricingRulesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPricingRulesAssociatedToPricingPlanPages: bindOperationPages(
        listPricingRulesAssociatedToPricingPlanOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResourcesAssociatedToCustomLineItemPages: bindOperationPages(
        listResourcesAssociatedToCustomLineItemOperationDefinition,
      ),
    };
  },
);
