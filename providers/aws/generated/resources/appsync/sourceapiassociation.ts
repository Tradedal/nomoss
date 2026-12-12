// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

const ResourceInputProperties = Schema.Struct({
  SourceApiIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Identifier of the Source GraphQLApi to associate. It could be either GraphQLApi ApiId or ARN",
    }),
  ),
  MergedApiIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Identifier of the Merged GraphQLApi to associate. It could be either GraphQLApi ApiId or ARN",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Description of the SourceApiAssociation.",
    }),
  ),
  SourceApiAssociationConfig: Schema.optionalKey(SourceApiAssociationConfig),
});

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
  ResourceInputProperties,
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

export const AWSSourceApiAssociationRequestSchema = ResourceInputProperties;

export const AWSSourceApiAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("appsync"),
  resource: Schema.Literal("sourceapiassociation"),
});

/**
 * The AWSSourceApiAssociationResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSSourceApiAssociationResource<
  Props = AWSSourceApiAssociationProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "appsync";
  readonly resource: "sourceapiassociation";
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
        service: "appsync",
        resource: "sourceapiassociation",
      },
    });
  }
  /**
   * The AssociationId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get AssociationId(): Required<AWSSourceApiAssociationOutputs>["AssociationId"] {
    const value: Required<AWSSourceApiAssociationOutputs>["AssociationId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "AssociationId",
        Schema.requiredKey(
          AWSSourceApiAssociationOutputsSchema.fields.AssociationId,
        ),
      );
    return value;
  }
  /**
   * The AssociationArn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get AssociationArn(): Required<AWSSourceApiAssociationOutputs>["AssociationArn"] {
    const value: Required<AWSSourceApiAssociationOutputs>["AssociationArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "AssociationArn",
        Schema.requiredKey(
          AWSSourceApiAssociationOutputsSchema.fields.AssociationArn,
        ),
      );
    return value;
  }
  /**
   * The SourceApiId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get SourceApiId(): Required<AWSSourceApiAssociationOutputs>["SourceApiId"] {
    const value: Required<AWSSourceApiAssociationOutputs>["SourceApiId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "SourceApiId",
        Schema.requiredKey(
          AWSSourceApiAssociationOutputsSchema.fields.SourceApiId,
        ),
      );
    return value;
  }
  /**
   * The SourceApiArn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get SourceApiArn(): Required<AWSSourceApiAssociationOutputs>["SourceApiArn"] {
    const value: Required<AWSSourceApiAssociationOutputs>["SourceApiArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "SourceApiArn",
        Schema.requiredKey(
          AWSSourceApiAssociationOutputsSchema.fields.SourceApiArn,
        ),
      );
    return value;
  }
  /**
   * The MergedApiId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get MergedApiId(): Required<AWSSourceApiAssociationOutputs>["MergedApiId"] {
    const value: Required<AWSSourceApiAssociationOutputs>["MergedApiId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "MergedApiId",
        Schema.requiredKey(
          AWSSourceApiAssociationOutputsSchema.fields.MergedApiId,
        ),
      );
    return value;
  }
  /**
   * The MergedApiArn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get MergedApiArn(): Required<AWSSourceApiAssociationOutputs>["MergedApiArn"] {
    const value: Required<AWSSourceApiAssociationOutputs>["MergedApiArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "MergedApiArn",
        Schema.requiredKey(
          AWSSourceApiAssociationOutputsSchema.fields.MergedApiArn,
        ),
      );
    return value;
  }
  /**
   * The SourceApiAssociationStatus getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get SourceApiAssociationStatus(): Required<AWSSourceApiAssociationOutputs>["SourceApiAssociationStatus"] {
    const value: Required<AWSSourceApiAssociationOutputs>["SourceApiAssociationStatus"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "SourceApiAssociationStatus",
        Schema.requiredKey(
          AWSSourceApiAssociationOutputsSchema.fields
            .SourceApiAssociationStatus,
        ),
      );
    return value;
  }
  /**
   * The SourceApiAssociationStatusDetail getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get SourceApiAssociationStatusDetail(): Required<AWSSourceApiAssociationOutputs>["SourceApiAssociationStatusDetail"] {
    const value: Required<AWSSourceApiAssociationOutputs>["SourceApiAssociationStatusDetail"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "SourceApiAssociationStatusDetail",
        Schema.requiredKey(
          AWSSourceApiAssociationOutputsSchema.fields
            .SourceApiAssociationStatusDetail,
        ),
      );
    return value;
  }
  /**
   * The LastSuccessfulMergeDate getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get LastSuccessfulMergeDate(): Required<AWSSourceApiAssociationOutputs>["LastSuccessfulMergeDate"] {
    const value: Required<AWSSourceApiAssociationOutputs>["LastSuccessfulMergeDate"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "LastSuccessfulMergeDate",
        Schema.requiredKey(
          AWSSourceApiAssociationOutputsSchema.fields.LastSuccessfulMergeDate,
        ),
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
  output<Name extends keyof typeof AWSSourceApiAssociationOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSSourceApiAssociationOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSSourceApiAssociationDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSSourceApiAssociationDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSourceApiAssociationResource<Props> {
  const resource: AWSSourceApiAssociationResource<Props> =
    new AWSSourceApiAssociationResource<Props>(key, props, binding);
  return resource;
}

export const AWSSourceApiAssociation = Effect.fn("AWSSourceApiAssociation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSSourceApiAssociationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(
      AWSSourceApiAssociationPropsSchema,
    )(input.props);
    yield* declaration.registerEntity(
      AWSSourceApiAssociationResourceTypeSchema,
      {
        propsSchema: AWSSourceApiAssociationPropsSchema,
        retainOnDelete: input.retainOnDelete,
        requestSchema: AWSSourceApiAssociationRequestSchema,
        outputsSchema: AWSSourceApiAssociationOutputsSchema,
        props,
      },
    );
    const resource: AWSSourceApiAssociationResource =
      createAWSSourceApiAssociationDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
