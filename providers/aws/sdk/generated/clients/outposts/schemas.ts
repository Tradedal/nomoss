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
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^cap-[a-f0-9]{17}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost\\/)?op-[a-f0-9]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S \\n]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^oo-[a-f0-9]{17}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:quote\\/)?oq-[a-f0-9]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^oqo-[a-f0-9]{17}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S ]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S ]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:site\\/)?(os-[a-f0-9]{17})$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z]+-){1,3}([a-zA-Z]+)?(\\d+[a-zA-Z]?)?$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z]+\\d-[a-zA-Z]+\\d$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z]{2}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S \\n]*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^op-[a-f0-9]{17}$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(\\w+)$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^OR-[A-Z0-9]{7}$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9+/=]{1,1024}$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(\\d+)##(\\S+)$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost\\/op-[a-f0-9]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{10}$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9\\-\\.]+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9-]*$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9]+[a-z0-9-]*[a-z0-9]+$", "u"),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[ A-Za-z]+$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S[\\S ]*$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:([a-z\\d-]+)\\/)[a-z]{2,8}-[a-f0-9]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9/+]{43}=$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([0-9]{1,3}\\.){3}[0-9]{1,3}$", "u"),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^((arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost\\/)?op-[a-f0-9]{17})?$",
      "u",
    ),
  ),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:site\\/(os-[a-f0-9]{17})$",
      "u",
    ),
  ),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9-]+$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^vpce-[a-f0-9]+$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws([a-z-]+)?:iam::\\d{12}:role\\/[a-zA-Z_0-9+=,.@\\-_\\/]+$",
      "u",
    ),
  ),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^oq-[a-f0-9]{17}$", "u")),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\+[1-9][0-9]{1,18}$", "u")),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9 -]+$", "u")),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9\\-]+\\.[a-z0-9\\-]+$", "u")),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^i-[0-9a-z]+$", "u")),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([0-9]{1,3}\\.){3}[0-9]{1,3}:[0-9]{1,5}$", "u"),
  ),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([0-9]{1,3}\\.){3}[0-9]{1,3}\\/[0-9]{1,2}$", "u"),
  ),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^ooi-[a-f0-9]{17}$", "u")),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?:.{1,200}\\/)?(?:[a-z0-9-_A-Z])+$", "u"),
  ),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$", "u"),
  ),
);

export const CancelCapacityTaskInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CapacityTaskId: Schema_String.check(
      Schema_isMinCodePoints(21),
      Schema_isMaxCodePoints(21),
      schemaPattern,
    ),
    OutpostIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(180),
      schemaPattern_2,
    ),
  }),
);

export type CancelCapacityTaskInput = typeof CancelCapacityTaskInput.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const NotFoundException = AccessDeniedException;

export type NotFoundException = typeof NotFoundException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const CancelOrderInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrderId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern_4,
    ),
  }),
);

export type CancelOrderInput = typeof CancelOrderInput.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const DeleteOutpostInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OutpostId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(180),
      schemaPattern_2,
    ),
  }),
);

export type DeleteOutpostInput = typeof DeleteOutpostInput.Type;

export const DeleteQuoteInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QuoteIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_5,
    ),
  }),
);

export type DeleteQuoteInput = typeof DeleteQuoteInput.Type;

export const DeleteSiteInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SiteId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_9,
    ),
  }),
);

export type DeleteSiteInput = typeof DeleteSiteInput.Type;

export const GetCapacityTaskInput = CancelCapacityTaskInput;

export type GetCapacityTaskInput = typeof GetCapacityTaskInput.Type;

export const GetCatalogItemInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogItemId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10),
      schemaPattern_17,
    ),
  }),
);

export type GetCatalogItemInput = typeof GetCatalogItemInput.Type;

export const GetConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_18,
    ),
  }),
);

export type GetConnectionRequest = typeof GetConnectionRequest.Type;

export const GetOrderInput = CancelOrderInput;

export type GetOrderInput = typeof GetOrderInput.Type;

export const GetOutpostInput = DeleteOutpostInput;

export type GetOutpostInput = typeof GetOutpostInput.Type;

export const GetOutpostBillingInformationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_19,
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      OutpostIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(180),
        schemaPattern_2,
      ),
    }),
  );

export type GetOutpostBillingInformationInput =
  typeof GetOutpostBillingInformationInput.Type;

export const GetOutpostInstanceTypesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OutpostId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(180),
        schemaPattern_2,
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_19,
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
);

export type GetOutpostInstanceTypesInput =
  typeof GetOutpostInstanceTypesInput.Type;

export const GetOutpostSupportedInstanceTypesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OutpostIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(180),
        schemaPattern_2,
      ),
      OrderId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(20),
            schemaPattern_4,
          ),
        ),
      ),
      AssetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern_21,
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_19,
          ),
        ),
      ),
    }),
  );

export type GetOutpostSupportedInstanceTypesInput =
  typeof GetOutpostSupportedInstanceTypesInput.Type;

export const GetPrivateConnectivityConfigInput = DeleteOutpostInput;

export type GetPrivateConnectivityConfigInput =
  typeof GetPrivateConnectivityConfigInput.Type;

export const GetQuoteInput = DeleteQuoteInput;

export type GetQuoteInput = typeof GetQuoteInput.Type;

export const GetRenewalPricingInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OutpostIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(180),
      schemaPattern_2,
    ),
  }),
);

export type GetRenewalPricingInput = typeof GetRenewalPricingInput.Type;

export const GetSiteInput = DeleteSiteInput;

export type GetSiteInput = typeof GetSiteInput.Type;

export const ListBlockingInstancesForCapacityTaskInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OutpostIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(180),
        schemaPattern_2,
      ),
      CapacityTaskId: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern,
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_19,
          ),
        ),
      ),
    }),
  );

export type ListBlockingInstancesForCapacityTaskInput =
  typeof ListBlockingInstancesForCapacityTaskInput.Type;

export const ListOrdersInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OutpostIdentifierFilter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(180),
          schemaPattern_2,
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
  }),
);

export type ListOrdersInput = typeof ListOrdersInput.Type;

export const ListOutpostsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    LifeCycleStatusFilter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(20),
            schemaPattern_26,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
      ),
    ),
    AvailabilityZoneFilter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_10,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
      ),
    ),
    AvailabilityZoneIdFilter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_11,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
      ),
    ),
  }),
);

export type ListOutpostsInput = typeof ListOutpostsInput.Type;

export const ListQuotesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
  }),
);

export type ListQuotesInput = typeof ListQuotesInput.Type;

