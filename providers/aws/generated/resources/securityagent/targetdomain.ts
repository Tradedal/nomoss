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

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The key name of the tag" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Value: Schema.String.annotate({ description: "The value for the tag" }).check(
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  TargetDomainName: Schema.String.annotate({
    description: "Domain name of the target domain",
  }),
  VerificationMethod: Schema.Literals([
    "DNS_TXT",
    "HTTP_ROUTE",
    "PRIVATE_VPC",
  ]).annotate({ description: "Verification method for the target domain" }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({ description: "Tags for the target domain" }),
  ),
});

const DnsVerification = Schema.Struct({
  Token: Schema.optionalKey(
    Schema.String.annotate({
      description: "Token used to verify domain ownership",
    }),
  ),
  DnsRecordName: Schema.optionalKey(
    Schema.String.annotate({
      description: "Record name to be added in DNS for target domain",
    }),
  ),
  DnsRecordType: Schema.optionalKey(
    Schema.Literal("TXT").annotate({
      description: "Type of record to be added in DNS for target domain",
    }),
  ),
}).annotate({
  description: "Represents DNS TXT verification details",
  identifier: "DnsVerification",
});

const HttpVerification = Schema.Struct({
  Token: Schema.optionalKey(
    Schema.String.annotate({
      description: "Token used to verify domain ownership",
    }),
  ),
  RoutePath: Schema.optionalKey(
    Schema.String.annotate({
      description: "Route path where verification token should be placed",
    }),
  ),
}).annotate({
  description: "Represents HTTP route verification details",
  identifier: "HttpVerification",
});

const VerificationDetails = Schema.Struct({
  Method: Schema.optionalKey(
    Schema.Literals(["DNS_TXT", "HTTP_ROUTE", "PRIVATE_VPC"]).annotate({
      description: "Type of domain ownership verification method",
    }),
  ),
  DnsTxt: Schema.optionalKey(DnsVerification),
  HttpRoute: Schema.optionalKey(HttpVerification),
}).annotate({
  description: "Verification details to verify registered target domain",
  identifier: "VerificationDetails",
});

export type AWSTargetDomainProps = typeof AWSTargetDomainPropsSchema.Type;

export const AWSTargetDomainResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "securityagent",
    resource: "targetdomain",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TargetDomainName"]],
    },
    primaryIdentifier: ["/properties/TargetDomainId"],
  });

export const AWSTargetDomainPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTargetDomainResourceSchema,
);

export type AWSTargetDomainOutputs = typeof AWSTargetDomainOutputsSchema.Type;

export const AWSTargetDomainOutputsSchema = Schema.Struct({
  TargetDomainId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Unique identifier of the target domain",
    }),
  ),
  VerificationStatus: Schema.optionalKey(
    Schema.Literals(["PENDING", "VERIFIED", "FAILED", "UNREACHABLE"]).annotate({
      description:
        "Current verification status of the registered target domain",
    }),
  ),
  VerificationStatusReason: Schema.optionalKey(
    Schema.String.annotate({
      description: "Reason for the current target domain verification status",
    }),
  ),
  VerificationDetails: Schema.optionalKey(VerificationDetails),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "Timestamp when the target domain was registered",
      format: "date-time",
    }),
  ),
  VerifiedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Timestamp when the target domain was last successfully verified",
      format: "date-time",
    }),
  ),
});

export type AWSTargetDomainRequest = typeof AWSTargetDomainRequestSchema.Type;

export const AWSTargetDomainRequestSchema = ResourceInputProperties;

/**
 * The AWSTargetDomainResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTargetDomainResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("securityagent"),
  resource: Schema.tag("targetdomain"),
});

/**
 * The AWSTargetDomainResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTargetDomainResource<
  Props = AWSTargetDomainProps,
> extends ResourceDeclaration<
  typeof AWSTargetDomainResourceTypeSchema.Type,
  Props
> {
  /**
   * The TargetDomainId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TargetDomainId() {
    return this.readOutput(
      "TargetDomainId",
      Schema.requiredKey(AWSTargetDomainOutputsSchema.fields.TargetDomainId),
    );
  }
  /**
   * The VerificationStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VerificationStatus() {
    return this.readOutput(
      "VerificationStatus",
      Schema.requiredKey(
        AWSTargetDomainOutputsSchema.fields.VerificationStatus,
      ),
    );
  }
  /**
   * The VerificationStatusReason getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VerificationStatusReason() {
    return this.readOutput(
      "VerificationStatusReason",
      Schema.requiredKey(
        AWSTargetDomainOutputsSchema.fields.VerificationStatusReason,
      ),
    );
  }
  /**
   * The VerificationDetails getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VerificationDetails() {
    return this.readOutput(
      "VerificationDetails",
      Schema.requiredKey(
        AWSTargetDomainOutputsSchema.fields.VerificationDetails,
      ),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSTargetDomainOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The VerifiedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VerifiedAt() {
    return this.readOutput(
      "VerifiedAt",
      Schema.requiredKey(AWSTargetDomainOutputsSchema.fields.VerifiedAt),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTargetDomainOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSTargetDomainOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTargetDomainDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTargetDomainDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTargetDomainResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTargetDomainResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTargetDomainResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTargetDomainResource(fields);
}

/**
 * The AWSTargetDomain function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTargetDomain = Effect.fn("AWSTargetDomain")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTargetDomainProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTargetDomainPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTargetDomainResourceTypeSchema,
    {
      propsSchema: AWSTargetDomainPropsSchema,
      requestSchema: AWSTargetDomainRequestSchema,
      outputsSchema: AWSTargetDomainOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTargetDomainResource = createAWSTargetDomainDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
