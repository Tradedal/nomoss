// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

/**
 * The AWSRecordSetGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRecordSetGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53"),
  resource: Schema.tag("recordsetgroup"),
});

/**
 * The AWSRecordSetGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRecordSetGroupResource<
  Props = AWSRecordSetGroupProps,
> extends ResourceDeclaration<
  typeof AWSRecordSetGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSRecordSetGroupOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRecordSetGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRecordSetGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRecordSetGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRecordSetGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRecordSetGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRecordSetGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRecordSetGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRecordSetGroupResource(fields);
}

/**
 * The AWSRecordSetGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRecordSetGroup = Effect.fn("AWSRecordSetGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSRecordSetGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSRecordSetGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSRecordSetGroupResourceTypeSchema,
      {
        propsSchema: AWSRecordSetGroupPropsSchema,
        requestSchema: AWSRecordSetGroupRequestSchema,
        outputsSchema: AWSRecordSetGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSRecordSetGroupResource =
      createAWSRecordSetGroupDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
