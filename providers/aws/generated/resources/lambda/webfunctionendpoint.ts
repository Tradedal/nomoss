// Generated from the native AWS SDK schemas. Do not edit.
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
  new globalThis.RegExp("^([a-z]{2,}-){2,}[0-9]$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^([a-z0-9-]+\\.)+[a-z]+$", "u"),
);

const EndpointType = Schema.String.annotate({ identifier: "EndpointType" });

const AuthType = Schema.String.annotate({ identifier: "AuthType" });

const AutoDeploymentMode = Schema.String.annotate({
  identifier: "AutoDeploymentMode",
});

const RevisionWeight = Schema.Struct({
  revisionId: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("lambda"),
          resource: Schema.Literal("webfunctionrevision"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["RevisionId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ]),
  weight: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(100),
  ),
}).annotate({ identifier: "RevisionWeight" });

const ResourceInputItems = Schema.Array(
  Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(50),
    resourcePattern_1,
  ),
).check(Schema.isMinLength(1), Schema.isMaxLength(100), Schema.isUnique());

const ScalingConfig = Schema.Struct({
  maxEnvironments: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(2),
      Schema.isLessThanOrEqualTo(10000),
    ),
  ),
}).annotate({ identifier: "ScalingConfig" });

const ThrottleConfig = Schema.Struct({
  rateLimit: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(0)),
  ),
}).annotate({ identifier: "ThrottleConfig" });

const EndpointState = Schema.String.annotate({ identifier: "EndpointState" });

const EndpointUpdateStatus = Schema.String.annotate({
  identifier: "EndpointUpdateStatus",
});

const RevisionWeight_1 = Schema.Struct({
  revisionId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  weight: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(100),
  ),
}).annotate({ identifier: "RevisionWeight_1" });

const RegionalEndpoint = Schema.Struct({
  domainName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4),
      Schema.isMaxCodePoints(256),
      resourcePattern_2,
    ),
  ),
  authType: AuthType,
  revisionWeights: Schema.Array(RevisionWeight_1).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(2),
    Schema.isUnique(),
  ),
  scalingConfig: Schema.optionalKey(ScalingConfig),
  throttleConfig: Schema.optionalKey(ThrottleConfig),
  state: EndpointState,
  stateReason: Schema.String,
  updateStatus: Schema.optionalKey(EndpointUpdateStatus),
  updateStatusReason: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "RegionalEndpoint" });

const RegionalEndpoints = Schema.Record(Schema.String, RegionalEndpoint).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(50),
      resourcePattern_1,
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "RegionalEndpoints",
  }),
);

export type AWSWebFunctionEndpointProps =
  typeof AWSWebFunctionEndpointPropsSchema.Type;

export const AWSWebFunctionEndpointResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "lambda",
    resource: "webfunctionendpoint",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["FunctionName"],
        ["EndpointName"],
        ["EndpointType"],
        ["Regions"],
      ],
    },
    stableOutputsOnUpdate: ["FunctionArn", "EndpointArn", "DomainName"],
    primaryIdentifier: ["/properties/EndpointArn"],
  });

export const AWSWebFunctionEndpointPropsSchema = annotateResourceSchema(
  Schema.Struct({
    FunctionName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("webfunction"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["FunctionArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    ]),
    EndpointName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
    ),
    Description: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(256)),
    ),
    EndpointType: EndpointType,
    AuthType: AuthType,
    AutoDeploymentMode: Schema.optionalKey(AutoDeploymentMode),
    RevisionWeights: Schema.optionalKey(
      Schema.Array(RevisionWeight).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(2),
        Schema.isUnique(),
      ),
    ),
    Regions: Schema.optionalKey(ResourceInputItems),
    ScalingConfig: Schema.optionalKey(ScalingConfig),
    ThrottleConfig: Schema.optionalKey(ThrottleConfig),
  }),
  AWSWebFunctionEndpointResourceSchema,
);

export type AWSWebFunctionEndpointOutputs =
  typeof AWSWebFunctionEndpointOutputsSchema.Type;