export const ListSitesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    OperatingAddressCountryCodeFilter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(2),
            schemaPattern_12,
          ),
        ),
      ),
    ),
    OperatingAddressStateOrRegionFilter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(50),
            schemaPattern_27,
          ),
        ),
      ),
    ),
    OperatingAddressCityFilter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(50),
            schemaPattern_27,
          ),
        ),
      ),
    ),
  }),
);

export type ListSitesInput = typeof ListSitesInput.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1011),
      schemaPattern_28,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const StartConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeviceSerialNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_16,
        ),
      ),
    ),
    AssetId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_16,
    ),
    ClientPublicKey: Schema_String.check(
      Schema_isMinCodePoints(44),
      Schema_isMaxCodePoints(44),
      schemaPattern_29,
    ),
    NetworkInterfaceDeviceIndex: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(1).annotate({
        expected: "a value less than or equal to 1",
      }),
    ),
  }),
);

export type StartConnectionRequest = typeof StartConnectionRequest.Type;

export const StartConnectionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConnectionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_18,
          ),
        ),
      ),
      UnderlayIpAddress: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(7),
            Schema_isMaxCodePoints(15),
            schemaPattern_30,
          ),
        ),
      ),
    }),
);

export type StartConnectionResponseContent =
  typeof StartConnectionResponseContent.Type;

export const StartOutpostDecommissionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OutpostIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(180),
        schemaPattern_2,
      ),
      ValidateOnly: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
);

export type StartOutpostDecommissionInput =
  typeof StartOutpostDecommissionInput.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1011),
      schemaPattern_28,
    ),
    TagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_31,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateSiteInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SiteId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_9,
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_7,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1001),
          schemaPattern_7,
        ),
      ),
    ),
    Notes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type UpdateSiteInput = typeof UpdateSiteInput.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const LineItemRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogItemId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(10),
          schemaPattern_17,
        ),
      ),
    ),
    Quantity: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "LineItemRequest" }),
);

export type LineItemRequest = typeof LineItemRequest.Type;

export const PaymentOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PaymentOption" }),
);

export type PaymentOption = typeof PaymentOption.Type;

export const PaymentTerm = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PaymentTerm" }),
);

export type PaymentTerm = typeof PaymentTerm.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_31,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const SupportedHardwareType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SupportedHardwareType" }),
);

export type SupportedHardwareType = typeof SupportedHardwareType.Type;

export const VpcInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VpcId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(25),
          schemaPattern_34,
        ),
      ),
    ),
    SubnetIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(25),
            schemaPattern_34,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
    VpcEndpointId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(25),
          schemaPattern_35,
        ),
      ),
    ),
  }).annotate({ identifier: "VpcInformation" }),
);

export type VpcInformation = typeof VpcInformation.Type;

export const CurrencyCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CurrencyCode" }),
);

export type CurrencyCode = typeof CurrencyCode.Type;

export const Address = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_27,
    ),
    ContactPhoneNumber: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern_38,
    ),
    AddressLine1: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(180),
      schemaPattern_27,
    ),
    AddressLine2: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(60),
          schemaPattern_27,
        ),
      ),
    ),
    AddressLine3: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(60),
          schemaPattern_27,
        ),
      ),
    ),
    City: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(50),
      schemaPattern_27,
    ),
    StateOrRegion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(50),
      schemaPattern_27,
    ),
    DistrictOrCounty: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(60),
          schemaPattern_27,
        ),
      ),
    ),
    PostalCode: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern_39,
    ),
    CountryCode: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(2),
      schemaPattern_12,
    ),
    Municipality: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(180),
          schemaPattern_27,
        ),
      ),
    ),
  }).annotate({ identifier: "Address", format: "password" }),
);

export type Address = typeof Address.Type;

export const InstanceTypeCapacity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_40,
    ),
    Count: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(9999).annotate({
        expected: "a value less than or equal to 9999",
      }),
    ),
  }).annotate({ identifier: "InstanceTypeCapacity" }),
);

export type InstanceTypeCapacity = typeof InstanceTypeCapacity.Type;

export const CapacityTaskStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CapacityTaskStatus" }),
);

export type CapacityTaskStatus = typeof CapacityTaskStatus.Type;

export const TaskActionOnBlockingInstances = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "TaskActionOnBlockingInstances" }),
);

export type TaskActionOnBlockingInstances =
  typeof TaskActionOnBlockingInstances.Type;

export const ConnectionDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientPublicKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(44),
          Schema_isMaxCodePoints(44),
          schemaPattern_29,
        ),
      ),
    ),
    ServerPublicKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(44),
          Schema_isMaxCodePoints(44),
          schemaPattern_29,
        ),
      ),
    ),
    ServerEndpoint: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(9),
          Schema_isMaxCodePoints(21),
          schemaPattern_42,
        ),
      ),
    ),
    ClientTunnelAddress: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(9),
          Schema_isMaxCodePoints(18),
          schemaPattern_43,
        ),
      ),
    ),
    ServerTunnelAddress: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(9),
          Schema_isMaxCodePoints(18),
          schemaPattern_43,
        ),
      ),
    ),
    AllowedIps: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(9),
            Schema_isMaxCodePoints(18),
            schemaPattern_43,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "ConnectionDetails" }),
);

export type ConnectionDetails = typeof ConnectionDetails.Type;

export const InstanceTypeItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    VCPUs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "InstanceTypeItem" }),
);

export type InstanceTypeItem = typeof InstanceTypeItem.Type;

export const PricingResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PricingResult" }),
);

export type PricingResult = typeof PricingResult.Type;

export const AddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AddressType" }),
);

export type AddressType = typeof AddressType.Type;

export const AWSServiceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AWSServiceName" }),
);

export type AWSServiceName = typeof AWSServiceName.Type;

export const AssetState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssetState" }),
);

export type AssetState = typeof AssetState.Type;

export const AssetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssetType" }),
);

export type AssetType = typeof AssetType.Type;

export const CatalogItemClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CatalogItemClass" }),
);

export type CatalogItemClass = typeof CatalogItemClass.Type;

export const SupportedStorageEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SupportedStorageEnum" }),
);

export type SupportedStorageEnum = typeof SupportedStorageEnum.Type;

export const OutpostGeneration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OutpostGeneration" }),
);

export type OutpostGeneration = typeof OutpostGeneration.Type;

export const DecommissionRequestStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DecommissionRequestStatus" }),
);

export type DecommissionRequestStatus = typeof DecommissionRequestStatus.Type;

export const BlockingResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BlockingResourceType" }),
);

export type BlockingResourceType = typeof BlockingResourceType.Type;

export const PowerDrawKva = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PowerDrawKva" }),
);

export type PowerDrawKva = typeof PowerDrawKva.Type;

export const PowerPhase = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PowerPhase" }),
);

export type PowerPhase = typeof PowerPhase.Type;

export const PowerConnector = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PowerConnector" }),
);

