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

/**
 * The AWSVirtualMFADeviceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVirtualMFADeviceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iam"),
  resource: Schema.tag("virtualmfadevice"),
});

/**
 * The AWSVirtualMFADeviceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVirtualMFADeviceResource<
  Props = AWSVirtualMFADeviceProps,
> extends ResourceDeclaration<
  typeof AWSVirtualMFADeviceResourceTypeSchema.Type,
  Props
> {
  /**
   * The SerialNumber getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SerialNumber() {
    return this.readOutput(
      "SerialNumber",
      Schema.requiredKey(AWSVirtualMFADeviceOutputsSchema.fields.SerialNumber),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVirtualMFADeviceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSVirtualMFADeviceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSVirtualMFADeviceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVirtualMFADeviceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVirtualMFADeviceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVirtualMFADeviceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVirtualMFADeviceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVirtualMFADeviceResource(fields);
}

/**
 * The AWSVirtualMFADevice function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVirtualMFADevice = Effect.fn("AWSVirtualMFADevice")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSVirtualMFADeviceProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSVirtualMFADevicePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSVirtualMFADeviceResourceTypeSchema,
      {
        propsSchema: AWSVirtualMFADevicePropsSchema,
        requestSchema: AWSVirtualMFADeviceRequestSchema,
        outputsSchema: AWSVirtualMFADeviceOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSVirtualMFADeviceResource =
      createAWSVirtualMFADeviceDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
