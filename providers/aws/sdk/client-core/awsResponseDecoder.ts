import * as Arr from "effect/Array";
import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as Headers from "effect/http/Headers";
import type * as HttpClientResponse from "effect/http/HttpClientResponse";
import * as Layer from "effect/Layer";
import * as Match from "effect/Match";
import * as Option from "effect/Option";
import * as Schema from "effect/Schema";
import * as Str from "effect/String";
import * as Struct from "effect/Struct";
import { awsCborPayload } from "./awsCborCodecs.js";
import {
  type AwsErrorDocumentReader,
  type AwsHttpOperation,
  type AwsServiceDefinition,
  AwsServiceError,
} from "./awsClientModel.js";

const readJsonError = Schema.decodeUnknownOption(
  Schema.fromJsonString(Schema.JsonObject),
);

const readJsonErrorDocument: AwsErrorDocumentReader = (text) => ({
  fields: Option.getOrElse(readJsonError(text), () => ({})),
});

const readCborError = Schema.decodeUnknownOption(
  awsCborPayload(Schema.JsonObject),
);

/**
 * The QueryErrorHeader schema accepts AWS's migration alias only with its
 * required fault value. An invalid alias leaves the primary error code in use.
 *
 * @see AWS Query, "awsQueryCompatible trait".
 */
const QueryErrorHeader = Schema.Tuple([
  Schema.NonEmptyString,
  Schema.Literals(["Sender", "Receiver"]),
]);

/**
 * The restJsonErrorCode function keeps the shape name when AWS includes a
 * namespace or a colon suffix. The suffix can itself contain a hash, so
 * AWS REST JSON's "Operation error serialization" rules remove it first.
 */
const restJsonErrorCode = (identifier: string) => {
  const [shape] = Str.split(identifier, ":");
  return Str.substring(shape.indexOf("#") + 1)(shape);
};

/**
 * The awsEventError function reports a rejection that arrived after AWS
 * accepted the stream with HTTP 200.
 * The application may already have written records, so automatic retry
 * could deliver them again. For a modeled exception, the operation can
 * apply its error schema to the preserved bytes.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/amazon-eventstream.rst (Modeled Error Events and Unmodeled Error Events)
 */
export const awsEventError = (
  service: AwsServiceDefinition,
  operation: string,
  response: HttpClientResponse.HttpClientResponse,
  event: {
    readonly code: string;
    readonly message: string;
    readonly payload?: Uint8Array;
  },
) => {
  const requestId = Option.firstSomeOf([
    Headers.get(response.headers, "x-amzn-requestid"),
    Headers.get(response.headers, "x-amz-request-id"),
  ]);

  const rejection: AwsServiceError = new AwsServiceError({
    service: service.service,
    operation,
    code: event.code,
    statusCode: response.status,
    message: event.message,
    requestId: Option.getOrUndefined(requestId),
    retryAfter: undefined,
    retryable: false,
    details: null,
    eventPayload: event.payload,
  });

  return rejection;
};

/**
 * The AwsResponseDecoder service lets a caller distinguish a modeled AWS
 * rejection from a failure reading the response. Once the body is available,
 * the HTTP status and headers remain usable even if the document is invalid.
 */
