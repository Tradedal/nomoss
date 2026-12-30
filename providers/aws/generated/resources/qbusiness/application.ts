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
  new globalThis.RegExp("^[a-zA-Z0-9._-]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_.:/()*?=-]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[\\s\\S]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_-]*$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws:iam::\\d{12}:(oidc-provider|saml-provider)\\/[a-zA-Z0-9_\\.\\/@\\-]+$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9-]{35}$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
    "u",
  ),
);

const AttachmentsControlMode = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "AttachmentsControlMode" });

const AttachmentsConfiguration = Schema.Struct({
  AttachmentsControlMode: AttachmentsControlMode,
}).annotate({ identifier: "AttachmentsConfiguration" });

const AutoSubscriptionStatus = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "AutoSubscriptionStatus" });

const SubscriptionType = Schema.Literals(["Q_LITE", "Q_BUSINESS"]).annotate({
  identifier: "SubscriptionType",
});

const AutoSubscriptionConfiguration = Schema.Struct({
  AutoSubscribe: AutoSubscriptionStatus,
  DefaultSubscriptionType: Schema.optionalKey(SubscriptionType),
}).annotate({ identifier: "AutoSubscriptionConfiguration" });

const EncryptionConfiguration = Schema.Struct({
  KmsKeyId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
}).annotate({ identifier: "EncryptionConfiguration" });

const IdentityType = Schema.Literals([
  "AWS_IAM_IDP_SAML",
  "AWS_IAM_IDP_OIDC",
  "AWS_IAM_IDC",
  "AWS_QUICKSIGHT_IDP",
  "ANONYMOUS",
]).annotate({ identifier: "IdentityType" });

const PersonalizationControlMode = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "PersonalizationControlMode" });

const PersonalizationConfiguration = Schema.Struct({
  PersonalizationControlMode: PersonalizationControlMode,
}).annotate({ identifier: "PersonalizationConfiguration" });

const QAppsControlMode = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  identifier: "QAppsControlMode",
});

const QAppsConfiguration = Schema.Struct({
  QAppsControlMode: QAppsControlMode,
}).annotate({ identifier: "QAppsConfiguration" });

const QuickSightConfiguration = Schema.Struct({
  ClientNamespace: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
}).annotate({ identifier: "QuickSightConfiguration" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  AttachmentsConfiguration: Schema.optionalKey(AttachmentsConfiguration),
  AutoSubscriptionConfiguration: Schema.optionalKey(
    AutoSubscriptionConfiguration,
  ),
  ClientIdsForOIDC: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(255),
        resourcePattern_2,
      ),
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1000), resourcePattern_3),
  ),
  DisplayName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1000),
    resourcePattern_4,
  ),
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
  IamIdentityProviderArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_5,
    ),
  ),
  IdentityCenterInstanceArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10),
      Schema.isMaxCodePoints(1224),
      resourcePattern_6,
    ),
  ),
  IdentityType: Schema.optionalKey(IdentityType),
  PersonalizationConfiguration: Schema.optionalKey(
    PersonalizationConfiguration,
  ),
  QAppsConfiguration: Schema.optionalKey(QAppsConfiguration),
  QuickSightConfiguration: Schema.optionalKey(QuickSightConfiguration),
  RoleArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1284), resourcePattern_7),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
});

const ApplicationStatus = Schema.Literals([
  "CREATING",
  "ACTIVE",
  "DELETING",
  "FAILED",
  "UPDATING",
]).annotate({ identifier: "ApplicationStatus" });

export type AWSApplicationProps = typeof AWSApplicationPropsSchema.Type;

export const AWSApplicationResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "qbusiness",
    resource: "application",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ClientIdsForOIDC"],
        ["EncryptionConfiguration"],
        ["IamIdentityProviderArn"],
        ["IdentityType"],
        ["QuickSightConfiguration"],
      ],
    },
    primaryIdentifier: ["/properties/ApplicationId"],
  },
);

export const AWSApplicationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSApplicationResourceSchema,
);

export type AWSApplicationOutputs = typeof AWSApplicationOutputsSchema.Type;

export const AWSApplicationOutputsSchema = Schema.Struct({
  ApplicationArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1284), resourcePattern_7),
  ),
  ApplicationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_8,
    ),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  IdentityCenterApplicationArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10),
      Schema.isMaxCodePoints(1224),
      resourcePattern_9,
    ),
  ),
  Status: Schema.optionalKey(ApplicationStatus),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
});

export type AWSApplicationRequest = typeof AWSApplicationRequestSchema.Type;

export const AWSApplicationRequestSchema = ResourceInputProperties;

/**
 * The AWSApplicationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApplicationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("qbusiness"),
  resource: Schema.tag("application"),
});

/**
 * The AWSApplicationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApplicationResource<
  Props = AWSApplicationProps,
> extends ResourceDeclaration<
  typeof AWSApplicationResourceTypeSchema.Type,
  Props
> {
  /**
   * The ApplicationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationArn() {
    return this.readOutput(
      "ApplicationArn",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.ApplicationArn),
    );
  }
  /**
   * The ApplicationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationId() {
    return this.readOutput(
      "ApplicationId",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.ApplicationId),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The IdentityCenterApplicationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IdentityCenterApplicationArn() {
    return this.readOutput(
      "IdentityCenterApplicationArn",
      Schema.requiredKey(
        AWSApplicationOutputsSchema.fields.IdentityCenterApplicationArn,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.Status),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSApplicationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSApplicationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSApplicationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApplicationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSApplicationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApplicationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApplicationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApplicationResource(fields);
}

/**
 * The AWSApplication function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApplication = Effect.fn("AWSApplication")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSApplicationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSApplicationPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSApplicationResourceTypeSchema,
    {
      propsSchema: AWSApplicationPropsSchema,
      requestSchema: AWSApplicationRequestSchema,
      outputsSchema: AWSApplicationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSApplicationResource = createAWSApplicationDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