export type PowerConnector = typeof PowerConnector.Type;

export const PowerFeedDrop = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PowerFeedDrop" }),
);

export type PowerFeedDrop = typeof PowerFeedDrop.Type;

export const UplinkGbps = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UplinkGbps" }),
);

export type UplinkGbps = typeof UplinkGbps.Type;

export const UplinkCount = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UplinkCount" }),
);

export type UplinkCount = typeof UplinkCount.Type;

export const FiberOpticCableType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FiberOpticCableType" }),
);

export type FiberOpticCableType = typeof FiberOpticCableType.Type;

export const OpticalStandard = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OpticalStandard" }),
);

export type OpticalStandard = typeof OpticalStandard.Type;

export const MaximumSupportedWeightLbs = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MaximumSupportedWeightLbs" }),
);

export type MaximumSupportedWeightLbs = typeof MaximumSupportedWeightLbs.Type;

export const OrderStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OrderStatus" }),
);

export type OrderStatus = typeof OrderStatus.Type;

export const OrderType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OrderType" }),
);

export type OrderType = typeof OrderType.Type;

export const RackScalingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RackScalingType" }),
);

export type RackScalingType = typeof RackScalingType.Type;

export const PrivateConnectivityStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PrivateConnectivityStatus" }),
);

export type PrivateConnectivityStatus = typeof PrivateConnectivityStatus.Type;

export const QuoteCapacityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QuoteCapacityType" }),
);

export type QuoteCapacityType = typeof QuoteCapacityType.Type;

export const QuoteConstraintType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QuoteConstraintType" }),
);

export type QuoteConstraintType = typeof QuoteConstraintType.Type;

export const QuoteStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QuoteStatus" }),
);

export type QuoteStatus = typeof QuoteStatus.Type;

export const CapacityTaskFailureType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CapacityTaskFailureType" }),
);

export type CapacityTaskFailureType = typeof CapacityTaskFailureType.Type;

export const CatalogItemStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CatalogItemStatus" }),
);

export type CatalogItemStatus = typeof CatalogItemStatus.Type;

export const EC2Capacity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Family: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(10),
          schemaPattern_25,
        ),
      ),
    ),
    MaxSize: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Quantity: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EC2Capacity" }),
);

export type EC2Capacity = typeof EC2Capacity.Type;

export const SubscriptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SubscriptionType" }),
);

export type SubscriptionType = typeof SubscriptionType.Type;

export const SubscriptionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SubscriptionStatus" }),
);

export type SubscriptionStatus = typeof SubscriptionStatus.Type;

export const QuotePricingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QuotePricingType" }),
);

export type QuotePricingType = typeof QuotePricingType.Type;

export const AssetLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RackElevation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(99).annotate({
            expected: "a value less than or equal to 99",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "AssetLocation" }),
);

export type AssetLocation = typeof AssetLocation.Type;

export const LineItemStatusCounts = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "LineItemStatusCounts",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LineItemStatusCounts = typeof LineItemStatusCounts.Type;

export const LineItemStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LineItemStatus" }),
);

export type LineItemStatus = typeof LineItemStatus.Type;

export const LineItemAssetInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_16,
        ),
      ),
    ),
    MacAddressList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(17),
            Schema_isMaxCodePoints(17),
            schemaPattern_47,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "LineItemAssetInformation" }),
);

export type LineItemAssetInformation = typeof LineItemAssetInformation.Type;

export const OrderingRequirementType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OrderingRequirementType" }),
);

export type OrderingRequirementType = typeof OrderingRequirementType.Type;

export const OrderingRequirementStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OrderingRequirementStatus" }),
);

export type OrderingRequirementStatus = typeof OrderingRequirementStatus.Type;

export const ComputeAssetState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComputeAssetState" }),
);

export type ComputeAssetState = typeof ComputeAssetState.Type;

export const AssetInstanceTypeCapacity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_40,
    ),
    Count: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(9999).annotate({
        expected: "a value less than or equal to 9999",
      }),
    ),
  }).annotate({ identifier: "AssetInstanceTypeCapacity" }),
);

export type AssetInstanceTypeCapacity = typeof AssetInstanceTypeCapacity.Type;

export const FormFactor = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FormFactor" }),
);

export type FormFactor = typeof FormFactor.Type;

export const ShipmentCarrier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ShipmentCarrier" }),
);

export type ShipmentCarrier = typeof ShipmentCarrier.Type;

export const QuoteSpecificationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QuoteSpecificationType" }),
);

export type QuoteSpecificationType = typeof QuoteSpecificationType.Type;

export const QuoteRackUseType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QuoteRackUseType" }),
);

export type QuoteRackUseType = typeof QuoteRackUseType.Type;

export const RackUnitHeight = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RackUnitHeight" }),
);

export type RackUnitHeight = typeof RackUnitHeight.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    ResourceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    ResourceType: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const CreateOrderInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OutpostIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(180),
      schemaPattern_2,
    ),
    QuoteIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    QuoteOptionIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(21),
          schemaPattern_6,
        ),
      ),
    ),
    LineItems: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(LineItemRequest).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(20),
        ),
      ),
    ),
    PaymentOption: PaymentOption,
    PaymentTerm: Schema_optionalKey(optionalRestJsonMember(PaymentTerm)),
  }),
);

export type CreateOrderInput = typeof CreateOrderInput.Type;

export const CreateRenewalInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PaymentOption: PaymentOption,
    PaymentTerm: PaymentTerm,
    OutpostIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(180),
      schemaPattern_2,
    ),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_14,
        ),
      ),
    ),
  }),
);

export type CreateRenewalInput = typeof CreateRenewalInput.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1011),
      schemaPattern_28,
    ),
    Tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateOutpostInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_7,
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_8,
        ),
      ),
    ),
    SiteId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_9,
    ),
    AvailabilityZone: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_10,
        ),
      ),
    ),
    AvailabilityZoneId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_11,
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    SupportedHardwareType: Schema_optionalKey(
      optionalRestJsonMember(SupportedHardwareType),
    ),
  }),
);

export type CreateOutpostInput = typeof CreateOutpostInput.Type;

export const UpdateOutpostInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OutpostId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(180),
      schemaPattern_2,
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_7,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_8,
        ),
      ),
    ),
    SupportedHardwareType: Schema_optionalKey(
      optionalRestJsonMember(SupportedHardwareType),
    ),
  }),
);

export type UpdateOutpostInput = typeof UpdateOutpostInput.Type;

export const CreatePrivateConnectivityConfigInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OutpostId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(180),
        schemaPattern_2,
      ),
      VpcInformationList: Schema_Array(VpcInformation).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
    }),
  );

export type CreatePrivateConnectivityConfigInput =
  typeof CreatePrivateConnectivityConfigInput.Type;

