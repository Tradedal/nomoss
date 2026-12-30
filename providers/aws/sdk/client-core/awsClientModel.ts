import * as Arr from "effect/Array";
import * as Data from "effect/Data";
import type { Effect } from "effect/Effect";
import type * as HttpMethod from "effect/http/HttpMethod";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as Option from "effect/Option";
import * as Schema from "effect/Schema";
import type { AwsPartition } from "./awsArn.js";
import { awsPartitions } from "./generated/partitions.js";

/**
 * Resource outputs and signed service requests use the same DNS suffix
 * for a partition. An unknown partition has no entry in the pinned catalog.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/rules-engine/library-functions.rst (aws.partition)
 */
export const awsPartitionDns = (partition: AwsPartition) =>
  Arr.findFirst(awsPartitions, ({ id }) => id === partition).pipe(
    Option.map(({ outputs: { dnsSuffix, supportsDualStack } }) => ({
      dnsSuffix,
      supportsDualStack,
    })),
  );

/**
 * The AwsCompiledRoute schema lets regions share a result from Smithy's
 * `RuleEvaluator.evaluate` when their address and signing rules agree.
 * A partition ID applies that result to every region in the partition.
 * A route's signing region takes precedence over the requested region.
 */
const AwsCompiledRoute = Schema.Struct({
  locations: Schema.NonEmptyArray(Schema.NonEmptyString),
  url: Schema.NonEmptyString,
  headers: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String)),
  ),
  authScheme: Schema.optionalKey(
    Schema.Literals(["sigv4-s3express", "sigv4a"]),
  ),
  signingName: Schema.optionalKey(Schema.NonEmptyString),
  signingRegion: Schema.optionalKey(Schema.NonEmptyString),
  signingRegionSet: Schema.optionalKey(
    Schema.NonEmptyArray(Schema.NonEmptyString),
  ),
  disableDoubleEncoding: Schema.optionalKey(Schema.Boolean),
  disableNormalizePath: Schema.optionalKey(Schema.Boolean),
  accountPrefix: Schema.optionalKey(Schema.Literal(true)),
  hostPrefix: Schema.optionalKey(Schema.NonEmptyString),
});

const AwsRouteTable = Schema.Record(
  Schema.String,
  Schema.Array(AwsCompiledRoute),
);
export type AwsRouteTable = typeof AwsRouteTable.Type;

/**
 * The AwsArnRoutes schema lets callers select a route by the modeled ARN
 * resource form. A table with no match means the pinned rules rejected the
 * configuration, including an explicit refusal to use another region.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/additional-specs/rules-engine/parameters.rst (Binding parameter values)
 */
const AwsArnRoutes = Schema.Struct({
  service: Schema.NonEmptyString,
  resource: Schema.NonEmptyArray(Schema.NonEmptyString),
  regional: AwsRouteTable,
  crossRegion: AwsRouteTable,
  crossRegionDisabled: AwsRouteTable,
});

export type AwsArnRoutes = typeof AwsArnRoutes.Type;

/**
 * The AwsAddressRoutes schema lets an operation supply the address variants
 * supported by its input. Bucket variants differ in where the request puts
 * the bucket name and which signing scope AWS requires.
 *
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (TaggedStruct and Union)
 */
const AwsAddressRoutes = Schema.Union([
  Schema.TaggedStruct("Bucket", {
    member: Schema.NonEmptyString,
    general: AwsRouteTable,
    directory: AwsRouteTable,
    arns: Schema.optionalKey(Schema.Array(AwsArnRoutes)),
  }),
  Schema.TaggedStruct("Account", {
    member: Schema.NonEmptyString,
    routes: AwsRouteTable,
  }),
  Schema.TaggedStruct("ArnAccount", {
    member: Schema.NonEmptyString,
    service: Schema.NonEmptyString,
    routes: AwsRouteTable,
    customPrefix: Schema.NonEmptyString,
    prefixedCustom: AwsRouteTable,
  }),
  Schema.TaggedStruct("ArnAccount", {
    member: Schema.NonEmptyString,
    service: Schema.Literal("kinesis"),
    routes: AwsRouteTable,
  }),
  Schema.TaggedStruct("OptionalHost", {
    member: Schema.NonEmptyString,
    absent: AwsRouteTable,
    present: AwsRouteTable,
  }),
]);

const AwsOperationAddress = Schema.Union([AwsAddressRoutes, AwsRouteTable]);

export type AwsAddressRoutes = typeof AwsAddressRoutes.Type;

/**
 * Each group in AwsOperationRoutes supplies the table for operations with the
 * same Smithy static context. The requested mode must exist in that table.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/additional-specs/rules-engine/parameters.rst (staticContextParams)
 */
const AwsOperationRoutes = Schema.NonEmptyArray(
  Schema.Struct({
    operations: Schema.NonEmptyArray(Schema.NonEmptyString),
    routes: AwsOperationAddress,
  }),
);

