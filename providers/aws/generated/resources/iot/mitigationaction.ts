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
  new globalThis.RegExp("[a-zA-Z0-9:_-]+", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The tag's key." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Value: Schema.String.annotate({ description: "The tag's value." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const AddThingsToThingGroupParams = Schema.Struct({
  OverrideDynamicGroups: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies if this mitigation action can move the things that triggered the mitigation action out of one or more dynamic thing groups.",
    }),
  ),
  ThingGroupNames: Schema.Array(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  )
    .annotate({
      description:
        "The list of groups to which you want to add the things that triggered the mitigation action.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(10), Schema.isUnique()),
}).annotate({
  description:
    "Parameters to define a mitigation action that moves devices associated with a certificate to one or more specified thing groups, typically for quarantine.",
  identifier: "AddThingsToThingGroupParams",
});

const EnableIoTLoggingParams = Schema.Struct({
  LogLevel: Schema.Literals([
    "DEBUG",
    "INFO",
    "ERROR",
    "WARN",
    "UNSET_VALUE",
  ]).annotate({
    description: " Specifies which types of information are logged.",
  }),
  RoleArnForLogging: Schema.String.annotate({
    description: " The ARN of the IAM role used for logging.",
  }).check(Schema.isMinCodePoints(11), Schema.isMaxCodePoints(2048)),
}).annotate({
  description:
    "Parameters to define a mitigation action that enables AWS IoT logging at a specified level of detail.",
  identifier: "EnableIoTLoggingParams",
});

const PublishFindingToSnsParams = Schema.Struct({
  TopicArn: Schema.String.annotate({
    description:
      "The ARN of the topic to which you want to publish the findings.",
  }).check(Schema.isMinCodePoints(11), Schema.isMaxCodePoints(2048)),
}).annotate({
  description:
    "Parameters, to define a mitigation action that publishes findings to Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.",
  identifier: "PublishFindingToSnsParams",
});

const ReplaceDefaultPolicyVersionParams = Schema.Struct({
  TemplateName: Schema.Literals(["BLANK_POLICY", "UNSET_VALUE"]),
}).annotate({
  description:
    "Parameters to define a mitigation action that adds a blank policy to restrict permissions.",
  identifier: "ReplaceDefaultPolicyVersionParams",
});

const UpdateCACertificateParams = Schema.Struct({
  Action: Schema.Literals(["DEACTIVATE", "UNSET_VALUE"]),
}).annotate({
  description:
    "Parameters to define a mitigation action that changes the state of the CA certificate to inactive.",
  identifier: "UpdateCACertificateParams",
});

const UpdateDeviceCertificateParams = Schema.Struct({
  Action: Schema.Literals(["DEACTIVATE", "UNSET_VALUE"]),
}).annotate({
  description:
    "Parameters to define a mitigation action that changes the state of the device certificate to inactive.",
  identifier: "UpdateDeviceCertificateParams",
});

const ActionParams = Schema.Struct({
  AddThingsToThingGroupParams: Schema.optionalKey(AddThingsToThingGroupParams),
  EnableIoTLoggingParams: Schema.optionalKey(EnableIoTLoggingParams),
  PublishFindingToSnsParams: Schema.optionalKey(PublishFindingToSnsParams),
  ReplaceDefaultPolicyVersionParams: Schema.optionalKey(
    ReplaceDefaultPolicyVersionParams,
  ),
  UpdateCACertificateParams: Schema.optionalKey(UpdateCACertificateParams),
  UpdateDeviceCertificateParams: Schema.optionalKey(
    UpdateDeviceCertificateParams,
  ),
}).annotate({
  description:
    "The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).",
  identifier: "ActionParams",
});

const ResourceInputProperties = Schema.Struct({
  ActionName: Schema.optionalKey(
    Schema.String.annotate({
      description: "A unique identifier for the mitigation action.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
  ),
  RoleArn: Schema.String,
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
  ActionParams: ActionParams,
});

export type AWSMitigationActionProps =
  typeof AWSMitigationActionPropsSchema.Type;

export const AWSMitigationActionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iot",
    resource: "mitigationaction",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ActionName"]],
    },
    primaryIdentifier: ["/properties/ActionName"],
  });

export const AWSMitigationActionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMitigationActionResourceSchema,
);

export type AWSMitigationActionOutputs =
  typeof AWSMitigationActionOutputsSchema.Type;

export const AWSMitigationActionOutputsSchema = Schema.Struct({
  MitigationActionArn: Schema.optionalKey(Schema.String),
  MitigationActionId: Schema.optionalKey(Schema.String),
  ActionName: Schema.optionalKey(
    Schema.String.annotate({
      description: "A unique identifier for the mitigation action.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
  ),
});

export type AWSMitigationActionRequest =
  typeof AWSMitigationActionRequestSchema.Type;

export const AWSMitigationActionRequestSchema = ResourceInputProperties;

/**
 * The AWSMitigationActionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMitigationActionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iot"),
  resource: Schema.tag("mitigationaction"),
});

/**
 * The AWSMitigationActionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMitigationActionResource<
  Props = AWSMitigationActionProps,
> extends ResourceDeclaration<
  typeof AWSMitigationActionResourceTypeSchema.Type,
  Props
> {
  /**
   * The MitigationActionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MitigationActionArn() {
    return this.readOutput(
      "MitigationActionArn",
      Schema.requiredKey(
        AWSMitigationActionOutputsSchema.fields.MitigationActionArn,
      ),
    );
  }
  /**
   * The MitigationActionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MitigationActionId() {
    return this.readOutput(
      "MitigationActionId",
      Schema.requiredKey(
        AWSMitigationActionOutputsSchema.fields.MitigationActionId,
      ),
    );
  }
  /**
   * The ActionName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ActionName() {
    return this.readOutput(
      "ActionName",
      Schema.requiredKey(AWSMitigationActionOutputsSchema.fields.ActionName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMitigationActionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSMitigationActionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSMitigationActionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMitigationActionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMitigationActionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMitigationActionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMitigationActionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMitigationActionResource(fields);
}

/**
 * The AWSMitigationAction function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMitigationAction = Effect.fn("AWSMitigationAction")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSMitigationActionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSMitigationActionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSMitigationActionResourceTypeSchema,
      {
        propsSchema: AWSMitigationActionPropsSchema,
        requestSchema: AWSMitigationActionRequestSchema,
        outputsSchema: AWSMitigationActionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSMitigationActionResource =
      createAWSMitigationActionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
