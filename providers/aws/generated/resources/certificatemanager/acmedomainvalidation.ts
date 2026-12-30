// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const DomainScope = Schema.Struct({
  ExactDomain: Schema.optionalKey(
    Schema.String.annotate({
      description: "Whether certificates may be issued for the exact domain.",
    }),
  ),
  Subdomains: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Whether certificates may be issued for subdomains of the domain.",
    }),
  ),
  Wildcards: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Whether wildcard certificates may be issued for the domain.",
    }),
  ),
}).annotate({
  description:
    "Controls which certificate types are authorized to be issued for the domain via the ACME endpoint.",
  identifier: "DomainScope",
});

const DnsPrevalidationOptions = Schema.Struct({
  DomainScope: Schema.optionalKey(DomainScope),
  HostedZoneId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Route 53 hosted zone ID for automatic DNS record management. When provided, the service creates the validation DNS record on the customer's behalf.",
    }),
  ),
}).annotate({
  description: "DNS-based prevalidation options for the domain validation.",
  identifier: "DnsPrevalidationOptions",
});

const PrevalidationOptions = Schema.Struct({
  DnsPrevalidation: DnsPrevalidationOptions,
}).annotate({
  description:
    "Prevalidation method configuration. Currently only DNS-based prevalidation is supported.",
  identifier: "PrevalidationOptions",
});

const ResourceInputProperties = Schema.Struct({
  AcmeEndpointArn: Schema.String.annotate({
    description:
      "The ARN of the ACME endpoint this domain validation is associated with.",
  }),
  DomainName: Schema.String.annotate({
    description: "The domain name to validate.",
  }),
  PrevalidationOptions: PrevalidationOptions,
  Tags: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        Key: Schema.String.annotate({
          description: "The key name of the tag.",
        }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
        Value: Schema.String.annotate({
          description: "The value for the tag.",
        }).check(Schema.isMaxCodePoints(256)),
      }),
    )
      .annotate({ description: "Tags associated with the domain validation." })
      .check(Schema.isMaxLength(50)),
  ),
});

export type AWSAcmeDomainValidationProps =
  typeof AWSAcmeDomainValidationPropsSchema.Type;

export const AWSAcmeDomainValidationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "certificatemanager",
    resource: "acmedomainvalidation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["AcmeEndpointArn"],
        ["DomainName"],
        ["PrevalidationOptions", "DnsPrevalidation", "HostedZoneId"],
      ],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSAcmeDomainValidationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAcmeDomainValidationResourceSchema,
);

export type AWSAcmeDomainValidationOutputs =
  typeof AWSAcmeDomainValidationOutputsSchema.Type;

export const AWSAcmeDomainValidationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the domain validation.",
    }),
  ),
});

export type AWSAcmeDomainValidationRequest =
  typeof AWSAcmeDomainValidationRequestSchema.Type;

export const AWSAcmeDomainValidationRequestSchema = ResourceInputProperties;

/**
 * The AWSAcmeDomainValidationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAcmeDomainValidationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("certificatemanager"),
  resource: Schema.tag("acmedomainvalidation"),
});

/**
 * The AWSAcmeDomainValidationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAcmeDomainValidationResource<
  Props = AWSAcmeDomainValidationProps,
> extends ResourceDeclaration<
  typeof AWSAcmeDomainValidationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSAcmeDomainValidationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAcmeDomainValidationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSAcmeDomainValidationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSAcmeDomainValidationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAcmeDomainValidationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAcmeDomainValidationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAcmeDomainValidationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAcmeDomainValidationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAcmeDomainValidationResource(fields);
}

/**
 * The AWSAcmeDomainValidation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAcmeDomainValidation = Effect.fn("AWSAcmeDomainValidation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAcmeDomainValidationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSAcmeDomainValidationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAcmeDomainValidationResourceTypeSchema,
      {
        propsSchema: AWSAcmeDomainValidationPropsSchema,
        requestSchema: AWSAcmeDomainValidationRequestSchema,
        outputsSchema: AWSAcmeDomainValidationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAcmeDomainValidationResource =
      createAWSAcmeDomainValidationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
