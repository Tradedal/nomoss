// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "../../../../../src/core/resource/resourceOutputBinding.js";

interface PasswordPolicy {
  readonly MinimumLength?: number;
  readonly RequireLowercase?: boolean;
  readonly RequireNumbers?: boolean;
  readonly RequireSymbols?: boolean;
  readonly RequireUppercase?: boolean;
  readonly TemporaryPasswordValidityDays?: number;
  readonly PasswordHistorySize?: number;
}

const PasswordPolicy = Schema.Struct({
  MinimumLength: Schema.optionalKey(Schema.Int),
  RequireLowercase: Schema.optionalKey(Schema.Boolean),
  RequireNumbers: Schema.optionalKey(Schema.Boolean),
  RequireSymbols: Schema.optionalKey(Schema.Boolean),
  RequireUppercase: Schema.optionalKey(Schema.Boolean),
  TemporaryPasswordValidityDays: Schema.optionalKey(Schema.Int),
  PasswordHistorySize: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "PasswordPolicy" });

interface SignInPolicy {
  readonly AllowedFirstAuthFactors?: ReadonlyArray<string>;
}

const SignInPolicy = Schema.Struct({
  AllowedFirstAuthFactors: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "SignInPolicy" });

interface RecoveryOption {
  readonly Name?: string;
  readonly Priority?: number;
}

const RecoveryOption = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Priority: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "RecoveryOption" });

interface InviteMessageTemplate {
  readonly EmailMessage?: string;
  readonly EmailSubject?: string;
  readonly SMSMessage?: string;
}

const InviteMessageTemplate = Schema.Struct({
  EmailMessage: Schema.optionalKey(Schema.String),
  EmailSubject: Schema.optionalKey(Schema.String),
  SMSMessage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "InviteMessageTemplate" });

interface DeviceConfiguration {
  readonly ChallengeRequiredOnNewDevice?: boolean;
  readonly DeviceOnlyRememberedOnUserPrompt?: boolean;
}

const DeviceConfiguration = Schema.Struct({
  ChallengeRequiredOnNewDevice: Schema.optionalKey(Schema.Boolean),
  DeviceOnlyRememberedOnUserPrompt: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "DeviceConfiguration" });

interface EmailConfiguration {
  readonly ReplyToEmailAddress?: string;
  readonly SourceArn?: string;
  readonly From?: string;
  readonly ConfigurationSet?: string;
  readonly EmailSendingAccount?: string;
}

const EmailConfiguration = Schema.Struct({
  ReplyToEmailAddress: Schema.optionalKey(Schema.String),
  SourceArn: Schema.optionalKey(Schema.String),
  From: Schema.optionalKey(Schema.String),
  ConfigurationSet: Schema.optionalKey(Schema.String),
  EmailSendingAccount: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "EmailConfiguration" });

interface CustomEmailSender {
  readonly LambdaVersion?: string;
  readonly LambdaArn?: string;
}

