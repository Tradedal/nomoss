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
  new globalThis.RegExp("arn:aws(-[w]+)*:.+:.+:[0-9]{12}:.+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[0-9a-zA-Z-]{1,40}", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("(http:|https:)+[^s]+[w]", "u"),
);

const ResourceInputProperties = Schema.Struct({
  AcceptTermsAndConditions: Schema.Boolean.annotate({
    description:
      "Whether you accept the terms and conditions for publishing extensions in the CloudFormation registry. You must accept the terms and conditions in order to publish public extensions to the CloudFormation registry. The terms and conditions can be found at https://cloudformation-registry-documents.s3.amazonaws.com/Terms_and_Conditions_for_AWS_CloudFormation_Registry_Publishers.pdf",
  }),
  ConnectionArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If you are using a Bitbucket or GitHub account for identity verification, the Amazon Resource Name (ARN) for your connection to that account.",
    }).check(resourcePattern_1),
  ),
});

export type AWSPublisherProps = typeof AWSPublisherPropsSchema.Type;

export const AWSPublisherResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "cloudformation",
  resource: "publisher",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["AcceptTermsAndConditions"], ["ConnectionArn"]],
  },
  primaryIdentifier: ["/properties/PublisherId"],
});

export const AWSPublisherPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPublisherResourceSchema,
);

export type AWSPublisherOutputs = typeof AWSPublisherOutputsSchema.Type;

export const AWSPublisherOutputsSchema = Schema.Struct({
  PublisherId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The reserved publisher id for this type, or the publisher id assigned by CloudFormation for publishing in this region.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(40),
      resourcePattern_2,
    ),
  ),
  PublisherStatus: Schema.optionalKey(
    Schema.Literals(["VERIFIED", "UNVERIFIED"]).annotate({
      description: "Whether the publisher is verified.",
    }),
  ),
  PublisherProfile: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL to the publisher's profile with the identity provider.",
    }).check(Schema.isMaxCodePoints(1024), resourcePattern_3),
  ),
  IdentityProvider: Schema.optionalKey(
    Schema.Literals(["AWS_Marketplace", "GitHub", "Bitbucket"]).annotate({
      description:
        "The type of account used as the identity provider when registering this publisher with CloudFormation.",
    }),
  ),
});

export type AWSPublisherRequest = typeof AWSPublisherRequestSchema.Type;

export const AWSPublisherRequestSchema = ResourceInputProperties;

/**
 * The AWSPublisherResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPublisherResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudformation"),
  resource: Schema.tag("publisher"),
});

/**
 * The AWSPublisherResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPublisherResource<
  Props = AWSPublisherProps,
> extends ResourceDeclaration<
  typeof AWSPublisherResourceTypeSchema.Type,
  Props
> {
  /**
   * The PublisherId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PublisherId() {
    return this.readOutput(
      "PublisherId",
      Schema.requiredKey(AWSPublisherOutputsSchema.fields.PublisherId),
    );
  }
  /**
   * The PublisherStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PublisherStatus() {
    return this.readOutput(
      "PublisherStatus",
      Schema.requiredKey(AWSPublisherOutputsSchema.fields.PublisherStatus),
    );
  }
  /**
   * The PublisherProfile getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PublisherProfile() {
    return this.readOutput(
      "PublisherProfile",
      Schema.requiredKey(AWSPublisherOutputsSchema.fields.PublisherProfile),
    );
  }
  /**
   * The IdentityProvider getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IdentityProvider() {
    return this.readOutput(
      "IdentityProvider",
      Schema.requiredKey(AWSPublisherOutputsSchema.fields.IdentityProvider),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPublisherOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPublisherOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPublisherDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPublisherDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPublisherResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPublisherResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPublisherResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPublisherResource(fields);
}

/**
 * The AWSPublisher function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPublisher = Effect.fn("AWSPublisher")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPublisherProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPublisherPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPublisherResourceTypeSchema,
    {
      propsSchema: AWSPublisherPropsSchema,
      requestSchema: AWSPublisherRequestSchema,
      outputsSchema: AWSPublisherOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPublisherResource = createAWSPublisherDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
