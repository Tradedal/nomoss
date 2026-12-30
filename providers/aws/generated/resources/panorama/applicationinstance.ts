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
  new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp("^.*$", "u"));

const resourcePattern_3 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9][-.a-z0-9]{0,62}:iam::[0-9]{12}:role\\/.+$",
    "u",
  ),
);

const DefaultRuntimeContextDevice = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]+$",
    identifier: "DefaultRuntimeContextDevice",
  }),
);

const Description = Schema.String.check(
  Schema.isMaxCodePoints(255),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^.*$",
    identifier: "Description",
  }),
);

const ApplicationInstanceId = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]+$",
    identifier: "ApplicationInstanceId",
  }),
);

const ManifestOverridesPayloadData = Schema.String.check(
  Schema.isMaxCodePoints(51200),
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp ^.+$",
    identifier: "ManifestOverridesPayloadData",
  }),
);

const ManifestOverridesPayload = Schema.Struct({
  PayloadData: Schema.optionalKey(ManifestOverridesPayloadData),
}).annotate({
  description:
    "Parameter overrides for an application instance. This is a JSON document that has a single key (``PayloadData``) where the value is an escaped string representation of the overrides document.",
  identifier: "ManifestOverridesPayload",
});

const RuntimeRoleArn = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255),
  resourcePattern_4.annotate({
    expected:
      "a string matching the RegExp ^arn:[a-z0-9][-.a-z0-9]{0,62}:iam::[0-9]{12}:role\\/.+$",
    identifier: "RuntimeRoleArn",
  }),
);

const Name = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]+$",
    identifier: "Name",
  }),
);

const ManifestPayloadData = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(51200),
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp ^.+$",
    identifier: "ManifestPayloadData",
  }),
);

const ManifestPayload = Schema.Struct({
  PayloadData: Schema.optionalKey(ManifestPayloadData),
}).annotate({
  description:
    "A application verion's manifest file. This is a JSON document that has a single key (``PayloadData``) where the value is an escaped string representation of the application manifest (``graph.json``). This file is located in the ``graphs`` folder in your application source.",
  identifier: "ManifestPayload",
});

const Tag = Schema.Struct({
  Value: Schema.String.annotate({ description: "" }).check(
    Schema.isMaxCodePoints(256),
    resourcePattern_3,
  ),
  Key: Schema.String.annotate({ description: "" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_3,
  ),
}).annotate({ description: "", identifier: "Tag" });

const TagList = Schema.Array(Tag)
  .annotate({ description: "List of tags" })
  .check(
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "TagList",
    }),
  );

const ResourceInputProperties = Schema.Struct({
  DefaultRuntimeContextDevice: DefaultRuntimeContextDevice,
  Description: Schema.optionalKey(Description),
  ApplicationInstanceIdToReplace: Schema.optionalKey(ApplicationInstanceId),
  ManifestOverridesPayload: Schema.optionalKey(ManifestOverridesPayload),
  RuntimeRoleArn: Schema.optionalKey(RuntimeRoleArn),
  Name: Schema.optionalKey(Name),
  ManifestPayload: ManifestPayload,
  Tags: Schema.optionalKey(TagList),
});

const ApplicationInstanceArn = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "ApplicationInstanceArn",
  }),
);

const ApplicationInstanceStatus = Schema.Literals([
  "DEPLOYMENT_PENDING",
  "DEPLOYMENT_REQUESTED",
  "DEPLOYMENT_IN_PROGRESS",
  "DEPLOYMENT_ERROR",
  "DEPLOYMENT_SUCCEEDED",
  "REMOVAL_PENDING",
  "REMOVAL_REQUESTED",
  "REMOVAL_IN_PROGRESS",
  "REMOVAL_FAILED",
  "REMOVAL_SUCCEEDED",
]).annotate({ identifier: "ApplicationInstanceStatus" });

const ApplicationInstanceHealthStatus = Schema.Literals([
  "RUNNING",
  "ERROR",
  "NOT_AVAILABLE",
]).annotate({ identifier: "ApplicationInstanceHealthStatus" });

const ApplicationInstanceStatusDescription = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "ApplicationInstanceStatusDescription",
  }),
);

const DeviceName = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]+$",
    identifier: "DeviceName",
  }),
);

