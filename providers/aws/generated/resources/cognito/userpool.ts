// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const PasswordPolicy = Schema.Struct({
  MinimumLength: Schema.optionalKey(Schema.Int),
  RequireLowercase: Schema.optionalKey(Schema.Boolean),
  RequireNumbers: Schema.optionalKey(Schema.Boolean),
  RequireSymbols: Schema.optionalKey(Schema.Boolean),
  RequireUppercase: Schema.optionalKey(Schema.Boolean),
  TemporaryPasswordValidityDays: Schema.optionalKey(Schema.Int),
  PasswordHistorySize: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "PasswordPolicy" });

const SignInPolicy = Schema.Struct({
  AllowedFirstAuthFactors: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "SignInPolicy" });

const Policies = Schema.Struct({
  PasswordPolicy: Schema.optionalKey(PasswordPolicy),
  SignInPolicy: Schema.optionalKey(SignInPolicy),
}).annotate({ identifier: "Policies" });

const RecoveryOption = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Priority: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "RecoveryOption" });

const AccountRecoverySetting = Schema.Struct({
  RecoveryMechanisms: Schema.optionalKey(Schema.Array(RecoveryOption)),
}).annotate({ identifier: "AccountRecoverySetting" });

const InviteMessageTemplate = Schema.Struct({
  EmailMessage: Schema.optionalKey(Schema.String),
  EmailSubject: Schema.optionalKey(Schema.String),
  SMSMessage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "InviteMessageTemplate" });

const AdminCreateUserConfig = Schema.Struct({
  AllowAdminCreateUserOnly: Schema.optionalKey(Schema.Boolean),
  InviteMessageTemplate: Schema.optionalKey(InviteMessageTemplate),
  UnusedAccountValidityDays: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "AdminCreateUserConfig" });

const ResourceInputItems = Schema.Array(Schema.String);

const ResourceInputItems_1 = Schema.Array(Schema.String);

const ResourceInputItems_2 = Schema.Array(Schema.String);

const DeviceConfiguration = Schema.Struct({
  ChallengeRequiredOnNewDevice: Schema.optionalKey(Schema.Boolean),
  DeviceOnlyRememberedOnUserPrompt: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "DeviceConfiguration" });

const EmailConfiguration = Schema.Struct({
  ReplyToEmailAddress: Schema.optionalKey(Schema.String),
  SourceArn: Schema.optionalKey(Schema.String),
  From: Schema.optionalKey(Schema.String),
  ConfigurationSet: Schema.optionalKey(Schema.String),
  EmailSendingAccount: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "EmailConfiguration" });

