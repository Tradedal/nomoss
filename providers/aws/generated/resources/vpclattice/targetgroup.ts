// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[0-9-,]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("(^\\/[a-zA-Z0-9@:%_+.~#?&/=-]*$|(^$))", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^vpc-(([0-9a-z]{8})|([0-9a-z]{17}))$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?!tg-)(?![-])(?!.*[-]$)(?!.*[-]{2})[a-z0-9-]+$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:targetgroup\\/tg-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^tg-[0-9a-z]{17}$", "u"),
);

const Matcher = Schema.Struct({
  HttpCode: Schema.String.check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(2000),
    resourcePattern_1,
  ),
}).annotate({ identifier: "Matcher" });

const HealthCheckConfig = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
  Protocol: Schema.optionalKey(Schema.Literals(["HTTP", "HTTPS"])),
  ProtocolVersion: Schema.optionalKey(Schema.Literals(["HTTP1", "HTTP2"])),
  Port: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(65535),
    ),
  ),
  Path: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_2),
  ),
  HealthCheckIntervalSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(5),
      Schema.isLessThanOrEqualTo(300),
    ),
  ),
  HealthCheckTimeoutSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(120),
    ),
  ),
  HealthyThresholdCount: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(2),
      Schema.isLessThanOrEqualTo(10),
    ),
  ),
  UnhealthyThresholdCount: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(2),
      Schema.isLessThanOrEqualTo(10),
    ),
  ),
  Matcher: Schema.optionalKey(Matcher),
}).annotate({ identifier: "HealthCheckConfig" });

const TargetGroupConfig = Schema.Struct({
  Port: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(65535),
    ),
  ),
  Protocol: Schema.optionalKey(Schema.Literals(["HTTP", "HTTPS", "TCP"])),
  ProtocolVersion: Schema.optionalKey(
    Schema.Literals(["HTTP1", "HTTP2", "GRPC"]),
  ),
  IpAddressType: Schema.optionalKey(Schema.Literals(["IPV4", "IPV6"])),
  LambdaEventStructureVersion: Schema.optionalKey(
    Schema.Literals(["V1", "V2"]),
  ),
  VpcIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
  HealthCheck: Schema.optionalKey(HealthCheckConfig),
}).annotate({ identifier: "TargetGroupConfig" });

const Target = Schema.Struct({
  Id: Schema.String,
  Port: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(65535),
    ),
  ),
}).annotate({ identifier: "Target" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Config: Schema.optionalKey(TargetGroupConfig),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(128),
      resourcePattern_4,
    ),
  ),
  Type: Schema.Literals(["IP", "LAMBDA", "INSTANCE", "ALB"]),
  Targets: Schema.optionalKey(
    Schema.Array(Target).check(Schema.isMinLength(0), Schema.isMaxLength(100)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(50),
      Schema.isUnique(),
    ),
  ),
});

export type AWSTargetGroupProps = typeof AWSTargetGroupPropsSchema.Type;

export const AWSTargetGroupResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "vpclattice",
    resource: "targetgroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Name"],
        ["Type"],
        ["Config", "Port"],
        ["Config", "IpAddressType"],
        ["Config", "Protocol"],
        ["Config", "ProtocolVersion"],
        ["Config", "VpcIdentifier"],
        ["Config", "LambdaEventStructureVersion"],
      ],
    },
    primaryIdentifier: ["/properties/Arn"],
  },
);

export const AWSTargetGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTargetGroupResourceSchema,
);

export type AWSTargetGroupOutputs = typeof AWSTargetGroupOutputsSchema.Type;

export const AWSTargetGroupOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_5,
    ),
  ),
  CreatedAt: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(20),
      resourcePattern_6,
    ),
  ),
  LastUpdatedAt: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(
    Schema.Literals([
      "CREATE_IN_PROGRESS",
      "ACTIVE",
      "DELETE_IN_PROGRESS",
      "CREATE_FAILED",
      "DELETE_FAILED",
    ]),
  ),
});

export type AWSTargetGroupRequest = typeof AWSTargetGroupRequestSchema.Type;

export const AWSTargetGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSTargetGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTargetGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("vpclattice"),
  resource: Schema.tag("targetgroup"),
});

/**
 * The AWSTargetGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTargetGroupResource<
  Props = AWSTargetGroupProps,
> extends ResourceDeclaration<
  typeof AWSTargetGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSTargetGroupOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSTargetGroupOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSTargetGroupOutputsSchema.fields.Id),
    );
  }
  /**
   * The LastUpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedAt() {
    return this.readOutput(
      "LastUpdatedAt",
      Schema.requiredKey(AWSTargetGroupOutputsSchema.fields.LastUpdatedAt),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSTargetGroupOutputsSchema.fields.Status),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTargetGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSTargetGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTargetGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTargetGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTargetGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTargetGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTargetGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTargetGroupResource(fields);
}

/**
 * The AWSTargetGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTargetGroup = Effect.fn("AWSTargetGroup")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTargetGroupProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTargetGroupPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTargetGroupResourceTypeSchema,
    {
      propsSchema: AWSTargetGroupPropsSchema,
      requestSchema: AWSTargetGroupRequestSchema,
      outputsSchema: AWSTargetGroupOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTargetGroupResource = createAWSTargetGroupDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
