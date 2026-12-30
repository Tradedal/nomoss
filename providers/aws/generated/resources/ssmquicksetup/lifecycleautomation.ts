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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9 +=@_\\/:.-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^\\S+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u"),
);

const AutomationParameters = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Array(Schema.String),
).annotate({
  description: "Parameters to be passed to the Automation Document",
  identifier: "AutomationParameters",
});

const TagsMap = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.Union([
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_2,
    ),
    ResourceOutputSchema(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        resourcePattern_2,
      ),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ identifier: "TagsMap" });

const TagsMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
).annotate({ identifier: "TagsMap_1" });

export type AWSLifecycleAutomationProps =
  typeof AWSLifecycleAutomationPropsSchema.Type;

export const AWSLifecycleAutomationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ssmquicksetup",
    resource: "lifecycleautomation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ResourceKey"]],
    },
    primaryIdentifier: ["/properties/AssociationId"],
  });

export const AWSLifecycleAutomationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AutomationDocument: Schema.String.annotate({
      description: "The name of the Automation document to execute",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(500),
      resourcePattern_3,
    ),
    AutomationParameters: AutomationParameters,
    ResourceKey: Schema.String.annotate({
      description:
        "A unique identifier used for generating a unique logical ID for the custom resource",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_4,
    ),
    Tags: Schema.optionalKey(TagsMap),
  }),
  AWSLifecycleAutomationResourceSchema,
);

export type AWSLifecycleAutomationOutputs =
  typeof AWSLifecycleAutomationOutputsSchema.Type;

export const AWSLifecycleAutomationOutputsSchema = Schema.Struct({
  AssociationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The id from the association that is returned when creating the association",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_4,
    ),
  ),
});

export type AWSLifecycleAutomationRequest =
  typeof AWSLifecycleAutomationRequestSchema.Type;

export const AWSLifecycleAutomationRequestSchema = Schema.Struct({
  AutomationDocument: Schema.String.annotate({
    description: "The name of the Automation document to execute",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(500),
    resourcePattern_3,
  ),
  AutomationParameters: AutomationParameters,
  ResourceKey: Schema.String.annotate({
    description:
      "A unique identifier used for generating a unique logical ID for the custom resource",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_4,
  ),
  Tags: Schema.optionalKey(TagsMap_1),
});

/**
 * The AWSLifecycleAutomationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLifecycleAutomationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ssmquicksetup"),
  resource: Schema.tag("lifecycleautomation"),
});

/**
 * The AWSLifecycleAutomationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLifecycleAutomationResource<
  Props = AWSLifecycleAutomationProps,
> extends ResourceDeclaration<
  typeof AWSLifecycleAutomationResourceTypeSchema.Type,
  Props
> {
  /**
   * The AssociationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssociationId() {
    return this.readOutput(
      "AssociationId",
      Schema.requiredKey(
        AWSLifecycleAutomationOutputsSchema.fields.AssociationId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLifecycleAutomationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSLifecycleAutomationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSLifecycleAutomationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLifecycleAutomationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLifecycleAutomationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLifecycleAutomationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLifecycleAutomationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLifecycleAutomationResource(fields);
}

/**
 * The AWSLifecycleAutomation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLifecycleAutomation = Effect.fn("AWSLifecycleAutomation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSLifecycleAutomationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSLifecycleAutomationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSLifecycleAutomationResourceTypeSchema,
      {
        propsSchema: AWSLifecycleAutomationPropsSchema,
        requestSchema: AWSLifecycleAutomationRequestSchema,
        outputsSchema: AWSLifecycleAutomationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSLifecycleAutomationResource =
      createAWSLifecycleAutomationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
