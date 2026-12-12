// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

export const AWSArchiveResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("events"),
  resource: Schema.Literal("archive"),
});

/**
 * The AWSArchiveResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSArchiveResource<
  Props = AWSArchiveProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "events";
  readonly resource: "archive";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "events",
        resource: "archive",
      },
    });
  }
  /**
   * The Arn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Arn(): Required<AWSArchiveOutputs>["Arn"] {
    const value: Required<AWSArchiveOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSArchiveOutputsSchema.fields.Arn),
      );
    return value;
  }
  /**
   * The ArchiveName getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get ArchiveName(): Required<AWSArchiveOutputs>["ArchiveName"] {
    const value: Required<AWSArchiveOutputs>["ArchiveName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ArchiveName",
        Schema.requiredKey(AWSArchiveOutputsSchema.fields.ArchiveName),
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSArchiveOutputsSchema.fields>(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSArchiveOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSArchiveDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSArchiveDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSArchiveResource<Props> {
  const resource: AWSArchiveResource<Props> = new AWSArchiveResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}

export const AWSArchive = Effect.fn("AWSArchive")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSArchiveProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSArchivePropsSchema)(input.props);
  yield* declaration.registerEntity(AWSArchiveResourceTypeSchema, {
    propsSchema: AWSArchivePropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSArchiveRequestSchema,
    outputsSchema: AWSArchiveOutputsSchema,
    props,
  });
  const resource: AWSArchiveResource = createAWSArchiveDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
