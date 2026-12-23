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
  ConflictException,
  CreateCredentialProviderPoolRequest,
  CreateCredentialProviderPoolResponseContent,
  CreateCredentialProviderRequest,
  CreateCredentialProviderResponseContent,
  DeleteCredentialProviderPoolRequest,
  DeleteCredentialProviderPoolResponseContent,
  DeleteCredentialProviderRequest,
  DeleteCredentialProviderResponseContent,
  GetCredentialProviderPoolRequest,
  GetCredentialProviderPoolResponseContent,
  GetCredentialProviderRequest,
  GetCredentialProviderResponseContent,
  InternalServerException,
  ListCredentialProviderPoolsRequest,
  ListCredentialProviderPoolsResponseContent,
  ListCredentialProvidersRequest,
  ListCredentialProvidersResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateCredentialProviderPoolRequest,
  UpdateCredentialProviderPoolResponseContent,
  UpdateCredentialProviderRequest,
  UpdateCredentialProviderResponseContent,
  ValidationException,
} from "./schemas.js";

export const credentialBrokerControlService: AwsServiceDefinition = {
  service: "com.amazonaws.credentialbrokercontrol#AWSTesseraControlPlane",
  version: "2026-09-30",
  protocol: "restJson1",
  signingName: "credentialbroker",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://credentialbroker-control.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://credentialbroker-control.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://credentialbroker-control.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://credentialbroker-control.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://credentialbroker-control.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://credentialbroker-control.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://credentialbroker-control-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://credentialbroker-control-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://credentialbroker-control-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://credentialbroker-control-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://credentialbroker-control-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://credentialbroker-control-fips.{region}.api.amazonwebservices.eu",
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

const credentialBrokerControlErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const credentialBrokerControlErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const credentialBrokerControlErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const credentialBrokerControlErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const credentialBrokerControlErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const credentialBrokerControlErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const credentialBrokerControlErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const createCredentialProviderOperation = () =>
  ({
    name: "CreateCredentialProvider",
    method: "POST",
    path: "/CreateCredentialProvider",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: CreateCredentialProviderRequest.mapFields(
        pick([
          "credentialProviderPoolIdentifier",
          "clientToken",
          "name",
          "providerConfigurationInput",
          "tags",
        ]),
      ),
    },
    input: CreateCredentialProviderRequest,
    output: CreateCredentialProviderResponseContent,
    errors: [
      credentialBrokerControlErrorAccessDeniedException,
      credentialBrokerControlErrorConflictException,
      credentialBrokerControlErrorInternalServerException,
      credentialBrokerControlErrorResourceNotFoundException,
      credentialBrokerControlErrorServiceQuotaExceededException,
      credentialBrokerControlErrorThrottlingException,
      credentialBrokerControlErrorValidationException,
    ],
  }) as const;

const createCredentialProviderPoolOperation = () =>
  ({
    name: "CreateCredentialProviderPool",
    method: "POST",
    path: "/CreateCredentialProviderPool",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: CreateCredentialProviderPoolRequest.mapFields(
        pick([
          "identityCenterConfiguration",
          "clientToken",
          "name",
          "encryptionConfiguration",
          "tags",
        ]),
      ),
    },
    input: CreateCredentialProviderPoolRequest,
    output: CreateCredentialProviderPoolResponseContent,
    errors: [
      credentialBrokerControlErrorAccessDeniedException,
      credentialBrokerControlErrorConflictException,
      credentialBrokerControlErrorInternalServerException,
      credentialBrokerControlErrorServiceQuotaExceededException,
      credentialBrokerControlErrorThrottlingException,
      credentialBrokerControlErrorValidationException,
    ],
  }) as const;

const deleteCredentialProviderOperation = () =>
  ({
    name: "DeleteCredentialProvider",
    method: "POST",
    path: "/DeleteCredentialProvider",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: DeleteCredentialProviderRequest.mapFields(
        pick([
          "credentialProviderPoolIdentifier",
          "credentialProviderIdentifier",
        ]),
      ),
    },
    input: DeleteCredentialProviderRequest,
    output: DeleteCredentialProviderResponseContent,
    errors: [
      credentialBrokerControlErrorAccessDeniedException,
      credentialBrokerControlErrorConflictException,
      credentialBrokerControlErrorInternalServerException,
      credentialBrokerControlErrorResourceNotFoundException,
      credentialBrokerControlErrorThrottlingException,
      credentialBrokerControlErrorValidationException,
    ],
  }) as const;

