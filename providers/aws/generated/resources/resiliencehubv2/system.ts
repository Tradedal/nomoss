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
  new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9_\\-]{1,59}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^((arn:aws(-[^:]+)?:kms:[a-zA-Z0-9-]*:[0-9]{12}:((key\\/[a-zA-Z0-9-]{36})|(alias\\/[a-zA-Z0-9-_/]+)))|([a-zA-Z0-9-]{36})|(alias\\/[a-zA-Z0-9-_/]+))$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:([a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-[0-9]):[0-9]{12}:[A-Za-z0-9/][A-Za-z0-9:_/+.-]{0,1023}$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^\\S{1,255}$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The tag key." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Value: Schema.String.annotate({ description: "The tag value." }).check(
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the system.",
  }).check(resourcePattern_1),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the system.",
    }).check(Schema.isMaxCodePoints(500)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "Tags assigned to the system." })
      .check(Schema.isMaxLength(50)),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The KMS key ID for encrypting system data.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
  SharingEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the system is enabled to be shared with other members of the Organization. Only applicable if the system owner is a management account or delegated admin.",
    }),
  ),
});

export type AWSSystemProps = typeof AWSSystemPropsSchema.Type;

export const AWSSystemResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "resiliencehubv2",
  resource: "system",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["KmsKeyId"]],
  },
  primaryIdentifier: ["/properties/SystemArn"],
});

export const AWSSystemPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSystemResourceSchema,
);

export type AWSSystemOutputs = typeof AWSSystemOutputsSchema.Type;

export const AWSSystemOutputsSchema = Schema.Struct({
  SystemArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the system." }).check(
      resourcePattern_3,
    ),
  ),
  SystemId: Schema.optionalKey(
    Schema.String.annotate({ description: "The system ID." }).check(
      resourcePattern_4,
    ),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the system was created.",
      format: "date-time",
    }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the system was last updated.",
      format: "date-time",
    }),
  ),
});

export type AWSSystemRequest = typeof AWSSystemRequestSchema.Type;

export const AWSSystemRequestSchema = ResourceInputProperties;

/**
 * The AWSSystemResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSystemResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("resiliencehubv2"),
  resource: Schema.tag("system"),
});

/**
 * The AWSSystemResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSystemResource<
  Props = AWSSystemProps,
> extends ResourceDeclaration<typeof AWSSystemResourceTypeSchema.Type, Props> {
  /**
   * The SystemArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SystemArn() {
    return this.readOutput(
      "SystemArn",
      Schema.requiredKey(AWSSystemOutputsSchema.fields.SystemArn),
    );
  }
  /**
   * The SystemId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SystemId() {
    return this.readOutput(
      "SystemId",
      Schema.requiredKey(AWSSystemOutputsSchema.fields.SystemId),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSSystemOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSSystemOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSystemOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSSystemOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSystemDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSystemDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSSystemResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSystemResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSystemResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSystemResource(fields);
}

/**
 * The AWSSystem function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSystem = Effect.fn("AWSSystem")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSystemProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSSystemPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSystemResourceTypeSchema,
    {
      propsSchema: AWSSystemPropsSchema,
      requestSchema: AWSSystemRequestSchema,
      outputsSchema: AWSSystemOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSystemResource = createAWSSystemDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
