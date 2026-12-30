// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const MaxAgeRule = Schema.Struct({
  DeleteSourceFromS3: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set to true to delete a version's source bundle from Amazon S3 when Elastic Beanstalk deletes the application version.",
    }),
  ),
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Specify true to apply the rule, or false to disable it.",
    }),
  ),
  MaxAgeInDays: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Specify the number of days to retain an application versions.",
    }).check(Schema.isInt()),
  ),
}).annotate({ identifier: "MaxAgeRule" });

const MaxCountRule = Schema.Struct({
  DeleteSourceFromS3: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set to true to delete a version's source bundle from Amazon S3 when Elastic Beanstalk deletes the application version.",
    }),
  ),
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Specify true to apply the rule, or false to disable it.",
    }),
  ),
  MaxCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Specify the maximum number of application versions to retain.",
    }).check(Schema.isInt()),
  ),
}).annotate({ identifier: "MaxCountRule" });

const ApplicationVersionLifecycleConfig = Schema.Struct({
  MaxAgeRule: Schema.optionalKey(MaxAgeRule),
  MaxCountRule: Schema.optionalKey(MaxCountRule),
}).annotate({ identifier: "ApplicationVersionLifecycleConfig" });

const ApplicationResourceLifecycleConfig = Schema.Struct({
  ServiceRole: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of an IAM service role that Elastic Beanstalk has permission to assume. The ServiceRole property is required the first time that you provide a ResourceLifecycleConfig for the application. After you provide it once, Elastic Beanstalk persists the Service Role with the application, and you don't need to specify it again. You can, however, specify it in subsequent updates to change the Service Role to another value.",
    }),
  ),
  VersionLifecycleConfig: Schema.optionalKey(ApplicationVersionLifecycleConfig),
}).annotate({ identifier: "ApplicationResourceLifecycleConfig" });

const ResourceInputProperties = Schema.Struct({
  ApplicationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A name for the Elastic Beanstalk application. If you don't specify a name, AWS CloudFormation generates a unique physical ID and uses that ID for the application name.",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Your description of the application.",
    }),
  ),
  ResourceLifecycleConfig: Schema.optionalKey(
    ApplicationResourceLifecycleConfig,
  ),
});

export type AWSApplicationProps = typeof AWSApplicationPropsSchema.Type;

export const AWSApplicationResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "elasticbeanstalk",
    resource: "application",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ApplicationName"]],
    },
    primaryIdentifier: ["/properties/ApplicationName"],
  },
);

export const AWSApplicationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSApplicationResourceSchema,
);

export type AWSApplicationOutputs = typeof AWSApplicationOutputsSchema.Type;

export const AWSApplicationOutputsSchema = Schema.Struct({
  ApplicationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A name for the Elastic Beanstalk application. If you don't specify a name, AWS CloudFormation generates a unique physical ID and uses that ID for the application name.",
    }),
  ),
});

export type AWSApplicationRequest = typeof AWSApplicationRequestSchema.Type;

export const AWSApplicationRequestSchema = ResourceInputProperties;

/**
 * The AWSApplicationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApplicationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("elasticbeanstalk"),
  resource: Schema.tag("application"),
});

/**
 * The AWSApplicationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApplicationResource<
  Props = AWSApplicationProps,
> extends ResourceDeclaration<
  typeof AWSApplicationResourceTypeSchema.Type,
  Props
> {
  /**
   * The ApplicationName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationName() {
    return this.readOutput(
      "ApplicationName",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.ApplicationName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSApplicationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSApplicationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSApplicationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApplicationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSApplicationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApplicationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApplicationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApplicationResource(fields);
}

/**
 * The AWSApplication function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApplication = Effect.fn("AWSApplication")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSApplicationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSApplicationPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSApplicationResourceTypeSchema,
    {
      propsSchema: AWSApplicationPropsSchema,
      requestSchema: AWSApplicationRequestSchema,
      outputsSchema: AWSApplicationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSApplicationResource = createAWSApplicationDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
