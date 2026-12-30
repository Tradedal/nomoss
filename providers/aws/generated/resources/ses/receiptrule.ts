// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const ConnectAction = Schema.Struct({
  InstanceARN: Schema.String,
  IAMRoleARN: Schema.String,
}).annotate({ identifier: "ConnectAction" });

const BounceAction = Schema.Struct({
  Sender: Schema.String,
  SmtpReplyCode: Schema.String,
  Message: Schema.String,
  TopicArn: Schema.optionalKey(Schema.String),
  StatusCode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "BounceAction" });

const S3Action = Schema.Struct({
  ObjectKeyPrefix: Schema.optionalKey(Schema.String),
  BucketName: Schema.String,
  IamRoleArn: Schema.optionalKey(Schema.String),
  KmsKeyArn: Schema.optionalKey(Schema.String),
  TopicArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "S3Action" });

const StopAction = Schema.Struct({
  Scope: Schema.String,
  TopicArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "StopAction" });

const SNSAction = Schema.Struct({
  TopicArn: Schema.optionalKey(Schema.String),
  Encoding: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SNSAction" });

const WorkmailAction = Schema.Struct({
  TopicArn: Schema.optionalKey(Schema.String),
  OrganizationArn: Schema.String,
}).annotate({ identifier: "WorkmailAction" });

const AddHeaderAction = Schema.Struct({
  HeaderName: Schema.String,
  HeaderValue: Schema.String,
}).annotate({ identifier: "AddHeaderAction" });

const LambdaAction = Schema.Struct({
  InvocationType: Schema.optionalKey(Schema.String),
  FunctionArn: Schema.String,
  TopicArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "LambdaAction" });

const Action = Schema.Struct({
  ConnectAction: Schema.optionalKey(ConnectAction),
  BounceAction: Schema.optionalKey(BounceAction),
  S3Action: Schema.optionalKey(S3Action),
  StopAction: Schema.optionalKey(StopAction),
  SNSAction: Schema.optionalKey(SNSAction),
  WorkmailAction: Schema.optionalKey(WorkmailAction),
  AddHeaderAction: Schema.optionalKey(AddHeaderAction),
  LambdaAction: Schema.optionalKey(LambdaAction),
}).annotate({ identifier: "Action" });

const Rule = Schema.Struct({
  ScanEnabled: Schema.optionalKey(Schema.Boolean),
  Recipients: Schema.optionalKey(Schema.Array(Schema.String)),
  Actions: Schema.optionalKey(Schema.Array(Action)),
  Enabled: Schema.optionalKey(Schema.Boolean),
  Name: Schema.optionalKey(Schema.String),
  TlsPolicy: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Rule" });

const ResourceInputProperties = Schema.Struct({
  After: Schema.optionalKey(Schema.String),
  Rule: Rule,
  RuleSetName: Schema.String,
});

export type AWSReceiptRuleProps = typeof AWSReceiptRulePropsSchema.Type;

export const AWSReceiptRuleResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "ses",
    resource: "receiptrule",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["RuleSetName"]],
    },
    primaryIdentifier: ["/properties/Id"],
  },
);

export const AWSReceiptRulePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSReceiptRuleResourceSchema,
);

export type AWSReceiptRuleOutputs = typeof AWSReceiptRuleOutputsSchema.Type;

export const AWSReceiptRuleOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSReceiptRuleRequest = typeof AWSReceiptRuleRequestSchema.Type;

export const AWSReceiptRuleRequestSchema = ResourceInputProperties;

/**
 * The AWSReceiptRuleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSReceiptRuleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ses"),
  resource: Schema.tag("receiptrule"),
});

/**
 * The AWSReceiptRuleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSReceiptRuleResource<
  Props = AWSReceiptRuleProps,
> extends ResourceDeclaration<
  typeof AWSReceiptRuleResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSReceiptRuleOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSReceiptRuleOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSReceiptRuleOutputsSchema.fields, name);
  }
}

/**
 * The createAWSReceiptRuleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSReceiptRuleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSReceiptRuleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSReceiptRuleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSReceiptRuleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSReceiptRuleResource(fields);
}

/**
 * The AWSReceiptRule function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSReceiptRule = Effect.fn("AWSReceiptRule")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSReceiptRuleProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSReceiptRulePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSReceiptRuleResourceTypeSchema,
    {
      propsSchema: AWSReceiptRulePropsSchema,
      requestSchema: AWSReceiptRuleRequestSchema,
      outputsSchema: AWSReceiptRuleOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSReceiptRuleResource = createAWSReceiptRuleDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
