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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[-a-zA-Z0-9_]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:).+", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^env-([0-9A-Za-z]{10}$)", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^(?!app-)[a-zA-Z0-9]+[a-zA-Z0-9-_ ]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^vpc-[-a-f0-9]{8}([-a-f0-9]{9})?$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^app-([0-9A-Za-z]{10}$)", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*)?:refactor-spaces:[a-zA-Z0-9\\-]+:\\w{12}:[a-zA-Z_0-9+=,.@\\-_/]+$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9]{10}$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*)?:elasticloadbalancing:[a-zA-Z0-9\\\\-]+:\\\\w{12}:[a-zA-Z_0-9+=,.@\\\\-_\\/]+$",
    "u",
  ),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?!internal-)[a-zA-Z0-9]+[a-zA-Z0-9-_ ]+.*[^-]$",
    "u",
  ),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp(
    "^http:\\/\\/[-a-zA-Z0-9+\\x38@#/%?=~_|!:,.;]*[-a-zA-Z0-9+\\x38@#/%=~_|]$",
    "u",
  ),
);

const ApiGatewayEndpointType = Schema.Literals([
  "REGIONAL",
  "PRIVATE",
]).annotate({ identifier: "ApiGatewayEndpointType" });

const ApiGatewayProxyInput = Schema.Struct({
  StageName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
  ),
  EndpointType: Schema.optionalKey(ApiGatewayEndpointType),
}).annotate({ identifier: "ApiGatewayProxyInput" });

const ProxyType = Schema.Literal("API_GATEWAY").annotate({
  identifier: "ProxyType",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "A string used to identify this tag",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Value: Schema.String.annotate({
    description: "A string containing the value for the tag",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A label for tagging Environment resource",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag).annotate({
  description:
    "Metadata that you can assign to help organize the frameworks that you create. Each tag is a key-value pair.",
});

export type AWSApplicationProps = typeof AWSApplicationPropsSchema.Type;

export const AWSApplicationResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "refactorspaces",
    resource: "application",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ApiGatewayProxy"],
        ["EnvironmentIdentifier"],
        ["Name"],
        ["ProxyType"],
        ["VpcId"],
      ],
    },
    primaryIdentifier: [
      "/properties/EnvironmentIdentifier",
      "/properties/ApplicationIdentifier",
    ],
  },
);

export const AWSApplicationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ApiGatewayProxy: Schema.optionalKey(ApiGatewayProxyInput),
    EnvironmentIdentifier: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("refactorspaces"),
            resource: Schema.Literal("environment"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["EnvironmentIdentifier"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.check(
        Schema.isMinCodePoints(14),
        Schema.isMaxCodePoints(14),
        resourcePattern_3,
      ),
    ]),
    Name: Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(63),
      resourcePattern_4,
    ),
    ProxyType: ProxyType,
    VpcId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("vpc"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["VpcId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.check(
        Schema.isMinCodePoints(12),
        Schema.isMaxCodePoints(21),
        resourcePattern_5,
      ),
    ]),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSApplicationResourceSchema,
);

export type AWSApplicationOutputs = typeof AWSApplicationOutputsSchema.Type;

export const AWSApplicationOutputsSchema = Schema.Struct({
  ApplicationIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(14),
      Schema.isMaxCodePoints(14),
      resourcePattern_6,
    ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_7,
    ),
  ),
  ApiGatewayId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10),
      Schema.isMaxCodePoints(10),
      resourcePattern_8,
    ),
  ),
  VpcLinkId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10),
      Schema.isMaxCodePoints(10),
      resourcePattern_8,
    ),
  ),
  NlbArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_9,
    ),
  ),
  NlbName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(32),
      resourcePattern_10,
    ),
  ),
  ProxyUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_11,
    ),
  ),
  StageName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
  ),
  EnvironmentIdentifier: Schema.String.check(
    Schema.isMinCodePoints(14),
    Schema.isMaxCodePoints(14),
    resourcePattern_3,
  ),
});

export type AWSApplicationRequest = typeof AWSApplicationRequestSchema.Type;

export const AWSApplicationRequestSchema = Schema.Struct({
  ApiGatewayProxy: Schema.optionalKey(ApiGatewayProxyInput),
  EnvironmentIdentifier: Schema.String.check(
    Schema.isMinCodePoints(14),
    Schema.isMaxCodePoints(14),
    resourcePattern_3,
  ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(63),
    resourcePattern_4,
  ),
  ProxyType: ProxyType,
  VpcId: Schema.String.check(
    Schema.isMinCodePoints(12),
    Schema.isMaxCodePoints(21),
    resourcePattern_5,
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSApplicationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApplicationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("refactorspaces"),
  resource: Schema.tag("application"),
});

/**
 * The AWSApplicationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApplicationResource<
  Props = AWSApplicationProps,
> extends ResourceDeclaration<
  typeof AWSApplicationResourceTypeSchema.Type,
  Props
> {
  /**
   * The ApplicationIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationIdentifier() {
    return this.readOutput(
      "ApplicationIdentifier",
      Schema.requiredKey(
        AWSApplicationOutputsSchema.fields.ApplicationIdentifier,
      ),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ApiGatewayId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApiGatewayId() {
    return this.readOutput(
      "ApiGatewayId",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.ApiGatewayId),
    );
  }
  /**
   * The VpcLinkId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpcLinkId() {
    return this.readOutput(
      "VpcLinkId",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.VpcLinkId),
    );
  }
  /**
   * The NlbArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NlbArn() {
    return this.readOutput(
      "NlbArn",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.NlbArn),
    );
  }
  /**
   * The NlbName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NlbName() {
    return this.readOutput(
      "NlbName",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.NlbName),
    );
  }
  /**
   * The ProxyUrl getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProxyUrl() {
    return this.readOutput(
      "ProxyUrl",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.ProxyUrl),
    );
  }
  /**
   * The StageName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StageName() {
    return this.readOutput(
      "StageName",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.StageName),
    );
  }
  /**
   * The EnvironmentIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EnvironmentIdentifier() {
    return this.readOutput(
      "EnvironmentIdentifier",
      AWSApplicationOutputsSchema.fields.EnvironmentIdentifier,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSApplicationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSApplicationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSApplicationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApplicationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSApplicationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApplicationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApplicationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApplicationResource(fields);
}

/**
 * The AWSApplication function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApplication = Effect.fn("AWSApplication")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSApplicationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSApplicationPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSApplicationResourceTypeSchema,
    {
      propsSchema: AWSApplicationPropsSchema,
      requestSchema: AWSApplicationRequestSchema,
      outputsSchema: AWSApplicationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSApplicationResource = createAWSApplicationDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
