// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  Json as Schema_Json,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

export const CloneBackendRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppId: Schema_String,
    BackendEnvironmentName: Schema_String,
    targetEnvironmentName: Schema_String,
  }),
);

export type CloneBackendRequest = typeof CloneBackendRequest.Type;

export const CloneBackendResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      backendEnvironmentName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      error: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      jobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      operation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CloneBackendResponseContent =
  typeof CloneBackendResponseContent.Type;

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type BadRequestException = typeof BadRequestException.Type;

export const GatewayTimeoutException = BadRequestException;

export type GatewayTimeoutException = typeof GatewayTimeoutException.Type;

export const NotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type NotFoundException = typeof NotFoundException.Type;

export const TooManyRequestsException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    limitType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const CreateBackendResponseContent = CloneBackendResponseContent;

export type CreateBackendResponseContent =
  typeof CreateBackendResponseContent.Type;

export const CreateBackendAPIResponseContent = CloneBackendResponseContent;

export type CreateBackendAPIResponseContent =
  typeof CreateBackendAPIResponseContent.Type;

export const CreateBackendAuthResponseContent = CloneBackendResponseContent;

export type CreateBackendAuthResponseContent =
  typeof CreateBackendAuthResponseContent.Type;

export const CreateBackendConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppId: Schema_String,
    backendManagerAppId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }),
);

export type CreateBackendConfigRequest = typeof CreateBackendConfigRequest.Type;

export const CreateBackendConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      backendEnvironmentName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      jobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateBackendConfigResponseContent =
  typeof CreateBackendConfigResponseContent.Type;

export const CreateBackendStorageResponseContent =
  CreateBackendConfigResponseContent;

export type CreateBackendStorageResponseContent =
  typeof CreateBackendStorageResponseContent.Type;

export const CreateTokenRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppId: Schema_String,
  }),
);

export type CreateTokenRequest = typeof CreateTokenRequest.Type;

export const CreateTokenResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    challengeCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sessionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ttl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateTokenResponseContent = typeof CreateTokenResponseContent.Type;

export const DeleteBackendRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppId: Schema_String,
    BackendEnvironmentName: Schema_String,
  }),
);

export type DeleteBackendRequest = typeof DeleteBackendRequest.Type;

export const DeleteBackendResponseContent = CloneBackendResponseContent;

export type DeleteBackendResponseContent =
  typeof DeleteBackendResponseContent.Type;

export const DeleteBackendAPIResponseContent = CloneBackendResponseContent;

export type DeleteBackendAPIResponseContent =
  typeof DeleteBackendAPIResponseContent.Type;

export const DeleteBackendAuthRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppId: Schema_String,
    BackendEnvironmentName: Schema_String,
    resourceName: Schema_String,
  }),
);

export type DeleteBackendAuthRequest = typeof DeleteBackendAuthRequest.Type;

export const DeleteBackendAuthResponseContent = CloneBackendResponseContent;

export type DeleteBackendAuthResponseContent =
  typeof DeleteBackendAuthResponseContent.Type;

export const DeleteBackendStorageResponseContent =
  CreateBackendConfigResponseContent;

export type DeleteBackendStorageResponseContent =
  typeof DeleteBackendStorageResponseContent.Type;

export const DeleteTokenRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppId: Schema_String,
    SessionId: Schema_String,
  }),
);

export type DeleteTokenRequest = typeof DeleteTokenRequest.Type;

export const DeleteTokenResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    isSuccess: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type DeleteTokenResponseContent = typeof DeleteTokenResponseContent.Type;

export const GenerateBackendAPIModelsRequest = DeleteBackendAuthRequest;

export type GenerateBackendAPIModelsRequest =
  typeof GenerateBackendAPIModelsRequest.Type;

export const GenerateBackendAPIModelsResponseContent =
  CloneBackendResponseContent;

export type GenerateBackendAPIModelsResponseContent =
  typeof GenerateBackendAPIModelsResponseContent.Type;

export const GetBackendRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppId: Schema_String,
    backendEnvironmentName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }),
);

export type GetBackendRequest = typeof GetBackendRequest.Type;

