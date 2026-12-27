import * as Arr from "effect/Array";
import * as Effect from "effect/Effect";
import * as Option from "effect/Option";
import * as Record from "effect/Record";
import * as Schema from "effect/Schema";
import * as SchemaGetter from "effect/SchemaGetter";
import * as SchemaIssue from "effect/SchemaIssue";
import type { AwsErrorDocumentReader } from "./awsClientModel.js";
import { readAwsXml } from "./awsXmlReader.js";

export { xmlLocalName } from "./awsXmlReader.js";

/**
 * The emptyXmlContent schema treats whitespace between the tags of a
 * collection or structure as an absence of members. A scalar string keeps
 * its original text.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-xml-serialization.rst.template (XML shape serialization)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (Trim)
 */
export const emptyXmlContent = Schema.Trim.check(Schema.isMaxLength(0));

/**
 * The xmlFields schema leaves each child value for the modeled member to
 * interpret. For example, a single child can represent a list of one item.
 *
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (Record)
 */
export const xmlFields = Schema.Record(Schema.String, Schema.Unknown);

/**
 * The xmlStructure schema lets a present but empty XML element represent
 * a structure with no members. The operation's output schema still checks
 * required fields. AWS Query uses this form to acknowledge writes such as
 * DeregisterDBProxyTargets.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-query-protocol.rst (Response serialization)
 * @see ../../../../refs/aws-api-models/models/rds/service/2014-10-31/rds-2014-10-31.json (DeregisterDBProxyTargetsResponse)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (Union and decodeTo)
 */
export const xmlStructure = Schema.Union([
  emptyXmlContent.pipe(
    Schema.decodeTo(xmlFields, {
      decode: SchemaGetter.transform(() => ({})),
      encode: SchemaGetter.forbiddenEncoding,
    }),
  ),
  xmlFields,
]);

/**
 * Query and REST XML codecs need the original text to distinguish a string
 * such as "001" from an integer. Malformed XML fails before either protocol
 * selects elements from the response. Element lookups use local names so
 * a prefixed Query envelope uses the same codec. Qualified attributes keep
 * their names so the S3 ACL decoder can read `xsi:type`.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-xml-serialization.rst.template (XML shape serialization)
 * @see ../../../../refs/effect/packages/effect/src/encoding/Xml.ts (decodeString and elements)
 */
export const AwsXmlDocument = /* @__PURE__ */ Schema.String.pipe(
  Schema.decodeTo(Schema.Unknown, {
    decode: SchemaGetter.transformEffect((text, options) =>
      readAwsXml(text).pipe(
        Effect.mapError(
          () =>
            new SchemaIssue.InvalidValue(
              { message: "Invalid AWS XML response" },
              text,
              options,
            ),
        ),
      ),
    ),
    encode: SchemaGetter.forbiddenEncoding,
  }),
);

/**
 * The awsXmlElement factory requires the modeled XML element and returns its
 * content. The element can have a wire name that differs from the schema name.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/protocol-traits.rst (xmlName)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (Record and decodeTo)
 */
export const awsXmlElement = <
  const Name extends string,
  L extends Schema.Constraint,
  E,
  RD,
  RE,
>(
  name: Name,
  field: Schema.ConstraintCodec<NoInfer<L["Encoded"]>, E, RD, RE>,
  logical: L,
) =>
  Schema.Record(Schema.Literal(name), field).pipe(
    Schema.decodeTo(logical, {
      decode: SchemaGetter.transform((node) => node[name]),
      encode: SchemaGetter.transform((value) => Record.singleton(name, value)),
    }),
  );

const RestXmlError = Schema.Struct({
  Error: Schema.JsonObject,
  RequestId: Schema.optionalKey(Schema.String),
});

const WrappedRestXmlError = Schema.Struct({ ErrorResponse: RestXmlError });

const Ec2QueryError = Schema.Struct({
  Response: Schema.Struct({
    Errors: Schema.Struct({ Error: Schema.ArrayEnsure(Schema.JsonObject) }),
    RequestID: Schema.optionalKey(Schema.String),
  }),
});

const readRestXmlError = Schema.decodeUnknownEffect(
  AwsXmlDocument.pipe(Schema.decodeTo(RestXmlError)),
);
const readWrappedRestXmlError = Schema.decodeUnknownEffect(
  AwsXmlDocument.pipe(Schema.decodeTo(WrappedRestXmlError)),
);
const readEc2QueryError = Schema.decodeUnknownEffect(
  AwsXmlDocument.pipe(Schema.decodeTo(Ec2QueryError)),
);

const restXmlErrorFields = ({
  Error: fields,
  RequestId: requestId,
}: typeof RestXmlError.Type) => ({ fields, requestId });

/**
 * S3's noErrorWrapping trait places Error at the document root. RequestId is
 * kept separately for error reporting so modeled fields can be validated.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-restxml-protocol.rst (Error response serialization)
 */
export const readRestXmlErrorDocument: AwsErrorDocumentReader = (text) =>
  readRestXmlError(text).pipe(
    Effect.map(restXmlErrorFields),
    Effect.orElseSucceed(() => ({ fields: {} })),
  );

/**
 * AWS Query and wrapped REST XML place the error inside ErrorResponse.
 * RequestId on the wrapper still identifies the rejected request.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-query-protocol.rst (Operation error serialization)
 */
export const readWrappedRestXmlErrorDocument: AwsErrorDocumentReader = (text) =>
  readWrappedRestXmlError(text).pipe(
    Effect.map(({ ErrorResponse }) => restXmlErrorFields(ErrorResponse)),
    Effect.orElseSucceed(() => ({ fields: {} })),
  );

/**
 * EC2 Query supplies a list of errors and an outer RequestID. The first
 * error provides the code and fields used to classify the rejection.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-ec2-query-protocol.rst (Operation error serialization)
 */
export const readEc2QueryErrorDocument: AwsErrorDocumentReader = (text) =>
  readEc2QueryError(text).pipe(
    Effect.map(({ Response }) => ({
      fields: Arr.head(Response.Errors.Error).pipe(
        Option.getOrElse(() => ({})),
      ),
      requestId: Response.RequestID,
    })),
    Effect.orElseSucceed(() => ({ fields: {} })),
  );