const serviceFields = {
  service: Schema.NonEmptyString,
  version: Schema.NonEmptyString,
  protocol: Schema.Literals([
    "awsJson1_0",
    "rpcv2Cbor",
    "awsJson1_1",
    "restJson1",
    "awsQuery",
    "ec2Query",
    "restXml",
  ]),
  restXml: Schema.optionalKey(Schema.JsonObject),
};

const routeFields = {
  routes: Schema.optionalKey(
    Schema.Union([AwsOperationAddress, AwsOperationRoutes]),
  ),
  awsQueryCompatible: Schema.optionalKey(Schema.Literal(true)),
  xmlNamespace: Schema.optionalKey(Schema.NonEmptyString),
};

/**
 * The AwsServiceDefinition schema requires a signing name for services that
 * use AWS keys. A bearer service takes its token from the calling Effect.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/authentication-traits.rst (httpBearerAuth)
 */
export const AwsServiceDefinition = Schema.Union([
  Schema.Struct({
    ...serviceFields,
    signingName: Schema.NonEmptyString,
    ...routeFields,
  }),
  Schema.Struct({
    ...serviceFields,
    authScheme: Schema.Literal("httpBearerAuth"),
    ...routeFields,
  }),
]);

export type AwsServiceDefinition = typeof AwsServiceDefinition.Type;

type AwsErrorDocument = {
  readonly fields: Schema.JsonObject;
  readonly requestId?: string | undefined;
};

/**
 * Keep the code and modeled fields separate from the request ID carried by
 * the outer document. A reader can load its protocol parser in an Effect.
 */
export type AwsErrorDocumentReader = (
  text: string,
) => AwsErrorDocument | Effect<AwsErrorDocument>;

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
 * Each codec selects its members from the same modeled input. For example,
 * the header codec serializes `ExpectedBucketOwner` under the HTTP name
 * `x-amz-expected-bucket-owner` while a payload codec uses the original
 * member names to select its document fields.
 */
export interface AwsHttpRequestFields {
  readonly params?: Schema.Codec<unknown, unknown>;
  readonly query?: Schema.Codec<unknown, unknown>;
  readonly headers?: Schema.Codec<unknown, unknown>;
  readonly payload?: Schema.Codec<unknown, unknown>;
  /**
   * The streamPayload declaration applies when the caller passes a stream
   * to its modeled member. The request codec uses one payload encoding per
   * media type. A separate buffered declaration accepts bytes, and the
   * optional events schema validates each event as the caller produces it.
   *
   * @see ../../../../refs/effect/packages/effect/src/http-api/HttpApiEndpoint.ts (PayloadMap)
   * @see ../../../../refs/smithy/docs/source-2.0/spec/streaming.rst (Event streams)
   */
  readonly streamPayload?: {
    readonly member: string;
    readonly input: Schema.Decoder<unknown>;
    readonly schema: HttpApiSchema.StreamUint8Array;
    readonly events?: Schema.Encoder<unknown>;
  };
}

/**
 * A resource can bind a delete operation under any name. Smithy's
 * identifier bindings select the request members that address the instance.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/service-types.rst (delete lifecycle)
 */
export const AwsResourceDelete = Schema.Struct({
  resource: Schema.NonEmptyString,
  members: Schema.Array(Schema.NonEmptyString),
});

/**
 * The AwsHttpOperation interface lets the transport apply the same signing
 * and retry rules across body formats. In particular, a Smithy operation
 * can opt an input member into automatic token generation through its
 * `idempotencyToken` trait.
 */
export interface AwsHttpOperation {
  readonly resourceDelete?: typeof AwsResourceDelete.Type;
  readonly hostPrefix?: string;
  readonly greedyLabelIndex?: number;
  readonly httpVersion?: "h2";
  readonly name: string;
  readonly unsigned?: boolean;
  readonly unsignedPayload?: true;
  readonly method: HttpMethod.HttpMethod;
  readonly path: `/${string}`;
  readonly headers?: Readonly<Record<string, string>>;
  readonly requestFields?: AwsHttpRequestFields;
  readonly readErrorDocument?: AwsErrorDocumentReader;
  readonly requestChecksum?: {
    readonly algorithmHeader?: string;
    readonly whenSpecified?: true;
  };

  readonly idempotencyTokens?: ReadonlyArray<string>;
  readonly pagination?: Readonly<Record<string, Schema.Json>>;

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
  readonly restXml?: never;
}

/**
 * The AwsRestJsonOperation interface lets a definition accept several HTTP
 * success statuses with one response schema. A modeled response code
 * member also accepts the 2xx range and records the returned status.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpResponseCode)
 */
