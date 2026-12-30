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
    "^https?:\\/\\/[-a-zA-Z0-9+&amp;@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&amp;@#/%=~_|]{1,1000}",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "[^_\\p{Z}][\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}][^_\\p{Z}]+",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9]{1,50}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("[A-Z0-9a-z._%+-]+@[A-Za-z0-9.-]+[.]+[A-Za-z]+", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws:finspace:[A-Za-z0-9_/.-]{0,63}:\\d*:data-bundle\\/[0-9A-Za-z_-]{1,128}$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9]+[a-zA-Z0-9-]*[a-zA-Z0-9]{1,255}$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9. ]{1,1000}$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z-0-9-:\\/]{1,1000}$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9]{1,26}$", "u"),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z-0-9-:\\/.]{1,1000}$", "u"),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws:finspace:[A-Za-z0-9_/.-]{0,63}:\\d+:environment\\/[0-9A-Za-z_-]{1,128}$",
    "u",
  ),
);

const resourcePattern_13 = Schema.isPattern(
  new globalThis.RegExp(
    "^[-a-zA-Z0-9+&amp;@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&amp;@#/%=~_|]{1,1000}",
    "u",
  ),
);

const FederationParameters = Schema.Struct({
  SamlMetadataURL: Schema.optionalKey(
    Schema.String.annotate({
      description: "SAML metadata URL to link with the Environment",
    }).check(resourcePattern_1),
  ),
  FederationProviderName: Schema.optionalKey(
    Schema.String.annotate({
      description: "Federation provider name to link with the Environment",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(32),
      resourcePattern_2,
    ),
  ),
  SamlMetadataDocument: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "SAML metadata document to link the federation provider to the Environment",
    }).check(
      Schema.isMinCodePoints(1000),
      Schema.isMaxCodePoints(10000000),
      resourcePattern_3,
    ),
  ),
  ApplicationCallBackURL: Schema.optionalKey(
    Schema.String.annotate({
      description: "SAML metadata URL to link with the Environment",
    }).check(resourcePattern_1),
  ),
  FederationURN: Schema.optionalKey(
    Schema.String.annotate({
      description: "SAML metadata URL to link with the Environment",
    }),
  ),
  AttributeMap: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        Key: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
          }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
        ),
        Value: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
          }).check(Schema.isMaxCodePoints(256)),
        ),
      }),
    ).annotate({ description: "Attribute map for SAML configuration" }),
  ),
}).annotate({
  description: "Additional parameters to identify Federation mode",
  identifier: "FederationParameters",
});

const SuperuserParameters = Schema.Struct({
  FirstName: Schema.optionalKey(
    Schema.String.annotate({ description: "First name" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(50),
      resourcePattern_4,
    ),
  ),
  LastName: Schema.optionalKey(
    Schema.String.annotate({ description: "Last name" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(50),
      resourcePattern_4,
    ),
  ),
  EmailAddress: Schema.optionalKey(
    Schema.String.annotate({ description: "Email address" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_5,
    ),
  ),
}).annotate({
  description: "Parameters of the first Superuser for the FinSpace Environment",
  identifier: "SuperuserParameters",
});

const DataBundleArn = Schema.String.check(
  resourcePattern_6.annotate({
    expected:
      "a string matching the RegExp ^arn:aws:finspace:[A-Za-z0-9_/.-]{0,63}:\\d*:data-bundle\\/[0-9A-Za-z_-]{1,128}$",
    identifier: "DataBundleArn",
  }),
);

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
  description: "A list of all tags for a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "Name of the Environment",
  }).check(resourcePattern_7),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Description of the Environment",
    }).check(resourcePattern_8),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "KMS key used to encrypt customer data within FinSpace Environment infrastructure",
    }).check(resourcePattern_9),
  ),
  FederationMode: Schema.optionalKey(
    Schema.Literals(["LOCAL", "FEDERATED"]).annotate({
      description: "Federation mode used with the Environment",
    }),
  ),
  FederationParameters: Schema.optionalKey(FederationParameters),
  SuperuserParameters: Schema.optionalKey(SuperuserParameters),
  DataBundles: Schema.optionalKey(
    Schema.Array(DataBundleArn).annotate({
      description: "ARNs of FinSpace Data Bundles to install",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "An array of key-value pairs to apply to this resource.",
    }),
  ),
});

