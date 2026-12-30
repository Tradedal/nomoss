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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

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
  LambdaArn: Schema.optionalKey(Schema.String),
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
  CustomSMSSender: Schema.optionalKey(CustomSMSSender),
  PreTokenGenerationConfig: Schema.optionalKey(PreTokenGenerationConfig),
  InboundFederation: Schema.optionalKey(InboundFederation),
  KMSKeyID: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "LambdaConfig" });

const SmsConfiguration = Schema.Struct({
  ExternalId: Schema.optionalKey(Schema.String),
  SnsCallerArn: Schema.optionalKey(Schema.String),
  SnsRegion: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SmsConfiguration" });

export type AWSUserPoolRegionalConfigurationAttachmentProps =
  typeof AWSUserPoolRegionalConfigurationAttachmentPropsSchema.Type;

export const AWSUserPoolRegionalConfigurationAttachmentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cognito",
    resource: "userpoolregionalconfigurationattachment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["UserPoolId"]],
    },
    primaryIdentifier: ["/properties/UserPoolId"],
  });

export const AWSUserPoolRegionalConfigurationAttachmentPropsSchema =
  annotateResourceSchema(
    Schema.Struct({
      UserPoolId: Schema.String,
      Status: Schema.optionalKey(
        Schema.String.annotate({
          description: "The status of the replica. Set to ACTIVE or INACTIVE.",
        }),
      ),
      EmailConfiguration: Schema.optionalKey(EmailConfiguration),
      LambdaConfig: Schema.optionalKey(LambdaConfig),
      SmsConfiguration: Schema.optionalKey(SmsConfiguration),
      UserPoolTags: Schema.optionalKey(
        Schema.Record(
          Schema.String.check(resourcePattern_1),
          Schema.Union([
            Schema.String,
            ResourceOutputSchema(Schema.String).annotate({
              expected: "ResourceOutput",
            }),
          ]),
        ),
      ),
    }),
    AWSUserPoolRegionalConfigurationAttachmentResourceSchema,
  );

export type AWSUserPoolRegionalConfigurationAttachmentOutputs =
  typeof AWSUserPoolRegionalConfigurationAttachmentOutputsSchema.Type;

export const AWSUserPoolRegionalConfigurationAttachmentOutputsSchema =
  Schema.Struct({ UserPoolId: Schema.String });

export type AWSUserPoolRegionalConfigurationAttachmentRequest =
  typeof AWSUserPoolRegionalConfigurationAttachmentRequestSchema.Type;

export const AWSUserPoolRegionalConfigurationAttachmentRequestSchema =
  Schema.Struct({
    UserPoolId: Schema.String,
    Status: Schema.optionalKey(
      Schema.String.annotate({
        description: "The status of the replica. Set to ACTIVE or INACTIVE.",
      }),
    ),
    EmailConfiguration: Schema.optionalKey(EmailConfiguration),
    LambdaConfig: Schema.optionalKey(LambdaConfig),
    SmsConfiguration: Schema.optionalKey(SmsConfiguration),
    UserPoolTags: Schema.optionalKey(
      Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
    ),
  });

/**
 * The AWSUserPoolRegionalConfigurationAttachmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSUserPoolRegionalConfigurationAttachmentResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("cognito"),
    resource: Schema.tag("userpoolregionalconfigurationattachment"),
  });

/**
 * The AWSUserPoolRegionalConfigurationAttachmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSUserPoolRegionalConfigurationAttachmentResource<
  Props = AWSUserPoolRegionalConfigurationAttachmentProps,
> extends ResourceDeclaration<
  typeof AWSUserPoolRegionalConfigurationAttachmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The UserPoolId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UserPoolId() {
    return this.readOutput(
      "UserPoolId",
      AWSUserPoolRegionalConfigurationAttachmentOutputsSchema.fields.UserPoolId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSUserPoolRegionalConfigurationAttachmentOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSUserPoolRegionalConfigurationAttachmentOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSUserPoolRegionalConfigurationAttachmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSUserPoolRegionalConfigurationAttachmentDeclaration<
  Props,
>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSUserPoolRegionalConfigurationAttachmentResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserPoolRegionalConfigurationAttachmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSUserPoolRegionalConfigurationAttachmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSUserPoolRegionalConfigurationAttachmentResource(fields);
}

/**
 * The AWSUserPoolRegionalConfigurationAttachment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSUserPoolRegionalConfigurationAttachment = Effect.fn(
  "AWSUserPoolRegionalConfigurationAttachment",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSUserPoolRegionalConfigurationAttachmentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSUserPoolRegionalConfigurationAttachmentPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSUserPoolRegionalConfigurationAttachmentResourceTypeSchema,
    {
      propsSchema: AWSUserPoolRegionalConfigurationAttachmentPropsSchema,
      requestSchema: AWSUserPoolRegionalConfigurationAttachmentRequestSchema,
      outputsSchema: AWSUserPoolRegionalConfigurationAttachmentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSUserPoolRegionalConfigurationAttachmentResource =
    createAWSUserPoolRegionalConfigurationAttachmentDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
