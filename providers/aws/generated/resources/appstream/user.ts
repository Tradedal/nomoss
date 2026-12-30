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
  new globalThis.RegExp("^arn:.*", "u"),
);

const ResourceInputProperties = Schema.Struct({
  AuthenticationType: Schema.String.annotate({
    description: "The authentication type for the user.",
  }),
  UserName: Schema.String.annotate({
    description: "The email address of the user.",
  }),
  FirstName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The first name, or given name, of the user.",
    }),
  ),
  LastName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The last name, or surname, of the user.",
    }),
  ),
  MessageAction: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The action to take for the welcome email that is sent to a user after the user is created in the user pool. If you specify SUPPRESS, no email is sent. If you specify RESEND, do not specify the first name or last name of the user. If the value is null, the email is sent.",
    }),
  ),
});

export type AWSUserProps = typeof AWSUserPropsSchema.Type;

export const AWSUserResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "appstream",
  resource: "user",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["AuthenticationType"],
      ["UserName"],
      ["MessageAction"],
      ["FirstName"],
      ["LastName"],
    ],
  },
  primaryIdentifier: ["/properties/UserName", "/properties/AuthenticationType"],
});

export const AWSUserPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSUserResourceSchema,
);

export type AWSUserOutputs = typeof AWSUserOutputsSchema.Type;

export const AWSUserOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Returns the Amazon Resource Name (ARN) for the Amazon AppStream User resource.",
    }).check(resourcePattern_1),
  ),
  UserName: Schema.String.annotate({
    description: "The email address of the user.",
  }),
  AuthenticationType: Schema.String.annotate({
    description: "The authentication type for the user.",
  }),
});

export type AWSUserRequest = typeof AWSUserRequestSchema.Type;

export const AWSUserRequestSchema = ResourceInputProperties;

/**
 * The AWSUserResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSUserResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appstream"),
  resource: Schema.tag("user"),
});

/**
 * The AWSUserResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSUserResource<Props = AWSUserProps> extends ResourceDeclaration<
  typeof AWSUserResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSUserOutputsSchema.fields.Arn),
    );
  }
  /**
   * The UserName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UserName() {
    return this.readOutput("UserName", AWSUserOutputsSchema.fields.UserName);
  }
  /**
   * The AuthenticationType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AuthenticationType() {
    return this.readOutput(
      "AuthenticationType",
      AWSUserOutputsSchema.fields.AuthenticationType,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSUserOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSUserOutputsSchema.fields, name);
  }
}

/**
 * The createAWSUserDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSUserDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSUserResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSUserResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSUserResource(fields);
}

/**
 * The AWSUser function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSUser = Effect.fn("AWSUser")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSUserProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSUserPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSUserResourceTypeSchema, {
    propsSchema: AWSUserPropsSchema,
    requestSchema: AWSUserRequestSchema,
    outputsSchema: AWSUserOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSUserResource = createAWSUserDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