const Timestamp = Schema.Number.check(
  Schema.isInt().annotate({ expected: "an integer", identifier: "Timestamp" }),
);

export type AWSApplicationInstanceProps =
  typeof AWSApplicationInstancePropsSchema.Type;

export const AWSApplicationInstanceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "panorama",
    resource: "applicationinstance",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Name"],
        ["Description"],
        ["ManifestPayload"],
        ["ManifestOverridesPayload"],
        ["RuntimeRoleArn"],
        ["DefaultRuntimeContextDevice"],
        ["ApplicationInstanceIdToReplace"],
      ],
    },
    primaryIdentifier: ["/properties/ApplicationInstanceId"],
  });

export const AWSApplicationInstancePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSApplicationInstanceResourceSchema,
);

export type AWSApplicationInstanceOutputs =
  typeof AWSApplicationInstanceOutputsSchema.Type;

export const AWSApplicationInstanceOutputsSchema = Schema.Struct({
  ApplicationInstanceId: Schema.optionalKey(ApplicationInstanceId),
  Arn: Schema.optionalKey(ApplicationInstanceArn),
  Status: Schema.optionalKey(ApplicationInstanceStatus),
  HealthStatus: Schema.optionalKey(ApplicationInstanceHealthStatus),
  StatusDescription: Schema.optionalKey(ApplicationInstanceStatusDescription),
  DefaultRuntimeContextDeviceName: Schema.optionalKey(DeviceName),
  CreatedTime: Schema.optionalKey(Timestamp),
  LastUpdatedTime: Schema.optionalKey(Timestamp),
});

export type AWSApplicationInstanceRequest =
  typeof AWSApplicationInstanceRequestSchema.Type;

export const AWSApplicationInstanceRequestSchema = ResourceInputProperties;

/**
 * The AWSApplicationInstanceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApplicationInstanceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("panorama"),
  resource: Schema.tag("applicationinstance"),
});

/**
 * The AWSApplicationInstanceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApplicationInstanceResource<
  Props = AWSApplicationInstanceProps,
> extends ResourceDeclaration<
  typeof AWSApplicationInstanceResourceTypeSchema.Type,
  Props
> {
  /**
   * The ApplicationInstanceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationInstanceId() {
    return this.readOutput(
      "ApplicationInstanceId",
      Schema.requiredKey(
        AWSApplicationInstanceOutputsSchema.fields.ApplicationInstanceId,
      ),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSApplicationInstanceOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSApplicationInstanceOutputsSchema.fields.Status),
    );
  }
  /**
   * The HealthStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get HealthStatus() {
    return this.readOutput(
      "HealthStatus",
      Schema.requiredKey(
        AWSApplicationInstanceOutputsSchema.fields.HealthStatus,
      ),
    );
  }
  /**
   * The StatusDescription getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusDescription() {
    return this.readOutput(
      "StatusDescription",
      Schema.requiredKey(
        AWSApplicationInstanceOutputsSchema.fields.StatusDescription,
      ),
    );
  }
  /**
   * The DefaultRuntimeContextDeviceName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DefaultRuntimeContextDeviceName() {
    return this.readOutput(
      "DefaultRuntimeContextDeviceName",
      Schema.requiredKey(
        AWSApplicationInstanceOutputsSchema.fields
          .DefaultRuntimeContextDeviceName,
      ),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(
        AWSApplicationInstanceOutputsSchema.fields.CreatedTime,
      ),
    );
  }
  /**
   * The LastUpdatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedTime() {
    return this.readOutput(
      "LastUpdatedTime",
      Schema.requiredKey(
        AWSApplicationInstanceOutputsSchema.fields.LastUpdatedTime,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSApplicationInstanceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSApplicationInstanceOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSApplicationInstanceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApplicationInstanceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSApplicationInstanceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApplicationInstanceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApplicationInstanceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApplicationInstanceResource(fields);
}

/**
 * The AWSApplicationInstance function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApplicationInstance = Effect.fn("AWSApplicationInstance")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSApplicationInstanceProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSApplicationInstancePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSApplicationInstanceResourceTypeSchema,
      {
        propsSchema: AWSApplicationInstancePropsSchema,
        requestSchema: AWSApplicationInstanceRequestSchema,
        outputsSchema: AWSApplicationInstanceOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSApplicationInstanceResource =
      createAWSApplicationInstanceDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
