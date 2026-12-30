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
  new globalThis.RegExp("^arn:.*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[\\w\\-]+$", "u"),
);

const FolderType = Schema.Literals(["SHARED", "RESTRICTED"]).annotate({
  identifier: "FolderType",
});

const ResourcePermission = Schema.Struct({
  Principal: Schema.String.annotate({
    description:
      "<p>The Amazon Resource Name (ARN) of the principal. This can be one of the\n            following:</p>\n         <ul>\n            <li>\n               <p>The ARN of an Amazon QuickSight user or group associated with a data source or dataset. (This is common.)</p>\n            </li>\n            <li>\n               <p>The ARN of an Amazon QuickSight user, group, or namespace associated with an analysis, dashboard, template, or theme. (This is common.)</p>\n            </li>\n            <li>\n               <p>The ARN of an Amazon Web Services account root: This is an IAM ARN rather than a QuickSight\n                    ARN. Use this option only to share resources (templates) across Amazon Web Services accounts.\n                    (This is less common.) </p>\n            </li>\n         </ul>",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  Actions: Schema.Array(Schema.String)
    .annotate({
      description: "<p>The IAM action to grant or revoke permissions on.</p>",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(20)),
}).annotate({
  description: "<p>Permission for the resource.</p>",
  identifier: "ResourcePermission",
});

const SharingModel = Schema.Literals(["ACCOUNT", "NAMESPACE"]).annotate({
  identifier: "SharingModel",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "<p>Tag key.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Value: Schema.String.annotate({ description: "<p>Tag value.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description:
    "<p>The key or keys of the key-value pairs for the resource tag or tags assigned to the\n            resource.</p>",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  AwsAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(12),
      resourcePattern_2,
    ),
  ),
  FolderId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
  FolderType: Schema.optionalKey(FolderType),
  Name: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
  ),
  ParentFolderArn: Schema.optionalKey(Schema.String),
  Permissions: Schema.optionalKey(
    Schema.Array(ResourcePermission).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(64),
    ),
  ),
  SharingModel: Schema.optionalKey(SharingModel),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(Schema.isMinLength(1), Schema.isMaxLength(200)),
  ),
});

export type AWSFolderProps = typeof AWSFolderPropsSchema.Type;

export const AWSFolderResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "quicksight",
  resource: "folder",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["ParentFolderArn"],
      ["SharingModel"],
      ["FolderType"],
      ["FolderId"],
      ["AwsAccountId"],
    ],
  },
  primaryIdentifier: ["/properties/AwsAccountId", "/properties/FolderId"],
});

export const AWSFolderPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFolderResourceSchema,
);

export type AWSFolderOutputs = typeof AWSFolderOutputsSchema.Type;

export const AWSFolderOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The Amazon Resource Name (ARN) for the folder.</p>",
    }).check(resourcePattern_1),
  ),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The time that the folder was created.</p>",
      format: "date-time",
    }),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The time that the folder was last updated.</p>",
      format: "date-time",
    }),
  ),
  AwsAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(12),
      resourcePattern_2,
    ),
  ),
  FolderId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
});

export type AWSFolderRequest = typeof AWSFolderRequestSchema.Type;

export const AWSFolderRequestSchema = ResourceInputProperties;

/**
 * The AWSFolderResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFolderResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("quicksight"),
  resource: Schema.tag("folder"),
});

/**
 * The AWSFolderResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFolderResource<
  Props = AWSFolderProps,
> extends ResourceDeclaration<typeof AWSFolderResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSFolderOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSFolderOutputsSchema.fields.CreatedTime),
    );
  }
  /**
   * The LastUpdatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedTime() {
    return this.readOutput(
      "LastUpdatedTime",
      Schema.requiredKey(AWSFolderOutputsSchema.fields.LastUpdatedTime),
    );
  }
  /**
   * The AwsAccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AwsAccountId() {
    return this.readOutput(
      "AwsAccountId",
      Schema.requiredKey(AWSFolderOutputsSchema.fields.AwsAccountId),
    );
  }
  /**
   * The FolderId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FolderId() {
    return this.readOutput(
      "FolderId",
      Schema.requiredKey(AWSFolderOutputsSchema.fields.FolderId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFolderOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSFolderOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFolderDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFolderDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSFolderResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFolderResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFolderResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFolderResource(fields);
}

/**
 * The AWSFolder function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFolder = Effect.fn("AWSFolder")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFolderProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFolderPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSFolderResourceTypeSchema,
    {
      propsSchema: AWSFolderPropsSchema,
      requestSchema: AWSFolderRequestSchema,
      outputsSchema: AWSFolderOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSFolderResource = createAWSFolderDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
