// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

export const AWSRecordSetResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("route53"),
  resource: Schema.Literal("recordset"),
});

/**
 * The AWSRecordSetResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSRecordSetResource<
  Props = AWSRecordSetProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "route53";
  readonly resource: "recordset";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "route53",
        resource: "recordset",
      },
    });
  }
  /**
   * The Id getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Id(): Required<AWSRecordSetOutputs>["Id"] {
    const value: Required<AWSRecordSetOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSRecordSetOutputsSchema.fields.Id),
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSRecordSetOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSRecordSetOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSRecordSetDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSRecordSetDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRecordSetResource<Props> {
  const resource: AWSRecordSetResource<Props> = new AWSRecordSetResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}

export const AWSRecordSet = Effect.fn("AWSRecordSet")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSRecordSetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSRecordSetPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSRecordSetResourceTypeSchema, {
    propsSchema: AWSRecordSetPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSRecordSetRequestSchema,
    outputsSchema: AWSRecordSetOutputsSchema,
    props,
  });
  const resource: AWSRecordSetResource = createAWSRecordSetDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
