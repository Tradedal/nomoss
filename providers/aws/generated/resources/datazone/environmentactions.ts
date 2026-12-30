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
  new globalThis.RegExp("^dzd[-_][a-zA-Z0-9_-]{1,36}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9_-]{1,36}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]{1,36}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[\\w -]+$", "u"),
);

const EnvironmentActionURI = Schema.String.annotate({
  description:
    "The URI of the console link specified as part of the environment action.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "EnvironmentActionURI",
  }),
);

const AwsConsoleLinkParameters = Schema.Struct({
  Uri: Schema.optionalKey(EnvironmentActionURI),
}).annotate({
  description:
    "The parameters of the console link specified as part of the environment action",
  identifier: "AwsConsoleLinkParameters",
});

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the Amazon DataZone environment action.",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
  DomainIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier of the Amazon DataZone domain in which the environment would be created.",
    }).check(resourcePattern_1),
  ),
  EnvironmentIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier of the Amazon DataZone environment in which the action is taking place",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(36),
      resourcePattern_2,
    ),
  ),
  Identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the Amazon DataZone environment action.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(36),
      resourcePattern_3,
    ),
  ),
  Name: Schema.String.annotate({
    description: "The name of the environment action.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_4,
  ),
  Parameters: Schema.optionalKey(AwsConsoleLinkParameters),
});

export type AWSEnvironmentActionsProps =
  typeof AWSEnvironmentActionsPropsSchema.Type;

export const AWSEnvironmentActionsResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "datazone",
    resource: "environmentactions",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DomainIdentifier"], ["EnvironmentIdentifier"]],
    },
    primaryIdentifier: [
      "/properties/DomainId",
      "/properties/EnvironmentId",
      "/properties/Id",
    ],
  });

export const AWSEnvironmentActionsPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSEnvironmentActionsResourceSchema,
);

export type AWSEnvironmentActionsOutputs =
  typeof AWSEnvironmentActionsOutputsSchema.Type;

export const AWSEnvironmentActionsOutputsSchema = Schema.Struct({
  DomainId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier of the Amazon DataZone domain in which the environment is created.",
    }).check(resourcePattern_1),
  ),
  EnvironmentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier of the Amazon DataZone environment in which the action is taking place",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(36),
      resourcePattern_2,
    ),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the Amazon DataZone environment action.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(36),
      resourcePattern_3,
    ),
  ),
});

export type AWSEnvironmentActionsRequest =
  typeof AWSEnvironmentActionsRequestSchema.Type;

export const AWSEnvironmentActionsRequestSchema = ResourceInputProperties;

/**
 * The AWSEnvironmentActionsResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEnvironmentActionsResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("datazone"),
  resource: Schema.tag("environmentactions"),
});

/**
 * The AWSEnvironmentActionsResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEnvironmentActionsResource<
  Props = AWSEnvironmentActionsProps,
> extends ResourceDeclaration<
  typeof AWSEnvironmentActionsResourceTypeSchema.Type,
  Props
> {
  /**
   * The DomainId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainId() {
    return this.readOutput(
      "DomainId",
      Schema.requiredKey(AWSEnvironmentActionsOutputsSchema.fields.DomainId),
    );
  }
  /**
   * The EnvironmentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EnvironmentId() {
    return this.readOutput(
      "EnvironmentId",
      Schema.requiredKey(
        AWSEnvironmentActionsOutputsSchema.fields.EnvironmentId,
      ),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSEnvironmentActionsOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEnvironmentActionsOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSEnvironmentActionsOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSEnvironmentActionsDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEnvironmentActionsDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEnvironmentActionsResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEnvironmentActionsResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEnvironmentActionsResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEnvironmentActionsResource(fields);
}

/**
 * The AWSEnvironmentActions function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEnvironmentActions = Effect.fn("AWSEnvironmentActions")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSEnvironmentActionsProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSEnvironmentActionsPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSEnvironmentActionsResourceTypeSchema,
      {
        propsSchema: AWSEnvironmentActionsPropsSchema,
        requestSchema: AWSEnvironmentActionsRequestSchema,
        outputsSchema: AWSEnvironmentActionsOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSEnvironmentActionsResource =
      createAWSEnvironmentActionsDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
