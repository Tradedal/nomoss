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
    "arn:(aws|aws-cn|aws-us-gov):iam::[0-9]*:(role|user|group)\\/.*",
    "u",
  ),
);

const ResourceInputProperties = Schema.Struct({
  PrincipalARN: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the principal (user, role, or group).",
    }).check(resourcePattern_1),
  ),
  AcceptLanguage: Schema.optionalKey(
    Schema.String.annotate({ description: "The language code." }),
  ),
  PortfolioId: Schema.optionalKey(
    Schema.String.annotate({ description: "The portfolio identifier." }),
  ),
  PrincipalType: Schema.String.annotate({
    description:
      "The principal type. The supported value is IAM if you use a fully defined Amazon Resource Name (ARN), or IAM_PATTERN if you use an ARN with no accountID, with or without wildcard characters.",
  }),
});

export type AWSPortfolioPrincipalAssociationProps =
  typeof AWSPortfolioPrincipalAssociationPropsSchema.Type;

export const AWSPortfolioPrincipalAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "servicecatalog",
    resource: "portfolioprincipalassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["AcceptLanguage"],
        ["PortfolioId"],
        ["PrincipalARN"],
        ["PrincipalType"],
      ],
    },
    primaryIdentifier: ["/properties/PortfolioId", "/properties/PrincipalARN"],
  });

export const AWSPortfolioPrincipalAssociationPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSPortfolioPrincipalAssociationResourceSchema,
  );

export type AWSPortfolioPrincipalAssociationOutputs =
  typeof AWSPortfolioPrincipalAssociationOutputsSchema.Type;

export const AWSPortfolioPrincipalAssociationOutputsSchema = Schema.Struct({
  PortfolioId: Schema.optionalKey(
    Schema.String.annotate({ description: "The portfolio identifier." }),
  ),
  PrincipalARN: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the principal (user, role, or group).",
    }).check(resourcePattern_1),
  ),
});

export type AWSPortfolioPrincipalAssociationRequest =
  typeof AWSPortfolioPrincipalAssociationRequestSchema.Type;

export const AWSPortfolioPrincipalAssociationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSPortfolioPrincipalAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPortfolioPrincipalAssociationResourceTypeSchema = Schema.Struct(
  {
    provider: Schema.tag("aws"),
    service: Schema.tag("servicecatalog"),
    resource: Schema.tag("portfolioprincipalassociation"),
  },
);

/**
 * The AWSPortfolioPrincipalAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPortfolioPrincipalAssociationResource<
  Props = AWSPortfolioPrincipalAssociationProps,
> extends ResourceDeclaration<
  typeof AWSPortfolioPrincipalAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The PortfolioId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PortfolioId() {
    return this.readOutput(
      "PortfolioId",
      Schema.requiredKey(
        AWSPortfolioPrincipalAssociationOutputsSchema.fields.PortfolioId,
      ),
    );
  }
  /**
   * The PrincipalARN getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PrincipalARN() {
    return this.readOutput(
      "PrincipalARN",
      Schema.requiredKey(
        AWSPortfolioPrincipalAssociationOutputsSchema.fields.PrincipalARN,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSPortfolioPrincipalAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSPortfolioPrincipalAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSPortfolioPrincipalAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPortfolioPrincipalAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSPortfolioPrincipalAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPortfolioPrincipalAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPortfolioPrincipalAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPortfolioPrincipalAssociationResource(fields);
}

/**
 * The AWSPortfolioPrincipalAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPortfolioPrincipalAssociation = Effect.fn(
  "AWSPortfolioPrincipalAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPortfolioPrincipalAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSPortfolioPrincipalAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPortfolioPrincipalAssociationResourceTypeSchema,
    {
      propsSchema: AWSPortfolioPrincipalAssociationPropsSchema,
      requestSchema: AWSPortfolioPrincipalAssociationRequestSchema,
      outputsSchema: AWSPortfolioPrincipalAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPortfolioPrincipalAssociationResource =
    createAWSPortfolioPrincipalAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
