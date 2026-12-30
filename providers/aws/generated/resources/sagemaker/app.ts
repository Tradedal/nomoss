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
    "^arn:aws(-[\\w]+)*:sagemaker:.+:[0-9]{12}:image\\/[a-z0-9]([-.]?[a-z0-9])*$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[\\w]+)*:sagemaker:.+:[0-9]{12}:image-version\\/[a-z0-9]([-.]?[a-z0-9])*\\/[0-9]+$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:studio-lifecycle-config\\/.*|None)$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:app\\/.*",
    "u",
  ),
);

const ResourceSpec = Schema.Struct({
  InstanceType: Schema.optionalKey(
    Schema.Literals([
      "system",
      "ml.t3.micro",
      "ml.t3.small",
      "ml.t3.medium",
      "ml.t3.large",
      "ml.t3.xlarge",
      "ml.t3.2xlarge",
      "ml.m5.large",
      "ml.m5.xlarge",
      "ml.m5.2xlarge",
      "ml.m5.4xlarge",
      "ml.m5.8xlarge",
      "ml.m5.12xlarge",
      "ml.m5.16xlarge",
      "ml.m5.24xlarge",
      "ml.m5d.large",
      "ml.m5d.xlarge",
      "ml.m5d.2xlarge",
      "ml.m5d.4xlarge",
      "ml.m5d.8xlarge",
      "ml.m5d.12xlarge",
      "ml.m5d.16xlarge",
      "ml.m5d.24xlarge",
      "ml.c5.large",
      "ml.c5.xlarge",
      "ml.c5.2xlarge",
      "ml.c5.4xlarge",
      "ml.c5.9xlarge",
      "ml.c5.12xlarge",
      "ml.c5.18xlarge",
      "ml.c5.24xlarge",
      "ml.p3.2xlarge",
      "ml.p3.8xlarge",
      "ml.p3.16xlarge",
      "ml.p3dn.24xlarge",
      "ml.g4dn.xlarge",
      "ml.g4dn.2xlarge",
      "ml.g4dn.4xlarge",
      "ml.g4dn.8xlarge",
      "ml.g4dn.12xlarge",
      "ml.g4dn.16xlarge",
      "ml.r5.large",
      "ml.r5.xlarge",
      "ml.r5.2xlarge",
      "ml.r5.4xlarge",
      "ml.r5.8xlarge",
      "ml.r5.12xlarge",
      "ml.r5.16xlarge",
      "ml.r5.24xlarge",
      "ml.g5.xlarge",
      "ml.g5.2xlarge",
      "ml.g5.4xlarge",
      "ml.g5.8xlarge",
      "ml.g5.12xlarge",
      "ml.g5.16xlarge",
      "ml.g5.24xlarge",
      "ml.g5.48xlarge",
      "ml.g6.xlarge",
      "ml.g6.2xlarge",
      "ml.g6.4xlarge",
      "ml.g6.8xlarge",
      "ml.g6.12xlarge",
      "ml.g6.16xlarge",
      "ml.g6.24xlarge",
      "ml.g6.48xlarge",
      "ml.g6e.xlarge",
      "ml.g6e.2xlarge",
      "ml.g6e.4xlarge",
      "ml.g6e.8xlarge",
      "ml.g6e.12xlarge",
      "ml.g6e.16xlarge",
      "ml.g6e.24xlarge",
      "ml.g6e.48xlarge",
      "ml.geospatial.interactive",
      "ml.p4d.24xlarge",
      "ml.p4de.24xlarge",
      "ml.trn1.2xlarge",
      "ml.trn1.32xlarge",
      "ml.trn1n.32xlarge",
      "ml.p5.48xlarge",
      "ml.p5e.48xlarge",
      "ml.p5en.48xlarge",
      "ml.m6i.large",
      "ml.m6i.xlarge",
      "ml.m6i.2xlarge",
      "ml.m6i.4xlarge",
      "ml.m6i.8xlarge",
      "ml.m6i.12xlarge",
      "ml.m6i.16xlarge",
      "ml.m6i.24xlarge",
      "ml.m6i.32xlarge",
      "ml.m7i.large",
      "ml.m7i.xlarge",
      "ml.m7i.2xlarge",
      "ml.m7i.4xlarge",
      "ml.m7i.8xlarge",
      "ml.m7i.12xlarge",
      "ml.m7i.16xlarge",
      "ml.m7i.24xlarge",
      "ml.m7i.48xlarge",
      "ml.c6i.large",
      "ml.c6i.xlarge",
      "ml.c6i.2xlarge",
      "ml.c6i.4xlarge",
      "ml.c6i.8xlarge",
      "ml.c6i.12xlarge",
      "ml.c6i.16xlarge",
      "ml.c6i.24xlarge",
      "ml.c6i.32xlarge",
      "ml.c7i.large",
      "ml.c7i.xlarge",
      "ml.c7i.2xlarge",
      "ml.c7i.4xlarge",
      "ml.c7i.8xlarge",
      "ml.c7i.12xlarge",
      "ml.c7i.16xlarge",
      "ml.c7i.24xlarge",
      "ml.c7i.48xlarge",
      "ml.r6i.large",
      "ml.r6i.xlarge",
      "ml.r6i.2xlarge",
      "ml.r6i.4xlarge",
      "ml.r6i.8xlarge",
      "ml.r6i.12xlarge",
      "ml.r6i.16xlarge",
      "ml.r6i.24xlarge",
      "ml.r6i.32xlarge",
      "ml.r7i.large",
      "ml.r7i.xlarge",
      "ml.r7i.2xlarge",
      "ml.r7i.4xlarge",
      "ml.r7i.8xlarge",
      "ml.r7i.12xlarge",
      "ml.r7i.16xlarge",
      "ml.r7i.24xlarge",
      "ml.r7i.48xlarge",
      "ml.m6id.large",
      "ml.m6id.xlarge",
      "ml.m6id.2xlarge",
      "ml.m6id.4xlarge",
      "ml.m6id.8xlarge",
      "ml.m6id.12xlarge",
      "ml.m6id.16xlarge",
      "ml.m6id.24xlarge",
      "ml.m6id.32xlarge",
      "ml.c6id.large",
      "ml.c6id.xlarge",
      "ml.c6id.2xlarge",
      "ml.c6id.4xlarge",
      "ml.c6id.8xlarge",
      "ml.c6id.12xlarge",
      "ml.c6id.16xlarge",
      "ml.c6id.24xlarge",
      "ml.c6id.32xlarge",
      "ml.r6id.large",
      "ml.r6id.xlarge",
      "ml.r6id.2xlarge",
      "ml.r6id.4xlarge",
      "ml.r6id.8xlarge",
      "ml.r6id.12xlarge",
      "ml.r6id.16xlarge",
      "ml.r6id.24xlarge",
      "ml.r6id.32xlarge",
    ]).annotate({
      description: "The instance type that the image version runs on.",
    }),
  ),
  SageMakerImageArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the SageMaker image that the image version belongs to.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
  ),
  SageMakerImageVersionArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the image version created on the instance.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_2,
    ),
  ),
  LifecycleConfigArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the Lifecycle Configuration to attach to the Resource.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_3),
  ),
}).annotate({ identifier: "ResourceSpec" });