const deleteCredentialProviderPoolOperation = () =>
  ({
    name: "DeleteCredentialProviderPool",
    method: "POST",
    path: "/DeleteCredentialProviderPool",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: DeleteCredentialProviderPoolRequest.mapFields(
        pick(["credentialProviderPoolIdentifier"]),
      ),
    },
    input: DeleteCredentialProviderPoolRequest,
    output: DeleteCredentialProviderPoolResponseContent,
    errors: [
      credentialBrokerControlErrorAccessDeniedException,
      credentialBrokerControlErrorConflictException,
      credentialBrokerControlErrorInternalServerException,
      credentialBrokerControlErrorResourceNotFoundException,
      credentialBrokerControlErrorThrottlingException,
      credentialBrokerControlErrorValidationException,
    ],
  }) as const;

const getCredentialProviderOperation = () =>
  ({
    name: "GetCredentialProvider",
    method: "POST",
    path: "/GetCredentialProvider",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetCredentialProviderRequest.mapFields(
        pick([
          "credentialProviderPoolIdentifier",
          "credentialProviderIdentifier",
        ]),
      ),
    },
    input: GetCredentialProviderRequest,
    output: GetCredentialProviderResponseContent,
    errors: [
      credentialBrokerControlErrorAccessDeniedException,
      credentialBrokerControlErrorInternalServerException,
      credentialBrokerControlErrorResourceNotFoundException,
      credentialBrokerControlErrorThrottlingException,
      credentialBrokerControlErrorValidationException,
    ],
  }) as const;

const getCredentialProviderPoolOperation = () =>
  ({
    name: "GetCredentialProviderPool",
    method: "POST",
    path: "/GetCredentialProviderPool",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetCredentialProviderPoolRequest.mapFields(
        pick(["credentialProviderPoolIdentifier"]),
      ),
    },
    input: GetCredentialProviderPoolRequest,
    output: GetCredentialProviderPoolResponseContent,
    errors: [
      credentialBrokerControlErrorAccessDeniedException,
      credentialBrokerControlErrorInternalServerException,
      credentialBrokerControlErrorResourceNotFoundException,
      credentialBrokerControlErrorThrottlingException,
      credentialBrokerControlErrorValidationException,
    ],
  }) as const;

const listCredentialProviderPoolsOperation = () =>
  ({
    name: "ListCredentialProviderPools",
    method: "POST",
    path: "/ListCredentialProviderPools",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListCredentialProviderPoolsRequest.mapFields(
        pick(["nameContains", "nextToken", "maxResults"]),
      ),
    },
    input: ListCredentialProviderPoolsRequest,
    output: ListCredentialProviderPoolsResponseContent,
    errors: [
      credentialBrokerControlErrorAccessDeniedException,
      credentialBrokerControlErrorInternalServerException,
      credentialBrokerControlErrorThrottlingException,
      credentialBrokerControlErrorValidationException,
    ],
  }) as const;

