import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AcceptDomainTransferFromAnotherAwsAccountRequest,
  AcceptDomainTransferFromAnotherAwsAccountResponse,
  AssociateDelegationSignerToDomainRequest,
  AssociateDelegationSignerToDomainResponse,
  CancelDomainTransferToAnotherAwsAccountRequest,
  CancelDomainTransferToAnotherAwsAccountResponse,
  CheckDomainAvailabilityRequest,
  CheckDomainAvailabilityResponse,
  CheckDomainTransferabilityRequest,
  CheckDomainTransferabilityResponse,
  DeleteDomainRequest,
  DeleteDomainResponse,
  DeleteTagsForDomainRequest,
  DisableDomainAutoRenewRequest,
  DisableDomainTransferLockRequest,
  DisableDomainTransferLockResponse,
  DisassociateDelegationSignerFromDomainRequest,
  DisassociateDelegationSignerFromDomainResponse,
  DnssecLimitExceeded,
  DomainLimitExceeded,
  DuplicateRequest,
  EnableDomainAutoRenewRequest,
  EnableDomainTransferLockRequest,
  EnableDomainTransferLockResponse,
  GetContactReachabilityStatusRequest,
  GetContactReachabilityStatusResponse,
  GetDomainDetailRequest,
  GetDomainDetailResponse,
  GetDomainPricesRequest,
  GetDomainPricesResponse,
  GetDomainSuggestionsRequest,
  GetDomainSuggestionsResponse,
  GetOperationDetailRequest,
  GetOperationDetailResponse,
  InvalidInput,
  ListDomainsRequest,
  ListDomainsResponse,
  ListOperationsRequest,
  ListOperationsResponse,
  ListPricesRequest,
  ListPricesResponse,
  ListTagsForDomainRequest,
  ListTagsForDomainResponse,
  OperationLimitExceeded,
  PushDomainRequest,
  RegisterDomainRequest,
  RegisterDomainResponse,
  RejectDomainTransferFromAnotherAwsAccountRequest,
  RejectDomainTransferFromAnotherAwsAccountResponse,
  RenewDomainRequest,
  RenewDomainResponse,
  ResendContactReachabilityEmailRequest,
  ResendContactReachabilityEmailResponse,
  ResendOperationAuthorizationRequest,
  RestoreDomainRequest,
  RestoreDomainResponse,
  RetrieveDomainAuthCodeRequest,
  RetrieveDomainAuthCodeResponse,
  TLDInMaintenance,
  TLDRulesViolation,
  TransferDomainRequest,
  TransferDomainResponse,
  TransferDomainToAnotherAwsAccountRequest,
  TransferDomainToAnotherAwsAccountResponse,
  UnsupportedTLD,
  UpdateDomainContactPrivacyRequest,
  UpdateDomainContactPrivacyResponse,
  UpdateDomainContactRequest,
  UpdateDomainContactResponse,
  UpdateDomainNameserversRequest,
  UpdateDomainNameserversResponse,
  UpdateTagsForDomainRequest,
  ViewBillingRequest,
  ViewBillingResponse,
} from "./schemas.js";

