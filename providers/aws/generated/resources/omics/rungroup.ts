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

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^[\\p{L}||\\p{M}||\\p{Z}||\\p{S}||\\p{N}||\\p{P}]+$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^arn:.+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]+$", "u"),
);

const TagMap = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String.annotate({ description: "Resource tag value" }).check(
      Schema.isMaxCodePoints(256),
    ),
    ResourceOutputSchema(
      Schema.String.annotate({ description: "Resource tag value" }).check(
        Schema.isMaxCodePoints(256),
      ),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ description: "A map of resource tags", identifier: "TagMap" });

const TagMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String.annotate({ description: "Resource tag value" }).check(
    Schema.isMaxCodePoints(256),
  ),
).annotate({ description: "A map of resource tags", identifier: "TagMap_1" });

export type AWSRunGroupProps = typeof AWSRunGroupPropsSchema.Type;

export const AWSRunGroupResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "omics",
  resource: "rungroup",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Id"],
});

export const AWSRunGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    MaxCpus: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(100000),
      ),
    ),
    MaxGpus: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(100000),
      ),
    ),
    MaxDuration: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(100000),
      ),
    ),
    MaxRuns: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(100000),
      ),
    ),
    Name: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        resourcePattern_2,
      ),
    ),
    Tags: Schema.optionalKey(TagMap),
  }),
  AWSRunGroupResourceSchema,
);

export type AWSRunGroupOutputs = typeof AWSRunGroupOutputsSchema.Type;

export const AWSRunGroupOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(18),
      resourcePattern_4,
    ),
  ),
});

export type AWSRunGroupRequest = typeof AWSRunGroupRequestSchema.Type;

export const AWSRunGroupRequestSchema = Schema.Struct({
  MaxCpus: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100000),
    ),
  ),
  MaxGpus: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100000),
    ),
  ),
  MaxDuration: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100000),
    ),
  ),
  MaxRuns: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100000),
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
  ),
  Tags: Schema.optionalKey(TagMap_1),
});

/**
 * The AWSRunGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRunGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("omics"),
  resource: Schema.tag("rungroup"),
});

/**
 * The AWSRunGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRunGroupResource<
  Props = AWSRunGroupProps,
> extends ResourceDeclaration<
  typeof AWSRunGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSRunGroupOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSRunGroupOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSRunGroupOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRunGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRunGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRunGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRunGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRunGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRunGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRunGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRunGroupResource(fields);
}

/**
 * The AWSRunGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRunGroup = Effect.fn("AWSRunGroup")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRunGroupProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSRunGroupPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSRunGroupResourceTypeSchema,
    {
      propsSchema: AWSRunGroupPropsSchema,
      requestSchema: AWSRunGroupRequestSchema,
      outputsSchema: AWSRunGroupOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSRunGroupResource = createAWSRunGroupDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