const CustomEmailSender = Schema.Struct({
  LambdaVersion: Schema.optionalKey(Schema.String),
  LambdaArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CustomEmailSender" });

interface CustomSMSSender {
  readonly LambdaVersion?: string;
  readonly LambdaArn?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "function";
      }>
    | string;
}

const CustomSMSSender = Schema.Struct({
  LambdaVersion: Schema.optionalKey(Schema.String),
  LambdaArn: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("function"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
}).annotate({ identifier: "CustomSMSSender" });

interface PreTokenGenerationConfig {
  readonly LambdaVersion?: string;
  readonly LambdaArn?: string;
}

const PreTokenGenerationConfig = Schema.Struct({
  LambdaVersion: Schema.optionalKey(Schema.String),
  LambdaArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PreTokenGenerationConfig" });

interface InboundFederation {
  readonly LambdaVersion?: string;
  readonly LambdaArn?: string;
}

const InboundFederation = Schema.Struct({
  LambdaVersion: Schema.optionalKey(Schema.String),
  LambdaArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "InboundFederation" });

interface SmsConfiguration {
  readonly ExternalId?: string;
  readonly SnsCallerArn?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "iam";
        readonly resource: "role";
      }>
    | string;
  readonly SnsRegion?: string;
}

const SmsConfiguration = Schema.Struct({
  ExternalId: Schema.optionalKey(Schema.String),
  SnsCallerArn: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("role"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  SnsRegion: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SmsConfiguration" });

type EncryptionKeyType = "AWS_OWNED_KEY" | "CUSTOMER_MANAGED_KEY";

const EncryptionKeyType = Schema.Literals([
  "AWS_OWNED_KEY",
  "CUSTOMER_MANAGED_KEY",
]).annotate({ identifier: "EncryptionKeyType" });

type EncryptionKeyArnType = string;

const EncryptionKeyArnType = Schema.String.check(
  Schema.isPattern(
    new globalThis.RegExp(
      "arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?",
      "u",
    ),
  ).annotate({
    expected:
      "a string matching the RegExp arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?",
    identifier: "EncryptionKeyArnType",
  }),
);

interface NumberAttributeConstraints {
  readonly MaxValue?: string;
  readonly MinValue?: string;
}

const NumberAttributeConstraints = Schema.Struct({
  MaxValue: Schema.optionalKey(Schema.String),
  MinValue: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "NumberAttributeConstraints" });

interface StringAttributeConstraints {
  readonly MaxLength?: string;
  readonly MinLength?: string;
}

const StringAttributeConstraints = Schema.Struct({
  MaxLength: Schema.optionalKey(Schema.String),
  MinLength: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "StringAttributeConstraints" });

interface UsernameConfiguration {
  readonly CaseSensitive?: boolean;
}

const UsernameConfiguration = Schema.Struct({
  CaseSensitive: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "UsernameConfiguration" });

interface UserAttributeUpdateSettings {
  readonly AttributesRequireVerificationBeforeUpdate: ReadonlyArray<string>;
}

const UserAttributeUpdateSettings = Schema.Struct({
  AttributesRequireVerificationBeforeUpdate: Schema.Array(Schema.String),
}).annotate({ identifier: "UserAttributeUpdateSettings" });

interface VerificationMessageTemplate {
  readonly DefaultEmailOption?: string;
  readonly EmailMessage?: string;
  readonly EmailMessageByLink?: string;
  readonly EmailSubject?: string;
  readonly EmailSubjectByLink?: string;
  readonly SmsMessage?: string;
}

const VerificationMessageTemplate = Schema.Struct({
  DefaultEmailOption: Schema.optionalKey(Schema.String),
  EmailMessage: Schema.optionalKey(Schema.String),
  EmailMessageByLink: Schema.optionalKey(Schema.String),
  EmailSubject: Schema.optionalKey(Schema.String),
  EmailSubjectByLink: Schema.optionalKey(Schema.String),
  SmsMessage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "VerificationMessageTemplate" });

interface AdvancedSecurityAdditionalFlows {
  readonly CustomAuthMode?: string;
}

const AdvancedSecurityAdditionalFlows = Schema.Struct({
  CustomAuthMode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AdvancedSecurityAdditionalFlows" });

interface IssuerConfiguration {
  readonly Type?: "ORIGINAL" | "UPDATED";
}

const IssuerConfiguration = Schema.Struct({
  Type: Schema.optionalKey(Schema.Literals(["ORIGINAL", "UPDATED"])),
}).annotate({ identifier: "IssuerConfiguration" });

interface CustomSMSSender_1 {
  readonly LambdaVersion?: string;
  readonly LambdaArn?: string;
}

const CustomSMSSender_1 = Schema.Struct({
  LambdaVersion: Schema.optionalKey(Schema.String),
  LambdaArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CustomSMSSender_1" });

interface SmsConfiguration_1 {
  readonly ExternalId?: string;
  readonly SnsCallerArn?: string;
  readonly SnsRegion?: string;
}

const SmsConfiguration_1 = Schema.Struct({
  ExternalId: Schema.optionalKey(Schema.String),
  SnsCallerArn: Schema.optionalKey(Schema.String),
  SnsRegion: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SmsConfiguration_1" });

interface Policies {
  readonly PasswordPolicy?: PasswordPolicy;
  readonly SignInPolicy?: SignInPolicy;
}

const Policies = Schema.Struct({
  PasswordPolicy: Schema.optionalKey(PasswordPolicy),
  SignInPolicy: Schema.optionalKey(SignInPolicy),
}).annotate({ identifier: "Policies" });

interface AccountRecoverySetting {
  readonly RecoveryMechanisms?: ReadonlyArray<RecoveryOption>;
}

const AccountRecoverySetting = Schema.Struct({
  RecoveryMechanisms: Schema.optionalKey(Schema.Array(RecoveryOption)),
}).annotate({ identifier: "AccountRecoverySetting" });

interface AdminCreateUserConfig {
  readonly AllowAdminCreateUserOnly?: boolean;
  readonly InviteMessageTemplate?: InviteMessageTemplate;
  readonly UnusedAccountValidityDays?: number;
}

const AdminCreateUserConfig = Schema.Struct({
  AllowAdminCreateUserOnly: Schema.optionalKey(Schema.Boolean),
  InviteMessageTemplate: Schema.optionalKey(InviteMessageTemplate),
  UnusedAccountValidityDays: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "AdminCreateUserConfig" });

interface LambdaConfig {
  readonly CreateAuthChallenge?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "function";
      }>
    | string;
  readonly CustomMessage?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "function";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "alias";
      }>
    | string;
  readonly DefineAuthChallenge?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "function";
      }>
    | string;
  readonly PostAuthentication?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "function";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "alias";
      }>
    | string;
  readonly PostConfirmation?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "function";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "alias";
      }>
    | string;
  readonly PreAuthentication?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "function";
      }>
    | string;
  readonly PreSignUp?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "function";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "alias";
      }>
    | string;
  readonly VerifyAuthChallengeResponse?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "function";
      }>
    | string;
  readonly UserMigration?: string;
  readonly PreTokenGeneration?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "function";
      }>
    | string;
  readonly CustomEmailSender?: CustomEmailSender;
  readonly CustomSMSSender?: CustomSMSSender;
  readonly KMSKeyID?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "kms";
        readonly resource: "key";
      }>
    | string;
  readonly PreTokenGenerationConfig?: PreTokenGenerationConfig;
  readonly InboundFederation?: InboundFederation;
}

const LambdaConfig = Schema.Struct({
  CreateAuthChallenge: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("function"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  CustomMessage: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("function"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("alias"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Id"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  DefineAuthChallenge: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("function"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  PostAuthentication: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("function"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("alias"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Id"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  PostConfirmation: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("function"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("alias"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Id"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  PreAuthentication: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("function"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  PreSignUp: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("function"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("alias"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Id"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  VerifyAuthChallengeResponse: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("function"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  UserMigration: Schema.optionalKey(Schema.String),
  PreTokenGeneration: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("function"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  CustomEmailSender: Schema.optionalKey(CustomEmailSender),
  CustomSMSSender: Schema.optionalKey(CustomSMSSender),
  KMSKeyID: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("kms"),
            resource: Schema.Literal("key"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  PreTokenGenerationConfig: Schema.optionalKey(PreTokenGenerationConfig),
  InboundFederation: Schema.optionalKey(InboundFederation),
}).annotate({ identifier: "LambdaConfig" });

interface KeyConfiguration {
  readonly KeyType?: EncryptionKeyType;
  readonly KmsKeyArn?: EncryptionKeyArnType;
}

const KeyConfiguration = Schema.Struct({
  KeyType: Schema.optionalKey(EncryptionKeyType),
  KmsKeyArn: Schema.optionalKey(EncryptionKeyArnType),
}).annotate({ identifier: "KeyConfiguration" });

interface SchemaAttribute {
  readonly AttributeDataType?: string;
  readonly DeveloperOnlyAttribute?: boolean;
  readonly Mutable?: boolean;
  readonly Name?: string;
  readonly NumberAttributeConstraints?: NumberAttributeConstraints;
  readonly StringAttributeConstraints?: StringAttributeConstraints;
  readonly Required?: boolean;
}

const SchemaAttribute = Schema.Struct({
  AttributeDataType: Schema.optionalKey(Schema.String),
  DeveloperOnlyAttribute: Schema.optionalKey(Schema.Boolean),
  Mutable: Schema.optionalKey(Schema.Boolean),
  Name: Schema.optionalKey(Schema.String),
  NumberAttributeConstraints: Schema.optionalKey(NumberAttributeConstraints),
  StringAttributeConstraints: Schema.optionalKey(StringAttributeConstraints),
  Required: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "SchemaAttribute" });

interface UserPoolAddOns {
  readonly AdvancedSecurityMode?: string;
  readonly AdvancedSecurityAdditionalFlows?: AdvancedSecurityAdditionalFlows;
}

const UserPoolAddOns = Schema.Struct({
  AdvancedSecurityMode: Schema.optionalKey(Schema.String),
  AdvancedSecurityAdditionalFlows: Schema.optionalKey(
    AdvancedSecurityAdditionalFlows,
  ),
}).annotate({ identifier: "UserPoolAddOns" });

interface LambdaConfig_1 {
  readonly CreateAuthChallenge?: string;
  readonly CustomMessage?: string;
  readonly DefineAuthChallenge?: string;
  readonly PostAuthentication?: string;
  readonly PostConfirmation?: string;
  readonly PreAuthentication?: string;
  readonly PreSignUp?: string;
  readonly VerifyAuthChallengeResponse?: string;
  readonly UserMigration?: string;
  readonly PreTokenGeneration?: string;
  readonly CustomEmailSender?: CustomEmailSender;
  readonly CustomSMSSender?: CustomSMSSender_1;
  readonly KMSKeyID?: string;
  readonly PreTokenGenerationConfig?: PreTokenGenerationConfig;
  readonly InboundFederation?: InboundFederation;
}

const LambdaConfig_1 = Schema.Struct({
  CreateAuthChallenge: Schema.optionalKey(Schema.String),
  CustomMessage: Schema.optionalKey(Schema.String),
  DefineAuthChallenge: Schema.optionalKey(Schema.String),
  PostAuthentication: Schema.optionalKey(Schema.String),
  PostConfirmation: Schema.optionalKey(Schema.String),
  PreAuthentication: Schema.optionalKey(Schema.String),
  PreSignUp: Schema.optionalKey(Schema.String),
  VerifyAuthChallengeResponse: Schema.optionalKey(Schema.String),
  UserMigration: Schema.optionalKey(Schema.String),
  PreTokenGeneration: Schema.optionalKey(Schema.String),
  CustomEmailSender: Schema.optionalKey(CustomEmailSender),
  CustomSMSSender: Schema.optionalKey(CustomSMSSender_1),
  KMSKeyID: Schema.optionalKey(Schema.String),
  PreTokenGenerationConfig: Schema.optionalKey(PreTokenGenerationConfig),
  InboundFederation: Schema.optionalKey(InboundFederation),
}).annotate({ identifier: "LambdaConfig_1" });

export interface AWSUserPoolProps {
  readonly UserPoolName?: string;
  readonly Policies?: Policies;
  readonly AccountRecoverySetting?: AccountRecoverySetting;
  readonly AdminCreateUserConfig?: AdminCreateUserConfig;
  readonly AliasAttributes?: ReadonlyArray<string>;
  readonly UsernameAttributes?: ReadonlyArray<string>;
  readonly AutoVerifiedAttributes?: ReadonlyArray<string>;
  readonly DeviceConfiguration?: DeviceConfiguration;
  readonly EmailConfiguration?: EmailConfiguration;
  readonly EmailVerificationMessage?: string;
  readonly EmailVerificationSubject?: string;
  readonly DeletionProtection?: string;
  readonly LambdaConfig?: LambdaConfig;
  readonly MfaConfiguration?: string;
  readonly EnabledMfas?: ReadonlyArray<string>;
  readonly SmsAuthenticationMessage?: string;
  readonly EmailAuthenticationMessage?: string;
  readonly EmailAuthenticationSubject?: string;
  readonly SmsConfiguration?: SmsConfiguration;
  readonly SmsVerificationMessage?: string;
  readonly KeyConfiguration?: KeyConfiguration;
  readonly WebAuthnRelyingPartyID?: string;
  readonly WebAuthnUserVerification?: string;
  readonly WebAuthnFactorConfiguration?:
    | "SINGLE_FACTOR"
    | "MULTI_FACTOR_WITH_USER_VERIFICATION";
  readonly Schema?: ReadonlyArray<SchemaAttribute>;
  readonly UsernameConfiguration?: UsernameConfiguration;
  readonly UserAttributeUpdateSettings?: UserAttributeUpdateSettings;
  readonly UserPoolTags?: {
    readonly [x: string]: string;
  };
  readonly VerificationMessageTemplate?: VerificationMessageTemplate;
  readonly UserPoolAddOns?: UserPoolAddOns;
  readonly UserPoolTier?: "LITE" | "ESSENTIALS" | "PLUS";
  readonly IssuerConfiguration?: IssuerConfiguration;
}

export const AWSUserPoolResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "cognito",
  resource: "userpool",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/UserPoolId"],
});

export const AWSUserPoolPropsSchema = annotateResourceSchema(
  Schema.Struct({
    UserPoolName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ),
    Policies: Schema.optionalKey(Policies),
    AccountRecoverySetting: Schema.optionalKey(AccountRecoverySetting),
    AdminCreateUserConfig: Schema.optionalKey(AdminCreateUserConfig),
    AliasAttributes: Schema.optionalKey(Schema.Array(Schema.String)),
    UsernameAttributes: Schema.optionalKey(Schema.Array(Schema.String)),
    AutoVerifiedAttributes: Schema.optionalKey(Schema.Array(Schema.String)),
    DeviceConfiguration: Schema.optionalKey(DeviceConfiguration),
    EmailConfiguration: Schema.optionalKey(EmailConfiguration),
    EmailVerificationMessage: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(6).annotate({
          expected: "a string with at least 6 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(20000).annotate({
          expected: "a string with at most 20000 code points",
        }),
      ),
    ),
    EmailVerificationSubject: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(140).annotate({
          expected: "a string with at most 140 code points",
        }),
      ),
    ),
    DeletionProtection: Schema.optionalKey(Schema.String),
    LambdaConfig: Schema.optionalKey(LambdaConfig),
    MfaConfiguration: Schema.optionalKey(Schema.String),
    EnabledMfas: Schema.optionalKey(Schema.Array(Schema.String)),
    SmsAuthenticationMessage: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(6).annotate({
          expected: "a string with at least 6 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(140).annotate({
          expected: "a string with at most 140 code points",
        }),
      ),
    ),
    EmailAuthenticationMessage: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(6).annotate({
          expected: "a string with at least 6 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(20000).annotate({
          expected: "a string with at most 20000 code points",
        }),
      ),
    ),
    EmailAuthenticationSubject: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(140).annotate({
          expected: "a string with at most 140 code points",
        }),
      ),
    ),
    SmsConfiguration: Schema.optionalKey(SmsConfiguration),
    SmsVerificationMessage: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(6).annotate({
          expected: "a string with at least 6 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(140).annotate({
          expected: "a string with at most 140 code points",
        }),
      ),
    ),
    KeyConfiguration: Schema.optionalKey(KeyConfiguration),
    WebAuthnRelyingPartyID: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      ),
    ),
    WebAuthnUserVerification: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(9).annotate({
          expected: "a string with at most 9 code points",
        }),
      ),
    ),
    WebAuthnFactorConfiguration: Schema.optionalKey(
      Schema.Literals(["SINGLE_FACTOR", "MULTI_FACTOR_WITH_USER_VERIFICATION"]),
    ),
    Schema: Schema.optionalKey(Schema.Array(SchemaAttribute)),
    UsernameConfiguration: Schema.optionalKey(UsernameConfiguration),
    UserAttributeUpdateSettings: Schema.optionalKey(
      UserAttributeUpdateSettings,
    ),
    UserPoolTags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(
          Schema.isPattern(
            new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
          }),
        ),
        Schema.String,
      ),
    ),
    VerificationMessageTemplate: Schema.optionalKey(
      VerificationMessageTemplate,
    ),
    UserPoolAddOns: Schema.optionalKey(UserPoolAddOns),
    UserPoolTier: Schema.optionalKey(
      Schema.Literals(["LITE", "ESSENTIALS", "PLUS"]),
    ),
    IssuerConfiguration: Schema.optionalKey(IssuerConfiguration),
  }),
  AWSUserPoolResourceSchema,
);

