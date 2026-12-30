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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^(?!\\s*$).{1,256}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^.{0,1024}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "(Mon|Tue|Wed|Thu|Fri|Sat|Sun):([01]\\d|2[0-3]):([0-5]\\d)",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9]+", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z\\-]*:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:partner-app\\/app-[A-Z0-9]{12}$",
    "u",
  ),
);

const ResourceInputAlternatives = Schema.Literals([
  "lakera-guard",
  "comet",
  "deepchecks-llm-evaluation",
  "fiddler",
]).annotate({ description: "The type of PartnerApp." });

const PartnerAppAdminUserList = Schema.String.annotate({
  description: "A collection of AdminUsers for the PartnerApp",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "PartnerAppAdminUserList",
  }),
);

const ResourceInputItems = Schema.Array(PartnerAppAdminUserList)
  .annotate({
    description:
      "A list of users with administrator privileges for the PartnerApp.",
  })
  .check(Schema.isMinLength(0), Schema.isMaxLength(5), Schema.isUnique());

const PartnerAppConfig = Schema.Struct({
  AdminUsers: Schema.optionalKey(ResourceInputItems),
  Arguments: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String.check(Schema.isMaxCodePoints(1024), resourcePattern_2),
        ResourceOutputSchema(
          Schema.String.check(Schema.isMaxCodePoints(1024), resourcePattern_2),
        ).annotate({ expected: "ResourceOutput" }),
      ]),
    )
      .annotate({
        description: "A list of arguments to pass to the PartnerApp.",
      })
      .check(Schema.isMaxProperties(5)),
  ),
}).annotate({
  description: "A collection of configuration settings for the PartnerApp.",
  identifier: "PartnerAppConfig",
});

const PartnerAppMaintenanceConfig = Schema.Struct({
  MaintenanceWindowStart: Schema.String.annotate({
    description:
      "The maintenance window start day and time for the PartnerApp.",
  }).check(Schema.isMaxCodePoints(9), resourcePattern_3),
}).annotate({
  description:
    "A collection of settings that specify the maintenance schedule for the PartnerApp.",
  identifier: "PartnerAppMaintenanceConfig",
});

const Tag = Schema.Struct({
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems_1 = Schema.Array(Tag)
  .annotate({ description: "A list of tags to apply to the PartnerApp." })
  .check(Schema.isMinLength(0), Schema.isMaxLength(50));

const PartnerAppConfig_1 = Schema.Struct({
  AdminUsers: Schema.optionalKey(ResourceInputItems),
  Arguments: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String.check(Schema.isMaxCodePoints(1024), resourcePattern_2),
    )
      .annotate({
        description: "A list of arguments to pass to the PartnerApp.",
      })
      .check(Schema.isMaxProperties(5)),
  ),
}).annotate({
  description: "A collection of configuration settings for the PartnerApp.",
  identifier: "PartnerAppConfig_1",
});

export type AWSPartnerAppProps = typeof AWSPartnerAppPropsSchema.Type;

export const AWSPartnerAppResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "sagemaker",
  resource: "partnerapp",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["Name"],
      ["Type"],
      ["ExecutionRoleArn"],
      ["AuthType"],
      ["KmsKeyId"],
    ],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSPartnerAppPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({
      description: "A name for the PartnerApp.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_4,
    ),
    Type: ResourceInputAlternatives,
    ExecutionRoleArn: Schema.String.annotate({
      description: "The execution role for the user.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_5,
    ),
    KmsKeyId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The AWS KMS customer managed key used to encrypt the data associated with the PartnerApp.",
      }).check(Schema.isMaxCodePoints(2048), resourcePattern_6),
    ),
    Tier: Schema.String.annotate({
      description: "The tier of the PartnerApp.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
    EnableIamSessionBasedIdentity: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Enables IAM Session based Identity for PartnerApp.",
      }),
    ),
    EnableAutoMinorVersionUpgrade: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Enables automatic minor version upgrades for the PartnerApp.",
      }),
    ),
    AppVersion: Schema.optionalKey(
      Schema.String.annotate({
        description: "The version of the PartnerApp.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
    ),
    ApplicationConfig: Schema.optionalKey(PartnerAppConfig),
    AuthType: Schema.Literal("IAM").annotate({
      description: "The Auth type of PartnerApp.",
    }),
    MaintenanceConfig: Schema.optionalKey(PartnerAppMaintenanceConfig),
    ClientToken: Schema.optionalKey(
      Schema.String.annotate({
        description: "The client token for the PartnerApp.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(36),
        resourcePattern_7,
      ),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_1),
  }),
  AWSPartnerAppResourceSchema,
);

