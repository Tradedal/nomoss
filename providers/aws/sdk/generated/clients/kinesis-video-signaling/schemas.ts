// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\\/[a-zA-Z0-9_.-]+\\/[0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9+/=]+$", "u")),
);

export const ClientLimitExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ClientLimitExceededException =
  typeof ClientLimitExceededException.Type;

export const InvalidArgumentException = ClientLimitExceededException;

export type InvalidArgumentException = typeof InvalidArgumentException.Type;

export const InvalidClientException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InvalidClientException = typeof InvalidClientException.Type;

export const NotAuthorizedException = ClientLimitExceededException;

export type NotAuthorizedException = typeof NotAuthorizedException.Type;

export const ResourceNotFoundException = ClientLimitExceededException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const SessionExpiredException = InvalidClientException;

export type SessionExpiredException = typeof SessionExpiredException.Type;

export const SendAlexaOfferToMasterRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ChannelARN: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern,
      ),
      SenderClientId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
      MessagePayload: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(10000),
        schemaPattern_3,
      ),
    }),
);

export type SendAlexaOfferToMasterRequest =
  typeof SendAlexaOfferToMasterRequest.Type;

export const SendAlexaOfferToMasterResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Answer: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10000),
          ),
        ),
      ),
    }),
  );

export type SendAlexaOfferToMasterResponseContent =
  typeof SendAlexaOfferToMasterResponseContent.Type;

export const Service = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Service" }),
);

export type Service = typeof Service.Type;

export const IceServer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Uris: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    ),
    Username: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Password: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Ttl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(30).annotate({
            expected: "a value greater than or equal to 30",
          }),
          Schema_isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "IceServer" }),
);

export type IceServer = typeof IceServer.Type;

export const GetIceServerConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChannelARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern,
    ),
    ClientId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Service: Schema_optionalKey(optionalRestJsonMember(Service)),
    Username: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type GetIceServerConfigRequest = typeof GetIceServerConfigRequest.Type;

export const GetIceServerConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IceServerList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(IceServer)),
      ),
    }),
  );

export type GetIceServerConfigResponseContent =
  typeof GetIceServerConfigResponseContent.Type;