export const CreateRenewalResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PaymentOption: Schema_optionalKey(optionalRestJsonMember(PaymentOption)),
      PaymentTerm: Schema_optionalKey(optionalRestJsonMember(PaymentTerm)),
      OutpostId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(20),
            schemaPattern_15,
          ),
        ),
      ),
      UpfrontPrice: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
        ),
      ),
      MonthlyRecurringPrice: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
        ),
      ),
      Currency: Schema_optionalKey(optionalRestJsonMember(CurrencyCode)),
    }),
);

export type CreateRenewalResponseContent =
  typeof CreateRenewalResponseContent.Type;

export const SubscriptionPricingDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PaymentOption: Schema_optionalKey(optionalRestJsonMember(PaymentOption)),
    PaymentTerm: Schema_optionalKey(optionalRestJsonMember(PaymentTerm)),
    UpfrontPrice: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    MonthlyRecurringPrice: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    Currency: Schema_optionalKey(optionalRestJsonMember(CurrencyCode)),
  }).annotate({ identifier: "SubscriptionPricingDetails" }),
);

export type SubscriptionPricingDetails = typeof SubscriptionPricingDetails.Type;

export const ListCapacityTasksInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OutpostIdentifierFilter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(180),
          schemaPattern_2,
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
    CapacityTaskStatusFilter: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CapacityTaskStatus)),
    ),
  }),
);

export type ListCapacityTasksInput = typeof ListCapacityTasksInput.Type;

export const CapacityTaskSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CapacityTaskId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(21),
          Schema_isMaxCodePoints(21),
          schemaPattern,
        ),
      ),
    ),
    OutpostId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(180),
          schemaPattern_2,
        ),
      ),
    ),
    OrderId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(20),
          schemaPattern_4,
        ),
      ),
    ),
    AssetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_16,
        ),
      ),
    ),
    CapacityTaskStatus: Schema_optionalKey(
      optionalRestJsonMember(CapacityTaskStatus),
    ),
    CreationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CompletionDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "CapacityTaskSummary" }),
);

export type CapacityTaskSummary = typeof CapacityTaskSummary.Type;

export const GetConnectionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConnectionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_18,
          ),
        ),
      ),
      ConnectionDetails: Schema_optionalKey(
        optionalRestJsonMember(ConnectionDetails),
      ),
    }),
);

export type GetConnectionResponseContent =
  typeof GetConnectionResponseContent.Type;

export const GetOutpostInstanceTypesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(InstanceTypeItem)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_19,
          ),
        ),
      ),
      OutpostId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(180),
            schemaPattern_2,
          ),
        ),
      ),
      OutpostArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_20,
          ),
        ),
      ),
    }),
  );

export type GetOutpostInstanceTypesResponseContent =
  typeof GetOutpostInstanceTypesResponseContent.Type;

export const GetOutpostSupportedInstanceTypesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(InstanceTypeItem)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_19,
          ),
        ),
      ),
    }),
  );

export type GetOutpostSupportedInstanceTypesResponseContent =
  typeof GetOutpostSupportedInstanceTypesResponseContent.Type;

export const GetSiteAddressInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SiteId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_9,
    ),
    AddressType: AddressType,
  }),
);

export type GetSiteAddressInput = typeof GetSiteAddressInput.Type;

export const GetSiteAddressResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SiteId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_9,
          ),
        ),
      ),
      AddressType: Schema_optionalKey(optionalRestJsonMember(AddressType)),
      Address: Schema_optionalKey(optionalRestJsonMember(Address)),
    }),
);

export type GetSiteAddressResponseContent =
  typeof GetSiteAddressResponseContent.Type;

export const UpdateSiteAddressInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SiteId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_9,
    ),
    AddressType: AddressType,
    Address: Address,
  }),
);

export type UpdateSiteAddressInput = typeof UpdateSiteAddressInput.Type;

export const UpdateSiteAddressResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AddressType: Schema_optionalKey(optionalRestJsonMember(AddressType)),
      Address: Schema_optionalKey(optionalRestJsonMember(Address)),
    }),
  );

export type UpdateSiteAddressResponseContent =
  typeof UpdateSiteAddressResponseContent.Type;

export const ListAssetInstancesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OutpostIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(180),
      schemaPattern_2,
    ),
    AssetIdFilter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_16,
          ),
        ),
      ),
    ),
    InstanceTypeFilter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(30),
            schemaPattern_22,
          ),
        ),
      ),
    ),
    AccountIdFilter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_23,
          ),
        ),
      ),
    ),
    AwsServiceFilter: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AWSServiceName)),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
  }),
);

export type ListAssetInstancesInput = typeof ListAssetInstancesInput.Type;

export const InstancesToExclude = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Instances: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(11),
            Schema_isMaxCodePoints(32),
            schemaPattern_41,
          ),
        ),
      ),
    ),
    AccountIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_23,
          ),
        ),
      ),
    ),
    Services: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AWSServiceName)),
    ),
  }).annotate({ identifier: "InstancesToExclude" }),
);

export type InstancesToExclude = typeof InstancesToExclude.Type;

export const AssetInstance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(11),
          Schema_isMaxCodePoints(32),
          schemaPattern_41,
        ),
      ),
    ),
    InstanceType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(30),
          schemaPattern_22,
        ),
      ),
    ),
    AssetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_16,
        ),
      ),
    ),
    AccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_23,
        ),
      ),
    ),
    AwsServiceName: Schema_optionalKey(optionalRestJsonMember(AWSServiceName)),
  }).annotate({ identifier: "AssetInstance" }),
);

export type AssetInstance = typeof AssetInstance.Type;

export const BlockingInstance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(11),
          Schema_isMaxCodePoints(32),
          schemaPattern_41,
        ),
      ),
    ),
    AccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_23,
        ),
      ),
    ),
    AwsServiceName: Schema_optionalKey(optionalRestJsonMember(AWSServiceName)),
  }).annotate({ identifier: "BlockingInstance" }),
);

export type BlockingInstance = typeof BlockingInstance.Type;

export const ListAssetsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OutpostIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(180),
      schemaPattern_2,
    ),
    HostIdFilter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(50),
            schemaPattern_24,
          ),
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
    StatusFilter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AssetState).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
        ),
      ),
    ),
    AssetTypeFilter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AssetType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
        ),
      ),
    ),
  }),
);

export type ListAssetsInput = typeof ListAssetsInput.Type;

export const ListCatalogItemsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    ItemClassFilter: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CatalogItemClass)),
    ),
    SupportedStorageFilter: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SupportedStorageEnum)),
    ),
    EC2FamilyFilter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10),
            schemaPattern_25,
          ),
        ),
      ),
    ),
  }),
);

