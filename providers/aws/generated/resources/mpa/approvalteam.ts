// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const MofNApprovalStrategy = Schema.Struct({
  MinApprovalsRequired: Schema.Int,
}).annotate({ identifier: "MofNApprovalStrategy" });

const ApprovalStrategy = Schema.Struct({ MofN: MofNApprovalStrategy }).annotate(
  { identifier: "ApprovalStrategy" },
);

const Timestamp = Schema.String.annotate({
  format: "date-time",
  identifier: "Timestamp",
});

const Approver = Schema.Struct({
  PrimaryIdentityId: Schema.String,
  PrimaryIdentitySourceArn: Schema.String,
  ApproverId: Schema.optionalKey(Schema.String),
  ResponseTime: Schema.optionalKey(Timestamp),
  PrimaryIdentityStatus: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Approver" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }),
}).annotate({ identifier: "Tag" });

const Tags = Schema.Array(Tag).check(
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "Tags",
  }),
);

const Policy = Schema.Union([
  Schema.Null,
  Schema.String,
  Schema.Finite,
  Schema.Boolean,
  Schema.Struct({ PolicyArn: Schema.String }),
  Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
]).annotate({ identifier: "Policy" });

const ResourceInputProperties = Schema.Struct({
  ApprovalStrategy: ApprovalStrategy,
  Approvers: Schema.Array(Approver).check(
    Schema.isMinLength(1),
    Schema.isUnique(),
  ),
  Tags: Schema.optionalKey(Tags),
  Policies: Schema.Array(Policy).check(
    Schema.isMinLength(1),
    Schema.isUnique(),
  ),
  Name: Schema.String,
  Description: Schema.String,
});

export type AWSApprovalTeamProps = typeof AWSApprovalTeamPropsSchema.Type;

export const AWSApprovalTeamResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "mpa",
    resource: "approvalteam",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["Policies"], ["Policies", "*", "PolicyArn"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSApprovalTeamPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSApprovalTeamResourceSchema,
);

export type AWSApprovalTeamOutputs = typeof AWSApprovalTeamOutputsSchema.Type;

export const AWSApprovalTeamOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  VersionId: Schema.optionalKey(Schema.String),
  NumberOfApprovers: Schema.optionalKey(Schema.Int),
  UpdateSessionArn: Schema.optionalKey(Schema.String),
  CreationTime: Schema.optionalKey(Timestamp),
  LastUpdateTime: Schema.optionalKey(Timestamp),
  Status: Schema.optionalKey(Schema.String),
  StatusCode: Schema.optionalKey(Schema.String),
  StatusMessage: Schema.optionalKey(Schema.String),
});

export type AWSApprovalTeamRequest = typeof AWSApprovalTeamRequestSchema.Type;

export const AWSApprovalTeamRequestSchema = ResourceInputProperties;

/**
 * The AWSApprovalTeamResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApprovalTeamResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mpa"),
  resource: Schema.tag("approvalteam"),
});

/**
 * The AWSApprovalTeamResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApprovalTeamResource<
  Props = AWSApprovalTeamProps,
> extends ResourceDeclaration<
  typeof AWSApprovalTeamResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSApprovalTeamOutputsSchema.fields.Arn),
    );
  }
  /**
   * The VersionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VersionId() {
    return this.readOutput(
      "VersionId",
      Schema.requiredKey(AWSApprovalTeamOutputsSchema.fields.VersionId),
    );
  }
  /**
   * The NumberOfApprovers getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NumberOfApprovers() {
    return this.readOutput(
      "NumberOfApprovers",
      Schema.requiredKey(AWSApprovalTeamOutputsSchema.fields.NumberOfApprovers),
    );
  }
  /**
   * The UpdateSessionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdateSessionArn() {
    return this.readOutput(
      "UpdateSessionArn",
      Schema.requiredKey(AWSApprovalTeamOutputsSchema.fields.UpdateSessionArn),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSApprovalTeamOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The LastUpdateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdateTime() {
    return this.readOutput(
      "LastUpdateTime",
      Schema.requiredKey(AWSApprovalTeamOutputsSchema.fields.LastUpdateTime),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSApprovalTeamOutputsSchema.fields.Status),
    );
  }
  /**
   * The StatusCode getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusCode() {
    return this.readOutput(
      "StatusCode",
      Schema.requiredKey(AWSApprovalTeamOutputsSchema.fields.StatusCode),
    );
  }
  /**
   * The StatusMessage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusMessage() {
    return this.readOutput(
      "StatusMessage",
      Schema.requiredKey(AWSApprovalTeamOutputsSchema.fields.StatusMessage),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSApprovalTeamOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSApprovalTeamOutputsSchema.fields, name);
  }
}

/**
 * The createAWSApprovalTeamDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApprovalTeamDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSApprovalTeamResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApprovalTeamResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApprovalTeamResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApprovalTeamResource(fields);
}

/**
 * The AWSApprovalTeam function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApprovalTeam = Effect.fn("AWSApprovalTeam")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSApprovalTeamProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSApprovalTeamPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSApprovalTeamResourceTypeSchema,
    {
      propsSchema: AWSApprovalTeamPropsSchema,
      requestSchema: AWSApprovalTeamRequestSchema,
      outputsSchema: AWSApprovalTeamOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSApprovalTeamResource = createAWSApprovalTeamDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
