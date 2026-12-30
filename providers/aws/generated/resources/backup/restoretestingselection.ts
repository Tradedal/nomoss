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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const ResourceInputItems = Schema.Array(Schema.String);

const KeyValue = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "KeyValue" });

const ProtectedResourceConditions = Schema.Struct({
  StringEquals: Schema.optionalKey(Schema.Array(KeyValue)),
  StringNotEquals: Schema.optionalKey(Schema.Array(KeyValue)),
}).annotate({ identifier: "ProtectedResourceConditions" });

const SensitiveStringMap = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String,
    ResourceOutputSchema(Schema.String).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).annotate({ identifier: "SensitiveStringMap" });

const SensitiveStringMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String,
).annotate({ identifier: "SensitiveStringMap_1" });

export type AWSRestoreTestingSelectionProps =
  typeof AWSRestoreTestingSelectionPropsSchema.Type;

export const AWSRestoreTestingSelectionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "backup",
    resource: "restoretestingselection",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [
        ["ProtectedResourceType"],
        ["RestoreTestingPlanName"],
        ["RestoreTestingSelectionName"],
      ],
    },
    primaryIdentifier: [
      "/properties/RestoreTestingPlanName",
      "/properties/RestoreTestingSelectionName",
    ],
  });

export const AWSRestoreTestingSelectionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    IamRoleArn: Schema.String,
    ProtectedResourceArns: Schema.optionalKey(ResourceInputItems),
    ProtectedResourceConditions: Schema.optionalKey(
      ProtectedResourceConditions,
    ),
    ProtectedResourceType: Schema.String,
    RestoreMetadataOverrides: Schema.optionalKey(SensitiveStringMap),
    RestoreTestingPlanName: Schema.String,
    RestoreTestingSelectionName: Schema.String,
    ValidationWindowHours: Schema.optionalKey(Schema.Int),
  }),
  AWSRestoreTestingSelectionResourceSchema,
);

export type AWSRestoreTestingSelectionOutputs =
  typeof AWSRestoreTestingSelectionOutputsSchema.Type;

export const AWSRestoreTestingSelectionOutputsSchema = Schema.Struct({
  RestoreTestingPlanName: Schema.String,
  RestoreTestingSelectionName: Schema.String,
});

export type AWSRestoreTestingSelectionRequest =
  typeof AWSRestoreTestingSelectionRequestSchema.Type;

export const AWSRestoreTestingSelectionRequestSchema = Schema.Struct({
  IamRoleArn: Schema.String,
  ProtectedResourceArns: Schema.optionalKey(ResourceInputItems),
  ProtectedResourceConditions: Schema.optionalKey(ProtectedResourceConditions),
  ProtectedResourceType: Schema.String,
  RestoreMetadataOverrides: Schema.optionalKey(SensitiveStringMap_1),
  RestoreTestingPlanName: Schema.String,
  RestoreTestingSelectionName: Schema.String,
  ValidationWindowHours: Schema.optionalKey(Schema.Int),
});

/**
 * The AWSRestoreTestingSelectionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRestoreTestingSelectionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("backup"),
  resource: Schema.tag("restoretestingselection"),
});

/**
 * The AWSRestoreTestingSelectionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRestoreTestingSelectionResource<
  Props = AWSRestoreTestingSelectionProps,
> extends ResourceDeclaration<
  typeof AWSRestoreTestingSelectionResourceTypeSchema.Type,
  Props
> {
  /**
   * The RestoreTestingPlanName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RestoreTestingPlanName() {
    return this.readOutput(
      "RestoreTestingPlanName",
      AWSRestoreTestingSelectionOutputsSchema.fields.RestoreTestingPlanName,
    );
  }
  /**
   * The RestoreTestingSelectionName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RestoreTestingSelectionName() {
    return this.readOutput(
      "RestoreTestingSelectionName",
      AWSRestoreTestingSelectionOutputsSchema.fields
        .RestoreTestingSelectionName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSRestoreTestingSelectionOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSRestoreTestingSelectionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSRestoreTestingSelectionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRestoreTestingSelectionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRestoreTestingSelectionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRestoreTestingSelectionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRestoreTestingSelectionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRestoreTestingSelectionResource(fields);
}

/**
 * The AWSRestoreTestingSelection function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRestoreTestingSelection = Effect.fn(
  "AWSRestoreTestingSelection",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRestoreTestingSelectionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSRestoreTestingSelectionPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSRestoreTestingSelectionResourceTypeSchema,
    {
      propsSchema: AWSRestoreTestingSelectionPropsSchema,
      requestSchema: AWSRestoreTestingSelectionRequestSchema,
      outputsSchema: AWSRestoreTestingSelectionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSRestoreTestingSelectionResource =
    createAWSRestoreTestingSelectionDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
