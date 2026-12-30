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
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^https?:\\/\\/[-a-zA-Z0-9+\\x38@#/%?=~_|!:,.;]*[-a-zA-Z0-9+\\x38@#/%=~_|]$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:).+", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^app-([0-9A-Za-z]{10}$)", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-_\\s\\.!\\*#@']+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^env-([0-9A-Za-z]{10}$)", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^(?!svc-)[a-zA-Z0-9]+[a-zA-Z0-9-_ ]+$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^vpc-[-a-f0-9]{8}([-a-f0-9]{9})?$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^svc-([0-9A-Za-z]{10}$)", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*)?:refactor-spaces:[a-zA-Z0-9\\-]+:\\w{12}:[a-zA-Z_0-9+=,.@\\-_/]+$",
    "u",
  ),
);

const ServiceEndpointType = Schema.Literals(["LAMBDA", "URL"]).annotate({
  identifier: "ServiceEndpointType",
});

const LambdaEndpointInput = Schema.Struct({
  Arn: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("lambda"),
          resource: Schema.Literal("function"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Arn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ]),
}).annotate({ identifier: "LambdaEndpointInput" });

const UrlEndpointInput = Schema.Struct({
  HealthUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
  Url: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_2,
  ),
}).annotate({ identifier: "UrlEndpointInput" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "A string used to identify this tag",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_3,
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

const LambdaEndpointInput_1 = Schema.Struct({
  Arn: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
}).annotate({ identifier: "LambdaEndpointInput_1" });

export type AWSServiceProps = typeof AWSServicePropsSchema.Type;

export const AWSServiceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "refactorspaces",
  resource: "service",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["Description"],
      ["EndpointType"],
      ["EnvironmentIdentifier"],
      ["ApplicationIdentifier"],
      ["LambdaEndpoint"],
      ["Name"],
      ["UrlEndpoint"],
      ["VpcId"],
    ],
  },
  primaryIdentifier: [
    "/properties/EnvironmentIdentifier",
    "/properties/ApplicationIdentifier",
    "/properties/ServiceIdentifier",
  ],
});

export const AWSServicePropsSchema = annotateResourceSchema(
  Schema.Struct({
    ApplicationIdentifier: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("refactorspaces"),
            resource: Schema.Literal("application"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["ApplicationIdentifier"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.check(
        Schema.isMinCodePoints(14),
        Schema.isMaxCodePoints(14),
        resourcePattern_4,
      ),
    ]),
    Description: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        resourcePattern_5,
      ),
    ),
    EndpointType: ServiceEndpointType,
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
        resourcePattern_6,
      ),
    ]),
    LambdaEndpoint: Schema.optionalKey(LambdaEndpointInput),
    Name: Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(63),
      resourcePattern_7,
    ),
    UrlEndpoint: Schema.optionalKey(UrlEndpointInput),
    VpcId: Schema.optionalKey(
      Schema.Union([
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
          resourcePattern_8,
        ),
      ]),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSServiceResourceSchema,
);

export type AWSServiceOutputs = typeof AWSServiceOutputsSchema.Type;

export const AWSServiceOutputsSchema = Schema.Struct({
  ServiceIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(14),
      Schema.isMaxCodePoints(14),
      resourcePattern_9,
    ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_10,
    ),
  ),
  EnvironmentIdentifier: Schema.String.check(
    Schema.isMinCodePoints(14),
    Schema.isMaxCodePoints(14),
    resourcePattern_6,
  ),
  ApplicationIdentifier: Schema.String.check(
    Schema.isMinCodePoints(14),
    Schema.isMaxCodePoints(14),
    resourcePattern_4,
  ),
});

export type AWSServiceRequest = typeof AWSServiceRequestSchema.Type;

export const AWSServiceRequestSchema = Schema.Struct({
  ApplicationIdentifier: Schema.String.check(
    Schema.isMinCodePoints(14),
    Schema.isMaxCodePoints(14),
    resourcePattern_4,
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_5,
    ),
  ),
  EndpointType: ServiceEndpointType,
  EnvironmentIdentifier: Schema.String.check(
    Schema.isMinCodePoints(14),
    Schema.isMaxCodePoints(14),
    resourcePattern_6,
  ),
  LambdaEndpoint: Schema.optionalKey(LambdaEndpointInput_1),
  Name: Schema.String.check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(63),
    resourcePattern_7,
  ),
  UrlEndpoint: Schema.optionalKey(UrlEndpointInput),
  VpcId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(21),
      resourcePattern_8,
    ),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSServiceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSServiceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("refactorspaces"),
  resource: Schema.tag("service"),
});

/**
 * The AWSServiceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSServiceResource<
  Props = AWSServiceProps,
> extends ResourceDeclaration<typeof AWSServiceResourceTypeSchema.Type, Props> {
  /**
   * The ServiceIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServiceIdentifier() {
    return this.readOutput(
      "ServiceIdentifier",
      Schema.requiredKey(AWSServiceOutputsSchema.fields.ServiceIdentifier),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSServiceOutputsSchema.fields.Arn),
    );
  }
  /**
   * The EnvironmentIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EnvironmentIdentifier() {
    return this.readOutput(
      "EnvironmentIdentifier",
      AWSServiceOutputsSchema.fields.EnvironmentIdentifier,
    );
  }
  /**
   * The ApplicationIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationIdentifier() {
    return this.readOutput(
      "ApplicationIdentifier",
      AWSServiceOutputsSchema.fields.ApplicationIdentifier,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSServiceOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSServiceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSServiceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSServiceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSServiceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSServiceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSServiceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSServiceResource(fields);
}

/**
 * The AWSService function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSService = Effect.fn("AWSService")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSServiceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSServicePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSServiceResourceTypeSchema,
    {
      propsSchema: AWSServicePropsSchema,
      requestSchema: AWSServiceRequestSchema,
      outputsSchema: AWSServiceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSServiceResource = createAWSServiceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
