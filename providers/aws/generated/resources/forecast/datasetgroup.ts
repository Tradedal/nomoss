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
  new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.\\/:]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]*", "u"),
);

const Arn = Schema.String.check(
  Schema.isMaxCodePoints(256),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.\\/:]+$",
    identifier: "Arn",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  DatasetArns: Schema.optionalKey(
    Schema.Array(Arn).annotate({
      description:
        "An array of Amazon Resource Names (ARNs) of the datasets that you want to include in the dataset group.",
    }),
  ),
  DatasetGroupName: Schema.String.annotate({
    description: "A name for the dataset group.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_2,
  ),
  Domain: Schema.Literals([
    "RETAIL",
    "CUSTOM",
    "INVENTORY_PLANNING",
    "EC2_CAPACITY",
    "WORK_FORCE",
    "WEB_TRAFFIC",
    "METRICS",
  ]).annotate({
    description:
      "The domain associated with the dataset group. When you add a dataset to a dataset group, this value and the value specified for the Domain parameter of the CreateDataset operation must match.",
  }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "The tags of Application Insights application.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
});

export type AWSDatasetGroupProps = typeof AWSDatasetGroupPropsSchema.Type;

export const AWSDatasetGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "forecast",
    resource: "datasetgroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DatasetGroupName"]],
    },
    primaryIdentifier: ["/properties/DatasetGroupArn"],
  });

export const AWSDatasetGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDatasetGroupResourceSchema,
);

export type AWSDatasetGroupOutputs = typeof AWSDatasetGroupOutputsSchema.Type;

export const AWSDatasetGroupOutputsSchema = Schema.Struct({
  DatasetGroupArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the dataset group to delete.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_1),
  ),
});

export type AWSDatasetGroupRequest = typeof AWSDatasetGroupRequestSchema.Type;

export const AWSDatasetGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSDatasetGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDatasetGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("forecast"),
  resource: Schema.tag("datasetgroup"),
});

/**
 * The AWSDatasetGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDatasetGroupResource<
  Props = AWSDatasetGroupProps,
> extends ResourceDeclaration<
  typeof AWSDatasetGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The DatasetGroupArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DatasetGroupArn() {
    return this.readOutput(
      "DatasetGroupArn",
      Schema.requiredKey(AWSDatasetGroupOutputsSchema.fields.DatasetGroupArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDatasetGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDatasetGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDatasetGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDatasetGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDatasetGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDatasetGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDatasetGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDatasetGroupResource(fields);
}

/**
 * The AWSDatasetGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDatasetGroup = Effect.fn("AWSDatasetGroup")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDatasetGroupProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDatasetGroupPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDatasetGroupResourceTypeSchema,
    {
      propsSchema: AWSDatasetGroupPropsSchema,
      requestSchema: AWSDatasetGroupRequestSchema,
      outputsSchema: AWSDatasetGroupOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDatasetGroupResource = createAWSDatasetGroupDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
