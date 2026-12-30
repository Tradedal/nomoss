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
  new globalThis.RegExp(
    "([a-zA-Z0-9_\\\\.-]{1,150}\\/[a-z0-9]{26})|(arn:aws(-[a-z]+)*:resource-groups(-(test|beta|gamma))?:[a-z]{2}(-[a-z]+)+-\\d{1}:[0-9]{12}:group\\/[a-zA-Z0-9_\\\\.-]{1,150}\\/[a-z0-9]{26})",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws(-[a-z]+)*:resource-groups(-(test|beta|gamma))?:[a-z]{2}(-[a-z]+)+-\\d{1}:[0-9]{12}:group\\/[a-zA-Z0-9_\\.-]{1,150}\\/[a-z0-9]{26}\\/tag-sync-task\\/[a-z0-9]{26}",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9_\\.-]{1,150}\\/[a-z0-9]{26}", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws(-[a-z]+)*:resource-groups(-(test|beta|gamma))?:[a-z]{2}(-[a-z]+)+-\\d{1}:[0-9]{12}:group\\/[a-zA-Z0-9_\\.-]{1,150}\\/[a-z0-9]{26}",
    "u",
  ),
);

const ResourceInputProperties = Schema.Struct({
  Group: Schema.String.annotate({
    description:
      "The Amazon resource name (ARN) or name of the application group for which you want to create a tag-sync task",
  }).check(
    Schema.isMinCodePoints(12),
    Schema.isMaxCodePoints(1600),
    resourcePattern_1,
  ),
  TagKey: Schema.String.annotate({
    description:
      "The tag key. Resources tagged with this tag key-value pair will be added to the application. If a resource with this tag is later untagged, the tag-sync task removes the resource from the application.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  TagValue: Schema.String.annotate({
    description:
      "The tag value. Resources tagged with this tag key-value pair will be added to the application. If a resource with this tag is later untagged, the tag-sync task removes the resource from the application.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_2),
  RoleArn: Schema.String.annotate({
    description:
      "The Amazon resource name (ARN) of the role assumed by the service to tag and untag resources on your behalf.",
  }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_3,
  ),
});

export type AWSTagSyncTaskProps = typeof AWSTagSyncTaskPropsSchema.Type;

export const AWSTagSyncTaskResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "resourcegroups",
    resource: "tagsynctask",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Group"], ["TagKey"], ["TagValue"], ["RoleArn"]],
    },
    primaryIdentifier: ["/properties/TaskArn"],
  },
);

export const AWSTagSyncTaskPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTagSyncTaskResourceSchema,
);

export type AWSTagSyncTaskOutputs = typeof AWSTagSyncTaskOutputsSchema.Type;

export const AWSTagSyncTaskOutputsSchema = Schema.Struct({
  TaskArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the TagSyncTask resource",
    }).check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(1600),
      resourcePattern_4,
    ),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(["ACTIVE", "ERROR"]).annotate({
      description: "The status of the TagSyncTask",
    }),
  ),
  GroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Name of the application group for which the TagSyncTask is created",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(300),
      resourcePattern_5,
    ),
  ),
  GroupArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon resource name (ARN) of the ApplicationGroup for which the TagSyncTask is created",
    }).check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(1600),
      resourcePattern_6,
    ),
  ),
});

export type AWSTagSyncTaskRequest = typeof AWSTagSyncTaskRequestSchema.Type;

export const AWSTagSyncTaskRequestSchema = ResourceInputProperties;

/**
 * The AWSTagSyncTaskResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTagSyncTaskResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("resourcegroups"),
  resource: Schema.tag("tagsynctask"),
});

/**
 * The AWSTagSyncTaskResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTagSyncTaskResource<
  Props = AWSTagSyncTaskProps,
> extends ResourceDeclaration<
  typeof AWSTagSyncTaskResourceTypeSchema.Type,
  Props
> {
  /**
   * The TaskArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TaskArn() {
    return this.readOutput(
      "TaskArn",
      Schema.requiredKey(AWSTagSyncTaskOutputsSchema.fields.TaskArn),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSTagSyncTaskOutputsSchema.fields.Status),
    );
  }
  /**
   * The GroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GroupName() {
    return this.readOutput(
      "GroupName",
      Schema.requiredKey(AWSTagSyncTaskOutputsSchema.fields.GroupName),
    );
  }
  /**
   * The GroupArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GroupArn() {
    return this.readOutput(
      "GroupArn",
      Schema.requiredKey(AWSTagSyncTaskOutputsSchema.fields.GroupArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTagSyncTaskOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSTagSyncTaskOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTagSyncTaskDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTagSyncTaskDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTagSyncTaskResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTagSyncTaskResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTagSyncTaskResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTagSyncTaskResource(fields);
}

/**
 * The AWSTagSyncTask function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTagSyncTask = Effect.fn("AWSTagSyncTask")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTagSyncTaskProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTagSyncTaskPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTagSyncTaskResourceTypeSchema,
    {
      propsSchema: AWSTagSyncTaskPropsSchema,
      requestSchema: AWSTagSyncTaskRequestSchema,
      outputsSchema: AWSTagSyncTaskOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTagSyncTaskResource = createAWSTagSyncTaskDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
