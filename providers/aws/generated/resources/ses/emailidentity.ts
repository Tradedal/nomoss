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
  new globalThis.RegExp("RSA_1024_BIT|RSA_2048_BIT", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("USE_DEFAULT_VALUE|REJECT_MESSAGE", "u"),
);

const ConfigurationSetAttributes = Schema.Struct({
  ConfigurationSetName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ses"),
            resource: Schema.Literal("configurationset"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Name"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The configuration set to use by default when sending from this identity. Note that any configuration set defined in the email sending request takes precedence.",
      }),
    ]),
  ),
}).annotate({
  description: "Used to associate a configuration set with an email identity.",
  identifier: "ConfigurationSetAttributes",
});

const DkimSigningAttributes = Schema.Struct({
  DomainSigningSelector: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "[Bring Your Own DKIM] A string that's used to identify a public key in the DNS configuration for a domain.",
    }),
  ),
  DomainSigningPrivateKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "[Bring Your Own DKIM] A private key that's used to generate a DKIM signature. The private key must use 1024 or 2048-bit RSA encryption, and must be encoded using base64 encoding.",
    }),
  ),
  NextSigningKeyLength: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "[Easy DKIM] The key length of the future DKIM key pair to be generated. This can be changed at most once per day.",
    }).check(resourcePattern_1),
  ),
}).annotate({
  description:
    "If your request includes this object, Amazon SES configures the identity to use Bring Your Own DKIM (BYODKIM) for DKIM authentication purposes, or, configures the key length to be used for Easy DKIM.",
  identifier: "DkimSigningAttributes",
});

const DkimAttributes = Schema.Struct({
  SigningEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Sets the DKIM signing configuration for the identity. When you set this value true, then the messages that are sent from the identity are signed using DKIM. If you set this value to false, your messages are sent without DKIM signing.",
    }),
  ),
}).annotate({
  description:
    "Used to enable or disable DKIM authentication for an email identity.",
  identifier: "DkimAttributes",
});

const MailFromAttributes = Schema.Struct({
  MailFromDomain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The custom MAIL FROM domain that you want the verified identity to use",
    }),
  ),
  BehaviorOnMxFailure: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The action to take if the required MX record isn't found when you send an email. When you set this value to UseDefaultValue , the mail is sent using amazonses.com as the MAIL FROM domain. When you set this value to RejectMessage , the Amazon SES API v2 returns a MailFromDomainNotVerified error, and doesn't attempt to deliver the email.",
    }).check(resourcePattern_2),
  ),
}).annotate({
  description:
    "Used to enable or disable the custom Mail-From domain configuration for an email identity.",
  identifier: "MailFromAttributes",
});

const FeedbackAttributes = Schema.Struct({
  EmailForwardingEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If the value is true, you receive email notifications when bounce or complaint events occur",
    }),
  ),
}).annotate({
  description: "Used to enable or disable feedback forwarding for an identity.",
  identifier: "FeedbackAttributes",
});

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description:
      "The tags (keys and values) associated with the email identity.",
  })
  .check(Schema.isMinLength(0), Schema.isMaxLength(50));

const ConfigurationSetAttributes_1 = Schema.Struct({
  ConfigurationSetName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The configuration set to use by default when sending from this identity. Note that any configuration set defined in the email sending request takes precedence.",
    }),
  ),
}).annotate({
  description: "Used to associate a configuration set with an email identity.",
  identifier: "ConfigurationSetAttributes_1",
});

export type AWSEmailIdentityProps = typeof AWSEmailIdentityPropsSchema.Type;

export const AWSEmailIdentityResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ses",
    resource: "emailidentity",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["EmailIdentity"]],
    },
    primaryIdentifier: ["/properties/EmailIdentity"],
  });

