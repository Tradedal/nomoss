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
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/agent-state\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("[a-z]{2}(-[a-z]+){1,2}(-[0-9])?", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  InstanceArn: Schema.String.annotate({
    description: "The identifier of the Amazon Connect instance.",
  }).check(resourcePattern_2),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the status.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(250)),
  ),
  Name: Schema.String.annotate({
    description: "The name of the status.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  DisplayOrder: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The display order of the status.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(50),
    ),
  ),
  State: Schema.Literals(["ENABLED", "DISABLED"]).annotate({
    description: "The state of the status.",
  }),
  Type: Schema.optionalKey(
    Schema.Literals(["ROUTABLE", "CUSTOM", "OFFLINE"]).annotate({
      description: "The type of agent status.",
    }),
  ),
  ResetOrderNumber: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "A number indicating the reset order of the agent status.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSAgentStatusProps = typeof AWSAgentStatusPropsSchema.Type;

export const AWSAgentStatusResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "connect",
    resource: "agentstatus",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/AgentStatusArn"],
  },
);

export const AWSAgentStatusPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAgentStatusResourceSchema,
);

export type AWSAgentStatusOutputs = typeof AWSAgentStatusOutputsSchema.Type;

export const AWSAgentStatusOutputsSchema = Schema.Struct({
  AgentStatusArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the agent status.",
    }).check(resourcePattern_3),
  ),
  LastModifiedRegion: Schema.optionalKey(
    Schema.String.annotate({ description: "Last modified region." }).check(
      resourcePattern_4,
    ),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.Number.annotate({ description: "Last modified time." }).check(
      Schema.isFinite(),
    ),
  ),
});

export type AWSAgentStatusRequest = typeof AWSAgentStatusRequestSchema.Type;

export const AWSAgentStatusRequestSchema = ResourceInputProperties;

/**
 * The AWSAgentStatusResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAgentStatusResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("agentstatus"),
});

/**
 * The AWSAgentStatusResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAgentStatusResource<
  Props = AWSAgentStatusProps,
> extends ResourceDeclaration<
  typeof AWSAgentStatusResourceTypeSchema.Type,
  Props
> {
  /**
   * The AgentStatusArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AgentStatusArn() {
    return this.readOutput(
      "AgentStatusArn",
      Schema.requiredKey(AWSAgentStatusOutputsSchema.fields.AgentStatusArn),
    );
  }
  /**
   * The LastModifiedRegion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedRegion() {
    return this.readOutput(
      "LastModifiedRegion",
      Schema.requiredKey(AWSAgentStatusOutputsSchema.fields.LastModifiedRegion),
    );
  }
  /**
   * The LastModifiedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime() {
    return this.readOutput(
      "LastModifiedTime",
      Schema.requiredKey(AWSAgentStatusOutputsSchema.fields.LastModifiedTime),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAgentStatusOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAgentStatusOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAgentStatusDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAgentStatusDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAgentStatusResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAgentStatusResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAgentStatusResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAgentStatusResource(fields);
}

/**
 * The AWSAgentStatus function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAgentStatus = Effect.fn("AWSAgentStatus")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAgentStatusProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAgentStatusPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAgentStatusResourceTypeSchema,
    {
      propsSchema: AWSAgentStatusPropsSchema,
      requestSchema: AWSAgentStatusRequestSchema,
      outputsSchema: AWSAgentStatusOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAgentStatusResource = createAWSAgentStatusDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
