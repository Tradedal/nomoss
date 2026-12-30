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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9_]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp("^.*$", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9_-]+", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(50),
);

const SelectAttributes = Schema.Struct({
  Next: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  Attributes: Schema.Array(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(50)),
  Name: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({ identifier: "SelectAttributes" });

const Datastore = Schema.Struct({
  DatastoreName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Name: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({ identifier: "Datastore" });

const Filter = Schema.Struct({
  Filter: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  Next: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  Name: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({ identifier: "Filter" });

const AddAttributes = Schema.Struct({
  Next: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  Attributes: Schema.Record(
    Schema.String.check(resourcePattern_2),
    Schema.Union([
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
      ResourceOutputSchema(
        Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
      ).annotate({ expected: "ResourceOutput" }),
    ]),
  ).check(Schema.isMinProperties(1), Schema.isMaxProperties(50)),
  Name: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({ identifier: "AddAttributes" });

const Channel = Schema.Struct({
  ChannelName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Next: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  Name: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({ identifier: "Channel" });

const DeviceShadowEnrich = Schema.Struct({
  Attribute: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  Next: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  ThingName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  RoleArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
  ),
  Name: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({ identifier: "DeviceShadowEnrich" });

const Math = Schema.Struct({
  Attribute: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  Next: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  Math: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  Name: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({ identifier: "Math" });

const Lambda = Schema.Struct({
  BatchSize: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(1000),
  ),
  Next: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  LambdaName: Schema.Union([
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
              source: ["FunctionName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_3,
    ),
  ]),
  Name: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({ identifier: "Lambda" });

const DeviceRegistryEnrich = Schema.Struct({
  Attribute: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  Next: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  ThingName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  RoleArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
  ),
  Name: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({ identifier: "DeviceRegistryEnrich" });

const RemoveAttributes = Schema.Struct({
  Next: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  Attributes: Schema.Array(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(50)),
  Name: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({ identifier: "RemoveAttributes" });

const Activity = Schema.Struct({
  SelectAttributes: Schema.optionalKey(SelectAttributes),
  Datastore: Schema.optionalKey(Datastore),
  Filter: Schema.optionalKey(Filter),
  AddAttributes: Schema.optionalKey(AddAttributes),
  Channel: Schema.optionalKey(Channel),
  DeviceShadowEnrich: Schema.optionalKey(DeviceShadowEnrich),
  Math: Schema.optionalKey(Math),
  Lambda: Schema.optionalKey(Lambda),
  DeviceRegistryEnrich: Schema.optionalKey(DeviceRegistryEnrich),
  RemoveAttributes: Schema.optionalKey(RemoveAttributes),
}).annotate({ identifier: "Activity" });

const AddAttributes_1 = Schema.Struct({
  Next: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  Attributes: Schema.Record(
    Schema.String.check(resourcePattern_2),
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ).check(Schema.isMinProperties(1), Schema.isMaxProperties(50)),
  Name: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({ identifier: "AddAttributes_1" });

const Lambda_1 = Schema.Struct({
  BatchSize: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(1000),
  ),
  Next: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  LambdaName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_3,
  ),
  Name: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({ identifier: "Lambda_1" });

const Activity_1 = Schema.Struct({
  SelectAttributes: Schema.optionalKey(SelectAttributes),
  Datastore: Schema.optionalKey(Datastore),
  Filter: Schema.optionalKey(Filter),
  AddAttributes: Schema.optionalKey(AddAttributes_1),
  Channel: Schema.optionalKey(Channel),
  DeviceShadowEnrich: Schema.optionalKey(DeviceShadowEnrich),
  Math: Schema.optionalKey(Math),
  Lambda: Schema.optionalKey(Lambda_1),
  DeviceRegistryEnrich: Schema.optionalKey(DeviceRegistryEnrich),
  RemoveAttributes: Schema.optionalKey(RemoveAttributes),
}).annotate({ identifier: "Activity_1" });

export type AWSPipelineProps = typeof AWSPipelinePropsSchema.Type;

export const AWSPipelineResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "iotanalytics",
  resource: "pipeline",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["PipelineName"]],
  },
  primaryIdentifier: ["/properties/PipelineName"],
});

export const AWSPipelinePropsSchema = annotateResourceSchema(
  Schema.Struct({
    PipelineName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        resourcePattern_1,
      ),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
    PipelineActivities: Schema.Array(Activity).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(25),
    ),
  }),
  AWSPipelineResourceSchema,
);

export type AWSPipelineOutputs = typeof AWSPipelineOutputsSchema.Type;

export const AWSPipelineOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  PipelineName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
  ),
});

export type AWSPipelineRequest = typeof AWSPipelineRequestSchema.Type;

export const AWSPipelineRequestSchema = Schema.Struct({
  PipelineName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
  PipelineActivities: Schema.Array(Activity_1).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(25),
  ),
});

/**
 * The AWSPipelineResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPipelineResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotanalytics"),
  resource: Schema.tag("pipeline"),
});

/**
 * The AWSPipelineResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPipelineResource<
  Props = AWSPipelineProps,
> extends ResourceDeclaration<
  typeof AWSPipelineResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSPipelineOutputsSchema.fields.Id),
    );
  }
  /**
   * The PipelineName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PipelineName() {
    return this.readOutput(
      "PipelineName",
      Schema.requiredKey(AWSPipelineOutputsSchema.fields.PipelineName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPipelineOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPipelineOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPipelineDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPipelineDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPipelineResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPipelineResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPipelineResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPipelineResource(fields);
}

/**
 * The AWSPipeline function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPipeline = Effect.fn("AWSPipeline")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPipelineProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPipelinePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPipelineResourceTypeSchema,
    {
      propsSchema: AWSPipelinePropsSchema,
      requestSchema: AWSPipelineRequestSchema,
      outputsSchema: AWSPipelineOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPipelineResource = createAWSPipelineDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
