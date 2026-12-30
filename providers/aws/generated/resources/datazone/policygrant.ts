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
  new globalThis.RegExp("^[a-z0-9_\\-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "(^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$|^[a-zA-Z_0-9+=,.@-]+$|^arn:aws[^:]*:iam::\\d{12}:.+$)",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "(^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$|[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  ]+)",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]{1,36}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^dzd[-_][a-zA-Z0-9_-]{1,36}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9+/]{10}$", "u"),
);

const CreateDomainUnitPolicyGrantDetail = Schema.Struct({
  IncludeChildDomainUnits: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "CreateDomainUnitPolicyGrantDetail" });

const OverrideDomainUnitOwnersPolicyGrantDetail = Schema.Struct({
  IncludeChildDomainUnits: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "OverrideDomainUnitOwnersPolicyGrantDetail" });

const AddToProjectMemberPoolPolicyGrantDetail = Schema.Struct({
  IncludeChildDomainUnits: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "AddToProjectMemberPoolPolicyGrantDetail" });

const OverrideProjectOwnersPolicyGrantDetail = Schema.Struct({
  IncludeChildDomainUnits: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "OverrideProjectOwnersPolicyGrantDetail" });

const CreateGlossaryPolicyGrantDetail = Schema.Struct({
  IncludeChildDomainUnits: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "CreateGlossaryPolicyGrantDetail" });

const CreateFormTypePolicyGrantDetail = Schema.Struct({
  IncludeChildDomainUnits: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "CreateFormTypePolicyGrantDetail" });

const CreateAssetTypePolicyGrantDetail = Schema.Struct({
  IncludeChildDomainUnits: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "CreateAssetTypePolicyGrantDetail" });

const CreateProjectPolicyGrantDetail = Schema.Struct({
  IncludeChildDomainUnits: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "CreateProjectPolicyGrantDetail" });

const CreateEnvironmentProfilePolicyGrantDetail = Schema.Struct({
  DomainUnitId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
  ),
}).annotate({ identifier: "CreateEnvironmentProfilePolicyGrantDetail" });

const Unit = Schema.Record(Schema.String, Schema.Never).annotate({
  identifier: "Unit",
});

const CreateProjectFromProjectProfilePolicyGrantDetail = Schema.Struct({
  IncludeChildDomainUnits: Schema.optionalKey(Schema.Boolean),
  ProjectProfiles: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "CreateProjectFromProjectProfilePolicyGrantDetail" });

