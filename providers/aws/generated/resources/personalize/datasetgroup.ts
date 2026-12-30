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
  new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9\\-_]*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("arn:aws.*:kms:.*:[0-9]{12}:key\\/.*", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:([a-z\\d-]+):iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("arn:([a-z\\d-]+):personalize:.*:.*:.+", "u"),
);

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name for the new dataset group.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_1,
  ),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name(ARN) of a AWS Key Management Service (KMS) key used to encrypt the datasets.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_2),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the AWS Identity and Access Management (IAM) role that has permissions to access the AWS Key Management Service (KMS) key. Supplying an IAM role is only valid when also specifying a KMS key.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_3),
  ),
  Domain: Schema.optionalKey(
    Schema.Literals(["ECOMMERCE", "VIDEO_ON_DEMAND"]).annotate({
      description: "The domain of a Domain dataset group.",
    }),
  ),
});

export type AWSDatasetGroupProps = typeof AWSDatasetGroupPropsSchema.Type;

export const AWSDatasetGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "personalize",
    resource: "datasetgroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["RoleArn"], ["KmsKeyArn"], ["Domain"]],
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
      description: "The Amazon Resource Name (ARN) of the dataset group.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_4),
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
  service: Schema.tag("personalize"),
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
