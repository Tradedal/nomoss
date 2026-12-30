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
  new globalThis.RegExp("^i-[0-9a-f]{8,17}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?=.{20,2048}$)arn:aws[a-z-]*:secretsmanager:[a-z0-9-]+:\\d{12}:secret:[a-zA-Z0-9/_+=.@-]+$",
    "u",
  ),
);

const InstanceId = Schema.String.annotate({
  description:
    "The ID of the EC2 instance to enable for SQL Server high availability standby detection.",
}).check(
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^i-[0-9a-f]{8,17}$",
    identifier: "InstanceId",
  }),
);

const SqlServerCredentials = Schema.String.annotate({
  description:
    "The ARN of the AWS Secrets Manager secret containing SQL Server access credentials to the EC2 instance. If not specified, AWS Systems Manager agent will use default local user credentials.",
}).check(
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp ^(?=.{20,2048}$)arn:aws[a-z-]*:secretsmanager:[a-z0-9-]+:\\d{12}:secret:[a-zA-Z0-9/_+=.@-]+$",
    identifier: "SqlServerCredentials",
  }),
);

const ResourceInputProperties = Schema.Struct({
  InstanceId: InstanceId,
  SqlServerCredentials: Schema.optionalKey(SqlServerCredentials),
});

const HaStatus = Schema.Literals([
  "processing",
  "active",
  "standby",
  "invalid",
]).annotate({
  description: "The SQL Server high availability status of the EC2 instance.",
  identifier: "HaStatus",
});

const SqlServerLicenseUsage = Schema.Literals(["full", "waived"]).annotate({
  description: "The SQL Server license type of the EC2 instance.",
  identifier: "SqlServerLicenseUsage",
});

const LastUpdatedTime = Schema.String.annotate({
  description:
    "The timestamp when the EC2 instance's SQL Server high availability status was last updated.",
  identifier: "LastUpdatedTime",
});

export type AWSSqlHaStandbyDetectedInstanceProps =
  typeof AWSSqlHaStandbyDetectedInstancePropsSchema.Type;

export const AWSSqlHaStandbyDetectedInstanceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "sqlhastandbydetectedinstance",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["InstanceId"]],
    },
    primaryIdentifier: ["/properties/InstanceId"],
  });

export const AWSSqlHaStandbyDetectedInstancePropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSSqlHaStandbyDetectedInstanceResourceSchema,
  );

export type AWSSqlHaStandbyDetectedInstanceOutputs =
  typeof AWSSqlHaStandbyDetectedInstanceOutputsSchema.Type;

export const AWSSqlHaStandbyDetectedInstanceOutputsSchema = Schema.Struct({
  HaStatus: Schema.optionalKey(HaStatus),
  SqlServerLicenseUsage: Schema.optionalKey(SqlServerLicenseUsage),
  LastUpdatedTime: Schema.optionalKey(LastUpdatedTime),
  InstanceId: InstanceId,
});

export type AWSSqlHaStandbyDetectedInstanceRequest =
  typeof AWSSqlHaStandbyDetectedInstanceRequestSchema.Type;

export const AWSSqlHaStandbyDetectedInstanceRequestSchema =
  ResourceInputProperties;

/**
 * The AWSSqlHaStandbyDetectedInstanceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSqlHaStandbyDetectedInstanceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("sqlhastandbydetectedinstance"),
});

/**
 * The AWSSqlHaStandbyDetectedInstanceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSqlHaStandbyDetectedInstanceResource<
  Props = AWSSqlHaStandbyDetectedInstanceProps,
> extends ResourceDeclaration<
  typeof AWSSqlHaStandbyDetectedInstanceResourceTypeSchema.Type,
  Props
> {
  /**
   * The HaStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get HaStatus() {
    return this.readOutput(
      "HaStatus",
      Schema.requiredKey(
        AWSSqlHaStandbyDetectedInstanceOutputsSchema.fields.HaStatus,
      ),
    );
  }
  /**
   * The SqlServerLicenseUsage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SqlServerLicenseUsage() {
    return this.readOutput(
      "SqlServerLicenseUsage",
      Schema.requiredKey(
        AWSSqlHaStandbyDetectedInstanceOutputsSchema.fields
          .SqlServerLicenseUsage,
      ),
    );
  }
  /**
   * The LastUpdatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedTime() {
    return this.readOutput(
      "LastUpdatedTime",
      Schema.requiredKey(
        AWSSqlHaStandbyDetectedInstanceOutputsSchema.fields.LastUpdatedTime,
      ),
    );
  }
  /**
   * The InstanceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InstanceId() {
    return this.readOutput(
      "InstanceId",
      AWSSqlHaStandbyDetectedInstanceOutputsSchema.fields.InstanceId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSSqlHaStandbyDetectedInstanceOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSSqlHaStandbyDetectedInstanceOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSSqlHaStandbyDetectedInstanceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSqlHaStandbyDetectedInstanceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSSqlHaStandbyDetectedInstanceResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSqlHaStandbyDetectedInstanceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSqlHaStandbyDetectedInstanceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSqlHaStandbyDetectedInstanceResource(fields);
}

/**
 * The AWSSqlHaStandbyDetectedInstance function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSqlHaStandbyDetectedInstance = Effect.fn(
  "AWSSqlHaStandbyDetectedInstance",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSqlHaStandbyDetectedInstanceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSSqlHaStandbyDetectedInstancePropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSqlHaStandbyDetectedInstanceResourceTypeSchema,
    {
      propsSchema: AWSSqlHaStandbyDetectedInstancePropsSchema,
      requestSchema: AWSSqlHaStandbyDetectedInstanceRequestSchema,
      outputsSchema: AWSSqlHaStandbyDetectedInstanceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSqlHaStandbyDetectedInstanceResource =
    createAWSSqlHaStandbyDetectedInstanceDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