const listCredentialProvidersOperation = () =>
  ({
    name: "ListCredentialProviders",
    method: "POST",
    path: "/ListCredentialProviders",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListCredentialProvidersRequest.mapFields(
        pick([
          "nameContains",
          "credentialProviderPoolIdentifier",
          "maxResults",
          "nextToken",
          "providerTypes",
        ]),
      ),
    },
    input: ListCredentialProvidersRequest,
    output: ListCredentialProvidersResponseContent,
    errors: [
      credentialBrokerControlErrorAccessDeniedException,
      credentialBrokerControlErrorInternalServerException,
      credentialBrokerControlErrorResourceNotFoundException,
      credentialBrokerControlErrorThrottlingException,
      credentialBrokerControlErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/ListTagsForResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
    errors: [
      credentialBrokerControlErrorAccessDeniedException,
      credentialBrokerControlErrorInternalServerException,
      credentialBrokerControlErrorResourceNotFoundException,
      credentialBrokerControlErrorThrottlingException,
      credentialBrokerControlErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/TagResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: TagResourceRequest.mapFields(pick(["resourceArn", "tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
    errors: [
      credentialBrokerControlErrorAccessDeniedException,
      credentialBrokerControlErrorInternalServerException,
      credentialBrokerControlErrorResourceNotFoundException,
      credentialBrokerControlErrorThrottlingException,
      credentialBrokerControlErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/UntagResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UntagResourceRequest.mapFields(pick(["tagKeys", "resourceArn"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
    errors: [
      credentialBrokerControlErrorAccessDeniedException,
      credentialBrokerControlErrorInternalServerException,
      credentialBrokerControlErrorResourceNotFoundException,
      credentialBrokerControlErrorThrottlingException,
      credentialBrokerControlErrorValidationException,
    ],
  }) as const;

const updateCredentialProviderOperation = () =>
  ({
    name: "UpdateCredentialProvider",
    method: "POST",
    path: "/UpdateCredentialProvider",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: UpdateCredentialProviderRequest.mapFields(
        pick([
          "credentialProviderPoolIdentifier",
          "name",
          "providerConfigurationInput",
          "credentialProviderIdentifier",
        ]),
      ),
    },
    input: UpdateCredentialProviderRequest,
    output: UpdateCredentialProviderResponseContent,
    errors: [
      credentialBrokerControlErrorAccessDeniedException,
      credentialBrokerControlErrorConflictException,
      credentialBrokerControlErrorInternalServerException,
      credentialBrokerControlErrorResourceNotFoundException,
      credentialBrokerControlErrorThrottlingException,
      credentialBrokerControlErrorValidationException,
    ],
  }) as const;

const updateCredentialProviderPoolOperation = () =>
  ({
    name: "UpdateCredentialProviderPool",
    method: "POST",
    path: "/UpdateCredentialProviderPool",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: UpdateCredentialProviderPoolRequest.mapFields(
        pick([
          "credentialProviderPoolIdentifier",
          "identityCenterUpdate",
          "name",
          "encryptionConfiguration",
        ]),
      ),
    },
    input: UpdateCredentialProviderPoolRequest,
    output: UpdateCredentialProviderPoolResponseContent,
    errors: [
      credentialBrokerControlErrorAccessDeniedException,
      credentialBrokerControlErrorConflictException,
      credentialBrokerControlErrorInternalServerException,
      credentialBrokerControlErrorResourceNotFoundException,
      credentialBrokerControlErrorServiceQuotaExceededException,
      credentialBrokerControlErrorThrottlingException,
      credentialBrokerControlErrorValidationException,
    ],
  }) as const;

/** Creates a CredentialProvider under a parent CredentialProviderPool. The provider type is determined by which member of providerConfigurationInput you set: oauthConfiguration creates an OAUTH provider, apiKeyConfiguration an API_KEY provider. Set exactly one. The operation always returns 202 Accepted. */
export const makeCreateCredentialProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(credentialBrokerControlService)(
      createCredentialProviderOperation(),
    ),
  );

/** Creates a CredentialProviderPool. The customer provides the pool name; the service generates the pool id and ARN. */
export const makeCreateCredentialProviderPool = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(credentialBrokerControlService)(
      createCredentialProviderPoolOperation(),
    ),
  );

/** Accepts an asynchronous request to delete a CredentialProvider of any provider type. */
export const makeDeleteCredentialProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(credentialBrokerControlService)(
      deleteCredentialProviderOperation(),
    ),
  );

/** Deletes a CredentialProviderPool. Deletion is asynchronous; the pool transitions to DELETING. */
export const makeDeleteCredentialProviderPool = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(credentialBrokerControlService)(
      deleteCredentialProviderPoolOperation(),
    ),
  );

/** Retrieves a CredentialProvider of any provider type. Credential material is never returned: the response reports the Amazon Resource Name of the secret holding each credential, not its value. Nor does the response include the provider's tags; call ListTagsForResource for those. */
export const makeGetCredentialProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(credentialBrokerControlService)(
      getCredentialProviderOperation(),
    ),
  );

/** Retrieves a CredentialProviderPool by identifier. The response does not include the pool's tags; call ListTagsForResource for those. */
export const makeGetCredentialProviderPool = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(credentialBrokerControlService)(
      getCredentialProviderPoolOperation(),
    ),
  );

/** Lists the CredentialProviderPools in your account, optionally filtered by name substring. Each entry is a summary that omits the pool's encryption and IAM Identity Center configuration; call GetCredentialProviderPool for a single pool's full detail. This call returns one page. Use listCredentialProviderPoolsPages to read subsequent pages. */
export const makeListCredentialProviderPools = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(credentialBrokerControlService)(
      listCredentialProviderPoolsOperation(),
    ),
  );

/** Lists the CredentialProviders in a pool, optionally filtered by name substring and provider type. Each entry is a summary that omits the provider's type-specific configuration; call GetCredentialProvider for a single provider's full detail. This call returns one page. Use listCredentialProvidersPages to read subsequent pages. */
export const makeListCredentialProviders = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(credentialBrokerControlService)(
      listCredentialProvidersOperation(),
    ),
  );

