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
  new globalThis.RegExp("^\\d+(\\.\\d+)+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z\\-]*:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_\\/]+$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^s3:\\/\\/([^\\/]+)\\/?(.*)$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^(Mon|Tue|Wed|Thu|Fri|Sat|Sun):([01]\\d|2[0-3]):([0-5]\\d)$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:mlflow-tracking-server\\/.*$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMaxCodePoints(256)),
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  TrackingServerName: Schema.String.annotate({
    description: "The name of the MLFlow Tracking Server.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  TrackingServerSize: Schema.optionalKey(
    Schema.Literals(["Small", "Medium", "Large"]).annotate({
      description: "The size of the MLFlow Tracking Server.",
    }),
  ),
  MlflowVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: "The MLFlow Version used on the MLFlow Tracking Server.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(32),
      resourcePattern_2,
    ),
  ),
  RoleArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of an IAM role that enables Amazon SageMaker to perform tasks on behalf of the customer.",
  }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_3,
  ),
  ArtifactStoreUri: Schema.String.annotate({
    description: "The Amazon S3 URI for MLFlow Tracking Server artifacts.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_4,
  ),
  AutomaticModelRegistration: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "A flag to enable Automatic SageMaker Model Registration.",
    }),
  ),
  WeeklyMaintenanceWindowStart: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The start of the time window for maintenance of the MLFlow Tracking Server in UTC time.",
    }).check(Schema.isMaxCodePoints(9), resourcePattern_5),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(50)),
  ),
});

export type AWSMlflowTrackingServerProps =
  typeof AWSMlflowTrackingServerPropsSchema.Type;

export const AWSMlflowTrackingServerResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "sagemaker",
    resource: "mlflowtrackingserver",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TrackingServerName"]],
    },
    primaryIdentifier: ["/properties/TrackingServerName"],
  });

export const AWSMlflowTrackingServerPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMlflowTrackingServerResourceSchema,
);

export type AWSMlflowTrackingServerOutputs =
  typeof AWSMlflowTrackingServerOutputsSchema.Type;

export const AWSMlflowTrackingServerOutputsSchema = Schema.Struct({
  TrackingServerArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the MLFlow Tracking Server.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_6),
  ),
  TrackingServerName: Schema.String.annotate({
    description: "The name of the MLFlow Tracking Server.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
});

export type AWSMlflowTrackingServerRequest =
  typeof AWSMlflowTrackingServerRequestSchema.Type;

export const AWSMlflowTrackingServerRequestSchema = ResourceInputProperties;

/**
 * The AWSMlflowTrackingServerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMlflowTrackingServerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("mlflowtrackingserver"),
});

/**
 * The AWSMlflowTrackingServerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMlflowTrackingServerResource<
  Props = AWSMlflowTrackingServerProps,
> extends ResourceDeclaration<
  typeof AWSMlflowTrackingServerResourceTypeSchema.Type,
  Props
> {
  /**
   * The TrackingServerArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TrackingServerArn() {
    return this.readOutput(
      "TrackingServerArn",
      Schema.requiredKey(
        AWSMlflowTrackingServerOutputsSchema.fields.TrackingServerArn,
      ),
    );
  }
  /**
   * The TrackingServerName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TrackingServerName() {
    return this.readOutput(
      "TrackingServerName",
      AWSMlflowTrackingServerOutputsSchema.fields.TrackingServerName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMlflowTrackingServerOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSMlflowTrackingServerOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSMlflowTrackingServerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMlflowTrackingServerDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMlflowTrackingServerResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMlflowTrackingServerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMlflowTrackingServerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMlflowTrackingServerResource(fields);
}

/**
 * The AWSMlflowTrackingServer function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMlflowTrackingServer = Effect.fn("AWSMlflowTrackingServer")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSMlflowTrackingServerProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSMlflowTrackingServerPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSMlflowTrackingServerResourceTypeSchema,
      {
        propsSchema: AWSMlflowTrackingServerPropsSchema,
        requestSchema: AWSMlflowTrackingServerRequestSchema,
        outputsSchema: AWSMlflowTrackingServerOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSMlflowTrackingServerResource =
      createAWSMlflowTrackingServerDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
