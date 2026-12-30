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
    "^(\\/([a-zA-Z0-9._:-]+|\\{[a-zA-Z0-9._:-]+\\}))+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:).+", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^app-([0-9A-Za-z]{10}$)", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^env-([0-9A-Za-z]{10}$)", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^svc-([0-9A-Za-z]{10}$)", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^rte-([0-9A-Za-z]{10}$)", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*)?:refactor-spaces:[a-zA-Z0-9\\-]+:\\w{12}:[a-zA-Z_0-9+=,.@\\-_/]+$",
    "u",
  ),
);

const RouteType = Schema.Literals(["DEFAULT", "URI_PATH"]).annotate({
  identifier: "RouteType",
});

const RouteActivationState = Schema.Literals(["INACTIVE", "ACTIVE"]).annotate({
  identifier: "RouteActivationState",
});

const DefaultRouteInput = Schema.Struct({
  ActivationState: RouteActivationState,
}).annotate({ identifier: "DefaultRouteInput" });

const Method = Schema.Literals([
  "DELETE",
  "GET",
  "HEAD",
  "OPTIONS",
  "PATCH",
  "POST",
  "PUT",
]).annotate({ identifier: "Method" });

const UriPathRouteInput = Schema.Struct({
  SourcePath: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ),
  ActivationState: RouteActivationState,
  Methods: Schema.optionalKey(Schema.Array(Method)),
  IncludeChildPaths: Schema.optionalKey(Schema.Boolean),
  AppendSourcePath: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "UriPathRouteInput" });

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

export type AWSRouteProps = typeof AWSRoutePropsSchema.Type;

export const AWSRouteResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "refactorspaces",
  resource: "route",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["ApplicationIdentifier"],
      ["EnvironmentIdentifier"],
      ["RouteType"],
      ["ServiceIdentifier"],
      ["UriPathRoute", "SourcePath"],
      ["UriPathRoute", "Methods"],
      ["UriPathRoute", "IncludeChildPaths"],
      ["UriPathRoute", "AppendSourcePath"],
    ],
  },
  primaryIdentifier: [
    "/properties/EnvironmentIdentifier",
    "/properties/ApplicationIdentifier",
    "/properties/RouteIdentifier",
  ],
});

export const AWSRoutePropsSchema = annotateResourceSchema(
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
        resourcePattern_3,
      ),
    ]),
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
        resourcePattern_4,
      ),
    ]),
    RouteType: RouteType,
    ServiceIdentifier: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("refactorspaces"),
            resource: Schema.Literal("service"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["ServiceIdentifier"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.check(
        Schema.isMinCodePoints(14),
        Schema.isMaxCodePoints(14),
        resourcePattern_5,
      ),
    ]),
    DefaultRoute: Schema.optionalKey(DefaultRouteInput),
    UriPathRoute: Schema.optionalKey(UriPathRouteInput),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSRouteResourceSchema,
);

export type AWSRouteOutputs = typeof AWSRouteOutputsSchema.Type;

export const AWSRouteOutputsSchema = Schema.Struct({
  RouteIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(14),
      Schema.isMaxCodePoints(14),
      resourcePattern_6,
    ),
  ),
  PathResourceToId: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_7,
    ),
  ),
  EnvironmentIdentifier: Schema.String.check(
    Schema.isMinCodePoints(14),
    Schema.isMaxCodePoints(14),
    resourcePattern_4,
  ),
  ApplicationIdentifier: Schema.String.check(
    Schema.isMinCodePoints(14),
    Schema.isMaxCodePoints(14),
    resourcePattern_3,
  ),
});

export type AWSRouteRequest = typeof AWSRouteRequestSchema.Type;

export const AWSRouteRequestSchema = Schema.Struct({
  ApplicationIdentifier: Schema.String.check(
    Schema.isMinCodePoints(14),
    Schema.isMaxCodePoints(14),
    resourcePattern_3,
  ),
  EnvironmentIdentifier: Schema.String.check(
    Schema.isMinCodePoints(14),
    Schema.isMaxCodePoints(14),
    resourcePattern_4,
  ),
  RouteType: RouteType,
  ServiceIdentifier: Schema.String.check(
    Schema.isMinCodePoints(14),
    Schema.isMaxCodePoints(14),
    resourcePattern_5,
  ),
  DefaultRoute: Schema.optionalKey(DefaultRouteInput),
  UriPathRoute: Schema.optionalKey(UriPathRouteInput),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSRouteResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRouteResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("refactorspaces"),
  resource: Schema.tag("route"),
});

/**
 * The AWSRouteResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRouteResource<
  Props = AWSRouteProps,
> extends ResourceDeclaration<typeof AWSRouteResourceTypeSchema.Type, Props> {
  /**
   * The RouteIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RouteIdentifier() {
    return this.readOutput(
      "RouteIdentifier",
      Schema.requiredKey(AWSRouteOutputsSchema.fields.RouteIdentifier),
    );
  }
  /**
   * The PathResourceToId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PathResourceToId() {
    return this.readOutput(
      "PathResourceToId",
      Schema.requiredKey(AWSRouteOutputsSchema.fields.PathResourceToId),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSRouteOutputsSchema.fields.Arn),
    );
  }
  /**
   * The EnvironmentIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EnvironmentIdentifier() {
    return this.readOutput(
      "EnvironmentIdentifier",
      AWSRouteOutputsSchema.fields.EnvironmentIdentifier,
    );
  }
  /**
   * The ApplicationIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationIdentifier() {
    return this.readOutput(
      "ApplicationIdentifier",
      AWSRouteOutputsSchema.fields.ApplicationIdentifier,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRouteOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSRouteOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRouteDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRouteDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSRouteResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRouteResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRouteResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRouteResource(fields);
}

/**
 * The AWSRoute function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRoute = Effect.fn("AWSRoute")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRouteProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSRoutePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSRouteResourceTypeSchema, {
    propsSchema: AWSRoutePropsSchema,
    requestSchema: AWSRouteRequestSchema,
    outputsSchema: AWSRouteOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSRouteResource = createAWSRouteDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