export const route53DomainsService: AwsServiceDefinition = {
  service: "com.amazonaws.route53domains#Route53Domains_v20140515",
  version: "2014-05-15",
  protocol: "awsJson1_1",
  signingName: "route53domains",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://route53domains.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://route53domains.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://route53domains.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://route53domains.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://route53domains.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://route53domains.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://route53domains-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://route53domains-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://route53domains-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://route53domains-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://route53domains-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://route53domains-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://route53domains.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://route53domains.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://route53domains.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://route53domains.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://route53domains.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://route53domains.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://route53domains-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://route53domains-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://route53domains-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://route53domains-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://route53domains-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://route53domains-fips.{region}.api.amazonwebservices.eu",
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

const route53DomainsErrorDomainLimitExceeded = {
  name: "DomainLimitExceeded",
  retryable: null,
  schema: DomainLimitExceeded,
};

const route53DomainsErrorInvalidInput = {
  name: "InvalidInput",
  retryable: null,
  schema: InvalidInput,
};

const route53DomainsErrorOperationLimitExceeded = {
  name: "OperationLimitExceeded",
  retryable: null,
  schema: OperationLimitExceeded,
};

const route53DomainsErrorUnsupportedTLD = {
  name: "UnsupportedTLD",
  retryable: null,
  schema: UnsupportedTLD,
};

const route53DomainsErrorDnssecLimitExceeded = {
  name: "DnssecLimitExceeded",
  retryable: null,
  schema: DnssecLimitExceeded,
};

const route53DomainsErrorDuplicateRequest = {
  name: "DuplicateRequest",
  retryable: null,
  schema: DuplicateRequest,
};

const route53DomainsErrorTLDRulesViolation = {
  name: "TLDRulesViolation",
  retryable: null,
  schema: TLDRulesViolation,
};

const route53DomainsErrorTLDInMaintenance = {
  name: "TLDInMaintenance",
  retryable: null,
  schema: TLDInMaintenance,
};

const acceptDomainTransferFromAnotherAwsAccountOperation = () =>
  ({
    name: "AcceptDomainTransferFromAnotherAwsAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "Route53Domains_v20140515.AcceptDomainTransferFromAnotherAwsAccount",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AcceptDomainTransferFromAnotherAwsAccountRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AcceptDomainTransferFromAnotherAwsAccountRequest,
    output: AcceptDomainTransferFromAnotherAwsAccountResponse,
    errors: [
      route53DomainsErrorDomainLimitExceeded,
      route53DomainsErrorInvalidInput,
      route53DomainsErrorOperationLimitExceeded,
      route53DomainsErrorUnsupportedTLD,
    ],
  }) as const;

const associateDelegationSignerToDomainOperation = () =>
  ({
    name: "AssociateDelegationSignerToDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "Route53Domains_v20140515.AssociateDelegationSignerToDomain",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AssociateDelegationSignerToDomainRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateDelegationSignerToDomainRequest,
    output: AssociateDelegationSignerToDomainResponse,
    errors: [
      route53DomainsErrorDnssecLimitExceeded,
      route53DomainsErrorDuplicateRequest,
      route53DomainsErrorInvalidInput,
      route53DomainsErrorOperationLimitExceeded,
      route53DomainsErrorTLDRulesViolation,
      route53DomainsErrorUnsupportedTLD,
    ],
  }) as const;

const cancelDomainTransferToAnotherAwsAccountOperation = () =>
  ({
    name: "CancelDomainTransferToAnotherAwsAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CancelDomainTransferToAnotherAwsAccountRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CancelDomainTransferToAnotherAwsAccountRequest,
    output: CancelDomainTransferToAnotherAwsAccountResponse,
    errors: [
      route53DomainsErrorInvalidInput,
      route53DomainsErrorOperationLimitExceeded,
      route53DomainsErrorUnsupportedTLD,
    ],
  }) as const;

const checkDomainAvailabilityOperation = () =>
  ({
    name: "CheckDomainAvailability",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Domains_v20140515.CheckDomainAvailability",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CheckDomainAvailabilityRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CheckDomainAvailabilityRequest,
    output: CheckDomainAvailabilityResponse,
    errors: [
      route53DomainsErrorInvalidInput,
      route53DomainsErrorTLDInMaintenance,
      route53DomainsErrorUnsupportedTLD,
    ],
  }) as const;

const checkDomainTransferabilityOperation = () =>
  ({
    name: "CheckDomainTransferability",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Domains_v20140515.CheckDomainTransferability",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CheckDomainTransferabilityRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CheckDomainTransferabilityRequest,
    output: CheckDomainTransferabilityResponse,
    errors: [
      route53DomainsErrorInvalidInput,
      route53DomainsErrorTLDInMaintenance,
      route53DomainsErrorUnsupportedTLD,
    ],
  }) as const;

const deleteDomainOperation = () =>
  ({
    name: "DeleteDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Domains_v20140515.DeleteDomain",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteDomainRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteDomainRequest,
    output: DeleteDomainResponse,
    errors: [
      route53DomainsErrorDuplicateRequest,
      route53DomainsErrorInvalidInput,
      route53DomainsErrorTLDRulesViolation,
      route53DomainsErrorUnsupportedTLD,
    ],
  }) as const;

const deleteTagsForDomainOperation = () =>
  ({
    name: "DeleteTagsForDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Domains_v20140515.DeleteTagsForDomain",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteTagsForDomainRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteTagsForDomainRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      route53DomainsErrorInvalidInput,
      route53DomainsErrorOperationLimitExceeded,
      route53DomainsErrorUnsupportedTLD,
    ],
  }) as const;

const disableDomainAutoRenewOperation = () =>
  ({
    name: "DisableDomainAutoRenew",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Domains_v20140515.DisableDomainAutoRenew",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DisableDomainAutoRenewRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisableDomainAutoRenewRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      route53DomainsErrorInvalidInput,
      route53DomainsErrorUnsupportedTLD,
    ],
  }) as const;

const disableDomainTransferLockOperation = () =>
  ({
    name: "DisableDomainTransferLock",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Domains_v20140515.DisableDomainTransferLock",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DisableDomainTransferLockRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisableDomainTransferLockRequest,
    output: DisableDomainTransferLockResponse,
    errors: [
      route53DomainsErrorDuplicateRequest,
      route53DomainsErrorInvalidInput,
      route53DomainsErrorOperationLimitExceeded,
      route53DomainsErrorTLDRulesViolation,
      route53DomainsErrorUnsupportedTLD,
    ],
  }) as const;

