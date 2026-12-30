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
  new globalThis.RegExp(".{3,7}", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[\\s\\S]+", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("d[a-z0-9]+", "u"),
);

const BasicAuthConfig = Schema.Struct({
  EnableBasicAuth: Schema.optionalKey(Schema.Boolean),
  Username: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  Password: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
}).annotate({ identifier: "BasicAuthConfig" });

const EnvironmentVariable = Schema.Struct({
  Name: Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_1),
  Value: Schema.String.check(Schema.isMaxCodePoints(5500), resourcePattern_1),
}).annotate({ identifier: "EnvironmentVariable" });

const AutoBranchCreationConfig = Schema.Struct({
  AutoBranchCreationPatterns: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
    ),
  ),
  BasicAuthConfig: Schema.optionalKey(BasicAuthConfig),
  BuildSpec: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(25000)),
  ),
  EnableAutoBranchCreation: Schema.optionalKey(Schema.Boolean),
  EnableAutoBuild: Schema.optionalKey(Schema.Boolean),
  EnablePerformanceMode: Schema.optionalKey(Schema.Boolean),
  EnablePullRequestPreview: Schema.optionalKey(Schema.Boolean),
  EnvironmentVariables: Schema.optionalKey(Schema.Array(EnvironmentVariable)),
  Framework: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_1),
  ),
  PullRequestEnvironmentName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(20), resourcePattern_1),
  ),
  Stage: Schema.optionalKey(
    Schema.Literals([
      "EXPERIMENTAL",
      "BETA",
      "PULL_REQUEST",
      "PRODUCTION",
      "DEVELOPMENT",
    ]),
  ),
}).annotate({ identifier: "AutoBranchCreationConfig" });

const CacheConfig = Schema.Struct({
  Type: Schema.optionalKey(
    Schema.Literals(["AMPLIFY_MANAGED", "AMPLIFY_MANAGED_NO_COOKIES"]),
  ),
}).annotate({ identifier: "CacheConfig" });

const CustomRule = Schema.Struct({
  Condition: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_1),
  ),
  Status: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(7),
      resourcePattern_2,
    ),
  ),
  Target: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_3,
  ),
  Source: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_3,
  ),
}).annotate({ identifier: "CustomRule" });

const ResourceInputItems = Schema.Array(CustomRule);

const ResourceInputItems_1 = Schema.Array(EnvironmentVariable);

const ResourceInputAlternatives = Schema.Literals([
  "WEB",
  "WEB_DYNAMIC",
  "WEB_COMPUTE",
]);

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_4,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems_2 = Schema.Array(Tag);

const JobConfig = Schema.Struct({
  BuildComputeType: Schema.Literals([
    "STANDARD_8GB",
    "LARGE_16GB",
    "XLARGE_72GB",
  ]),
}).annotate({ identifier: "JobConfig" });

export type AWSAppProps = typeof AWSAppPropsSchema.Type;

export const AWSAppResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "amplify",
  resource: "app",
  operation: "create",
  stateSecretOutputKeys: [],
  stableOutputsOnUpdate: ["AppId", "Arn"],
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSAppPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AccessToken: Schema.optionalKey(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
    ),
    AutoBranchCreationConfig: Schema.optionalKey(AutoBranchCreationConfig),
    BasicAuthConfig: Schema.optionalKey(BasicAuthConfig),
    BuildSpec: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(25000),
        resourcePattern_3,
      ),
    ),
    CacheConfig: Schema.optionalKey(CacheConfig),
    ComputeRoleArn: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(1000), resourcePattern_1),
    ),
    CustomHeaders: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(25000), resourcePattern_1),
    ),
    CustomRules: Schema.optionalKey(ResourceInputItems),
    Description: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(1000), resourcePattern_1),
    ),
    EnableBranchAutoDeletion: Schema.optionalKey(Schema.Boolean),
    EnvironmentVariables: Schema.optionalKey(ResourceInputItems_1),
    IAMServiceRole: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("iam"),
              resource: Schema.Literal("role"),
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
          Schema.isMaxCodePoints(1000),
          resourcePattern_1,
        ),
      ]),
    ),
    Name: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_3,
    ),
    OauthToken: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(1000), resourcePattern_1),
    ),
    Platform: Schema.optionalKey(ResourceInputAlternatives),
    Repository: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
    Tags: Schema.optionalKey(ResourceInputItems_2),
    JobConfig: Schema.optionalKey(JobConfig),
  }),
  AWSAppResourceSchema,
);

export type AWSAppOutputs = typeof AWSAppOutputsSchema.Type;

export const AWSAppOutputsSchema = Schema.Struct({
  AppId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(20),
      resourcePattern_5,
    ),
  ),
  AppName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_3,
    ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1000), resourcePattern_1),
  ),
  DefaultDomain: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1000)),
  ),
});

export type AWSAppRequest = typeof AWSAppRequestSchema.Type;

export const AWSAppRequestSchema = Schema.Struct({
  AccessToken: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  AutoBranchCreationConfig: Schema.optionalKey(AutoBranchCreationConfig),
  BasicAuthConfig: Schema.optionalKey(BasicAuthConfig),
  BuildSpec: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(25000),
      resourcePattern_3,
    ),
  ),
  CacheConfig: Schema.optionalKey(CacheConfig),
  ComputeRoleArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1000), resourcePattern_1),
  ),
  CustomHeaders: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(25000), resourcePattern_1),
  ),
  CustomRules: Schema.optionalKey(ResourceInputItems),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1000), resourcePattern_1),
  ),
  EnableBranchAutoDeletion: Schema.optionalKey(Schema.Boolean),
  EnvironmentVariables: Schema.optionalKey(ResourceInputItems_1),
  IAMServiceRole: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1000),
      resourcePattern_1,
    ),
  ),
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_3,
  ),
  OauthToken: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1000), resourcePattern_1),
  ),
  Platform: Schema.optionalKey(ResourceInputAlternatives),
  Repository: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  Tags: Schema.optionalKey(ResourceInputItems_2),
  JobConfig: Schema.optionalKey(JobConfig),
});

/**
 * The AWSAppResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAppResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("amplify"),
  resource: Schema.tag("app"),
});

/**
 * The AWSAppResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAppResource<Props = AWSAppProps> extends ResourceDeclaration<
  typeof AWSAppResourceTypeSchema.Type,
  Props
> {
  /**
   * The AppId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AppId() {
    return this.readOutput(
      "AppId",
      Schema.requiredKey(AWSAppOutputsSchema.fields.AppId),
    );
  }
  /**
   * The AppName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AppName() {
    return this.readOutput(
      "AppName",
      Schema.requiredKey(AWSAppOutputsSchema.fields.AppName),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSAppOutputsSchema.fields.Arn),
    );
  }
  /**
   * The DefaultDomain getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DefaultDomain() {
    return this.readOutput(
      "DefaultDomain",
      Schema.requiredKey(AWSAppOutputsSchema.fields.DefaultDomain),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAppOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSAppOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAppDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAppDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSAppResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAppResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAppResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAppResource(fields);
}

/**
 * The AWSApp function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApp = Effect.fn("AWSApp")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAppProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAppPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSAppResourceTypeSchema, {
    propsSchema: AWSAppPropsSchema,
    requestSchema: AWSAppRequestSchema,
    outputsSchema: AWSAppOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSAppResource = createAWSAppDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
