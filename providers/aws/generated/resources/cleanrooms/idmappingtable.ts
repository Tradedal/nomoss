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
    "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDBFF-\\uDC00\\uDFFF\\t\\r\\n]*$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-zA-Z0-9_](([a-zA-Z0-9_ ]+-)*([a-zA-Z0-9_ ]+))?$",
    "u",
  ),
);

const IdMappingTableInputReferenceConfig = Schema.Struct({
  InputReferenceArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
  ),
  ManageResourcePolicies: Schema.Boolean,
}).annotate({ identifier: "IdMappingTableInputReferenceConfig" });

const UUID = Schema.String.check(
  Schema.isMinCodePoints(36),
  Schema.isMaxCodePoints(36),
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    identifier: "UUID",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  InputReferenceConfig: IdMappingTableInputReferenceConfig,
  MembershipIdentifier: UUID,
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_2),
  ),
  Name: Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_3),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4),
      Schema.isMaxCodePoints(2048),
    ),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isUnique())),
});

const IdMappingTableInputSource = Schema.Struct({
  IdNamespaceAssociationId: Schema.String,
  Type: Schema.Literals(["SOURCE", "TARGET"]),
}).annotate({ identifier: "IdMappingTableInputSource" });

const IdMappingTableInputReferenceProperties = Schema.Struct({
  IdMappingTableInputSource: Schema.Array(IdMappingTableInputSource).check(
    Schema.isMinLength(2),
    Schema.isMaxLength(2),
  ),
}).annotate({ identifier: "IdMappingTableInputReferenceProperties" });

export type AWSIdMappingTableProps = typeof AWSIdMappingTablePropsSchema.Type;

export const AWSIdMappingTableResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cleanrooms",
    resource: "idmappingtable",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["MembershipIdentifier"],
        ["Name"],
        ["InputReferenceConfig"],
      ],
    },
    primaryIdentifier: [
      "/properties/IdMappingTableIdentifier",
      "/properties/MembershipIdentifier",
    ],
  });

export const AWSIdMappingTablePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSIdMappingTableResourceSchema,
);

export type AWSIdMappingTableOutputs =
  typeof AWSIdMappingTableOutputsSchema.Type;

export const AWSIdMappingTableOutputsSchema = Schema.Struct({
  IdMappingTableIdentifier: Schema.optionalKey(UUID),
  Arn: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(200))),
  MembershipArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(100)),
  ),
  CollaborationIdentifier: Schema.optionalKey(UUID),
  CollaborationArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(100)),
  ),
  InputReferenceProperties: Schema.optionalKey(
    IdMappingTableInputReferenceProperties,
  ),
  MembershipIdentifier: UUID,
});

export type AWSIdMappingTableRequest =
  typeof AWSIdMappingTableRequestSchema.Type;

export const AWSIdMappingTableRequestSchema = ResourceInputProperties;

/**
 * The AWSIdMappingTableResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIdMappingTableResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cleanrooms"),
  resource: Schema.tag("idmappingtable"),
});

/**
 * The AWSIdMappingTableResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIdMappingTableResource<
  Props = AWSIdMappingTableProps,
> extends ResourceDeclaration<
  typeof AWSIdMappingTableResourceTypeSchema.Type,
  Props
> {
  /**
   * The IdMappingTableIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IdMappingTableIdentifier() {
    return this.readOutput(
      "IdMappingTableIdentifier",
      Schema.requiredKey(
        AWSIdMappingTableOutputsSchema.fields.IdMappingTableIdentifier,
      ),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSIdMappingTableOutputsSchema.fields.Arn),
    );
  }
  /**
   * The MembershipArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MembershipArn() {
    return this.readOutput(
      "MembershipArn",
      Schema.requiredKey(AWSIdMappingTableOutputsSchema.fields.MembershipArn),
    );
  }
  /**
   * The CollaborationIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CollaborationIdentifier() {
    return this.readOutput(
      "CollaborationIdentifier",
      Schema.requiredKey(
        AWSIdMappingTableOutputsSchema.fields.CollaborationIdentifier,
      ),
    );
  }
  /**
   * The CollaborationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CollaborationArn() {
    return this.readOutput(
      "CollaborationArn",
      Schema.requiredKey(
        AWSIdMappingTableOutputsSchema.fields.CollaborationArn,
      ),
    );
  }
  /**
   * The InputReferenceProperties getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InputReferenceProperties() {
    return this.readOutput(
      "InputReferenceProperties",
      Schema.requiredKey(
        AWSIdMappingTableOutputsSchema.fields.InputReferenceProperties,
      ),
    );
  }
  /**
   * The MembershipIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MembershipIdentifier() {
    return this.readOutput(
      "MembershipIdentifier",
      AWSIdMappingTableOutputsSchema.fields.MembershipIdentifier,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSIdMappingTableOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSIdMappingTableOutputsSchema.fields, name);
  }
}

/**
 * The createAWSIdMappingTableDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIdMappingTableDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSIdMappingTableResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIdMappingTableResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIdMappingTableResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIdMappingTableResource(fields);
}

/**
 * The AWSIdMappingTable function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIdMappingTable = Effect.fn("AWSIdMappingTable")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSIdMappingTableProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSIdMappingTablePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSIdMappingTableResourceTypeSchema,
      {
        propsSchema: AWSIdMappingTablePropsSchema,
        requestSchema: AWSIdMappingTableRequestSchema,
        outputsSchema: AWSIdMappingTableOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSIdMappingTableResource =
      createAWSIdMappingTableDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
