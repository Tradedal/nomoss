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
    "^http(s)?:\\/\\/[-a-zA-Z0-9+&@#\\/%?=~_|!:,.;]*[-a-zA-Z0-9+&bb@#\\/%?=~_|]$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[a-z]{1,5}){0,3}:sso::aws:applicationProvider\\/[a-zA-Z0-9-/]+$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[a-z]{1,5}){0,3}:identitystore::\\d{12}:identitystore\\/d-[0-9a-f]{10}$",
    "u",
  ),
);

const SignInOptions = Schema.Struct({
  Origin: Schema.Literals(["IDENTITY_CENTER", "APPLICATION"]).annotate({
    description:
      "This determines how IAM Identity Center navigates the user to the target application",
  }),
  ApplicationUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL that accepts authentication requests for an application, this is a required parameter if the Origin parameter is APPLICATION",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_1,
    ),
  ),
}).annotate({
  description:
    "A structure that describes the sign-in options for an application portal",
  identifier: "SignInOptions",
});

const PortalOptionsConfiguration = Schema.Struct({
  Visibility: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLED"]).annotate({
      description:
        "Indicates whether this application is visible in the access portal",
    }),
  ),
  SignInOptions: Schema.optionalKey(SignInOptions),
}).annotate({
  description:
    "A structure that describes the options for the access portal associated with an application",
  identifier: "PortalOptionsConfiguration",
});

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_2),
}).annotate({
  description:
    "The metadata that you apply to the Identity Center (SSO) Application to help you categorize and organize them.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description:
      "The name you want to assign to this Identity Center (SSO) Application",
  }).check(Schema.isMaxCodePoints(255), resourcePattern_2),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The description information for the Identity Center (SSO) Application",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  InstanceArn: Schema.String.annotate({
    description:
      "The ARN of the instance of IAM Identity Center under which the operation will run",
  }).check(
    Schema.isMinCodePoints(10),
    Schema.isMaxCodePoints(1224),
    resourcePattern_3,
  ),
  ApplicationProviderArn: Schema.String.annotate({
    description:
      "The ARN of the application provider under which the operation will run",
  }).check(
    Schema.isMinCodePoints(10),
    Schema.isMaxCodePoints(1224),
    resourcePattern_4,
  ),
  Status: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLED"]).annotate({
      description: "Specifies whether the application is enabled or disabled",
    }),
  ),
  PortalOptions: Schema.optionalKey(PortalOptionsConfiguration),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isMaxLength(75))),
});

export type AWSApplicationProps = typeof AWSApplicationPropsSchema.Type;

export const AWSApplicationResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "sso",
    resource: "application",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["InstanceArn"], ["ApplicationProviderArn"]],
    },
    primaryIdentifier: ["/properties/ApplicationArn"],
  },
);

export const AWSApplicationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSApplicationResourceSchema,
);

export type AWSApplicationOutputs = typeof AWSApplicationOutputsSchema.Type;

export const AWSApplicationOutputsSchema = Schema.Struct({
  ApplicationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Application ARN that is returned upon creation of the Identity Center (SSO) Application",
    }).check(
      Schema.isMinCodePoints(10),
      Schema.isMaxCodePoints(1224),
      resourcePattern_5,
    ),
  ),
  IdentityStoreArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the identity store associated with the Identity Center instance",
    }).check(
      Schema.isMinCodePoints(10),
      Schema.isMaxCodePoints(1224),
      resourcePattern_6,
    ),
  ),
});

export type AWSApplicationRequest = typeof AWSApplicationRequestSchema.Type;

export const AWSApplicationRequestSchema = ResourceInputProperties;

/**
 * The AWSApplicationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApplicationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sso"),
  resource: Schema.tag("application"),
});

/**
 * The AWSApplicationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApplicationResource<
  Props = AWSApplicationProps,
> extends ResourceDeclaration<
  typeof AWSApplicationResourceTypeSchema.Type,
  Props
> {
  /**
   * The ApplicationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationArn() {
    return this.readOutput(
      "ApplicationArn",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.ApplicationArn),
    );
  }
  /**
   * The IdentityStoreArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IdentityStoreArn() {
    return this.readOutput(
      "IdentityStoreArn",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.IdentityStoreArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSApplicationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSApplicationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSApplicationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApplicationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSApplicationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApplicationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApplicationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApplicationResource(fields);
}

/**
 * The AWSApplication function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApplication = Effect.fn("AWSApplication")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSApplicationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSApplicationPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSApplicationResourceTypeSchema,
    {
      propsSchema: AWSApplicationPropsSchema,
      requestSchema: AWSApplicationRequestSchema,
      outputsSchema: AWSApplicationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSApplicationResource = createAWSApplicationDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
