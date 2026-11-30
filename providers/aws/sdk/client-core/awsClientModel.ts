import { Data, Schema } from "effect";
import type { HttpMethod } from "effect/http";
import type { HttpApiSchema } from "effect/http-api";

/**
 * The AwsCompiledRoute schema lets regions share a result from Smithy's
 * `RuleEvaluator.evaluate` when their address and signing rules agree.
 * A partition ID applies that result to every region in the partition.
 * A route's signing region takes precedence over the requested region.
 */
const AwsCompiledRoute = Schema.Struct({
  locations: Schema.NonEmptyArray(Schema.NonEmptyString),
  url: Schema.NonEmptyString,
  signingRegion: Schema.optionalKey(Schema.NonEmptyString),
  disableDoubleEncoding: Schema.optionalKey(Schema.Boolean),
});

/**
 * The AwsRuleSet schema keeps older generated service descriptions valid
 * while they still carry unevaluated Smithy rules.
 *
 * @see Smithy rules engine specification, "Parameter object".
 */
const AwsRuleSet = Schema.Struct({
  version: Schema.NonEmptyString,
  parameters: Schema.Record(
    Schema.String,
    Schema.Struct({
      type: Schema.Literals([
        "String",
        "string",
        "Boolean",
        "boolean",
        "StringArray",
        "stringArray",
      ]),
      builtIn: Schema.optionalKey(Schema.NonEmptyString),
      required: Schema.optionalKey(Schema.Boolean),
      default: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Boolean,
          Schema.Array(Schema.String),
        ]),
      ),
    }),
  ),
  rules: Schema.Array(Schema.JsonObject),
});

/**
 * The AwsServiceDefinition schema lets generation record which address
 * settings a service supports. At runtime a request for FIPS or dual stack
 * fails before signing if the service has no compiled route for the region
 * and requested settings.
 */
export const AwsServiceDefinition = Schema.Struct({
  service: Schema.NonEmptyString,
  version: Schema.NonEmptyString,
  protocol: Schema.Literals([
    "awsJson1_0",
    "awsJson1_1",
    "restJson1",
    "awsQuery",
    "restXml",
  ]),
  restXml: Schema.optionalKey(Schema.JsonObject),
  signingName: Schema.NonEmptyString,

  routes: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(AwsCompiledRoute)),
  ),
  awsQueryCompatible: Schema.optionalKey(Schema.Literal(true)),
  endpointRules: Schema.optionalKey(AwsRuleSet),
  xmlNamespace: Schema.optionalKey(Schema.NonEmptyString),
});

export type AwsServiceDefinition = typeof AwsServiceDefinition.Type;

/**
 * The AwsPagination schema lets a paginator copy the token from the reply
 * into a differently named input member. If either name from Smithy's
 * `paginated` trait is missing, the stream fails before the first request.
 */
export const AwsPagination = Schema.Struct({
  inputToken: Schema.NonEmptyString,
  outputToken: Schema.NonEmptyString,
});

/**
 * The AwsHttpRequestFields interface lets each codec choose members from
 * the same modeled input supplied to Effect's `HttpApiClient`. For example,
 * a header codec can serialize `ExpectedBucketOwner` under the HTTP name
 * `x-amz-expected-bucket-owner` while a payload codec uses the original
 * member names to select its document fields.
 */
export interface AwsHttpRequestFields {
  readonly params?: Schema.Codec<unknown, unknown>;
  readonly query?: Schema.Codec<unknown, unknown>;
  readonly headers?: Schema.Codec<unknown, unknown>;
  readonly payload?: Schema.Codec<unknown, unknown>;
}

/**
 * The AwsHttpOperation interface lets the transport apply the same signing
 * and retry rules across body formats. In particular, a Smithy operation
 * can opt an input member into automatic token generation through its
 * `idempotencyToken` trait.
 */