const disassociateDelegationSignerFromDomainOperation = () =>
  ({
    name: "DisassociateDelegationSignerFromDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "Route53Domains_v20140515.DisassociateDelegationSignerFromDomain",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DisassociateDelegationSignerFromDomainRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisassociateDelegationSignerFromDomainRequest,
    output: DisassociateDelegationSignerFromDomainResponse,
    errors: [
      route53DomainsErrorDuplicateRequest,
      route53DomainsErrorInvalidInput,
      route53DomainsErrorOperationLimitExceeded,
      route53DomainsErrorTLDRulesViolation,
      route53DomainsErrorUnsupportedTLD,
    ],
  }) as const;

const enableDomainAutoRenewOperation = () =>
  ({
    name: "EnableDomainAutoRenew",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Domains_v20140515.EnableDomainAutoRenew",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: EnableDomainAutoRenewRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: EnableDomainAutoRenewRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      route53DomainsErrorInvalidInput,
      route53DomainsErrorTLDRulesViolation,
      route53DomainsErrorUnsupportedTLD,
    ],
  }) as const;

const enableDomainTransferLockOperation = () =>
  ({
    name: "EnableDomainTransferLock",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Domains_v20140515.EnableDomainTransferLock",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: EnableDomainTransferLockRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: EnableDomainTransferLockRequest,
    output: EnableDomainTransferLockResponse,
    errors: [
      route53DomainsErrorDuplicateRequest,
      route53DomainsErrorInvalidInput,
      route53DomainsErrorOperationLimitExceeded,
      route53DomainsErrorTLDRulesViolation,
      route53DomainsErrorUnsupportedTLD,
    ],
  }) as const;

const getContactReachabilityStatusOperation = () =>
  ({
    name: "GetContactReachabilityStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Domains_v20140515.GetContactReachabilityStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetContactReachabilityStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetContactReachabilityStatusRequest,
    output: GetContactReachabilityStatusResponse,
    errors: [
      route53DomainsErrorInvalidInput,
      route53DomainsErrorOperationLimitExceeded,
      route53DomainsErrorUnsupportedTLD,
    ],
  }) as const;

const getDomainDetailOperation = () =>
  ({
    name: "GetDomainDetail",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Domains_v20140515.GetDomainDetail",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetDomainDetailRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDomainDetailRequest,
    output: GetDomainDetailResponse,
    errors: [
      route53DomainsErrorInvalidInput,
      route53DomainsErrorUnsupportedTLD,
    ],
  }) as const;

const getDomainPricesOperation = () =>
  ({
    name: "GetDomainPrices",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Domains_v20140515.GetDomainPrices",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetDomainPricesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDomainPricesRequest,
    output: GetDomainPricesResponse,
    errors: [
      route53DomainsErrorInvalidInput,
      route53DomainsErrorTLDInMaintenance,
      route53DomainsErrorUnsupportedTLD,
    ],
  }) as const;

const getDomainSuggestionsOperation = () =>
  ({
    name: "GetDomainSuggestions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Domains_v20140515.GetDomainSuggestions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetDomainSuggestionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDomainSuggestionsRequest,
    output: GetDomainSuggestionsResponse,
    errors: [
      route53DomainsErrorInvalidInput,
      route53DomainsErrorTLDInMaintenance,
      route53DomainsErrorUnsupportedTLD,
    ],
  }) as const;

const getOperationDetailOperation = () =>
  ({
    name: "GetOperationDetail",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Domains_v20140515.GetOperationDetail",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetOperationDetailRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetOperationDetailRequest,
    output: GetOperationDetailResponse,
    errors: [route53DomainsErrorInvalidInput],
  }) as const;

const listDomainsOperation = () =>
  ({
    name: "ListDomains",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Domains_v20140515.ListDomains",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "NextPageMarker",
    },
    requestFields: {
      payload: ListDomainsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListDomainsRequest,
    output: ListDomainsResponse,
    errors: [route53DomainsErrorInvalidInput],
  }) as const;

const listOperationsOperation = () =>
  ({
    name: "ListOperations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Domains_v20140515.ListOperations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "NextPageMarker",
    },
    requestFields: {
      payload: ListOperationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListOperationsRequest,
    output: ListOperationsResponse,
    errors: [route53DomainsErrorInvalidInput],
  }) as const;

const listPricesOperation = () =>
  ({
    name: "ListPrices",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Domains_v20140515.ListPrices",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "NextPageMarker",
    },
    requestFields: {
      payload: ListPricesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListPricesRequest,
    output: ListPricesResponse,
    errors: [
      route53DomainsErrorInvalidInput,
      route53DomainsErrorUnsupportedTLD,
    ],
  }) as const;

const listTagsForDomainOperation = () =>
  ({
    name: "ListTagsForDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Domains_v20140515.ListTagsForDomain",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListTagsForDomainRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTagsForDomainRequest,
    output: ListTagsForDomainResponse,
    errors: [
      route53DomainsErrorInvalidInput,
      route53DomainsErrorOperationLimitExceeded,
      route53DomainsErrorUnsupportedTLD,
    ],
  }) as const;

