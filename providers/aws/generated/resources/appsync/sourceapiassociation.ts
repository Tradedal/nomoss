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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-(cn|us-gov))?:[a-z-]+:(([a-z]+-)+[0-9])?:([0-9]{12})?:[^.]+$",
    "u",
  ),
);

const SourceApiAssociationConfig = Schema.Union([
  Schema.Null,
  Schema.String,
  Schema.Finite,
  Schema.Boolean,
  Schema.Struct({
    MergeType: Schema.optionalKey(
      Schema.Literals(["AUTO_MERGE", "MANUAL_MERGE"]).annotate({
        description:
          "Configuration of the merged behavior for the association. For example when it could be auto or has to be manual.",
      }),
    ),
  }),
  Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
]).annotate({ identifier: "SourceApiAssociationConfig" });

export type AWSSourceApiAssociationProps =
  typeof AWSSourceApiAssociationPropsSchema.Type;

export const AWSSourceApiAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "appsync",
    resource: "sourceapiassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["SourceApiIdentifier"], ["MergedApiIdentifier"]],
    },
    primaryIdentifier: ["/properties/AssociationArn"],
  });

export const AWSSourceApiAssociationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    SourceApiIdentifier: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("appsync"),
            resource: Schema.Literal("graphqlschema"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Id"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("appsync"),
            resource: Schema.Literal("graphqlapi"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["ApiId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "Identifier of the Source GraphQLApi to associate. It could be either GraphQLApi ApiId or ARN",
      }),
    ]),
    MergedApiIdentifier: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("appsync"),
            resource: Schema.Literal("graphqlapi"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["ApiId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "Identifier of the Merged GraphQLApi to associate. It could be either GraphQLApi ApiId or ARN",
      }),
    ]),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "Description of the SourceApiAssociation.",
      }),
    ),
    SourceApiAssociationConfig: Schema.optionalKey(SourceApiAssociationConfig),
  }),
  AWSSourceApiAssociationResourceSchema,
);

export type AWSSourceApiAssociationOutputs =
  typeof AWSSourceApiAssociationOutputsSchema.Type;

export const AWSSourceApiAssociationOutputsSchema = Schema.Struct({
  AssociationId: Schema.optionalKey(
    Schema.String.annotate({ description: "Id of the SourceApiAssociation." }),
  ),
  AssociationArn: Schema.optionalKey(
    Schema.String.annotate({ description: "ARN of the SourceApiAssociation." }),
  ),
  SourceApiId: Schema.optionalKey(
    Schema.String.annotate({
      description: "GraphQLApiId of the source API in the association.",
    }),
  ),
  SourceApiArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "ARN of the source API in the association.",
    }).check(resourcePattern_1),
  ),
  MergedApiId: Schema.optionalKey(
    Schema.String.annotate({
      description: "GraphQLApiId of the Merged API in the association.",
    }),
  ),
  MergedApiArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "ARN of the Merged API in the association.",
    }).check(resourcePattern_1),
  ),
  SourceApiAssociationStatus: Schema.optionalKey(
    Schema.Literals([
      "MERGE_SCHEDULED",
      "MERGE_FAILED",
      "MERGE_SUCCESS",
      "MERGE_IN_PROGRESS",
      "AUTO_MERGE_SCHEDULE_FAILED",
      "DELETION_SCHEDULED",
      "DELETION_IN_PROGRESS",
      "DELETION_FAILED",
    ]).annotate({ description: "Current status of SourceApiAssociation." }),
  ),
  SourceApiAssociationStatusDetail: Schema.optionalKey(
    Schema.String.annotate({
      description: "Current SourceApiAssociation status details.",
    }),
  ),
  LastSuccessfulMergeDate: Schema.optionalKey(
    Schema.String.annotate({
      description: "Date of last schema successful merge.",
      format: "date-time",
    }),
  ),
});

export type AWSSourceApiAssociationRequest =
  typeof AWSSourceApiAssociationRequestSchema.Type;

