// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const ConditionResourceType = Schema.Struct({
  ConditionKey: Schema.String,
  ConditionValue: Schema.String,
  ConditionType: Schema.String,
}).annotate({ identifier: "ConditionResourceType" });

const ResourceInputItems = Schema.Array(ConditionResourceType);

const ResourceInputItems_1 = Schema.Array(Schema.String);

const ConditionParameter = Schema.Struct({
  ConditionKey: Schema.optionalKey(Schema.String),
  ConditionValue: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ConditionParameter" });

const ResourceInputProperties = Schema.Struct({
  StringEquals: Schema.optionalKey(Schema.Array(ConditionParameter)),
  StringNotEquals: Schema.optionalKey(Schema.Array(ConditionParameter)),
  StringLike: Schema.optionalKey(Schema.Array(ConditionParameter)),
  StringNotLike: Schema.optionalKey(Schema.Array(ConditionParameter)),
});

const BackupSelectionResourceType = Schema.Struct({
  IamRoleArn: Schema.Union([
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
    Schema.String,
  ]),
  ListOfTags: Schema.optionalKey(ResourceInputItems),
  Resources: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("dynamodb"),
              resource: Schema.Literal("table"),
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
              service: Schema.Literal("s3"),
              resource: Schema.Literal("bucket"),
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
        Schema.String,
      ]),
    ),
  ),
  SelectionName: Schema.String,
  NotResources: Schema.optionalKey(ResourceInputItems_1),
  Conditions: Schema.optionalKey(ResourceInputProperties),
}).annotate({ identifier: "BackupSelectionResourceType" });

const BackupSelectionResourceType_1 = Schema.Struct({
  IamRoleArn: Schema.String,
  ListOfTags: Schema.optionalKey(ResourceInputItems),
  Resources: Schema.optionalKey(Schema.Array(Schema.String)),
  SelectionName: Schema.String,
  NotResources: Schema.optionalKey(ResourceInputItems_1),
  Conditions: Schema.optionalKey(ResourceInputProperties),
}).annotate({ identifier: "BackupSelectionResourceType_1" });

export type AWSBackupSelectionProps = typeof AWSBackupSelectionPropsSchema.Type;

export const AWSBackupSelectionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "backup",
    resource: "backupselection",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["BackupSelection"], ["BackupPlanId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSBackupSelectionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    BackupPlanId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("backup"),
            resource: Schema.Literal("backupplan"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["BackupPlanId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
    BackupSelection: BackupSelectionResourceType,
  }),
  AWSBackupSelectionResourceSchema,
);

export type AWSBackupSelectionOutputs =
  typeof AWSBackupSelectionOutputsSchema.Type;

export const AWSBackupSelectionOutputsSchema = Schema.Struct({
  SelectionId: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
});

export type AWSBackupSelectionRequest =
  typeof AWSBackupSelectionRequestSchema.Type;

export const AWSBackupSelectionRequestSchema = Schema.Struct({
  BackupPlanId: Schema.String,
  BackupSelection: BackupSelectionResourceType_1,
});

/**
 * The AWSBackupSelectionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSBackupSelectionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("backup"),
  resource: Schema.tag("backupselection"),
});

/**
 * The AWSBackupSelectionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSBackupSelectionResource<
  Props = AWSBackupSelectionProps,
> extends ResourceDeclaration<
  typeof AWSBackupSelectionResourceTypeSchema.Type,
  Props
> {
  /**
   * The SelectionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SelectionId() {
    return this.readOutput(
      "SelectionId",
      Schema.requiredKey(AWSBackupSelectionOutputsSchema.fields.SelectionId),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSBackupSelectionOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSBackupSelectionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSBackupSelectionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSBackupSelectionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSBackupSelectionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSBackupSelectionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBackupSelectionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSBackupSelectionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSBackupSelectionResource(fields);
}

/**
 * The AWSBackupSelection function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSBackupSelection = Effect.fn("AWSBackupSelection")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSBackupSelectionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSBackupSelectionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSBackupSelectionResourceTypeSchema,
      {
        propsSchema: AWSBackupSelectionPropsSchema,
        requestSchema: AWSBackupSelectionRequestSchema,
        outputsSchema: AWSBackupSelectionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSBackupSelectionResource =
      createAWSBackupSelectionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