const pushDomainOperation = () =>
  ({
    name: "PushDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Domains_v20140515.PushDomain",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PushDomainRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PushDomainRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      route53DomainsErrorInvalidInput,
      route53DomainsErrorOperationLimitExceeded,
      route53DomainsErrorTLDInMaintenance,
      route53DomainsErrorUnsupportedTLD,
    ],
  }) as const;

const registerDomainOperation = () =>
  ({
    name: "RegisterDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Domains_v20140515.RegisterDomain",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RegisterDomainRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RegisterDomainRequest,
    output: RegisterDomainResponse,
    errors: [
      route53DomainsErrorDomainLimitExceeded,
      route53DomainsErrorDuplicateRequest,
      route53DomainsErrorInvalidInput,
      route53DomainsErrorOperationLimitExceeded,
      route53DomainsErrorTLDRulesViolation,
      route53DomainsErrorUnsupportedTLD,
    ],
  }) as const;

const rejectDomainTransferFromAnotherAwsAccountOperation = () =>
  ({
    name: "RejectDomainTransferFromAnotherAwsAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RejectDomainTransferFromAnotherAwsAccountRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RejectDomainTransferFromAnotherAwsAccountRequest,
    output: RejectDomainTransferFromAnotherAwsAccountResponse,
    errors: [
      route53DomainsErrorInvalidInput,
      route53DomainsErrorOperationLimitExceeded,
      route53DomainsErrorUnsupportedTLD,
    ],
  }) as const;

const renewDomainOperation = () =>
  ({
    name: "RenewDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Domains_v20140515.RenewDomain",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RenewDomainRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RenewDomainRequest,
    output: RenewDomainResponse,
    errors: [
      route53DomainsErrorDuplicateRequest,
      route53DomainsErrorInvalidInput,
      route53DomainsErrorOperationLimitExceeded,
      route53DomainsErrorTLDRulesViolation,
      route53DomainsErrorUnsupportedTLD,
    ],
  }) as const;

const resendContactReachabilityEmailOperation = () =>
  ({
    name: "ResendContactReachabilityEmail",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Domains_v20140515.ResendContactReachabilityEmail",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ResendContactReachabilityEmailRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ResendContactReachabilityEmailRequest,
    output: ResendContactReachabilityEmailResponse,
    errors: [
      route53DomainsErrorInvalidInput,
      route53DomainsErrorOperationLimitExceeded,
      route53DomainsErrorTLDInMaintenance,
      route53DomainsErrorUnsupportedTLD,
    ],
  }) as const;

const resendOperationAuthorizationOperation = () =>
  ({
    name: "ResendOperationAuthorization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Domains_v20140515.ResendOperationAuthorization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ResendOperationAuthorizationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ResendOperationAuthorizationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      route53DomainsErrorInvalidInput,
      route53DomainsErrorTLDInMaintenance,
    ],
  }) as const;

const restoreDomainOperation = () =>
  ({
    name: "RestoreDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Domains_v20140515.RestoreDomain",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RestoreDomainRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RestoreDomainRequest,
    output: RestoreDomainResponse,
    errors: [
      route53DomainsErrorDuplicateRequest,
      route53DomainsErrorInvalidInput,
      route53DomainsErrorOperationLimitExceeded,
      route53DomainsErrorUnsupportedTLD,
    ],
  }) as const;

const retrieveDomainAuthCodeOperation = () =>
  ({
    name: "RetrieveDomainAuthCode",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Domains_v20140515.RetrieveDomainAuthCode",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RetrieveDomainAuthCodeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RetrieveDomainAuthCodeRequest,
    output: RetrieveDomainAuthCodeResponse,
    errors: [
      route53DomainsErrorInvalidInput,
      route53DomainsErrorTLDInMaintenance,
      route53DomainsErrorUnsupportedTLD,
    ],
  }) as const;

const transferDomainOperation = () =>
  ({
    name: "TransferDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Domains_v20140515.TransferDomain",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: TransferDomainRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TransferDomainRequest,
    output: TransferDomainResponse,
    errors: [
      route53DomainsErrorDomainLimitExceeded,
      route53DomainsErrorDuplicateRequest,
      route53DomainsErrorInvalidInput,
      route53DomainsErrorOperationLimitExceeded,
      route53DomainsErrorTLDRulesViolation,
      route53DomainsErrorUnsupportedTLD,
    ],
  }) as const;

const transferDomainToAnotherAwsAccountOperation = () =>
  ({
    name: "TransferDomainToAnotherAwsAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "Route53Domains_v20140515.TransferDomainToAnotherAwsAccount",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: TransferDomainToAnotherAwsAccountRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TransferDomainToAnotherAwsAccountRequest,
    output: TransferDomainToAnotherAwsAccountResponse,
    errors: [
      route53DomainsErrorDuplicateRequest,
      route53DomainsErrorInvalidInput,
      route53DomainsErrorOperationLimitExceeded,
      route53DomainsErrorUnsupportedTLD,
    ],
  }) as const;