export type ListCatalogItemsInput = typeof ListCatalogItemsInput.Type;

export const ListOrderableInstanceTypesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OutpostGenerationFilter: Schema_optionalKey(
        optionalRestJsonMember(OutpostGeneration),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_19,
          ),
        ),
      ),
    }),
);

export type ListOrderableInstanceTypesInput =
  typeof ListOrderableInstanceTypesInput.Type;

export const StartOutpostDecommissionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Status: Schema_optionalKey(
        optionalRestJsonMember(DecommissionRequestStatus),
      ),
      BlockingResourceTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BlockingResourceType)),
      ),
    }),
  );

export type StartOutpostDecommissionResponseContent =
  typeof StartOutpostDecommissionResponseContent.Type;

export const UpdateSiteRackPhysicalPropertiesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SiteId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_9,
      ),
      PowerDrawKva: Schema_optionalKey(optionalRestJsonMember(PowerDrawKva)),
      PowerPhase: Schema_optionalKey(optionalRestJsonMember(PowerPhase)),
      PowerConnector: Schema_optionalKey(
        optionalRestJsonMember(PowerConnector),
      ),
      PowerFeedDrop: Schema_optionalKey(optionalRestJsonMember(PowerFeedDrop)),
      UplinkGbps: Schema_optionalKey(optionalRestJsonMember(UplinkGbps)),
      UplinkCount: Schema_optionalKey(optionalRestJsonMember(UplinkCount)),
      FiberOpticCableType: Schema_optionalKey(
        optionalRestJsonMember(FiberOpticCableType),
      ),
      OpticalStandard: Schema_optionalKey(
        optionalRestJsonMember(OpticalStandard),
      ),
      MaximumSupportedWeightLbs: Schema_optionalKey(
        optionalRestJsonMember(MaximumSupportedWeightLbs),
      ),
    }),
  );

export type UpdateSiteRackPhysicalPropertiesInput =
  typeof UpdateSiteRackPhysicalPropertiesInput.Type;

export const RackPhysicalProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PowerDrawKva: Schema_optionalKey(optionalRestJsonMember(PowerDrawKva)),
    PowerPhase: Schema_optionalKey(optionalRestJsonMember(PowerPhase)),
    PowerConnector: Schema_optionalKey(optionalRestJsonMember(PowerConnector)),
    PowerFeedDrop: Schema_optionalKey(optionalRestJsonMember(PowerFeedDrop)),
    UplinkGbps: Schema_optionalKey(optionalRestJsonMember(UplinkGbps)),
    UplinkCount: Schema_optionalKey(optionalRestJsonMember(UplinkCount)),
    FiberOpticCableType: Schema_optionalKey(
      optionalRestJsonMember(FiberOpticCableType),
    ),
    OpticalStandard: Schema_optionalKey(
      optionalRestJsonMember(OpticalStandard),
    ),
    MaximumSupportedWeightLbs: Schema_optionalKey(
      optionalRestJsonMember(MaximumSupportedWeightLbs),
    ),
  }).annotate({ identifier: "RackPhysicalProperties" }),
);

export type RackPhysicalProperties = typeof RackPhysicalProperties.Type;

export const Outpost = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OutpostId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(180),
          schemaPattern_2,
        ),
      ),
    ),
    OwnerId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_23,
        ),
      ),
    ),
    OutpostArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_20,
        ),
      ),
    ),
    SiteId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_9,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_7,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_8,
        ),
      ),
    ),
    LifeCycleStatus: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(20),
          schemaPattern_26,
        ),
      ),
    ),
    AvailabilityZone: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_10,
        ),
      ),
    ),
    AvailabilityZoneId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_11,
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    SiteArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_33,
        ),
      ),
    ),
    SupportedHardwareType: Schema_optionalKey(
      optionalRestJsonMember(SupportedHardwareType),
    ),
    Generation: Schema_optionalKey(optionalRestJsonMember(OutpostGeneration)),
    RackScalingType: Schema_optionalKey(
      optionalRestJsonMember(RackScalingType),
    ),
  }).annotate({ identifier: "Outpost" }),
);

export type Outpost = typeof Outpost.Type;

export const PrivateConnectivityConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(150),
          schemaPattern_36,
        ),
      ),
    ),
    PrivateConnectivityStatus: Schema_optionalKey(
      optionalRestJsonMember(PrivateConnectivityStatus),
    ),
    VpcInformationList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(VpcInformation).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    ProvisioningRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(150),
          schemaPattern_36,
        ),
      ),
    ),
  }).annotate({ identifier: "PrivateConnectivityConfig" }),
);

export type PrivateConnectivityConfig = typeof PrivateConnectivityConfig.Type;

export const QuoteCapacity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QuoteCapacityType: Schema_optionalKey(
      optionalRestJsonMember(QuoteCapacityType),
    ),
    Unit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    Quantity: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "QuoteCapacity" }),
);

export type QuoteCapacity = typeof QuoteCapacity.Type;

export const QuoteConstraint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QuoteConstraintType: Schema_optionalKey(
      optionalRestJsonMember(QuoteConstraintType),
    ),
    Value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "QuoteConstraint" }),
);

export type QuoteConstraint = typeof QuoteConstraint.Type;

export const CapacityTaskFailure = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Reason: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(128),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(CapacityTaskFailureType)),
  }).annotate({ identifier: "CapacityTaskFailure" }),
);

export type CapacityTaskFailure = typeof CapacityTaskFailure.Type;

export const CatalogItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogItemId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(10),
          schemaPattern_17,
        ),
      ),
    ),
    ItemStatus: Schema_optionalKey(optionalRestJsonMember(CatalogItemStatus)),
    EC2Capacities: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EC2Capacity)),
    ),
    PowerKva: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    WeightLbs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SupportedUplinkGbps: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    ),
    SupportedStorage: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SupportedStorageEnum)),
    ),
    RackScalingType: Schema_optionalKey(
      optionalRestJsonMember(RackScalingType),
    ),
  }).annotate({ identifier: "CatalogItem" }),
);

export type CatalogItem = typeof CatalogItem.Type;

export const Subscription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubscriptionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    SubscriptionType: Schema_optionalKey(
      optionalRestJsonMember(SubscriptionType),
    ),
    SubscriptionStatus: Schema_optionalKey(
      optionalRestJsonMember(SubscriptionStatus),
    ),
    OrderIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
    ),
    BeginDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    EndDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Currency: Schema_optionalKey(optionalRestJsonMember(CurrencyCode)),
    MonthlyRecurringPrice: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpfrontPrice: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Subscription" }),
);

export type Subscription = typeof Subscription.Type;

