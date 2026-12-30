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
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[\\w+=\\/,.@-]+:[a-zA-Z0-9\\-]+:[a-zA-Z0-9\\-]*:[0-9]{0,12}:[a-zA-Z0-9\\-\\/\\._]+$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^(https:\\/\\/)[a-z0-9]+([\\-\\.]{1}[a-z0-9]+)*\\.[a-z]{2,32}(:[0-9]{1,5})?(\\/.*)?$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{1,9}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[\\w+=\\/,.@-]+:kms:[a-zA-Z0-9\\-]*:[0-9]{0,12}:key\\/[a-zA-Z0-9-]+$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9]{9}$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[a-z]{2}[a-z0-9]{6}$", "u"),
);

const Hour = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(23).annotate({
    expected: "a value less than or equal to 23",
    identifier: "Hour",
  }),
);

const Minute = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(59).annotate({
    expected: "a value less than or equal to 59",
    identifier: "Minute",
  }),
);

const DayOfWeek = Schema.Literals([
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
  "SUNDAY",
]).annotate({ identifier: "DayOfWeek" });

const MaintenanceWindow = Schema.Struct({
  Type: Schema.Literals(["SYSTEM", "CUSTOM"]).annotate({
    description: "The type of maintenance window.",
  }),
  StartTimeHour: Schema.optionalKey(Hour),
  StartTimeMinute: Schema.optionalKey(Minute),
  EndTimeHour: Schema.optionalKey(Hour),
  EndTimeMinute: Schema.optionalKey(Minute),
  DaysOfTheWeek: Schema.optionalKey(
    Schema.Array(DayOfWeek)
      .annotate({ description: "The date of maintenance window." })
      .check(Schema.isMinLength(1), Schema.isMaxLength(7), Schema.isUnique()),
  ),
  ApplyTimeOf: Schema.optionalKey(
    Schema.Literals(["UTC", "DEVICE"]).annotate({
      description: "The desired time zone maintenance window.",
    }),
  ),
}).annotate({ identifier: "MaintenanceWindow" });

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
      "The value for the tag. You can specify a value that is 1 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the environment.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_2,
    ),
  ),
  DesktopArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the desktop to stream from Amazon WorkSpaces, WorkSpaces Web, or AppStream 2.0.",
  }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_3,
  ),
  DesktopEndpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL for the identity provider login (only for environments that use AppStream 2.0).",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      resourcePattern_4,
    ),
  ),
  SoftwareSetUpdateSchedule: Schema.optionalKey(
    Schema.Literals(["USE_MAINTENANCE_WINDOW", "APPLY_IMMEDIATELY"]).annotate({
      description:
        "An option to define if software updates should be applied within a maintenance window.",
    }),
  ),
  MaintenanceWindow: Schema.optionalKey(MaintenanceWindow),
  SoftwareSetUpdateMode: Schema.optionalKey(
    Schema.Literals(["USE_LATEST", "USE_DESIRED"]).annotate({
      description: "An option to define which software updates to apply.",
    }),
  ),
  DesiredSoftwareSetId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the software set to apply.",
    }).check(resourcePattern_5),
  ),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the AWS Key Management Service key used to encrypt the environment.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_6,
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
  DeviceCreationTags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "An array of key-value pairs to apply to the newly created devices for this environment.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSEnvironmentProps = typeof AWSEnvironmentPropsSchema.Type;

export const AWSEnvironmentResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "workspacesthinclient",
    resource: "environment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["KmsKeyArn"], ["DesktopArn"]],
    },
    primaryIdentifier: ["/properties/Id"],
  },
);

export const AWSEnvironmentPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSEnvironmentResourceSchema,
);

export type AWSEnvironmentOutputs = typeof AWSEnvironmentOutputsSchema.Type;

export const AWSEnvironmentOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "Unique identifier of the environment.",
    }).check(resourcePattern_7),
  ),
  ActivationCode: Schema.optionalKey(
    Schema.String.annotate({
      description: "Activation code for devices associated with environment.",
    }).check(resourcePattern_8),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The environment ARN." }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The timestamp in unix epoch format when environment was created.",
    }),
  ),
  DesktopType: Schema.optionalKey(
    Schema.Literals(["workspaces", "appstream", "workspaces-web"]).annotate({
      description: "The type of VDI.",
    }),
  ),
  RegisteredDevicesCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Number of devices registered to the environment.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The timestamp in unix epoch format when environment was last updated.",
    }),
  ),
  PendingSoftwareSetId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the software set that is pending to be installed.",
    }).check(resourcePattern_5),
  ),
  PendingSoftwareSetVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The version of the software set that is pending to be installed.",
    }),
  ),
  SoftwareSetComplianceStatus: Schema.optionalKey(
    Schema.Literals([
      "COMPLIANT",
      "NOT_COMPLIANT",
      "NO_REGISTERED_DEVICES",
    ]).annotate({
      description:
        "Describes if the software currently installed on all devices in the environment is a supported version.",
    }),
  ),
});

export type AWSEnvironmentRequest = typeof AWSEnvironmentRequestSchema.Type;

export const AWSEnvironmentRequestSchema = ResourceInputProperties;

/**
 * The AWSEnvironmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEnvironmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("workspacesthinclient"),
  resource: Schema.tag("environment"),
});

/**
 * The AWSEnvironmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEnvironmentResource<
  Props = AWSEnvironmentProps,
> extends ResourceDeclaration<
  typeof AWSEnvironmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.Id),
    );
  }
  /**
   * The ActivationCode getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ActivationCode() {
    return this.readOutput(
      "ActivationCode",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.ActivationCode),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The DesktopType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DesktopType() {
    return this.readOutput(
      "DesktopType",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.DesktopType),
    );
  }
  /**
   * The RegisteredDevicesCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RegisteredDevicesCount() {
    return this.readOutput(
      "RegisteredDevicesCount",
      Schema.requiredKey(
        AWSEnvironmentOutputsSchema.fields.RegisteredDevicesCount,
      ),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The PendingSoftwareSetId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PendingSoftwareSetId() {
    return this.readOutput(
      "PendingSoftwareSetId",
      Schema.requiredKey(
        AWSEnvironmentOutputsSchema.fields.PendingSoftwareSetId,
      ),
    );
  }
  /**
   * The PendingSoftwareSetVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PendingSoftwareSetVersion() {
    return this.readOutput(
      "PendingSoftwareSetVersion",
      Schema.requiredKey(
        AWSEnvironmentOutputsSchema.fields.PendingSoftwareSetVersion,
      ),
    );
  }
  /**
   * The SoftwareSetComplianceStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SoftwareSetComplianceStatus() {
    return this.readOutput(
      "SoftwareSetComplianceStatus",
      Schema.requiredKey(
        AWSEnvironmentOutputsSchema.fields.SoftwareSetComplianceStatus,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEnvironmentOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEnvironmentOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEnvironmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEnvironmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEnvironmentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEnvironmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEnvironmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEnvironmentResource(fields);
}

/**
 * The AWSEnvironment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEnvironment = Effect.fn("AWSEnvironment")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEnvironmentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSEnvironmentPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEnvironmentResourceTypeSchema,
    {
      propsSchema: AWSEnvironmentPropsSchema,
      requestSchema: AWSEnvironmentRequestSchema,
      outputsSchema: AWSEnvironmentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEnvironmentResource = createAWSEnvironmentDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
