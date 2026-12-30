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

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const Action = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the extension action.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the extension Action.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  Uri: Schema.String.annotate({
    description: "The URI of the extension action.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  RoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the role for invoking the extension action.",
    }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
  ),
}).annotate({
  description: "An action for an extension to take at a specific action point.",
  identifier: "Action",
});

const Actions = Schema.Array(Action)
  .annotate({
    description:
      "A list of actions for an extension to take at a specific action point.",
  })
  .check(
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "Actions",
    }),
  );

const Parameter = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the extension Parameter.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  Dynamic: Schema.optionalKey(Schema.Boolean),
  Required: Schema.Boolean,
}).annotate({
  description: "A parameter for the extension to send to a specific action.",
  identifier: "Parameter",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({ description: "Name of the extension." }),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "Description of the extension." }),
  ),
  Actions: Schema.Record(Schema.String.check(resourcePattern_1), Actions),
  Parameters: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_1), Parameter),
  ),
  LatestVersionNumber: Schema.optionalKey(Schema.Int),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value tags to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSExtensionProps = typeof AWSExtensionPropsSchema.Type;

export const AWSExtensionResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "appconfig",
  resource: "extension",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSExtensionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSExtensionResourceSchema,
);

export type AWSExtensionOutputs = typeof AWSExtensionOutputsSchema.Type;

export const AWSExtensionOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
  VersionNumber: Schema.optionalKey(Schema.Int),
});

export type AWSExtensionRequest = typeof AWSExtensionRequestSchema.Type;

export const AWSExtensionRequestSchema = ResourceInputProperties;

/**
 * The AWSExtensionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSExtensionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appconfig"),
  resource: Schema.tag("extension"),
});

/**
 * The AWSExtensionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSExtensionResource<
  Props = AWSExtensionProps,
> extends ResourceDeclaration<
  typeof AWSExtensionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSExtensionOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSExtensionOutputsSchema.fields.Arn),
    );
  }
  /**
   * The VersionNumber getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VersionNumber() {
    return this.readOutput(
      "VersionNumber",
      Schema.requiredKey(AWSExtensionOutputsSchema.fields.VersionNumber),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSExtensionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSExtensionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSExtensionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSExtensionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSExtensionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSExtensionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSExtensionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSExtensionResource(fields);
}

/**
 * The AWSExtension function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSExtension = Effect.fn("AWSExtension")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSExtensionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSExtensionPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSExtensionResourceTypeSchema,
    {
      propsSchema: AWSExtensionPropsSchema,
      requestSchema: AWSExtensionRequestSchema,
      outputsSchema: AWSExtensionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSExtensionResource = createAWSExtensionDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
