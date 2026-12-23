// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  optionalKey,
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(AWS|Sandbox)$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:s3:::[a-z0-9][a-z0-9.\\-]{1,61}[a-z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:kms:[a-z0-9-]+:[0-9]{12}:key\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\x21-\\x7E]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:partnercentral::[0-9]{12}:catalog\\/(AWS|Sandbox)\\/ReportingData\\/[\\w]+\\/DataSubscription\\/ds-[0-9a-z]{15}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9+/=_-]+$", "u")),
);

export const CreateDataSubscriptionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      dataSubscriptionIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1023),
        schemaPattern_6,
      ),
    }),
  );

export type CreateDataSubscriptionResponseContent =
  typeof CreateDataSubscriptionResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const BadRequestException = AccessDeniedException;

export type BadRequestException = typeof BadRequestException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const IdempotentParameterMismatchException = AccessDeniedException;

export type IdempotentParameterMismatchException =
  typeof IdempotentParameterMismatchException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const KmsKeyAccessException = AccessDeniedException;

export type KmsKeyAccessException = typeof KmsKeyAccessException.Type;

export const S3AccessException = AccessDeniedException;

export type S3AccessException = typeof S3AccessException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const TooManyRequestsException = AccessDeniedException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const DeleteDataSubscriptionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      catalog: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(250),
        schemaPattern,
      ),
      dataSubscriptionIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1023),
        schemaPattern_6,
      ),
    }),
);

export type DeleteDataSubscriptionInput =
  typeof DeleteDataSubscriptionInput.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const GetDataSubscriptionInput = DeleteDataSubscriptionInput;

export type GetDataSubscriptionInput = typeof GetDataSubscriptionInput.Type;

export const ListDataSubscriptionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    catalog: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(250),
      schemaPattern,
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type ListDataSubscriptionsInput = typeof ListDataSubscriptionsInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1023),
      schemaPattern_6,
    ),
    catalog: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(250),
      schemaPattern,
    ),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1023),
      schemaPattern_6,
    ),
    catalog: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(250),
      schemaPattern,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).check(isMinLength(0), isMaxLength(50)),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const DeliveryMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeliveryMethod" }),
);

export type DeliveryMethod = typeof DeliveryMethod.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const DeliveryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeliveryStatus" }),
);

export type DeliveryStatus = typeof DeliveryStatus.Type;

export const DeliveryState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeliveryState" }),
);

export type DeliveryState = typeof DeliveryState.Type;

export const InitialDeliveryProgress = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    daysDelivered: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    daysTotal: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "InitialDeliveryProgress" }),
);

export type InitialDeliveryProgress = typeof InitialDeliveryProgress.Type;

export const CreateDataSubscriptionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      catalog: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(250),
        schemaPattern,
      ),
      datasetName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_2,
      ),
      deliveryMethod: DeliveryMethod,
      s3Arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      kmsKeyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_4,
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateDataSubscriptionInput =
  typeof CreateDataSubscriptionInput.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: TagMap,
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1023),
      schemaPattern_6,
    ),
    catalog: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(250),
      schemaPattern,
    ),
    tags: TagMap,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const GetDataSubscriptionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      dataSubscriptionIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1023),
        schemaPattern_6,
      ),
      catalog: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(250),
        schemaPattern,
      ),
      datasetName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_2,
      ),
      deliveryMethod: DeliveryMethod,
      s3Arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      kmsKeyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_4,
      ),
      createTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      deliveryCompleteness: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      deliveryStatus: DeliveryStatus,
      deliveryStatusMessage: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
      ),
      deleteTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      deliveryState: optionalKey(optionalRestJsonMember(DeliveryState)),
      deliveredThrough: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastDeliveryTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      deliveryStateMessage: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
      ),
      initialDeliveryProgress: optionalKey(
        optionalRestJsonMember(InitialDeliveryProgress),
      ),
    }),
  );

export type GetDataSubscriptionResponseContent =
  typeof GetDataSubscriptionResponseContent.Type;

export const DataSubscriptionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dataSubscriptionIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1023),
      schemaPattern_6,
    ),
    datasetName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_2,
    ),
    deliveryState: optionalKey(optionalRestJsonMember(DeliveryState)),
    deliveredThrough: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastDeliveryTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    deliveryStateMessage: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
    ),
    initialDeliveryProgress: optionalKey(
      optionalRestJsonMember(InitialDeliveryProgress),
    ),
  }).annotate({ identifier: "DataSubscriptionSummary" }),
);

export type DataSubscriptionSummary = typeof DataSubscriptionSummary.Type;

export const ListDataSubscriptionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      dataSubscriptions: Schema_Array(DataSubscriptionSummary).check(
        isMaxLength(100),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type ListDataSubscriptionsResponseContent =
  typeof ListDataSubscriptionsResponseContent.Type;
