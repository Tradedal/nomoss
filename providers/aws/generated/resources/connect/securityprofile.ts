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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?!aws:|connect:)[\\p{L}\\p{Z}\\p{N}\\-_.:=@'|]+$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]+$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[ a-zA-Z0-9_@-]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/security-profile\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("[a-z]{2}(-[a-z]+){1,2}(-[0-9])?", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description:
      "The list of tags that a security profile uses to restrict access to resources in Amazon Connect.",
  })
  .check(Schema.isMaxLength(2), Schema.isUnique());

const Permission = Schema.String.annotate({
  description: "A permission associated with the security profile.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(128).annotate({
    expected: "a string with at most 128 code points",
    identifier: "Permission",
  }),
);

const ResourceInputItems_1 = Schema.Array(Permission)
  .annotate({ description: "Permissions assigned to the security profile." })
  .check(Schema.isMaxLength(500), Schema.isUnique());

const ResourceName = Schema.String.annotate({
  description:
    "A resource that a security profile applies tag or hierarchy restrictions to in Amazon Connect.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(128).annotate({
    expected: "a string with at most 128 code points",
    identifier: "ResourceName",
  }),
);

const ResourceInputItems_2 = Schema.Array(ResourceName)
  .annotate({
    description:
      "The list of resources that a security profile applies tag restrictions to in Amazon Connect.",
  })
  .check(Schema.isMaxLength(10), Schema.isUnique());

const ResourceInputItems_3 = Schema.Array(ResourceName)
  .annotate({
    description:
      "The list of resources that a security profile applies hierarchy restrictions to in Amazon Connect.",
  })
  .check(Schema.isMaxLength(10), Schema.isUnique());

const ApplicationPermission = Schema.String.annotate({
  description: "The permissions that the agent is granted on the application.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(128).annotate({
    expected: "a string with at most 128 code points",
    identifier: "ApplicationPermission",
  }),
);

const Application = Schema.Struct({
  ApplicationPermissions: Schema.Array(ApplicationPermission)
    .annotate({
      description:
        "The permissions that the agent is granted on the application",
    })
    .check(Schema.isMaxLength(10), Schema.isUnique()),
  Namespace: Schema.String.annotate({
    description:
      "Namespace of the application that you want to give access to.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Type: Schema.optionalKey(
    Schema.Literals(["MCP", "THIRD_PARTY_APPLICATION"]).annotate({
      description: "The type of the application.",
    }),
  ),
}).annotate({
  description: "A third-party application's metadata.",
  identifier: "Application",
});

const ResourceInputItems_4 = Schema.Array(Application)
  .annotate({
    description:
      "A list of third-party applications that the security profile will give access to.",
  })
  .check(Schema.isMaxLength(10), Schema.isUnique());

const FlowModule = Schema.Struct({
  Type: Schema.String.annotate({
    description: "The type of the first-party application",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  FlowModuleId: Schema.String.annotate({
    description:
      "The identifier of the application that you want to give access to.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({
  description: "A first-party application's metadata.",
  identifier: "FlowModule",
});

const ResourceInputItems_5 = Schema.Array(FlowModule)
  .annotate({
    description:
      "The list of flow-module resources to be linked to a security profile in Amazon Connect.",
  })
  .check(Schema.isMaxLength(10), Schema.isUnique());

const ResourceInputItems_6 = Schema.Array(Tag)
  .annotate({
    description:
      "The tags used to organize, track, or control access for this resource.",
  })
  .check(Schema.isMaxLength(50), Schema.isUnique());

const PrimaryAttributeValue = Schema.Struct({
  AccessType: Schema.Literal("ALLOW").annotate({
    description:
      'Specifies the type of access granted. Currently, only "ALLOW" is supported',
  }),
  AttributeName: Schema.String.annotate({
    description: "The name of the primary attribute.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(127),
    resourcePattern_2,
  ),
  Values: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1000),
      resourcePattern_3,
    ),
  )
    .annotate({
      description:
        "An array of allowed primary values for the specified primary attribute.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(2), Schema.isUnique()),
}).annotate({
  description:
    "An object defining the access control for a specific attribute and its values.",
  identifier: "PrimaryAttributeValue",
});

const PrimaryAttributeAccessControlConfigurationItem = Schema.Struct({
  PrimaryAttributeValues: Schema.Array(PrimaryAttributeValue)
    .annotate({ description: "An array of PrimaryAttributeValue objects." })
    .check(Schema.isMinLength(1), Schema.isMaxLength(5), Schema.isUnique()),
}).annotate({
  description: "Contains the configuration for record-based access control.",
  identifier: "PrimaryAttributeAccessControlConfigurationItem",
});

const DataTableAccessControlConfiguration = Schema.Struct({
  PrimaryAttributeAccessControlConfiguration: Schema.optionalKey(
    PrimaryAttributeAccessControlConfigurationItem,
  ),
}).annotate({
  description: "Defines the access control configuration for data tables.",
  identifier: "DataTableAccessControlConfiguration",
});

const ResourceInputProperties = Schema.Struct({
  DataTableAccessControlConfiguration: Schema.optionalKey(
    DataTableAccessControlConfiguration,
  ),
});

export type AWSSecurityProfileProps = typeof AWSSecurityProfilePropsSchema.Type;

export const AWSSecurityProfileResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "connect",
    resource: "securityprofile",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["SecurityProfileName"], ["InstanceArn"]],
    },
    primaryIdentifier: ["/properties/SecurityProfileArn"],
  });

export const AWSSecurityProfilePropsSchema = annotateResourceSchema(
  Schema.Struct({
    AllowedAccessControlTags: Schema.optionalKey(ResourceInputItems),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the security profile.",
      }).check(Schema.isMaxCodePoints(250)),
    ),
    InstanceArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("connect"),
            resource: Schema.Literal("instance"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The identifier of the Amazon Connect instance.",
      }).check(resourcePattern_4),
    ]),
    Permissions: Schema.optionalKey(ResourceInputItems_1),
    SecurityProfileName: Schema.String.annotate({
      description: "The name of the security profile.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(127),
      resourcePattern_5,
    ),
    TagRestrictedResources: Schema.optionalKey(ResourceInputItems_2),
    HierarchyRestrictedResources: Schema.optionalKey(ResourceInputItems_3),
    AllowedAccessControlHierarchyGroupId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The identifier of the hierarchy group that a security profile uses to restrict access to resources in Amazon Connect.",
      }).check(Schema.isMaxCodePoints(127), resourcePattern_6),
    ),
    Applications: Schema.optionalKey(ResourceInputItems_4),
    AllowedFlowModules: Schema.optionalKey(ResourceInputItems_5),
    Tags: Schema.optionalKey(ResourceInputItems_6),
    GranularAccessControlConfiguration: Schema.optionalKey(
      ResourceInputProperties,
    ),
  }),
  AWSSecurityProfileResourceSchema,
);

