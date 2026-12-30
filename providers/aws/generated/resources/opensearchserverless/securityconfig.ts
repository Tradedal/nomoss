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
    "[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]+",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[\\w+=,.@-]+", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^aws:opensearch:[0-9]{12}:*", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-z][a-z0-9-]{2,31}$", "u"),
);

const SamlConfigOptions = Schema.Struct({
  Metadata: Schema.String.annotate({
    description: "The XML saml provider metadata document that you want to use",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(51200),
    resourcePattern_1,
  ),
  UserAttribute: Schema.optionalKey(
    Schema.String.annotate({
      description: "Custom attribute for this saml integration",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
  GroupAttribute: Schema.optionalKey(
    Schema.String.annotate({
      description: "Group attribute for this saml integration",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
  OpenSearchServerlessEntityId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Custom entity id attribute to override default entity id for this saml integration",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      resourcePattern_3,
    ),
  ),
  SessionTimeout: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Defines the session timeout in minutes",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description: "Describes saml options in form of key value map",
  identifier: "SamlConfigOptions",
});

const IamIdentityCenterInstanceArn = Schema.String.annotate({
  description:
    "The ARN of the IAM Identity Center instance used to integrate with OpenSearch Serverless",
  identifier: "IamIdentityCenterInstanceArn",
});

const IamIdentityCenterApplicationArn = Schema.String.annotate({
  description:
    "The ARN of the IAM Identity Center application used to integrate with OpenSearch Serverless",
  identifier: "IamIdentityCenterApplicationArn",
});

const IamIdentityCenterUserAttribute = Schema.String.annotate({
  description: "User attribute for this IAM Identity Center integration",
  identifier: "IamIdentityCenterUserAttribute",
});

const IamIdentityCenterGroupAttribute = Schema.String.annotate({
  description: "Group attribute for this IAM Identity Center integration",
  identifier: "IamIdentityCenterGroupAttribute",
});

const IamIdentityCenterConfigOptions = Schema.Struct({
  InstanceArn: IamIdentityCenterInstanceArn,
  ApplicationArn: Schema.optionalKey(IamIdentityCenterApplicationArn),
  ApplicationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the IAM Identity Center application used to integrate with OpenSearch Serverless",
    }),
  ),
  ApplicationDescription: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The description of the IAM Identity Center application used to integrate with OpenSearch Serverless",
    }),
  ),
  UserAttribute: Schema.optionalKey(IamIdentityCenterUserAttribute),
  GroupAttribute: Schema.optionalKey(IamIdentityCenterGroupAttribute),
}).annotate({
  description:
    "Describes IAM Identity Center options for an OpenSearch Serverless security configuration in the form of a key-value map",
  identifier: "IamIdentityCenterConfigOptions",
});

const IamFederationConfigOptions = Schema.Struct({
  GroupAttribute: Schema.optionalKey(
    Schema.String.annotate({
      description: "Group attribute for this IAM federation integration",
    }),
  ),
  UserAttribute: Schema.optionalKey(
    Schema.String.annotate({
      description: "User attribute for this IAM federation integration",
    }),
  ),
}).annotate({
  description: "Describe IAM federation options in form of key value map",
  identifier: "IamFederationConfigOptions",
});

const SecurityConfigType = Schema.Literals([
  "saml",
  "iamidentitycenter",
  "iamfederation",
]).annotate({
  description: "Config type for security config",
  identifier: "SecurityConfigType",
});

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Security config description",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1000)),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The friendly name of the security config",
    }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(32),
      resourcePattern_4,
    ),
  ),
  SamlOptions: Schema.optionalKey(SamlConfigOptions),
  IamIdentityCenterOptions: Schema.optionalKey(IamIdentityCenterConfigOptions),
  IamFederationOptions: Schema.optionalKey(IamFederationConfigOptions),
  Type: Schema.optionalKey(SecurityConfigType),
});

export type AWSSecurityConfigProps = typeof AWSSecurityConfigPropsSchema.Type;

export const AWSSecurityConfigResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "opensearchserverless",
    resource: "securityconfig",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Type"],
        ["Name"],
        ["IamIdentityCenterOptions", "InstanceArn"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSSecurityConfigPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSecurityConfigResourceSchema,
);

export type AWSSecurityConfigOutputs =
  typeof AWSSecurityConfigOutputsSchema.Type;

export const AWSSecurityConfigOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier of the security config",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  ),
});

export type AWSSecurityConfigRequest =
  typeof AWSSecurityConfigRequestSchema.Type;

export const AWSSecurityConfigRequestSchema = ResourceInputProperties;

/**
 * The AWSSecurityConfigResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSecurityConfigResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("opensearchserverless"),
  resource: Schema.tag("securityconfig"),
});

/**
 * The AWSSecurityConfigResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSecurityConfigResource<
  Props = AWSSecurityConfigProps,
> extends ResourceDeclaration<
  typeof AWSSecurityConfigResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSSecurityConfigOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSecurityConfigOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSecurityConfigOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSecurityConfigDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSecurityConfigDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSecurityConfigResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSecurityConfigResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSecurityConfigResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSecurityConfigResource(fields);
}

/**
 * The AWSSecurityConfig function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSecurityConfig = Effect.fn("AWSSecurityConfig")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSecurityConfigProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSSecurityConfigPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSecurityConfigResourceTypeSchema,
      {
        propsSchema: AWSSecurityConfigPropsSchema,
        requestSchema: AWSSecurityConfigRequestSchema,
        outputsSchema: AWSSecurityConfigOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSecurityConfigResource =
      createAWSSecurityConfigDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