export const AWSEmailIdentityPropsSchema = annotateResourceSchema(
  Schema.Struct({
    EmailIdentity: Schema.String.annotate({
      description: "The email address or domain to verify.",
    }),
    ConfigurationSetAttributes: Schema.optionalKey(ConfigurationSetAttributes),
    DkimSigningAttributes: Schema.optionalKey(DkimSigningAttributes),
    DkimAttributes: Schema.optionalKey(DkimAttributes),
    MailFromAttributes: Schema.optionalKey(MailFromAttributes),
    FeedbackAttributes: Schema.optionalKey(FeedbackAttributes),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSEmailIdentityResourceSchema,
);

export type AWSEmailIdentityOutputs = typeof AWSEmailIdentityOutputsSchema.Type;

export const AWSEmailIdentityOutputsSchema = Schema.Struct({
  DkimDNSTokenName1: Schema.optionalKey(Schema.String),
  DkimDNSTokenName2: Schema.optionalKey(Schema.String),
  DkimDNSTokenName3: Schema.optionalKey(Schema.String),
  DkimDNSTokenValue1: Schema.optionalKey(Schema.String),
  DkimDNSTokenValue2: Schema.optionalKey(Schema.String),
  DkimDNSTokenValue3: Schema.optionalKey(Schema.String),
  EmailIdentity: Schema.String.annotate({
    description: "The email address or domain to verify.",
  }),
});

export type AWSEmailIdentityRequest = typeof AWSEmailIdentityRequestSchema.Type;

export const AWSEmailIdentityRequestSchema = Schema.Struct({
  EmailIdentity: Schema.String.annotate({
    description: "The email address or domain to verify.",
  }),
  ConfigurationSetAttributes: Schema.optionalKey(ConfigurationSetAttributes_1),
  DkimSigningAttributes: Schema.optionalKey(DkimSigningAttributes),
  DkimAttributes: Schema.optionalKey(DkimAttributes),
  MailFromAttributes: Schema.optionalKey(MailFromAttributes),
  FeedbackAttributes: Schema.optionalKey(FeedbackAttributes),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSEmailIdentityResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEmailIdentityResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ses"),
  resource: Schema.tag("emailidentity"),
});

/**
 * The AWSEmailIdentityResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEmailIdentityResource<
  Props = AWSEmailIdentityProps,
> extends ResourceDeclaration<
  typeof AWSEmailIdentityResourceTypeSchema.Type,
  Props
> {
  /**
   * The DkimDNSTokenName1 getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DkimDNSTokenName1() {
    return this.readOutput(
      "DkimDNSTokenName1",
      Schema.requiredKey(
        AWSEmailIdentityOutputsSchema.fields.DkimDNSTokenName1,
      ),
    );
  }
  /**
   * The DkimDNSTokenName2 getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DkimDNSTokenName2() {
    return this.readOutput(
      "DkimDNSTokenName2",
      Schema.requiredKey(
        AWSEmailIdentityOutputsSchema.fields.DkimDNSTokenName2,
      ),
    );
  }
  /**
   * The DkimDNSTokenName3 getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DkimDNSTokenName3() {
    return this.readOutput(
      "DkimDNSTokenName3",
      Schema.requiredKey(
        AWSEmailIdentityOutputsSchema.fields.DkimDNSTokenName3,
      ),
    );
  }
  /**
   * The DkimDNSTokenValue1 getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DkimDNSTokenValue1() {
    return this.readOutput(
      "DkimDNSTokenValue1",
      Schema.requiredKey(
        AWSEmailIdentityOutputsSchema.fields.DkimDNSTokenValue1,
      ),
    );
  }
  /**
   * The DkimDNSTokenValue2 getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DkimDNSTokenValue2() {
    return this.readOutput(
      "DkimDNSTokenValue2",
      Schema.requiredKey(
        AWSEmailIdentityOutputsSchema.fields.DkimDNSTokenValue2,
      ),
    );
  }
  /**
   * The DkimDNSTokenValue3 getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DkimDNSTokenValue3() {
    return this.readOutput(
      "DkimDNSTokenValue3",
      Schema.requiredKey(
        AWSEmailIdentityOutputsSchema.fields.DkimDNSTokenValue3,
      ),
    );
  }
  /**
   * The EmailIdentity getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EmailIdentity() {
    return this.readOutput(
      "EmailIdentity",
      AWSEmailIdentityOutputsSchema.fields.EmailIdentity,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEmailIdentityOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEmailIdentityOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEmailIdentityDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEmailIdentityDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEmailIdentityResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEmailIdentityResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEmailIdentityResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEmailIdentityResource(fields);
}

/**
 * The AWSEmailIdentity function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEmailIdentity = Effect.fn("AWSEmailIdentity")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSEmailIdentityProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSEmailIdentityPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSEmailIdentityResourceTypeSchema,
      {
        propsSchema: AWSEmailIdentityPropsSchema,
        requestSchema: AWSEmailIdentityRequestSchema,
        outputsSchema: AWSEmailIdentityOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSEmailIdentityResource =
      createAWSEmailIdentityDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
