import {
  CreatePortalProductResponseContent,
  CreatePortalResponseContent,
  CreateProductPageResponseContent,
  CreateProductRestEndpointPageResponseContent,
} from "@nomoss/aws-sdk/apigatewayv2/schemas";
import {
  FieldLevelEncryption,
  FieldLevelEncryptionProfile,
} from "@nomoss/aws-sdk/cloudfront/schemas";
import { GetMicrovmResponseContent } from "@nomoss/aws-sdk/lambda-microvms/schemas";
import {
  GetWebFunctionEndpointResponseContent,
  GetWebFunctionResponseContent,
  GetWebFunctionRevisionResponseContent,
} from "@nomoss/aws-sdk/lambda-web/schemas";
import { OperationId } from "@nomoss/aws-sdk/route-53-domains/schemas";
import { AwsAccountId } from "@nomoss/aws-sdk-core/model";
import { Struct } from "effect";
import {
  amplifyRequests,
  backendEnvironmentOutputs,
  jobSummary,
  webhookOutputs,
} from "../../../providers/aws/management/amplify/requests.js";
import { portalRequests } from "../../../providers/aws/management/apigatewayv2/portalRequests.js";
import { encryptionRequests } from "../../../providers/aws/management/cloudfront/encryptionRequests.js";
import { microvmRunRequest } from "../../../providers/aws/management/lambda/microvmRequests.js";
import { webFunctionRequests } from "../../../providers/aws/management/lambda/webFunctionRequests.js";
import { resourceRequest } from "../../../providers/aws/management/resourceRequest.js";
import { registeredDomain } from "../../../providers/aws/management/route53/registrationRequest.js";

const amplify = {
  primaryIdentifier: ["/properties/Arn"],
  taggable: false,
} as const;

/**
 * The sdkResources catalog supplies the identity and replacement rules
 * that the SDK omits from its operation schemas. A webhook can change
 * branches within its app. A change to a job or deployment starts a new
 * execution, so the stack needs separate names for the ID it submits
 * and the JobId it receives for subsequent reads.
 *
 * API Gateway addresses each page within its product. Moving a page
 * requires a new page ID, as does changing the REST operation it describes.
 *
 * @see ../../../refs/aws-api-models/models/amplify/service/2017-07-25/amplify-2017-07-25.json (UpdateWebhook, StartJob, StartDeployment and GetJob)
 * @see ../../../refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (CreateProductRestEndpointPage and UpdateProductRestEndpointPage)
 * @see ../../../refs/effect/packages/effect/src/Schema.ts (encodeKeys)
 * @see ../../../refs/effect/packages/effect/src/Struct.ts (assign)
 */
