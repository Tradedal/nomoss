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
  new globalThis.RegExp("[a-z0-9]([-a-z0-9]*[a-z0-9])?", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9A-Za-z][A-Za-z0-9\\-_]*", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[\\.\\-_/#A-Za-z0-9]+", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("[0-9a-z]+", "u"),
);

const EksInfo = Schema.Struct({
  Namespace: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_1,
  ),
}).annotate({ identifier: "EksInfo" });

const ContainerInfo = Schema.Struct({ EksInfo: EksInfo }).annotate({
  identifier: "ContainerInfo",
});

const ContainerProvider = Schema.Struct({
  Type: Schema.String.annotate({
    description: "The type of the container provider",
  }),
  Id: Schema.String.annotate({
    description: "The ID of the container cluster",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_2,
  ),
  Info: ContainerInfo,
}).annotate({ identifier: "ContainerProvider" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }),
}).annotate({
  description:
    "An arbitrary set of tags (key-value pairs) for this virtual cluster.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  ContainerProvider: ContainerProvider,
  Name: Schema.String.annotate({
    description: "Name of the virtual cluster.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_3,
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "An array of key-value pairs to apply to this virtual cluster.",
      })
      .check(Schema.isUnique()),
  ),
  SecurityConfigurationId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the security configuration.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_4,
    ),
  ),
  SessionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the virtual cluster is session-enabled for Spark Connect.",
    }),
  ),
});

export type AWSVirtualClusterProps = typeof AWSVirtualClusterPropsSchema.Type;

export const AWSVirtualClusterResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "emrcontainers",
    resource: "virtualcluster",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ContainerProvider"],
        ["Name"],
        ["SecurityConfigurationId"],
        ["SessionEnabled"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSVirtualClusterPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSVirtualClusterResourceSchema,
);

export type AWSVirtualClusterOutputs =
  typeof AWSVirtualClusterOutputsSchema.Type;

export const AWSVirtualClusterOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "Id of the virtual cluster." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
    ),
  ),
});

export type AWSVirtualClusterRequest =
  typeof AWSVirtualClusterRequestSchema.Type;

export const AWSVirtualClusterRequestSchema = ResourceInputProperties;

/**
 * The AWSVirtualClusterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVirtualClusterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("emrcontainers"),
  resource: Schema.tag("virtualcluster"),
});

/**
 * The AWSVirtualClusterResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVirtualClusterResource<
  Props = AWSVirtualClusterProps,
> extends ResourceDeclaration<
  typeof AWSVirtualClusterResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSVirtualClusterOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSVirtualClusterOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVirtualClusterOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSVirtualClusterOutputsSchema.fields, name);
  }
}

/**
 * The createAWSVirtualClusterDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVirtualClusterDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVirtualClusterResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVirtualClusterResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVirtualClusterResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVirtualClusterResource(fields);
}

/**
 * The AWSVirtualCluster function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVirtualCluster = Effect.fn("AWSVirtualCluster")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSVirtualClusterProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSVirtualClusterPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSVirtualClusterResourceTypeSchema,
      {
        propsSchema: AWSVirtualClusterPropsSchema,
        requestSchema: AWSVirtualClusterRequestSchema,
        outputsSchema: AWSVirtualClusterOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSVirtualClusterResource =
      createAWSVirtualClusterDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
