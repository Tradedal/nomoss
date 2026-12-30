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
    "(arn:aws((-us-gov)|(-iso)|(-iso-b)|(-cn))?:kms:)?([a-z]{2}-[a-z]+(-[a-z]+)?-\\d:)?(\\d{12}:)?(((key\\/)?[a-zA-Z0-9-_]+)|(alias\\/[a-zA-Z0-9:/_-]+))",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws[-a-z]*:lambda:[a-z]{2}-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9\\-_\\.]+(:(\\$LATEST|[a-zA-Z0-9\\-_]+))?",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws((-us-gov)|(-iso)|(-iso-b)|(-cn))?:healthlake:[a-zA-Z0-9-]+:[0-9]{12}:datastore\\/.+?",
    "u",
  ),
);

const DatastoreName = Schema.String.annotate({
  description: "The user-generated name for the Data Store.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "DatastoreName",
  }),
);

const DatastoreTypeVersion = Schema.Literal("R4").annotate({
  description: "The FHIR version. Only R4 version data is supported.",
  identifier: "DatastoreTypeVersion",
});

const PreloadDataConfig = Schema.Struct({
  PreloadDataType: Schema.Literal("SYNTHEA").annotate({
    description:
      "The type of preloaded data. Only Synthea preloaded data is supported.",
  }),
}).annotate({
  description:
    "The preloaded data configuration for the Data Store. Only data preloaded from Synthea is supported.",
  identifier: "PreloadDataConfig",
});

const KmsEncryptionConfig = Schema.Struct({
  CmkType: Schema.Literals([
    "CUSTOMER_MANAGED_KMS_KEY",
    "AWS_OWNED_KMS_KEY",
  ]).annotate({
    description:
      "The type of customer-managed-key (CMK) used for encryption. The two types of supported CMKs are customer owned CMKs and AWS owned CMKs.",
  }),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The KMS encryption key id/alias used to encrypt the Data Store contents at rest.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(400),
      resourcePattern_1,
    ),
  ),
}).annotate({
  description:
    "The customer-managed-key (CMK) used when creating a Data Store. If a customer owned key is not specified, an AWS owned key will be used for encryption.",
  identifier: "KmsEncryptionConfig",
});

const SseConfiguration = Schema.Struct({
  KmsEncryptionConfig: KmsEncryptionConfig,
}).annotate({
  description:
    "The server-side encryption key configuration for a customer provided encryption key.",
  identifier: "SseConfiguration",
});

const IdentityProviderConfiguration = Schema.Struct({
  AuthorizationStrategy: Schema.Literals([
    "SMART_ON_FHIR_V1",
    "AWS_AUTH",
    "SMART_ON_FHIR",
  ]).annotate({
    description:
      "Type of Authorization Strategy. The two types of supported Authorization strategies are SMART_ON_FHIR_V1 and AWS_AUTH.",
  }),
  FineGrainedAuthorizationEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Flag to indicate if fine-grained authorization will be enabled for the datastore",
    }),
  ),
  Metadata: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The JSON metadata elements for identity provider configuration.",
    }),
  ),
  IdpLambdaArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the Lambda function that will be used to decode the access token created by the authorization server.",
    }).check(
      Schema.isMinCodePoints(49),
      Schema.isMaxCodePoints(256),
      resourcePattern_2,
    ),
  ),
}).annotate({
  description: "The identity provider configuration for the datastore",
  identifier: "IdentityProviderConfiguration",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The key of the tag." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Value: Schema.String.annotate({ description: "The value of the tag." }).check(
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description:
    "A key-value pair. A tag consists of a tag key and a tag value. Tag keys and tag values are both required, but tag values can be empty (null) strings.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  DatastoreName: Schema.optionalKey(DatastoreName),
  DatastoreTypeVersion: DatastoreTypeVersion,
  PreloadDataConfig: Schema.optionalKey(PreloadDataConfig),
  SseConfiguration: Schema.optionalKey(SseConfiguration),
  IdentityProviderConfiguration: Schema.optionalKey(
    IdentityProviderConfiguration,
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

const CreatedAt = Schema.Struct({
  Seconds: Schema.String.annotate({ description: "Seconds since epoch." }),
  Nanos: Schema.Number.annotate({ description: "Nanoseconds." }).check(
    Schema.isInt(),
  ),
}).annotate({
  description: "The time that a Data Store was created.",
  identifier: "CreatedAt",
});

const DatastoreArn = Schema.String.annotate({
  description:
    "The Amazon Resource Name used in the creation of the Data Store.",
}).check(
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp ^arn:aws((-us-gov)|(-iso)|(-iso-b)|(-cn))?:healthlake:[a-zA-Z0-9-]+:[0-9]{12}:datastore\\/.+?",
    identifier: "DatastoreArn",
  }),
);

const DatastoreEndpoint = Schema.String.annotate({
  description:
    "The AWS endpoint for the Data Store. Each Data Store will have it's own endpoint with Data Store ID in the endpoint URL.",
}).check(
  Schema.isMaxCodePoints(10000).annotate({
    expected: "a string with at most 10000 code points",
    identifier: "DatastoreEndpoint",
  }),
);

const DatastoreId = Schema.String.annotate({
  description: "The AWS-generated ID number for the Data Store.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(32).annotate({
    expected: "a string with at most 32 code points",
    identifier: "DatastoreId",
  }),
);

