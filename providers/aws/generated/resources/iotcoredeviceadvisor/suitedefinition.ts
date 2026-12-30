// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const DevicePermissionRoleArn = Schema.String.annotate({
  description: "The device permission role arn of the test suite.",
}).check(
  Schema.isMinCodePoints(20),
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "DevicePermissionRoleArn",
  }),
);

const DeviceUnderTest = Schema.Struct({
  CertificateArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
    ),
  ),
  ThingArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
    ),
  ),
}).annotate({ identifier: "DeviceUnderTest" });

const Devices = Schema.Array(DeviceUnderTest)
  .annotate({ description: "The devices being tested in the test suite" })
  .check(
    Schema.isMinLength(0),
    Schema.isMaxLength(2).annotate({
      expected: "a value with a length of at most 2",
      identifier: "Devices",
    }),
  );

const IntendedForQualification = Schema.Boolean.annotate({
  description: "Whether the tests are intended for qualification in a suite.",
  identifier: "IntendedForQualification",
});

const RootGroup = Schema.String.annotate({
  description: "The root group of the test suite.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "RootGroup",
  }),
);

const SuiteDefinitionName = Schema.String.annotate({
  description: "The Name of the suite definition.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "SuiteDefinitionName",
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
  SuiteDefinitionConfiguration: Schema.Struct({
    DevicePermissionRoleArn: DevicePermissionRoleArn,
    Devices: Schema.optionalKey(Devices),
    IntendedForQualification: Schema.optionalKey(IntendedForQualification),
    RootGroup: RootGroup,
    SuiteDefinitionName: Schema.optionalKey(SuiteDefinitionName),
  }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSSuiteDefinitionProps = typeof AWSSuiteDefinitionPropsSchema.Type;

export const AWSSuiteDefinitionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iotcoredeviceadvisor",
    resource: "suitedefinition",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/SuiteDefinitionId"],
  });

export const AWSSuiteDefinitionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSuiteDefinitionResourceSchema,
);

export type AWSSuiteDefinitionOutputs =
  typeof AWSSuiteDefinitionOutputsSchema.Type;

export const AWSSuiteDefinitionOutputsSchema = Schema.Struct({
  SuiteDefinitionId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier for the suite definition.",
    }).check(Schema.isMinCodePoints(12), Schema.isMaxCodePoints(36)),
  ),
  SuiteDefinitionArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource name for the suite definition.",
    }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
  ),
  SuiteDefinitionVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: "The suite definition version of a test suite.",
    }).check(Schema.isMinCodePoints(2), Schema.isMaxCodePoints(255)),
  ),
});

export type AWSSuiteDefinitionRequest =
  typeof AWSSuiteDefinitionRequestSchema.Type;

export const AWSSuiteDefinitionRequestSchema = ResourceInputProperties;

/**
 * The AWSSuiteDefinitionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSuiteDefinitionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotcoredeviceadvisor"),
  resource: Schema.tag("suitedefinition"),
});

/**
 * The AWSSuiteDefinitionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSuiteDefinitionResource<
  Props = AWSSuiteDefinitionProps,
> extends ResourceDeclaration<
  typeof AWSSuiteDefinitionResourceTypeSchema.Type,
  Props
> {
  /**
   * The SuiteDefinitionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SuiteDefinitionId() {
    return this.readOutput(
      "SuiteDefinitionId",
      Schema.requiredKey(
        AWSSuiteDefinitionOutputsSchema.fields.SuiteDefinitionId,
      ),
    );
  }
  /**
   * The SuiteDefinitionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SuiteDefinitionArn() {
    return this.readOutput(
      "SuiteDefinitionArn",
      Schema.requiredKey(
        AWSSuiteDefinitionOutputsSchema.fields.SuiteDefinitionArn,
      ),
    );
  }
  /**
   * The SuiteDefinitionVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SuiteDefinitionVersion() {
    return this.readOutput(
      "SuiteDefinitionVersion",
      Schema.requiredKey(
        AWSSuiteDefinitionOutputsSchema.fields.SuiteDefinitionVersion,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSuiteDefinitionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSuiteDefinitionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSuiteDefinitionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSuiteDefinitionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSuiteDefinitionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSuiteDefinitionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSuiteDefinitionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSuiteDefinitionResource(fields);
}

/**
 * The AWSSuiteDefinition function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSuiteDefinition = Effect.fn("AWSSuiteDefinition")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSuiteDefinitionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSSuiteDefinitionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSuiteDefinitionResourceTypeSchema,
      {
        propsSchema: AWSSuiteDefinitionPropsSchema,
        requestSchema: AWSSuiteDefinitionRequestSchema,
        outputsSchema: AWSSuiteDefinitionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSuiteDefinitionResource =
      createAWSSuiteDefinitionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