/** Lists the tags attached to a credential provider pool or a credential provider. Returns an empty map when the resource has no tags. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(credentialBrokerControlService)(
      listTagsForResourceOperation(),
    ),
  );

/** Adds or replaces tags on a credential provider pool or a credential provider. A key that is already present on the resource has its value overwritten; keys that are not named are left alone. Takes effect immediately. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(credentialBrokerControlService)(tagResourceOperation()),
  );

/** Removes tags from a credential provider pool or a credential provider. Keys that are not present on the resource are ignored, so removing the same keys twice succeeds. Takes effect immediately. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(credentialBrokerControlService)(untagResourceOperation()),
  );

/** Updates a CredentialProvider asynchronously. Supply only the fields to change; omitted fields are left unchanged (partial update). The configuration member you set must match the provider's existing type — an update cannot change the provider type. */
export const makeUpdateCredentialProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(credentialBrokerControlService)(
      updateCredentialProviderOperation(),
    ),
  );

/** Updates a CredentialProviderPool. Partial update, only provided fields are modified; omitted fields are left unchanged. */
export const makeUpdateCredentialProviderPool = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(credentialBrokerControlService)(
      updateCredentialProviderPoolOperation(),
    ),
  );

/** The makeCredentialBrokerControlClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCredentialBrokerControlClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(credentialBrokerControlService);
    const bindOperationPages = aws.bindOperationPages(
      credentialBrokerControlService,
    );
    const listCredentialProviderPoolsOperationDefinition =
      listCredentialProviderPoolsOperation();
    const listCredentialProvidersOperationDefinition =
      listCredentialProvidersOperation();
    return {
      /** Creates a CredentialProvider under a parent CredentialProviderPool. The provider type is determined by which member of providerConfigurationInput you set: oauthConfiguration creates an OAUTH provider, apiKeyConfiguration an API_KEY provider. Set exactly one. The operation always returns 202 Accepted. */
      createCredentialProvider: bindOperation(
        createCredentialProviderOperation(),
      ),
      /** Creates a CredentialProviderPool. The customer provides the pool name; the service generates the pool id and ARN. */
      createCredentialProviderPool: bindOperation(
        createCredentialProviderPoolOperation(),
      ),
      /** Accepts an asynchronous request to delete a CredentialProvider of any provider type. */
      deleteCredentialProvider: bindOperation(
        deleteCredentialProviderOperation(),
      ),
      /** Deletes a CredentialProviderPool. Deletion is asynchronous; the pool transitions to DELETING. */
      deleteCredentialProviderPool: bindOperation(
        deleteCredentialProviderPoolOperation(),
      ),
      /** Retrieves a CredentialProvider of any provider type. Credential material is never returned: the response reports the Amazon Resource Name of the secret holding each credential, not its value. Nor does the response include the provider's tags; call ListTagsForResource for those. */
      getCredentialProvider: bindOperation(getCredentialProviderOperation()),
      /** Retrieves a CredentialProviderPool by identifier. The response does not include the pool's tags; call ListTagsForResource for those. */
      getCredentialProviderPool: bindOperation(
        getCredentialProviderPoolOperation(),
      ),
      /** Lists the CredentialProviderPools in your account, optionally filtered by name substring. Each entry is a summary that omits the pool's encryption and IAM Identity Center configuration; call GetCredentialProviderPool for a single pool's full detail. This call returns one page. Use listCredentialProviderPoolsPages to read subsequent pages. */
      listCredentialProviderPools: bindOperation(
        listCredentialProviderPoolsOperationDefinition,
      ),
      /** Lists the CredentialProviders in a pool, optionally filtered by name substring and provider type. Each entry is a summary that omits the provider's type-specific configuration; call GetCredentialProvider for a single provider's full detail. This call returns one page. Use listCredentialProvidersPages to read subsequent pages. */
      listCredentialProviders: bindOperation(
        listCredentialProvidersOperationDefinition,
      ),
      /** Lists the tags attached to a credential provider pool or a credential provider. Returns an empty map when the resource has no tags. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Adds or replaces tags on a credential provider pool or a credential provider. A key that is already present on the resource has its value overwritten; keys that are not named are left alone. Takes effect immediately. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from a credential provider pool or a credential provider. Keys that are not present on the resource are ignored, so removing the same keys twice succeeds. Takes effect immediately. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a CredentialProvider asynchronously. Supply only the fields to change; omitted fields are left unchanged (partial update). The configuration member you set must match the provider's existing type — an update cannot change the provider type. */
      updateCredentialProvider: bindOperation(
        updateCredentialProviderOperation(),
      ),
      /** Updates a CredentialProviderPool. Partial update, only provided fields are modified; omitted fields are left unchanged. */
      updateCredentialProviderPool: bindOperation(
        updateCredentialProviderPoolOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCredentialProviderPoolsPages: bindOperationPages(
        listCredentialProviderPoolsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCredentialProvidersPages: bindOperationPages(
        listCredentialProvidersOperationDefinition,
      ),
    };
  },
);