export const GetBackendResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    amplifyFeatureFlags: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    amplifyMetaConfig: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    appId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    appName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    backendEnvironmentList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    backendEnvironmentName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    error: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetBackendResponseContent = typeof GetBackendResponseContent.Type;

export const GetBackendAPIModelsRequest = DeleteBackendAuthRequest;

export type GetBackendAPIModelsRequest = typeof GetBackendAPIModelsRequest.Type;

export const GetBackendAuthRequest = DeleteBackendAuthRequest;

export type GetBackendAuthRequest = typeof GetBackendAuthRequest.Type;

export const GetBackendJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppId: Schema_String,
    BackendEnvironmentName: Schema_String,
    JobId: Schema_String,
  }),
);

export type GetBackendJobRequest = typeof GetBackendJobRequest.Type;

export const GetBackendJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      backendEnvironmentName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      createTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      error: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      jobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      operation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      updateTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetBackendJobResponseContent =
  typeof GetBackendJobResponseContent.Type;

export const GetBackendStorageRequest = DeleteBackendAuthRequest;

export type GetBackendStorageRequest = typeof GetBackendStorageRequest.Type;

export const GetTokenRequest = DeleteTokenRequest;

export type GetTokenRequest = typeof GetTokenRequest.Type;

export const GetTokenResponseContent = CreateTokenResponseContent;

export type GetTokenResponseContent = typeof GetTokenResponseContent.Type;

export const ImportBackendAuthRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppId: Schema_String,
    BackendEnvironmentName: Schema_String,
    identityPoolId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    nativeClientId: Schema_String,
    userPoolId: Schema_String,
    webClientId: Schema_String,
  }),
);

export type ImportBackendAuthRequest = typeof ImportBackendAuthRequest.Type;

export const ImportBackendAuthResponseContent = CloneBackendResponseContent;

export type ImportBackendAuthResponseContent =
  typeof ImportBackendAuthResponseContent.Type;

export const ImportBackendStorageResponseContent =
  CreateBackendConfigResponseContent;

export type ImportBackendStorageResponseContent =
  typeof ImportBackendStorageResponseContent.Type;

export const ListBackendJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppId: Schema_String,
    BackendEnvironmentName: Schema_String,
    jobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    operation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListBackendJobsRequest = typeof ListBackendJobsRequest.Type;

export const ListS3BucketsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListS3BucketsRequest = typeof ListS3BucketsRequest.Type;

export const RemoveAllBackendsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppId: Schema_String,
    cleanAmplifyApp: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type RemoveAllBackendsRequest = typeof RemoveAllBackendsRequest.Type;

export const RemoveAllBackendsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      error: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      jobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      operation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type RemoveAllBackendsResponseContent =
  typeof RemoveAllBackendsResponseContent.Type;

export const RemoveBackendConfigRequest = CreateTokenRequest;

export type RemoveBackendConfigRequest = typeof RemoveBackendConfigRequest.Type;

export const RemoveBackendConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      error: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type RemoveBackendConfigResponseContent =
  typeof RemoveBackendConfigResponseContent.Type;

export const UpdateBackendAPIResponseContent = CloneBackendResponseContent;

export type UpdateBackendAPIResponseContent =
  typeof UpdateBackendAPIResponseContent.Type;

export const UpdateBackendAuthResponseContent = CloneBackendResponseContent;

export type UpdateBackendAuthResponseContent =
  typeof UpdateBackendAuthResponseContent.Type;

export const UpdateBackendJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppId: Schema_String,
    BackendEnvironmentName: Schema_String,
    JobId: Schema_String,
    operation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateBackendJobRequest = typeof UpdateBackendJobRequest.Type;

export const UpdateBackendJobResponseContent = GetBackendJobResponseContent;

export type UpdateBackendJobResponseContent =
  typeof UpdateBackendJobResponseContent.Type;

export const UpdateBackendStorageResponseContent =
  CreateBackendConfigResponseContent;

export type UpdateBackendStorageResponseContent =
  typeof UpdateBackendStorageResponseContent.Type;

export const ResourceConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "ResourceConfig" }),
);

export type ResourceConfig = typeof ResourceConfig.Type;

export const ServiceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServiceName" }),
);