export const AWSSourceApiAssociationRequestSchema = Schema.Struct({
  SourceApiIdentifier: Schema.String.annotate({
    description:
      "Identifier of the Source GraphQLApi to associate. It could be either GraphQLApi ApiId or ARN",
  }),
  MergedApiIdentifier: Schema.String.annotate({
    description:
      "Identifier of the Merged GraphQLApi to associate. It could be either GraphQLApi ApiId or ARN",
  }),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Description of the SourceApiAssociation.",
    }),
  ),
  SourceApiAssociationConfig: Schema.optionalKey(SourceApiAssociationConfig),
});

/**
 * The AWSSourceApiAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSourceApiAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appsync"),
  resource: Schema.tag("sourceapiassociation"),
});

/**
 * The AWSSourceApiAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSourceApiAssociationResource<
  Props = AWSSourceApiAssociationProps,
> extends ResourceDeclaration<
  typeof AWSSourceApiAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The AssociationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssociationId() {
    return this.readOutput(
      "AssociationId",
      Schema.requiredKey(
        AWSSourceApiAssociationOutputsSchema.fields.AssociationId,
      ),
    );
  }
  /**
   * The AssociationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssociationArn() {
    return this.readOutput(
      "AssociationArn",
      Schema.requiredKey(
        AWSSourceApiAssociationOutputsSchema.fields.AssociationArn,
      ),
    );
  }
  /**
   * The SourceApiId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SourceApiId() {
    return this.readOutput(
      "SourceApiId",
      Schema.requiredKey(
        AWSSourceApiAssociationOutputsSchema.fields.SourceApiId,
      ),
    );
  }
  /**
   * The SourceApiArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SourceApiArn() {
    return this.readOutput(
      "SourceApiArn",
      Schema.requiredKey(
        AWSSourceApiAssociationOutputsSchema.fields.SourceApiArn,
      ),
    );
  }
  /**
   * The MergedApiId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MergedApiId() {
    return this.readOutput(
      "MergedApiId",
      Schema.requiredKey(
        AWSSourceApiAssociationOutputsSchema.fields.MergedApiId,
      ),
    );
  }
  /**
   * The MergedApiArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MergedApiArn() {
    return this.readOutput(
      "MergedApiArn",
      Schema.requiredKey(
        AWSSourceApiAssociationOutputsSchema.fields.MergedApiArn,
      ),
    );
  }
  /**
   * The SourceApiAssociationStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SourceApiAssociationStatus() {
    return this.readOutput(
      "SourceApiAssociationStatus",
      Schema.requiredKey(
        AWSSourceApiAssociationOutputsSchema.fields.SourceApiAssociationStatus,
      ),
    );
  }
  /**
   * The SourceApiAssociationStatusDetail getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SourceApiAssociationStatusDetail() {
    return this.readOutput(
      "SourceApiAssociationStatusDetail",
      Schema.requiredKey(
        AWSSourceApiAssociationOutputsSchema.fields
          .SourceApiAssociationStatusDetail,
      ),
    );
  }
  /**
   * The LastSuccessfulMergeDate getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastSuccessfulMergeDate() {
    return this.readOutput(
      "LastSuccessfulMergeDate",
      Schema.requiredKey(
        AWSSourceApiAssociationOutputsSchema.fields.LastSuccessfulMergeDate,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSourceApiAssociationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSSourceApiAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSSourceApiAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSourceApiAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSourceApiAssociationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSourceApiAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSourceApiAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSourceApiAssociationResource(fields);
}

/**
 * The AWSSourceApiAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSourceApiAssociation = Effect.fn("AWSSourceApiAssociation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSourceApiAssociationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSSourceApiAssociationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSourceApiAssociationResourceTypeSchema,
      {
        propsSchema: AWSSourceApiAssociationPropsSchema,
        requestSchema: AWSSourceApiAssociationRequestSchema,
        outputsSchema: AWSSourceApiAssociationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSourceApiAssociationResource =
      createAWSSourceApiAssociationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
