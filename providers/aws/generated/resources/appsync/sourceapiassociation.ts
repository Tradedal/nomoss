// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "../../../../../src/core/resource/resourceOutputBinding.js";

type SourceApiAssociationConfig =
  | null
  | string
  | number
  | boolean
  | {
      readonly MergeType?: "AUTO_MERGE" | "MANUAL_MERGE";
    }
  | ReadonlyArray<Schema.Json>;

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

export interface AWSSourceApiAssociationProps {
  readonly SourceApiIdentifier?: string;
  readonly MergedApiIdentifier?: string;
  readonly Description?: string;
  readonly SourceApiAssociationConfig?: SourceApiAssociationConfig;
}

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
  }),
  AWSSourceApiAssociationResourceSchema,
);

export interface AWSSourceApiAssociationOutputs {
  readonly AssociationId?: string;
  readonly AssociationArn?: string;
  readonly SourceApiId?: string;
  readonly SourceApiArn?: string;
  readonly MergedApiId?: string;
  readonly MergedApiArn?: string;
  readonly SourceApiAssociationStatus?:
    | "MERGE_SCHEDULED"
    | "MERGE_FAILED"
    | "MERGE_SUCCESS"
    | "MERGE_IN_PROGRESS"
    | "AUTO_MERGE_SCHEDULE_FAILED"
    | "DELETION_SCHEDULED"
    | "DELETION_IN_PROGRESS"
    | "DELETION_FAILED";
  readonly SourceApiAssociationStatusDetail?: string;
  readonly LastSuccessfulMergeDate?: string;
}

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
    }).check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-(cn|us-gov))?:[a-z-]+:(([a-z]+-)+[0-9])?:([0-9]{12})?:[^.]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-(cn|us-gov))?:[a-z-]+:(([a-z]+-)+[0-9])?:([0-9]{12})?:[^.]+$",
      }),
    ),
  ),
  MergedApiId: Schema.optionalKey(
    Schema.String.annotate({
      description: "GraphQLApiId of the Merged API in the association.",
    }),
  ),
  MergedApiArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "ARN of the Merged API in the association.",
    }).check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-(cn|us-gov))?:[a-z-]+:(([a-z]+-)+[0-9])?:([0-9]{12})?:[^.]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-(cn|us-gov))?:[a-z-]+:(([a-z]+-)+[0-9])?:([0-9]{12})?:[^.]+$",
      }),
    ),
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

export interface AWSSourceApiAssociationRequest {
  readonly SourceApiIdentifier?: string;
  readonly MergedApiIdentifier?: string;
  readonly Description?: string;
  readonly SourceApiAssociationConfig?: SourceApiAssociationConfig;
}

export const AWSSourceApiAssociationRequestSchema = Schema.Struct({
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

/**
 * The AWSSourceApiAssociationRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSSourceApiAssociationRelationshipIssues = [];

export const AWSSourceApiAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("appsync"),
  resource: Schema.Literal("sourceapiassociation"),
});

/**
 * The AWSSourceApiAssociationResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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

/**
 * The AWSSourceApiAssociation resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSSourceApiAssociation = Effect.fn("AWSSourceApiAssociation")(
  function* (input: {
    logicalId: string;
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