export const OrderSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OutpostId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(20),
          schemaPattern_15,
        ),
      ),
    ),
    OrderId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(20),
          schemaPattern_4,
        ),
      ),
    ),
    OrderType: Schema_optionalKey(optionalRestJsonMember(OrderType)),
    Status: Schema_optionalKey(optionalRestJsonMember(OrderStatus)),
    LineItemCountsByStatus: Schema_optionalKey(
      optionalRestJsonMember(LineItemStatusCounts),
    ),
    OrderSubmissionDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    OrderFulfilledDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "OrderSummary" }),
);

export type OrderSummary = typeof OrderSummary.Type;

export const OrderingRequirement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StatusMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    OrderingRequirementType: Schema_optionalKey(
      optionalRestJsonMember(OrderingRequirementType),
    ),
    Status: Schema_optionalKey(
      optionalRestJsonMember(OrderingRequirementStatus),
    ),
  }).annotate({ identifier: "OrderingRequirement" }),
);

export type OrderingRequirement = typeof OrderingRequirement.Type;

export const ComputeAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HostId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(50),
          schemaPattern_24,
        ),
      ),
    ),
    State: Schema_optionalKey(optionalRestJsonMember(ComputeAssetState)),
    InstanceFamilies: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_45,
          ),
        ),
      ),
    ),
    InstanceTypeCapacities: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AssetInstanceTypeCapacity)),
    ),
    MaxVcpus: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ComputeAttributes" }),
);

export type ComputeAttributes = typeof ComputeAttributes.Type;

export const FormFactorConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FormFactor: Schema_optionalKey(optionalRestJsonMember(FormFactor)),
    OutpostGeneration: Schema_optionalKey(
      optionalRestJsonMember(OutpostGeneration),
    ),
  }).annotate({ identifier: "FormFactorConfig" }),
);

export type FormFactorConfig = typeof FormFactorConfig.Type;

export const ShipmentInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ShipmentTrackingNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(6),
          Schema_isMaxCodePoints(42),
          schemaPattern_46,
        ),
      ),
    ),
    ShipmentCarrier: Schema_optionalKey(
      optionalRestJsonMember(ShipmentCarrier),
    ),
  }).annotate({ identifier: "ShipmentInformation" }),
);

export type ShipmentInformation = typeof ShipmentInformation.Type;

export const RackSpecificationDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RackId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(20),
          schemaPattern_3,
        ),
      ),
    ),
    RackUse: Schema_optionalKey(optionalRestJsonMember(QuoteRackUseType)),
    RackPowerDrawKva: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    RackWeightLbs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    RackHeightInches: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    RackWidthInches: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    RackDepthInches: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    RackUnitHeight: Schema_optionalKey(optionalRestJsonMember(RackUnitHeight)),
    EC2Capacities: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EC2Capacity)),
    ),
  }).annotate({ identifier: "RackSpecificationDetails" }),
);

export type RackSpecificationDetails = typeof RackSpecificationDetails.Type;

export const ServerSpecificationDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServerPowerDrawKva: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    ServerWeightLbs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    ServerHeightInches: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    ServerWidthInches: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    ServerDepthInches: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    RackUnitHeight: Schema_optionalKey(optionalRestJsonMember(RackUnitHeight)),
    EC2Capacities: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EC2Capacity)),
    ),
  }).annotate({ identifier: "ServerSpecificationDetails" }),
);

export type ServerSpecificationDetails = typeof ServerSpecificationDetails.Type;

export const PricingOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PricingType: Schema_optionalKey(optionalRestJsonMember(QuotePricingType)),
    SubscriptionPricingDetails: Schema_optionalKey(
      optionalRestJsonMember(SubscriptionPricingDetails),
    ),
  }).annotate({ identifier: "PricingOption" }),
);

export type PricingOption = typeof PricingOption.Type;

export const ListCapacityTasksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CapacityTasks: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CapacityTaskSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_19,
          ),
        ),
      ),
    }),
  );

export type ListCapacityTasksResponseContent =
  typeof ListCapacityTasksResponseContent.Type;

export const StartCapacityTaskInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OutpostIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(180),
      schemaPattern_2,
    ),
    OrderId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(20),
          schemaPattern_4,
        ),
      ),
    ),
    AssetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern_21,
        ),
      ),
    ),
    InstancePools: Schema_Array(InstanceTypeCapacity),
    InstancesToExclude: Schema_optionalKey(
      optionalRestJsonMember(InstancesToExclude),
    ),
    DryRun: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    TaskActionOnBlockingInstances: Schema_optionalKey(
      optionalRestJsonMember(TaskActionOnBlockingInstances),
    ),
  }),
);

export type StartCapacityTaskInput = typeof StartCapacityTaskInput.Type;

export const ListAssetInstancesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AssetInstances: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssetInstance)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_19,
          ),
        ),
      ),
    }),
  );

export type ListAssetInstancesResponseContent =
  typeof ListAssetInstancesResponseContent.Type;

export const ListBlockingInstancesForCapacityTaskResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BlockingInstances: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BlockingInstance)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_19,
          ),
        ),
      ),
    }),
  );

export type ListBlockingInstancesForCapacityTaskResponseContent =
  typeof ListBlockingInstancesForCapacityTaskResponseContent.Type;

export const CreateSiteInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
      schemaPattern_7,
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1001),
          schemaPattern_7,
        ),
      ),
    ),
    Notes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
          schemaPattern_3,
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    OperatingAddress: Schema_optionalKey(optionalRestJsonMember(Address)),
    ShippingAddress: Schema_optionalKey(optionalRestJsonMember(Address)),
    RackPhysicalProperties: Schema_optionalKey(
      optionalRestJsonMember(RackPhysicalProperties),
    ),
  }),
);

export type CreateSiteInput = typeof CreateSiteInput.Type;

export const Site = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SiteId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_9,
        ),
      ),
    ),
    AccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_23,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_7,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1001),
          schemaPattern_7,
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    SiteArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_33,
        ),
      ),
    ),
    Notes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
          schemaPattern_3,
        ),
      ),
    ),
    OperatingAddressCountryCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(2),
          schemaPattern_12,
        ),
      ),
    ),
    OperatingAddressStateOrRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(50),
          schemaPattern_27,
        ),
      ),
    ),
    OperatingAddressCity: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(50),
          schemaPattern_27,
        ),
      ),
    ),
    RackPhysicalProperties: Schema_optionalKey(
      optionalRestJsonMember(RackPhysicalProperties),
    ),
  }).annotate({ identifier: "Site" }),
);

export type Site = typeof Site.Type;

export const CreateOutpostResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Outpost: Schema_optionalKey(optionalRestJsonMember(Outpost)),
    }),
);

export type CreateOutpostResponseContent =
  typeof CreateOutpostResponseContent.Type;

export const GetOutpostResponseContent = CreateOutpostResponseContent;

