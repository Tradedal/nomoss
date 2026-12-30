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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9 ]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[!&'()*+,\\-./:;?=%@\\[\\]_{}|<>~^`\"]$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[\\w\\.\\-]+@[\\w\\.\\-]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^\\+?([0-9 \\t\\-()\\/]{7,})(?:\\s*(?:#|x\\.?|ext\\.?|extension) \\t*(\\d+))?$",
    "u",
  ),
);

const X12InterchangeControlHeaders = Schema.Struct({
  SenderIdQualifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2),
      Schema.isMaxCodePoints(2),
      resourcePattern_1,
    ),
  ),
  SenderId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(15),
      Schema.isMaxCodePoints(15),
      resourcePattern_2,
    ),
  ),
  ReceiverIdQualifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2),
      Schema.isMaxCodePoints(2),
      resourcePattern_1,
    ),
  ),
  ReceiverId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(15),
      Schema.isMaxCodePoints(15),
      resourcePattern_2,
    ),
  ),
  RepetitionSeparator: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1)),
  ),
  AcknowledgmentRequestedCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1),
      resourcePattern_1,
    ),
  ),
  UsageIndicatorCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1),
      resourcePattern_1,
    ),
  ),
}).annotate({ identifier: "X12InterchangeControlHeaders" });

const X12FunctionalGroupHeaders = Schema.Struct({
  ApplicationSenderCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2),
      Schema.isMaxCodePoints(15),
      resourcePattern_2,
    ),
  ),
  ApplicationReceiverCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2),
      Schema.isMaxCodePoints(15),
      resourcePattern_2,
    ),
  ),
  ResponsibleAgencyCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2),
      resourcePattern_1,
    ),
  ),
}).annotate({ identifier: "X12FunctionalGroupHeaders" });

const X12Delimiters = Schema.Struct({
  ComponentSeparator: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1),
      resourcePattern_3,
    ),
  ),
  DataElementSeparator: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1),
      resourcePattern_3,
    ),
  ),
  SegmentTerminator: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1),
      resourcePattern_3,
    ),
  ),
}).annotate({ identifier: "X12Delimiters" });

const X12ControlNumbers = Schema.Struct({
  StartingInterchangeControlNumber: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(999999999),
    ),
  ),
  StartingFunctionalGroupControlNumber: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(999999999),
    ),
  ),
  StartingTransactionSetControlNumber: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(999999999),
    ),
  ),
}).annotate({ identifier: "X12ControlNumbers" });

const X12GS05TimeFormat = Schema.Literals([
  "HHMM",
  "HHMMSS",
  "HHMMSSDD",
]).annotate({ identifier: "X12GS05TimeFormat" });

const X12OutboundEdiHeaders = Schema.Struct({
  InterchangeControlHeaders: Schema.optionalKey(X12InterchangeControlHeaders),
  FunctionalGroupHeaders: Schema.optionalKey(X12FunctionalGroupHeaders),
  Delimiters: Schema.optionalKey(X12Delimiters),
  ValidateEdi: Schema.optionalKey(Schema.Boolean),
  ControlNumbers: Schema.optionalKey(X12ControlNumbers),
  Gs05TimeFormat: Schema.optionalKey(X12GS05TimeFormat),
}).annotate({ identifier: "X12OutboundEdiHeaders" });

const WrapFormat = Schema.Literals([
  "SEGMENT",
  "ONE_LINE",
  "LINE_LENGTH",
]).annotate({ identifier: "WrapFormat" });

const LineTerminator = Schema.Literals(["CRLF", "LF", "CR"]).annotate({
  identifier: "LineTerminator",
});

const WrapOptions = Schema.Struct({
  WrapBy: Schema.optionalKey(WrapFormat),
  LineTerminator: Schema.optionalKey(LineTerminator),
  LineLength: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
}).annotate({ identifier: "WrapOptions" });

const X12Envelope = Schema.Struct({
  Common: Schema.optionalKey(X12OutboundEdiHeaders),
  WrapOptions: Schema.optionalKey(WrapOptions),
}).annotate({ identifier: "X12Envelope" });

const OutboundEdiOptions = Schema.Union(
  [Schema.Struct({ X12: X12Envelope }).annotate({ title: "X12" })],
  { mode: "oneOf" },
).annotate({ identifier: "OutboundEdiOptions" });

