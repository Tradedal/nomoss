import {
  Array as Arr,
  Context,
  Effect,
  Layer,
  Match,
  Option,
  Schema,
  String as Str,
  Struct,
} from "effect";
import { Headers, type HttpClientResponse } from "effect/http";
import {
  type AwsHttpOperation,
  type AwsServiceDefinition,
  AwsServiceError,
} from "./awsClientModel.js";
import { AwsXmlDocument } from "./awsRestXmlCodecs.js";

/**
 * The AwsErrorDocument type keeps a wrapped REST XML request ID available
 * for reporting while the modeled error schema receives only the Error element.
 */
interface AwsErrorDocument {
  readonly fields: Schema.JsonObject;
  readonly requestId?: string;
}

/**
 * The RestXmlError schema retains the members inside Error for the modeled
 * decoder. A request ID on the surrounding element also identifies the call.
 *
 * @see AWS REST XML, "Error response serialization".
 */
const RestXmlError = Schema.Struct({
  Error: Schema.JsonObject,
  RequestId: Schema.optionalKey(Schema.String),
});

/**
 * The WrappedRestXmlError schema requires the ErrorResponse element used
 * by default. Services with noErrorWrapping use the Error element at the root.
 *
 * @see AWS REST XML, "Error response serialization".
 */
const WrappedRestXmlError = Schema.Struct({ ErrorResponse: RestXmlError });

/**
 * The Ec2QueryError schema keeps the outer RequestID with the rejection.
 * An error such as InvalidVpcID.NotFound can identify a missing VPC even
 * when the operation's Smithy model declares no error for that code.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-ec2-query-protocol.rst (Operation error serialization)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (ArrayEnsure)
 */
const Ec2QueryError = Schema.Struct({
  Response: Schema.Struct({
    Errors: Schema.Struct({ Error: Schema.ArrayEnsure(Schema.JsonObject) }),
    RequestID: Schema.optionalKey(Schema.String),
  }),
});

const readJsonError = Schema.decodeUnknownOption(
  Schema.fromJsonString(Schema.JsonObject),
);
const readRestXmlError = Schema.decodeUnknownOption(
  AwsXmlDocument.pipe(Schema.decodeTo(RestXmlError)),
);
const readWrappedRestXmlError = Schema.decodeUnknownOption(
  AwsXmlDocument.pipe(Schema.decodeTo(WrappedRestXmlError)),
);
const readEc2QueryError = Schema.decodeUnknownOption(
  AwsXmlDocument.pipe(Schema.decodeTo(Ec2QueryError)),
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
 * The AwsResponseDecoder service lets a caller distinguish a modeled AWS
 * rejection from a failure reading the response. Once the body is available,
 * the HTTP status and headers remain usable even if the document is invalid.
 */
export class AwsResponseDecoder extends Context.Service<AwsResponseDecoder>()(
  "@nomoss/aws/sdk/client-core/awsResponseDecoder",
  {
    make: Effect.sync(() => {
      /**
       * The decodeRestXmlErrorDocument method preserves a request ID on
       * the wrapper without passing that wrapper to a modeled error schema.
       * The service's noErrorWrapping trait determines the root to read.
       */
      const decodeRestXmlErrorDocument = (
        service: AwsServiceDefinition,
        text: string,
      ): AwsErrorDocument => {
        const envelope = Match.value(service.restXml?.noErrorWrapping).pipe(
          Match.when(true, () => readRestXmlError(text)),
          Match.orElse(() =>
            Option.map(
              readWrappedRestXmlError(text),
              ({ ErrorResponse }) => ErrorResponse,
            ),
          ),
        );

        return Option.match(envelope, {
          onNone: () => ({ fields: {} }),
          onSome: ({ Error: fields, RequestId: requestId }) => ({
            fields,
            requestId,
          }),
        });
      };

      /**
       * The decodeErrorDocument helper gives error classification the AWS
       * fields and any request ID carried by the XML envelope. For EC2,
       * the first Error supplies the rejection and the outer RequestID
       * identifies the call. If the body cannot be decoded, classification
       * can still use the HTTP status and headers.
       *
       * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-ec2-query-protocol.rst (Operation error serialization)
       * @see ../../../../refs/distilled/packages/aws/src/protocols/ec2-query.ts (deserializeError)
       */
      const decodeErrorDocument = (
        service: AwsServiceDefinition,
        text: string,
      ): AwsErrorDocument =>
        Match.value(service.protocol).pipe(
          Match.when(Match.is("restXml", "awsQuery"), () =>
            decodeRestXmlErrorDocument(service, text),
          ),
          Match.when("ec2Query", () =>
            Option.match(readEc2QueryError(text), {
              onNone: () => ({ fields: {} }),
              onSome: ({ Response: { Errors, RequestID: requestId } }) => ({
                fields: Option.getOrElse(Arr.head(Errors.Error), () => ({})),
                requestId,
              }),
            }),
          ),
          Match.orElse(() => ({
            fields: Option.getOrElse(readJsonError(text), () => ({})),
          })),
        );

      /**
       * The eventError method can report an AWS rejection with HTTP 200
       * because the server accepted the request before rejecting the stream.
       * The application may already have written records, so automatic retry
       * could deliver them again. For a modeled exception, the operation can
       * apply its error schema to the preserved bytes.
       *
       * @see Smithy Amazon Event Stream, Modeled Error Events and Unmodeled Error Events.
       */
      const eventError = (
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
       * The decodeError method reads the response once. A recognized code
       * selects the generated error schema; invalid modeled members fail
       * validation. The returned AWS rejection carries the status and retry
       * hint for the caller's retry policy.
       *
       * @see Effect HttpIncomingMessage.text and Schema.decodeEffect.
       */
      const decodeError = Effect.fn("AwsResponseDecoder.decodeError")(
        function* (
          service: AwsServiceDefinition,
          operation: AwsHttpOperation,
          response: HttpClientResponse.HttpClientResponse,
        ) {
          const text = yield* response.text;
          const { fields, requestId } = decodeErrorDocument(service, text);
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
            onSome: (error) => Schema.decodeEffect(error.schema)(modeledFields),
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
        eventError,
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