export interface AwsHttpOperation {
  readonly hostPrefix?: string;
  readonly name: string;
  readonly unsigned?: boolean;
  readonly method: HttpMethod.HttpMethod;
  readonly path: `/${string}`;
  readonly headers: Readonly<Record<string, string>>;
  readonly requestFields?: AwsHttpRequestFields;

  readonly idempotencyTokens: ReadonlyArray<string>;
  readonly pagination: Readonly<Record<string, Schema.Json>>;

  /**
   * The errors property lets the response decoder use a separate schema for
   * each modeled rejection. The declaration can specify the code AWS sends
   * when that code differs from the Smithy shape name.
   */
  readonly errors: ReadonlyArray<{
    readonly name: string;
    readonly code?: string;
    readonly schema: Schema.Decoder<Schema.Json>;
    readonly retryable: Readonly<Record<string, Schema.Json>> | null;
  }>;
}

/**
 * The AwsJsonRpcOperation interface expects an `X-Amz-Target` header that
 * distinguishes operations on the shared POST path. AWS JSON 1.0 defines
 * the header value as the service name followed by the operation name.
 *
 * @see AWS JSON 1.0, "Identification for claiming".
 */
export interface AwsJsonRpcOperation extends AwsHttpOperation {
  readonly method: "POST";
  readonly rest?: never;
  readonly query?: never;
  readonly restXml?: never;
}

/**
 * The AwsRestJsonOperation interface lets a definition accept several HTTP
 * success statuses with one response schema. If the service replies with
 * an undeclared status, Effect's `HttpApiClient` fails the call even when
 * the response body matches that schema.
 */
export interface AwsRestJsonOperation extends AwsHttpOperation {
  readonly query?: never;
  readonly restXml?: never;
  readonly rest: {
    readonly bindings?: Readonly<
      Record<
        string,
        {
          readonly location: "LABEL" | "QUERY" | "HEADER";
          readonly name: string;
        }
      >
    >;
    readonly status: number | readonly number[];
    readonly body: boolean;
  };
}

/**
 * The AwsQueryTimestampFormat schema makes a misspelled override fail while
 * reading Query or REST XML metadata. Smithy's `timestampFormat` trait
 * allows fallback to the shape or protocol default when an override is absent.
 */
const AwsQueryTimestampFormat = Schema.Literals([
  "date-time",
  "http-date",
  "epoch-seconds",
]);

/**
 * The AwsQueryMember schema allows two fields to reference the same shape
 * and appear under different keys in the form. Under AWS Query's "Query key
 * resolution" rules, a member's `xmlName` supplies its component of the key.
 */
const AwsQueryMember = Schema.Struct({
  target: Schema.NonEmptyString,
  xmlName: Schema.optionalKey(Schema.NonEmptyString),
  timestampFormat: Schema.optionalKey(AwsQueryTimestampFormat),
  flattened: Schema.optionalKey(Schema.Boolean),
  attribute: Schema.optionalKey(Schema.Boolean),
});

export type AwsQueryMember = typeof AwsQueryMember.Type;

/**
 * The AwsQueryShape schema rejects an incomplete collection before the
 * generator can emit its metadata. For example, AWS Query's "Query key
 * resolution" assigns different form key components to the key and value
 * of a map entry, so a projected map needs both member definitions.
 */
const AwsQueryShape = Schema.Union([
  Schema.Struct({
    type: Schema.Literals(["unit", "string", "number", "boolean"]),
  }),
  Schema.Struct({
    type: Schema.Literal("timestamp"),
    timestampFormat: Schema.optionalKey(AwsQueryTimestampFormat),
  }),

  Schema.Struct({
    type: Schema.Literal("structure"),
    members: Schema.Record(Schema.String, AwsQueryMember),
  }),
  Schema.Struct({ type: Schema.Literal("list"), member: AwsQueryMember }),
  Schema.Struct({
    type: Schema.Literal("map"),
    key: AwsQueryMember,
    value: AwsQueryMember,
  }),
]);