export type AWSSecurityProfileOutputs =
  typeof AWSSecurityProfileOutputsSchema.Type;

export const AWSSecurityProfileOutputsSchema = Schema.Struct({
  SecurityProfileArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) for the security profile.",
    }).check(resourcePattern_7),
  ),
  LastModifiedRegion: Schema.optionalKey(
    Schema.String.annotate({
      description: "The AWS Region where this resource was last modified.",
    }).check(resourcePattern_8),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The timestamp when this resource was last modified.",
    }).check(Schema.isFinite()),
  ),
});

export type AWSSecurityProfileRequest =
  typeof AWSSecurityProfileRequestSchema.Type;

export const AWSSecurityProfileRequestSchema = Schema.Struct({
  AllowedAccessControlTags: Schema.optionalKey(ResourceInputItems),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the security profile.",
    }).check(Schema.isMaxCodePoints(250)),
  ),
  InstanceArn: Schema.String.annotate({
    description: "The identifier of the Amazon Connect instance.",
  }).check(resourcePattern_4),
  Permissions: Schema.optionalKey(ResourceInputItems_1),
  SecurityProfileName: Schema.String.annotate({
    description: "The name of the security profile.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(127),
    resourcePattern_5,
  ),
  TagRestrictedResources: Schema.optionalKey(ResourceInputItems_2),
  HierarchyRestrictedResources: Schema.optionalKey(ResourceInputItems_3),
  AllowedAccessControlHierarchyGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier of the hierarchy group that a security profile uses to restrict access to resources in Amazon Connect.",
    }).check(Schema.isMaxCodePoints(127), resourcePattern_6),
  ),
  Applications: Schema.optionalKey(ResourceInputItems_4),
  AllowedFlowModules: Schema.optionalKey(ResourceInputItems_5),
  Tags: Schema.optionalKey(ResourceInputItems_6),
  GranularAccessControlConfiguration: Schema.optionalKey(
    ResourceInputProperties,
  ),
});

/**
 * The AWSSecurityProfileResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSecurityProfileResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("securityprofile"),
});

/**
 * The AWSSecurityProfileResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSecurityProfileResource<
  Props = AWSSecurityProfileProps,
> extends ResourceDeclaration<
  typeof AWSSecurityProfileResourceTypeSchema.Type,
  Props
> {
  /**
   * The SecurityProfileArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SecurityProfileArn() {
    return this.readOutput(
      "SecurityProfileArn",
      Schema.requiredKey(
        AWSSecurityProfileOutputsSchema.fields.SecurityProfileArn,
      ),
    );
  }
  /**
   * The LastModifiedRegion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedRegion() {
    return this.readOutput(
      "LastModifiedRegion",
      Schema.requiredKey(
        AWSSecurityProfileOutputsSchema.fields.LastModifiedRegion,
      ),
    );
  }
  /**
   * The LastModifiedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime() {
    return this.readOutput(
      "LastModifiedTime",
      Schema.requiredKey(
        AWSSecurityProfileOutputsSchema.fields.LastModifiedTime,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSecurityProfileOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSecurityProfileOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSecurityProfileDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSecurityProfileDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSecurityProfileResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSecurityProfileResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSecurityProfileResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSecurityProfileResource(fields);
}

/**
 * The AWSSecurityProfile function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSecurityProfile = Effect.fn("AWSSecurityProfile")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSecurityProfileProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSSecurityProfilePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSecurityProfileResourceTypeSchema,
      {
        propsSchema: AWSSecurityProfilePropsSchema,
        requestSchema: AWSSecurityProfileRequestSchema,
        outputsSchema: AWSSecurityProfileOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSecurityProfileResource =
      createAWSSecurityProfileDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
