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
    "^[a-zA-Z0-9=:#@/\\-,.][a-zA-Z0-9+=:#@/\\-,.\\s]+[a-zA-Z0-9+=:#@/\\-,.]{1,256}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9A-Za-z_-]{1,128}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  Value: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(256))),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "Description of the entity." }).check(
      resourcePattern_1,
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Name of the RegexPatternSet.",
    }).check(resourcePattern_2),
  ),
  RegularExpressionList: Schema.Array(Schema.String),
  Scope: Schema.Literals(["CLOUDFRONT", "REGIONAL"]).annotate({
    description:
      "Use CLOUDFRONT for CloudFront RegexPatternSet, use REGIONAL for Application Load Balancer and API Gateway.",
  }),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isMinLength(1))),
});

export type AWSRegexPatternSetProps = typeof AWSRegexPatternSetPropsSchema.Type;

export const AWSRegexPatternSetResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "wafv2",
    resource: "regexpatternset",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["Scope"]],
    },
    primaryIdentifier: [
      "/properties/Name",
      "/properties/Id",
      "/properties/Scope",
    ],
  });

export const AWSRegexPatternSetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRegexPatternSetResourceSchema,
);

export type AWSRegexPatternSetOutputs =
  typeof AWSRegexPatternSetOutputsSchema.Type;

export const AWSRegexPatternSetOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "ARN of the WAF entity." }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "Id of the RegexPatternSet" }).check(
      resourcePattern_3,
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Name of the RegexPatternSet.",
    }).check(resourcePattern_2),
  ),
  Scope: Schema.Literals(["CLOUDFRONT", "REGIONAL"]).annotate({
    description:
      "Use CLOUDFRONT for CloudFront RegexPatternSet, use REGIONAL for Application Load Balancer and API Gateway.",
  }),
});

export type AWSRegexPatternSetRequest =
  typeof AWSRegexPatternSetRequestSchema.Type;

export const AWSRegexPatternSetRequestSchema = ResourceInputProperties;

/**
 * The AWSRegexPatternSetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRegexPatternSetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("wafv2"),
  resource: Schema.tag("regexpatternset"),
});

/**
 * The AWSRegexPatternSetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRegexPatternSetResource<
  Props = AWSRegexPatternSetProps,
> extends ResourceDeclaration<
  typeof AWSRegexPatternSetResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSRegexPatternSetOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSRegexPatternSetOutputsSchema.fields.Id),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSRegexPatternSetOutputsSchema.fields.Name),
    );
  }
  /**
   * The Scope getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Scope() {
    return this.readOutput(
      "Scope",
      AWSRegexPatternSetOutputsSchema.fields.Scope,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRegexPatternSetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRegexPatternSetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRegexPatternSetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRegexPatternSetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRegexPatternSetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRegexPatternSetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRegexPatternSetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRegexPatternSetResource(fields);
}

/**
 * The AWSRegexPatternSet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRegexPatternSet = Effect.fn("AWSRegexPatternSet")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSRegexPatternSetProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSRegexPatternSetPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSRegexPatternSetResourceTypeSchema,
      {
        propsSchema: AWSRegexPatternSetPropsSchema,
        requestSchema: AWSRegexPatternSetRequestSchema,
        outputsSchema: AWSRegexPatternSetOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSRegexPatternSetResource =
      createAWSRegexPatternSetDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