const Tag = Schema.Struct({
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  AppName: Schema.String.annotate({
    description: "The name of the app.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_4,
  ),
  AppType: Schema.Literals([
    "JupyterServer",
    "KernelGateway",
    "RStudioServerPro",
    "RSessionGateway",
    "Canvas",
  ]).annotate({ description: "The type of app." }),
  DomainId: Schema.String.annotate({ description: "The domain ID." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
  ),
  ResourceSpec: Schema.optionalKey(ResourceSpec),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "A list of tags to apply to the app." })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50)),
  ),
  UserProfileName: Schema.String.annotate({
    description: "The user profile name.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_4,
  ),
  RecoveryMode: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the application is launched in recovery mode.",
    }),
  ),
});

export type AWSAppProps = typeof AWSAppPropsSchema.Type;

export const AWSAppResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "sagemaker",
  resource: "app",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["AppName"],
      ["AppType"],
      ["DomainId"],
      ["UserProfileName"],
      ["ResourceSpec"],
    ],
  },
  primaryIdentifier: [
    "/properties/AppName",
    "/properties/AppType",
    "/properties/DomainId",
    "/properties/UserProfileName",
  ],
});

export const AWSAppPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAppResourceSchema,
);

export type AWSAppOutputs = typeof AWSAppOutputsSchema.Type;

export const AWSAppOutputsSchema = Schema.Struct({
  AppArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the app.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_5,
    ),
  ),
  BuiltInLifecycleConfigArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The lifecycle configuration that runs before the default lifecycle configuration.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_3),
  ),
  AppName: Schema.String.annotate({
    description: "The name of the app.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_4,
  ),
  AppType: Schema.Literals([
    "JupyterServer",
    "KernelGateway",
    "RStudioServerPro",
    "RSessionGateway",
    "Canvas",
  ]).annotate({ description: "The type of app." }),
  DomainId: Schema.String.annotate({ description: "The domain ID." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
  ),
  UserProfileName: Schema.String.annotate({
    description: "The user profile name.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_4,
  ),
});

export type AWSAppRequest = typeof AWSAppRequestSchema.Type;

export const AWSAppRequestSchema = ResourceInputProperties;

/**
 * The AWSAppResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAppResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("app"),
});

/**
 * The AWSAppResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAppResource<Props = AWSAppProps> extends ResourceDeclaration<
  typeof AWSAppResourceTypeSchema.Type,
  Props
> {
  /**
   * The AppArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AppArn() {
    return this.readOutput(
      "AppArn",
      Schema.requiredKey(AWSAppOutputsSchema.fields.AppArn),
    );
  }
  /**
   * The BuiltInLifecycleConfigArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BuiltInLifecycleConfigArn() {
    return this.readOutput(
      "BuiltInLifecycleConfigArn",
      Schema.requiredKey(AWSAppOutputsSchema.fields.BuiltInLifecycleConfigArn),
    );
  }
  /**
   * The AppName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AppName() {
    return this.readOutput("AppName", AWSAppOutputsSchema.fields.AppName);
  }
  /**
   * The AppType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AppType() {
    return this.readOutput("AppType", AWSAppOutputsSchema.fields.AppType);
  }
  /**
   * The DomainId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainId() {
    return this.readOutput("DomainId", AWSAppOutputsSchema.fields.DomainId);
  }
  /**
   * The UserProfileName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UserProfileName() {
    return this.readOutput(
      "UserProfileName",
      AWSAppOutputsSchema.fields.UserProfileName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAppOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSAppOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAppDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAppDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSAppResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAppResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAppResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAppResource(fields);
}

/**
 * The AWSApp function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApp = Effect.fn("AWSApp")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAppProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAppPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSAppResourceTypeSchema, {
    propsSchema: AWSAppPropsSchema,
    requestSchema: AWSAppRequestSchema,
    outputsSchema: AWSAppOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSAppResource = createAWSAppDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
