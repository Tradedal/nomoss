// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const Template = Schema.Struct({
  Version: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Template" });

const TemplateConfiguration = Schema.Struct({
  SMSTemplate: Schema.optionalKey(Template),
  EmailTemplate: Schema.optionalKey(Template),
  PushTemplate: Schema.optionalKey(Template),
  VoiceTemplate: Schema.optionalKey(Template),
}).annotate({ identifier: "TemplateConfiguration" });

const Message = Schema.Struct({
  Action: Schema.optionalKey(Schema.String),
  MediaUrl: Schema.optionalKey(Schema.String),
  TimeToLive: Schema.optionalKey(Schema.Int),
  ImageSmallIconUrl: Schema.optionalKey(Schema.String),
  ImageUrl: Schema.optionalKey(Schema.String),
  Title: Schema.optionalKey(Schema.String),
  Url: Schema.optionalKey(Schema.String),
  JsonBody: Schema.optionalKey(Schema.String),
  ImageIconUrl: Schema.optionalKey(Schema.String),
  SilentPush: Schema.optionalKey(Schema.Boolean),
  Body: Schema.optionalKey(Schema.String),
  RawContent: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Message" });

const InAppMessageBodyConfig = Schema.Struct({
  Alignment: Schema.optionalKey(Schema.String),
  TextColor: Schema.optionalKey(Schema.String),
  Body: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "InAppMessageBodyConfig" });

const OverrideButtonConfiguration = Schema.Struct({
  ButtonAction: Schema.optionalKey(Schema.String),
  Link: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "OverrideButtonConfiguration" });

const DefaultButtonConfiguration = Schema.Struct({
  ButtonAction: Schema.optionalKey(Schema.String),
  BorderRadius: Schema.optionalKey(Schema.Int),
  Text: Schema.optionalKey(Schema.String),
  TextColor: Schema.optionalKey(Schema.String),
  Link: Schema.optionalKey(Schema.String),
  BackgroundColor: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DefaultButtonConfiguration" });

const InAppMessageButton = Schema.Struct({
  IOS: Schema.optionalKey(OverrideButtonConfiguration),
  Web: Schema.optionalKey(OverrideButtonConfiguration),
  DefaultConfig: Schema.optionalKey(DefaultButtonConfiguration),
  Android: Schema.optionalKey(OverrideButtonConfiguration),
}).annotate({ identifier: "InAppMessageButton" });

const InAppMessageHeaderConfig = Schema.Struct({
  Alignment: Schema.optionalKey(Schema.String),
  TextColor: Schema.optionalKey(Schema.String),
  Header: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "InAppMessageHeaderConfig" });

const InAppMessageContent = Schema.Struct({
  BodyConfig: Schema.optionalKey(InAppMessageBodyConfig),
  SecondaryBtn: Schema.optionalKey(InAppMessageButton),
  ImageUrl: Schema.optionalKey(Schema.String),
  PrimaryBtn: Schema.optionalKey(InAppMessageButton),
  HeaderConfig: Schema.optionalKey(InAppMessageHeaderConfig),
  BackgroundColor: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "InAppMessageContent" });

const ResourceInputItems = Schema.Array(InAppMessageContent);

const CampaignInAppMessage = Schema.Struct({
  CustomConfig: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema),
  ),
  Layout: Schema.optionalKey(Schema.String),
  Content: Schema.optionalKey(ResourceInputItems),
}).annotate({ identifier: "CampaignInAppMessage" });

const CampaignEmailMessage = Schema.Struct({
  Title: Schema.optionalKey(Schema.String),
  FromAddress: Schema.optionalKey(Schema.String),
  HtmlBody: Schema.optionalKey(Schema.String),
  Body: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CampaignEmailMessage" });

const CampaignSmsMessage = Schema.Struct({
  EntityId: Schema.optionalKey(Schema.String),
  OriginationNumber: Schema.optionalKey(Schema.String),
  SenderId: Schema.optionalKey(Schema.String),
  Body: Schema.optionalKey(Schema.String),
  MessageType: Schema.optionalKey(Schema.String),
  TemplateId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CampaignSmsMessage" });

const CampaignCustomMessage = Schema.Struct({
  Data: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CampaignCustomMessage" });

const MessageConfiguration = Schema.Struct({
  APNSMessage: Schema.optionalKey(Message),
  BaiduMessage: Schema.optionalKey(Message),
  DefaultMessage: Schema.optionalKey(Message),
  InAppMessage: Schema.optionalKey(CampaignInAppMessage),
  EmailMessage: Schema.optionalKey(CampaignEmailMessage),
  GCMMessage: Schema.optionalKey(Message),
  SMSMessage: Schema.optionalKey(CampaignSmsMessage),
  CustomMessage: Schema.optionalKey(CampaignCustomMessage),
  ADMMessage: Schema.optionalKey(Message),
}).annotate({ identifier: "MessageConfiguration" });

const QuietTime = Schema.Struct({
  Start: Schema.String,
  End: Schema.String,
}).annotate({ identifier: "QuietTime" });

const SetDimension = Schema.Struct({
  Values: Schema.optionalKey(Schema.Array(Schema.String)),
  DimensionType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SetDimension" });

const EventDimensions = Schema.Struct({
  Attributes: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema),
  ),
  Metrics: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema),
  ),
  EventType: Schema.optionalKey(SetDimension),
}).annotate({ identifier: "EventDimensions" });

const CampaignEventFilter = Schema.Struct({
  Dimensions: Schema.optionalKey(EventDimensions),
  FilterType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CampaignEventFilter" });

const Schedule = Schema.Struct({
  TimeZone: Schema.optionalKey(Schema.String),
  QuietTime: Schema.optionalKey(QuietTime),
  EndTime: Schema.optionalKey(Schema.String),
  StartTime: Schema.optionalKey(Schema.String),
  Frequency: Schema.optionalKey(Schema.String),
  EventFilter: Schema.optionalKey(CampaignEventFilter),
  IsLocalTime: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "Schedule" });

const CustomDeliveryConfiguration = Schema.Struct({
  EndpointTypes: Schema.optionalKey(Schema.Array(Schema.String)),
  DeliveryUri: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CustomDeliveryConfiguration" });

const WriteTreatmentResource = Schema.Struct({
  TreatmentDescription: Schema.optionalKey(Schema.String),
  MessageConfiguration: Schema.optionalKey(MessageConfiguration),
  Schedule: Schema.optionalKey(Schedule),
  TemplateConfiguration: Schema.optionalKey(TemplateConfiguration),
  CustomDeliveryConfiguration: Schema.optionalKey(CustomDeliveryConfiguration),
  SizePercent: Schema.optionalKey(Schema.Int),
  TreatmentName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "WriteTreatmentResource" });

const Limits = Schema.Struct({
  MessagesPerSecond: Schema.optionalKey(Schema.Int),
  Daily: Schema.optionalKey(Schema.Int),
  MaximumDuration: Schema.optionalKey(Schema.Int),
  Total: Schema.optionalKey(Schema.Int),
  Session: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "Limits" });

const Schedule_1 = Schema.Struct({
  TimeZone: Schema.optionalKey(Schema.String),
  QuietTime: Schema.optionalKey(QuietTime),
  EndTime: Schema.optionalKey(Schema.String),
  StartTime: Schema.optionalKey(Schema.String),
  Frequency: Schema.optionalKey(Schema.String),
  EventFilter: Schema.optionalKey(CampaignEventFilter),
  IsLocalTime: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "Schedule_1" });

const CampaignHook = Schema.Struct({
  WebUrl: Schema.optionalKey(Schema.String),
  LambdaFunctionName: Schema.optionalKey(Schema.String),
  Mode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CampaignHook" });

const CampaignInAppMessage_1 = Schema.Struct({
  CustomConfig: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  Layout: Schema.optionalKey(Schema.String),
  Content: Schema.optionalKey(ResourceInputItems),
}).annotate({ identifier: "CampaignInAppMessage_1" });

const MessageConfiguration_1 = Schema.Struct({
  APNSMessage: Schema.optionalKey(Message),
  BaiduMessage: Schema.optionalKey(Message),
  DefaultMessage: Schema.optionalKey(Message),
  InAppMessage: Schema.optionalKey(CampaignInAppMessage_1),
  EmailMessage: Schema.optionalKey(CampaignEmailMessage),
  GCMMessage: Schema.optionalKey(Message),
  SMSMessage: Schema.optionalKey(CampaignSmsMessage),
  CustomMessage: Schema.optionalKey(CampaignCustomMessage),
  ADMMessage: Schema.optionalKey(Message),
}).annotate({ identifier: "MessageConfiguration_1" });

const EventDimensions_1 = Schema.Struct({
  Attributes: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  Metrics: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  EventType: Schema.optionalKey(SetDimension),
}).annotate({ identifier: "EventDimensions_1" });

const CampaignEventFilter_1 = Schema.Struct({
  Dimensions: Schema.optionalKey(EventDimensions_1),
  FilterType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CampaignEventFilter_1" });

const Schedule_2 = Schema.Struct({
  TimeZone: Schema.optionalKey(Schema.String),
  QuietTime: Schema.optionalKey(QuietTime),
  EndTime: Schema.optionalKey(Schema.String),
  StartTime: Schema.optionalKey(Schema.String),
  Frequency: Schema.optionalKey(Schema.String),
  EventFilter: Schema.optionalKey(CampaignEventFilter_1),
  IsLocalTime: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "Schedule_2" });

const WriteTreatmentResource_1 = Schema.Struct({
  TreatmentDescription: Schema.optionalKey(Schema.String),
  MessageConfiguration: Schema.optionalKey(MessageConfiguration_1),
  Schedule: Schema.optionalKey(Schedule_2),
  TemplateConfiguration: Schema.optionalKey(TemplateConfiguration),
  CustomDeliveryConfiguration: Schema.optionalKey(CustomDeliveryConfiguration),
  SizePercent: Schema.optionalKey(Schema.Int),
  TreatmentName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "WriteTreatmentResource_1" });

export type AWSCampaignProps = typeof AWSCampaignPropsSchema.Type;

export const AWSCampaignResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "pinpoint",
  resource: "campaign",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ApplicationId"]],
  },
  primaryIdentifier: ["/properties/CampaignId"],
});

export const AWSCampaignPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(Schema.String),
    SegmentId: Schema.String,
    Priority: Schema.optionalKey(Schema.Int),
    TemplateConfiguration: Schema.optionalKey(TemplateConfiguration),
    IsPaused: Schema.optionalKey(Schema.Boolean),
    AdditionalTreatments: Schema.optionalKey(
      Schema.Array(WriteTreatmentResource),
    ),
    Name: Schema.String,
    SegmentVersion: Schema.optionalKey(Schema.Int),
    TreatmentDescription: Schema.optionalKey(Schema.String),
    MessageConfiguration: Schema.optionalKey(MessageConfiguration),
    Limits: Schema.optionalKey(Limits),
    HoldoutPercent: Schema.optionalKey(Schema.Int),
    Schedule: Schedule_1,
    CustomDeliveryConfiguration: Schema.optionalKey(
      CustomDeliveryConfiguration,
    ),
    ApplicationId: Schema.String,
    CampaignHook: Schema.optionalKey(CampaignHook),
    Tags: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
    TreatmentName: Schema.optionalKey(Schema.String),
  }),
  AWSCampaignResourceSchema,
);

export type AWSCampaignOutputs = typeof AWSCampaignOutputsSchema.Type;

export const AWSCampaignOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  CampaignId: Schema.optionalKey(Schema.String),
});

export type AWSCampaignRequest = typeof AWSCampaignRequestSchema.Type;

export const AWSCampaignRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(Schema.String),
  SegmentId: Schema.String,
  Priority: Schema.optionalKey(Schema.Int),
  TemplateConfiguration: Schema.optionalKey(TemplateConfiguration),
  IsPaused: Schema.optionalKey(Schema.Boolean),
  AdditionalTreatments: Schema.optionalKey(
    Schema.Array(WriteTreatmentResource_1),
  ),
  Name: Schema.String,
  SegmentVersion: Schema.optionalKey(Schema.Int),
  TreatmentDescription: Schema.optionalKey(Schema.String),
  MessageConfiguration: Schema.optionalKey(MessageConfiguration_1),
  Limits: Schema.optionalKey(Limits),
  HoldoutPercent: Schema.optionalKey(Schema.Int),
  Schedule: Schedule_2,
  CustomDeliveryConfiguration: Schema.optionalKey(CustomDeliveryConfiguration),
  ApplicationId: Schema.String,
  CampaignHook: Schema.optionalKey(CampaignHook),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  TreatmentName: Schema.optionalKey(Schema.String),
});

/**
 * The AWSCampaignResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCampaignResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("pinpoint"),
  resource: Schema.tag("campaign"),
});

/**
 * The AWSCampaignResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCampaignResource<
  Props = AWSCampaignProps,
> extends ResourceDeclaration<
  typeof AWSCampaignResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSCampaignOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CampaignId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CampaignId() {
    return this.readOutput(
      "CampaignId",
      Schema.requiredKey(AWSCampaignOutputsSchema.fields.CampaignId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCampaignOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCampaignOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCampaignDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCampaignDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCampaignResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCampaignResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCampaignResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCampaignResource(fields);
}

/**
 * The AWSCampaign function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCampaign = Effect.fn("AWSCampaign")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCampaignProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSCampaignPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCampaignResourceTypeSchema,
    {
      propsSchema: AWSCampaignPropsSchema,
      requestSchema: AWSCampaignRequestSchema,
      outputsSchema: AWSCampaignOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCampaignResource = createAWSCampaignDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
