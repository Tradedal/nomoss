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
  new globalThis.RegExp("^[A-Za-z0-9._/#-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws((-us-gov)|(-iso)|(-iso-b)|(-cn))?:medical-imaging:[a-z0-9-]+:[0-9]{12}:datastore\\/[0-9a-z]{32}(\\/imageset\\/[0-9a-z]{32})?$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-z]{32}$", "u"),
);

const DatastoreName = Schema.String.annotate({
  description: "User friendly name for Datastore.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[A-Za-z0-9._/#-]+$",
    identifier: "DatastoreName",
  }),
);

const KmsKeyArn = Schema.String.annotate({
  description: "ARN referencing a KMS key or KMS key alias.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(512).annotate({
    expected: "a string with at most 512 code points",
    identifier: "KmsKeyArn",
  }),
);

const Tags = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.Union([
    Schema.String.annotate({
      description: "The string value for the tag.",
    }).check(Schema.isMaxCodePoints(256)),
    ResourceOutputSchema(
      Schema.String.annotate({
        description: "The string value for the tag.",
      }).check(Schema.isMaxCodePoints(256)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({
  description: "A Map of key value pairs for Tags.",
  identifier: "Tags",
});

const DatastoreArn = Schema.String.annotate({
  description: "The Datastore's ARN.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(127),
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp ^arn:aws((-us-gov)|(-iso)|(-iso-b)|(-cn))?:medical-imaging:[a-z0-9-]+:[0-9]{12}:datastore\\/[0-9a-z]{32}(\\/imageset\\/[0-9a-z]{32})?$",
    identifier: "DatastoreArn",
  }),
);

const CreatedAt = Schema.String.annotate({
  description: "The timestamp when the data store was created.",
  identifier: "CreatedAt",
});

const UpdatedAt = Schema.String.annotate({
  description: "The timestamp when the data store was created.",
  identifier: "UpdatedAt",
});

const DatastoreId = Schema.String.check(
  Schema.isMaxCodePoints(32),
  resourcePattern_4.annotate({
    expected: "a string matching the RegExp ^[0-9a-z]{32}$",
    identifier: "DatastoreId",
  }),
);

const DatastoreStatus = Schema.Literals([
  "CREATING",
  "CREATE_FAILED",
  "ACTIVE",
  "DELETING",
  "DELETED",
]).annotate({
  description: "A string to denote the Datastore's state.",
  identifier: "DatastoreStatus",
});

const Tags_1 = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.String.annotate({
    description: "The string value for the tag.",
  }).check(Schema.isMaxCodePoints(256)),
).annotate({
  description: "A Map of key value pairs for Tags.",
  identifier: "Tags_1",
});

export type AWSDatastoreProps = typeof AWSDatastorePropsSchema.Type;

export const AWSDatastoreResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "healthimaging",
  resource: "datastore",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DatastoreName"], ["Tags"], ["KmsKeyArn"]],
  },
  primaryIdentifier: ["/properties/DatastoreId"],
});

export const AWSDatastorePropsSchema = annotateResourceSchema(
  Schema.Struct({
    DatastoreName: Schema.optionalKey(DatastoreName),
    KmsKeyArn: Schema.optionalKey(KmsKeyArn),
    Tags: Schema.optionalKey(Tags),
  }),
  AWSDatastoreResourceSchema,
);

export type AWSDatastoreOutputs = typeof AWSDatastoreOutputsSchema.Type;

export const AWSDatastoreOutputsSchema = Schema.Struct({
  DatastoreArn: Schema.optionalKey(DatastoreArn),
  CreatedAt: Schema.optionalKey(CreatedAt),
  UpdatedAt: Schema.optionalKey(UpdatedAt),
  DatastoreId: Schema.optionalKey(DatastoreId),
  DatastoreStatus: Schema.optionalKey(DatastoreStatus),
});

export type AWSDatastoreRequest = typeof AWSDatastoreRequestSchema.Type;

export const AWSDatastoreRequestSchema = Schema.Struct({
  DatastoreName: Schema.optionalKey(DatastoreName),
  KmsKeyArn: Schema.optionalKey(KmsKeyArn),
  Tags: Schema.optionalKey(Tags_1),
});

/**
 * The AWSDatastoreResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDatastoreResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("healthimaging"),
  resource: Schema.tag("datastore"),
});

/**
 * The AWSDatastoreResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDatastoreResource<
  Props = AWSDatastoreProps,
> extends ResourceDeclaration<
  typeof AWSDatastoreResourceTypeSchema.Type,
  Props
> {
  /**
   * The DatastoreArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DatastoreArn() {
    return this.readOutput(
      "DatastoreArn",
      Schema.requiredKey(AWSDatastoreOutputsSchema.fields.DatastoreArn),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSDatastoreOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSDatastoreOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The DatastoreId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DatastoreId() {
    return this.readOutput(
      "DatastoreId",
      Schema.requiredKey(AWSDatastoreOutputsSchema.fields.DatastoreId),
    );
  }
  /**
   * The DatastoreStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DatastoreStatus() {
    return this.readOutput(
      "DatastoreStatus",
      Schema.requiredKey(AWSDatastoreOutputsSchema.fields.DatastoreStatus),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDatastoreOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDatastoreOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDatastoreDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDatastoreDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDatastoreResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDatastoreResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDatastoreResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDatastoreResource(fields);
}

/**
 * The AWSDatastore function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDatastore = Effect.fn("AWSDatastore")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDatastoreProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDatastorePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDatastoreResourceTypeSchema,
    {
      propsSchema: AWSDatastorePropsSchema,
      requestSchema: AWSDatastoreRequestSchema,
      outputsSchema: AWSDatastoreOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDatastoreResource = createAWSDatastoreDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
