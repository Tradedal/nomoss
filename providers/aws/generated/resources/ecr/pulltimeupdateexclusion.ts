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
    "^arn:aws(-[a-z]+)*:iam::[0-9]{12}:(role|user)\\/[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
    "u",
  ),
);

const PrincipalArn = Schema.String.annotate({
  description: "Principal arn that should not update image pull times.",
}).check(
  Schema.isMaxCodePoints(200),
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^arn:aws(-[a-z]+)*:iam::[0-9]{12}:(role|user)\\/[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
    identifier: "PrincipalArn",
  }),
);

const ResourceInputProperties = Schema.Struct({ PrincipalArn: PrincipalArn });

export type AWSPullTimeUpdateExclusionProps =
  typeof AWSPullTimeUpdateExclusionPropsSchema.Type;

export const AWSPullTimeUpdateExclusionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ecr",
    resource: "pulltimeupdateexclusion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["PrincipalArn"]],
    },
    primaryIdentifier: ["/properties/PrincipalArn"],
  });

export const AWSPullTimeUpdateExclusionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPullTimeUpdateExclusionResourceSchema,
);

export type AWSPullTimeUpdateExclusionOutputs =
  typeof AWSPullTimeUpdateExclusionOutputsSchema.Type;

export const AWSPullTimeUpdateExclusionOutputsSchema = Schema.Struct({
  PrincipalArn: PrincipalArn,
});

export type AWSPullTimeUpdateExclusionRequest =
  typeof AWSPullTimeUpdateExclusionRequestSchema.Type;

export const AWSPullTimeUpdateExclusionRequestSchema = ResourceInputProperties;

/**
 * The AWSPullTimeUpdateExclusionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPullTimeUpdateExclusionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ecr"),
  resource: Schema.tag("pulltimeupdateexclusion"),
});

/**
 * The AWSPullTimeUpdateExclusionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPullTimeUpdateExclusionResource<
  Props = AWSPullTimeUpdateExclusionProps,
> extends ResourceDeclaration<
  typeof AWSPullTimeUpdateExclusionResourceTypeSchema.Type,
  Props
> {
  /**
   * The PrincipalArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PrincipalArn() {
    return this.readOutput(
      "PrincipalArn",
      AWSPullTimeUpdateExclusionOutputsSchema.fields.PrincipalArn,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSPullTimeUpdateExclusionOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSPullTimeUpdateExclusionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSPullTimeUpdateExclusionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPullTimeUpdateExclusionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPullTimeUpdateExclusionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPullTimeUpdateExclusionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPullTimeUpdateExclusionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPullTimeUpdateExclusionResource(fields);
}

/**
 * The AWSPullTimeUpdateExclusion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPullTimeUpdateExclusion = Effect.fn(
  "AWSPullTimeUpdateExclusion",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPullTimeUpdateExclusionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSPullTimeUpdateExclusionPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPullTimeUpdateExclusionResourceTypeSchema,
    {
      propsSchema: AWSPullTimeUpdateExclusionPropsSchema,
      requestSchema: AWSPullTimeUpdateExclusionRequestSchema,
      outputsSchema: AWSPullTimeUpdateExclusionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPullTimeUpdateExclusionResource =
    createAWSPullTimeUpdateExclusionDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
