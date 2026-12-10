// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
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

interface AliasTarget {
  readonly DNSName: string;
  readonly HostedZoneId: string;
  readonly EvaluateTargetHealth?: boolean;
}
const AliasTarget = Schema.Struct({
  DNSName: Schema.String,
  HostedZoneId: Schema.String,
  EvaluateTargetHealth: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "AliasTarget" });
interface CidrRoutingConfig {
  readonly CollectionId: string;
  readonly LocationName: string;
}
const CidrRoutingConfig = Schema.Struct({
  CollectionId: Schema.String,
  LocationName: Schema.String,
}).annotate({ identifier: "CidrRoutingConfig" });
interface Coordinates {
  readonly Longitude: string;
  readonly Latitude: string;
}
const Coordinates = Schema.Struct({
  Longitude: Schema.String,
  Latitude: Schema.String,
}).annotate({ identifier: "Coordinates" });
interface GeoProximityLocation {
  readonly AWSRegion?: string;
  readonly LocalZoneGroup?: string;
  readonly Bias?: number;
  readonly Coordinates?: Coordinates;
}
const GeoProximityLocation = Schema.Struct({
  AWSRegion: Schema.optionalKey(Schema.String),
  LocalZoneGroup: Schema.optionalKey(Schema.String),
  Bias: Schema.optionalKey(Schema.Int),
  Coordinates: Schema.optionalKey(Coordinates),
}).annotate({ identifier: "GeoProximityLocation" });
interface GeoLocation {
  readonly ContinentCode?: string;
  readonly CountryCode?: string;
  readonly SubdivisionCode?: string;
}
const GeoLocation = Schema.Struct({
  ContinentCode: Schema.optionalKey(Schema.String),
  CountryCode: Schema.optionalKey(Schema.String),
  SubdivisionCode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "GeoLocation" });
interface RecordSet {
  readonly HealthCheckId?: string;
  readonly AliasTarget?: AliasTarget;
  readonly HostedZoneName?: string;
  readonly ResourceRecords?: globalThis.ReadonlyArray<string>;
  readonly HostedZoneId?: string;
  readonly SetIdentifier?: string;
  readonly TTL?: string;
  readonly Weight?: number;
  readonly Name: string;
  readonly Type: string;
  readonly CidrRoutingConfig?: CidrRoutingConfig;
  readonly Failover?: string;
  readonly GeoProximityLocation?: GeoProximityLocation;
  readonly Region?: string;
  readonly GeoLocation?: GeoLocation;
  readonly MultiValueAnswer?: boolean;
}
const RecordSet = Schema.Struct({
  HealthCheckId: Schema.optionalKey(Schema.String),
  AliasTarget: Schema.optionalKey(AliasTarget),
  HostedZoneName: Schema.optionalKey(Schema.String),
  ResourceRecords: Schema.optionalKey(
    Schema.Array(Schema.String).check(
      Schema.isUnique().annotate({ expected: "an array with unique items" }),
    ),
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
interface ResourceInputProperties {
  readonly Comment?: string;
  readonly HostedZoneName?: string;
  readonly RecordSets?: globalThis.ReadonlyArray<RecordSet>;
  readonly HostedZoneId?: string;
}
const ResourceInputProperties = Schema.Struct({
  Comment: Schema.optionalKey(Schema.String),
  HostedZoneName: Schema.optionalKey(Schema.String),
  RecordSets: Schema.optionalKey(
    Schema.Array(RecordSet).check(
      Schema.isUnique().annotate({ expected: "an array with unique items" }),
    ),
  ),
  HostedZoneId: Schema.optionalKey(Schema.String),
});
export type AWSRecordSetGroupProps = ResourceInputProperties;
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
export interface AWSRecordSetGroupOutputs {
  readonly Id?: string;
}
export const AWSRecordSetGroupOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});
export type AWSRecordSetGroupRequest = ResourceInputProperties;
export const AWSRecordSetGroupRequestSchema = ResourceInputProperties;
/**
 * The AWSRecordSetGroupRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSRecordSetGroupRelationshipIssues = [];
export const AWSRecordSetGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("route53"),
  resource: Schema.Literal("recordsetgroup"),
});
/**
 * The AWSRecordSetGroupResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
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
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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
/**
 * The AWSRecordSetGroup resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSRecordSetGroup = Effect.fn("AWSRecordSetGroup")(
  function* (input: { logicalId: string; props: AWSRecordSetGroupProps }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSRecordSetGroupPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSRecordSetGroupResourceTypeSchema, {
      propsSchema: AWSRecordSetGroupPropsSchema,
      requestSchema: AWSRecordSetGroupRequestSchema,
      outputsSchema: AWSRecordSetGroupOutputsSchema,
      props,
    });
    const resource: AWSRecordSetGroupResource =
      createAWSRecordSetGroupDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