const updateDomainContactOperation = () =>
  ({
    name: "UpdateDomainContact",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Domains_v20140515.UpdateDomainContact",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateDomainContactRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateDomainContactRequest,
    output: UpdateDomainContactResponse,
    errors: [
      route53DomainsErrorDuplicateRequest,
      route53DomainsErrorInvalidInput,
      route53DomainsErrorOperationLimitExceeded,
      route53DomainsErrorTLDRulesViolation,
      route53DomainsErrorUnsupportedTLD,
    ],
  }) as const;

const updateDomainContactPrivacyOperation = () =>
  ({
    name: "UpdateDomainContactPrivacy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Domains_v20140515.UpdateDomainContactPrivacy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateDomainContactPrivacyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateDomainContactPrivacyRequest,
    output: UpdateDomainContactPrivacyResponse,
    errors: [
      route53DomainsErrorDuplicateRequest,
      route53DomainsErrorInvalidInput,
      route53DomainsErrorOperationLimitExceeded,
      route53DomainsErrorTLDRulesViolation,
      route53DomainsErrorUnsupportedTLD,
    ],
  }) as const;

const updateDomainNameserversOperation = () =>
  ({
    name: "UpdateDomainNameservers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Domains_v20140515.UpdateDomainNameservers",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateDomainNameserversRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateDomainNameserversRequest,
    output: UpdateDomainNameserversResponse,
    errors: [
      route53DomainsErrorDuplicateRequest,
      route53DomainsErrorInvalidInput,
      route53DomainsErrorOperationLimitExceeded,
      route53DomainsErrorTLDRulesViolation,
      route53DomainsErrorUnsupportedTLD,
    ],
  }) as const;

const updateTagsForDomainOperation = () =>
  ({
    name: "UpdateTagsForDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Domains_v20140515.UpdateTagsForDomain",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateTagsForDomainRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateTagsForDomainRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      route53DomainsErrorInvalidInput,
      route53DomainsErrorOperationLimitExceeded,
      route53DomainsErrorUnsupportedTLD,
    ],
  }) as const;

const viewBillingOperation = () =>
  ({
    name: "ViewBilling",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Domains_v20140515.ViewBilling",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "Marker",
      outputToken: "NextPageMarker",
    },
    requestFields: {
      payload: ViewBillingRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ViewBillingRequest,
    output: ViewBillingResponse,
    errors: [route53DomainsErrorInvalidInput],
  }) as const;

/** Accepts the transfer of a domain from another Amazon Web Services account to the currentAmazon Web Services account. You initiate a transfer between Amazon Web Services accounts using TransferDomainToAnotherAwsAccount. */
export const makeAcceptDomainTransferFromAnotherAwsAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(
      acceptDomainTransferFromAnotherAwsAccountOperation(),
    ),
  );

/** Creates a delegation signer (DS) record in the registry zone for this domain name. */
export const makeAssociateDelegationSignerToDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(
      associateDelegationSignerToDomainOperation(),
    ),
  );

/** Cancels the transfer of a domain from the current Amazon Web Services account to another Amazon Web Services account. You initiate a transfer betweenAmazon Web Services accounts using TransferDomainToAnotherAwsAccount. */
export const makeCancelDomainTransferToAnotherAwsAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(
      cancelDomainTransferToAnotherAwsAccountOperation(),
    ),
  );

/** This operation checks the availability of one domain name. Note that if the availability status of a domain is pending, you must submit another request to determine the availability of the domain name. */
export const makeCheckDomainAvailability = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(
      checkDomainAvailabilityOperation(),
    ),
  );

/** Checks whether a domain name can be transferred to Amazon Route 53. */
export const makeCheckDomainTransferability = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(
      checkDomainTransferabilityOperation(),
    ),
  );

/** This operation deletes the specified domain. This action is permanent. For more information, see Deleting a domain name registration. */
export const makeDeleteDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(deleteDomainOperation()),
  );

/** This operation deletes the specified tags for a domain. Success means AWS accepted the request. */
export const makeDeleteTagsForDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(deleteTagsForDomainOperation()),
  );

/** This operation disables automatic renewal of domain registration for the specified domain. Success means AWS accepted the request. */
export const makeDisableDomainAutoRenew = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(disableDomainAutoRenewOperation()),
  );

/** This operation removes the transfer lock on the domain (specifically the clientTransferProhibited status) to allow domain transfers. We recommend you refrain from performing this action unless you intend to transfer the domain to a different registrar. Successful submission returns an operation ID that you can use to track the progress and completion of the action. If the request is not completed successfully, the domain registrant will be notified by email. */
export const makeDisableDomainTransferLock = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(
      disableDomainTransferLockOperation(),
    ),
  );

