// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const AliasTarget = Schema.Struct({
  DNSName: Schema.String,
  HostedZoneId: Schema.String,
  EvaluateTargetHealth: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "AliasTarget" });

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

const RecordSet = Schema.Struct({
  HealthCheckId: Schema.optionalKey(Schema.String),
  AliasTarget: Schema.optionalKey(AliasTarget),
  HostedZoneName: Schema.optionalKey(Schema.String),
  ResourceRecords: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isUnique()),
  ),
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
}).annotate({ identifier: "RecordSet" });

const ResourceInputProperties = Schema.Struct({
  Comment: Schema.optionalKey(Schema.String),
  HostedZoneName: Schema.optionalKey(Schema.String),
  RecordSets: Schema.optionalKey(
    Schema.Array(RecordSet).check(Schema.isUnique()),
  ),
  HostedZoneId: Schema.optionalKey(Schema.String),
});

export type AWSRecordSetGroupProps = typeof AWSRecordSetGroupPropsSchema.Type;

export const AWSRecordSetGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "route53",
    resource: "recordsetgroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["HostedZoneName"], ["HostedZoneId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSRecordSetGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRecordSetGroupResourceSchema,
);

export type AWSRecordSetGroupOutputs =
  typeof AWSRecordSetGroupOutputsSchema.Type;

export const AWSRecordSetGroupOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSRecordSetGroupRequest =
  typeof AWSRecordSetGroupRequestSchema.Type;

export const AWSRecordSetGroupRequestSchema = ResourceInputProperties;

export const AWSRecordSetGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("route53"),
  resource: Schema.Literal("recordsetgroup"),
});

/**
 * The AWSRecordSetGroupResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSRecordSetGroupResource<
  Props = AWSRecordSetGroupProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "route53";
  readonly resource: "recordsetgroup";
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
        resource: "recordsetgroup",
      },
    });
  }
  /**
   * The Id getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Id(): Required<AWSRecordSetGroupOutputs>["Id"] {
    const value: Required<AWSRecordSetGroupOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSRecordSetGroupOutputsSchema.fields.Id),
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
  output<Name extends keyof typeof AWSRecordSetGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSRecordSetGroupOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSRecordSetGroupDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSRecordSetGroupDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRecordSetGroupResource<Props> {
  const resource: AWSRecordSetGroupResource<Props> =
    new AWSRecordSetGroupResource<Props>(key, props, binding);
  return resource;
}

export const AWSRecordSetGroup = Effect.fn("AWSRecordSetGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSRecordSetGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSRecordSetGroupPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSRecordSetGroupResourceTypeSchema, {
      propsSchema: AWSRecordSetGroupPropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSRecordSetGroupRequestSchema,
      outputsSchema: AWSRecordSetGroupOutputsSchema,
      props,
    });
    const resource: AWSRecordSetGroupResource =
      createAWSRecordSetGroupDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
