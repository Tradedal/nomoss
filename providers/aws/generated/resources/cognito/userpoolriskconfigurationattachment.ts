// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const RiskExceptionConfigurationType = Schema.Struct({
  BlockedIPRangeList: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isUnique()),
  ),
  SkippedIPRangeList: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "RiskExceptionConfigurationType" });

const CompromisedCredentialsActionsType = Schema.Struct({
  EventAction: Schema.String,
}).annotate({ identifier: "CompromisedCredentialsActionsType" });

const CompromisedCredentialsRiskConfigurationType = Schema.Struct({
  Actions: CompromisedCredentialsActionsType,
  EventFilter: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "CompromisedCredentialsRiskConfigurationType" });

const AccountTakeoverActionType = Schema.Struct({
  EventAction: Schema.String,
  Notify: Schema.Boolean,
}).annotate({ identifier: "AccountTakeoverActionType" });

const AccountTakeoverActionsType = Schema.Struct({
  HighAction: Schema.optionalKey(AccountTakeoverActionType),
  LowAction: Schema.optionalKey(AccountTakeoverActionType),
  MediumAction: Schema.optionalKey(AccountTakeoverActionType),
}).annotate({ identifier: "AccountTakeoverActionsType" });

const NotifyEmailType = Schema.Struct({
  HtmlBody: Schema.optionalKey(Schema.String),
  Subject: Schema.String,
  TextBody: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "NotifyEmailType" });

const NotifyConfigurationType = Schema.Struct({
  BlockEmail: Schema.optionalKey(NotifyEmailType),
  MfaEmail: Schema.optionalKey(NotifyEmailType),
  NoActionEmail: Schema.optionalKey(NotifyEmailType),
  From: Schema.optionalKey(Schema.String),
  ReplyTo: Schema.optionalKey(Schema.String),
  SourceArn: Schema.String,
}).annotate({ identifier: "NotifyConfigurationType" });

const AccountTakeoverRiskConfigurationType = Schema.Struct({
  Actions: AccountTakeoverActionsType,
  NotifyConfiguration: Schema.optionalKey(NotifyConfigurationType),
}).annotate({ identifier: "AccountTakeoverRiskConfigurationType" });

export type AWSUserPoolRiskConfigurationAttachmentProps =
  typeof AWSUserPoolRiskConfigurationAttachmentPropsSchema.Type;

export const AWSUserPoolRiskConfigurationAttachmentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cognito",
    resource: "userpoolriskconfigurationattachment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["UserPoolId"], ["ClientId"]],
    },
    primaryIdentifier: ["/properties/UserPoolId", "/properties/ClientId"],
  });

export const AWSUserPoolRiskConfigurationAttachmentPropsSchema =
  annotateResourceSchema(
    Schema.Struct({
      UserPoolId: Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("cognito"),
              resource: Schema.Literal("userpool"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["UserPoolId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String,
      ]),
      ClientId: Schema.String,
      RiskExceptionConfiguration: Schema.optionalKey(
        RiskExceptionConfigurationType,
      ),
      CompromisedCredentialsRiskConfiguration: Schema.optionalKey(
        CompromisedCredentialsRiskConfigurationType,
      ),
      AccountTakeoverRiskConfiguration: Schema.optionalKey(
        AccountTakeoverRiskConfigurationType,
      ),
    }),
    AWSUserPoolRiskConfigurationAttachmentResourceSchema,
  );

export type AWSUserPoolRiskConfigurationAttachmentOutputs =
  typeof AWSUserPoolRiskConfigurationAttachmentOutputsSchema.Type;

export const AWSUserPoolRiskConfigurationAttachmentOutputsSchema =
  Schema.Struct({ UserPoolId: Schema.String, ClientId: Schema.String });

export type AWSUserPoolRiskConfigurationAttachmentRequest =
  typeof AWSUserPoolRiskConfigurationAttachmentRequestSchema.Type;

export const AWSUserPoolRiskConfigurationAttachmentRequestSchema =
  Schema.Struct({
    UserPoolId: Schema.String,
    ClientId: Schema.String,
    RiskExceptionConfiguration: Schema.optionalKey(
      RiskExceptionConfigurationType,
    ),
    CompromisedCredentialsRiskConfiguration: Schema.optionalKey(
      CompromisedCredentialsRiskConfigurationType,
    ),
    AccountTakeoverRiskConfiguration: Schema.optionalKey(
      AccountTakeoverRiskConfigurationType,
    ),
  });

/**
 * The AWSUserPoolRiskConfigurationAttachmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSUserPoolRiskConfigurationAttachmentResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("cognito"),
    resource: Schema.tag("userpoolriskconfigurationattachment"),
  });

/**
 * The AWSUserPoolRiskConfigurationAttachmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSUserPoolRiskConfigurationAttachmentResource<
  Props = AWSUserPoolRiskConfigurationAttachmentProps,
> extends ResourceDeclaration<
  typeof AWSUserPoolRiskConfigurationAttachmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The UserPoolId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UserPoolId() {
    return this.readOutput(
      "UserPoolId",
      AWSUserPoolRiskConfigurationAttachmentOutputsSchema.fields.UserPoolId,
    );
  }
  /**
   * The ClientId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClientId() {
    return this.readOutput(
      "ClientId",
      AWSUserPoolRiskConfigurationAttachmentOutputsSchema.fields.ClientId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSUserPoolRiskConfigurationAttachmentOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSUserPoolRiskConfigurationAttachmentOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSUserPoolRiskConfigurationAttachmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSUserPoolRiskConfigurationAttachmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSUserPoolRiskConfigurationAttachmentResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserPoolRiskConfigurationAttachmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSUserPoolRiskConfigurationAttachmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSUserPoolRiskConfigurationAttachmentResource(fields);
}

/**
 * The AWSUserPoolRiskConfigurationAttachment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSUserPoolRiskConfigurationAttachment = Effect.fn(
  "AWSUserPoolRiskConfigurationAttachment",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSUserPoolRiskConfigurationAttachmentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSUserPoolRiskConfigurationAttachmentPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSUserPoolRiskConfigurationAttachmentResourceTypeSchema,
    {
      propsSchema: AWSUserPoolRiskConfigurationAttachmentPropsSchema,
      requestSchema: AWSUserPoolRiskConfigurationAttachmentRequestSchema,
      outputsSchema: AWSUserPoolRiskConfigurationAttachmentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSUserPoolRiskConfigurationAttachmentResource =
    createAWSUserPoolRiskConfigurationAttachmentDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