/** Deletes a delegation signer (DS) record in the registry zone for this domain name. */
export const makeDisassociateDelegationSignerFromDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(
      disassociateDelegationSignerFromDomainOperation(),
    ),
  );

/** This operation configures Amazon Route 53 to automatically renew the specified domain before the domain registration expires. The cost of renewing your domain registration is billed to your Amazon Web Services account. Success means AWS accepted the request. */
export const makeEnableDomainAutoRenew = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(enableDomainAutoRenewOperation()),
  );

/** This operation sets the transfer lock on the domain (specifically the clientTransferProhibited status) to prevent domain transfers. Successful submission returns an operation ID that you can use to track the progress and completion of the action. If the request is not completed successfully, the domain registrant will be notified by email. */
export const makeEnableDomainTransferLock = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(
      enableDomainTransferLockOperation(),
    ),
  );

/** For operations that require confirmation that the email address for the registrant contact is valid, such as registering a new domain, this operation returns information about whether the registrant contact has responded. */
export const makeGetContactReachabilityStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(
      getContactReachabilityStatusOperation(),
    ),
  );

/** This operation returns detailed information about a specified domain that is associated with the current Amazon Web Services account. Contact information for the domain is also returned as part of the output. */
export const makeGetDomainDetail = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(getDomainDetailOperation()),
  );

/** Returns the following prices for the specified domain: */
export const makeGetDomainPrices = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(getDomainPricesOperation()),
  );

/** The GetDomainSuggestions operation returns a list of suggested domain names. */
export const makeGetDomainSuggestions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(getDomainSuggestionsOperation()),
  );

/** This operation returns the current status of an operation that is not completed. */
export const makeGetOperationDetail = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(getOperationDetailOperation()),
  );

/** This operation returns all the domain names registered with Amazon Route 53 for the current Amazon Web Services account if no filtering conditions are used. This call returns one page. Use listDomainsPages to read subsequent pages. */
export const makeListDomains = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(listDomainsOperation()),
  );

/** Returns information about all of the operations that return an operation ID and that have ever been performed on domains that were registered by the current account. This call returns one page. Use listOperationsPages to read subsequent pages. */
export const makeListOperations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(listOperationsOperation()),
  );

/** Lists the following prices for either all the TLDs supported by Route 53, or the specified TLD: This call returns one page. Use listPricesPages to read subsequent pages. */
export const makeListPrices = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(listPricesOperation()),
  );

/** This operation returns all of the tags that are associated with the specified domain. */
export const makeListTagsForDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(listTagsForDomainOperation()),
  );

/** Moves a domain from Amazon Web Services to another registrar. Success means AWS accepted the request. */
export const makePushDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(pushDomainOperation()),
  );

/** This operation registers a domain. For some top-level domains (TLDs), this operation requires extra parameters. */
export const makeRegisterDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(registerDomainOperation()),
  );

/** Rejects the transfer of a domain from another Amazon Web Services account to the current Amazon Web Services account. You initiate a transfer betweenAmazon Web Services accounts using TransferDomainToAnotherAwsAccount. */
export const makeRejectDomainTransferFromAnotherAwsAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(
      rejectDomainTransferFromAnotherAwsAccountOperation(),
    ),
  );

/** This operation renews a domain for the specified number of years. The cost of renewing your domain is billed to your Amazon Web Services account. */
export const makeRenewDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(renewDomainOperation()),
  );

/** For operations that require confirmation that the email address for the registrant contact is valid, such as registering a new domain, this operation resends the confirmation email to the current email address for the registrant contact. */
export const makeResendContactReachabilityEmail = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(
      resendContactReachabilityEmailOperation(),
    ),
  );

/** Resend the form of authorization email for this operation. Success means AWS accepted the request. */
export const makeResendOperationAuthorization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(
      resendOperationAuthorizationOperation(),
    ),
  );

/** Restores a domain that has expired, or was deleted, before it becomes available for others to register. The cost of restoring your domain is billed to your Amazon Web Services account. */
export const makeRestoreDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(restoreDomainOperation()),
  );

/** This operation returns the authorization code for the domain. To transfer a domain to another registrar, you provide this value to the new registrar. */
export const makeRetrieveDomainAuthCode = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(retrieveDomainAuthCodeOperation()),
  );

/** Transfers a domain from another registrar to Amazon Route 53. */
export const makeTransferDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(transferDomainOperation()),
  );

/** Transfers a domain from the current Amazon Web Services account to another Amazon Web Services account. Note the following: */
export const makeTransferDomainToAnotherAwsAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(
      transferDomainToAnotherAwsAccountOperation(),
    ),
  );

/** This operation updates the contact information for a particular domain. You must specify information for at least one contact: registrant, administrator, or technical. */
export const makeUpdateDomainContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(updateDomainContactOperation()),
  );

