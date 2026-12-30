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
  new globalThis.RegExp("^[a-zA-Z0-9_-]{1,36}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[\\w -]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[\\w \\.:/=+@-]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[\\w \\.:/=+@-]*$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^dzd[-_][a-zA-Z0-9_-]{1,36}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9_\\-]+$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[^:]*:iam::\\d{12}:role\\/[\\w+=,.@/-]+$",
    "u",
  ),
);

const EnvironmentParameter = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "EnvironmentParameter" });

const EnvironmentConfigurationUserParameter = Schema.Struct({
  EnvironmentId: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  EnvironmentConfigurationName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_2,
    ),
  ),
  EnvironmentParameters: Schema.optionalKey(Schema.Array(EnvironmentParameter)),
}).annotate({ identifier: "EnvironmentConfigurationUserParameter" });

const ResourceTag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_3,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_4),
}).annotate({ identifier: "ResourceTag" });

const Member = Schema.Struct({
  UserIdentifier: Schema.optionalKey(Schema.String),
  GroupIdentifier: Schema.optionalKey(Schema.String),
}).annotate({
  description: "The member of the project.",
  identifier: "Member",
});

const UserDesignation = Schema.Literals([
  "PROJECT_OWNER",
  "PROJECT_CONTRIBUTOR",
]).annotate({ identifier: "UserDesignation" });

const ProjectMembershipAssignment = Schema.Struct({
  Member: Member,
  Designation: UserDesignation,
}).annotate({
  description: "The project membership assignment.",
  identifier: "ProjectMembershipAssignment",
});

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the Amazon DataZone project.",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
  DomainIdentifier: Schema.String.annotate({
    description:
      "The ID of the Amazon DataZone domain in which this project is created.",
  }).check(resourcePattern_5),
  DomainUnitId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the domain unit." }).check(
      resourcePattern_6,
    ),
  ),
  GlossaryTerms: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_1))
      .annotate({
        description:
          "The glossary terms that can be used in this Amazon DataZone project.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(20)),
  ),
  Name: Schema.String.annotate({
    description: "The name of the Amazon DataZone project.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_2,
  ),
  ProjectProfileId: Schema.optionalKey(
    Schema.String.annotate({ description: "The project profile ID." }).check(
      resourcePattern_1,
    ),
  ),
  ProjectProfileVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The project profile version to which the project should be updated. You can only specify the following string for this parameter: latest.",
    }),
  ),
  UserParameters: Schema.optionalKey(
    Schema.Array(EnvironmentConfigurationUserParameter).annotate({
      description: "The user parameters of the project.",
    }),
  ),
  ResourceTags: Schema.optionalKey(
    Schema.Array(ResourceTag).annotate({
      description: "The resource tags of the project.",
    }),
  ),
  MembershipAssignments: Schema.optionalKey(
    Schema.Array(ProjectMembershipAssignment).annotate({
      description: "The project membership assignments.",
    }),
  ),
  ProjectCategory: Schema.optionalKey(
    Schema.String.annotate({ description: "The project category." }),
  ),
  ProjectExecutionRole: Schema.optionalKey(
    Schema.String.annotate({
      description: "The project execution role ARN.",
    }).check(resourcePattern_7),
  ),
});

const ProjectStatus = Schema.Literals([
  "ACTIVE",
  "MOVING",
  "DELETING",
  "DELETE_FAILED",
  "UPDATING",
  "UPDATE_FAILED",
]).annotate({ identifier: "ProjectStatus" });

export type AWSProjectProps = typeof AWSProjectPropsSchema.Type;

export const AWSProjectResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "datazone",
  resource: "project",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["ProjectProfileId"],
      ["DomainIdentifier"],
      ["MembershipAssignments"],
      ["ProjectCategory"],
      ["ProjectExecutionRole"],
    ],
  },
  primaryIdentifier: ["/properties/DomainId", "/properties/Id"],
});

export const AWSProjectPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSProjectResourceSchema,
);

export type AWSProjectOutputs = typeof AWSProjectOutputsSchema.Type;

export const AWSProjectOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the Amazon DataZone project.",
    }).check(resourcePattern_1),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of when the project was created.",
      format: "date-time",
    }),
  ),
  CreatedBy: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon DataZone user who created the project.",
    }),
  ),
  DomainId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier of the Amazon DataZone domain in which the project was created.",
    }).check(resourcePattern_5),
  ),
  LastUpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of when the project was last updated.",
      format: "date-time",
    }),
  ),
  ProjectStatus: Schema.optionalKey(ProjectStatus),
});

export type AWSProjectRequest = typeof AWSProjectRequestSchema.Type;

export const AWSProjectRequestSchema = ResourceInputProperties;

/**
 * The AWSProjectResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSProjectResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("datazone"),
  resource: Schema.tag("project"),
});

/**
 * The AWSProjectResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSProjectResource<
  Props = AWSProjectProps,
> extends ResourceDeclaration<typeof AWSProjectResourceTypeSchema.Type, Props> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSProjectOutputsSchema.fields.Id),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSProjectOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The CreatedBy getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedBy() {
    return this.readOutput(
      "CreatedBy",
      Schema.requiredKey(AWSProjectOutputsSchema.fields.CreatedBy),
    );
  }
  /**
   * The DomainId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainId() {
    return this.readOutput(
      "DomainId",
      Schema.requiredKey(AWSProjectOutputsSchema.fields.DomainId),
    );
  }
  /**
   * The LastUpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedAt() {
    return this.readOutput(
      "LastUpdatedAt",
      Schema.requiredKey(AWSProjectOutputsSchema.fields.LastUpdatedAt),
    );
  }
  /**
   * The ProjectStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProjectStatus() {
    return this.readOutput(
      "ProjectStatus",
      Schema.requiredKey(AWSProjectOutputsSchema.fields.ProjectStatus),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSProjectOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSProjectOutputsSchema.fields, name);
  }
}

/**
 * The createAWSProjectDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSProjectDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSProjectResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSProjectResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSProjectResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSProjectResource(fields);
}

/**
 * The AWSProject function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSProject = Effect.fn("AWSProject")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSProjectProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSProjectPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSProjectResourceTypeSchema,
    {
      propsSchema: AWSProjectPropsSchema,
      requestSchema: AWSProjectRequestSchema,
      outputsSchema: AWSProjectOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSProjectResource = createAWSProjectDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
