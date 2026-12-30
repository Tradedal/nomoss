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
    "arn:(aws|aws-cn|aws-us-gov):iam::[0-9]*:(role)\\/.*",
    "u",
  ),
);

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the launch role constraint.",
    }),
  ),
  AcceptLanguage: Schema.optionalKey(
    Schema.String.annotate({
      description: "The language code for the constraint.",
    }),
  ),
  PortfolioId: Schema.String.annotate({
    description:
      "The ID of the portfolio to which this launch role constraint applies.",
  }),
  ProductId: Schema.String.annotate({
    description:
      "The ID of the product to which this launch role constraint applies.",
  }),
  LocalRoleName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The local IAM role name to use in the launch constraint.",
    }),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the IAM role used for the launch constraint.",
    }).check(resourcePattern_1),
  ),
});

export type AWSLaunchRoleConstraintProps =
  typeof AWSLaunchRoleConstraintPropsSchema.Type;

export const AWSLaunchRoleConstraintResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "servicecatalog",
    resource: "launchroleconstraint",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["PortfolioId"], ["ProductId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSLaunchRoleConstraintPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLaunchRoleConstraintResourceSchema,
);

export type AWSLaunchRoleConstraintOutputs =
  typeof AWSLaunchRoleConstraintOutputsSchema.Type;

export const AWSLaunchRoleConstraintOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier for the launch role constraint.",
    }),
  ),
});

export type AWSLaunchRoleConstraintRequest =
  typeof AWSLaunchRoleConstraintRequestSchema.Type;

export const AWSLaunchRoleConstraintRequestSchema = ResourceInputProperties;

/**
 * The AWSLaunchRoleConstraintResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLaunchRoleConstraintResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("servicecatalog"),
  resource: Schema.tag("launchroleconstraint"),
});

/**
 * The AWSLaunchRoleConstraintResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLaunchRoleConstraintResource<
  Props = AWSLaunchRoleConstraintProps,
> extends ResourceDeclaration<
  typeof AWSLaunchRoleConstraintResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSLaunchRoleConstraintOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLaunchRoleConstraintOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSLaunchRoleConstraintOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSLaunchRoleConstraintDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLaunchRoleConstraintDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLaunchRoleConstraintResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLaunchRoleConstraintResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLaunchRoleConstraintResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLaunchRoleConstraintResource(fields);
}

/**
 * The AWSLaunchRoleConstraint function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLaunchRoleConstraint = Effect.fn("AWSLaunchRoleConstraint")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSLaunchRoleConstraintProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSLaunchRoleConstraintPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSLaunchRoleConstraintResourceTypeSchema,
      {
        propsSchema: AWSLaunchRoleConstraintPropsSchema,
        requestSchema: AWSLaunchRoleConstraintRequestSchema,
        outputsSchema: AWSLaunchRoleConstraintOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSLaunchRoleConstraintResource =
      createAWSLaunchRoleConstraintDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
