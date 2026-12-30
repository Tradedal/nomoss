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
  new globalThis.RegExp("^[a-zA-Z0-9/_\\+=\\.:@\\-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9/_\\+=\\.:@\\-]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_-]*[a-zA-Z0-9]$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(|-cn|-us-gov|-eusc):kms:[a-z0-9-]{1,20}:[0-9]{12}:(key|alias)\\/.+$",
    "u",
  ),
);

const RetentionPeriod = Schema.Literals([
  "THREE_MONTHS",
  "SIX_MONTHS",
  "NINE_MONTHS",
  "ONE_YEAR",
  "EIGHTEEN_MONTHS",
  "TWO_YEARS",
  "THIRTY_MONTHS",
  "THREE_YEARS",
  "FOUR_YEARS",
  "FIVE_YEARS",
  "SIX_YEARS",
  "SEVEN_YEARS",
  "EIGHT_YEARS",
  "NINE_YEARS",
  "TEN_YEARS",
  "PERMANENT",
]).annotate({ identifier: "RetentionPeriod" });

const ArchiveRetention = Schema.Union(
  [
    Schema.Struct({ RetentionPeriod: RetentionPeriod }).annotate({
      title: "RetentionPeriod",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ArchiveRetention" });

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_2),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  ArchiveName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_3,
    ),
  ),
  KmsKeyArn: Schema.optionalKey(Schema.String.check(resourcePattern_4)),
  Retention: Schema.optionalKey(ArchiveRetention),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
});

const ArchiveState = Schema.Literals(["ACTIVE", "PENDING_DELETION"]).annotate({
  identifier: "ArchiveState",
});

export type AWSMailManagerArchiveProps =
  typeof AWSMailManagerArchivePropsSchema.Type;

export const AWSMailManagerArchiveResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ses",
    resource: "mailmanagerarchive",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["KmsKeyArn"]],
    },
    primaryIdentifier: ["/properties/ArchiveId"],
  });

export const AWSMailManagerArchivePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMailManagerArchiveResourceSchema,
);

export type AWSMailManagerArchiveOutputs =
  typeof AWSMailManagerArchiveOutputsSchema.Type;

export const AWSMailManagerArchiveOutputsSchema = Schema.Struct({
  ArchiveArn: Schema.optionalKey(Schema.String),
  ArchiveId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(66)),
  ),
  ArchiveState: Schema.optionalKey(ArchiveState),
});

export type AWSMailManagerArchiveRequest =
  typeof AWSMailManagerArchiveRequestSchema.Type;

export const AWSMailManagerArchiveRequestSchema = ResourceInputProperties;

/**
 * The AWSMailManagerArchiveResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMailManagerArchiveResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ses"),
  resource: Schema.tag("mailmanagerarchive"),
});

/**
 * The AWSMailManagerArchiveResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMailManagerArchiveResource<
  Props = AWSMailManagerArchiveProps,
> extends ResourceDeclaration<
  typeof AWSMailManagerArchiveResourceTypeSchema.Type,
  Props
> {
  /**
   * The ArchiveArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ArchiveArn() {
    return this.readOutput(
      "ArchiveArn",
      Schema.requiredKey(AWSMailManagerArchiveOutputsSchema.fields.ArchiveArn),
    );
  }
  /**
   * The ArchiveId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ArchiveId() {
    return this.readOutput(
      "ArchiveId",
      Schema.requiredKey(AWSMailManagerArchiveOutputsSchema.fields.ArchiveId),
    );
  }
  /**
   * The ArchiveState getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ArchiveState() {
    return this.readOutput(
      "ArchiveState",
      Schema.requiredKey(
        AWSMailManagerArchiveOutputsSchema.fields.ArchiveState,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMailManagerArchiveOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSMailManagerArchiveOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSMailManagerArchiveDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMailManagerArchiveDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMailManagerArchiveResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMailManagerArchiveResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMailManagerArchiveResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMailManagerArchiveResource(fields);
}

/**
 * The AWSMailManagerArchive function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMailManagerArchive = Effect.fn("AWSMailManagerArchive")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSMailManagerArchiveProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSMailManagerArchivePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSMailManagerArchiveResourceTypeSchema,
      {
        propsSchema: AWSMailManagerArchivePropsSchema,
        requestSchema: AWSMailManagerArchiveRequestSchema,
        outputsSchema: AWSMailManagerArchiveOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSMailManagerArchiveResource =
      createAWSMailManagerArchiveDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