/**
 * The AwsQueryWire schema lets a service reuse nested shapes across its
 * Query form and XML reply. The OpenAPI projection identifies each root
 * by shape ID. Validation checks the form of those IDs; resolving them
 * requires the shape table.
 *
 * @see AWS Query, "Query key resolution" and "XML shape serialization".
 */
export const AwsQueryWire = Schema.Struct({
  input: Schema.NonEmptyString,
  output: Schema.NonEmptyString,
  shapes: Schema.Record(Schema.String, AwsQueryShape),
});

export type AwsQueryWire = typeof AwsQueryWire.Type;

/**
 * The AwsQueryOperation interface carries the same shape metadata that
 * generation validates with AwsQueryWire. `AwsClient` rejects Query calls
 * before sending HTTP until generation supplies executable wire codecs.
 */
export interface AwsQueryOperation extends AwsHttpOperation {
  readonly method: "POST";
  readonly rest?: never;
  readonly restXml?: never;
  readonly query: AwsQueryWire;
}

/**
 * The AwsXmlBindings schema lets the REST XML generator select a byte
 * codec when Smithy's `httpPayload` trait gives a blob the whole body.
 * The same blob type uses Base64 text when it appears inside the document.
 *
 * @see AWS REST XML, "Content-Type" and "XML shape serialization".
 */
export const AwsXmlBindings = Schema.Record(
  Schema.String,
  Schema.Struct({
    location: Schema.NonEmptyString,
    name: Schema.String,
    type: Schema.NonEmptyString,
    target: Schema.NonEmptyString,
    xmlName: Schema.optionalKey(Schema.NonEmptyString),
    streaming: Schema.optionalKey(Schema.Boolean),
    required: Schema.optionalKey(Schema.Boolean),
  }),
);

/**
 * The AwsXmlMembers schema lets two fields of the same Smithy type use
 * different element names through `xmlName`. A member with `xmlFlattened`
 * puts its collection entries directly in the parent element. The
 * generator rejects that layout when it builds the codec.
 *
 * @see Smithy XML bindings, "List serialization" and "Map serialization".
 */
export const AwsXmlMembers = Schema.Record(
  Schema.String,
  Schema.Struct({
    name: Schema.optionalKey(Schema.NonEmptyString),
    attribute: Schema.optionalKey(Schema.Boolean),
    flattened: Schema.optionalKey(Schema.Boolean),
    item: Schema.optionalKey(Schema.NonEmptyString),
    map: Schema.optionalKey(
      Schema.Struct({
        key: Schema.NonEmptyString,
        value: Schema.NonEmptyString,
      }),
    ),
    timestampFormat: Schema.optionalKey(AwsQueryTimestampFormat),
  }),
);

/**
 * The AwsXmlMessage schema lets an `awsXmlMessage` annotation name the XML
 * root independently of the TypeScript schema name. Smithy's `xmlName`
 * trait can give that same shape a different name on the wire.
 */
export const AwsXmlMessage = Schema.Struct({
  root: Schema.NonEmptyString,
  bindings: AwsXmlBindings,
});

declare module "effect/Schema" {
  namespace Annotations {
    interface Annotations {
      awsXmlMembers?: typeof AwsXmlMembers.Type;
      awsXmlMessage?: typeof AwsXmlMessage.Type;
    }
  }
}

/**
 * The AwsRestXmlOperation interface lets an operation declare a successful
 * response whose useful data is in the headers. The client uses Effect's
 * `HttpApiClient` in `response-only` mode for such an HTTP 204, so an empty
 * body cannot prevent a caller from receiving those headers.
 */
export interface AwsRestXmlOperation extends AwsHttpOperation {
  readonly input: Schema.Constraint;
  readonly output: Schema.Decoder<unknown>;
  readonly query?: never;
  readonly rest?: never;
  readonly restXml: AwsRestJsonOperation["rest"] & {
    readonly query: Readonly<Record<string, string>>;
    readonly successBody: "empty" | "headers" | "application/xml";
  };
}

