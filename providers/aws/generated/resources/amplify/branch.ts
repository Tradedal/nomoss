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
  new globalThis.RegExp("[\\s\\S]*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("d[a-z0-9]+", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("[\\s\\S]+", "u"),
);

const BasicAuthConfig = Schema.Struct({
  EnableBasicAuth: Schema.optionalKey(Schema.Boolean),
  Username: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
  ),
  Password: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
  ),
}).annotate({ identifier: "BasicAuthConfig" });

const Backend = Schema.Struct({
  StackArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
    ),
  ),
}).annotate({ identifier: "Backend" });

const EnvironmentVariable = Schema.Struct({
  Name: Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_1),
  Value: Schema.String.check(Schema.isMaxCodePoints(5500), resourcePattern_1),
}).annotate({ identifier: "EnvironmentVariable" });

const ResourceInputItems = Schema.Array(EnvironmentVariable);

const ResourceInputAlternatives = Schema.Literals([
  "EXPERIMENTAL",
  "BETA",
  "PULL_REQUEST",
  "PRODUCTION",
  "DEVELOPMENT",
]);

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_3),
}).annotate({ identifier: "Tag" });

const ResourceInputItems_1 = Schema.Array(Tag);

export type AWSBranchProps = typeof AWSBranchPropsSchema.Type;

export const AWSBranchResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "amplify",
  resource: "branch",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["AppId"], ["BranchName"]],
  },
  stableOutputsOnUpdate: ["AppId", "BranchName", "Arn"],
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSBranchPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AppId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("amplify"),
            resource: Schema.Literal("app"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["AppId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(20),
        resourcePattern_4,
      ),
    ]),
    BasicAuthConfig: Schema.optionalKey(BasicAuthConfig),
    Backend: Schema.optionalKey(Backend),
    BranchName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_5,
    ),
    BuildSpec: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(25000),
        resourcePattern_5,
      ),
    ),
    ComputeRoleArn: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(1000), resourcePattern_1),
    ),
    Description: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(1000), resourcePattern_1),
    ),
    EnableAutoBuild: Schema.optionalKey(Schema.Boolean),
    EnablePerformanceMode: Schema.optionalKey(Schema.Boolean),
    EnablePullRequestPreview: Schema.optionalKey(Schema.Boolean),
    EnableSkewProtection: Schema.optionalKey(Schema.Boolean),
    EnvironmentVariables: Schema.optionalKey(ResourceInputItems),
    Framework: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_1),
    ),
    PullRequestEnvironmentName: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(20), resourcePattern_1),
    ),
    Stage: Schema.optionalKey(ResourceInputAlternatives),
    Tags: Schema.optionalKey(ResourceInputItems_1),
  }),
  AWSBranchResourceSchema,
);

export type AWSBranchOutputs = typeof AWSBranchOutputsSchema.Type;

export const AWSBranchOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1000), resourcePattern_1),
  ),
  AppId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(20),
    resourcePattern_4,
  ),
  BranchName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_5,
  ),
});

export type AWSBranchRequest = typeof AWSBranchRequestSchema.Type;

export const AWSBranchRequestSchema = Schema.Struct({
  AppId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(20),
    resourcePattern_4,
  ),
  BasicAuthConfig: Schema.optionalKey(BasicAuthConfig),
  Backend: Schema.optionalKey(Backend),
  BranchName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_5,
  ),
  BuildSpec: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(25000),
      resourcePattern_5,
    ),
  ),
  ComputeRoleArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1000), resourcePattern_1),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1000), resourcePattern_1),
  ),
  EnableAutoBuild: Schema.optionalKey(Schema.Boolean),
  EnablePerformanceMode: Schema.optionalKey(Schema.Boolean),
  EnablePullRequestPreview: Schema.optionalKey(Schema.Boolean),
  EnableSkewProtection: Schema.optionalKey(Schema.Boolean),
  EnvironmentVariables: Schema.optionalKey(ResourceInputItems),
  Framework: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_1),
  ),
  PullRequestEnvironmentName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(20), resourcePattern_1),
  ),
  Stage: Schema.optionalKey(ResourceInputAlternatives),
  Tags: Schema.optionalKey(ResourceInputItems_1),
});

/**
 * The AWSBranchResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSBranchResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("amplify"),
  resource: Schema.tag("branch"),
});

/**
 * The AWSBranchResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSBranchResource<
  Props = AWSBranchProps,
> extends ResourceDeclaration<typeof AWSBranchResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSBranchOutputsSchema.fields.Arn),
    );
  }
  /**
   * The AppId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AppId() {
    return this.readOutput("AppId", AWSBranchOutputsSchema.fields.AppId);
  }
  /**
   * The BranchName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BranchName() {
    return this.readOutput(
      "BranchName",
      AWSBranchOutputsSchema.fields.BranchName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSBranchOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSBranchOutputsSchema.fields, name);
  }
}

/**
 * The createAWSBranchDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSBranchDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSBranchResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBranchResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSBranchResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSBranchResource(fields);
}

/**
 * The AWSBranch function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSBranch = Effect.fn("AWSBranch")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSBranchProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSBranchPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSBranchResourceTypeSchema,
    {
      propsSchema: AWSBranchPropsSchema,
      requestSchema: AWSBranchRequestSchema,
      outputsSchema: AWSBranchOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSBranchResource = createAWSBranchDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
