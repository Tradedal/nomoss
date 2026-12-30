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
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:(instance|traffic-distribution-group)\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "TOLL_FREE|DID|UIFN|SHARED|THIRD_PARTY_DID|THIRD_PARTY_TF|SHORT_CODE",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[A-Z]{2}", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^\\+[0-9]{1,15}", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:phone-number\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^\\+[0-9]{2,15}", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  TargetArn: Schema.String.annotate({
    description: "The ARN of the target the phone number is claimed to.",
  }).check(resourcePattern_2),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the phone number.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
  ),
  Type: Schema.optionalKey(
    Schema.String.annotate({ description: "The phone number type" }).check(
      resourcePattern_3,
    ),
  ),
  CountryCode: Schema.optionalKey(
    Schema.String.annotate({
      description: "The phone number country code.",
    }).check(resourcePattern_4),
  ),
  Prefix: Schema.optionalKey(
    Schema.String.annotate({ description: "The phone number prefix." }).check(
      resourcePattern_5,
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "One or more tags." })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
  SourcePhoneNumberArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The source phone number arn." }),
  ),
});

export type AWSPhoneNumberProps = typeof AWSPhoneNumberPropsSchema.Type;

export const AWSPhoneNumberResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "connect",
    resource: "phonenumber",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Type"],
        ["CountryCode"],
        ["Prefix"],
        ["SourcePhoneNumberArn"],
      ],
    },
    primaryIdentifier: ["/properties/PhoneNumberArn"],
  },
);

export const AWSPhoneNumberPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPhoneNumberResourceSchema,
);

export type AWSPhoneNumberOutputs = typeof AWSPhoneNumberOutputsSchema.Type;

export const AWSPhoneNumberOutputsSchema = Schema.Struct({
  PhoneNumberArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The phone number ARN" }).check(
      resourcePattern_6,
    ),
  ),
  Address: Schema.optionalKey(
    Schema.String.annotate({
      description: "The phone number e164 address.",
    }).check(resourcePattern_7),
  ),
});

export type AWSPhoneNumberRequest = typeof AWSPhoneNumberRequestSchema.Type;

export const AWSPhoneNumberRequestSchema = ResourceInputProperties;

/**
 * The AWSPhoneNumberResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPhoneNumberResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("phonenumber"),
});

/**
 * The AWSPhoneNumberResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPhoneNumberResource<
  Props = AWSPhoneNumberProps,
> extends ResourceDeclaration<
  typeof AWSPhoneNumberResourceTypeSchema.Type,
  Props
> {
  /**
   * The PhoneNumberArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PhoneNumberArn() {
    return this.readOutput(
      "PhoneNumberArn",
      Schema.requiredKey(AWSPhoneNumberOutputsSchema.fields.PhoneNumberArn),
    );
  }
  /**
   * The Address getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Address() {
    return this.readOutput(
      "Address",
      Schema.requiredKey(AWSPhoneNumberOutputsSchema.fields.Address),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPhoneNumberOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPhoneNumberOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPhoneNumberDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPhoneNumberDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPhoneNumberResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPhoneNumberResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPhoneNumberResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPhoneNumberResource(fields);
}

/**
 * The AWSPhoneNumber function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPhoneNumber = Effect.fn("AWSPhoneNumber")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPhoneNumberProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPhoneNumberPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPhoneNumberResourceTypeSchema,
    {
      propsSchema: AWSPhoneNumberPropsSchema,
      requestSchema: AWSPhoneNumberRequestSchema,
      outputsSchema: AWSPhoneNumberOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPhoneNumberResource = createAWSPhoneNumberDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