export type GetOutpostResponseContent = typeof GetOutpostResponseContent.Type;

export const ListOutpostsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Outposts: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Outpost)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_19,
          ),
        ),
      ),
    }),
);

export type ListOutpostsResponseContent =
  typeof ListOutpostsResponseContent.Type;

export const UpdateOutpostResponseContent = CreateOutpostResponseContent;

export type UpdateOutpostResponseContent =
  typeof UpdateOutpostResponseContent.Type;

export const CreatePrivateConnectivityConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PrivateConnectivityConfig: Schema_optionalKey(
        optionalRestJsonMember(PrivateConnectivityConfig),
      ),
      OutpostId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(180),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type CreatePrivateConnectivityConfigResponseContent =
  typeof CreatePrivateConnectivityConfigResponseContent.Type;

export const GetPrivateConnectivityConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PrivateConnectivityConfig: Schema_optionalKey(
        optionalRestJsonMember(PrivateConnectivityConfig),
      ),
    }),
  );

export type GetPrivateConnectivityConfigResponseContent =
  typeof GetPrivateConnectivityConfigResponseContent.Type;

export const CapacitySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExistingCapacities: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(QuoteCapacity).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2000),
        ),
      ),
    ),
    FinalCapacities: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(QuoteCapacity).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2000),
        ),
      ),
    ),
    CapacityChange: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(QuoteCapacity).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2000),
        ),
      ),
    ),
  }).annotate({ identifier: "CapacitySummary" }),
);

export type CapacitySummary = typeof CapacitySummary.Type;

export const CreateQuoteInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OutpostIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(180),
          schemaPattern_2,
        ),
      ),
    ),
    CountryCode: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(2),
      schemaPattern_12,
    ),
    RequestedCapacities: Schema_Array(QuoteCapacity).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(2000),
    ),
    RequestedConstraints: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(QuoteConstraint).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    RequestedPaymentOptions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PaymentOption).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(3),
        ),
      ),
    ),
    RequestedPaymentTerms: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PaymentTerm).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(3),
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_13,
        ),
      ),
    ),
  }),
);

export type CreateQuoteInput = typeof CreateQuoteInput.Type;

export const UpdateQuoteInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QuoteIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_5,
    ),
    OutpostIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(180),
          schemaPattern_32,
        ),
      ),
    ),
    CountryCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(2),
          schemaPattern_12,
        ),
      ),
    ),
    RequestedCapacities: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(QuoteCapacity).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2000),
        ),
      ),
    ),
    RequestedConstraints: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(QuoteConstraint).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    RequestedPaymentOptions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PaymentOption).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(3),
        ),
      ),
    ),
    RequestedPaymentTerms: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PaymentTerm).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(3),
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_13,
        ),
      ),
    ),
  }),
);

export type UpdateQuoteInput = typeof UpdateQuoteInput.Type;

export const GetCapacityTaskResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CapacityTaskId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(21),
            Schema_isMaxCodePoints(21),
            schemaPattern,
          ),
        ),
      ),
      OutpostId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(180),
            schemaPattern_2,
          ),
        ),
      ),
      OrderId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(20),
            schemaPattern_4,
          ),
        ),
      ),
      AssetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_16,
          ),
        ),
      ),
      RequestedInstancePools: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(InstanceTypeCapacity)),
      ),
      InstancesToExclude: Schema_optionalKey(
        optionalRestJsonMember(InstancesToExclude),
      ),
      DryRun: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      CapacityTaskStatus: Schema_optionalKey(
        optionalRestJsonMember(CapacityTaskStatus),
      ),
      Failed: Schema_optionalKey(optionalRestJsonMember(CapacityTaskFailure)),
      CreationDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CompletionDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      TaskActionOnBlockingInstances: Schema_optionalKey(
        optionalRestJsonMember(TaskActionOnBlockingInstances),
      ),
    }),
);

export type GetCapacityTaskResponseContent =
  typeof GetCapacityTaskResponseContent.Type;

export const StartCapacityTaskResponseContent = GetCapacityTaskResponseContent;

export type StartCapacityTaskResponseContent =
  typeof StartCapacityTaskResponseContent.Type;

export const GetCatalogItemResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CatalogItem: Schema_optionalKey(optionalRestJsonMember(CatalogItem)),
    }),
);

export type GetCatalogItemResponseContent =
  typeof GetCatalogItemResponseContent.Type;

export const ListCatalogItemsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CatalogItems: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CatalogItem)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_19,
          ),
        ),
      ),
    }),
);

export type ListCatalogItemsResponseContent =
  typeof ListCatalogItemsResponseContent.Type;

export const GetOutpostBillingInformationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_19,
          ),
        ),
      ),
      Subscriptions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Subscription)),
      ),
      ContractEndDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_3,
          ),
        ),
      ),
      PaymentTerm: Schema_optionalKey(optionalRestJsonMember(PaymentTerm)),
      PaymentOption: Schema_optionalKey(optionalRestJsonMember(PaymentOption)),
    }),
  );

export type GetOutpostBillingInformationResponseContent =
  typeof GetOutpostBillingInformationResponseContent.Type;

export const ListOrdersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Orders: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(OrderSummary)),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
  }),
);

export type ListOrdersResponseContent = typeof ListOrdersResponseContent.Type;

export const AssetInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_16,
        ),
      ),
    ),
    RackId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(20),
          schemaPattern_3,
        ),
      ),
    ),
    AssetType: Schema_optionalKey(optionalRestJsonMember(AssetType)),
    ComputeAttributes: Schema_optionalKey(
      optionalRestJsonMember(ComputeAttributes),
    ),
    AssetLocation: Schema_optionalKey(optionalRestJsonMember(AssetLocation)),
  }).annotate({ identifier: "AssetInfo" }),
);

export type AssetInfo = typeof AssetInfo.Type;

export const DetailedInstanceTypeItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    VCPUs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    MemoryInMib: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    NetworkPerformance: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    FormFactorConfigs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(FormFactorConfig)),
    ),
  }).annotate({ identifier: "DetailedInstanceTypeItem" }),
);

export type DetailedInstanceTypeItem = typeof DetailedInstanceTypeItem.Type;

export const LineItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogItemId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(10),
          schemaPattern_17,
        ),
      ),
    ),
    LineItemId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_44)),
    ),
    Quantity: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(LineItemStatus)),
    ShipmentInformation: Schema_optionalKey(
      optionalRestJsonMember(ShipmentInformation),
    ),
    AssetInformationList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LineItemAssetInformation)),
    ),
    PreviousLineItemId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_44)),
    ),
    PreviousOrderId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(20),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "LineItem" }),
);

export type LineItem = typeof LineItem.Type;

