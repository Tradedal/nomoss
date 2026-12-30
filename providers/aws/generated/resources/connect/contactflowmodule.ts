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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(".*\\S.*", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/flow-module\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is maximum of 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({ description: "One or more tags." })
  .check(Schema.isMaxLength(50), Schema.isUnique());

const Enabled = Schema.Boolean.annotate({
  description:
    "Specifies whether the flow module resource is enabled for external invocation",
  identifier: "Enabled",
});

const ResourceInputProperties = Schema.Struct({
  Enabled: Schema.optionalKey(Enabled),
}).annotate({
  description:
    "Defines the external invocation configuration of the flow module resource",
});

export type AWSContactFlowModuleProps =
  typeof AWSContactFlowModulePropsSchema.Type;

export const AWSContactFlowModuleResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "connect",
    resource: "contactflowmodule",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/ContactFlowModuleArn"],
  });

export const AWSContactFlowModulePropsSchema = annotateResourceSchema(
  Schema.Struct({
    InstanceArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("connect"),
            resource: Schema.Literal("instance"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The identifier of the Amazon Connect instance (ARN).",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        resourcePattern_1,
      ),
    ]),
    Name: Schema.String.annotate({
      description: "The name of the contact flow module.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(127),
      resourcePattern_2,
    ),
    Content: Schema.String.annotate({
      description: "The content of the contact flow module in JSON format.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256000)),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the contact flow module.",
      }).check(Schema.isMaxCodePoints(500), resourcePattern_2),
    ),
    State: Schema.optionalKey(
      Schema.String.annotate({
        description: "The state of the contact flow module.",
      }).check(Schema.isMaxCodePoints(500)),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
    Settings: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The schema of the settings for contact flow module in JSON Schema V4 format.",
      }).check(Schema.isMaxCodePoints(256000)),
    ),
    ExternalInvocationConfiguration: Schema.optionalKey(
      ResourceInputProperties,
    ),
  }),
  AWSContactFlowModuleResourceSchema,
);

export type AWSContactFlowModuleOutputs =
  typeof AWSContactFlowModuleOutputsSchema.Type;

export const AWSContactFlowModuleOutputsSchema = Schema.Struct({
  ContactFlowModuleArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier of the contact flow module (ARN).",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_3,
    ),
  ),
  Status: Schema.optionalKey(
    Schema.String.annotate({
      description: "The status of the contact flow module.",
    }).check(Schema.isMaxCodePoints(500)),
  ),
});

export type AWSContactFlowModuleRequest =
  typeof AWSContactFlowModuleRequestSchema.Type;

export const AWSContactFlowModuleRequestSchema = Schema.Struct({
  InstanceArn: Schema.String.annotate({
    description: "The identifier of the Amazon Connect instance (ARN).",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  Name: Schema.String.annotate({
    description: "The name of the contact flow module.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(127),
    resourcePattern_2,
  ),
  Content: Schema.String.annotate({
    description: "The content of the contact flow module in JSON format.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256000)),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the contact flow module.",
    }).check(Schema.isMaxCodePoints(500), resourcePattern_2),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({
      description: "The state of the contact flow module.",
    }).check(Schema.isMaxCodePoints(500)),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
  Settings: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The schema of the settings for contact flow module in JSON Schema V4 format.",
    }).check(Schema.isMaxCodePoints(256000)),
  ),
  ExternalInvocationConfiguration: Schema.optionalKey(ResourceInputProperties),
});

/**
 * The AWSContactFlowModuleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSContactFlowModuleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("contactflowmodule"),
});

/**
 * The AWSContactFlowModuleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSContactFlowModuleResource<
  Props = AWSContactFlowModuleProps,
> extends ResourceDeclaration<
  typeof AWSContactFlowModuleResourceTypeSchema.Type,
  Props
> {
  /**
   * The ContactFlowModuleArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ContactFlowModuleArn() {
    return this.readOutput(
      "ContactFlowModuleArn",
      Schema.requiredKey(
        AWSContactFlowModuleOutputsSchema.fields.ContactFlowModuleArn,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSContactFlowModuleOutputsSchema.fields.Status),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSContactFlowModuleOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSContactFlowModuleOutputsSchema.fields, name);
  }
}

/**
 * The createAWSContactFlowModuleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSContactFlowModuleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSContactFlowModuleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSContactFlowModuleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSContactFlowModuleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSContactFlowModuleResource(fields);
}

/**
 * The AWSContactFlowModule function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSContactFlowModule = Effect.fn("AWSContactFlowModule")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSContactFlowModuleProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSContactFlowModulePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSContactFlowModuleResourceTypeSchema,
      {
        propsSchema: AWSContactFlowModulePropsSchema,
        requestSchema: AWSContactFlowModuleRequestSchema,
        outputsSchema: AWSContactFlowModuleOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSContactFlowModuleResource =
      createAWSContactFlowModuleDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
