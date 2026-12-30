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
  new globalThis.RegExp("[a-z0-9]{4,7}", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^$|.*[^0-9].*", "u"),
);

export type AWSHostedConfigurationVersionProps =
  typeof AWSHostedConfigurationVersionPropsSchema.Type;

export const AWSHostedConfigurationVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "appconfig",
    resource: "hostedconfigurationversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ApplicationId"],
        ["ConfigurationProfileId"],
        ["Description"],
        ["Content"],
        ["ContentType"],
        ["LatestVersionNumber"],
        ["VersionLabel"],
      ],
    },
    primaryIdentifier: [
      "/properties/ApplicationId",
      "/properties/ConfigurationProfileId",
      "/properties/VersionNumber",
    ],
  });

export const AWSHostedConfigurationVersionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ConfigurationProfileId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("appconfig"),
            resource: Schema.Literal("configurationprofile"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["ConfigurationProfileId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The configuration profile ID.",
      }).check(resourcePattern_1),
    ]),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "A description of the hosted configuration version.",
      }).check(Schema.isMaxCodePoints(1024)),
    ),
    ContentType: Schema.String.annotate({
      description:
        "A standard MIME type describing the format of the configuration content.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
    LatestVersionNumber: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "An optional locking token used to prevent race conditions from overwriting configuration updates when creating a new version. To ensure your data is not overwritten when creating multiple hosted configuration versions in rapid succession, specify the version number of the latest hosted configuration version.",
      }).check(Schema.isInt()),
    ),
    Content: Schema.String.annotate({
      description:
        "The content of the configuration or the configuration data.",
    }),
    VersionLabel: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A user-defined label for an AWS AppConfig hosted configuration version.",
      }).check(Schema.isMaxCodePoints(64), resourcePattern_2),
    ),
    ApplicationId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("appconfig"),
            resource: Schema.Literal("application"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["ApplicationId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "The application ID." }).check(
        resourcePattern_1,
      ),
    ]),
  }),
  AWSHostedConfigurationVersionResourceSchema,
);

export type AWSHostedConfigurationVersionOutputs =
  typeof AWSHostedConfigurationVersionOutputsSchema.Type;

export const AWSHostedConfigurationVersionOutputsSchema = Schema.Struct({
  VersionNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: "Current version number of hosted configuration version.",
    }),
  ),
  ApplicationId: Schema.String.annotate({
    description: "The application ID.",
  }).check(resourcePattern_1),
  ConfigurationProfileId: Schema.String.annotate({
    description: "The configuration profile ID.",
  }).check(resourcePattern_1),
});

export type AWSHostedConfigurationVersionRequest =
  typeof AWSHostedConfigurationVersionRequestSchema.Type;

export const AWSHostedConfigurationVersionRequestSchema = Schema.Struct({
  ConfigurationProfileId: Schema.String.annotate({
    description: "The configuration profile ID.",
  }).check(resourcePattern_1),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description of the hosted configuration version.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  ContentType: Schema.String.annotate({
    description:
      "A standard MIME type describing the format of the configuration content.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  LatestVersionNumber: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "An optional locking token used to prevent race conditions from overwriting configuration updates when creating a new version. To ensure your data is not overwritten when creating multiple hosted configuration versions in rapid succession, specify the version number of the latest hosted configuration version.",
    }).check(Schema.isInt()),
  ),
  Content: Schema.String.annotate({
    description: "The content of the configuration or the configuration data.",
  }),
  VersionLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A user-defined label for an AWS AppConfig hosted configuration version.",
    }).check(Schema.isMaxCodePoints(64), resourcePattern_2),
  ),
  ApplicationId: Schema.String.annotate({
    description: "The application ID.",
  }).check(resourcePattern_1),
});

/**
 * The AWSHostedConfigurationVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSHostedConfigurationVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appconfig"),
  resource: Schema.tag("hostedconfigurationversion"),
});

/**
 * The AWSHostedConfigurationVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSHostedConfigurationVersionResource<
  Props = AWSHostedConfigurationVersionProps,
> extends ResourceDeclaration<
  typeof AWSHostedConfigurationVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The VersionNumber getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VersionNumber() {
    return this.readOutput(
      "VersionNumber",
      Schema.requiredKey(
        AWSHostedConfigurationVersionOutputsSchema.fields.VersionNumber,
      ),
    );
  }
  /**
   * The ApplicationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationId() {
    return this.readOutput(
      "ApplicationId",
      AWSHostedConfigurationVersionOutputsSchema.fields.ApplicationId,
    );
  }
  /**
   * The ConfigurationProfileId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConfigurationProfileId() {
    return this.readOutput(
      "ConfigurationProfileId",
      AWSHostedConfigurationVersionOutputsSchema.fields.ConfigurationProfileId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSHostedConfigurationVersionOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSHostedConfigurationVersionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSHostedConfigurationVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSHostedConfigurationVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSHostedConfigurationVersionResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSHostedConfigurationVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSHostedConfigurationVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSHostedConfigurationVersionResource(fields);
}

/**
 * The AWSHostedConfigurationVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSHostedConfigurationVersion = Effect.fn(
  "AWSHostedConfigurationVersion",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSHostedConfigurationVersionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSHostedConfigurationVersionPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSHostedConfigurationVersionResourceTypeSchema,
    {
      propsSchema: AWSHostedConfigurationVersionPropsSchema,
      requestSchema: AWSHostedConfigurationVersionRequestSchema,
      outputsSchema: AWSHostedConfigurationVersionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSHostedConfigurationVersionResource =
    createAWSHostedConfigurationVersionDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