export const sdkResources = {
  "AWS::Route53Domains::RegisteredDomain": {
    input: registeredDomain,
    outputs: { OperationId, AccountId: AwsAccountId },
    createOnly: [],
    registry: {
      primaryIdentifier: ["/properties/AccountId", "/properties/DomainName"],
      writeOnlyProperties: [
        "/properties/ExpectedAccountId",
        "/properties/AdminContact",
        "/properties/RegistrantContact",
        "/properties/TechContact",
        "/properties/BillingContact",
      ],
      taggable: false,
    },
  },
  "AWS::CloudFront::FieldLevelEncryptionConfig": {
    input: encryptionRequests.config.from,
    outputs: Struct.pick(resourceRequest(FieldLevelEncryption).from.fields, [
      "Id",
      "LastModifiedTime",
    ]),
    createOnly: [],
    registry: { primaryIdentifier: ["/properties/Id"], taggable: false },
  },
  "AWS::CloudFront::FieldLevelEncryptionProfile": {
    input: encryptionRequests.profile.from,
    outputs: Struct.pick(
      resourceRequest(FieldLevelEncryptionProfile).from.fields,
      ["Id", "LastModifiedTime"],
    ),
    createOnly: [],
    registry: { primaryIdentifier: ["/properties/Id"], taggable: false },
  },
  "AWS::ApiGatewayV2::Portal": {
    input: portalRequests.portal.from,
    outputs: Struct.pick(
      resourceRequest(CreatePortalResponseContent).from.fields,
      ["PortalId", "PortalArn"],
    ),
    createOnly: [],
    registry: { primaryIdentifier: ["/properties/PortalId"], taggable: true },
  },
  "AWS::ApiGatewayV2::PortalProduct": {
    input: portalRequests.product.from,
    outputs: Struct.pick(
      resourceRequest(CreatePortalProductResponseContent).from.fields,
      ["PortalProductId", "PortalProductArn"],
    ),
    createOnly: [],
    registry: {
      primaryIdentifier: ["/properties/PortalProductId"],
      taggable: true,
    },
  },
  "AWS::ApiGatewayV2::ProductPage": {
    input: portalRequests.page.from,
    outputs: Struct.pick(
      resourceRequest(CreateProductPageResponseContent).from.fields,
      ["ProductPageId", "ProductPageArn"],
    ),
    createOnly: ["PortalProductId"],
    registry: {
      primaryIdentifier: ["/properties/ProductPageId"],
      taggable: false,
    },
  },
  "AWS::ApiGatewayV2::ProductRestEndpointPage": {
    input: portalRequests.restPage.from,
    outputs: Struct.pick(
      resourceRequest(CreateProductRestEndpointPageResponseContent).from.fields,
      ["ProductRestEndpointPageId", "ProductRestEndpointPageArn"],
    ),
    createOnly: ["PortalProductId", "RestEndpointIdentifier"],
    registry: {
      primaryIdentifier: ["/properties/ProductRestEndpointPageId"],
      taggable: false,
    },
  },
  "AWS::Amplify::BackendEnvironment": {
    input: amplifyRequests.backendEnvironment.from,
    outputs: Struct.pick(backendEnvironmentOutputs.from.fields, ["Arn"]),
    createOnly: "all",
    registry: Struct.assign(amplify, {
      replacementStrategy: "delete_then_create",
    }),
  },
  "AWS::Amplify::Webhook": {
    input: amplifyRequests.webhook.from,
    outputs: Struct.pick(webhookOutputs.from.fields, [
      "Arn",
      "WebhookId",
      "WebhookUrl",
    ]),
    createOnly: ["AppId"],
    registry: amplify,
  },
  "AWS::Amplify::Job": {
    input: amplifyRequests.job.from,
    outputs: Struct.omit(jobSummary.from.fields, ["CommitId"]),
    createOnly: "all",
    registry: amplify,
  },
  "AWS::Amplify::Deployment": {
    input: amplifyRequests.deployment.from,
    outputs: jobSummary.from.fields,
    createOnly: "all",
    registry: amplify,
  },
  "AWS::Lambda::Microvm": {
    input: microvmRunRequest.from,
    outputs: Struct.omit(
      resourceRequest(GetMicrovmResponseContent).from.fields,
      [
        "ImageVersion",
        "ExecutionRoleArn",
        "IdlePolicy",
        "MaximumDurationInSeconds",
        "IngressNetworkConnectors",
        "EgressNetworkConnectors",
      ],
    ),
    createOnly: "all",
    registry: { primaryIdentifier: ["/properties/MicrovmId"], taggable: false },
  },
  "AWS::Lambda::WebFunction": {
    input: webFunctionRequests.function.from,
    outputs: Struct.omit(
      resourceRequest(GetWebFunctionResponseContent).from.fields,
      ["FunctionName"],
    ),
    createOnly: ["FunctionName", "RevisionConfig", "EndpointConfig"],
    registry: {
      primaryIdentifier: ["/properties/FunctionArn"],
      taggable: true,
    },
  },
  "AWS::Lambda::WebFunctionRevision": {
    input: webFunctionRequests.revision.from,
    outputs: Struct.omit(
      resourceRequest(GetWebFunctionRevisionResponseContent).from.fields,
      ["Description", "KmsKeyArn", "BuildConfig", "ServiceConfig"],
    ),
    createOnly: "all",
    registry: {
      primaryIdentifier: ["/properties/RevisionArn"],
      taggable: false,
    },
  },
  "AWS::Lambda::WebFunctionEndpoint": {
    input: webFunctionRequests.endpoint.from,
    outputs: Struct.omit(
      resourceRequest(GetWebFunctionEndpointResponseContent).from.fields,
      [
        "EndpointName",
        "Description",
        "EndpointType",
        "AuthType",
        "AutoDeploymentMode",
        "RevisionWeights",
        "Regions",
        "ScalingConfig",
        "ThrottleConfig",
      ],
    ),
    createOnly: ["FunctionName", "EndpointName", "EndpointType", "Regions"],
    registry: {
      primaryIdentifier: ["/properties/EndpointArn"],
      taggable: false,
    },
  },
} as const;