const CustomEmailSender = Schema.Struct({
  LambdaVersion: Schema.optionalKey(Schema.String),
  LambdaArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CustomEmailSender" });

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

const PreTokenGenerationConfig = Schema.Struct({
  LambdaVersion: Schema.optionalKey(Schema.String),
  LambdaArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PreTokenGenerationConfig" });

const InboundFederation = Schema.Struct({
  LambdaVersion: Schema.optionalKey(Schema.String),
  LambdaArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "InboundFederation" });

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

const ResourceInputItems_3 = Schema.Array(Schema.String);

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

const EncryptionKeyType = Schema.Literals([
  "AWS_OWNED_KEY",
  "CUSTOMER_MANAGED_KEY",
]).annotate({ identifier: "EncryptionKeyType" });

const EncryptionKeyArnType = Schema.String.check(
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?",
    identifier: "EncryptionKeyArnType",
  }),
);

const KeyConfiguration = Schema.Struct({
  KeyType: Schema.optionalKey(EncryptionKeyType),
  KmsKeyArn: Schema.optionalKey(EncryptionKeyArnType),
}).annotate({ identifier: "KeyConfiguration" });

const ResourceInputAlternatives = Schema.Literals([
  "SINGLE_FACTOR",
  "MULTI_FACTOR_WITH_USER_VERIFICATION",
]);

const NumberAttributeConstraints = Schema.Struct({
  MaxValue: Schema.optionalKey(Schema.String),
  MinValue: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "NumberAttributeConstraints" });

const StringAttributeConstraints = Schema.Struct({
  MaxLength: Schema.optionalKey(Schema.String),
  MinLength: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "StringAttributeConstraints" });

const SchemaAttribute = Schema.Struct({
  AttributeDataType: Schema.optionalKey(Schema.String),
  DeveloperOnlyAttribute: Schema.optionalKey(Schema.Boolean),
  Mutable: Schema.optionalKey(Schema.Boolean),
  Name: Schema.optionalKey(Schema.String),
  NumberAttributeConstraints: Schema.optionalKey(NumberAttributeConstraints),
  StringAttributeConstraints: Schema.optionalKey(StringAttributeConstraints),
  Required: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "SchemaAttribute" });

const ResourceInputItems_4 = Schema.Array(SchemaAttribute);

const UsernameConfiguration = Schema.Struct({
  CaseSensitive: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "UsernameConfiguration" });

const UserAttributeUpdateSettings = Schema.Struct({
  AttributesRequireVerificationBeforeUpdate: Schema.Array(Schema.String),
}).annotate({ identifier: "UserAttributeUpdateSettings" });

const VerificationMessageTemplate = Schema.Struct({
  DefaultEmailOption: Schema.optionalKey(Schema.String),
  EmailMessage: Schema.optionalKey(Schema.String),
  EmailMessageByLink: Schema.optionalKey(Schema.String),
  EmailSubject: Schema.optionalKey(Schema.String),
  EmailSubjectByLink: Schema.optionalKey(Schema.String),
  SmsMessage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "VerificationMessageTemplate" });

const AdvancedSecurityAdditionalFlows = Schema.Struct({
  CustomAuthMode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AdvancedSecurityAdditionalFlows" });

const UserPoolAddOns = Schema.Struct({
  AdvancedSecurityMode: Schema.optionalKey(Schema.String),
  AdvancedSecurityAdditionalFlows: Schema.optionalKey(
    AdvancedSecurityAdditionalFlows,
  ),
}).annotate({ identifier: "UserPoolAddOns" });

const ResourceInputAlternatives_1 = Schema.Literals([
  "LITE",
  "ESSENTIALS",
  "PLUS",
]);

const IssuerConfiguration = Schema.Struct({
  Type: Schema.optionalKey(Schema.Literals(["ORIGINAL", "UPDATED"])),
}).annotate({ identifier: "IssuerConfiguration" });

const CustomSMSSender_1 = Schema.Struct({
  LambdaVersion: Schema.optionalKey(Schema.String),
  LambdaArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CustomSMSSender_1" });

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

const SmsConfiguration_1 = Schema.Struct({
  ExternalId: Schema.optionalKey(Schema.String),
  SnsCallerArn: Schema.optionalKey(Schema.String),
  SnsRegion: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SmsConfiguration_1" });

export type AWSUserPoolProps = typeof AWSUserPoolPropsSchema.Type;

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
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
    ),
    Policies: Schema.optionalKey(Policies),
    AccountRecoverySetting: Schema.optionalKey(AccountRecoverySetting),
    AdminCreateUserConfig: Schema.optionalKey(AdminCreateUserConfig),
    AliasAttributes: Schema.optionalKey(ResourceInputItems),
    UsernameAttributes: Schema.optionalKey(ResourceInputItems_1),
    AutoVerifiedAttributes: Schema.optionalKey(ResourceInputItems_2),
    DeviceConfiguration: Schema.optionalKey(DeviceConfiguration),
    EmailConfiguration: Schema.optionalKey(EmailConfiguration),
    EmailVerificationMessage: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(6),
        Schema.isMaxCodePoints(20000),
      ),
    ),
    EmailVerificationSubject: Schema.optionalKey(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(140)),
    ),
    DeletionProtection: Schema.optionalKey(Schema.String),
    LambdaConfig: Schema.optionalKey(LambdaConfig),
    MfaConfiguration: Schema.optionalKey(Schema.String),
    EnabledMfas: Schema.optionalKey(ResourceInputItems_3),
    SmsAuthenticationMessage: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(6),
        Schema.isMaxCodePoints(140),
      ),
    ),
    EmailAuthenticationMessage: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(6),
        Schema.isMaxCodePoints(20000),
      ),
    ),
    EmailAuthenticationSubject: Schema.optionalKey(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(140)),
    ),
    SmsConfiguration: Schema.optionalKey(SmsConfiguration),
    SmsVerificationMessage: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(6),
        Schema.isMaxCodePoints(140),
      ),
    ),
    KeyConfiguration: Schema.optionalKey(KeyConfiguration),
    WebAuthnRelyingPartyID: Schema.optionalKey(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(63)),
    ),
    WebAuthnUserVerification: Schema.optionalKey(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(9)),
    ),
    WebAuthnFactorConfiguration: Schema.optionalKey(ResourceInputAlternatives),
    Schema: Schema.optionalKey(ResourceInputItems_4),
    UsernameConfiguration: Schema.optionalKey(UsernameConfiguration),
    UserAttributeUpdateSettings: Schema.optionalKey(
      UserAttributeUpdateSettings,
    ),
    UserPoolTags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_2),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ),
    ),
    VerificationMessageTemplate: Schema.optionalKey(
      VerificationMessageTemplate,
    ),
    UserPoolAddOns: Schema.optionalKey(UserPoolAddOns),
    UserPoolTier: Schema.optionalKey(ResourceInputAlternatives_1),
    IssuerConfiguration: Schema.optionalKey(IssuerConfiguration),
  }),
  AWSUserPoolResourceSchema,
);

