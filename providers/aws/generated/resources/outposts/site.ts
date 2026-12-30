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
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[\\S \\n]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^\\S[\\S ]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[\\S ]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9 -]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[A-Z]{2}$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:site\\/)?(os-[a-f0-9]{17})$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:site\\/(os-[a-f0-9]{17})$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_2),
}).annotate({ identifier: "Tag" });

const Address = Schema.Struct({
  ContactName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_3,
  ),
  ContactPhoneNumber: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(20),
    resourcePattern_4,
  ),
  AddressLine1: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(180),
    resourcePattern_3,
  ),
  AddressLine2: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(60), resourcePattern_3),
  ),
  AddressLine3: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(60), resourcePattern_3),
  ),
  City: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(50),
    resourcePattern_3,
  ),
  StateOrRegion: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(50),
    resourcePattern_3,
  ),
  DistrictOrCounty: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(60),
      resourcePattern_3,
    ),
  ),
  PostalCode: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(20),
    resourcePattern_5,
  ),
  CountryCode: Schema.String.check(
    Schema.isMinCodePoints(2),
    Schema.isMaxCodePoints(2),
    resourcePattern_6,
  ),
  Municipality: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(180), resourcePattern_3),
  ),
}).annotate({ identifier: "Address" });

const RackPhysicalProperties = Schema.Struct({
  PowerDrawKva: Schema.optionalKey(
    Schema.Literals([
      "POWER_5_KVA",
      "POWER_10_KVA",
      "POWER_15_KVA",
      "POWER_30_KVA",
    ]),
  ),
  PowerPhase: Schema.optionalKey(
    Schema.Literals(["SINGLE_PHASE", "THREE_PHASE"]),
  ),
  PowerConnector: Schema.optionalKey(
    Schema.Literals(["L6_30P", "IEC309", "AH530P7W", "AH532P6W", "CS8365C"]),
  ),
  PowerFeedDrop: Schema.optionalKey(
    Schema.Literals(["ABOVE_RACK", "BELOW_RACK"]),
  ),
  UplinkGbps: Schema.optionalKey(
    Schema.Literals(["UPLINK_1G", "UPLINK_10G", "UPLINK_40G", "UPLINK_100G"]),
  ),
  UplinkCount: Schema.optionalKey(
    Schema.Literals([
      "UPLINK_COUNT_1",
      "UPLINK_COUNT_2",
      "UPLINK_COUNT_3",
      "UPLINK_COUNT_4",
      "UPLINK_COUNT_5",
      "UPLINK_COUNT_6",
      "UPLINK_COUNT_7",
      "UPLINK_COUNT_8",
      "UPLINK_COUNT_12",
      "UPLINK_COUNT_16",
    ]),
  ),
  FiberOpticCableType: Schema.optionalKey(
    Schema.Literals(["SINGLE_MODE", "MULTI_MODE"]),
  ),
  OpticalStandard: Schema.optionalKey(
    Schema.Literals([
      "OPTIC_10GBASE_SR",
      "OPTIC_10GBASE_IR",
      "OPTIC_10GBASE_LR",
      "OPTIC_40GBASE_SR",
      "OPTIC_40GBASE_ESR",
      "OPTIC_40GBASE_IR4_LR4L",
      "OPTIC_40GBASE_LR4",
      "OPTIC_100GBASE_SR4",
      "OPTIC_100GBASE_CWDM4",
      "OPTIC_100GBASE_LR4",
      "OPTIC_100G_PSM4_MSA",
      "OPTIC_1000BASE_LX",
      "OPTIC_1000BASE_SX",
    ]),
  ),
  MaximumSupportedWeightLbs: Schema.optionalKey(
    Schema.Literals([
      "NO_LIMIT",
      "MAX_1400_LBS",
      "MAX_1600_LBS",
      "MAX_1800_LBS",
      "MAX_2000_LBS",
    ]),
  ),
}).annotate({ identifier: "RackPhysicalProperties" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1000),
    resourcePattern_4,
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1001),
      resourcePattern_4,
    ),
  ),
  Notes: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2000),
      resourcePattern_2,
    ),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  OperatingAddress: Schema.optionalKey(Address),
  ShippingAddress: Schema.optionalKey(Address),
  RackPhysicalProperties: Schema.optionalKey(RackPhysicalProperties),
});

export type AWSSiteProps = typeof AWSSitePropsSchema.Type;

export const AWSSiteResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "outposts",
  resource: "site",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["OperatingAddress"], ["ShippingAddress"]],
  },
  primaryIdentifier: ["/properties/SiteArn"],
});

export const AWSSitePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSiteResourceSchema,
);

export type AWSSiteOutputs = typeof AWSSiteOutputsSchema.Type;

export const AWSSiteOutputsSchema = Schema.Struct({
  SiteId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_7,
    ),
  ),
  SiteArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_8,
    ),
  ),
});

export type AWSSiteRequest = typeof AWSSiteRequestSchema.Type;

export const AWSSiteRequestSchema = ResourceInputProperties;

/**
 * The AWSSiteResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSiteResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("outposts"),
  resource: Schema.tag("site"),
});

/**
 * The AWSSiteResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSiteResource<Props = AWSSiteProps> extends ResourceDeclaration<
  typeof AWSSiteResourceTypeSchema.Type,
  Props
> {
  /**
   * The SiteId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SiteId() {
    return this.readOutput(
      "SiteId",
      Schema.requiredKey(AWSSiteOutputsSchema.fields.SiteId),
    );
  }
  /**
   * The SiteArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SiteArn() {
    return this.readOutput(
      "SiteArn",
      Schema.requiredKey(AWSSiteOutputsSchema.fields.SiteArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSiteOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSSiteOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSiteDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSiteDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSSiteResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSiteResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSiteResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSiteResource(fields);
}

/**
 * The AWSSite function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSite = Effect.fn("AWSSite")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSiteProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSSitePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSSiteResourceTypeSchema, {
    propsSchema: AWSSitePropsSchema,
    requestSchema: AWSSiteRequestSchema,
    outputsSchema: AWSSiteOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSSiteResource = createAWSSiteDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
