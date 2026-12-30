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
  new globalThis.RegExp("[a-zA-Z0-9-_]+", "u"),
);

const DeviceCreationFileList = Schema.Array(
  Schema.String.check(Schema.isMaxCodePoints(1024)),
).annotate({
  description: "sidewalk create device's file path",
  identifier: "DeviceCreationFileList",
});

const Role = Schema.String.annotate({ description: "sidewalk role" }).check(
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "Role",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  DestinationName: Schema.String.annotate({
    description: "Destination Name for import task",
  }).check(Schema.isMaxCodePoints(128), resourcePattern_1),
  Sidewalk: Schema.Struct({
    SidewalkManufacturingSn: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(64)),
    ),
    DeviceCreationFile: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(1024)),
    ),
    DeviceCreationFileList: Schema.optionalKey(DeviceCreationFileList),
    Role: Schema.optionalKey(Role),
  }).annotate({
    description: "sidewalk contain file for created device and role",
  }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSWirelessDeviceImportTaskProps =
  typeof AWSWirelessDeviceImportTaskPropsSchema.Type;

export const AWSWirelessDeviceImportTaskResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iotwireless",
    resource: "wirelessdeviceimporttask",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSWirelessDeviceImportTaskPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSWirelessDeviceImportTaskResourceSchema,
);

export type AWSWirelessDeviceImportTaskOutputs =
  typeof AWSWirelessDeviceImportTaskOutputsSchema.Type;

export const AWSWirelessDeviceImportTaskOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Id for Wireless Device Import Task, Returned upon successful start.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Arn for Wireless Device Import Task, Returned upon successful start.",
    }).check(Schema.isMaxCodePoints(128)),
  ),
  CreationDate: Schema.optionalKey(
    Schema.String.annotate({ description: "CreationDate for import task" }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals([
      "INITIALIZING",
      "INITIALIZED",
      "PENDING",
      "COMPLETE",
      "FAILED",
      "DELETING",
    ]).annotate({ description: "Status for import task" }),
  ),
  StatusReason: Schema.optionalKey(
    Schema.String.annotate({ description: "StatusReason for import task" }),
  ),
  InitializedImportedDevicesCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Initialized Imported Devices Count",
    }).check(Schema.isInt()),
  ),
  PendingImportedDevicesCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Pending Imported Devices Count",
    }).check(Schema.isInt()),
  ),
  OnboardedImportedDevicesCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Onboarded Imported Devices Count",
    }).check(Schema.isInt()),
  ),
  FailedImportedDevicesCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Failed Imported Devices Count",
    }).check(Schema.isInt()),
  ),
});

export type AWSWirelessDeviceImportTaskRequest =
  typeof AWSWirelessDeviceImportTaskRequestSchema.Type;

export const AWSWirelessDeviceImportTaskRequestSchema = ResourceInputProperties;

/**
 * The AWSWirelessDeviceImportTaskResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWirelessDeviceImportTaskResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotwireless"),
  resource: Schema.tag("wirelessdeviceimporttask"),
});

/**
 * The AWSWirelessDeviceImportTaskResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWirelessDeviceImportTaskResource<
  Props = AWSWirelessDeviceImportTaskProps,
> extends ResourceDeclaration<
  typeof AWSWirelessDeviceImportTaskResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSWirelessDeviceImportTaskOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSWirelessDeviceImportTaskOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreationDate getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationDate() {
    return this.readOutput(
      "CreationDate",
      Schema.requiredKey(
        AWSWirelessDeviceImportTaskOutputsSchema.fields.CreationDate,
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
      Schema.requiredKey(
        AWSWirelessDeviceImportTaskOutputsSchema.fields.Status,
      ),
    );
  }
  /**
   * The StatusReason getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusReason() {
    return this.readOutput(
      "StatusReason",
      Schema.requiredKey(
        AWSWirelessDeviceImportTaskOutputsSchema.fields.StatusReason,
      ),
    );
  }
  /**
   * The InitializedImportedDevicesCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InitializedImportedDevicesCount() {
    return this.readOutput(
      "InitializedImportedDevicesCount",
      Schema.requiredKey(
        AWSWirelessDeviceImportTaskOutputsSchema.fields
          .InitializedImportedDevicesCount,
      ),
    );
  }
  /**
   * The PendingImportedDevicesCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PendingImportedDevicesCount() {
    return this.readOutput(
      "PendingImportedDevicesCount",
      Schema.requiredKey(
        AWSWirelessDeviceImportTaskOutputsSchema.fields
          .PendingImportedDevicesCount,
      ),
    );
  }
  /**
   * The OnboardedImportedDevicesCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OnboardedImportedDevicesCount() {
    return this.readOutput(
      "OnboardedImportedDevicesCount",
      Schema.requiredKey(
        AWSWirelessDeviceImportTaskOutputsSchema.fields
          .OnboardedImportedDevicesCount,
      ),
    );
  }
  /**
   * The FailedImportedDevicesCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FailedImportedDevicesCount() {
    return this.readOutput(
      "FailedImportedDevicesCount",
      Schema.requiredKey(
        AWSWirelessDeviceImportTaskOutputsSchema.fields
          .FailedImportedDevicesCount,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSWirelessDeviceImportTaskOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSWirelessDeviceImportTaskOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSWirelessDeviceImportTaskDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWirelessDeviceImportTaskDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWirelessDeviceImportTaskResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWirelessDeviceImportTaskResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWirelessDeviceImportTaskResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWirelessDeviceImportTaskResource(fields);
}

/**
 * The AWSWirelessDeviceImportTask function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWirelessDeviceImportTask = Effect.fn(
  "AWSWirelessDeviceImportTask",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSWirelessDeviceImportTaskProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSWirelessDeviceImportTaskPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSWirelessDeviceImportTaskResourceTypeSchema,
    {
      propsSchema: AWSWirelessDeviceImportTaskPropsSchema,
      requestSchema: AWSWirelessDeviceImportTaskRequestSchema,
      outputsSchema: AWSWirelessDeviceImportTaskOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSWirelessDeviceImportTaskResource =
    createAWSWirelessDeviceImportTaskDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