const DatastoreStatus = Schema.Literals([
  "CREATING",
  "ACTIVE",
  "DELETING",
  "DELETED",
]).annotate({
  description:
    "The status of the Data Store. Possible statuses are 'CREATING', 'ACTIVE', 'DELETING', or 'DELETED'.",
  identifier: "DatastoreStatus",
});

export type AWSFHIRDatastoreProps = typeof AWSFHIRDatastorePropsSchema.Type;

export const AWSFHIRDatastoreResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "healthlake",
    resource: "fhirdatastore",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["DatastoreName"],
        ["DatastoreTypeVersion"],
        ["PreloadDataConfig"],
        ["SseConfiguration"],
        ["IdentityProviderConfiguration"],
      ],
    },
    primaryIdentifier: ["/properties/DatastoreId"],
  });

export const AWSFHIRDatastorePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFHIRDatastoreResourceSchema,
);

export type AWSFHIRDatastoreOutputs = typeof AWSFHIRDatastoreOutputsSchema.Type;

export const AWSFHIRDatastoreOutputsSchema = Schema.Struct({
  CreatedAt: Schema.optionalKey(CreatedAt),
  DatastoreArn: Schema.optionalKey(DatastoreArn),
  DatastoreEndpoint: Schema.optionalKey(DatastoreEndpoint),
  DatastoreId: Schema.optionalKey(DatastoreId),
  DatastoreStatus: Schema.optionalKey(DatastoreStatus),
});

export type AWSFHIRDatastoreRequest = typeof AWSFHIRDatastoreRequestSchema.Type;

export const AWSFHIRDatastoreRequestSchema = ResourceInputProperties;

/**
 * The AWSFHIRDatastoreResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFHIRDatastoreResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("healthlake"),
  resource: Schema.tag("fhirdatastore"),
});

/**
 * The AWSFHIRDatastoreResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFHIRDatastoreResource<
  Props = AWSFHIRDatastoreProps,
> extends ResourceDeclaration<
  typeof AWSFHIRDatastoreResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSFHIRDatastoreOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The DatastoreArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DatastoreArn() {
    return this.readOutput(
      "DatastoreArn",
      Schema.requiredKey(AWSFHIRDatastoreOutputsSchema.fields.DatastoreArn),
    );
  }
  /**
   * The DatastoreEndpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DatastoreEndpoint() {
    return this.readOutput(
      "DatastoreEndpoint",
      Schema.requiredKey(
        AWSFHIRDatastoreOutputsSchema.fields.DatastoreEndpoint,
      ),
    );
  }
  /**
   * The DatastoreId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DatastoreId() {
    return this.readOutput(
      "DatastoreId",
      Schema.requiredKey(AWSFHIRDatastoreOutputsSchema.fields.DatastoreId),
    );
  }
  /**
   * The DatastoreStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DatastoreStatus() {
    return this.readOutput(
      "DatastoreStatus",
      Schema.requiredKey(AWSFHIRDatastoreOutputsSchema.fields.DatastoreStatus),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFHIRDatastoreOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSFHIRDatastoreOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFHIRDatastoreDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFHIRDatastoreDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSFHIRDatastoreResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFHIRDatastoreResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFHIRDatastoreResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFHIRDatastoreResource(fields);
}

/**
 * The AWSFHIRDatastore function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFHIRDatastore = Effect.fn("AWSFHIRDatastore")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSFHIRDatastoreProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSFHIRDatastorePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSFHIRDatastoreResourceTypeSchema,
      {
        propsSchema: AWSFHIRDatastorePropsSchema,
        requestSchema: AWSFHIRDatastoreRequestSchema,
        outputsSchema: AWSFHIRDatastoreOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSFHIRDatastoreResource =
      createAWSFHIRDatastoreDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
