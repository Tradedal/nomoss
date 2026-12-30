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
  new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/resource\\/.+$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9-]{1,128}$", "u"),
);

const LoggingConfig = Schema.Struct({
  LogGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon CloudWatch log group to which CloudFormation sends error logging information when invoking the type's handlers.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ),
  LogRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the role that CloudFormation should assume when sending log entries to CloudWatch logs.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
}).annotate({ identifier: "LoggingConfig" });

const ResourceInputProperties = Schema.Struct({
  ExecutionRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the IAM execution role to use to register the type. If your resource type calls AWS APIs in any of its handlers, you must create an IAM execution role that includes the necessary permissions to call those AWS APIs, and provision that execution role in your account. CloudFormation then assumes that execution role to provide your resource type with the appropriate credentials.",
    }),
  ),
  LoggingConfig: Schema.optionalKey(LoggingConfig),
  SchemaHandlerPackage: Schema.String.annotate({
    description:
      "A url to the S3 bucket containing the schema handler package that contains the schema, event handlers, and associated files for the type you want to register.\n\nFor information on generating a schema handler package for the type you want to register, see submit in the CloudFormation CLI User Guide.",
  }),
  TypeName: Schema.String.annotate({
    description:
      "The name of the type being registered.\n\nWe recommend that type names adhere to the following pattern: company_or_organization::service::type.",
  }).check(resourcePattern_2),
});

export type AWSResourceVersionProps = typeof AWSResourceVersionPropsSchema.Type;

export const AWSResourceVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloudformation",
    resource: "resourceversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ExecutionRoleArn"],
        ["LoggingConfig"],
        ["SchemaHandlerPackage"],
        ["TypeName"],
      ],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSResourceVersionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSResourceVersionResourceSchema,
);

export type AWSResourceVersionOutputs =
  typeof AWSResourceVersionOutputsSchema.Type;

export const AWSResourceVersionOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the type, here the ResourceVersion. This is used to uniquely identify a ResourceVersion resource",
    }).check(resourcePattern_3),
  ),
  IsDefaultVersion: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates if this type version is the current default version",
    }),
  ),
  ProvisioningType: Schema.optionalKey(
    Schema.Literals([
      "NON_PROVISIONABLE",
      "IMMUTABLE",
      "FULLY_MUTABLE",
    ]).annotate({
      description:
        "The provisioning behavior of the type. AWS CloudFormation determines the provisioning type during registration, based on the types of handlers in the schema handler package submitted.",
    }),
  ),
  Visibility: Schema.optionalKey(
    Schema.Literals(["PUBLIC", "PRIVATE"]).annotate({
      description:
        "The scope at which the type is visible and usable in CloudFormation operations.\n\nValid values include:\n\nPRIVATE: The type is only visible and usable within the account in which it is registered. Currently, AWS CloudFormation marks any types you register as PRIVATE.\n\nPUBLIC: The type is publically visible and usable within any Amazon account.",
    }),
  ),
  VersionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the version of the type represented by this resource instance.",
    }).check(resourcePattern_4),
  ),
  TypeArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the type without the versionID.",
    }).check(resourcePattern_3),
  ),
});

export type AWSResourceVersionRequest =
  typeof AWSResourceVersionRequestSchema.Type;

export const AWSResourceVersionRequestSchema = ResourceInputProperties;

/**
 * The AWSResourceVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSResourceVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudformation"),
  resource: Schema.tag("resourceversion"),
});

/**
 * The AWSResourceVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSResourceVersionResource<
  Props = AWSResourceVersionProps,
> extends ResourceDeclaration<
  typeof AWSResourceVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSResourceVersionOutputsSchema.fields.Arn),
    );
  }
  /**
   * The IsDefaultVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IsDefaultVersion() {
    return this.readOutput(
      "IsDefaultVersion",
      Schema.requiredKey(
        AWSResourceVersionOutputsSchema.fields.IsDefaultVersion,
      ),
    );
  }
  /**
   * The ProvisioningType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProvisioningType() {
    return this.readOutput(
      "ProvisioningType",
      Schema.requiredKey(
        AWSResourceVersionOutputsSchema.fields.ProvisioningType,
      ),
    );
  }
  /**
   * The Visibility getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Visibility() {
    return this.readOutput(
      "Visibility",
      Schema.requiredKey(AWSResourceVersionOutputsSchema.fields.Visibility),
    );
  }
  /**
   * The VersionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VersionId() {
    return this.readOutput(
      "VersionId",
      Schema.requiredKey(AWSResourceVersionOutputsSchema.fields.VersionId),
    );
  }
  /**
   * The TypeArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TypeArn() {
    return this.readOutput(
      "TypeArn",
      Schema.requiredKey(AWSResourceVersionOutputsSchema.fields.TypeArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSResourceVersionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSResourceVersionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSResourceVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSResourceVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSResourceVersionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResourceVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSResourceVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSResourceVersionResource(fields);
}

/**
 * The AWSResourceVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSResourceVersion = Effect.fn("AWSResourceVersion")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSResourceVersionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSResourceVersionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSResourceVersionResourceTypeSchema,
      {
        propsSchema: AWSResourceVersionPropsSchema,
        requestSchema: AWSResourceVersionRequestSchema,
        outputsSchema: AWSResourceVersionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSResourceVersionResource =
      createAWSResourceVersionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