export type AWSEnvironmentProps = typeof AWSEnvironmentPropsSchema.Type;

export const AWSEnvironmentResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "finspace",
    resource: "environment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["KmsKeyId"],
        ["SuperuserParameters"],
        ["FederationParameters"],
        ["DataBundles"],
        ["Tags"],
      ],
    },
    primaryIdentifier: ["/properties/EnvironmentId"],
  },
);

export const AWSEnvironmentPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSEnvironmentResourceSchema,
);

export type AWSEnvironmentOutputs = typeof AWSEnvironmentOutputsSchema.Type;

export const AWSEnvironmentOutputsSchema = Schema.Struct({
  EnvironmentId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Unique identifier for representing FinSpace Environment",
    }).check(resourcePattern_10),
  ),
  Status: Schema.optionalKey(
    Schema.Literals([
      "CREATE_REQUESTED",
      "CREATING",
      "CREATED",
      "DELETE_REQUESTED",
      "DELETING",
      "DELETED",
      "FAILED_CREATION",
      "FAILED_DELETION",
      "RETRY_DELETION",
      "SUSPENDED",
    ]).annotate({ description: "State of the Environment" }),
  ),
  SageMakerStudioDomainUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "SageMaker Studio Domain URL associated with the Environment",
    }).check(resourcePattern_11),
  ),
  EnvironmentArn: Schema.optionalKey(
    Schema.String.annotate({ description: "ARN of the Environment" }).check(
      resourcePattern_12,
    ),
  ),
  EnvironmentUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "URL used to login to the Environment",
    }).check(resourcePattern_13),
  ),
  AwsAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description: "AWS account ID associated with the Environment",
    }).check(resourcePattern_10),
  ),
  DedicatedServiceAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "ID for FinSpace created account used to store Environment artifacts",
    }).check(resourcePattern_10),
  ),
});

export type AWSEnvironmentRequest = typeof AWSEnvironmentRequestSchema.Type;

export const AWSEnvironmentRequestSchema = ResourceInputProperties;

/**
 * The AWSEnvironmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEnvironmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("finspace"),
  resource: Schema.tag("environment"),
});

/**
 * The AWSEnvironmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEnvironmentResource<
  Props = AWSEnvironmentProps,
> extends ResourceDeclaration<
  typeof AWSEnvironmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The EnvironmentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EnvironmentId() {
    return this.readOutput(
      "EnvironmentId",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.EnvironmentId),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.Status),
    );
  }
  /**
   * The SageMakerStudioDomainUrl getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SageMakerStudioDomainUrl() {
    return this.readOutput(
      "SageMakerStudioDomainUrl",
      Schema.requiredKey(
        AWSEnvironmentOutputsSchema.fields.SageMakerStudioDomainUrl,
      ),
    );
  }
  /**
   * The EnvironmentArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EnvironmentArn() {
    return this.readOutput(
      "EnvironmentArn",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.EnvironmentArn),
    );
  }
  /**
   * The EnvironmentUrl getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EnvironmentUrl() {
    return this.readOutput(
      "EnvironmentUrl",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.EnvironmentUrl),
    );
  }
  /**
   * The AwsAccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AwsAccountId() {
    return this.readOutput(
      "AwsAccountId",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.AwsAccountId),
    );
  }
  /**
   * The DedicatedServiceAccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DedicatedServiceAccountId() {
    return this.readOutput(
      "DedicatedServiceAccountId",
      Schema.requiredKey(
        AWSEnvironmentOutputsSchema.fields.DedicatedServiceAccountId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEnvironmentOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEnvironmentOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEnvironmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEnvironmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEnvironmentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEnvironmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEnvironmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEnvironmentResource(fields);
}

/**
 * The AWSEnvironment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEnvironment = Effect.fn("AWSEnvironment")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEnvironmentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSEnvironmentPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEnvironmentResourceTypeSchema,
    {
      propsSchema: AWSEnvironmentPropsSchema,
      requestSchema: AWSEnvironmentRequestSchema,
      outputsSchema: AWSEnvironmentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEnvironmentResource = createAWSEnvironmentDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
