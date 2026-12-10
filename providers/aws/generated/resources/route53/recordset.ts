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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

interface AliasTarget {
  readonly DNSName:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigatewayv2";
        readonly resource: "domainname";
      }>
    | string;
  readonly HostedZoneId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigatewayv2";
        readonly resource: "domainname";
      }>
    | string;
  readonly EvaluateTargetHealth?: boolean;
}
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
type ResourceInputItems = globalThis.ReadonlyArray<string>;
const ResourceInputItems = Schema.Array(Schema.String);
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
interface AliasTarget_1 {
  readonly DNSName: string;
  readonly HostedZoneId: string;
  readonly EvaluateTargetHealth?: boolean;
}
const AliasTarget_1 = Schema.Struct({
  DNSName: Schema.String,
  HostedZoneId: Schema.String,
  EvaluateTargetHealth: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "AliasTarget_1" });
export interface AWSRecordSetProps {
  readonly HealthCheckId?: string;
  readonly AliasTarget?: AliasTarget;
  readonly Comment?: string;
  readonly HostedZoneName?: string;
  readonly ResourceRecords?: ResourceInputItems;
  readonly HostedZoneId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "route53";
        readonly resource: "hostedzone";
      }>
    | string;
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
export interface AWSRecordSetOutputs {
  readonly Id?: string;
}
export const AWSRecordSetOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});
export interface AWSRecordSetRequest {
  readonly HealthCheckId?: string;
  readonly AliasTarget?: AliasTarget_1;
  readonly Comment?: string;
  readonly HostedZoneName?: string;
  readonly ResourceRecords?: ResourceInputItems;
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
 * The AWSRecordSetRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSRecordSetRelationshipIssues = [];
export const AWSRecordSetResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("route53"),
  resource: Schema.Literal("recordset"),
});
/**
 * The AWSRecordSetResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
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
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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
/**
 * The AWSRecordSet resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSRecordSet = Effect.fn("AWSRecordSet")(function* (input: {
  logicalId: string;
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
