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
  new globalThis.RegExp("[-0-9a-zA-Z]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?![^\\n\\r\\t,]*\\\\n|\\\\r|\\\\t)[^\\n\\r\\t,]+$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:(document-classifier|entity-recognizer)\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*(\\/version\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*)?",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "s3:\\/\\/[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](\\/.*)?",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9])*$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:flywheel\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*",
    "u",
  ),
);

const KmsKeyId = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "KmsKeyId",
  }),
);

const VpcConfig = Schema.Struct({
  SecurityGroupIds: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(32),
      resourcePattern_1,
    ),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(5), Schema.isUnique()),
  Subnets: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(32),
      resourcePattern_1,
    ),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(16), Schema.isUnique()),
}).annotate({ identifier: "VpcConfig" });

const DataSecurityConfig = Schema.Struct({
  ModelKmsKeyId: Schema.optionalKey(KmsKeyId),
  VolumeKmsKeyId: Schema.optionalKey(KmsKeyId),
  DataLakeKmsKeyId: Schema.optionalKey(KmsKeyId),
  VpcConfig: Schema.optionalKey(VpcConfig),
}).annotate({ identifier: "DataSecurityConfig" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const DocumentClassificationConfig = Schema.Struct({
  Mode: Schema.Literals(["MULTI_CLASS", "MULTI_LABEL"]),
  Labels: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).check(
      Schema.isMaxLength(1000),
      Schema.isUnique(),
    ),
  ),
}).annotate({ identifier: "DocumentClassificationConfig" });

const EntityTypesListItem = Schema.Struct({
  Type: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_2,
  ),
}).annotate({ identifier: "EntityTypesListItem" });

const EntityRecognitionConfig = Schema.Struct({
  EntityTypes: Schema.optionalKey(
    Schema.Array(EntityTypesListItem).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(25),
      Schema.isUnique(),
    ),
  ),
}).annotate({ identifier: "EntityRecognitionConfig" });

const TaskConfig = Schema.Struct({
  LanguageCode: Schema.Literals(["en", "es", "fr", "it", "de", "pt"]),
  DocumentClassificationConfig: Schema.optionalKey(
    DocumentClassificationConfig,
  ),
  EntityRecognitionConfig: Schema.optionalKey(EntityRecognitionConfig),
}).annotate({ identifier: "TaskConfig" });

const ResourceInputProperties = Schema.Struct({
  ActiveModelArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_3),
  ),
  DataAccessRoleArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_4,
  ),
  DataLakeS3Uri: Schema.String.check(
    Schema.isMaxCodePoints(512),
    resourcePattern_5,
  ),
  DataSecurityConfig: Schema.optionalKey(DataSecurityConfig),
  FlywheelName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_6,
  ),
  ModelType: Schema.optionalKey(
    Schema.Literals(["DOCUMENT_CLASSIFIER", "ENTITY_RECOGNIZER"]),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isUnique())),
  TaskConfig: Schema.optionalKey(TaskConfig),
});

export type AWSFlywheelProps = typeof AWSFlywheelPropsSchema.Type;

export const AWSFlywheelResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "comprehend",
  resource: "flywheel",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["FlywheelName"],
      ["ModelType"],
      ["DataLakeS3Uri"],
      ["TaskConfig"],
    ],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSFlywheelPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFlywheelResourceSchema,
);

export type AWSFlywheelOutputs = typeof AWSFlywheelOutputsSchema.Type;

export const AWSFlywheelOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_7,
    ),
  ),
});

export type AWSFlywheelRequest = typeof AWSFlywheelRequestSchema.Type;

export const AWSFlywheelRequestSchema = ResourceInputProperties;

/**
 * The AWSFlywheelResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFlywheelResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("comprehend"),
  resource: Schema.tag("flywheel"),
});

/**
 * The AWSFlywheelResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFlywheelResource<
  Props = AWSFlywheelProps,
> extends ResourceDeclaration<
  typeof AWSFlywheelResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSFlywheelOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFlywheelOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSFlywheelOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFlywheelDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFlywheelDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSFlywheelResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFlywheelResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFlywheelResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFlywheelResource(fields);
}

/**
 * The AWSFlywheel function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFlywheel = Effect.fn("AWSFlywheel")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFlywheelProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFlywheelPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSFlywheelResourceTypeSchema,
    {
      propsSchema: AWSFlywheelPropsSchema,
      requestSchema: AWSFlywheelRequestSchema,
      outputsSchema: AWSFlywheelOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSFlywheelResource = createAWSFlywheelDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
