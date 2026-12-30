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
  new globalThis.RegExp("^[a-z]{2}(-[a-z]{1,10}){1,2}-[1-9]$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const ResourceInputProperties = Schema.Struct({
  AccountColor: Schema.optionalKey(
    Schema.Literals([
      "none",
      "pink",
      "purple",
      "darkBlue",
      "lightBlue",
      "teal",
      "green",
      "yellow",
      "orange",
      "red",
    ]).annotate({
      description:
        "The color theme assigned to the account for visual identification in the AWS Console.",
    }),
  ),
  VisibleServices: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
    )
      .annotate({
        description:
          "A list of AWS service identifiers visible to the account in the AWS Console.",
      })
      .check(Schema.isMaxLength(500), Schema.isUnique()),
  ),
  VisibleRegions: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_1))
      .annotate({
        description:
          "A list of AWS region identifiers visible to the account in the AWS Console.",
      })
      .check(Schema.isMaxLength(100), Schema.isUnique()),
  ),
});

export type AWSAccountCustomizationProps =
  typeof AWSAccountCustomizationPropsSchema.Type;

export const AWSAccountCustomizationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "uxc",
    resource: "accountcustomization",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/AccountId"],
  });

export const AWSAccountCustomizationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAccountCustomizationResourceSchema,
);

export type AWSAccountCustomizationOutputs =
  typeof AWSAccountCustomizationOutputsSchema.Type;

export const AWSAccountCustomizationOutputsSchema = Schema.Struct({
  AccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS account ID that this customization belongs to. This is automatically determined from the caller's identity.",
    }).check(resourcePattern_2),
  ),
});

export type AWSAccountCustomizationRequest =
  typeof AWSAccountCustomizationRequestSchema.Type;

export const AWSAccountCustomizationRequestSchema = ResourceInputProperties;

/**
 * The AWSAccountCustomizationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAccountCustomizationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("uxc"),
  resource: Schema.tag("accountcustomization"),
});

/**
 * The AWSAccountCustomizationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAccountCustomizationResource<
  Props = AWSAccountCustomizationProps,
> extends ResourceDeclaration<
  typeof AWSAccountCustomizationResourceTypeSchema.Type,
  Props
> {
  /**
   * The AccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountId() {
    return this.readOutput(
      "AccountId",
      Schema.requiredKey(AWSAccountCustomizationOutputsSchema.fields.AccountId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAccountCustomizationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSAccountCustomizationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSAccountCustomizationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAccountCustomizationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAccountCustomizationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAccountCustomizationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAccountCustomizationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAccountCustomizationResource(fields);
}

/**
 * The AWSAccountCustomization function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAccountCustomization = Effect.fn("AWSAccountCustomization")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAccountCustomizationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSAccountCustomizationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAccountCustomizationResourceTypeSchema,
      {
        propsSchema: AWSAccountCustomizationPropsSchema,
        requestSchema: AWSAccountCustomizationRequestSchema,
        outputsSchema: AWSAccountCustomizationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAccountCustomizationResource =
      createAWSAccountCustomizationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