export type AWSUserPoolOutputs = typeof AWSUserPoolOutputsSchema.Type;

export const AWSUserPoolOutputsSchema = Schema.Struct({
  ProviderName: Schema.optionalKey(Schema.String),
  UserPoolId: Schema.optionalKey(Schema.String),
  ProviderURL: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
});

export type AWSUserPoolRequest = typeof AWSUserPoolRequestSchema.Type;

export const AWSUserPoolRequestSchema = Schema.Struct({
  UserPoolName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  Policies: Schema.optionalKey(Policies),
  AccountRecoverySetting: Schema.optionalKey(AccountRecoverySetting),
  AdminCreateUserConfig: Schema.optionalKey(AdminCreateUserConfig),
  AliasAttributes: Schema.optionalKey(ResourceInputItems),
  UsernameAttributes: Schema.optionalKey(ResourceInputItems_1),
  AutoVerifiedAttributes: Schema.optionalKey(ResourceInputItems_2),
  DeviceConfiguration: Schema.optionalKey(DeviceConfiguration),
  EmailConfiguration: Schema.optionalKey(EmailConfiguration),
  EmailVerificationMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(6),
      Schema.isMaxCodePoints(20000),
    ),
  ),
  EmailVerificationSubject: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(140)),
  ),
  DeletionProtection: Schema.optionalKey(Schema.String),
  LambdaConfig: Schema.optionalKey(LambdaConfig_1),
  MfaConfiguration: Schema.optionalKey(Schema.String),
  EnabledMfas: Schema.optionalKey(ResourceInputItems_3),
  SmsAuthenticationMessage: Schema.optionalKey(
    Schema.String.check(Schema.isMinCodePoints(6), Schema.isMaxCodePoints(140)),
  ),
  EmailAuthenticationMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(6),
      Schema.isMaxCodePoints(20000),
    ),
  ),
  EmailAuthenticationSubject: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(140)),
  ),
  SmsConfiguration: Schema.optionalKey(SmsConfiguration_1),
  SmsVerificationMessage: Schema.optionalKey(
    Schema.String.check(Schema.isMinCodePoints(6), Schema.isMaxCodePoints(140)),
  ),
  KeyConfiguration: Schema.optionalKey(KeyConfiguration),
  WebAuthnRelyingPartyID: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(63)),
  ),
  WebAuthnUserVerification: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(9)),
  ),
  WebAuthnFactorConfiguration: Schema.optionalKey(ResourceInputAlternatives),
  Schema: Schema.optionalKey(ResourceInputItems_4),
  UsernameConfiguration: Schema.optionalKey(UsernameConfiguration),
  UserAttributeUpdateSettings: Schema.optionalKey(UserAttributeUpdateSettings),
  UserPoolTags: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_2), Schema.String),
  ),
  VerificationMessageTemplate: Schema.optionalKey(VerificationMessageTemplate),
  UserPoolAddOns: Schema.optionalKey(UserPoolAddOns),
  UserPoolTier: Schema.optionalKey(ResourceInputAlternatives_1),
  IssuerConfiguration: Schema.optionalKey(IssuerConfiguration),
});

export const AWSUserPoolResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("cognito"),
  resource: Schema.Literal("userpool"),
});

/**
 * The AWSUserPoolResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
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
   * The ProviderName getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The UserPoolId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The ProviderURL getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The Arn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSUserPoolOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSUserPoolOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSUserPoolDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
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

export const AWSUserPool = Effect.fn("AWSUserPool")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSUserPoolProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSUserPoolPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSUserPoolResourceTypeSchema, {
    propsSchema: AWSUserPoolPropsSchema,
    retainOnDelete: input.retainOnDelete,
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