export interface AWSUserPoolOutputs {
  readonly ProviderName?: string;
  readonly UserPoolId?: string;
  readonly ProviderURL?: string;
  readonly Arn?: string;
}

export const AWSUserPoolOutputsSchema = Schema.Struct({
  ProviderName: Schema.optionalKey(Schema.String),
  UserPoolId: Schema.optionalKey(Schema.String),
  ProviderURL: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
});

export interface AWSUserPoolRequest {
  readonly UserPoolName?: string;
  readonly Policies?: Policies;
  readonly AccountRecoverySetting?: AccountRecoverySetting;
  readonly AdminCreateUserConfig?: AdminCreateUserConfig;
  readonly AliasAttributes?: ReadonlyArray<string>;
  readonly UsernameAttributes?: ReadonlyArray<string>;
  readonly AutoVerifiedAttributes?: ReadonlyArray<string>;
  readonly DeviceConfiguration?: DeviceConfiguration;
  readonly EmailConfiguration?: EmailConfiguration;
  readonly EmailVerificationMessage?: string;
  readonly EmailVerificationSubject?: string;
  readonly DeletionProtection?: string;
  readonly LambdaConfig?: LambdaConfig_1;
  readonly MfaConfiguration?: string;
  readonly EnabledMfas?: ReadonlyArray<string>;
  readonly SmsAuthenticationMessage?: string;
  readonly EmailAuthenticationMessage?: string;
  readonly EmailAuthenticationSubject?: string;
  readonly SmsConfiguration?: SmsConfiguration_1;
  readonly SmsVerificationMessage?: string;
  readonly KeyConfiguration?: KeyConfiguration;
  readonly WebAuthnRelyingPartyID?: string;
  readonly WebAuthnUserVerification?: string;
  readonly WebAuthnFactorConfiguration?:
    | "SINGLE_FACTOR"
    | "MULTI_FACTOR_WITH_USER_VERIFICATION";
  readonly Schema?: ReadonlyArray<SchemaAttribute>;
  readonly UsernameConfiguration?: UsernameConfiguration;
  readonly UserAttributeUpdateSettings?: UserAttributeUpdateSettings;
  readonly UserPoolTags?: {
    readonly [x: string]: string;
  };
  readonly VerificationMessageTemplate?: VerificationMessageTemplate;
  readonly UserPoolAddOns?: UserPoolAddOns;
  readonly UserPoolTier?: "LITE" | "ESSENTIALS" | "PLUS";
  readonly IssuerConfiguration?: IssuerConfiguration;
}

