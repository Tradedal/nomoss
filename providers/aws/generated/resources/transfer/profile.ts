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
  new globalThis.RegExp("^cert-([0-9a-f]{17})$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[\\u0020-\\u007E\\s]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("arn:.*", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^p-([0-9a-f]{17})$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The name assigned to the tag that you create.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "Contains one or more values that you assigned to the key name you create.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "Creates a key-value pair for a specific resource.",
  identifier: "Tag",
});

const CertificateId = Schema.String.annotate({
  description: "A unique identifier for the certificate.",
}).check(
  Schema.isMinCodePoints(22),
  Schema.isMaxCodePoints(22),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^cert-([0-9a-f]{17})$",
    identifier: "CertificateId",
  }),
);

const ResourceInputProperties = Schema.Struct({
  As2Id: Schema.String.annotate({
    description: "AS2 identifier agreed with a trading partner.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  ProfileType: Schema.Literals(["LOCAL", "PARTNER"]).annotate({
    description:
      "Enum specifying whether the profile is local or associated with a trading partner.",
  }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
  CertificateIds: Schema.optionalKey(
    Schema.Array(CertificateId).annotate({
      description:
        "List of the certificate IDs associated with this profile to be used for encryption and signing of AS2 messages.",
    }),
  ),
});

export type AWSProfileProps = typeof AWSProfilePropsSchema.Type;

export const AWSProfileResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "transfer",
  resource: "profile",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ProfileType"]],
  },
  primaryIdentifier: ["/properties/ProfileId"],
});

export const AWSProfilePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSProfileResourceSchema,
);

export type AWSProfileOutputs = typeof AWSProfileOutputsSchema.Type;

export const AWSProfileOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the unique Amazon Resource Name (ARN) for the profile.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(1600),
      resourcePattern_3,
    ),
  ),
  ProfileId: Schema.optionalKey(
    Schema.String.annotate({
      description: "A unique identifier for the profile",
    }).check(
      Schema.isMinCodePoints(19),
      Schema.isMaxCodePoints(19),
      resourcePattern_4,
    ),
  ),
});

export type AWSProfileRequest = typeof AWSProfileRequestSchema.Type;

export const AWSProfileRequestSchema = ResourceInputProperties;

/**
 * The AWSProfileResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSProfileResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("transfer"),
  resource: Schema.tag("profile"),
});

/**
 * The AWSProfileResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSProfileResource<
  Props = AWSProfileProps,
> extends ResourceDeclaration<typeof AWSProfileResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSProfileOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ProfileId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProfileId() {
    return this.readOutput(
      "ProfileId",
      Schema.requiredKey(AWSProfileOutputsSchema.fields.ProfileId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSProfileOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSProfileOutputsSchema.fields, name);
  }
}

/**
 * The createAWSProfileDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSProfileDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSProfileResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSProfileResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSProfileResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSProfileResource(fields);
}

/**
 * The AWSProfile function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSProfile = Effect.fn("AWSProfile")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSProfileProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSProfilePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSProfileResourceTypeSchema,
    {
      propsSchema: AWSProfilePropsSchema,
      requestSchema: AWSProfileRequestSchema,
      outputsSchema: AWSProfileOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSProfileResource = createAWSProfileDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
