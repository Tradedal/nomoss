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
  new globalThis.RegExp("^(terms-of-use|privacy-policy)$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^cognito:(default|english|french|spanish|german|bahasa-indonesia|italian|japanese|korean|portuguese-brazil|chinese-(simplified|traditional))$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[4][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$",
    "u",
  ),
);

const TermsNameType = Schema.String.check(
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^(terms-of-use|privacy-policy)$",
    identifier: "TermsNameType",
  }),
);

const TermsSourceType = Schema.Literal("LINK").annotate({
  identifier: "TermsSourceType",
});

const TermsEnforcementType = Schema.Literal("NONE").annotate({
  identifier: "TermsEnforcementType",
});

const LinksType = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.Union([
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      resourcePattern_3,
    ),
    ResourceOutputSchema(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1024),
        resourcePattern_3,
      ),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).check(
  Schema.isMinProperties(1),
  Schema.isMaxProperties(12).annotate({
    expected: "a value with at most 12 entries",
    identifier: "LinksType",
  }),
);

const TermsIdType = Schema.String.check(
  resourcePattern_4.annotate({
    expected:
      "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[4][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$",
    identifier: "TermsIdType",
  }),
);

const LinksType_1 = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1024),
    resourcePattern_3,
  ),
).check(
  Schema.isMinProperties(1),
  Schema.isMaxProperties(12).annotate({
    expected: "a value with at most 12 entries",
    identifier: "LinksType_1",
  }),
);

export type AWSTermsProps = typeof AWSTermsPropsSchema.Type;

export const AWSTermsResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "cognito",
  resource: "terms",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["UserPoolId"], ["ClientId"]],
  },
  primaryIdentifier: ["/properties/UserPoolId", "/properties/TermsId"],
});

export const AWSTermsPropsSchema = annotateResourceSchema(
  Schema.Struct({
    UserPoolId: Schema.String,
    ClientId: Schema.optionalKey(Schema.String),
    TermsName: TermsNameType,
    TermsSource: TermsSourceType,
    Enforcement: TermsEnforcementType,
    Links: LinksType,
  }),
  AWSTermsResourceSchema,
);

export type AWSTermsOutputs = typeof AWSTermsOutputsSchema.Type;

export const AWSTermsOutputsSchema = Schema.Struct({
  TermsId: Schema.optionalKey(TermsIdType),
  UserPoolId: Schema.String,
});

export type AWSTermsRequest = typeof AWSTermsRequestSchema.Type;

export const AWSTermsRequestSchema = Schema.Struct({
  UserPoolId: Schema.String,
  ClientId: Schema.optionalKey(Schema.String),
  TermsName: TermsNameType,
  TermsSource: TermsSourceType,
  Enforcement: TermsEnforcementType,
  Links: LinksType_1,
});

/**
 * The AWSTermsResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTermsResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cognito"),
  resource: Schema.tag("terms"),
});

/**
 * The AWSTermsResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTermsResource<
  Props = AWSTermsProps,
> extends ResourceDeclaration<typeof AWSTermsResourceTypeSchema.Type, Props> {
  /**
   * The TermsId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TermsId() {
    return this.readOutput(
      "TermsId",
      Schema.requiredKey(AWSTermsOutputsSchema.fields.TermsId),
    );
  }
  /**
   * The UserPoolId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UserPoolId() {
    return this.readOutput(
      "UserPoolId",
      AWSTermsOutputsSchema.fields.UserPoolId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTermsOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSTermsOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTermsDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTermsDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSTermsResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTermsResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTermsResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTermsResource(fields);
}

/**
 * The AWSTerms function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTerms = Effect.fn("AWSTerms")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTermsProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTermsPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSTermsResourceTypeSchema, {
    propsSchema: AWSTermsPropsSchema,
    requestSchema: AWSTermsRequestSchema,
    outputsSchema: AWSTermsOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSTermsResource = createAWSTermsDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
