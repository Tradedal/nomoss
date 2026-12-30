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
  new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,255}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("(https|s3):\\/\\/([^/]+)\\/?(.*)", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws[a-z\\-]*:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "(Mon|Tue|Wed|Thu|Fri|Sat|Sun):([01]\\d|2[0-3]):([0-5]\\d)",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:mlflow-app\\/.*",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("[0-9]*.[0-9]*.[0-9]*", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the MLflow App.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  ArtifactStoreUri: Schema.String.annotate({
    description:
      "The S3 URI for a general purpose bucket to use as the MLflow App artifact store.",
  }).check(Schema.isMaxCodePoints(1024), resourcePattern_2),
  RoleArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) for an IAM role in your account that the MLflow App uses to access the artifact store in Amazon S3.",
  }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_3,
  ),
  ModelRegistrationMode: Schema.optionalKey(
    Schema.Literals([
      "AutoModelRegistrationEnabled",
      "AutoModelRegistrationDisabled",
    ]).annotate({
      description:
        "Whether to enable or disable automatic registration of new MLflow models to the SageMaker Model Registry.",
    }),
  ),
  WeeklyMaintenanceWindowStart: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The day and time of the week in Coordinated Universal Time (UTC) 24-hour standard time that weekly maintenance updates are scheduled. For example: Tue:03:30.",
    }).check(Schema.isMaxCodePoints(9), resourcePattern_4),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "Tags to associate with the MLflow App." })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50)),
  ),
});

export type AWSMlflowAppProps = typeof AWSMlflowAppPropsSchema.Type;

export const AWSMlflowAppResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "sagemaker",
  resource: "mlflowapp",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["RoleArn"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSMlflowAppPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMlflowAppResourceSchema,
);

export type AWSMlflowAppOutputs = typeof AWSMlflowAppOutputsSchema.Type;

export const AWSMlflowAppOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the MLflow App.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_5,
    ),
  ),
  MlflowAppId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The server-generated identifier of the MLflow App.",
    }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals([
      "Creating",
      "Created",
      "CreateFailed",
      "Updating",
      "Updated",
      "UpdateFailed",
      "Deleting",
      "DeleteFailed",
      "Deleted",
    ]).annotate({ description: "The status of the MLflow App." }),
  ),
  MlflowVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: "The MLflow version used by the MLflow App.",
    }).check(Schema.isMaxCodePoints(16), resourcePattern_6),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The date and time that the MLflow App was created.",
    }),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The date and time that the MLflow App was last modified.",
    }),
  ),
});

export type AWSMlflowAppRequest = typeof AWSMlflowAppRequestSchema.Type;

export const AWSMlflowAppRequestSchema = ResourceInputProperties;

/**
 * The AWSMlflowAppResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMlflowAppResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("mlflowapp"),
});

/**
 * The AWSMlflowAppResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMlflowAppResource<
  Props = AWSMlflowAppProps,
> extends ResourceDeclaration<
  typeof AWSMlflowAppResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSMlflowAppOutputsSchema.fields.Arn),
    );
  }
  /**
   * The MlflowAppId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MlflowAppId() {
    return this.readOutput(
      "MlflowAppId",
      Schema.requiredKey(AWSMlflowAppOutputsSchema.fields.MlflowAppId),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSMlflowAppOutputsSchema.fields.Status),
    );
  }
  /**
   * The MlflowVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MlflowVersion() {
    return this.readOutput(
      "MlflowVersion",
      Schema.requiredKey(AWSMlflowAppOutputsSchema.fields.MlflowVersion),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSMlflowAppOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The LastModifiedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime() {
    return this.readOutput(
      "LastModifiedTime",
      Schema.requiredKey(AWSMlflowAppOutputsSchema.fields.LastModifiedTime),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMlflowAppOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSMlflowAppOutputsSchema.fields, name);
  }
}

/**
 * The createAWSMlflowAppDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMlflowAppDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMlflowAppResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMlflowAppResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMlflowAppResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMlflowAppResource(fields);
}

/**
 * The AWSMlflowApp function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMlflowApp = Effect.fn("AWSMlflowApp")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSMlflowAppProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSMlflowAppPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSMlflowAppResourceTypeSchema,
    {
      propsSchema: AWSMlflowAppPropsSchema,
      requestSchema: AWSMlflowAppRequestSchema,
      outputsSchema: AWSMlflowAppOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSMlflowAppResource = createAWSMlflowAppDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