export class AwsResponseDecoder extends Context.Service<AwsResponseDecoder>()(
  "@nomoss/aws/sdk/client-core/awsResponseDecoder",
  {
    make: Effect.sync(() => {
      /**
       * The decodeError method reads the response once. A recognized code
       * selects the generated error schema; invalid modeled members fail
       * validation. The returned AWS rejection carries the status and retry
       * hint for the caller's retry policy.
       *
       * REST JSON treats a null optional member as absent in an error body
       * just as it does in a successful response.
       *
       * @see Effect HttpIncomingMessage.text and Schema.decodeEffect.
       * @see ../../../../refs/smithy/smithy-aws-protocol-tests/model/restJson1/json-structs.smithy (RestJsonDoesntDeserializeNullStructureValues)
       */
      const decodeError = Effect.fn("AwsResponseDecoder.decodeError")(
        function* (
          service: AwsServiceDefinition,
          operation: AwsHttpOperation,
          response: HttpClientResponse.HttpClientResponse,
        ) {
          // A malformed RPC v2 response supplies only its HTTP status. The
          // absolute shape ID in __type distinguishes errors sharing a status.
          // See refs/smithy/docs/source-2.0/additional-specs/protocols/smithy-rpc-v2-cbor.rst (Operation error serialization).
          const cbor = service.protocol === "rpcv2Cbor";
          const document = yield* Match.value(cbor).pipe(
            Match.when(true, () =>
              Match.value(response.headers["smithy-protocol"]).pipe(
                Match.when("rpc-v2-cbor", () =>
                  response.arrayBuffer.pipe(
                    Effect.map((body) =>
                      readCborError(new Uint8Array(body)).pipe(
                        Option.filter(
                          (fields) =>
                            typeof fields.__type === "string" &&
                            fields.__type.includes("#"),
                        ),
                      ),
                    ),
                  ),
                ),
                Match.orElse(() => Effect.succeedNone),
              ),
            ),
            Match.orElse(() => Effect.succeedNone),
          );
          if (cbor && Option.isNone(document)) {
            return new AwsServiceError({
              service: service.service,
              operation: operation.name,
              code: "UnknownError",
              statusCode: response.status,
              message: `Malformed RPC v2 response (HTTP ${response.status})`,
              requestId: undefined,
              retryAfter: undefined,
              retryable: response.status >= 500,
              details: {},
            });
          }
          const readErrorDocument =
            operation.readErrorDocument ?? readJsonErrorDocument;
          type ErrorDocument = ReturnType<typeof readErrorDocument>;
          const parsed: ErrorDocument = yield* Option.match(document, {
            onSome: (fields) => Effect.succeed({ fields }),
            onNone: () => response.text.pipe(Effect.map(readErrorDocument)),
          });
          const { fields, requestId } = yield* Match.value(parsed).pipe(
            Match.when(
              (document: ErrorDocument) => "fields" in document,
              (document) => Effect.succeed(document),
            ),
            Match.orElse((document) => document),
          );
          const header = (name: string) => Headers.get(response.headers, name);
          const field = (name: string) =>
            Option.liftPredicate(fields[name], Schema.is(Schema.String));

          const alias = header("x-amzn-query-error").pipe(
            Option.filter(() => service.awsQueryCompatible === true),
            Option.flatMap((value) =>
              Schema.decodeUnknownOption(QueryErrorHeader)(
                Str.split(value, ";"),
              ),
            ),
            Option.map(([code]) => code),
          );

          // The AWS error code lets callers distinguish failures with the
          // same HTTP status, such as InvalidVpcID.NotFound. For EC2 it comes
          // from the Code element. See refs/smithy/docs/source-2.0/aws/protocols/aws-ec2-query-protocol.rst
          // (Operation error serialization).
          const code = Match.value(service.protocol).pipe(
            Match.when("rpcv2Cbor", () =>
              field("__type").pipe(Option.map(restJsonErrorCode)),
            ),
            Match.when(Match.is("restXml", "awsQuery", "ec2Query"), () =>
              field("Code"),
            ),
            Match.orElse(() =>
              Option.firstSomeOf([
                header("x-amzn-errortype"),
                field("__type"),
                field("code"),
                field("Code"),
              ]).pipe(Option.map(restJsonErrorCode)),
            ),
            Option.orElse(() => alias),
            Option.getOrElse(() => "UnknownError"),
          );

          const modeled = Arr.findFirst(
            operation.errors,
            (error) => error.name === code || error.code === code,
          ).pipe(
            Option.orElse(() =>
              Option.flatMap(alias, (name) =>
                Arr.findFirst(operation.errors, (error) => error.code === name),
              ),
            ),
          );
          const modeledFields = Match.value(service.protocol).pipe(
            Match.when("awsQuery", () =>
              field("Message").pipe(
                Option.map((message) => Struct.assign(fields, { message })),
                Option.getOrElse(() => fields),
              ),
            ),
            Match.orElse(() => fields),
          );
          const details = yield* Option.match(modeled, {
            onSome: (error) =>
              Match.value(service.protocol).pipe(
                Match.when("restJson1", () => Schema.toCodecJson(error.schema)),
                Match.orElse(() => error.schema),
                (schema) => Schema.decodeUnknownEffect(schema)(modeledFields),
              ),
            onNone: () => Effect.succeed(fields),
          });

          const rejection: AwsServiceError = new AwsServiceError({
            service: service.service,
            operation: operation.name,
            code,
            modeledName: Option.getOrUndefined(modeled)?.name,
            details,
            statusCode: response.status,
            message: Option.firstSomeOf([
              field("Message"),
              field("message"),
            ]).pipe(
              Option.getOrElse(
                () =>
                  `${operation.name} failed with HTTP ${response.status} (${code})`,
              ),
            ),
            requestId: Option.getOrUndefined(
              Option.firstSomeOf([
                header("x-amzn-requestid"),
                field("RequestId"),
                Option.fromUndefinedOr(requestId),
                header("x-amz-request-id"),
              ]),
            ),
            retryAfter: Option.getOrUndefined(header("retry-after")),
            retryable:
              response.status === 408 ||
              response.status === 429 ||
              response.status >= 500 ||
              Option.exists(modeled, (error) => error.retryable !== null),
          });

          return rejection;
        },
      );

      return {
        decodeError,
        eventError: awsEventError,
      };
    }),
  },
) {}

/**
 * The awsResponseDecoderLayer gives the HTTP transport one decoder for
 * modeled rejections and for status-only failures such as an empty HTTP 503.
 */
export const awsResponseDecoderLayer = Layer.effect(
  AwsResponseDecoder,
  AwsResponseDecoder.make,
);
