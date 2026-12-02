import { AwsClient } from "@nomoss/aws";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import * as Schemas from "./schemas.js";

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

const route53DomainsErrors = {
  InvalidInput: {
    name: "InvalidInput",
    retryable: null,
    schema: Schemas.InvalidInput,
  },
  UnsupportedTLD: {
    name: "UnsupportedTLD",
    retryable: null,
    schema: Schemas.UnsupportedTLD,
  },
  DuplicateRequest: {
    name: "DuplicateRequest",
    retryable: null,
    schema: Schemas.DuplicateRequest,
  },
  OperationLimitExceeded: {
    name: "OperationLimitExceeded",
    retryable: null,
    schema: Schemas.OperationLimitExceeded,
  },
  TLDRulesViolation: {
    name: "TLDRulesViolation",
    retryable: null,
    schema: Schemas.TLDRulesViolation,
  },
};

const getDomainDetailOperation = {
  name: "GetDomainDetail",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Route53Domains_v20140515.GetDomainDetail",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.GetDomainDetailRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.GetDomainDetailRequest,
  output: Schemas.GetDomainDetailResponse,
  errors: [
    route53DomainsErrors.InvalidInput,
    route53DomainsErrors.UnsupportedTLD,
  ],
} as const;

const getOperationDetailOperation = {
  name: "GetOperationDetail",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Route53Domains_v20140515.GetOperationDetail",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.GetOperationDetailRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.GetOperationDetailRequest,
  output: Schemas.GetOperationDetailResponse,
  errors: [route53DomainsErrors.InvalidInput],
} as const;

const updateDomainNameserversOperation = {
  name: "UpdateDomainNameservers",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "Route53Domains_v20140515.UpdateDomainNameservers",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.UpdateDomainNameserversRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.UpdateDomainNameserversRequest,
  output: Schemas.UpdateDomainNameserversResponse,
  errors: [
    route53DomainsErrors.DuplicateRequest,
    route53DomainsErrors.InvalidInput,
    route53DomainsErrors.OperationLimitExceeded,
    route53DomainsErrors.TLDRulesViolation,
    route53DomainsErrors.UnsupportedTLD,
  ],
} as const;

/** The makeRoute53DomainsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeRoute53DomainsClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(route53DomainsService);
  return {
    /** This operation returns detailed information about a specified domain that is associated with the current Amazon Web Services account. Contact information for the domain is also returned as part of the output. */
    getDomainDetail: bindOperation(getDomainDetailOperation),
    /** This operation returns the current status of an operation that is not completed. */
    getOperationDetail: bindOperation(getOperationDetailOperation),
    /** This operation replaces the current set of name servers for the domain with the specified set of name servers. If you use Amazon Route 53 as your DNS service, specify the four name servers in the delegation set for the hosted zone for the domain. */
    updateDomainNameservers: bindOperation(updateDomainNameserversOperation),
  };
});
