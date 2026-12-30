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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^arn:aws.*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9A-Za-z.\\-_@\\/]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u"),
);

const ResourceArn = Schema.String.annotate({
  description: "A resource ARN.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^arn:aws.*$",
    identifier: "ResourceArn",
  }),
);

const ResourceInputAlternatives = Schema.Literals(["ALERT", "FLOW", "TLS"]);

const ResourceInputAlternatives_1 = Schema.Literals([
  "S3",
  "CloudWatchLogs",
  "KinesisDataFirehose",
]);

const LogDestinationConfig = Schema.Struct({
  LogType: ResourceInputAlternatives,
  LogDestinationType: ResourceInputAlternatives_1,
  LogDestination: Schema.Record(
    Schema.String.check(resourcePattern_2),
    Schema.Union([
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
      ResourceOutputSchema(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(1024),
        ),
      ).annotate({ expected: "ResourceOutput" }),
    ]),
  )
    .annotate({
      description: "A key-value pair to configure the logDestinations.",
    })
    .check(Schema.isMinProperties(1)),
}).annotate({ identifier: "LogDestinationConfig" });

const LoggingConfiguration = Schema.Struct({
  LogDestinationConfigs: Schema.Array(LogDestinationConfig).check(
    Schema.isMinLength(1),
  ),
}).annotate({ identifier: "LoggingConfiguration" });

const LogDestinationConfig_1 = Schema.Struct({
  LogType: ResourceInputAlternatives,
  LogDestinationType: ResourceInputAlternatives_1,
  LogDestination: Schema.Record(
    Schema.String.check(resourcePattern_2),
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  )
    .annotate({
      description: "A key-value pair to configure the logDestinations.",
    })
    .check(Schema.isMinProperties(1)),
}).annotate({ identifier: "LogDestinationConfig_1" });

const LoggingConfiguration_1 = Schema.Struct({
  LogDestinationConfigs: Schema.Array(LogDestinationConfig_1).check(
    Schema.isMinLength(1),
  ),
}).annotate({ identifier: "LoggingConfiguration_1" });

export type AWSLoggingConfigurationProps =
  typeof AWSLoggingConfigurationPropsSchema.Type;

export const AWSLoggingConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "networkfirewall",
    resource: "loggingconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["FirewallName"], ["FirewallArn"]],
    },
    primaryIdentifier: ["/properties/FirewallArn"],
  });

export const AWSLoggingConfigurationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    FirewallName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        resourcePattern_3,
      ),
    ),
    FirewallArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("networkfirewall"),
            resource: Schema.Literal("firewall"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["FirewallArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      ResourceArn,
    ]),
    LoggingConfiguration: LoggingConfiguration,
    EnableMonitoringDashboard: Schema.optionalKey(Schema.Boolean),
  }),
  AWSLoggingConfigurationResourceSchema,
);

export type AWSLoggingConfigurationOutputs =
  typeof AWSLoggingConfigurationOutputsSchema.Type;

export const AWSLoggingConfigurationOutputsSchema = Schema.Struct({
  FirewallArn: ResourceArn,
});

export type AWSLoggingConfigurationRequest =
  typeof AWSLoggingConfigurationRequestSchema.Type;

export const AWSLoggingConfigurationRequestSchema = Schema.Struct({
  FirewallName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
  FirewallArn: ResourceArn,
  LoggingConfiguration: LoggingConfiguration_1,
  EnableMonitoringDashboard: Schema.optionalKey(Schema.Boolean),
});

/**
 * The AWSLoggingConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLoggingConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("networkfirewall"),
  resource: Schema.tag("loggingconfiguration"),
});

/**
 * The AWSLoggingConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLoggingConfigurationResource<
  Props = AWSLoggingConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSLoggingConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The FirewallArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FirewallArn() {
    return this.readOutput(
      "FirewallArn",
      AWSLoggingConfigurationOutputsSchema.fields.FirewallArn,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLoggingConfigurationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSLoggingConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSLoggingConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLoggingConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLoggingConfigurationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLoggingConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLoggingConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLoggingConfigurationResource(fields);
}

/**
 * The AWSLoggingConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLoggingConfiguration = Effect.fn("AWSLoggingConfiguration")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSLoggingConfigurationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSLoggingConfigurationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSLoggingConfigurationResourceTypeSchema,
      {
        propsSchema: AWSLoggingConfigurationPropsSchema,
        requestSchema: AWSLoggingConfigurationRequestSchema,
        outputsSchema: AWSLoggingConfigurationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSLoggingConfigurationResource =
      createAWSLoggingConfigurationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