export type ServiceName = typeof ServiceName.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const BackendJobRespObj = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String,
    backendEnvironmentName: Schema_String,
    createTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    error: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    jobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    operation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    updateTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BackendJobRespObj" }),
);

export type BackendJobRespObj = typeof BackendJobRespObj.Type;

export const S3BucketInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    creationDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "S3BucketInfo" }),
);

export type S3BucketInfo = typeof S3BucketInfo.Type;

export const LoginAuthConfigReqObj = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    aws_cognito_identity_pool_id: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    aws_cognito_region: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    aws_user_pools_id: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    aws_user_pools_web_client_id: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "LoginAuthConfigReqObj" }),
);

export type LoginAuthConfigReqObj = typeof LoginAuthConfigReqObj.Type;

export const AuthResources = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthResources" }),
);

export type AuthResources = typeof AuthResources.Type;

export const CreateBackendAuthIdentityPoolConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      identityPoolName: Schema_String,
      unauthenticatedLogin: Schema_Boolean,
    }).annotate({ identifier: "CreateBackendAuthIdentityPoolConfig" }),
  );

export type CreateBackendAuthIdentityPoolConfig =
  typeof CreateBackendAuthIdentityPoolConfig.Type;

export const Service = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Service" }),
);

export type Service = typeof Service.Type;

export const UpdateBackendAuthIdentityPoolConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      unauthenticatedLogin: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "UpdateBackendAuthIdentityPoolConfig" }),
  );

export type UpdateBackendAuthIdentityPoolConfig =
  typeof UpdateBackendAuthIdentityPoolConfig.Type;

export const Mode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mode" }),
);

export type Mode = typeof Mode.Type;

export const BackendAPIAppSyncAuthSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      cognitoUserPoolId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      expirationTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      openIDAuthTTL: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      openIDClientId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      openIDIatTTL: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      openIDIssueURL: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      openIDProviderName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "BackendAPIAppSyncAuthSettings" }),
);

export type BackendAPIAppSyncAuthSettings =
  typeof BackendAPIAppSyncAuthSettings.Type;

export const ResolutionStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResolutionStrategy" }),
);

export type ResolutionStrategy = typeof ResolutionStrategy.Type;

export const RequiredSignUpAttributesElement = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "RequiredSignUpAttributesElement" }),
);

export type RequiredSignUpAttributesElement =
  typeof RequiredSignUpAttributesElement.Type;

export const SignInMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SignInMethod" }),
);

export type SignInMethod = typeof SignInMethod.Type;

export const AuthenticatedElement = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthenticatedElement" }),
);

export type AuthenticatedElement = typeof AuthenticatedElement.Type;

export const UnAuthenticatedElement = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UnAuthenticatedElement" }),
);

export type UnAuthenticatedElement = typeof UnAuthenticatedElement.Type;

export const DeliveryMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeliveryMethod" }),
);

export type DeliveryMethod = typeof DeliveryMethod.Type;

export const EmailSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    emailMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    emailSubject: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EmailSettings", format: "password" }),
);

export type EmailSettings = typeof EmailSettings.Type;

export const SmsSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    smsMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SmsSettings", format: "password" }),
);

export type SmsSettings = typeof SmsSettings.Type;

export const MFAMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MFAMode" }),
);

export type MFAMode = typeof MFAMode.Type;

export const OAuthGrantType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OAuthGrantType" }),
);

export type OAuthGrantType = typeof OAuthGrantType.Type;

export const OAuthScopesElement = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OAuthScopesElement" }),
);

export type OAuthScopesElement = typeof OAuthScopesElement.Type;

export const AdditionalConstraintsElement = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AdditionalConstraintsElement" }),
);

export type AdditionalConstraintsElement =
  typeof AdditionalConstraintsElement.Type;

export const MfaTypesElement = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MfaTypesElement" }),
);

export type MfaTypesElement = typeof MfaTypesElement.Type;

export const BackendAuthSocialProviderConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      client_id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      client_secret: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({
      identifier: "BackendAuthSocialProviderConfig",
      format: "password",
    }),
);

export type BackendAuthSocialProviderConfig =
  typeof BackendAuthSocialProviderConfig.Type;

export const BackendAuthAppleProviderConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      client_id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      key_id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      private_key: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      team_id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({
      identifier: "BackendAuthAppleProviderConfig",
      format: "password",
    }),
);

export type BackendAuthAppleProviderConfig =
  typeof BackendAuthAppleProviderConfig.Type;

export const CreateBackendRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String,
    appName: Schema_String,
    backendEnvironmentName: Schema_String,
    resourceConfig: Schema_optionalKey(optionalRestJsonMember(ResourceConfig)),
    resourceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateBackendRequest = typeof CreateBackendRequest.Type;

export const DeleteBackendStorageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AppId: Schema_String,
      BackendEnvironmentName: Schema_String,
      resourceName: Schema_String,
      serviceName: ServiceName,
    }),
);

export type DeleteBackendStorageRequest =
  typeof DeleteBackendStorageRequest.Type;

export const ImportBackendStorageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AppId: Schema_String,
      BackendEnvironmentName: Schema_String,
      bucketName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      serviceName: ServiceName,
    }),
);

export type ImportBackendStorageRequest =
  typeof ImportBackendStorageRequest.Type;

export const GetBackendAPIModelsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      models: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: Schema_optionalKey(optionalRestJsonMember(Status)),
      modelIntrospectionSchema: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type GetBackendAPIModelsResponseContent =
  typeof GetBackendAPIModelsResponseContent.Type;

export const ListBackendJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BackendJobRespObj)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListBackendJobsResponseContent =
  typeof ListBackendJobsResponseContent.Type;

export const ListS3BucketsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      buckets: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(S3BucketInfo)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListS3BucketsResponseContent =
  typeof ListS3BucketsResponseContent.Type;

export const UpdateBackendConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppId: Schema_String,
    loginAuthConfig: Schema_optionalKey(
      optionalRestJsonMember(LoginAuthConfigReqObj),
    ),
  }),
);

export type UpdateBackendConfigRequest = typeof UpdateBackendConfigRequest.Type;

export const UpdateBackendConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      backendManagerAppId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      error: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      loginAuthConfig: Schema_optionalKey(
        optionalRestJsonMember(LoginAuthConfigReqObj),
      ),
    }),
  );

export type UpdateBackendConfigResponseContent =
  typeof UpdateBackendConfigResponseContent.Type;

export const BackendAPIAuthType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mode: Schema_optionalKey(optionalRestJsonMember(Mode)),
    settings: Schema_optionalKey(
      optionalRestJsonMember(BackendAPIAppSyncAuthSettings),
    ),
  }).annotate({ identifier: "BackendAPIAuthType" }),
);

export type BackendAPIAuthType = typeof BackendAPIAuthType.Type;

export const BackendAPIConflictResolution = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      resolutionStrategy: Schema_optionalKey(
        optionalRestJsonMember(ResolutionStrategy),
      ),
    }).annotate({ identifier: "BackendAPIConflictResolution" }),
);

export type BackendAPIConflictResolution =
  typeof BackendAPIConflictResolution.Type;

export const BackendStoragePermissions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    authenticated: Schema_Array(AuthenticatedElement),
    unAuthenticated: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(UnAuthenticatedElement)),
    ),
  }).annotate({ identifier: "BackendStoragePermissions" }),
);

export type BackendStoragePermissions = typeof BackendStoragePermissions.Type;

export const CreateBackendAuthForgotPasswordConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      deliveryMethod: DeliveryMethod,
      emailSettings: Schema_optionalKey(optionalRestJsonMember(EmailSettings)),
      smsSettings: Schema_optionalKey(optionalRestJsonMember(SmsSettings)),
    }).annotate({ identifier: "CreateBackendAuthForgotPasswordConfig" }),
  );

export type CreateBackendAuthForgotPasswordConfig =
  typeof CreateBackendAuthForgotPasswordConfig.Type;

export const CreateBackendAuthVerificationMessageConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      deliveryMethod: DeliveryMethod,
      emailSettings: Schema_optionalKey(optionalRestJsonMember(EmailSettings)),
      smsSettings: Schema_optionalKey(optionalRestJsonMember(SmsSettings)),
    }).annotate({ identifier: "CreateBackendAuthVerificationMessageConfig" }),
  );