export const AWSUserPoolRequestSchema = Schema.Struct({
  UserPoolName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  Policies: Schema.optionalKey(Policies),
  AccountRecoverySetting: Schema.optionalKey(AccountRecoverySetting),
  AdminCreateUserConfig: Schema.optionalKey(AdminCreateUserConfig),
  AliasAttributes: Schema.optionalKey(Schema.Array(Schema.String)),
  UsernameAttributes: Schema.optionalKey(Schema.Array(Schema.String)),
  AutoVerifiedAttributes: Schema.optionalKey(Schema.Array(Schema.String)),
  DeviceConfiguration: Schema.optionalKey(DeviceConfiguration),
  EmailConfiguration: Schema.optionalKey(EmailConfiguration),
  EmailVerificationMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(20000).annotate({
        expected: "a string with at most 20000 code points",
      }),
    ),
  ),
  EmailVerificationSubject: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(140).annotate({
        expected: "a string with at most 140 code points",
      }),
    ),
  ),
  DeletionProtection: Schema.optionalKey(Schema.String),
  LambdaConfig: Schema.optionalKey(LambdaConfig_1),
  MfaConfiguration: Schema.optionalKey(Schema.String),
  EnabledMfas: Schema.optionalKey(Schema.Array(Schema.String)),
  SmsAuthenticationMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(140).annotate({
        expected: "a string with at most 140 code points",
      }),
    ),
  ),
  EmailAuthenticationMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(20000).annotate({
        expected: "a string with at most 20000 code points",
      }),
    ),
  ),
  EmailAuthenticationSubject: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(140).annotate({
        expected: "a string with at most 140 code points",
      }),
    ),
  ),
  SmsConfiguration: Schema.optionalKey(SmsConfiguration_1),
  SmsVerificationMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(140).annotate({
        expected: "a string with at most 140 code points",
      }),
    ),
  ),
  KeyConfiguration: Schema.optionalKey(KeyConfiguration),
  WebAuthnRelyingPartyID: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    ),
  ),
  WebAuthnUserVerification: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(9).annotate({
        expected: "a string with at most 9 code points",
      }),
    ),
  ),
  WebAuthnFactorConfiguration: Schema.optionalKey(
    Schema.Literals(["SINGLE_FACTOR", "MULTI_FACTOR_WITH_USER_VERIFICATION"]),
  ),
  Schema: Schema.optionalKey(Schema.Array(SchemaAttribute)),
  UsernameConfiguration: Schema.optionalKey(UsernameConfiguration),
  UserAttributeUpdateSettings: Schema.optionalKey(UserAttributeUpdateSettings),
  UserPoolTags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
        }),
      ),
      Schema.String,
    ),
  ),
  VerificationMessageTemplate: Schema.optionalKey(VerificationMessageTemplate),
  UserPoolAddOns: Schema.optionalKey(UserPoolAddOns),
  UserPoolTier: Schema.optionalKey(
    Schema.Literals(["LITE", "ESSENTIALS", "PLUS"]),
  ),
  IssuerConfiguration: Schema.optionalKey(IssuerConfiguration),
});

