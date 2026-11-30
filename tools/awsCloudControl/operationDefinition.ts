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
  expressionArrow,
  identifier,
  literal,
  property,
  strings,
} from "../codegen/typeScriptNodes.js";
import type { AwsClientModel } from "./clientModelReader.js";
import type { AwsOpenApiInvocation } from "./model.js";
import type {
  RestXmlOperation,
  XmlPrefixHeaders,
} from "./restXmlModelReader.js";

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

      const operationPath = (
        { path, rest }: AwsOpenApiInvocation,
        hasXmlRequestFields: boolean,
      ) =>
        Match.value({
          xml: hasXmlRequestFields,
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

      const transportProperties = (
        operation: AwsOpenApiInvocation,
        hasXmlRequestFields: boolean,
      ) => {
        const metadata = {
          hostPrefix: operation.hostPrefix,
          name: operation.name,
          unsigned: operation.unsigned,
          method: operation.method,
          path: operationPath(operation, hasXmlRequestFields),
          headers: operation.headers,
          idempotencyTokens: operation.idempotencyTokens,
          pagination: operation.pagination,
        };

        return Record.map(metadata, (value) =>
          Option.map(Option.fromUndefinedOr(value), (value) =>
            jsonExpression(value),
          ),
        );
      };

      const queryExpression = (
        { input, output }: NonNullable<AwsOpenApiInvocation["query"]>,
        shapes: string,
      ) =>
        factory.createObjectLiteralExpression([
          factory.createPropertyAssignment(
            "input",
            factory.createStringLiteral(input),
          ),
          factory.createPropertyAssignment(
            "output",
            factory.createStringLiteral(output),
          ),
          factory.createPropertyAssignment(
            "shapes",
            factory.createIdentifier(shapes),
          ),
        ]);

      /**
       * The restXmlExpression helper supplies the success status and query
       * literals that the shared client uses. The client reads binding names
       * from this metadata when the operation has no generated request codecs.
       *
       * @see AWS REST XML protocol (Supported traits)
       * @see Effect Struct (assign)
       */
      const restXmlExpression = (
        { bindings, response }: RestXmlOperation,
        { successStatus, hasRequestBody }: AwsOpenApiInvocation,
        hasXmlRequestFields: boolean,
      ) => {
        const successBody = Match.value(response).pipe(
          Match.tag("Document", () => "application/xml"),
          Match.tag("Headers", () => "headers"),
          Match.tag("Empty", () => "empty"),
          Match.exhaustive,
        );

        const metadata = {
          query: bindings.query,
          successBody,
          status: successStatus,
          body: hasRequestBody,
        };

        const contract = Match.value(hasXmlRequestFields).pipe(
          Match.when(true, () => metadata),
          Match.orElse(() =>
            Struct.assign(metadata, {
              bindings: Record.map(bindings.request, ({ location, name }) => ({
                location,
                name,
              })),
            }),
          ),
        );

        return jsonExpression(contract);
      };

      /**
       * The prefixHeaders method gives request and response declarations the
       * same codec for a Smithy header map. The application sees the map
       * under its modeled name and can omit it when the member is optional.
       * The generated client factory supplies AwsClient to the expression.
       *
       * @see Smithy HTTP bindings (httpPrefixHeaders).
       * @see Effect Schema guide (Deriving Structs and Key Transformations).
       */
      const prefixHeaders = (
        schema: ts.Expression,
        ordinary: ts.Expression,
        members: ReadonlyArray<string>,
        [member, binding]: XmlPrefixHeaders,
      ) => {
        const map = access(access(schema, "fields"), member);
        const mapSchema = Match.value(binding.required).pipe(
          Match.when(true, () => map),
          Match.orElse(() => access(map, "schema")),
        );

        const struct = access("Fx", "Struct");
        const pick = call(access(struct, "pick"), [
          strings(Arr.append(members, member)),
        ]);
        const logical = call(access(schema, "mapFields"), [pick]);

        const mapField = property(member, access("fields", "prefixed"));
        const decode = expressionArrow(
          "fields",
          call(access(struct, "assign"), [
            access("fields", "ordinary"),
            factory.createObjectLiteralExpression([mapField]),
          ]),
        );

        const otherHeaders = call(access(struct, "omit"), [
          identifier("headers"),
          strings([member]),
        ]);
        const mapEntries = factory.createBinaryExpression(
          access("headers", member),
          ts.SyntaxKind.QuestionQuestionToken,
          factory.createObjectLiteralExpression(),
        );
        const encode = expressionArrow(
          "headers",
          factory.createObjectLiteralExpression(
            [
              property("ordinary", otherHeaders),
              property("prefixed", mapEntries),
            ],
            true,
          ),
        );

        const transformation = factory.createObjectLiteralExpression(
          [property("decode", decode), property("encode", encode)],
          true,
        );

        return call(access("aws", "prefixHeaders"), [
          ordinary,
          literal(Str.toLowerCase(binding.name)),
          mapSchema,
          logical,
          transformation,
        ]);
      };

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
        references: {
          readonly response: ts.Expression;
          readonly errors: ts.Expression;
          readonly queryShapes: string;
        },
        requestFields: Option.Option<ts.Expression>,
        hasXmlRequestFields: boolean,
      ) => {
        const rest = Option.map(
          Option.fromUndefinedOr(operation.rest),
          ({ status, body }) => jsonExpression({ status, body }),
        );

        const query = Option.map(
          Option.fromUndefinedOr(operation.query),
          (wire) => queryExpression(wire, references.queryShapes),
        );

        const restXml = Option.map(
          Option.fromUndefinedOr(operation.xml),
          (xml) => restXmlExpression(xml, operation, hasXmlRequestFields),
        );

        const fields = Struct.assign(
          transportProperties(operation, hasXmlRequestFields),
          {
            rest,
            requestFields,
            query,
            restXml,
            input: Option.some(factory.createIdentifier(operation.input)),
            output: Option.some(references.response),
            errors: Option.some(references.errors),
          },
        );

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

      return { prefixHeaders, declaration };
    }),
  },
) {}
