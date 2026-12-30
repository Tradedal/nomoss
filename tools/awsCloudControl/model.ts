import {
  AwsPagination,
  type AwsResourceDelete,
  AwsServiceDefinition,
  AwsXmlBindings,
} from "@nomoss/aws-sdk-core/model";
import { Schema, SchemaTransformation, String as Str } from "effect";
import { ClientOperation } from "../codegen/operationSchemas.js";

const JsonObject = Schema.Record(Schema.String, Schema.Json);

const Identifier = Schema.String.check(
  Schema.isPattern(/^[A-Za-z_][A-Za-z0-9_]*$/),
);

/**
 * The SmithyDependencies schema lets generation check the version and
 * checksum of every artifact before it compiles or runs the converter.
 */
export const SmithyDependencies = Schema.Struct({
  version: Schema.NonEmptyString,
  artifacts: Schema.NonEmptyArray(
    Schema.Struct({
      name: Schema.NonEmptyString,
      sha256: Schema.NonEmptyString,
    }),
  ),
});

/**
 * The AwsOpenApiService schema requires the rules the client uses to sign
 * requests in the region selected by AWS. Global IAM routes can specify a
 * signing region different from the region configured by the application.
 *
 * @see Smithy IDL, Rules engine specification (Rule set and parameter objects)
 */
export const AwsOpenApiService = AwsServiceDefinition;

/**
 * The AwsOpenApiError schema lets the client find a modeled error by its
 * shape name or Query code and determine whether the retryable trait applies.
 */
export const AwsOpenApiError = Schema.Struct({
  name: Identifier,
  code: Schema.optionalKey(Schema.NonEmptyString),
  retryable: Schema.NullOr(JsonObject),
});

/**
 * OpenApiComponentReference identifies a shared schema used by operation
 * requests and responses. Only references to named components in the same
 * document are accepted by this generation contract.
 */
