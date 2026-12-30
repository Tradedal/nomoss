import {
  Array as Arr,
  Context,
  Effect,
  Iterable,
  Match,
  Option,
  Record,
  String as Str,
  Struct,
} from "effect";
import { ts } from "ts-morph";
import { jsonExpression } from "../codegen/typeScriptJson.js";
import {
  access,
  call,
  identifier,
  literal,
  property,
} from "../codegen/typeScriptNodes.js";
import type { AwsClientModel } from "./clientModelReader.js";
import type { AwsOpenApiInvocation } from "./model.js";
import type { RestXmlOperation } from "./restXmlModelReader.js";

/**
 * The AwsOperationDefinition service gives each generated operation the
 * execution metadata and schema references that the shared AWS client uses.
 * Transport metadata comes from the modeled HTTP bindings and protocol.
 *
 * @see Smithy IDL, HTTP bindings (HTTP message bindings)
 */
export class AwsOperationDefinition extends Context.Service<AwsOperationDefinition>()(
  "nomoss/tools/awsCloudControl/operationDefinition/AwsOperationDefinition",
  {
    make: Effect.sync(() => {
      const factory = ts.factory;

      /** The requestLabelPattern expression changes `{FunctionName}` to `:FunctionName` for Effect. A literal segment such as `/policy` has no label to replace. */
      const requestLabelPattern = /\{([^}+]+)\}/g;

      /** The xmlRequestLabelPattern expression changes `{Key+}` to `:Key` for requests with generated codecs. It leaves a literal segment such as `/objects` intact. */
      const xmlRequestLabelPattern = /\{([^}+]+)\+?\}/g;

      const operationPath = ({ path, rest, restXml }: AwsOpenApiInvocation) =>
        Match.value({
          xml: restXml !== undefined,
          rest: rest !== undefined,
        }).pipe(
          Match.when({ xml: true }, () =>
            path.replace(xmlRequestLabelPattern, ":$1"),
          ),
          Match.when({ rest: true }, () =>
            path.replace(requestLabelPattern, ":$1"),
          ),
          Match.orElse(() => path),
        );

      const transportProperties = (operation: AwsOpenApiInvocation) => {
        const metadata = {
          hostPrefix: operation.hostPrefix,
          resourceDelete: operation.resourceDelete,
          name: operation.name,
          greedyLabelIndex: operation.restXml?.greedyLabelIndex,
          httpVersion: operation.eventStream?.httpVersion,
          unsigned: operation.unsigned,
          unsignedPayload: operation.unsignedPayload,
          method: operation.method,
          path: operationPath(operation),
          headers: Option.liftPredicate(
            operation.headers,
            (headers) => !Record.isEmptyRecord(headers),
          ).pipe(Option.getOrUndefined),
          requestChecksum:
            operation.rest?.requestChecksum ??
            operation.restXml?.requestChecksum,
          idempotencyTokens: Option.liftPredicate(
            operation.idempotencyTokens,
            Arr.isReadonlyArrayNonEmpty,
          ).pipe(Option.getOrUndefined),
          pagination: operation.pagination,
        };

        return Record.map(metadata, (value) =>
          Option.map(Option.fromUndefinedOr(value), (value) =>
            jsonExpression(value),
          ),
        );
      };

      /**
       * The restXmlExpression helper keeps the modeled reply status separate
       * from its body kind so a 204 response can still return header values.
       * Fixed query parameters are applied before signing as required by
       * refs/smithy/docs/source-2.0/spec/http-bindings.rst (URI pattern).
       */
      const restXmlExpression = (
        { bindings, response }: RestXmlOperation,
        { successStatus }: AwsOpenApiInvocation,
        service: string,
      ) => {
        const successBody = Match.value(response).pipe(
          Match.tag("Document", () => "application/xml"),
          Match.tag("Payload", () => "payload"),
          Match.tag("Stream", "EventStream", () => "stream"),
          Match.tag("Headers", () => "headers"),
          Match.tag("Empty", () => "empty"),
          Match.exhaustive,
        );

        // S3 Control can return 204 for PutAccessPointPolicy and 200 for
        // TagResource. Smithy's HttpBindingProtocol.deserializeResponse
        // accepts both codes. Replies with headers or a body keep their
        // modeled status so the client still requires the declared fields.
        // See refs/smithy-typescript/packages/core/src/submodules/protocols/HttpBindingProtocol.ts
        // and refs/aws-api-models/models/s3-control/service/2018-08-20/s3-control-2018-08-20.json (smithy.api#http).
        const status = Match.value({
          service,
          successBody,
          successStatus,
        }).pipe(
          Match.when(
            {
              service: "com.amazonaws.s3control#AWSS3ControlServiceV20180820",
              successBody: "empty",
              successStatus: Match.is(200, 204),
            },
            () => [200, 204],
          ),
          Match.orElse(() => successStatus),
        );

        return jsonExpression({ query: bindings.query, successBody, status });
      };

      /**
       * The prefixHeaders method emits the Smithy names needed to match both
       * explicit headers and the map. The codec uses the original schema for
       * the map's validation and optionality.
       *
       * @see ../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpPrefixHeaders)
       * @see ../../refs/effect/packages/effect/src/Schema.ts (encodeKeys)
       */
      const prefixHeaders = (
        schema: ts.Expression,
        names: Readonly<Record<string, string>>,
        [member, binding]: readonly [string, { readonly name: string }],
      ) =>
        call(identifier("awsPrefixHeaders"), [
          schema,
          jsonExpression(names),
          literal(member),
          literal(Str.toLowerCase(binding.name)),
        ]);

      /**
       * The declaration method supplies the operation for the generated
       * binder call. Its const assertion retains the method and response
       * kind literals that TypeScript uses to check the chosen protocol.
       *
       * @see Effect Struct (assign)
       * @see Effect Array (getSomes)
       */
      const declaration = (
        operation: AwsClientModel["operations"][number],
        service: string,
        references: {
          readonly input: ts.Expression;
          readonly response: ts.Expression;
          readonly errors: ts.Expression;
          readonly readErrorDocument: Option.Option<ts.Expression>;
        },
        requestFields: Option.Option<ts.Expression>,
      ) => {
        const rest = Option.map(
          Option.fromUndefinedOr(operation.rest),
          ({ status, response }) =>
            Option.match(Option.fromUndefinedOr(response?.status), {
              onNone: () =>
                jsonExpression(
                  Match.value(response?.payload?.text).pipe(
                    Match.when(true, () => ({ status, textResponse: true })),
                    Match.orElse(() => ({ status })),
                  ),
                ),
              onSome: (responseCode) =>
                jsonExpression(
                  Match.value(
                    response?.statusOnly &&
                      Record.isEmptyRecord(response.headers),
                  ).pipe(
                    Match.when(true, () => ({
                      status,
                      responseCode,
                      responseCodeOnly: true,
                    })),
                    Match.orElse(() => ({ status, responseCode })),
                  ),
                ),
            }),
        );

        const restXml = Option.map(
          Option.fromUndefinedOr(operation.xml),
          (xml) => restXmlExpression(xml, operation, service),
        );

        const transport = transportProperties(operation);
        const fields = Struct.assign(transport, {
          method: Option.andThen(requestFields, transport.method),
          path: Option.andThen(requestFields, transport.path),
          rest,
          requestFields,
          restXml,
          input: Option.some(references.input),
          output: Option.some(references.response),
          errors: Option.some(references.errors),
          readErrorDocument: references.readErrorDocument,
        });

        const properties = Arr.getSomes(
          Iterable.map(Record.toEntries(fields), ([name, field]) =>
            Option.map(field, (expression) =>
              factory.createPropertyAssignment(name, expression),
            ),
          ),
        );

        const initializer = factory.createObjectLiteralExpression(
          properties,
          true,
        );

        return factory.createAsExpression(
          initializer,
          factory.createTypeReferenceNode("const"),
        );
      };

      /**
       * The eventUnionExpression method lets a caller narrow each payload
       * by the member name AWS puts in the event header. The protocol supplies
       * the decoder for that member's bytes.
       *
       * @see ../../refs/smithy/docs/source-2.0/aws/amazon-eventstream.rst (Message Events)
       * @see ../../refs/effect/packages/effect/src/Schema.ts (toTaggedUnion)
       */
      const eventUnionExpression = (
        payloads: Readonly<Record<string, ts.Expression>>,
      ) => {
        const schema = identifier("FxSchema");
        const cases = Record.collect(payloads, (name, payload) =>
          call(access(schema, "Struct"), [
            factory.createObjectLiteralExpression([
              property(
                "eventType",
                call(access(schema, "Literal"), [literal(name)]),
              ),
              property("payload", payload),
            ]),
          ]),
        );
        const union = call(access(schema, "Union"), [
          factory.createArrayLiteralExpression(cases, true),
        ]);

        return call(access(union, "pipe"), [
          call(access(schema, "toTaggedUnion"), [literal("eventType")]),
        ]);
      };

      return { prefixHeaders, declaration, eventUnionExpression };
    }),
  },
) {}