/**
 * An application can use Content-Type to decide whether to download an
 * object when the AwsStreamingOutput type includes WithHeaders. A binary
 * response that models no headers returns its byte stream directly.
 *
 * @see Effect HttpApiSchema.StreamUint8Array and HttpApiSchema.WithHeaders.
 */
export type AwsStreamingOutput =
  | HttpApiSchema.StreamUint8Array
  | HttpApiSchema.WithHeaders<
      HttpApiSchema.StreamUint8Array,
      Schema.Decoder<unknown>
    >;

/**
 * The AwsRestXmlStreamOperation interface is for calls whose successful
 * response must stay open after its headers arrive. The generated method
 * chooses whether the application or the event stream owns that scope.
 */
export interface AwsRestXmlStreamOperation extends AwsHttpOperation {
  readonly input: Schema.Constraint;
  readonly output: AwsStreamingOutput;
  readonly query?: never;
  readonly rest?: never;
  readonly restXml: Omit<AwsRestXmlOperation["restXml"], "successBody"> & {
    readonly successBody: "stream";
  };
}

/**
 * The AwsOperation type keeps protocol metadata mutually exclusive. A
 * generated definition cannot select Query form handling and REST XML
 * response handling for the same request.
 */
export type AwsOperation =
  | AwsRestXmlOperation
  | AwsRestXmlStreamOperation
  | AwsJsonRpcOperation
  | AwsRestJsonOperation
  | AwsQueryOperation;

/**
 * The AwsJsonRpcPayload schema checks encoded input before the client
 * separates a JSON document from the HTTP bindings. A value such as a
 * stream fails that check; a binding for a streaming payload needs its
 * own request codec.
 */
export const AwsJsonRpcPayload = Schema.Record(Schema.String, Schema.Json);

export type AwsJsonRpcPayload = typeof AwsJsonRpcPayload.Type;

/**
 * The AwsRequestError class identifies a preparation failure before any
 * HTTP attempt. For example, a caller can correct a missing host label or
 * choose settings for which the service has a compiled route.
 */
export class AwsRequestError extends Data.TaggedError("AwsRequestError")<{
  readonly message: string;
}> {}

/**
 * The AwsServiceError class lets a caller examine a rejection even when
 * Smithy declares no schema for its code. An HTTP rejection with a modeled
 * error has validated details. An event exception carries its original
 * bytes so the operation can apply the schema for that event.
 */
export class AwsServiceError extends Schema.TaggedError<
  AwsServiceError,
  { readonly brand: unique symbol }
>()("AwsServiceError", {
  service: Schema.String,
  operation: Schema.String,
  code: Schema.String,
  modeledName: Schema.optional(Schema.String),
  statusCode: Schema.Int,
  message: Schema.String,
  requestId: Schema.UndefinedOr(Schema.String),
  retryAfter: Schema.UndefinedOr(Schema.String),
  retryable: Schema.Boolean,
  details: Schema.Json,
  eventPayload: Schema.optional(Schema.Uint8Array),
}) {
  /**
   * The hasCode method lets a lifecycle treat a specific AWS rejection,
   * such as `NoSuchEntity`, as an absent resource. Use the code returned by
   * AWS when it differs from the Smithy shape name. Effect's `Schema.is`
   * requires the `AwsServiceError` tag as well as the code.
   */
  static hasCode(
    ...codes: ReadonlyArray<string>
  ): (failure: unknown) => boolean {
    const modeledFailure = Schema.TaggedStruct("AwsServiceError", {
      code: Schema.Literals(codes),
    });

    return Schema.is(modeledFailure);
  }
}

export {
  AwsAccountId,
  AwsArn,
  AwsArnComponents,
  AwsArnFromString,
  AwsPartition,
  AwsRegionName,
} from "./awsArn.js";
