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
    "^arn:(aws|aws-cn|aws-us-gov):iam::\\d{12}:role\\/([\\w+=,.@-]{1,512}[/:])*([\\w+=,.@-]{1,64})$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^\\d{12}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[0-9A-Za-z]+[0-9A-Za-z_\\-]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "<p>The key of the resource tag.</p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "<p>The value of the resource tag.</p>",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "<p>A description of a resource tag.</p>",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  CodebuildRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of an IAM service role in the environment account. AWS Proton uses this role to provision infrastructure resources using CodeBuild-based provisioning in the associated environment account.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(200),
      resourcePattern_1,
    ),
  ),
  ComponentRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the IAM service role that AWS Proton uses when provisioning directly defined components in the associated environment account. It determines the scope of infrastructure that a component can provision in the account.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(200),
      resourcePattern_1,
    ),
  ),
  EnvironmentAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The environment account that's connected to the environment account connection.",
    }).check(resourcePattern_2),
  ),
  EnvironmentName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the AWS Proton environment that's created in the associated management account.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_3,
    ),
  ),
  ManagementAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the management account that accepts or rejects the environment account connection. You create an manage the AWS Proton environment in this account. If the management account accepts the environment account connection, AWS Proton can use the associated IAM role to provision environment infrastructure resources in the associated environment account.",
    }).check(resourcePattern_2),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the IAM service role that's created in the environment account. AWS Proton uses this role to provision infrastructure resources in the associated environment account.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(200),
      resourcePattern_1,
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          '<p>An optional list of metadata items that you can associate with the Proton environment account connection. A tag is a key-value pair.</p>\n         <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the\n        <i>Proton User Guide</i>.</p>',
      })
      .check(Schema.isUnique()),
  ),
});

const Status = Schema.Literals(["PENDING", "CONNECTED", "REJECTED"]).annotate({
  identifier: "Status",
});

export type AWSEnvironmentAccountConnectionProps =
  typeof AWSEnvironmentAccountConnectionPropsSchema.Type;

export const AWSEnvironmentAccountConnectionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "proton",
    resource: "environmentaccountconnection",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSEnvironmentAccountConnectionPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSEnvironmentAccountConnectionResourceSchema,
  );

export type AWSEnvironmentAccountConnectionOutputs =
  typeof AWSEnvironmentAccountConnectionOutputsSchema.Type;

export const AWSEnvironmentAccountConnectionOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the environment account connection.",
    }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the environment account connection.",
    }).check(resourcePattern_4),
  ),
  Status: Schema.optionalKey(Status),
});

export type AWSEnvironmentAccountConnectionRequest =
  typeof AWSEnvironmentAccountConnectionRequestSchema.Type;

export const AWSEnvironmentAccountConnectionRequestSchema =
  ResourceInputProperties;

/**
 * The AWSEnvironmentAccountConnectionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEnvironmentAccountConnectionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("proton"),
  resource: Schema.tag("environmentaccountconnection"),
});

/**
 * The AWSEnvironmentAccountConnectionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEnvironmentAccountConnectionResource<
  Props = AWSEnvironmentAccountConnectionProps,
> extends ResourceDeclaration<
  typeof AWSEnvironmentAccountConnectionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(
        AWSEnvironmentAccountConnectionOutputsSchema.fields.Arn,
      ),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(
        AWSEnvironmentAccountConnectionOutputsSchema.fields.Id,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(
        AWSEnvironmentAccountConnectionOutputsSchema.fields.Status,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSEnvironmentAccountConnectionOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSEnvironmentAccountConnectionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSEnvironmentAccountConnectionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEnvironmentAccountConnectionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSEnvironmentAccountConnectionResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEnvironmentAccountConnectionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEnvironmentAccountConnectionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEnvironmentAccountConnectionResource(fields);
}

/**
 * The AWSEnvironmentAccountConnection function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEnvironmentAccountConnection = Effect.fn(
  "AWSEnvironmentAccountConnection",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEnvironmentAccountConnectionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSEnvironmentAccountConnectionPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEnvironmentAccountConnectionResourceTypeSchema,
    {
      propsSchema: AWSEnvironmentAccountConnectionPropsSchema,
      requestSchema: AWSEnvironmentAccountConnectionRequestSchema,
      outputsSchema: AWSEnvironmentAccountConnectionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEnvironmentAccountConnectionResource =
    createAWSEnvironmentAccountConnectionDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