export const AWSWebFunctionEndpointOutputsSchema = Schema.Struct({
  FunctionArn: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  EndpointArn: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  DomainName: Schema.String.check(
    Schema.isMinCodePoints(4),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
  State: EndpointState,
  StateReason: Schema.String,
  UpdateStatus: Schema.optionalKey(EndpointUpdateStatus),
  UpdateStatusReason: Schema.optionalKey(Schema.String),
  RegionalEndpoints: RegionalEndpoints,
  CreatedAt: Schema.String.annotate({ format: "date-time" }),
  UpdatedAt: Schema.String.annotate({ format: "date-time" }),
});

export type AWSWebFunctionEndpointRequest =
  typeof AWSWebFunctionEndpointRequestSchema.Type;

export const AWSWebFunctionEndpointRequestSchema = Schema.Struct({
  FunctionName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  EndpointName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
  EndpointType: EndpointType,
  AuthType: AuthType,
  AutoDeploymentMode: Schema.optionalKey(AutoDeploymentMode),
  RevisionWeights: Schema.optionalKey(
    Schema.Array(RevisionWeight_1).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(2),
      Schema.isUnique(),
    ),
  ),
  Regions: Schema.optionalKey(ResourceInputItems),
  ScalingConfig: Schema.optionalKey(ScalingConfig),
  ThrottleConfig: Schema.optionalKey(ThrottleConfig),
});

/**
 * The AWSWebFunctionEndpointResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWebFunctionEndpointResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lambda"),
  resource: Schema.tag("webfunctionendpoint"),
});

/**
 * The AWSWebFunctionEndpointResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWebFunctionEndpointResource<
  Props = AWSWebFunctionEndpointProps,
> extends ResourceDeclaration<
  typeof AWSWebFunctionEndpointResourceTypeSchema.Type,
  Props
> {
  /**
   * The FunctionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FunctionArn() {
    return this.readOutput(
      "FunctionArn",
      AWSWebFunctionEndpointOutputsSchema.fields.FunctionArn,
    );
  }
  /**
   * The EndpointArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EndpointArn() {
    return this.readOutput(
      "EndpointArn",
      AWSWebFunctionEndpointOutputsSchema.fields.EndpointArn,
    );
  }
  /**
   * The DomainName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainName() {
    return this.readOutput(
      "DomainName",
      AWSWebFunctionEndpointOutputsSchema.fields.DomainName,
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      AWSWebFunctionEndpointOutputsSchema.fields.State,
    );
  }
  /**
   * The StateReason getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StateReason() {
    return this.readOutput(
      "StateReason",
      AWSWebFunctionEndpointOutputsSchema.fields.StateReason,
    );
  }
  /**
   * The UpdateStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdateStatus() {
    return this.readOutput(
      "UpdateStatus",
      Schema.requiredKey(
        AWSWebFunctionEndpointOutputsSchema.fields.UpdateStatus,
      ),
    );
  }
  /**
   * The UpdateStatusReason getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdateStatusReason() {
    return this.readOutput(
      "UpdateStatusReason",
      Schema.requiredKey(
        AWSWebFunctionEndpointOutputsSchema.fields.UpdateStatusReason,
      ),
    );
  }
  /**
   * The RegionalEndpoints getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RegionalEndpoints() {
    return this.readOutput(
      "RegionalEndpoints",
      AWSWebFunctionEndpointOutputsSchema.fields.RegionalEndpoints,
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      AWSWebFunctionEndpointOutputsSchema.fields.CreatedAt,
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      AWSWebFunctionEndpointOutputsSchema.fields.UpdatedAt,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWebFunctionEndpointOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSWebFunctionEndpointOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSWebFunctionEndpointDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWebFunctionEndpointDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWebFunctionEndpointResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWebFunctionEndpointResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWebFunctionEndpointResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWebFunctionEndpointResource(fields);
}

/**
 * The AWSWebFunctionEndpoint function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWebFunctionEndpoint = Effect.fn("AWSWebFunctionEndpoint")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSWebFunctionEndpointProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSWebFunctionEndpointPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSWebFunctionEndpointResourceTypeSchema,
      {
        propsSchema: AWSWebFunctionEndpointPropsSchema,
        requestSchema: AWSWebFunctionEndpointRequestSchema,
        outputsSchema: AWSWebFunctionEndpointOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSWebFunctionEndpointResource =
      createAWSWebFunctionEndpointDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
