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
  new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u"),
);

const WirelessDeviceFrameInfo = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "WirelessDeviceFrameInfo" });

const LogLevel = Schema.Literals(["INFO", "ERROR", "DISABLED"]).annotate({
  identifier: "LogLevel",
});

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
  Name: Schema.String.annotate({
    description: "Name of the network analyzer configuration",
  }).check(Schema.isMaxCodePoints(1024), resourcePattern_1),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the new resource",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
  TraceContent: Schema.optionalKey(
    Schema.Struct({
      WirelessDeviceFrameInfo: Schema.optionalKey(WirelessDeviceFrameInfo),
      LogLevel: Schema.optionalKey(LogLevel),
    }).annotate({
      description:
        "Trace content for your wireless gateway and wireless device resources",
    }),
  ),
  WirelessDevices: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "List of wireless gateway resources that have been added to the network analyzer configuration",
      })
      .check(Schema.isMaxLength(250)),
  ),
  WirelessGateways: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "List of wireless gateway resources that have been added to the network analyzer configuration",
      })
      .check(Schema.isMaxLength(250)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(200), Schema.isUnique()),
  ),
});

export type AWSNetworkAnalyzerConfigurationProps =
  typeof AWSNetworkAnalyzerConfigurationPropsSchema.Type;

export const AWSNetworkAnalyzerConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iotwireless",
    resource: "networkanalyzerconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSNetworkAnalyzerConfigurationPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSNetworkAnalyzerConfigurationResourceSchema,
  );

export type AWSNetworkAnalyzerConfigurationOutputs =
  typeof AWSNetworkAnalyzerConfigurationOutputsSchema.Type;

export const AWSNetworkAnalyzerConfigurationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Arn for network analyzer configuration, Returned upon successful create.",
    }),
  ),
  Name: Schema.String.annotate({
    description: "Name of the network analyzer configuration",
  }).check(Schema.isMaxCodePoints(1024), resourcePattern_1),
});

export type AWSNetworkAnalyzerConfigurationRequest =
  typeof AWSNetworkAnalyzerConfigurationRequestSchema.Type;

export const AWSNetworkAnalyzerConfigurationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSNetworkAnalyzerConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSNetworkAnalyzerConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotwireless"),
  resource: Schema.tag("networkanalyzerconfiguration"),
});

/**
 * The AWSNetworkAnalyzerConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSNetworkAnalyzerConfigurationResource<
  Props = AWSNetworkAnalyzerConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSNetworkAnalyzerConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(
        AWSNetworkAnalyzerConfigurationOutputsSchema.fields.Arn,
      ),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      AWSNetworkAnalyzerConfigurationOutputsSchema.fields.Name,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSNetworkAnalyzerConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSNetworkAnalyzerConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSNetworkAnalyzerConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSNetworkAnalyzerConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSNetworkAnalyzerConfigurationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSNetworkAnalyzerConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSNetworkAnalyzerConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSNetworkAnalyzerConfigurationResource(fields);
}

/**
 * The AWSNetworkAnalyzerConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSNetworkAnalyzerConfiguration = Effect.fn(
  "AWSNetworkAnalyzerConfiguration",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSNetworkAnalyzerConfigurationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSNetworkAnalyzerConfigurationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSNetworkAnalyzerConfigurationResourceTypeSchema,
    {
      propsSchema: AWSNetworkAnalyzerConfigurationPropsSchema,
      requestSchema: AWSNetworkAnalyzerConfigurationRequestSchema,
      outputsSchema: AWSNetworkAnalyzerConfigurationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSNetworkAnalyzerConfigurationResource =
    createAWSNetworkAnalyzerConfigurationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
