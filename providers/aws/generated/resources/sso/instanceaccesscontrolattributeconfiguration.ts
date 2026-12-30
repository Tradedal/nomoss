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
    '[\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@\\[\\]\\{\\}\\$\\\\"]*',
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@]+", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}",
    "u",
  ),
);

const AccessControlAttributeValueSource = Schema.String.check(
  Schema.isMaxCodePoints(256),
  resourcePattern_1.annotate({
    expected:
      'a string matching the RegExp [\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@\\[\\]\\{\\}\\$\\\\"]*',
    identifier: "AccessControlAttributeValueSource",
  }),
);

const AccessControlAttributeValueSourceList = Schema.Array(
  AccessControlAttributeValueSource,
).check(
  Schema.isMaxLength(1).annotate({
    expected: "a value with a length of at most 1",
    identifier: "AccessControlAttributeValueSourceList",
  }),
);

const AccessControlAttributeValue = Schema.Struct({
  Source: AccessControlAttributeValueSourceList,
}).annotate({ identifier: "AccessControlAttributeValue" });

const AccessControlAttribute = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Value: AccessControlAttributeValue,
}).annotate({ identifier: "AccessControlAttribute" });

const AccessControlAttributeList = Schema.Array(AccessControlAttribute).check(
  Schema.isMaxLength(50).annotate({
    expected: "a value with a length of at most 50",
    identifier: "AccessControlAttributeList",
  }),
);

const ResourceInputProperties = Schema.Struct({
  InstanceArn: Schema.String.annotate({
    description:
      "The ARN of the AWS SSO instance under which the operation will be executed.",
  }).check(
    Schema.isMinCodePoints(10),
    Schema.isMaxCodePoints(1224),
    resourcePattern_3,
  ),
  InstanceAccessControlAttributeConfiguration: Schema.optionalKey(
    Schema.Struct({
      AccessControlAttributes: AccessControlAttributeList,
    }).annotate({
      description:
        "The InstanceAccessControlAttributeConfiguration property has been deprecated but is still supported for backwards compatibility purposes. We recomend that you use  AccessControlAttributes property instead.",
    }),
  ),
  AccessControlAttributes: Schema.optionalKey(AccessControlAttributeList),
});

export type AWSInstanceAccessControlAttributeConfigurationProps =
  typeof AWSInstanceAccessControlAttributeConfigurationPropsSchema.Type;

export const AWSInstanceAccessControlAttributeConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "sso",
    resource: "instanceaccesscontrolattributeconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["InstanceArn"]],
    },
    primaryIdentifier: ["/properties/InstanceArn"],
  });

export const AWSInstanceAccessControlAttributeConfigurationPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSInstanceAccessControlAttributeConfigurationResourceSchema,
  );

export type AWSInstanceAccessControlAttributeConfigurationOutputs =
  typeof AWSInstanceAccessControlAttributeConfigurationOutputsSchema.Type;

export const AWSInstanceAccessControlAttributeConfigurationOutputsSchema =
  Schema.Struct({
    InstanceArn: Schema.String.annotate({
      description:
        "The ARN of the AWS SSO instance under which the operation will be executed.",
    }).check(
      Schema.isMinCodePoints(10),
      Schema.isMaxCodePoints(1224),
      resourcePattern_3,
    ),
  });

export type AWSInstanceAccessControlAttributeConfigurationRequest =
  typeof AWSInstanceAccessControlAttributeConfigurationRequestSchema.Type;

export const AWSInstanceAccessControlAttributeConfigurationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSInstanceAccessControlAttributeConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSInstanceAccessControlAttributeConfigurationResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("sso"),
    resource: Schema.tag("instanceaccesscontrolattributeconfiguration"),
  });

/**
 * The AWSInstanceAccessControlAttributeConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSInstanceAccessControlAttributeConfigurationResource<
  Props = AWSInstanceAccessControlAttributeConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSInstanceAccessControlAttributeConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The InstanceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InstanceArn() {
    return this.readOutput(
      "InstanceArn",
      AWSInstanceAccessControlAttributeConfigurationOutputsSchema.fields
        .InstanceArn,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSInstanceAccessControlAttributeConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSInstanceAccessControlAttributeConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSInstanceAccessControlAttributeConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSInstanceAccessControlAttributeConfigurationDeclaration<
  Props,
>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSInstanceAccessControlAttributeConfigurationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSInstanceAccessControlAttributeConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () =>
      AWSInstanceAccessControlAttributeConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSInstanceAccessControlAttributeConfigurationResource(fields);
}

/**
 * The AWSInstanceAccessControlAttributeConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSInstanceAccessControlAttributeConfiguration = Effect.fn(
  "AWSInstanceAccessControlAttributeConfiguration",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSInstanceAccessControlAttributeConfigurationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSInstanceAccessControlAttributeConfigurationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSInstanceAccessControlAttributeConfigurationResourceTypeSchema,
    {
      propsSchema: AWSInstanceAccessControlAttributeConfigurationPropsSchema,
      requestSchema:
        AWSInstanceAccessControlAttributeConfigurationRequestSchema,
      outputsSchema:
        AWSInstanceAccessControlAttributeConfigurationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSInstanceAccessControlAttributeConfigurationResource =
    createAWSInstanceAccessControlAttributeConfigurationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
