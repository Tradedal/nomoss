// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const AliasTarget = Schema.Struct({
  DNSName: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("apigatewayv2"),
          resource: Schema.Literal("domainname"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["RegionalDomainName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String,
  ]),
  HostedZoneId: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("apigatewayv2"),
          resource: Schema.Literal("domainname"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["RegionalHostedZoneId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String,
  ]),
  EvaluateTargetHealth: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "AliasTarget" });

const ResourceInputItems = Schema.Array(Schema.String);

const CidrRoutingConfig = Schema.Struct({
  CollectionId: Schema.String,
  LocationName: Schema.String,
}).annotate({ identifier: "CidrRoutingConfig" });

const Coordinates = Schema.Struct({
  Longitude: Schema.String,
  Latitude: Schema.String,
}).annotate({ identifier: "Coordinates" });

const GeoProximityLocation = Schema.Struct({
  AWSRegion: Schema.optionalKey(Schema.String),
  LocalZoneGroup: Schema.optionalKey(Schema.String),
  Bias: Schema.optionalKey(Schema.Int),
  Coordinates: Schema.optionalKey(Coordinates),
}).annotate({ identifier: "GeoProximityLocation" });

const GeoLocation = Schema.Struct({
  ContinentCode: Schema.optionalKey(Schema.String),
  CountryCode: Schema.optionalKey(Schema.String),
  SubdivisionCode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "GeoLocation" });

const AliasTarget_1 = Schema.Struct({
  DNSName: Schema.String,
  HostedZoneId: Schema.String,
  EvaluateTargetHealth: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "AliasTarget_1" });

export type AWSRecordSetProps = typeof AWSRecordSetPropsSchema.Type;

export const AWSRecordSetResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "route53",
  resource: "recordset",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["HostedZoneName"],
      ["Name"],
      ["HostedZoneId"],
      ["Type"],
      ["SetIdentifier"],
    ],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSRecordSetPropsSchema = annotateResourceSchema(
  Schema.Struct({
    HealthCheckId: Schema.optionalKey(Schema.String),
    AliasTarget: Schema.optionalKey(AliasTarget),
    Comment: Schema.optionalKey(Schema.String),
    HostedZoneName: Schema.optionalKey(Schema.String),
    ResourceRecords: Schema.optionalKey(ResourceInputItems),
    HostedZoneId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("route53"),
              resource: Schema.Literal("hostedzone"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Id"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String,
      ]),
    ),
    SetIdentifier: Schema.optionalKey(Schema.String),
    TTL: Schema.optionalKey(Schema.String),
    Weight: Schema.optionalKey(Schema.Int),
    Name: Schema.String,
    Type: Schema.String,
    CidrRoutingConfig: Schema.optionalKey(CidrRoutingConfig),
    Failover: Schema.optionalKey(Schema.String),
    GeoProximityLocation: Schema.optionalKey(GeoProximityLocation),
    Region: Schema.optionalKey(Schema.String),
    GeoLocation: Schema.optionalKey(GeoLocation),
    MultiValueAnswer: Schema.optionalKey(Schema.Boolean),
  }),
  AWSRecordSetResourceSchema,
);

export type AWSRecordSetOutputs = typeof AWSRecordSetOutputsSchema.Type;

export const AWSRecordSetOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSRecordSetRequest = typeof AWSRecordSetRequestSchema.Type;

export const AWSRecordSetRequestSchema = Schema.Struct({
  HealthCheckId: Schema.optionalKey(Schema.String),
  AliasTarget: Schema.optionalKey(AliasTarget_1),
  Comment: Schema.optionalKey(Schema.String),
  HostedZoneName: Schema.optionalKey(Schema.String),
  ResourceRecords: Schema.optionalKey(ResourceInputItems),
  HostedZoneId: Schema.optionalKey(Schema.String),
  SetIdentifier: Schema.optionalKey(Schema.String),
  TTL: Schema.optionalKey(Schema.String),
  Weight: Schema.optionalKey(Schema.Int),
  Name: Schema.String,
  Type: Schema.String,
  CidrRoutingConfig: Schema.optionalKey(CidrRoutingConfig),
  Failover: Schema.optionalKey(Schema.String),
  GeoProximityLocation: Schema.optionalKey(GeoProximityLocation),
  Region: Schema.optionalKey(Schema.String),
  GeoLocation: Schema.optionalKey(GeoLocation),
  MultiValueAnswer: Schema.optionalKey(Schema.Boolean),
});

/**
 * The AWSRecordSetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRecordSetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53"),
  resource: Schema.tag("recordset"),
});

/**
 * The AWSRecordSetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRecordSetResource<
  Props = AWSRecordSetProps,
> extends ResourceDeclaration<
  typeof AWSRecordSetResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSRecordSetOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRecordSetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRecordSetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRecordSetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRecordSetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRecordSetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRecordSetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRecordSetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRecordSetResource(fields);
}

/**
 * The AWSRecordSet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRecordSet = Effect.fn("AWSRecordSet")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRecordSetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSRecordSetPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSRecordSetResourceTypeSchema,
    {
      propsSchema: AWSRecordSetPropsSchema,
      requestSchema: AWSRecordSetRequestSchema,
      outputsSchema: AWSRecordSetOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSRecordSetResource = createAWSRecordSetDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
