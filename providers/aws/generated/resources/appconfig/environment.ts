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
  new globalThis.RegExp("[a-z0-9]{4,7}", "u"),
);

const Monitor = Schema.Struct({
  AlarmArn: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("cloudwatch"),
          resource: Schema.Literal("alarm"),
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
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("cloudwatch"),
          resource: Schema.Literal("compositealarm"),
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
    Schema.String.annotate({
      description: "Amazon Resource Name (ARN) of the Amazon CloudWatch alarm.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ]),
  AlarmRoleArn: Schema.optionalKey(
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
      Schema.String.annotate({
        description:
          "ARN of an AWS Identity and Access Management (IAM) role for AWS AppConfig to monitor AlarmArn.",
      }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
    ]),
  ),
}).annotate({
  description:
    "Amazon CloudWatch alarm to monitor during the deployment process.",
  identifier: "Monitor",
});

const ResourceInputAlternatives = Schema.Literals([
  "ACCOUNT_DEFAULT",
  "APPLY",
  "BYPASS",
]).annotate({
  description:
    "On resource deletion this controls whether the Deletion Protection check should be applied, bypassed, or (the default) whether the behavior should be controlled by the account-level Deletion Protection setting. See https://docs.aws.amazon.com/appconfig/latest/userguide/deletion-protection.html",
});

const Tag = Schema.Struct({
  Value: Schema.String.annotate({
    description: "The tag value can be up to 256 characters.",
  }).check(Schema.isMaxCodePoints(256)),
  Key: Schema.String.annotate({
    description:
      "The key-value string map. The valid character set is [a-zA-Z1-9+-=._:/]. The tag key can be up to 128 characters and must not start with aws:.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({
  description:
    "Metadata to assign to the environment. Tags help organize and categorize your AWS AppConfig resources. Each tag consists of a key and an optional value, both of which you define.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description:
      "Metadata to assign to the environment. Tags help organize and categorize your AWS AppConfig resources. Each tag consists of a key and an optional value, both of which you define.",
  })
  .check(Schema.isUnique());

const Monitor_1 = Schema.Struct({
  AlarmArn: Schema.String.annotate({
    description: "Amazon Resource Name (ARN) of the Amazon CloudWatch alarm.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  AlarmRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "ARN of an AWS Identity and Access Management (IAM) role for AWS AppConfig to monitor AlarmArn.",
    }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
  ),
}).annotate({
  description:
    "Amazon CloudWatch alarm to monitor during the deployment process.",
  identifier: "Monitor_1",
});

export type AWSEnvironmentProps = typeof AWSEnvironmentPropsSchema.Type;

export const AWSEnvironmentResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "appconfig",
    resource: "environment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ApplicationId"]],
    },
    primaryIdentifier: [
      "/properties/ApplicationId",
      "/properties/EnvironmentId",
    ],
  },
);

export const AWSEnvironmentPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "A description of the environment.",
      }).check(Schema.isMaxCodePoints(1024)),
    ),
    Monitors: Schema.optionalKey(
      Schema.Array(Monitor)
        .annotate({
          description:
            "Amazon CloudWatch alarms to monitor during the deployment process.",
        })
        .check(Schema.isMinLength(0), Schema.isMaxLength(5)),
    ),
    DeletionProtectionCheck: Schema.optionalKey(ResourceInputAlternatives),
    ApplicationId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("appconfig"),
            resource: Schema.Literal("application"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["ApplicationId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "The application ID." }).check(
        resourcePattern_1,
      ),
    ]),
    Tags: Schema.optionalKey(ResourceInputItems),
    Name: Schema.String.annotate({
      description: "A name for the environment.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  }),
  AWSEnvironmentResourceSchema,
);

export type AWSEnvironmentOutputs = typeof AWSEnvironmentOutputsSchema.Type;

export const AWSEnvironmentOutputsSchema = Schema.Struct({
  EnvironmentId: Schema.optionalKey(
    Schema.String.annotate({ description: "The environment ID." }).check(
      resourcePattern_1,
    ),
  ),
  ApplicationId: Schema.String.annotate({
    description: "The application ID.",
  }).check(resourcePattern_1),
});

export type AWSEnvironmentRequest = typeof AWSEnvironmentRequestSchema.Type;

export const AWSEnvironmentRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description of the environment.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  Monitors: Schema.optionalKey(
    Schema.Array(Monitor_1)
      .annotate({
        description:
          "Amazon CloudWatch alarms to monitor during the deployment process.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(5)),
  ),
  DeletionProtectionCheck: Schema.optionalKey(ResourceInputAlternatives),
  ApplicationId: Schema.String.annotate({
    description: "The application ID.",
  }).check(resourcePattern_1),
  Tags: Schema.optionalKey(ResourceInputItems),
  Name: Schema.String.annotate({
    description: "A name for the environment.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
});

/**
 * The AWSEnvironmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEnvironmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appconfig"),
  resource: Schema.tag("environment"),
});

/**
 * The AWSEnvironmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEnvironmentResource<
  Props = AWSEnvironmentProps,
> extends ResourceDeclaration<
  typeof AWSEnvironmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The EnvironmentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EnvironmentId() {
    return this.readOutput(
      "EnvironmentId",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.EnvironmentId),
    );
  }
  /**
   * The ApplicationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationId() {
    return this.readOutput(
      "ApplicationId",
      AWSEnvironmentOutputsSchema.fields.ApplicationId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEnvironmentOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEnvironmentOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEnvironmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEnvironmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEnvironmentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEnvironmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEnvironmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEnvironmentResource(fields);
}

/**
 * The AWSEnvironment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEnvironment = Effect.fn("AWSEnvironment")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEnvironmentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSEnvironmentPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEnvironmentResourceTypeSchema,
    {
      propsSchema: AWSEnvironmentPropsSchema,
      requestSchema: AWSEnvironmentRequestSchema,
      outputsSchema: AWSEnvironmentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEnvironmentResource = createAWSEnvironmentDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