export type CreateBackendAuthVerificationMessageConfig =
  typeof CreateBackendAuthVerificationMessageConfig.Type;

export const UpdateBackendAuthForgotPasswordConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      deliveryMethod: Schema_optionalKey(
        optionalRestJsonMember(DeliveryMethod),
      ),
      emailSettings: Schema_optionalKey(optionalRestJsonMember(EmailSettings)),
      smsSettings: Schema_optionalKey(optionalRestJsonMember(SmsSettings)),
    }).annotate({ identifier: "UpdateBackendAuthForgotPasswordConfig" }),
  );

export type UpdateBackendAuthForgotPasswordConfig =
  typeof UpdateBackendAuthForgotPasswordConfig.Type;

export const UpdateBackendAuthVerificationMessageConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      deliveryMethod: DeliveryMethod,
      emailSettings: Schema_optionalKey(optionalRestJsonMember(EmailSettings)),
      smsSettings: Schema_optionalKey(optionalRestJsonMember(SmsSettings)),
    }).annotate({ identifier: "UpdateBackendAuthVerificationMessageConfig" }),
  );

export type UpdateBackendAuthVerificationMessageConfig =
  typeof UpdateBackendAuthVerificationMessageConfig.Type;

export const CreateBackendAuthPasswordPolicyConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      additionalConstraints: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AdditionalConstraintsElement)),
      ),
      minimumLength: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "CreateBackendAuthPasswordPolicyConfig" }),
  );

export type CreateBackendAuthPasswordPolicyConfig =
  typeof CreateBackendAuthPasswordPolicyConfig.Type;

export const UpdateBackendAuthPasswordPolicyConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      additionalConstraints: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AdditionalConstraintsElement)),
      ),
      minimumLength: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "UpdateBackendAuthPasswordPolicyConfig" }),
  );

export type UpdateBackendAuthPasswordPolicyConfig =
  typeof UpdateBackendAuthPasswordPolicyConfig.Type;

export const Settings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mfaTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MfaTypesElement)),
    ),
    smsMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Settings" }),
);

export type Settings = typeof Settings.Type;

export const SocialProviderSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Facebook: Schema_optionalKey(
      optionalRestJsonMember(BackendAuthSocialProviderConfig),
    ),
    Google: Schema_optionalKey(
      optionalRestJsonMember(BackendAuthSocialProviderConfig),
    ),
    LoginWithAmazon: Schema_optionalKey(
      optionalRestJsonMember(BackendAuthSocialProviderConfig),
    ),
    SignInWithApple: Schema_optionalKey(
      optionalRestJsonMember(BackendAuthAppleProviderConfig),
    ),
  }).annotate({ identifier: "SocialProviderSettings" }),
);

export type SocialProviderSettings = typeof SocialProviderSettings.Type;

export const BackendAPIResourceConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    additionalAuthTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(BackendAPIAuthType)),
    ),
    apiName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    conflictResolution: Schema_optionalKey(
      optionalRestJsonMember(BackendAPIConflictResolution),
    ),
    defaultAuthType: Schema_optionalKey(
      optionalRestJsonMember(BackendAPIAuthType),
    ),
    service: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    transformSchema: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BackendAPIResourceConfig" }),
);

export type BackendAPIResourceConfig = typeof BackendAPIResourceConfig.Type;

export const CreateBackendStorageResourceConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      bucketName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      permissions: BackendStoragePermissions,
      serviceName: ServiceName,
    }).annotate({ identifier: "CreateBackendStorageResourceConfig" }),
  );

export type CreateBackendStorageResourceConfig =
  typeof CreateBackendStorageResourceConfig.Type;

export const GetBackendStorageResourceConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      bucketName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      imported: Schema_Boolean,
      permissions: Schema_optionalKey(
        optionalRestJsonMember(BackendStoragePermissions),
      ),
      serviceName: ServiceName,
    }).annotate({ identifier: "GetBackendStorageResourceConfig" }),
);

export type GetBackendStorageResourceConfig =
  typeof GetBackendStorageResourceConfig.Type;

export const UpdateBackendStorageResourceConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      permissions: BackendStoragePermissions,
      serviceName: ServiceName,
    }).annotate({ identifier: "UpdateBackendStorageResourceConfig" }),
  );