export const QuoteSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QuoteSpecificationType: Schema_optionalKey(
      optionalRestJsonMember(QuoteSpecificationType),
    ),
    ExistingRackSpecificationDetails: Schema_optionalKey(
      optionalRestJsonMember(RackSpecificationDetails),
    ),
    FinalRackSpecificationDetails: Schema_optionalKey(
      optionalRestJsonMember(RackSpecificationDetails),
    ),
    ServerSpecificationDetails: Schema_optionalKey(
      optionalRestJsonMember(ServerSpecificationDetails),
    ),
  }).annotate({ identifier: "QuoteSpecification" }),
);

export type QuoteSpecification = typeof QuoteSpecification.Type;

export const GetRenewalPricingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PricingResult: Schema_optionalKey(optionalRestJsonMember(PricingResult)),
      PricingOptions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(PricingOption).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(9),
          ),
        ),
      ),
    }),
  );

export type GetRenewalPricingResponseContent =
  typeof GetRenewalPricingResponseContent.Type;

export const CreateSiteResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Site: Schema_optionalKey(optionalRestJsonMember(Site)),
  }),
);

export type CreateSiteResponseContent = typeof CreateSiteResponseContent.Type;

export const GetSiteResponseContent = CreateSiteResponseContent;

export type GetSiteResponseContent = typeof GetSiteResponseContent.Type;

export const ListSitesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Sites: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Site))),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
  }),
);

export type ListSitesResponseContent = typeof ListSitesResponseContent.Type;

export const UpdateSiteResponseContent = CreateSiteResponseContent;

export type UpdateSiteResponseContent = typeof UpdateSiteResponseContent.Type;

export const UpdateSiteRackPhysicalPropertiesResponseContent =
  CreateSiteResponseContent;

export type UpdateSiteRackPhysicalPropertiesResponseContent =
  typeof UpdateSiteRackPhysicalPropertiesResponseContent.Type;

export const ListAssetsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Assets: Schema_optionalKey(optionalRestJsonMember(Schema_Array(AssetInfo))),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
  }),
);

export type ListAssetsResponseContent = typeof ListAssetsResponseContent.Type;

export const ListOrderableInstanceTypesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DetailedInstanceTypeItem)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_19,
          ),
        ),
      ),
    }),
  );

export type ListOrderableInstanceTypesResponseContent =
  typeof ListOrderableInstanceTypesResponseContent.Type;

export const Order = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OutpostId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(20),
          schemaPattern_15,
        ),
      ),
    ),
    QuoteIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    QuoteOptionIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(21),
          schemaPattern_6,
        ),
      ),
    ),
    OrderId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(20),
          schemaPattern_4,
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(OrderStatus)),
    LineItems: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LineItem)),
    ),
    PaymentOption: Schema_optionalKey(optionalRestJsonMember(PaymentOption)),
    OrderSubmissionDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    OrderFulfilledDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    PaymentTerm: Schema_optionalKey(optionalRestJsonMember(PaymentTerm)),
    OrderType: Schema_optionalKey(optionalRestJsonMember(OrderType)),
  }).annotate({ identifier: "Order" }),
);

export type Order = typeof Order.Type;

export const QuoteOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QuoteOptionIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(21),
          schemaPattern_6,
        ),
      ),
    ),
    Capacities: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(QuoteCapacity).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2000),
        ),
      ),
    ),
    CapacitySummary: Schema_optionalKey(
      optionalRestJsonMember(CapacitySummary),
    ),
    Specifications: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(QuoteSpecification).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    PricingOptions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PricingOption).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(9),
        ),
      ),
    ),
  }).annotate({ identifier: "QuoteOption" }),
);

export type QuoteOption = typeof QuoteOption.Type;

export const CreateOrderResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Order: Schema_optionalKey(optionalRestJsonMember(Order)),
  }),
);

export type CreateOrderResponseContent = typeof CreateOrderResponseContent.Type;

export const GetOrderResponseContent = CreateOrderResponseContent;

export type GetOrderResponseContent = typeof GetOrderResponseContent.Type;

export const Quote = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QuoteId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_37,
        ),
      ),
    ),
    AccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_23,
        ),
      ),
    ),
    QuoteStatus: Schema_optionalKey(optionalRestJsonMember(QuoteStatus)),
    StatusMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    OutpostArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_20,
        ),
      ),
    ),
    CountryCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(2),
          schemaPattern_12,
        ),
      ),
    ),
    RequestedCapacities: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(QuoteCapacity).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2000),
        ),
      ),
    ),
    RequestedConstraints: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(QuoteConstraint).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    RequestedPaymentOptions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PaymentOption).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(3),
        ),
      ),
    ),
    RequestedPaymentTerms: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PaymentTerm).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(3),
        ),
      ),
    ),
    QuoteOptions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(QuoteOption).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    OrderingRequirements: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(OrderingRequirement).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    SubmittedOrderId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(20),
          schemaPattern_4,
        ),
      ),
    ),
    CreatedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ExpirationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_13,
        ),
      ),
    ),
  }).annotate({ identifier: "Quote" }),
);

export type Quote = typeof Quote.Type;

export const QuoteSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QuoteId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_37,
        ),
      ),
    ),
    AccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_23,
        ),
      ),
    ),
    QuoteStatus: Schema_optionalKey(optionalRestJsonMember(QuoteStatus)),
    StatusMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    OutpostArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_20,
        ),
      ),
    ),
    CountryCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(2),
          schemaPattern_12,
        ),
      ),
    ),
    RequestedCapacities: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(QuoteCapacity).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2000),
        ),
      ),
    ),
    RequestedConstraints: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(QuoteConstraint).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    RequestedPaymentOptions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PaymentOption).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(3),
        ),
      ),
    ),
    RequestedPaymentTerms: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PaymentTerm).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(3),
        ),
      ),
    ),
    QuoteOptions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(QuoteOption).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    SubmittedOrderId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(20),
          schemaPattern_4,
        ),
      ),
    ),
    CreatedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ExpirationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_13,
        ),
      ),
    ),
  }).annotate({ identifier: "QuoteSummary" }),
);

export type QuoteSummary = typeof QuoteSummary.Type;

export const CreateQuoteResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Quote: Schema_optionalKey(optionalRestJsonMember(Quote)),
  }),
);

export type CreateQuoteResponseContent = typeof CreateQuoteResponseContent.Type;

export const GetQuoteResponseContent = CreateQuoteResponseContent;

export type GetQuoteResponseContent = typeof GetQuoteResponseContent.Type;

export const UpdateQuoteResponseContent = CreateQuoteResponseContent;

export type UpdateQuoteResponseContent = typeof UpdateQuoteResponseContent.Type;

export const ListQuotesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Quotes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(QuoteSummary).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1000),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
  }),
);

export type ListQuotesResponseContent = typeof ListQuotesResponseContent.Type;