/**
 * The AWSUserPoolRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSUserPoolRelationshipIssues = [];

export const AWSUserPoolResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("cognito"),
  resource: Schema.Literal("userpool"),
});

/**
 * The AWSUserPoolResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSUserPoolResource<
  Props = AWSUserPoolProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "cognito";
  readonly resource: "userpool";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "cognito",
        resource: "userpool",
      },
    });
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get ProviderName(): Required<AWSUserPoolOutputs>["ProviderName"] {
    const value: Required<AWSUserPoolOutputs>["ProviderName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ProviderName",
        Schema.requiredKey(AWSUserPoolOutputsSchema.fields.ProviderName),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get UserPoolId(): Required<AWSUserPoolOutputs>["UserPoolId"] {
    const value: Required<AWSUserPoolOutputs>["UserPoolId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "UserPoolId",
        Schema.requiredKey(AWSUserPoolOutputsSchema.fields.UserPoolId),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get ProviderURL(): Required<AWSUserPoolOutputs>["ProviderURL"] {
    const value: Required<AWSUserPoolOutputs>["ProviderURL"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ProviderURL",
        Schema.requiredKey(AWSUserPoolOutputsSchema.fields.ProviderURL),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Arn(): Required<AWSUserPoolOutputs>["Arn"] {
    const value: Required<AWSUserPoolOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSUserPoolOutputsSchema.fields.Arn),
      );
    return value;
  }
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSUserPoolDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserPoolResource<Props> {
  const resource: AWSUserPoolResource<Props> = new AWSUserPoolResource<Props>(
    key,
    props,
    binding,
  );

  return resource;
}

/**
 * The AWSUserPool resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSUserPool = Effect.fn("AWSUserPool")(function* (input: {
  logicalId: string;
  props: AWSUserPoolProps;
}) {
  const graph = yield* ResourceGraphBuilder;

  const key: ResourceKey = { logicalId: input.logicalId };

  const declaration = yield* graph.resource(key);

  const props = yield* Schema.decodeEffect(AWSUserPoolPropsSchema)(input.props);

  yield* declaration.registerEntity(AWSUserPoolResourceTypeSchema, {
    propsSchema: AWSUserPoolPropsSchema,
    requestSchema: AWSUserPoolRequestSchema,
    outputsSchema: AWSUserPoolOutputsSchema,
    props,
  });

  const resource: AWSUserPoolResource = createAWSUserPoolDeclaration(
    key,
    props,
    declaration.outputs,
  );

  return resource;
});
