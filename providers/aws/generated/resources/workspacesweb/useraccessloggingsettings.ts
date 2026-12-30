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
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:[\\w+=/,.@-]+:kinesis:[a-zA-Z0-9\\-]*:[a-zA-Z0-9]{1,12}:stream\\/.+",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[\\w+=\\/,.@-]+:[a-zA-Z0-9\\-]+:[a-zA-Z0-9\\-]*:[a-zA-Z0-9]{1,12}:[a-zA-Z]+(\\/[a-fA-F0-9\\-]{36})+$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_1),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  KinesisStreamArn: Schema.String.annotate({
    description: "Kinesis stream ARN to which log events are published.",
  }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_2,
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
});

export type AWSUserAccessLoggingSettingsProps =
  typeof AWSUserAccessLoggingSettingsPropsSchema.Type;

export const AWSUserAccessLoggingSettingsResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "workspacesweb",
    resource: "useraccessloggingsettings",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/UserAccessLoggingSettingsArn"],
  });

export const AWSUserAccessLoggingSettingsPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSUserAccessLoggingSettingsResourceSchema,
);

export type AWSUserAccessLoggingSettingsOutputs =
  typeof AWSUserAccessLoggingSettingsOutputsSchema.Type;

export const AWSUserAccessLoggingSettingsOutputsSchema = Schema.Struct({
  AssociatedPortalArns: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_3,
      ),
    ),
  ),
  UserAccessLoggingSettingsArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
});

export type AWSUserAccessLoggingSettingsRequest =
  typeof AWSUserAccessLoggingSettingsRequestSchema.Type;

export const AWSUserAccessLoggingSettingsRequestSchema =
  ResourceInputProperties;

/**
 * The AWSUserAccessLoggingSettingsResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSUserAccessLoggingSettingsResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("workspacesweb"),
  resource: Schema.tag("useraccessloggingsettings"),
});

/**
 * The AWSUserAccessLoggingSettingsResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSUserAccessLoggingSettingsResource<
  Props = AWSUserAccessLoggingSettingsProps,
> extends ResourceDeclaration<
  typeof AWSUserAccessLoggingSettingsResourceTypeSchema.Type,
  Props
> {
  /**
   * The AssociatedPortalArns getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssociatedPortalArns() {
    return this.readOutput(
      "AssociatedPortalArns",
      Schema.requiredKey(
        AWSUserAccessLoggingSettingsOutputsSchema.fields.AssociatedPortalArns,
      ),
    );
  }
  /**
   * The UserAccessLoggingSettingsArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UserAccessLoggingSettingsArn() {
    return this.readOutput(
      "UserAccessLoggingSettingsArn",
      Schema.requiredKey(
        AWSUserAccessLoggingSettingsOutputsSchema.fields
          .UserAccessLoggingSettingsArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSUserAccessLoggingSettingsOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSUserAccessLoggingSettingsOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSUserAccessLoggingSettingsDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSUserAccessLoggingSettingsDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSUserAccessLoggingSettingsResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserAccessLoggingSettingsResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSUserAccessLoggingSettingsResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSUserAccessLoggingSettingsResource(fields);
}

/**
 * The AWSUserAccessLoggingSettings function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSUserAccessLoggingSettings = Effect.fn(
  "AWSUserAccessLoggingSettings",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSUserAccessLoggingSettingsProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSUserAccessLoggingSettingsPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSUserAccessLoggingSettingsResourceTypeSchema,
    {
      propsSchema: AWSUserAccessLoggingSettingsPropsSchema,
      requestSchema: AWSUserAccessLoggingSettingsRequestSchema,
      outputsSchema: AWSUserAccessLoggingSettingsOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSUserAccessLoggingSettingsResource =
    createAWSUserAccessLoggingSettingsDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
