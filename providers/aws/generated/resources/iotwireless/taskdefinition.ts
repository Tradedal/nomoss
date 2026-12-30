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
    "[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}",
    "u",
  ),
);

const LoRaWANGatewayVersion = Schema.Struct({
  PackageVersion: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(32)),
  ),
  Model: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(4096)),
  ),
  Station: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(4096)),
  ),
}).annotate({ identifier: "LoRaWANGatewayVersion" });

const LoRaWANUpdateGatewayTaskCreate = Schema.Struct({
  UpdateSignature: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(4096)),
  ),
  SigKeyCrc: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(Schema.isInt()),
  ),
  CurrentVersion: Schema.optionalKey(LoRaWANGatewayVersion),
  UpdateVersion: Schema.optionalKey(LoRaWANGatewayVersion),
}).annotate({ identifier: "LoRaWANUpdateGatewayTaskCreate" });

const UpdateWirelessGatewayTaskCreate = Schema.Struct({
  UpdateDataSource: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(4096)),
  ),
  UpdateDataRole: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  LoRaWAN: Schema.optionalKey(LoRaWANUpdateGatewayTaskCreate),
}).annotate({ identifier: "UpdateWirelessGatewayTaskCreate" });

const LoRaWANUpdateGatewayTaskEntry = Schema.Struct({
  CurrentVersion: Schema.optionalKey(LoRaWANGatewayVersion),
  UpdateVersion: Schema.optionalKey(LoRaWANGatewayVersion),
}).annotate({ identifier: "LoRaWANUpdateGatewayTaskEntry" });

const Tag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  ),
  Value: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the new resource.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  AutoCreateTasks: Schema.Boolean.annotate({
    description:
      "Whether to automatically create tasks using this task definition for all gateways with the specified current version. If false, the task must me created by calling CreateWirelessGatewayTask.",
  }),
  Update: Schema.optionalKey(UpdateWirelessGatewayTaskCreate),
  LoRaWANUpdateGatewayTaskEntry: Schema.optionalKey(
    LoRaWANUpdateGatewayTaskEntry,
  ),
  TaskDefinitionType: Schema.optionalKey(
    Schema.Literal("UPDATE").annotate({
      description:
        "A filter to list only the wireless gateway task definitions that use this task definition type",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "A list of key-value pairs that contain metadata for the destination.",
      })
      .check(Schema.isMaxLength(200), Schema.isUnique()),
  ),
});

export type AWSTaskDefinitionProps = typeof AWSTaskDefinitionPropsSchema.Type;

export const AWSTaskDefinitionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iotwireless",
    resource: "taskdefinition",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSTaskDefinitionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTaskDefinitionResourceSchema,
);

export type AWSTaskDefinitionOutputs =
  typeof AWSTaskDefinitionOutputsSchema.Type;

export const AWSTaskDefinitionOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the new wireless gateway task definition",
    }).check(resourcePattern_1),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "TaskDefinition arn. Returned after successful create.",
    }),
  ),
});

export type AWSTaskDefinitionRequest =
  typeof AWSTaskDefinitionRequestSchema.Type;

export const AWSTaskDefinitionRequestSchema = ResourceInputProperties;

/**
 * The AWSTaskDefinitionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTaskDefinitionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotwireless"),
  resource: Schema.tag("taskdefinition"),
});

/**
 * The AWSTaskDefinitionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTaskDefinitionResource<
  Props = AWSTaskDefinitionProps,
> extends ResourceDeclaration<
  typeof AWSTaskDefinitionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSTaskDefinitionOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSTaskDefinitionOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTaskDefinitionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSTaskDefinitionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTaskDefinitionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTaskDefinitionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTaskDefinitionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTaskDefinitionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTaskDefinitionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTaskDefinitionResource(fields);
}

/**
 * The AWSTaskDefinition function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTaskDefinition = Effect.fn("AWSTaskDefinition")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSTaskDefinitionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSTaskDefinitionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSTaskDefinitionResourceTypeSchema,
      {
        propsSchema: AWSTaskDefinitionPropsSchema,
        requestSchema: AWSTaskDefinitionRequestSchema,
        outputsSchema: AWSTaskDefinitionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSTaskDefinitionResource =
      createAWSTaskDefinitionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
