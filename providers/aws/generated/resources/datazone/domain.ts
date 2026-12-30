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
    "arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[^:]*:iam::\\d{12}:role(\\/[a-zA-Z0-9+=,.@_-]+)*\\/[a-zA-Z0-9+=,.@_-]+$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(|-cn|-us-gov):kms:[a-zA-Z0-9-]*:[0-9]{12}:key\\/[a-zA-Z0-9-]{36}$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9_\\-]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(|-cn|-us-gov):datazone:\\w+(?:-\\w+)+:\\d{12}:domain\\/dzd[-_][a-zA-Z0-9_-]{1,36}$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^dzd[-_][a-zA-Z0-9_-]{1,36}$", "u"),
);

const AuthType = Schema.Literals(["IAM_IDC", "DISABLED"]).annotate({
  description: "The type of single sign-on in Amazon DataZone.",
  identifier: "AuthType",
});

const UserAssignment = Schema.Literals(["AUTOMATIC", "MANUAL"]).annotate({
  description: "The single sign-on user assignment in Amazon DataZone.",
  identifier: "UserAssignment",
});

const IdcInstanceArn = Schema.String.annotate({
  description: "The ARN of the AWS Identity Center instance.",
}).check(
  Schema.isMinCodePoints(10),
  Schema.isMaxCodePoints(1224),
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}",
    identifier: "IdcInstanceArn",
  }),
);

const SingleSignOn = Schema.Struct({
  Type: Schema.optionalKey(AuthType),
  UserAssignment: Schema.optionalKey(UserAssignment),
  IdcInstanceArn: Schema.optionalKey(IdcInstanceArn),
}).annotate({
  description:
    "The single-sign on configuration of the Amazon DataZone domain.",
  identifier: "SingleSignOn",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key name of the tag.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "The value for the tag.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with the domain.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the Amazon DataZone domain.",
    }),
  ),
  DomainExecutionRole: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The domain execution role that is created when an Amazon DataZone domain is created. The domain execution role is created in the AWS account that houses the Amazon DataZone domain.",
    }).check(resourcePattern_2),
  ),
  ServiceRole: Schema.optionalKey(
    Schema.String.annotate({
      description: "The service role of the domain that is created.",
    }).check(resourcePattern_2),
  ),
  DomainVersion: Schema.optionalKey(
    Schema.Literals(["V1", "V2"]).annotate({
      description: "The version of the domain.",
    }),
  ),
  KmsKeyIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier of the AWS Key Management Service (KMS) key that is used to encrypt the Amazon DataZone domain, metadata, and reporting data.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      resourcePattern_3,
    ),
  ),
  Name: Schema.String.annotate({
    description: "The name of the Amazon DataZone domain.",
  }),
  SingleSignOn: Schema.optionalKey(SingleSignOn),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "The tags specified for the Amazon DataZone domain.",
      })
      .check(Schema.isUnique()),
  ),
});

const DomainStatus = Schema.Literals([
  "CREATING",
  "AVAILABLE",
  "CREATION_FAILED",
  "DELETING",
  "DELETED",
  "DELETION_FAILED",
]).annotate({
  description: "The status of the Amazon DataZone domain.",
  identifier: "DomainStatus",
});

export type AWSDomainProps = typeof AWSDomainPropsSchema.Type;

export const AWSDomainResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "datazone",
  resource: "domain",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["KmsKeyIdentifier"], ["DomainVersion"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSDomainPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDomainResourceSchema,
);

export type AWSDomainOutputs = typeof AWSDomainOutputsSchema.Type;

export const AWSDomainOutputsSchema = Schema.Struct({
  RootDomainUnitId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the root domain in Amazon Datazone.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_4,
    ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the Amazon DataZone domain.",
    }).check(resourcePattern_5),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The timestamp of when the Amazon DataZone domain was last updated.",
      format: "date-time",
    }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The id of the Amazon DataZone domain.",
    }).check(resourcePattern_6),
  ),
  LastUpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The timestamp of when the Amazon DataZone domain was last updated.",
      format: "date-time",
    }),
  ),
  ManagedAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier of the AWS account that manages the domain.",
    }),
  ),
  PortalUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL of the data portal for this Amazon DataZone domain.",
    }),
  ),
  Status: Schema.optionalKey(DomainStatus),
});

export type AWSDomainRequest = typeof AWSDomainRequestSchema.Type;

export const AWSDomainRequestSchema = ResourceInputProperties;

/**
 * The AWSDomainResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDomainResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("datazone"),
  resource: Schema.tag("domain"),
});

/**
 * The AWSDomainResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDomainResource<
  Props = AWSDomainProps,
> extends ResourceDeclaration<typeof AWSDomainResourceTypeSchema.Type, Props> {
  /**
   * The RootDomainUnitId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RootDomainUnitId() {
    return this.readOutput(
      "RootDomainUnitId",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.RootDomainUnitId),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.Id),
    );
  }
  /**
   * The LastUpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedAt() {
    return this.readOutput(
      "LastUpdatedAt",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.LastUpdatedAt),
    );
  }
  /**
   * The ManagedAccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ManagedAccountId() {
    return this.readOutput(
      "ManagedAccountId",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.ManagedAccountId),
    );
  }
  /**
   * The PortalUrl getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PortalUrl() {
    return this.readOutput(
      "PortalUrl",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.PortalUrl),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.Status),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDomainOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSDomainOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDomainDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDomainDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSDomainResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDomainResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDomainResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDomainResource(fields);
}

/**
 * The AWSDomain function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDomain = Effect.fn("AWSDomain")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDomainProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDomainPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDomainResourceTypeSchema,
    {
      propsSchema: AWSDomainPropsSchema,
      requestSchema: AWSDomainRequestSchema,
      outputsSchema: AWSDomainOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDomainResource = createAWSDomainDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