const X12FunctionalAcknowledgment = Schema.Literals([
  "DO_NOT_GENERATE",
  "GENERATE_ALL_SEGMENTS",
  "GENERATE_WITHOUT_TRANSACTION_SET_RESPONSE_LOOP",
]).annotate({ identifier: "X12FunctionalAcknowledgment" });

const X12TechnicalAcknowledgment = Schema.Literals([
  "DO_NOT_GENERATE",
  "GENERATE_ALL_SEGMENTS",
]).annotate({ identifier: "X12TechnicalAcknowledgment" });

const X12AcknowledgmentOptions = Schema.Struct({
  FunctionalAcknowledgment: X12FunctionalAcknowledgment,
  TechnicalAcknowledgment: X12TechnicalAcknowledgment,
}).annotate({ identifier: "X12AcknowledgmentOptions" });

const X12InboundEdiOptions = Schema.Struct({
  AcknowledgmentOptions: Schema.optionalKey(X12AcknowledgmentOptions),
}).annotate({ identifier: "X12InboundEdiOptions" });

const InboundEdiOptions = Schema.Struct({
  X12: Schema.optionalKey(X12InboundEdiOptions),
}).annotate({ identifier: "InboundEdiOptions" });

const CapabilityOptions = Schema.Struct({
  OutboundEdi: Schema.optionalKey(OutboundEdiOptions),
  InboundEdi: Schema.optionalKey(InboundEdiOptions),
}).annotate({ identifier: "CapabilityOptions" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Capabilities: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_4,
    ),
  ),
  CapabilityOptions: Schema.optionalKey(CapabilityOptions),
  Email: Schema.String.check(
    Schema.isMinCodePoints(5),
    Schema.isMaxCodePoints(254),
    resourcePattern_5,
  ),
  Name: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(254)),
  Phone: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7),
      Schema.isMaxCodePoints(22),
      resourcePattern_6,
    ),
  ),
  ProfileId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_4,
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
});

export type AWSPartnershipProps = typeof AWSPartnershipPropsSchema.Type;

export const AWSPartnershipResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "b2bi",
    resource: "partnership",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Email"], ["Phone"], ["ProfileId"]],
    },
    primaryIdentifier: ["/properties/PartnershipId"],
  },
);

export const AWSPartnershipPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPartnershipResourceSchema,
);

export type AWSPartnershipOutputs = typeof AWSPartnershipOutputsSchema.Type;

export const AWSPartnershipOutputsSchema = Schema.Struct({
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  ModifiedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  PartnershipArn: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  PartnershipId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_4,
    ),
  ),
  TradingPartnerId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_4,
    ),
  ),
});

export type AWSPartnershipRequest = typeof AWSPartnershipRequestSchema.Type;

export const AWSPartnershipRequestSchema = ResourceInputProperties;

/**
 * The AWSPartnershipResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPartnershipResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("b2bi"),
  resource: Schema.tag("partnership"),
});

/**
 * The AWSPartnershipResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPartnershipResource<
  Props = AWSPartnershipProps,
> extends ResourceDeclaration<
  typeof AWSPartnershipResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSPartnershipOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The ModifiedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModifiedAt() {
    return this.readOutput(
      "ModifiedAt",
      Schema.requiredKey(AWSPartnershipOutputsSchema.fields.ModifiedAt),
    );
  }
  /**
   * The PartnershipArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PartnershipArn() {
    return this.readOutput(
      "PartnershipArn",
      Schema.requiredKey(AWSPartnershipOutputsSchema.fields.PartnershipArn),
    );
  }
  /**
   * The PartnershipId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PartnershipId() {
    return this.readOutput(
      "PartnershipId",
      Schema.requiredKey(AWSPartnershipOutputsSchema.fields.PartnershipId),
    );
  }
  /**
   * The TradingPartnerId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TradingPartnerId() {
    return this.readOutput(
      "TradingPartnerId",
      Schema.requiredKey(AWSPartnershipOutputsSchema.fields.TradingPartnerId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPartnershipOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPartnershipOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPartnershipDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPartnershipDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPartnershipResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPartnershipResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPartnershipResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPartnershipResource(fields);
}

/**
 * The AWSPartnership function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPartnership = Effect.fn("AWSPartnership")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPartnershipProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPartnershipPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPartnershipResourceTypeSchema,
    {
      propsSchema: AWSPartnershipPropsSchema,
      requestSchema: AWSPartnershipRequestSchema,
      outputsSchema: AWSPartnershipOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPartnershipResource = createAWSPartnershipDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
