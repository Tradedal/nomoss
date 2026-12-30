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
  new globalThis.RegExp("^s3:\\/\\/([^/]+)\\/?(.*)$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9:_-]+", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^((?!aws:)[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("[\\S\\s]+", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z\\-]*:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
    "u",
  ),
);

const EdgeOutputConfig = Schema.Struct({
  S3OutputLocation: Schema.String.annotate({
    description: "The Amazon Simple Storage (S3) bucket URI",
  }).check(Schema.isMaxCodePoints(1024), resourcePattern_1),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The KMS key id used for encryption on the S3 bucket",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
}).annotate({ identifier: "EdgeOutputConfig" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_3,
  ),
  Value: Schema.String.annotate({
    description:
      "The key value of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_4),
}).annotate({
  description: "Key-value pair to associate as a tag for the resource",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag).annotate({
  description: "Associate tags with the resource",
});

export type AWSDeviceFleetProps = typeof AWSDeviceFleetPropsSchema.Type;

export const AWSDeviceFleetResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "sagemaker",
    resource: "devicefleet",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DeviceFleetName"]],
    },
    primaryIdentifier: ["/properties/DeviceFleetName"],
  },
);

export const AWSDeviceFleetPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "Description for the edge device fleet",
      }).check(Schema.isMaxCodePoints(800), resourcePattern_5),
    ),
    DeviceFleetName: Schema.String.annotate({
      description: "The name of the edge device fleet",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(63),
      resourcePattern_6,
    ),
    OutputConfig: EdgeOutputConfig,
    RoleArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("role"),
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
        description: "Role associated with the device fleet",
      }).check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_7,
      ),
    ]),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSDeviceFleetResourceSchema,
);

export type AWSDeviceFleetOutputs = typeof AWSDeviceFleetOutputsSchema.Type;

export const AWSDeviceFleetOutputsSchema = Schema.Struct({
  DeviceFleetName: Schema.String.annotate({
    description: "The name of the edge device fleet",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_6,
  ),
});

export type AWSDeviceFleetRequest = typeof AWSDeviceFleetRequestSchema.Type;

export const AWSDeviceFleetRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Description for the edge device fleet",
    }).check(Schema.isMaxCodePoints(800), resourcePattern_5),
  ),
  DeviceFleetName: Schema.String.annotate({
    description: "The name of the edge device fleet",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_6,
  ),
  OutputConfig: EdgeOutputConfig,
  RoleArn: Schema.String.annotate({
    description: "Role associated with the device fleet",
  }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_7,
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSDeviceFleetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDeviceFleetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("devicefleet"),
});

/**
 * The AWSDeviceFleetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDeviceFleetResource<
  Props = AWSDeviceFleetProps,
> extends ResourceDeclaration<
  typeof AWSDeviceFleetResourceTypeSchema.Type,
  Props
> {
  /**
   * The DeviceFleetName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DeviceFleetName() {
    return this.readOutput(
      "DeviceFleetName",
      AWSDeviceFleetOutputsSchema.fields.DeviceFleetName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDeviceFleetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDeviceFleetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDeviceFleetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDeviceFleetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDeviceFleetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDeviceFleetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDeviceFleetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDeviceFleetResource(fields);
}

/**
 * The AWSDeviceFleet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDeviceFleet = Effect.fn("AWSDeviceFleet")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDeviceFleetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDeviceFleetPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDeviceFleetResourceTypeSchema,
    {
      propsSchema: AWSDeviceFleetPropsSchema,
      requestSchema: AWSDeviceFleetRequestSchema,
      outputsSchema: AWSDeviceFleetOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDeviceFleetResource = createAWSDeviceFleetDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