const PolicyGrantDetail = Schema.Union(
  [
    Schema.Struct({
      CreateDomainUnit: CreateDomainUnitPolicyGrantDetail,
    }).annotate({ title: "CreateDomainUnit" }),
    Schema.Struct({
      OverrideDomainUnitOwners: OverrideDomainUnitOwnersPolicyGrantDetail,
    }).annotate({ title: "OverrideDomainUnitOwners" }),
    Schema.Struct({
      AddToProjectMemberPool: AddToProjectMemberPoolPolicyGrantDetail,
    }).annotate({ title: "AddToProjectMemberPool" }),
    Schema.Struct({
      OverrideProjectOwners: OverrideProjectOwnersPolicyGrantDetail,
    }).annotate({ title: "OverrideProjectOwners" }),
    Schema.Struct({ CreateGlossary: CreateGlossaryPolicyGrantDetail }).annotate(
      { title: "CreateGlossary" },
    ),
    Schema.Struct({ CreateFormType: CreateFormTypePolicyGrantDetail }).annotate(
      { title: "CreateFormType" },
    ),
    Schema.Struct({
      CreateAssetType: CreateAssetTypePolicyGrantDetail,
    }).annotate({ title: "CreateAssetType" }),
    Schema.Struct({ CreateProject: CreateProjectPolicyGrantDetail }).annotate({
      title: "CreateProject",
    }),
    Schema.Struct({
      CreateEnvironmentProfile: CreateEnvironmentProfilePolicyGrantDetail,
    }).annotate({ title: "CreateEnvironmentProfile" }),
    Schema.Struct({ DelegateCreateEnvironmentProfile: Unit }).annotate({
      title: "DelegateCreateEnvironmentProfile",
    }),
    Schema.Struct({ CreateEnvironment: Unit }).annotate({
      title: "CreateEnvironment",
    }),
    Schema.Struct({ CreateEnvironmentFromBlueprint: Unit }).annotate({
      title: "CreateEnvironmentFromBlueprint",
    }),
    Schema.Struct({
      CreateProjectFromProjectProfile:
        CreateProjectFromProjectProfilePolicyGrantDetail,
    }).annotate({ title: "CreateProjectFromProjectProfile" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "PolicyGrantDetail" });

const TargetEntityType = Schema.Literals([
  "DOMAIN_UNIT",
  "ENVIRONMENT_BLUEPRINT_CONFIGURATION",
  "ENVIRONMENT_PROFILE",
  "ASSET_TYPE",
]).annotate({ identifier: "TargetEntityType" });

const ManagedPolicyType = Schema.Literals([
  "CREATE_DOMAIN_UNIT",
  "OVERRIDE_DOMAIN_UNIT_OWNERS",
  "ADD_TO_PROJECT_MEMBER_POOL",
  "OVERRIDE_PROJECT_OWNERS",
  "CREATE_GLOSSARY",
  "CREATE_FORM_TYPE",
  "CREATE_ASSET_TYPE",
  "CREATE_PROJECT",
  "CREATE_ENVIRONMENT_PROFILE",
  "DELEGATE_CREATE_ENVIRONMENT_PROFILE",
  "CREATE_ENVIRONMENT",
  "CREATE_ENVIRONMENT_FROM_BLUEPRINT",
  "CREATE_PROJECT_FROM_PROJECT_PROFILE",
]).annotate({ identifier: "ManagedPolicyType" });

const AllUsersGrantFilter = Schema.Record(Schema.String, Schema.Never).annotate(
  { identifier: "AllUsersGrantFilter" },
);

const UserPolicyGrantPrincipal = Schema.Union(
  [
    Schema.Struct({
      UserIdentifier: Schema.String.check(resourcePattern_2),
    }).annotate({ title: "UserIdentifier" }),
    Schema.Struct({ AllUsersGrantFilter: AllUsersGrantFilter }).annotate({
      title: "AllUsersGrantFilter",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "UserPolicyGrantPrincipal" });

const GroupPolicyGrantPrincipal = Schema.Union(
  [
    Schema.Struct({
      GroupIdentifier: Schema.String.check(resourcePattern_3),
    }).annotate({ title: "GroupIdentifier" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "GroupPolicyGrantPrincipal" });

const ProjectDesignation = Schema.Literals([
  "OWNER",
  "CONTRIBUTOR",
  "PROJECT_CATALOG_STEWARD",
]).annotate({ identifier: "ProjectDesignation" });

const DomainUnitFilterForProject = Schema.Struct({
  DomainUnit: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  IncludeChildDomainUnits: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "DomainUnitFilterForProject" });

const ProjectGrantFilter = Schema.Union(
  [
    Schema.Struct({ DomainUnitFilter: DomainUnitFilterForProject }).annotate({
      title: "DomainUnitFilter",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ProjectGrantFilter" });

const ProjectPolicyGrantPrincipal = Schema.Struct({
  ProjectDesignation: Schema.optionalKey(ProjectDesignation),
  ProjectIdentifier: Schema.optionalKey(Schema.String.check(resourcePattern_4)),
  ProjectGrantFilter: Schema.optionalKey(ProjectGrantFilter),
}).annotate({ identifier: "ProjectPolicyGrantPrincipal" });

const DomainUnitDesignation = Schema.Literal("OWNER").annotate({
  identifier: "DomainUnitDesignation",
});

const AllDomainUnitsGrantFilter = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({ identifier: "AllDomainUnitsGrantFilter" });

const DomainUnitGrantFilter = Schema.Union(
  [
    Schema.Struct({
      AllDomainUnitsGrantFilter: AllDomainUnitsGrantFilter,
    }).annotate({ title: "AllDomainUnitsGrantFilter" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "DomainUnitGrantFilter" });

const DomainUnitPolicyGrantPrincipal = Schema.Struct({
  DomainUnitDesignation: Schema.optionalKey(DomainUnitDesignation),
  DomainUnitIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
  ),
  DomainUnitGrantFilter: Schema.optionalKey(DomainUnitGrantFilter),
}).annotate({ identifier: "DomainUnitPolicyGrantPrincipal" });

const PolicyGrantPrincipal = Schema.Union(
  [
    Schema.Struct({ User: UserPolicyGrantPrincipal }).annotate({
      title: "User",
    }),
    Schema.Struct({ Group: GroupPolicyGrantPrincipal }).annotate({
      title: "Group",
    }),
    Schema.Struct({ Project: ProjectPolicyGrantPrincipal }).annotate({
      title: "Project",
    }),
    Schema.Struct({ DomainUnit: DomainUnitPolicyGrantPrincipal }).annotate({
      title: "DomainUnit",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "PolicyGrantPrincipal" });

const ResourceInputProperties = Schema.Struct({
  Detail: Schema.optionalKey(PolicyGrantDetail),
  DomainIdentifier: Schema.String.check(resourcePattern_5),
  EntityIdentifier: Schema.String,
  EntityType: TargetEntityType,
  PolicyType: ManagedPolicyType,
  Principal: Schema.optionalKey(PolicyGrantPrincipal),
});

export type AWSPolicyGrantProps = typeof AWSPolicyGrantPropsSchema.Type;

export const AWSPolicyGrantResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "datazone",
    resource: "policygrant",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Detail"],
        ["DomainIdentifier"],
        ["EntityIdentifier"],
        ["EntityType"],
        ["PolicyType"],
        ["Principal"],
      ],
    },
    primaryIdentifier: [
      "/properties/DomainIdentifier",
      "/properties/GrantId",
      "/properties/EntityIdentifier",
      "/properties/EntityType",
      "/properties/PolicyType",
    ],
  },
);

export const AWSPolicyGrantPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPolicyGrantResourceSchema,
);

export type AWSPolicyGrantOutputs = typeof AWSPolicyGrantOutputsSchema.Type;

export const AWSPolicyGrantOutputsSchema = Schema.Struct({
  GrantId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique identifier of the policy grant returned by the AddPolicyGrant API",
    }).check(resourcePattern_6),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the timestamp at which policy grant member was created.",
      format: "date-time",
    }),
  ),
  CreatedBy: Schema.optionalKey(
    Schema.String.annotate({
      description: "Specifies the user who created the policy grant member.",
    }),
  ),
  DomainIdentifier: Schema.String.check(resourcePattern_5),
  EntityIdentifier: Schema.String,
  EntityType: TargetEntityType,
  PolicyType: ManagedPolicyType,
});

export type AWSPolicyGrantRequest = typeof AWSPolicyGrantRequestSchema.Type;

export const AWSPolicyGrantRequestSchema = ResourceInputProperties;

/**
 * The AWSPolicyGrantResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPolicyGrantResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("datazone"),
  resource: Schema.tag("policygrant"),
});

/**
 * The AWSPolicyGrantResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPolicyGrantResource<
  Props = AWSPolicyGrantProps,
> extends ResourceDeclaration<
  typeof AWSPolicyGrantResourceTypeSchema.Type,
  Props
> {
  /**
   * The GrantId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GrantId() {
    return this.readOutput(
      "GrantId",
      Schema.requiredKey(AWSPolicyGrantOutputsSchema.fields.GrantId),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSPolicyGrantOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The CreatedBy getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedBy() {
    return this.readOutput(
      "CreatedBy",
      Schema.requiredKey(AWSPolicyGrantOutputsSchema.fields.CreatedBy),
    );
  }
  /**
   * The DomainIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainIdentifier() {
    return this.readOutput(
      "DomainIdentifier",
      AWSPolicyGrantOutputsSchema.fields.DomainIdentifier,
    );
  }
  /**
   * The EntityIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EntityIdentifier() {
    return this.readOutput(
      "EntityIdentifier",
      AWSPolicyGrantOutputsSchema.fields.EntityIdentifier,
    );
  }
  /**
   * The EntityType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EntityType() {
    return this.readOutput(
      "EntityType",
      AWSPolicyGrantOutputsSchema.fields.EntityType,
    );
  }
  /**
   * The PolicyType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PolicyType() {
    return this.readOutput(
      "PolicyType",
      AWSPolicyGrantOutputsSchema.fields.PolicyType,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPolicyGrantOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPolicyGrantOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPolicyGrantDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPolicyGrantDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPolicyGrantResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPolicyGrantResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPolicyGrantResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPolicyGrantResource(fields);
}

/**
 * The AWSPolicyGrant function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPolicyGrant = Effect.fn("AWSPolicyGrant")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPolicyGrantProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPolicyGrantPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPolicyGrantResourceTypeSchema,
    {
      propsSchema: AWSPolicyGrantPropsSchema,
      requestSchema: AWSPolicyGrantRequestSchema,
      outputsSchema: AWSPolicyGrantOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPolicyGrantResource = createAWSPolicyGrantDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
