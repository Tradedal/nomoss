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
  new globalThis.RegExp("arn:aws(-[\\w]+)*:.+:.+:[0-9]{12}:.+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[0-9]{12}", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  ConnectionName: Schema.String.annotate({
    description:
      "The name of the connection. Connection names must be unique in an AWS user account.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32)),
  ProviderType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the external provider where your third-party code repository is configured. You must specify either a ProviderType or a HostArn.",
    }),
  ),
  HostArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The host arn configured to represent the infrastructure where your third-party provider is installed. You must specify either a ProviderType or a HostArn.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_1),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "Specifies the tags applied to a connection.",
    }),
  ),
});

export type AWSConnectionProps = typeof AWSConnectionPropsSchema.Type;

export const AWSConnectionResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "codestarconnections",
  resource: "connection",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ConnectionName"], ["ProviderType"], ["HostArn"]],
  },
  primaryIdentifier: ["/properties/ConnectionArn"],
});

export const AWSConnectionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSConnectionResourceSchema,
);

export type AWSConnectionOutputs = typeof AWSConnectionOutputsSchema.Type;

export const AWSConnectionOutputsSchema = Schema.Struct({
  ConnectionArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the  connection. The ARN is used as the connection reference when the connection is shared between AWS services.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_1),
  ),
  ConnectionStatus: Schema.optionalKey(
    Schema.String.annotate({
      description: "The current status of the connection.",
    }),
  ),
  OwnerAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the external provider where your third-party code repository is configured. For Bitbucket, this is the account ID of the owner of the Bitbucket repository.",
    }).check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(12),
      resourcePattern_2,
    ),
  ),
});

export type AWSConnectionRequest = typeof AWSConnectionRequestSchema.Type;

export const AWSConnectionRequestSchema = ResourceInputProperties;

/**
 * The AWSConnectionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConnectionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("codestarconnections"),
  resource: Schema.tag("connection"),
});

/**
 * The AWSConnectionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConnectionResource<
  Props = AWSConnectionProps,
> extends ResourceDeclaration<
  typeof AWSConnectionResourceTypeSchema.Type,
  Props
> {
  /**
   * The ConnectionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConnectionArn() {
    return this.readOutput(
      "ConnectionArn",
      Schema.requiredKey(AWSConnectionOutputsSchema.fields.ConnectionArn),
    );
  }
  /**
   * The ConnectionStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConnectionStatus() {
    return this.readOutput(
      "ConnectionStatus",
      Schema.requiredKey(AWSConnectionOutputsSchema.fields.ConnectionStatus),
    );
  }
  /**
   * The OwnerAccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OwnerAccountId() {
    return this.readOutput(
      "OwnerAccountId",
      Schema.requiredKey(AWSConnectionOutputsSchema.fields.OwnerAccountId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSConnectionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSConnectionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSConnectionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConnectionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConnectionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConnectionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConnectionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConnectionResource(fields);
}

/**
 * The AWSConnection function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConnection = Effect.fn("AWSConnection")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSConnectionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSConnectionPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSConnectionResourceTypeSchema,
    {
      propsSchema: AWSConnectionPropsSchema,
      requestSchema: AWSConnectionRequestSchema,
      outputsSchema: AWSConnectionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSConnectionResource = createAWSConnectionDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
