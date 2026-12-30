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
  new globalThis.RegExp("[0-9a-zA-Z-]{1,40}", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}",
    "u",
  ),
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
  PublisherId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The reserved publisher id for this type, or the publisher id assigned by CloudFormation for publishing in this region.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(40),
      resourcePattern_2,
    ),
  ),
  LoggingConfig: Schema.optionalKey(LoggingConfig),
  PublicTypeArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Number (ARN) assigned to the public extension upon publication",
    }).check(Schema.isMaxCodePoints(1024), resourcePattern_3),
  ),
  AutoUpdate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to automatically update the extension in this account and region when a new minor version is published by the extension publisher. Major versions released by the publisher must be manually updated.",
    }),
  ),
  TypeNameAlias: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An alias to assign to the public extension in this account and region. If you specify an alias for the extension, you must then use the alias to refer to the extension in your templates.",
    }).check(
      Schema.isMinCodePoints(10),
      Schema.isMaxCodePoints(204),
      resourcePattern_4,
    ),
  ),
  VersionBump: Schema.optionalKey(
    Schema.Literals(["MAJOR", "MINOR"]).annotate({
      description:
        "Manually updates a previously-enabled type to a new major or minor version, if available. You can also use this parameter to update the value of AutoUpdateEnabled",
    }),
  ),
  MajorVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Major Version of the type you want to enable",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(100000)),
  ),
  TypeName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the type being registered.\n\nWe recommend that type names adhere to the following pattern: company_or_organization::service::type.",
    }).check(resourcePattern_4),
  ),
  Type: Schema.optionalKey(
    Schema.Literals(["RESOURCE", "MODULE", "HOOK"]).annotate({
      description: "The kind of extension",
    }),
  ),
});

export type AWSTypeActivationProps = typeof AWSTypeActivationPropsSchema.Type;

export const AWSTypeActivationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloudformation",
    resource: "typeactivation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["LoggingConfig"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSTypeActivationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTypeActivationResourceSchema,
);

export type AWSTypeActivationOutputs =
  typeof AWSTypeActivationOutputsSchema.Type;

export const AWSTypeActivationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the extension.",
    }).check(resourcePattern_3),
  ),
});

export type AWSTypeActivationRequest =
  typeof AWSTypeActivationRequestSchema.Type;

export const AWSTypeActivationRequestSchema = ResourceInputProperties;

/**
 * The AWSTypeActivationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTypeActivationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudformation"),
  resource: Schema.tag("typeactivation"),
});

/**
 * The AWSTypeActivationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTypeActivationResource<
  Props = AWSTypeActivationProps,
> extends ResourceDeclaration<
  typeof AWSTypeActivationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSTypeActivationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTypeActivationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSTypeActivationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTypeActivationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTypeActivationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTypeActivationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTypeActivationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTypeActivationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTypeActivationResource(fields);
}

/**
 * The AWSTypeActivation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTypeActivation = Effect.fn("AWSTypeActivation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSTypeActivationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSTypeActivationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSTypeActivationResourceTypeSchema,
      {
        propsSchema: AWSTypeActivationPropsSchema,
        requestSchema: AWSTypeActivationRequestSchema,
        outputsSchema: AWSTypeActivationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSTypeActivationResource =
      createAWSTypeActivationDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