export type UpdateBackendStorageResourceConfig =
  typeof UpdateBackendStorageResourceConfig.Type;

export const CreateBackendAuthMFAConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MFAMode: MFAMode,
    settings: Schema_optionalKey(optionalRestJsonMember(Settings)),
  }).annotate({ identifier: "CreateBackendAuthMFAConfig" }),
);

export type CreateBackendAuthMFAConfig = typeof CreateBackendAuthMFAConfig.Type;

export const UpdateBackendAuthMFAConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MFAMode: Schema_optionalKey(optionalRestJsonMember(MFAMode)),
    settings: Schema_optionalKey(optionalRestJsonMember(Settings)),
  }).annotate({ identifier: "UpdateBackendAuthMFAConfig" }),
);

export type UpdateBackendAuthMFAConfig = typeof UpdateBackendAuthMFAConfig.Type;

export const CreateBackendAuthOAuthConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      domainPrefix: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      oAuthGrantType: OAuthGrantType,
      oAuthScopes: Schema_Array(OAuthScopesElement),
      redirectSignInURIs: Schema_Array(Schema_String),
      redirectSignOutURIs: Schema_Array(Schema_String),
      socialProviderSettings: Schema_optionalKey(
        optionalRestJsonMember(SocialProviderSettings),
      ),
    }).annotate({ identifier: "CreateBackendAuthOAuthConfig" }),
);

export type CreateBackendAuthOAuthConfig =
  typeof CreateBackendAuthOAuthConfig.Type;

export const UpdateBackendAuthOAuthConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      domainPrefix: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      oAuthGrantType: Schema_optionalKey(
        optionalRestJsonMember(OAuthGrantType),
      ),
      oAuthScopes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(OAuthScopesElement)),
      ),
      redirectSignInURIs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      redirectSignOutURIs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      socialProviderSettings: Schema_optionalKey(
        optionalRestJsonMember(SocialProviderSettings),
      ),
    }).annotate({ identifier: "UpdateBackendAuthOAuthConfig" }),
);

export type UpdateBackendAuthOAuthConfig =
  typeof UpdateBackendAuthOAuthConfig.Type;

export const CreateBackendAPIRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppId: Schema_String,
    backendEnvironmentName: Schema_String,
    resourceConfig: BackendAPIResourceConfig,
    resourceName: Schema_String,
  }),
);

export type CreateBackendAPIRequest = typeof CreateBackendAPIRequest.Type;

export const DeleteBackendAPIRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppId: Schema_String,
    BackendEnvironmentName: Schema_String,
    resourceConfig: Schema_optionalKey(
      optionalRestJsonMember(BackendAPIResourceConfig),
    ),
    resourceName: Schema_String,
  }),
);

export type DeleteBackendAPIRequest = typeof DeleteBackendAPIRequest.Type;

export const GetBackendAPIRequest = DeleteBackendAPIRequest;

export type GetBackendAPIRequest = typeof GetBackendAPIRequest.Type;

export const GetBackendAPIResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      backendEnvironmentName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      error: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      resourceConfig: Schema_optionalKey(
        optionalRestJsonMember(BackendAPIResourceConfig),
      ),
      resourceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetBackendAPIResponseContent =
  typeof GetBackendAPIResponseContent.Type;

export const UpdateBackendAPIRequest = DeleteBackendAPIRequest;

export type UpdateBackendAPIRequest = typeof UpdateBackendAPIRequest.Type;

export const CreateBackendStorageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AppId: Schema_String,
      backendEnvironmentName: Schema_String,
      resourceConfig: CreateBackendStorageResourceConfig,
      resourceName: Schema_String,
    }),
);

export type CreateBackendStorageRequest =
  typeof CreateBackendStorageRequest.Type;

export const GetBackendStorageResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      backendEnvironmentName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      resourceConfig: Schema_optionalKey(
        optionalRestJsonMember(GetBackendStorageResourceConfig),
      ),
      resourceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetBackendStorageResponseContent =
  typeof GetBackendStorageResponseContent.Type;

export const UpdateBackendStorageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AppId: Schema_String,
      BackendEnvironmentName: Schema_String,
      resourceConfig: UpdateBackendStorageResourceConfig,
      resourceName: Schema_String,
    }),
);