/** This operation updates the specified domain contact's privacy setting. When privacy protection is enabled, your contact information is replaced with contact information for the registrar or with the phrase "REDACTED FOR PRIVACY", or "On behalf of owner." */
export const makeUpdateDomainContactPrivacy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(
      updateDomainContactPrivacyOperation(),
    ),
  );

/** This operation replaces the current set of name servers for the domain with the specified set of name servers. If you use Amazon Route 53 as your DNS service, specify the four name servers in the delegation set for the hosted zone for the domain. */
export const makeUpdateDomainNameservers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(
      updateDomainNameserversOperation(),
    ),
  );

/** This operation adds or updates tags for a specified domain. Success means AWS accepted the request. */
export const makeUpdateTagsForDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(updateTagsForDomainOperation()),
  );

/** Returns all the domain-related billing records for the current Amazon Web Services account for a specified period This call returns one page. Use viewBillingPages to read subsequent pages. */
export const makeViewBilling = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53DomainsService)(viewBillingOperation()),
  );

/** The makeRoute53DomainsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeRoute53DomainsClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(route53DomainsService);
    const bindOperationPages = aws.bindOperationPages(route53DomainsService);
    const listDomainsOperationDefinition = listDomainsOperation();
    const listOperationsOperationDefinition = listOperationsOperation();
    const listPricesOperationDefinition = listPricesOperation();
    const viewBillingOperationDefinition = viewBillingOperation();
    return {
      /** Accepts the transfer of a domain from another Amazon Web Services account to the currentAmazon Web Services account. You initiate a transfer between Amazon Web Services accounts using TransferDomainToAnotherAwsAccount. */
      acceptDomainTransferFromAnotherAwsAccount: bindOperation(
        acceptDomainTransferFromAnotherAwsAccountOperation(),
      ),
      /** Creates a delegation signer (DS) record in the registry zone for this domain name. */
      associateDelegationSignerToDomain: bindOperation(
        associateDelegationSignerToDomainOperation(),
      ),
      /** Cancels the transfer of a domain from the current Amazon Web Services account to another Amazon Web Services account. You initiate a transfer betweenAmazon Web Services accounts using TransferDomainToAnotherAwsAccount. */
      cancelDomainTransferToAnotherAwsAccount: bindOperation(
        cancelDomainTransferToAnotherAwsAccountOperation(),
      ),
      /** This operation checks the availability of one domain name. Note that if the availability status of a domain is pending, you must submit another request to determine the availability of the domain name. */
      checkDomainAvailability: bindOperation(
        checkDomainAvailabilityOperation(),
      ),
      /** Checks whether a domain name can be transferred to Amazon Route 53. */
      checkDomainTransferability: bindOperation(
        checkDomainTransferabilityOperation(),
      ),
      /** This operation deletes the specified domain. This action is permanent. For more information, see Deleting a domain name registration. */
      deleteDomain: bindOperation(deleteDomainOperation()),
      /** This operation deletes the specified tags for a domain. Success means AWS accepted the request. */
      deleteTagsForDomain: bindOperation(deleteTagsForDomainOperation()),
      /** This operation disables automatic renewal of domain registration for the specified domain. Success means AWS accepted the request. */
      disableDomainAutoRenew: bindOperation(disableDomainAutoRenewOperation()),
      /** This operation removes the transfer lock on the domain (specifically the clientTransferProhibited status) to allow domain transfers. We recommend you refrain from performing this action unless you intend to transfer the domain to a different registrar. Successful submission returns an operation ID that you can use to track the progress and completion of the action. If the request is not completed successfully, the domain registrant will be notified by email. */
      disableDomainTransferLock: bindOperation(
        disableDomainTransferLockOperation(),
      ),
      /** Deletes a delegation signer (DS) record in the registry zone for this domain name. */
      disassociateDelegationSignerFromDomain: bindOperation(
        disassociateDelegationSignerFromDomainOperation(),
      ),
      /** This operation configures Amazon Route 53 to automatically renew the specified domain before the domain registration expires. The cost of renewing your domain registration is billed to your Amazon Web Services account. Success means AWS accepted the request. */
      enableDomainAutoRenew: bindOperation(enableDomainAutoRenewOperation()),
      /** This operation sets the transfer lock on the domain (specifically the clientTransferProhibited status) to prevent domain transfers. Successful submission returns an operation ID that you can use to track the progress and completion of the action. If the request is not completed successfully, the domain registrant will be notified by email. */
      enableDomainTransferLock: bindOperation(
        enableDomainTransferLockOperation(),
      ),
      /** For operations that require confirmation that the email address for the registrant contact is valid, such as registering a new domain, this operation returns information about whether the registrant contact has responded. */
      getContactReachabilityStatus: bindOperation(
        getContactReachabilityStatusOperation(),
      ),
      /** This operation returns detailed information about a specified domain that is associated with the current Amazon Web Services account. Contact information for the domain is also returned as part of the output. */
      getDomainDetail: bindOperation(getDomainDetailOperation()),
      /** Returns the following prices for the specified domain: */
      getDomainPrices: bindOperation(getDomainPricesOperation()),
      /** The GetDomainSuggestions operation returns a list of suggested domain names. */
      getDomainSuggestions: bindOperation(getDomainSuggestionsOperation()),
      /** This operation returns the current status of an operation that is not completed. */
      getOperationDetail: bindOperation(getOperationDetailOperation()),
      /** This operation returns all the domain names registered with Amazon Route 53 for the current Amazon Web Services account if no filtering conditions are used. This call returns one page. Use listDomainsPages to read subsequent pages. */
      listDomains: bindOperation(listDomainsOperationDefinition),
      /** Returns information about all of the operations that return an operation ID and that have ever been performed on domains that were registered by the current account. This call returns one page. Use listOperationsPages to read subsequent pages. */
      listOperations: bindOperation(listOperationsOperationDefinition),
      /** Lists the following prices for either all the TLDs supported by Route 53, or the specified TLD: This call returns one page. Use listPricesPages to read subsequent pages. */
      listPrices: bindOperation(listPricesOperationDefinition),
      /** This operation returns all of the tags that are associated with the specified domain. */
      listTagsForDomain: bindOperation(listTagsForDomainOperation()),
      /** Moves a domain from Amazon Web Services to another registrar. Success means AWS accepted the request. */
      pushDomain: bindOperation(pushDomainOperation()),
      /** This operation registers a domain. For some top-level domains (TLDs), this operation requires extra parameters. */
      registerDomain: bindOperation(registerDomainOperation()),
      /** Rejects the transfer of a domain from another Amazon Web Services account to the current Amazon Web Services account. You initiate a transfer betweenAmazon Web Services accounts using TransferDomainToAnotherAwsAccount. */
      rejectDomainTransferFromAnotherAwsAccount: bindOperation(
        rejectDomainTransferFromAnotherAwsAccountOperation(),
      ),
      /** This operation renews a domain for the specified number of years. The cost of renewing your domain is billed to your Amazon Web Services account. */
      renewDomain: bindOperation(renewDomainOperation()),
      /** For operations that require confirmation that the email address for the registrant contact is valid, such as registering a new domain, this operation resends the confirmation email to the current email address for the registrant contact. */
      resendContactReachabilityEmail: bindOperation(
        resendContactReachabilityEmailOperation(),
      ),
      /** Resend the form of authorization email for this operation. Success means AWS accepted the request. */
      resendOperationAuthorization: bindOperation(
        resendOperationAuthorizationOperation(),
      ),
      /** Restores a domain that has expired, or was deleted, before it becomes available for others to register. The cost of restoring your domain is billed to your Amazon Web Services account. */
      restoreDomain: bindOperation(restoreDomainOperation()),
      /** This operation returns the authorization code for the domain. To transfer a domain to another registrar, you provide this value to the new registrar. */
      retrieveDomainAuthCode: bindOperation(retrieveDomainAuthCodeOperation()),
      /** Transfers a domain from another registrar to Amazon Route 53. */
      transferDomain: bindOperation(transferDomainOperation()),
      /** Transfers a domain from the current Amazon Web Services account to another Amazon Web Services account. Note the following: */
      transferDomainToAnotherAwsAccount: bindOperation(
        transferDomainToAnotherAwsAccountOperation(),
      ),
      /** This operation updates the contact information for a particular domain. You must specify information for at least one contact: registrant, administrator, or technical. */
      updateDomainContact: bindOperation(updateDomainContactOperation()),
      /** This operation updates the specified domain contact's privacy setting. When privacy protection is enabled, your contact information is replaced with contact information for the registrar or with the phrase "REDACTED FOR PRIVACY", or "On behalf of owner." */
      updateDomainContactPrivacy: bindOperation(
        updateDomainContactPrivacyOperation(),
      ),
      /** This operation replaces the current set of name servers for the domain with the specified set of name servers. If you use Amazon Route 53 as your DNS service, specify the four name servers in the delegation set for the hosted zone for the domain. */
      updateDomainNameservers: bindOperation(
        updateDomainNameserversOperation(),
      ),
      /** This operation adds or updates tags for a specified domain. Success means AWS accepted the request. */
      updateTagsForDomain: bindOperation(updateTagsForDomainOperation()),
      /** Returns all the domain-related billing records for the current Amazon Web Services account for a specified period This call returns one page. Use viewBillingPages to read subsequent pages. */
      viewBilling: bindOperation(viewBillingOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDomainsPages: bindOperationPages(listDomainsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOperationsPages: bindOperationPages(
        listOperationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPricesPages: bindOperationPages(listPricesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      viewBillingPages: bindOperationPages(viewBillingOperationDefinition),
    };
  },
);
