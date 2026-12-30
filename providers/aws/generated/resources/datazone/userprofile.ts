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
  new globalThis.RegExp("^dzd[-_][a-zA-Z0-9_-]{1,36}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "(^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$|^[a-zA-Z_0-9+=,.@-]+$|^arn:aws:iam::\\d{12}:.+$)",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z_0-9+=,.@-]+$", "u"),
);

const UserProfileStatus = Schema.Literals([
  "ASSIGNED",
  "NOT_ASSIGNED",
  "ACTIVATED",
  "DEACTIVATED",
]).annotate({
  description: "The status of the user profile.",
  identifier: "UserProfileStatus",
});

const UserType = Schema.Literals([
  "IAM_USER",
  "IAM_ROLE",
  "SSO_USER",
  "IAM_ROLE_SESSION",
]).annotate({ description: "The type of the user.", identifier: "UserType" });

const ResourceInputProperties = Schema.Struct({
  DomainIdentifier: Schema.String.annotate({
    description:
      "The identifier of the Amazon DataZone domain in which the user profile would be created.",
  }).check(resourcePattern_1),
  Status: Schema.optionalKey(UserProfileStatus),
  UserIdentifier: Schema.String.annotate({
    description: "The ID of the user.",
  }).check(resourcePattern_2),
  UserType: Schema.optionalKey(UserType),
  SessionName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The session name of the user profile.",
    }).check(Schema.isMinCodePoints(2), Schema.isMaxCodePoints(64)),
  ),
});

const UserProfileType = Schema.Literals(["IAM", "SSO"]).annotate({
  description: "The type of the user profile.",
  identifier: "UserProfileType",
});

const IamUserProfileDetails = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the IAM User Profile." }),
  ),
  SessionName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The session name of the IAM User Profile.",
    }),
  ),
  GroupProfileId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The group profile ID of the IAM User Profile.",
    }),
  ),
}).annotate({
  description: "The details of the IAM User Profile.",
  identifier: "IamUserProfileDetails",
});

const SsoUserProfileDetails = Schema.Struct({
  Username: Schema.optionalKey(
    Schema.String.annotate({
      description: "The username of the SSO User Profile.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      resourcePattern_3,
    ),
  ),
  FirstName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The First Name of the IAM User Profile.",
    }),
  ),
  LastName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Last Name of the IAM User Profile.",
    }),
  ),
}).annotate({
  description: "The details of the SSO User Profile.",
  identifier: "SsoUserProfileDetails",
});

const UserProfileDetails = Schema.Union(
  [
    Schema.Struct({ Iam: IamUserProfileDetails }).annotate({ title: "Iam" }),
    Schema.Struct({ Sso: SsoUserProfileDetails }).annotate({ title: "Sso" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "UserProfileDetails" });

export type AWSUserProfileProps = typeof AWSUserProfilePropsSchema.Type;

export const AWSUserProfileResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "datazone",
    resource: "userprofile",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DomainIdentifier"], ["UserIdentifier"], ["UserType"]],
    },
    primaryIdentifier: ["/properties/DomainId", "/properties/Id"],
  },
);

export const AWSUserProfilePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSUserProfileResourceSchema,
);

export type AWSUserProfileOutputs = typeof AWSUserProfileOutputsSchema.Type;

export const AWSUserProfileOutputsSchema = Schema.Struct({
  DomainId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier of the Amazon DataZone domain in which the user profile is created.",
    }).check(resourcePattern_1),
  ),
  Type: Schema.optionalKey(UserProfileType),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the Amazon DataZone user profile.",
    }),
  ),
  Details: Schema.optionalKey(UserProfileDetails),
});

export type AWSUserProfileRequest = typeof AWSUserProfileRequestSchema.Type;

export const AWSUserProfileRequestSchema = ResourceInputProperties;

/**
 * The AWSUserProfileResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSUserProfileResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("datazone"),
  resource: Schema.tag("userprofile"),
});

/**
 * The AWSUserProfileResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSUserProfileResource<
  Props = AWSUserProfileProps,
> extends ResourceDeclaration<
  typeof AWSUserProfileResourceTypeSchema.Type,
  Props
> {
  /**
   * The DomainId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainId() {
    return this.readOutput(
      "DomainId",
      Schema.requiredKey(AWSUserProfileOutputsSchema.fields.DomainId),
    );
  }
  /**
   * The Type getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Type() {
    return this.readOutput(
      "Type",
      Schema.requiredKey(AWSUserProfileOutputsSchema.fields.Type),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSUserProfileOutputsSchema.fields.Id),
    );
  }
  /**
   * The Details getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Details() {
    return this.readOutput(
      "Details",
      Schema.requiredKey(AWSUserProfileOutputsSchema.fields.Details),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSUserProfileOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSUserProfileOutputsSchema.fields, name);
  }
}

/**
 * The createAWSUserProfileDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSUserProfileDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSUserProfileResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserProfileResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSUserProfileResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSUserProfileResource(fields);
}

/**
 * The AWSUserProfile function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSUserProfile = Effect.fn("AWSUserProfile")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSUserProfileProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSUserProfilePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSUserProfileResourceTypeSchema,
    {
      propsSchema: AWSUserProfilePropsSchema,
      requestSchema: AWSUserProfileRequestSchema,
      outputsSchema: AWSUserProfileOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSUserProfileResource = createAWSUserProfileDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