export const OpenApiComponentReference = Schema.Struct({
  $ref: Schema.String.check(
    Schema.isPattern(/^#\/components\/schemas\/[A-Za-z_][A-Za-z0-9_]*$/),
  ),
});

export type AwsOpenApiReference = typeof OpenApiComponentReference.Type;

const componentPath = "#/components/schemas/";
export const OpenApiComponentName = OpenApiComponentReference.pipe(
  Schema.decodeTo(
    Identifier,
    SchemaTransformation.transform({
      decode: ({ $ref }) => Str.replace(componentPath, "")($ref),
      encode: (name) => ({ $ref: `${componentPath}${name}` }),
    }),
  ),
);

const AwsRequestChecksum = Schema.Struct({
  algorithmHeader: Schema.optionalKey(Schema.NonEmptyString),
  whenSpecified: Schema.optionalKey(Schema.Literal(true)),
});

export const AwsRestXmlRequest = Schema.TaggedStruct("RestXml", {
  "x-aws-input": OpenApiComponentReference,
  "x-aws-output": Schema.optionalKey(OpenApiComponentReference),
  "x-aws-errors": Schema.Array(OpenApiComponentReference),
  "x-aws-rest-xml": Schema.Struct({
    outputXmlName: Schema.NonEmptyString,
    unwrappedXmlOutput: Schema.optionalKey(Schema.Literal(true)),
    request: AwsXmlBindings,
    requestXmlRoot: Schema.optionalKey(
      Schema.Struct({
        name: Schema.NonEmptyString,
        namespace: Schema.optionalKey(
          Schema.Struct({
            uri: Schema.NonEmptyString,
            prefix: Schema.optionalKey(Schema.NonEmptyString),
          }),
        ),
      }),
    ),
    response: AwsXmlBindings,
    query: Schema.Record(Schema.String, Schema.String),
    greedyLabelIndex: Schema.optionalKey(
      Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
    ),
    requestChecksum: Schema.optionalKey(AwsRequestChecksum),
  }),
});

export const AwsRpcErrorReferences = Schema.Union([
  OpenApiComponentReference,
  Schema.Struct({ anyOf: Schema.NonEmptyArray(OpenApiComponentReference) }),
]);

/**
 * The AwsRpcRequest schema validates the target header and body reference
 * that the AWS JSON 1.0 extension adds to each operation.
 */
export const AwsRpcRequest = Schema.TaggedStruct("Rpc", {
  parameters: Schema.Array(
    Schema.Struct({
      name: Schema.NonEmptyString,
      location: Schema.Literal("header"),
      required: Schema.Boolean,
      schema: Schema.Struct({ enum: Schema.NonEmptyArray(Schema.String) }),
    }),
  ),
  requestBody: Schema.Struct({
    required: Schema.Boolean,
    content: Schema.Record(
      Schema.String,
      Schema.Struct({ schema: OpenApiComponentReference }),
    ),
  }),
});

/**
 * The AwsRestRequest schema requires the full input reference so the client
 * can validate arguments across the separate body and parameter definitions
 * in OpenAPI. The binary request metadata identifies a blob that takes the
 * entire HTTP body, so the client can send its bytes without a JSON wrapper.
 *
 * @see ../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (HTTP message bindings and httpPayload)
 */
export const AwsRestRequest = Schema.TaggedStruct("Rest", {
  "x-aws-input": OpenApiComponentReference,
  "x-aws-errors": Schema.Array(OpenApiComponentReference),
  "x-aws-request-checksum": Schema.optionalKey(AwsRequestChecksum),
  "x-aws-http-bindings": Schema.Record(
    Schema.String,
    Schema.Struct({
      location: Schema.Literals([
        "LABEL",
        "QUERY",
        "QUERY_PARAMS",
        "PREFIX_HEADERS",
        "HEADER",
        "DOCUMENT",
        "PAYLOAD",
      ]),
      name: Schema.NonEmptyString,
      text: Schema.optionalKey(Schema.Literal(true)),
    }),
  ),
  "x-aws-binary-request": Schema.optionalKey(
    Schema.Struct({
      member: Schema.NonEmptyString,
      contentType: Schema.NonEmptyString,
      streaming: Schema.Boolean,
      required: Schema.Boolean,
      eventStream: Schema.optionalKey(Schema.Literal(true)),
    }),
  ),
  "x-aws-rest-response": Schema.optionalKey(
    Schema.Struct({
      output: OpenApiComponentReference,
      prefixHeaders: Schema.optionalKey(
        Schema.Struct({
          member: Schema.NonEmptyString,
          name: Schema.String,
        }),
      ),
      payload: Schema.optionalKey(
        Schema.Struct({
          document: Schema.optionalKey(Schema.Literal(true)),
          text: Schema.optionalKey(Schema.Literal(true)),
          member: Schema.NonEmptyString,
          contentType: Schema.NonEmptyString,
          streaming: Schema.optionalKey(Schema.Literal(true)),
          required: Schema.optionalKey(Schema.Literal(true)),
        }),
      ),
      headers: Schema.Record(Schema.String, Schema.String),
      status: Schema.optionalKey(Schema.NonEmptyString),
      statusOnly: Schema.optionalKey(Schema.Literal(true)),
    }),
  ),
});

/**
 * The AwsQueryRequest schema requires an input reference even for a call such
 * as GetCallerIdentity. The client validates the empty input and still sends
 * `Action` and `Version` in the form.
 *
 * @see AWS Query protocol, "Request serialization"
 */
export const AwsQueryRequest = Schema.TaggedStruct("Query", {
  "x-aws-input": OpenApiComponentReference,
  "x-aws-errors": Schema.Array(OpenApiComponentReference),
});

/**
 * The AwsOpenApiOperation schema requires the response contracts used to
 * compile operation decoders. It also carries the token metadata the client
 * needs to reuse a request on retry or request the next response page.
 */
export const AwsOpenApiOperation = Schema.Struct({
  operationId: Identifier,
  responses: ClientOperation.fields.responses,
  "x-aws-idempotency-tokens": Schema.Array(Identifier),
  "x-aws-unsigned-payload": Schema.optionalKey(Schema.Literal(true)),
  "x-aws-pagination": Schema.optionalKey(AwsPagination),
  "x-aws-event-stream": Schema.optionalKey(
    Schema.Struct({
      events: Schema.Record(Identifier, OpenApiComponentName),
      httpVersion: Schema.optionalKey(Schema.Literal("h2")),
    }),
  ),
});

/**
 * The AwsOpenApiMethod schema limits generation to methods that the AWS HTTP
 * client can put in a request.
 */
export const AwsOpenApiMethod = Schema.Literals([
  "GET",
  "POST",
  "PUT",
  "PATCH",
  "DELETE",
  "HEAD",
  "OPTIONS",
]);

/**
 * The AwsOpenApiDocument schema validates the service metadata and components
 * that generation reads from one operation document. A separate document for
 * each AWS JSON 1.0 operation preserves its target header on the shared path.
 */
export const AwsOpenApiDocument = Schema.Struct({
  openapi: Schema.Literal("3.1.0"),
  info: Schema.Struct({ title: Schema.String, version: Schema.String }),
  components: Schema.Struct({ schemas: Schema.Record(Identifier, JsonObject) }),
  "x-aws-service": AwsOpenApiService,
});

export type AwsOpenApiDocument = typeof AwsOpenApiDocument.Type;

/**
 * The AwsOpenApiInvocation interface associates HTTP and AWS execution rules
 * with its compiled schema names. Client emission uses those associations to
 * bind invocation and validation to the same OpenAPI definition.
 */
export interface AwsOpenApiInvocation {
  readonly resourceDelete?: typeof AwsResourceDelete.Type | undefined;
  readonly hostPrefix: string | undefined;
  readonly description: string | undefined;
  readonly name: string;
  readonly unsigned: true | undefined;
  readonly unsignedPayload: true | undefined;

  readonly method: typeof AwsOpenApiMethod.Type;
  readonly path: `/${string}`;
  readonly restXml:
    | (typeof AwsRestXmlRequest.Type)["x-aws-rest-xml"]
    | undefined;
  readonly successStatus: number;
  readonly successMediaTypes: ReadonlyArray<string>;
  readonly requestMediaType: string | undefined;
  readonly hasRequestBody: boolean;

  readonly input: string;
  readonly output: string | null;
  readonly headers: Readonly<Record<string, string>>;
  readonly rest:
    | {
        readonly bindings: (typeof AwsRestRequest.Type)["x-aws-http-bindings"];
        readonly status: number;
        readonly body: boolean;
        readonly requestChecksum?: (typeof AwsRestRequest.Type)["x-aws-request-checksum"];
        readonly requestBlob?: (typeof AwsRestRequest.Type)["x-aws-binary-request"];
        readonly response?: (typeof AwsRestRequest.Type)["x-aws-rest-response"];
      }
    | undefined;
  readonly idempotencyTokens: ReadonlyArray<string>;
  readonly pagination: typeof AwsPagination.Type | undefined;
  readonly eventStream: (typeof AwsOpenApiOperation.Type)["x-aws-event-stream"];
  readonly errors: ReadonlyArray<typeof AwsOpenApiError.Type>;
}
