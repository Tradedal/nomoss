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
    "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
    "u",
  ),
);

const ResourceInputProperties = Schema.Struct({
  InstanceArn: Schema.String.annotate({
    description: "The IAM identity center instance arn",
  }).check(
    Schema.isMinCodePoints(10),
    Schema.isMaxCodePoints(1224),
    resourcePattern_1,
  ),
  Scopes: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The downstream scopes that Glue identity center configuration can access",
      })
      .check(Schema.isUnique()),
  ),
  UserBackgroundSessionsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Enable or disable user background sessions for Glue Identity Center",
    }),
  ),
});

export type AWSIdentityCenterConfigurationProps =
  typeof AWSIdentityCenterConfigurationPropsSchema.Type;

export const AWSIdentityCenterConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "glue",
    resource: "identitycenterconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [["InstanceArn"]],
    },
    primaryIdentifier: ["/properties/AccountId"],
  });

export const AWSIdentityCenterConfigurationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSIdentityCenterConfigurationResourceSchema,
);

export type AWSIdentityCenterConfigurationOutputs =
  typeof AWSIdentityCenterConfigurationOutputsSchema.Type;

export const AWSIdentityCenterConfigurationOutputsSchema = Schema.Struct({
  ApplicationArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Glue IAM identity center application arn",
    }).check(
      Schema.isMinCodePoints(10),
      Schema.isMaxCodePoints(1224),
      resourcePattern_2,
    ),
  ),
  AccountId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier for the specified AWS account.",
    }),
  ),
});

export type AWSIdentityCenterConfigurationRequest =
  typeof AWSIdentityCenterConfigurationRequestSchema.Type;

export const AWSIdentityCenterConfigurationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSIdentityCenterConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIdentityCenterConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("glue"),
  resource: Schema.tag("identitycenterconfiguration"),
});

/**
 * The AWSIdentityCenterConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIdentityCenterConfigurationResource<
  Props = AWSIdentityCenterConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSIdentityCenterConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The ApplicationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationArn() {
    return this.readOutput(
      "ApplicationArn",
      Schema.requiredKey(
        AWSIdentityCenterConfigurationOutputsSchema.fields.ApplicationArn,
      ),
    );
  }
  /**
   * The AccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountId() {
    return this.readOutput(
      "AccountId",
      Schema.requiredKey(
        AWSIdentityCenterConfigurationOutputsSchema.fields.AccountId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSIdentityCenterConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSIdentityCenterConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSIdentityCenterConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIdentityCenterConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSIdentityCenterConfigurationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIdentityCenterConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIdentityCenterConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIdentityCenterConfigurationResource(fields);
}

/**
 * The AWSIdentityCenterConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIdentityCenterConfiguration = Effect.fn(
  "AWSIdentityCenterConfiguration",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSIdentityCenterConfigurationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSIdentityCenterConfigurationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSIdentityCenterConfigurationResourceTypeSchema,
    {
      propsSchema: AWSIdentityCenterConfigurationPropsSchema,
      requestSchema: AWSIdentityCenterConfigurationRequestSchema,
      outputsSchema: AWSIdentityCenterConfigurationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSIdentityCenterConfigurationResource =
    createAWSIdentityCenterConfigurationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