export type UpdateBackendStorageRequest =
  typeof UpdateBackendStorageRequest.Type;

export const CreateBackendAuthUserPoolConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      forgotPassword: Schema_optionalKey(
        optionalRestJsonMember(CreateBackendAuthForgotPasswordConfig),
      ),
      mfa: Schema_optionalKey(
        optionalRestJsonMember(CreateBackendAuthMFAConfig),
      ),
      oAuth: Schema_optionalKey(
        optionalRestJsonMember(CreateBackendAuthOAuthConfig),
      ),
      passwordPolicy: Schema_optionalKey(
        optionalRestJsonMember(CreateBackendAuthPasswordPolicyConfig),
      ),
      requiredSignUpAttributes: Schema_Array(RequiredSignUpAttributesElement),
      signInMethod: SignInMethod,
      userPoolName: Schema_String,
      verificationMessage: Schema_optionalKey(
        optionalRestJsonMember(CreateBackendAuthVerificationMessageConfig),
      ),
    }).annotate({ identifier: "CreateBackendAuthUserPoolConfig" }),
);

export type CreateBackendAuthUserPoolConfig =
  typeof CreateBackendAuthUserPoolConfig.Type;

export const UpdateBackendAuthUserPoolConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      forgotPassword: Schema_optionalKey(
        optionalRestJsonMember(UpdateBackendAuthForgotPasswordConfig),
      ),
      mfa: Schema_optionalKey(
        optionalRestJsonMember(UpdateBackendAuthMFAConfig),
      ),
      oAuth: Schema_optionalKey(
        optionalRestJsonMember(UpdateBackendAuthOAuthConfig),
      ),
      passwordPolicy: Schema_optionalKey(
        optionalRestJsonMember(UpdateBackendAuthPasswordPolicyConfig),
      ),
      verificationMessage: Schema_optionalKey(
        optionalRestJsonMember(UpdateBackendAuthVerificationMessageConfig),
      ),
    }).annotate({ identifier: "UpdateBackendAuthUserPoolConfig" }),
);

export type UpdateBackendAuthUserPoolConfig =
  typeof UpdateBackendAuthUserPoolConfig.Type;

export const CreateBackendAuthResourceConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      authResources: AuthResources,
      identityPoolConfigs: Schema_optionalKey(
        optionalRestJsonMember(CreateBackendAuthIdentityPoolConfig),
      ),
      service: Service,
      userPoolConfigs: CreateBackendAuthUserPoolConfig,
    }).annotate({ identifier: "CreateBackendAuthResourceConfig" }),
);

export type CreateBackendAuthResourceConfig =
  typeof CreateBackendAuthResourceConfig.Type;

export const UpdateBackendAuthResourceConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      authResources: AuthResources,
      identityPoolConfigs: Schema_optionalKey(
        optionalRestJsonMember(UpdateBackendAuthIdentityPoolConfig),
      ),
      service: Service,
      userPoolConfigs: UpdateBackendAuthUserPoolConfig,
    }).annotate({ identifier: "UpdateBackendAuthResourceConfig" }),
);

export type UpdateBackendAuthResourceConfig =
  typeof UpdateBackendAuthResourceConfig.Type;

export const CreateBackendAuthRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppId: Schema_String,
    backendEnvironmentName: Schema_String,
    resourceConfig: CreateBackendAuthResourceConfig,
    resourceName: Schema_String,
  }),
);

export type CreateBackendAuthRequest = typeof CreateBackendAuthRequest.Type;

export const GetBackendAuthResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      backendEnvironmentName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      error: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      resourceConfig: Schema_optionalKey(
        optionalRestJsonMember(CreateBackendAuthResourceConfig),
      ),
      resourceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetBackendAuthResponseContent =
  typeof GetBackendAuthResponseContent.Type;

export const UpdateBackendAuthRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppId: Schema_String,
    BackendEnvironmentName: Schema_String,
    resourceConfig: UpdateBackendAuthResourceConfig,
    resourceName: Schema_String,
  }),
);

export type UpdateBackendAuthRequest = typeof UpdateBackendAuthRequest.Type;
