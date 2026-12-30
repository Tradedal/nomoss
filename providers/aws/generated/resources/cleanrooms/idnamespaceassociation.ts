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
    "^(?!\\s*$)[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDBFF-\\uDC00\\uDFFF\\t]*$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDBFF-\\uDC00\\uDFFF\\t\\r\\n]*$",
    "u",
  ),
);

const UUID = Schema.String.check(
  Schema.isMinCodePoints(36),
  Schema.isMaxCodePoints(36),
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    identifier: "UUID",
  }),
);

const IdNamespaceAssociationInputReferenceConfig = Schema.Struct({
  InputReferenceArn: Schema.String.check(Schema.isMaxCodePoints(256)),
  ManageResourcePolicies: Schema.Boolean,
}).annotate({ identifier: "IdNamespaceAssociationInputReferenceConfig" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const IdMappingConfig = Schema.Struct({
  AllowUseAsDimensionColumn: Schema.Boolean,
}).annotate({ identifier: "IdMappingConfig" });

const ResourceInputProperties = Schema.Struct({
  MembershipIdentifier: UUID,
  InputReferenceConfig: IdNamespaceAssociationInputReferenceConfig,
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isUnique())),
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_2,
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_3),
  ),
  IdMappingConfig: Schema.optionalKey(IdMappingConfig),
});

const Document = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "Document" });

const IdNamespaceAssociationInputReferenceProperties = Schema.Struct({
  IdNamespaceType: Schema.optionalKey(Schema.Literals(["SOURCE", "TARGET"])),
  IdMappingWorkflowsSupported: Schema.optionalKey(Schema.Array(Document)),
}).annotate({ identifier: "IdNamespaceAssociationInputReferenceProperties" });

export type AWSIdNamespaceAssociationProps =
  typeof AWSIdNamespaceAssociationPropsSchema.Type;

export const AWSIdNamespaceAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cleanrooms",
    resource: "idnamespaceassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["MembershipIdentifier"], ["InputReferenceConfig"]],
    },
    primaryIdentifier: [
      "/properties/IdNamespaceAssociationIdentifier",
      "/properties/MembershipIdentifier",
    ],
  });

export const AWSIdNamespaceAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSIdNamespaceAssociationResourceSchema,
);

export type AWSIdNamespaceAssociationOutputs =
  typeof AWSIdNamespaceAssociationOutputsSchema.Type;

export const AWSIdNamespaceAssociationOutputsSchema = Schema.Struct({
  IdNamespaceAssociationIdentifier: Schema.optionalKey(UUID),
  Arn: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(256))),
  MembershipArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(100)),
  ),
  CollaborationIdentifier: Schema.optionalKey(UUID),
  CollaborationArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(100)),
  ),
  InputReferenceProperties: Schema.optionalKey(
    IdNamespaceAssociationInputReferenceProperties,
  ),
  MembershipIdentifier: UUID,
});

export type AWSIdNamespaceAssociationRequest =
  typeof AWSIdNamespaceAssociationRequestSchema.Type;

export const AWSIdNamespaceAssociationRequestSchema = ResourceInputProperties;

/**
 * The AWSIdNamespaceAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIdNamespaceAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cleanrooms"),
  resource: Schema.tag("idnamespaceassociation"),
});

/**
 * The AWSIdNamespaceAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIdNamespaceAssociationResource<
  Props = AWSIdNamespaceAssociationProps,
> extends ResourceDeclaration<
  typeof AWSIdNamespaceAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The IdNamespaceAssociationIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IdNamespaceAssociationIdentifier() {
    return this.readOutput(
      "IdNamespaceAssociationIdentifier",
      Schema.requiredKey(
        AWSIdNamespaceAssociationOutputsSchema.fields
          .IdNamespaceAssociationIdentifier,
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
      Schema.requiredKey(AWSIdNamespaceAssociationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The MembershipArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MembershipArn() {
    return this.readOutput(
      "MembershipArn",
      Schema.requiredKey(
        AWSIdNamespaceAssociationOutputsSchema.fields.MembershipArn,
      ),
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
        AWSIdNamespaceAssociationOutputsSchema.fields.CollaborationIdentifier,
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
        AWSIdNamespaceAssociationOutputsSchema.fields.CollaborationArn,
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
        AWSIdNamespaceAssociationOutputsSchema.fields.InputReferenceProperties,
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
      AWSIdNamespaceAssociationOutputsSchema.fields.MembershipIdentifier,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSIdNamespaceAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSIdNamespaceAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSIdNamespaceAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIdNamespaceAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSIdNamespaceAssociationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIdNamespaceAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIdNamespaceAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIdNamespaceAssociationResource(fields);
}

/**
 * The AWSIdNamespaceAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIdNamespaceAssociation = Effect.fn("AWSIdNamespaceAssociation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSIdNamespaceAssociationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSIdNamespaceAssociationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSIdNamespaceAssociationResourceTypeSchema,
      {
        propsSchema: AWSIdNamespaceAssociationPropsSchema,
        requestSchema: AWSIdNamespaceAssociationRequestSchema,
        outputsSchema: AWSIdNamespaceAssociationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSIdNamespaceAssociationResource =
      createAWSIdNamespaceAssociationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
