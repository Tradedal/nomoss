/**
 * AWS request bodies: who turns a value into bytes?
 *
 * An application has a bucket policy as JSON text. It can give that exact
 * string to S3 to install the policy, or to a Step Functions workflow to
 * review it. S3 must receive the text verbatim. Step Functions must receive a
 * JSON object whose input property contains the text. The quotes inside that
 * property must be escaped. A second JSON encoding would corrupt the S3 body;
 * skipping JSON encoding would corrupt the workflow request.
 *
 * Implementation notes. Emit a payload schema on the operation's Effect HTTP
 * declaration. Leave payload absent when the operation has no body. Select
 * the encoding from the Smithy protocol and payload target
 * when the generator reads the validated operation metadata. Effect applies
 * that schema to the value passed as payload and gives the transport the body
 * and content type. The transport never has to inspect a string to guess
 * whether its contents look like JSON.
 *
 * @see refs/smithy/docs/source-2.0/aws/protocols/aws-restxml-protocol.rst (Content-Type)
 * @see refs/effect/packages/effect/src/http-api/HttpApiSchema.ts (payload encodings)
 */
import { Schema, SchemaGetter } from "effect";
import { HttpApiSchema } from "effect/http-api";
import XMLBuilder from "fast-xml-builder";

// Proposed generator output. These are the actual payload schemas Effect
// accepts. S3 models Policy as a string; Step Functions models StartExecution
// as an AWS JSON 1.0 document with a string member called input.
export const putBucketPolicyBody = Schema.String.pipe(HttpApiSchema.asText());

export const startExecutionBody = Schema.Struct({
  stateMachineArn: Schema.String,
  name: Schema.optionalKey(Schema.String),
  input: Schema.optionalKey(Schema.String),
  traceHeader: Schema.optionalKey(Schema.String),
}).pipe(HttpApiSchema.asJson({ contentType: "application/x-amz-json-1.0" }));

// Application values. Whitespace and quotes in policyText belong to the
// policy. The S3 body starts with {"Statement": and has no enclosing quotes.
// In the workflow body that same text starts with "input":"{\"Statement\":
// AWS decodes the outer document and gives the workflow the original string.
const policyText =
  '{"Statement":[{"Effect":"Deny","Principal":"*","Action":"s3:DeleteBucket","Resource":"arn:aws:s3:::example-reports"}]}';
export const policyPayload =
  policyText satisfies typeof putBucketPolicyBody.Type;
export const workflowPayload = {
  stateMachineArn:
    "arn:aws:states:us-east-1:123456789012:stateMachine:ReviewPolicy",
  input: policyText,
} satisfies typeof startExecutionBody.Type;

// S3 PutObject accepts opaque bytes. For the default media type, bytes 00 ff
// reach the transport as 00 ff with application/octet-stream.
export const putObjectBytes = Schema.Uint8Array.pipe(
  HttpApiSchema.asUint8Array(),
);

// STS GetCallerIdentity takes no application fields. AWS Query still requires
// this form body: Action=GetCallerIdentity&Version=2011-06-15. The generator
// supplies the protocol fields. Effect writes the form and its content type.
export const identityForm = Schema.Struct({
  Action: Schema.Literal("GetCallerIdentity"),
  Version: Schema.Literal("2011-06-15"),
}).pipe(HttpApiSchema.asFormUrlEncoded());

// S3 PutBucketTagging needs an XML document. Smithy supplies the root name,
// namespace, and list entry name. The generated codec supplies those names to
// the XML writer. For a tag value R&D, the writer emits <Value>R&amp;D</Value>.
// Effect's text encoder then writes the XML string once as UTF-8.
const xml = new XMLBuilder({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
});
export const putBucketTaggingBody = Schema.Struct({
  TagSet: Schema.Array(
    Schema.Struct({ Key: Schema.String, Value: Schema.String }),
  ),
}).pipe(
  Schema.encodeTo(Schema.String, {
    encode: SchemaGetter.transform(({ TagSet }) =>
      xml.build({
        Tagging: {
          "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
          TagSet: { Tag: TagSet },
        },
      }),
    ),
    decode: SchemaGetter.forbidden(() => "Request encoder only"),
  }),
  HttpApiSchema.asText({ contentType: "application/xml" }),
);