export interface AwsRestJsonOperation extends AwsHttpOperation {
  readonly restXml?: never;
  readonly rest: {
    readonly status: number | readonly number[];
    readonly responseCode?: string;
    readonly responseCodeOnly?: true;
    readonly textResponse?: true;
  };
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
 * The AwsXmlMembers schema keeps XML names with the members that use them.
 * Smithy can place a list's entries directly under one member and give a
 * different member a wrapper. An `eventPayload` member occupies the whole
 * event body, so its target determines whether to read XML, text, or bytes.
 * EC2's form key override applies only to requests, so the generator can
 * still use the XML name when the same member appears in a reply.
 *
 * @see Smithy XML bindings, "List serialization" and "Map serialization".
 * @see Smithy IDL, Streaming (eventPayload trait).
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-ec2-query-protocol.rst (ec2QueryName trait)
 */
export const AwsXmlMembers = Schema.Record(
  Schema.String,
  Schema.Struct({
    name: Schema.optionalKey(Schema.NonEmptyString),
    ec2QueryName: Schema.optionalKey(Schema.NonEmptyString),
    attribute: Schema.optionalKey(Schema.Boolean),
    namespace: Schema.optionalKey(
      Schema.Struct({
        uri: Schema.NonEmptyString,
        prefix: Schema.optionalKey(Schema.NonEmptyString),
      }),
    ),
    flattened: Schema.optionalKey(Schema.Boolean),
    item: Schema.optionalKey(Schema.NonEmptyString),
    map: Schema.optionalKey(
      Schema.Struct({
        key: Schema.NonEmptyString,
        value: Schema.NonEmptyString,
      }),
    ),
    // The httpBlob metadata selects a byte codec for a blob that occupies
    // the HTTP body. Smithy's httpPayload trait leaves blobs inside XML as text.
    httpBlob: Schema.optionalKey(
      Schema.Struct({
        required: Schema.Boolean,
        streaming: Schema.optionalKey(Schema.Literals(["upload", "download"])),
      }),
    ),
    timestampFormat: Schema.optionalKey(
      Schema.Literals(["date-time", "http-date", "epoch-seconds"]),
    ),
    cborType: Schema.optionalKey(Schema.Literals(["timestamp", "blob"])),
    eventPayload: Schema.optionalKey(
      Schema.Struct({
        type: Schema.NonEmptyString,
        root: Schema.NonEmptyString,
      }),
    ),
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
 * When Smithy binds output members to headers on a response without a body,
 * the client can return those members as soon as it receives the headers.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpHeader)
 */
export interface AwsRestXmlOperation extends AwsHttpOperation {
  readonly readErrorDocument: AwsErrorDocumentReader;
  readonly input: Schema.Constraint;
  readonly output: Schema.Decoder<unknown>;
  readonly rest?: never;
  readonly restXml: AwsRestJsonOperation["rest"] & {
    readonly query: Readonly<Record<string, string>>;
    readonly successBody:
      | "empty"
      | "headers"
      | "application/xml"
      | "payload"
      | "text/plain";
  };
}

/**
 * The AwsDownloadBody schema gives callers access to the bytes as AWS sends
 * them. The caller can stop reading before the full body arrives.
 *
 * @see ../../../../refs/effect/packages/effect/src/http-api/HttpApiSchema.ts (StreamUint8Array)
 */
export const AwsDownloadBody = HttpApiSchema.StreamUint8Array();

/**
 * The AwsUploadBody schema accepts a buffer or a stream as the raw request
 * body. An operation that models a content length still takes it separately.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/streaming.rst (streaming and requiresLength traits)
 * @see ../../../../refs/effect/packages/effect/src/http-api/HttpApiSchema.ts (StreamUint8Array)
 */
export const AwsUploadBody = Schema.Union([Schema.Uint8Array, AwsDownloadBody]);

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
  readonly readErrorDocument: AwsErrorDocumentReader;
  readonly input: Schema.Constraint;
  readonly output: AwsStreamingOutput;
  readonly rest?: never;
  readonly restXml: Omit<AwsRestXmlOperation["restXml"], "successBody"> & {
    readonly successBody: "stream";
  };
}

/**
 * AWS JSON sends the request as a JSON document and returns events as
 * binary frames. The model can require HTTP/2 for that response.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-json-1_1-protocol.rst (eventStreamHttp)
 */
export interface AwsJsonEventStreamOperation extends AwsJsonRpcOperation {
  readonly output: AwsStreamingOutput;
}

/**
 * A REST JSON event response delivers the modeled headers and status before
 * the caller reads the first event.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/amazon-eventstream.rst (Initial Message Events)
 */
export interface AwsRestJsonEventStreamOperation extends AwsRestJsonOperation {
  readonly output: AwsStreamingOutput;
}

/**
 * The AwsOperation type lets a generated definition select the REST
 * bindings for its HTTP contract. The service declares the protocol for
 * operations that use the shared POST path.
 */
export type AwsOperation =
  | AwsRestXmlOperation
  | AwsRestXmlStreamOperation
  | AwsJsonEventStreamOperation
  | AwsJsonRpcOperation
  | AwsRestJsonOperation;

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
  throttling: Schema.optional(Schema.Boolean),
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
