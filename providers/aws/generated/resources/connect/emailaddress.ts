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
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9]{1}:[0-9]{1,20}:instance\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}\\/email-address\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9]{1}:[0-9]{1,20}:instance\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("(^[\\S].*[\\S]$)|(^[\\S]$)", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("([^\\s@]+@[^\\s@]+\\.[^\\s@]+)", "u"),
);

const AliasConfiguration = Schema.Struct({
  EmailAddressArn: Schema.String.annotate({
    description: "The identifier of the email address alias",
  }).check(resourcePattern_1),
}).annotate({
  description: "Configuration for an email address alias",
  identifier: "AliasConfiguration",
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
  InstanceArn: Schema.String.annotate({
    description: "The identifier of the Amazon Connect instance.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(250),
    resourcePattern_2,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description for the email address.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(250),
      resourcePattern_3,
    ),
  ),
  EmailAddress: Schema.String.annotate({
    description: "Email address to be created for this instance",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_4,
  ),
  DisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The display name for the email address.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_3),
  ),
  AliasConfigurations: Schema.optionalKey(
    Schema.Array(AliasConfiguration)
      .annotate({
        description: "List of alias configurations for the email address",
      })
      .check(Schema.isMaxLength(1)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "One or more tags." })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSEmailAddressProps = typeof AWSEmailAddressPropsSchema.Type;

export const AWSEmailAddressResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "connect",
    resource: "emailaddress",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["EmailAddress"]],
    },
    primaryIdentifier: ["/properties/EmailAddressArn"],
  });

export const AWSEmailAddressPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSEmailAddressResourceSchema,
);

export type AWSEmailAddressOutputs = typeof AWSEmailAddressOutputsSchema.Type;

export const AWSEmailAddressOutputsSchema = Schema.Struct({
  EmailAddressArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier of the email address.",
    }).check(resourcePattern_1),
  ),
});

export type AWSEmailAddressRequest = typeof AWSEmailAddressRequestSchema.Type;

export const AWSEmailAddressRequestSchema = ResourceInputProperties;

/**
 * The AWSEmailAddressResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEmailAddressResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("emailaddress"),
});

/**
 * The AWSEmailAddressResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEmailAddressResource<
  Props = AWSEmailAddressProps,
> extends ResourceDeclaration<
  typeof AWSEmailAddressResourceTypeSchema.Type,
  Props
> {
  /**
   * The EmailAddressArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EmailAddressArn() {
    return this.readOutput(
      "EmailAddressArn",
      Schema.requiredKey(AWSEmailAddressOutputsSchema.fields.EmailAddressArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEmailAddressOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEmailAddressOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEmailAddressDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEmailAddressDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEmailAddressResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEmailAddressResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEmailAddressResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEmailAddressResource(fields);
}

/**
 * The AWSEmailAddress function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEmailAddress = Effect.fn("AWSEmailAddress")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEmailAddressProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSEmailAddressPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEmailAddressResourceTypeSchema,
    {
      propsSchema: AWSEmailAddressPropsSchema,
      requestSchema: AWSEmailAddressRequestSchema,
      outputsSchema: AWSEmailAddressOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEmailAddressResource = createAWSEmailAddressDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
