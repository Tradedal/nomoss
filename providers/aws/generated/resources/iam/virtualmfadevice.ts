// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[\\w+=,.@-]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("(\\u002F)|(\\u002F[\\u0021-\\u007F]+\\u002F)", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[\\w+=/:,.@-]+", "u"),
);

const Tag = Schema.Struct({
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  VirtualMfaDeviceName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(226),
      resourcePattern_1,
    ),
  ),
  Path: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_2,
    ),
  ),
  Users: Schema.Array(Schema.String),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSVirtualMFADeviceProps =
  typeof AWSVirtualMFADevicePropsSchema.Type;

export const AWSVirtualMFADeviceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iam",
    resource: "virtualmfadevice",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["VirtualMfaDeviceName"], ["Path"]],
    },
    primaryIdentifier: ["/properties/SerialNumber"],
  });

export const AWSVirtualMFADevicePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSVirtualMFADeviceResourceSchema,
);

export type AWSVirtualMFADeviceOutputs =
  typeof AWSVirtualMFADeviceOutputsSchema.Type;

export const AWSVirtualMFADeviceOutputsSchema = Schema.Struct({
  SerialNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(9),
      Schema.isMaxCodePoints(256),
      resourcePattern_3,
    ),
  ),
});

export type AWSVirtualMFADeviceRequest =
  typeof AWSVirtualMFADeviceRequestSchema.Type;

export const AWSVirtualMFADeviceRequestSchema = ResourceInputProperties;

export const AWSVirtualMFADeviceResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("iam"),
  resource: Schema.Literal("virtualmfadevice"),
});

/**
 * The AWSVirtualMFADeviceResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSVirtualMFADeviceResource<
  Props = AWSVirtualMFADeviceProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "iam";
  readonly resource: "virtualmfadevice";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "iam",
        resource: "virtualmfadevice",
      },
    });
  }
  /**
   * The SerialNumber getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get SerialNumber(): Required<AWSVirtualMFADeviceOutputs>["SerialNumber"] {
    const value: Required<AWSVirtualMFADeviceOutputs>["SerialNumber"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "SerialNumber",
        Schema.requiredKey(
          AWSVirtualMFADeviceOutputsSchema.fields.SerialNumber,
        ),
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSVirtualMFADeviceOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSVirtualMFADeviceOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSVirtualMFADeviceDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSVirtualMFADeviceDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVirtualMFADeviceResource<Props> {
  const resource: AWSVirtualMFADeviceResource<Props> =
    new AWSVirtualMFADeviceResource<Props>(key, props, binding);
  return resource;
}

export const AWSVirtualMFADevice = Effect.fn("AWSVirtualMFADevice")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSVirtualMFADeviceProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSVirtualMFADevicePropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSVirtualMFADeviceResourceTypeSchema, {
      propsSchema: AWSVirtualMFADevicePropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSVirtualMFADeviceRequestSchema,
      outputsSchema: AWSVirtualMFADeviceOutputsSchema,
      props,
    });
    const resource: AWSVirtualMFADeviceResource =
      createAWSVirtualMFADeviceDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
