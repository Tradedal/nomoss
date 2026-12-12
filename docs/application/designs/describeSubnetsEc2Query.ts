import { encodeUri } from "@nomoss/aws-sdk-core/signer";
import {
  Array as Arr,
  Effect,
  Match,
  Record,
  Schema,
  SchemaGetter,
  Struct,
  Tuple,
} from "effect";
import type { HttpClient } from "effect/http";
import {
  HttpApi,
  HttpApiClient,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from "effect/http-api";

// Proposed generator output for the fields used by the inventory application.

// The filter schema lets the inventory select a VPC by ID. EC2 expects
// the name vpc-id and the selected ID in fields such as Filter.1.Name and
// Filter.1.Value.1. See ec2-2016-11-15.json (DescribeSubnets and Filter)
// and refs/effect/packages/effect/src/Schema.ts (encodeKeys).
const filter = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Values: Schema.optionalKey(Schema.Array(Schema.String)),
}).pipe(Schema.encodeKeys({ Values: "Value" }));

// The input schema allows the inventory to repeat the selection with the
// next page token. DescribeSubnets accepts page sizes from 5 through 1000.
// See ec2-2016-11-15.json (DescribeSubnetsRequest and DescribeSubnetsMaxResults).
const input = Schema.Struct({
  Filters: Schema.optionalKey(Schema.Array(filter)),
  SubnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Int.check(Schema.isBetween({ minimum: 5, maximum: 1000 })),
  ),
  DryRun: Schema.optionalKey(Schema.Boolean),
}).pipe(Schema.encodeKeys({ Filters: "Filter", SubnetIds: "SubnetId" }));

const subnet = Schema.Struct({
  SubnetId: Schema.optionalKey(Schema.String),
  AvailabilityZone: Schema.optionalKey(Schema.String),
}).pipe(
  Schema.encodeKeys({
    SubnetId: "subnetId",
    AvailabilityZone: "availabilityZone",
  }),
);

// The collection schema lets the inventory iterate over one or several
// subnets the same way. The XML reader can return a single item as an
// object. See ec2-2016-11-15.json (SubnetList) and
// refs/effect/packages/effect/src/Schema.ts (ArrayEnsure).
const collection = Schema.Struct({ item: Schema.ArrayEnsure(subnet) }).pipe(
  Schema.decodeTo(Schema.Array(Schema.toType(subnet)), {
    decode: SchemaGetter.transform(Struct.get("item")),
    encode: SchemaGetter.forbiddenEncoding,
  }),
);

const result = Schema.Struct({
  Subnets: Schema.optionalKey(collection),
  NextToken: Schema.optionalKey(Schema.String),
}).pipe(Schema.encodeKeys({ Subnets: "subnetSet", NextToken: "nextToken" }));

type XmlDocument = Schema.Codec<unknown, string>;

// The formFields helper numbers each filter and each of its values from
// one. A request with an empty list omits its key. See
// refs/smithy/docs/source-2.0/aws/protocols/aws-ec2-query-protocol.rst (Lists)
// and refs/smithy/smithy-aws-protocol-tests/model/ec2Query/input-lists.smithy
// (Ec2EmptyQueryLists).
const formFields = (
  value: Schema.StringTree,
  path: ReadonlyArray<string> = [],
): ReadonlyArray<readonly [string, string]> =>
  Match.value(value).pipe(
    Match.when(Match.string, (text) => [Tuple.make(path.join("."), text)]),
    Match.when(Arr.isArray<Schema.StringTree>, (items) =>
      Arr.flatMap(items, (item, index) =>
        formFields(item, Arr.append(path, String(index + 1))),
      ),
    ),
    Match.when(undefined, () => []),
    Match.orElse((fields) =>
      Arr.flatMap(Record.toEntries(fields), ([name, field]) =>
        formFields(field, Arr.append(path, name)),
      ),
    ),
  );

// The payload codec includes the action and service version even when the
// inventory leaves out every filter. The transport receives the escaped
// text that it needs to sign. See refs/smithy/docs/source-2.0/aws/protocols/aws-query-serialization.rst.template
// (Request serialization) and refs/effect/packages/effect/src/http-api/HttpApiSchema.ts (asText).
const payload = Schema.toCodecStringTree(input).pipe(
  Schema.encodeTo(Schema.Record(Schema.String, Schema.String), {
    encode: SchemaGetter.transform((value) =>
      Record.fromEntries([
        Tuple.make("Action", "DescribeSubnets"),
        Tuple.make("Version", "2016-11-15"),
        ...formFields(value),
      ]),
    ),
    decode: SchemaGetter.forbidden(() => "EC2 Query request encoder only"),
  }),
  Schema.encodeTo(Schema.String, {
    encode: SchemaGetter.transform((fields) =>
      Arr.join(
        Record.collect(
          fields,
          (key, value) => `${encodeUri(key)}=${encodeUri(value)}`,
        ),
        "&",
      ),
    ),
    decode: SchemaGetter.forbiddenEncoding,
  }),
  HttpApiSchema.asText({ contentType: "application/x-www-form-urlencoded" }),
);

/**
 * The makeSubnetClient function lets an inventory application look up subnet
 * IDs and availability zones in a VPC using its signed transport. The XML
 * dependency supplies the parsed document; the EC2 Query specification's
 * Response serialization section places subnetSet and nextToken directly in
 * DescribeSubnetsResponse. The caller can send NextToken to continue reading.
 *
 * @see refs/smithy/docs/source-2.0/aws/protocols/aws-ec2-query-protocol.rst (Response serialization)
 * @see refs/effect/packages/effect/src/http-api/HttpApiSchema.ts (asText)
 */
export const makeSubnetClient = (
  transport: HttpClient.HttpClient,
  xml: XmlDocument,
) => {
  const success = xml.pipe(
    Schema.decodeTo(
      Schema.Struct({
        DescribeSubnetsResponse: Schema.toCodecStringTree(result),
      }),
    ),
    Schema.decodeTo(Schema.toType(result), {
      decode: SchemaGetter.transform(Struct.get("DescribeSubnetsResponse")),
      encode: SchemaGetter.forbiddenEncoding,
    }),
    HttpApiSchema.asText({ contentType: "text/xml" }),
  );
  const operation = HttpApiEndpoint.post("describeSubnets", "/", {
    payload,
    success,
  });
  const api = HttpApi.make("ec2").add(
    HttpApiGroup.make("network", { topLevel: true }).add(operation),
  );

  return HttpApiClient.makeWith(api, { httpClient: transport }).pipe(
    Effect.map((client) => ({
      describeSubnets: (request: typeof input.Type) =>
        client.describeSubnets({ payload: request }),
    })),
  );
};

// Application code.

/**
 * The readVpcSubnets function sends a read for the selected VPC when its
 * Effect runs. The inventory can use each returned subnet's availability
 * zone to report which zones have a subnet in that VPC.
 */
export const readVpcSubnets = (
  transport: HttpClient.HttpClient,
  xml: XmlDocument,
) =>
  makeSubnetClient(transport, xml).pipe(
    Effect.flatMap(({ describeSubnets }) =>
      describeSubnets({
        Filters: [{ Name: "vpc-id", Values: ["vpc-a01106c2"] }],
      }),
    ),
  );