export type AWSPartnerAppOutputs = typeof AWSPartnerAppOutputsSchema.Type;

export const AWSPartnerAppOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the created PartnerApp.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_8,
    ),
  ),
  BaseUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "The AppServerUrl based on app and account-info.",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
  CurrentVersionEolDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The end-of-life date for the current version of the PartnerApp.",
    }),
  ),
});

export type AWSPartnerAppRequest = typeof AWSPartnerAppRequestSchema.Type;

export const AWSPartnerAppRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({
    description: "A name for the PartnerApp.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_4,
  ),
  Type: ResourceInputAlternatives,
  ExecutionRoleArn: Schema.String.annotate({
    description: "The execution role for the user.",
  }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_5,
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS KMS customer managed key used to encrypt the data associated with the PartnerApp.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_6),
  ),
  Tier: Schema.String.annotate({
    description: "The tier of the PartnerApp.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  EnableIamSessionBasedIdentity: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Enables IAM Session based Identity for PartnerApp.",
    }),
  ),
  EnableAutoMinorVersionUpgrade: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Enables automatic minor version upgrades for the PartnerApp.",
    }),
  ),
  AppVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: "The version of the PartnerApp.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
  ApplicationConfig: Schema.optionalKey(PartnerAppConfig_1),
  AuthType: Schema.Literal("IAM").annotate({
    description: "The Auth type of PartnerApp.",
  }),
  MaintenanceConfig: Schema.optionalKey(PartnerAppMaintenanceConfig),
  ClientToken: Schema.optionalKey(
    Schema.String.annotate({
      description: "The client token for the PartnerApp.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(36),
      resourcePattern_7,
    ),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_1),
});

/**
 * The AWSPartnerAppResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPartnerAppResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("partnerapp"),
});

/**
 * The AWSPartnerAppResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPartnerAppResource<
  Props = AWSPartnerAppProps,
> extends ResourceDeclaration<
  typeof AWSPartnerAppResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSPartnerAppOutputsSchema.fields.Arn),
    );
  }
  /**
   * The BaseUrl getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BaseUrl() {
    return this.readOutput(
      "BaseUrl",
      Schema.requiredKey(AWSPartnerAppOutputsSchema.fields.BaseUrl),
    );
  }
  /**
   * The CurrentVersionEolDate getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CurrentVersionEolDate() {
    return this.readOutput(
      "CurrentVersionEolDate",
      Schema.requiredKey(
        AWSPartnerAppOutputsSchema.fields.CurrentVersionEolDate,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPartnerAppOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPartnerAppOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPartnerAppDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPartnerAppDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPartnerAppResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPartnerAppResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPartnerAppResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPartnerAppResource(fields);
}

/**
 * The AWSPartnerApp function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPartnerApp = Effect.fn("AWSPartnerApp")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPartnerAppProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPartnerAppPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPartnerAppResourceTypeSchema,
    {
      propsSchema: AWSPartnerAppPropsSchema,
      requestSchema: AWSPartnerAppRequestSchema,
      outputsSchema: AWSPartnerAppOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPartnerAppResource = createAWSPartnerAppDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
