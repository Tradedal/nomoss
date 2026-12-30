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
    "^arn:[a-zA-Z0-9_\\-]+:aws-external-anthropic:[a-zA-Z0-9_\\-]+:[0-9]+:workspace\\/wrkspc_[A-Za-z0-9]+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^wrkspc_[A-Za-z0-9]+$", "u"),
);

const DataResidency = Schema.Struct({
  WorkspaceGeo: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Geographic region for workspace data storage. Immutable after creation. Defaults to 'us' if omitted.",
    }),
  ),
  DefaultInferenceGeo: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Default inference geo applied when requests omit the parameter. Defaults to 'global' if omitted. Must be a member of AllowedInferenceGeos unless AllowedInferenceGeos is omitted.",
    }),
  ),
  AllowedInferenceGeos: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "Permitted inference geo values. Omit to allow all geos (the service default of 'unrestricted'); otherwise list specific geos.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "Data residency configuration for the workspace. WorkspaceGeo is immutable after creation.",
  identifier: "DataResidency",
});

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
    description: "The name of the workspace.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(40)),
  DataResidency: Schema.optionalKey(DataResidency),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(200), Schema.isUnique()),
  ),
});

export type AWSWorkspaceProps = typeof AWSWorkspacePropsSchema.Type;

export const AWSWorkspaceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "awsexternalanthropic",
  resource: "workspace",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DataResidency"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSWorkspacePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSWorkspaceResourceSchema,
);

export type AWSWorkspaceOutputs = typeof AWSWorkspaceOutputsSchema.Type;

export const AWSWorkspaceOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the workspace." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the workspace was created.",
      format: "date-time",
    }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the workspace.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_2,
    ),
  ),
});

export type AWSWorkspaceRequest = typeof AWSWorkspaceRequestSchema.Type;

export const AWSWorkspaceRequestSchema = ResourceInputProperties;

/**
 * The AWSWorkspaceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWorkspaceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("awsexternalanthropic"),
  resource: Schema.tag("workspace"),
});

/**
 * The AWSWorkspaceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWorkspaceResource<
  Props = AWSWorkspaceProps,
> extends ResourceDeclaration<
  typeof AWSWorkspaceResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSWorkspaceOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSWorkspaceOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSWorkspaceOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWorkspaceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSWorkspaceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSWorkspaceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWorkspaceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWorkspaceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWorkspaceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWorkspaceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWorkspaceResource(fields);
}

/**
 * The AWSWorkspace function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWorkspace = Effect.fn("AWSWorkspace")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSWorkspaceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSWorkspacePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSWorkspaceResourceTypeSchema,
    {
      propsSchema: AWSWorkspacePropsSchema,
      requestSchema: AWSWorkspaceRequestSchema,
      outputsSchema: AWSWorkspaceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSWorkspaceResource = createAWSWorkspaceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
