// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

/**
 * The AWSUserPoolResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSUserPoolResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cognito"),
  resource: Schema.tag("userpool"),
});

/**
 * The AWSUserPoolResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSUserPoolResource<
  Props = AWSUserPoolProps,
> extends ResourceDeclaration<
  typeof AWSUserPoolResourceTypeSchema.Type,
  Props
> {
  /**
   * The ProviderName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProviderName() {
    return this.readOutput(
      "ProviderName",
      Schema.requiredKey(AWSUserPoolOutputsSchema.fields.ProviderName),
    );
  }
  /**
   * The UserPoolId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UserPoolId() {
    return this.readOutput(
      "UserPoolId",
      Schema.requiredKey(AWSUserPoolOutputsSchema.fields.UserPoolId),
    );
  }
  /**
   * The ProviderURL getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProviderURL() {
    return this.readOutput(
      "ProviderURL",
      Schema.requiredKey(AWSUserPoolOutputsSchema.fields.ProviderURL),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSUserPoolOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSUserPoolOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSUserPoolOutputsSchema.fields, name);
  }
}

/**
 * The createAWSUserPoolDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSUserPoolDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSUserPoolResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserPoolResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSUserPoolResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSUserPoolResource(fields);
}

/**
 * The AWSUserPool function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSUserPool = Effect.fn("AWSUserPool")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSUserPoolProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSUserPoolPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSUserPoolResourceTypeSchema,
    {
      propsSchema: AWSUserPoolPropsSchema,
      requestSchema: AWSUserPoolRequestSchema,
      outputsSchema: AWSUserPoolOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSUserPoolResource = createAWSUserPoolDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
