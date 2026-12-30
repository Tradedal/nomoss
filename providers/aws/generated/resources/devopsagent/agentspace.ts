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
  new globalThis.RegExp("^[a-zA-Z]{2,3}(-[a-zA-Z0-9]{2,8})*$", "u"),
);

const IamAuthConfiguration = Schema.Struct({
  OperatorAppRoleArn: Schema.String,
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
}).annotate({ identifier: "IamAuthConfiguration" });

const IdcAuthConfiguration = Schema.Struct({
  OperatorAppRoleArn: Schema.String,
  IdcInstanceArn: Schema.String,
  IdcApplicationArn: Schema.optionalKey(Schema.String),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
}).annotate({ identifier: "IdcAuthConfiguration" });

const OperatorApp = Schema.Struct({
  Iam: Schema.optionalKey(IamAuthConfiguration),
  Idc: Schema.optionalKey(IdcAuthConfiguration),
}).annotate({ identifier: "OperatorApp" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key name of the tag.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "The value for the tag.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the AgentSpace.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the AgentSpace.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1000)),
  ),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the KMS key to use for encryption.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  Locale: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The locale for the AgentSpace, which determines the language used in agent responses.",
    }).check(
      Schema.isMinCodePoints(2),
      Schema.isMaxCodePoints(35),
      resourcePattern_1,
    ),
  ),
  OperatorApp: Schema.optionalKey(OperatorApp),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSAgentSpaceProps = typeof AWSAgentSpacePropsSchema.Type;

export const AWSAgentSpaceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "devopsagent",
  resource: "agentspace",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["KmsKeyArn"]],
  },
  primaryIdentifier: ["/properties/AgentSpaceId"],
});

export const AWSAgentSpacePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAgentSpaceResourceSchema,
);

export type AWSAgentSpaceOutputs = typeof AWSAgentSpaceOutputsSchema.Type;

export const AWSAgentSpaceOutputsSchema = Schema.Struct({
  AgentSpaceId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the AgentSpace",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the resource was created.",
      format: "date-time",
    }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the resource was last updated.",
      format: "date-time",
    }),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the AgentSpace.",
    }),
  ),
});

export type AWSAgentSpaceRequest = typeof AWSAgentSpaceRequestSchema.Type;

export const AWSAgentSpaceRequestSchema = ResourceInputProperties;

/**
 * The AWSAgentSpaceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAgentSpaceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("devopsagent"),
  resource: Schema.tag("agentspace"),
});

/**
 * The AWSAgentSpaceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAgentSpaceResource<
  Props = AWSAgentSpaceProps,
> extends ResourceDeclaration<
  typeof AWSAgentSpaceResourceTypeSchema.Type,
  Props
> {
  /**
   * The AgentSpaceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AgentSpaceId() {
    return this.readOutput(
      "AgentSpaceId",
      Schema.requiredKey(AWSAgentSpaceOutputsSchema.fields.AgentSpaceId),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSAgentSpaceOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSAgentSpaceOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSAgentSpaceOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAgentSpaceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAgentSpaceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAgentSpaceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAgentSpaceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAgentSpaceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAgentSpaceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAgentSpaceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAgentSpaceResource(fields);
}

/**
 * The AWSAgentSpace function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAgentSpace = Effect.fn("AWSAgentSpace")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAgentSpaceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAgentSpacePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAgentSpaceResourceTypeSchema,
    {
      propsSchema: AWSAgentSpacePropsSchema,
      requestSchema: AWSAgentSpaceRequestSchema,
      outputsSchema: AWSAgentSpaceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAgentSpaceResource = createAWSAgentSpaceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
