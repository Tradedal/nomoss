// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[\\.\\-_A-Za-z0-9]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/.+$",
    "u",
  ),
);

export type AWSArchiveProps = typeof AWSArchivePropsSchema.Type;

export const AWSArchiveResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "events",
  resource: "archive",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ArchiveName"], ["SourceArn"]],
  },
  primaryIdentifier: ["/properties/ArchiveName"],
});

export const AWSArchivePropsSchema = annotateResourceSchema(
  Schema.Struct({
    ArchiveName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(48),
        resourcePattern_1,
      ),
    ),
    SourceArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("events"),
            resource: Schema.Literal("eventbus"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
    Description: Schema.optionalKey(Schema.String),
    EventPattern: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
    RetentionDays: Schema.optionalKey(Schema.Int),
    KmsKeyIdentifier: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(2048)),
    ),
  }),
  AWSArchiveResourceSchema,
);

export type AWSArchiveOutputs = typeof AWSArchiveOutputsSchema.Type;

export const AWSArchiveOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
  ArchiveName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(48),
      resourcePattern_1,
    ),
  ),
});

export type AWSArchiveRequest = typeof AWSArchiveRequestSchema.Type;

export const AWSArchiveRequestSchema = Schema.Struct({
  ArchiveName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(48),
      resourcePattern_1,
    ),
  ),
  SourceArn: Schema.String,
  Description: Schema.optionalKey(Schema.String),
  EventPattern: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  RetentionDays: Schema.optionalKey(Schema.Int),
  KmsKeyIdentifier: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048)),
  ),
});

/**
 * The AWSArchiveResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSArchiveResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("events"),
  resource: Schema.tag("archive"),
});

/**
 * The AWSArchiveResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSArchiveResource<
  Props = AWSArchiveProps,
> extends ResourceDeclaration<typeof AWSArchiveResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSArchiveOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ArchiveName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ArchiveName() {
    return this.readOutput(
      "ArchiveName",
      Schema.requiredKey(AWSArchiveOutputsSchema.fields.ArchiveName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSArchiveOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSArchiveOutputsSchema.fields, name);
  }
}

/**
 * The createAWSArchiveDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSArchiveDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSArchiveResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSArchiveResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSArchiveResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSArchiveResource(fields);
}

/**
 * The AWSArchive function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSArchive = Effect.fn("AWSArchive")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSArchiveProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSArchivePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSArchiveResourceTypeSchema,
    {
      propsSchema: AWSArchivePropsSchema,
      requestSchema: AWSArchiveRequestSchema,
      outputsSchema: AWSArchiveOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSArchiveResource = createAWSArchiveDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
