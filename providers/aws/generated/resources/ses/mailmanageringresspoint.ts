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
  new globalThis.RegExp("^[\\P{C}\\s]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc):kms:[a-z0-9-]+:\\d{12}:(key|alias)\\/[a-zA-Z0-9/_-]+$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9!@#$%^&*()_+\\-=\\[\\]{}|.,?]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc):secretsmanager:[a-z0-9-]+:\\d{12}:secret:[a-zA-Z0-9/_+=,.@-]+$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^vpce-[a-zA-Z0-9]{17}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9/_\\+=\\.:@\\-]+$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9/_\\+=\\.:@\\-]*$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9_\\-]+$", "u"),
);

const TrustStore = Schema.Struct({
  CAContent: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(500000),
    resourcePattern_1,
  ),
  CrlContent: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(500000),
      resourcePattern_1,
    ),
  ),
  KmsKeyArn: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
}).annotate({ identifier: "TrustStore" });

const TlsAuthConfiguration = Schema.Struct({ TrustStore: TrustStore }).annotate(
  { identifier: "TlsAuthConfiguration" },
);

const IngressPointConfiguration = Schema.Union(
  [
    Schema.Struct({
      SmtpPassword: Schema.String.check(
        Schema.isMinCodePoints(8),
        Schema.isMaxCodePoints(64),
        resourcePattern_3,
      ),
    }).annotate({ title: "SmtpPassword" }),
    Schema.Struct({
      SecretArn: Schema.String.check(resourcePattern_4),
    }).annotate({ title: "SecretArn" }),
    Schema.Struct({ TlsAuthConfiguration: TlsAuthConfiguration }).annotate({
      title: "TlsAuthConfiguration",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "IngressPointConfiguration" });

const IpType = Schema.Literals(["IPV4", "DUAL_STACK"]).annotate({
  identifier: "IpType",
});

const PublicNetworkConfiguration = Schema.Struct({ IpType: IpType }).annotate({
  identifier: "PublicNetworkConfiguration",
});

const PrivateNetworkConfiguration = Schema.Struct({
  VpcEndpointId: Schema.String.check(resourcePattern_5),
}).annotate({ identifier: "PrivateNetworkConfiguration" });

const NetworkConfiguration = Schema.Union(
  [
    Schema.Struct({
      PublicNetworkConfiguration: PublicNetworkConfiguration,
    }).annotate({ title: "PublicNetworkConfiguration" }),
    Schema.Struct({
      PrivateNetworkConfiguration: PrivateNetworkConfiguration,
    }).annotate({ title: "PrivateNetworkConfiguration" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "NetworkConfiguration" });

const IngressPointStatusToUpdate = Schema.Literals([
  "ACTIVE",
  "CLOSED",
]).annotate({ identifier: "IngressPointStatusToUpdate" });

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_6,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_7),
}).annotate({ identifier: "Tag" });

const TlsPolicy = Schema.Literals(["REQUIRED", "OPTIONAL", "FIPS"]).annotate({
  identifier: "TlsPolicy",
});

const IngressPointType = Schema.Literals(["OPEN", "AUTH", "MTLS"]).annotate({
  identifier: "IngressPointType",
});

const ResourceInputProperties = Schema.Struct({
  TrafficPolicyId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
  ),
  IngressPointConfiguration: Schema.optionalKey(IngressPointConfiguration),
  IngressPointName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(63),
      resourcePattern_8,
    ),
  ),
  NetworkConfiguration: Schema.optionalKey(NetworkConfiguration),
  RuleSetId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
  ),
  StatusToUpdate: Schema.optionalKey(IngressPointStatusToUpdate),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
  TlsPolicy: Schema.optionalKey(TlsPolicy),
  Type: IngressPointType,
});

const IngressPointStatus = Schema.Literals([
  "PROVISIONING",
  "DEPROVISIONING",
  "UPDATING",
  "ACTIVE",
  "CLOSED",
  "FAILED",
]).annotate({ identifier: "IngressPointStatus" });

export type AWSMailManagerIngressPointProps =
  typeof AWSMailManagerIngressPointPropsSchema.Type;

export const AWSMailManagerIngressPointResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ses",
    resource: "mailmanageringresspoint",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["NetworkConfiguration"], ["Type"]],
    },
    primaryIdentifier: ["/properties/IngressPointId"],
  });

export const AWSMailManagerIngressPointPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMailManagerIngressPointResourceSchema,
);

export type AWSMailManagerIngressPointOutputs =
  typeof AWSMailManagerIngressPointOutputsSchema.Type;

export const AWSMailManagerIngressPointOutputsSchema = Schema.Struct({
  IngressPointId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  ),
  IngressPointArn: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(IngressPointStatus),
  ARecord: Schema.optionalKey(Schema.String),
});

export type AWSMailManagerIngressPointRequest =
  typeof AWSMailManagerIngressPointRequestSchema.Type;

export const AWSMailManagerIngressPointRequestSchema = ResourceInputProperties;

/**
 * The AWSMailManagerIngressPointResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMailManagerIngressPointResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ses"),
  resource: Schema.tag("mailmanageringresspoint"),
});

/**
 * The AWSMailManagerIngressPointResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMailManagerIngressPointResource<
  Props = AWSMailManagerIngressPointProps,
> extends ResourceDeclaration<
  typeof AWSMailManagerIngressPointResourceTypeSchema.Type,
  Props
> {
  /**
   * The IngressPointId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IngressPointId() {
    return this.readOutput(
      "IngressPointId",
      Schema.requiredKey(
        AWSMailManagerIngressPointOutputsSchema.fields.IngressPointId,
      ),
    );
  }
  /**
   * The IngressPointArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IngressPointArn() {
    return this.readOutput(
      "IngressPointArn",
      Schema.requiredKey(
        AWSMailManagerIngressPointOutputsSchema.fields.IngressPointArn,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSMailManagerIngressPointOutputsSchema.fields.Status),
    );
  }
  /**
   * The ARecord getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ARecord() {
    return this.readOutput(
      "ARecord",
      Schema.requiredKey(
        AWSMailManagerIngressPointOutputsSchema.fields.ARecord,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSMailManagerIngressPointOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSMailManagerIngressPointOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSMailManagerIngressPointDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMailManagerIngressPointDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMailManagerIngressPointResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMailManagerIngressPointResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMailManagerIngressPointResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMailManagerIngressPointResource(fields);
}

/**
 * The AWSMailManagerIngressPoint function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMailManagerIngressPoint = Effect.fn(
  "AWSMailManagerIngressPoint",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSMailManagerIngressPointProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSMailManagerIngressPointPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSMailManagerIngressPointResourceTypeSchema,
    {
      propsSchema: AWSMailManagerIngressPointPropsSchema,
      requestSchema: AWSMailManagerIngressPointRequestSchema,
      outputsSchema: AWSMailManagerIngressPointOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSMailManagerIngressPointResource =
    createAWSMailManagerIngressPointDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
