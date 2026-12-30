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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^.{1,128}$", "u"),
);

const ResourceSelection = Schema.Struct({
  Resources: Schema.Array(Schema.String),
  TieringDownSettingsInDays: Schema.Int,
  ResourceType: Schema.String,
}).annotate({ identifier: "ResourceSelection" });

const ResourceInputItems = Schema.Array(ResourceSelection);

export type AWSTieringConfigurationProps =
  typeof AWSTieringConfigurationPropsSchema.Type;

export const AWSTieringConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "backup",
    resource: "tieringconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TieringConfigurationName"]],
    },
    primaryIdentifier: ["/properties/TieringConfigurationName"],
  });

export const AWSTieringConfigurationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    TieringConfigurationName: Schema.String,
    BackupVaultName: Schema.String,
    ResourceSelection: ResourceInputItems,
    TieringConfigurationTags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ),
    ),
  }),
  AWSTieringConfigurationResourceSchema,
);

export type AWSTieringConfigurationOutputs =
  typeof AWSTieringConfigurationOutputsSchema.Type;

export const AWSTieringConfigurationOutputsSchema = Schema.Struct({
  TieringConfigurationArn: Schema.optionalKey(Schema.String),
  CreationTime: Schema.optionalKey(Schema.String),
  LastUpdatedTime: Schema.optionalKey(Schema.String),
  TieringConfigurationName: Schema.String,
});

export type AWSTieringConfigurationRequest =
  typeof AWSTieringConfigurationRequestSchema.Type;

export const AWSTieringConfigurationRequestSchema = Schema.Struct({
  TieringConfigurationName: Schema.String,
  BackupVaultName: Schema.String,
  ResourceSelection: ResourceInputItems,
  TieringConfigurationTags: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
  ),
});

/**
 * The AWSTieringConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTieringConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("backup"),
  resource: Schema.tag("tieringconfiguration"),
});

/**
 * The AWSTieringConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTieringConfigurationResource<
  Props = AWSTieringConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSTieringConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The TieringConfigurationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TieringConfigurationArn() {
    return this.readOutput(
      "TieringConfigurationArn",
      Schema.requiredKey(
        AWSTieringConfigurationOutputsSchema.fields.TieringConfigurationArn,
      ),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(
        AWSTieringConfigurationOutputsSchema.fields.CreationTime,
      ),
    );
  }
  /**
   * The LastUpdatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedTime() {
    return this.readOutput(
      "LastUpdatedTime",
      Schema.requiredKey(
        AWSTieringConfigurationOutputsSchema.fields.LastUpdatedTime,
      ),
    );
  }
  /**
   * The TieringConfigurationName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TieringConfigurationName() {
    return this.readOutput(
      "TieringConfigurationName",
      AWSTieringConfigurationOutputsSchema.fields.TieringConfigurationName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTieringConfigurationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSTieringConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTieringConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTieringConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTieringConfigurationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTieringConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTieringConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTieringConfigurationResource(fields);
}

/**
 * The AWSTieringConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTieringConfiguration = Effect.fn("AWSTieringConfiguration")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSTieringConfigurationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSTieringConfigurationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSTieringConfigurationResourceTypeSchema,
      {
        propsSchema: AWSTieringConfigurationPropsSchema,
        requestSchema: AWSTieringConfigurationRequestSchema,
        outputsSchema: AWSTieringConfigurationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSTieringConfigurationResource =
      createAWSTieringConfigurationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
