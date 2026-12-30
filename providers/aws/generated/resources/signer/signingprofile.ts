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
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-zA-Z_]{2,64}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-zA-Z]{10}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[a-z]{1,4}){0,2}:[a-z-]+:(([a-z]+-)+[0-9])?:([0-9]{12})?:[^.]+$",
    "u",
  ),
);

const SignatureValidityPeriod = Schema.Struct({
  Value: Schema.optionalKey(Schema.Int),
  Type: Schema.optionalKey(Schema.Literals(["DAYS", "MONTHS", "YEARS"])),
}).annotate({ identifier: "SignatureValidityPeriod" });

const PlatformId = Schema.Literals([
  "AWSLambda-SHA384-ECDSA",
  "Notation-OCI-SHA384-ECDSA",
]).annotate({ identifier: "PlatformId" });

const Tag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(127),
      resourcePattern_1,
    ),
  ),
  Value: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  SignatureValidityPeriod: Schema.optionalKey(SignatureValidityPeriod),
  PlatformId: PlatformId,
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "A list of tags associated with the signing profile.",
    }),
  ),
});

const ProfileName = Schema.String.check(
  Schema.isMinCodePoints(2),
  Schema.isMaxCodePoints(64),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^[0-9a-zA-Z_]{2,64}$",
    identifier: "ProfileName",
  }),
);

const ProfileVersion = Schema.String.check(
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp ^[0-9a-zA-Z]{10}$",
    identifier: "ProfileVersion",
  }),
);

const Arn = Schema.String.check(
  resourcePattern_4.annotate({
    expected:
      "a string matching the RegExp ^arn:aws(-[a-z]{1,4}){0,2}:[a-z-]+:(([a-z]+-)+[0-9])?:([0-9]{12})?:[^.]+$",
    identifier: "Arn",
  }),
);

export type AWSSigningProfileProps = typeof AWSSigningProfilePropsSchema.Type;

export const AWSSigningProfileResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "signer",
    resource: "signingprofile",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ProfileName"],
        ["PlatformId"],
        ["SignatureValidityPeriod"],
      ],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSSigningProfilePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSigningProfileResourceSchema,
);

export type AWSSigningProfileOutputs =
  typeof AWSSigningProfileOutputsSchema.Type;

export const AWSSigningProfileOutputsSchema = Schema.Struct({
  ProfileName: Schema.optionalKey(ProfileName),
  ProfileVersion: Schema.optionalKey(ProfileVersion),
  Arn: Schema.optionalKey(Arn),
  ProfileVersionArn: Schema.optionalKey(Arn),
});

export type AWSSigningProfileRequest =
  typeof AWSSigningProfileRequestSchema.Type;

export const AWSSigningProfileRequestSchema = ResourceInputProperties;

/**
 * The AWSSigningProfileResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSigningProfileResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("signer"),
  resource: Schema.tag("signingprofile"),
});

/**
 * The AWSSigningProfileResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSigningProfileResource<
  Props = AWSSigningProfileProps,
> extends ResourceDeclaration<
  typeof AWSSigningProfileResourceTypeSchema.Type,
  Props
> {
  /**
   * The ProfileName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProfileName() {
    return this.readOutput(
      "ProfileName",
      Schema.requiredKey(AWSSigningProfileOutputsSchema.fields.ProfileName),
    );
  }
  /**
   * The ProfileVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProfileVersion() {
    return this.readOutput(
      "ProfileVersion",
      Schema.requiredKey(AWSSigningProfileOutputsSchema.fields.ProfileVersion),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSSigningProfileOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ProfileVersionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProfileVersionArn() {
    return this.readOutput(
      "ProfileVersionArn",
      Schema.requiredKey(
        AWSSigningProfileOutputsSchema.fields.ProfileVersionArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSigningProfileOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSigningProfileOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSigningProfileDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSigningProfileDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSigningProfileResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSigningProfileResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSigningProfileResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSigningProfileResource(fields);
}

/**
 * The AWSSigningProfile function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSigningProfile = Effect.fn("AWSSigningProfile")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSigningProfileProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSSigningProfilePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSigningProfileResourceTypeSchema,
      {
        propsSchema: AWSSigningProfilePropsSchema,
        requestSchema: AWSSigningProfileRequestSchema,
        outputsSchema: AWSSigningProfileOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSigningProfileResource =
      createAWSSigningProfileDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
