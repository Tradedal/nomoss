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
  new globalThis.RegExp("[a-z][a-z0-9\\-]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[a-z]+)*:kms:[a-z0-9-]+:\\d{12}:key\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
    "u",
  ),
);

const Arn = Schema.String.annotate({
  description: "Amazon Resource Name (ARN) format.",
  identifier: "Arn",
});

const AppConfigType = Schema.Literals([
  "opensearchDashboards.dashboardAdmin.users",
  "opensearchDashboards.dashboardAdmin.groups",
]).annotate({
  description: "AppConfig type values.",
  identifier: "AppConfigType",
});

const AppConfig = Schema.Struct({
  Key: AppConfigType,
  Value: Schema.String.annotate({
    description: "The configuration value.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair of AppConfig",
  identifier: "AppConfig",
});

const DataSource = Schema.Struct({
  DataSourceArn: Arn,
  DataSourceDescription: Schema.optionalKey(
    Schema.String.annotate({ description: "Description of the data source." }),
  ),
}).annotate({
  description: "Datasource arn and description",
  identifier: "DataSource",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key in the key-value pair",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "The value in the key-value pair",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair metadata associated with resource",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  IamIdentityCenterOptions: Schema.optionalKey(
    Schema.Struct({
      Enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "Whether IAM Identity Center is enabled.",
        }),
      ),
      IamIdentityCenterInstanceArn: Schema.optionalKey(Arn),
      IamRoleForIdentityCenterApplicationArn: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The ARN of the IAM role for Identity Center application.",
        }),
      ),
    }).annotate({ description: "Options for configuring IAM Identity Center" }),
  ),
  Name: Schema.String.annotate({
    description: "The name of the application.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(40),
    resourcePattern_1,
  ),
  Endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description: "The endpoint for the application.",
    }),
  ),
  AppConfigs: Schema.optionalKey(
    Schema.Array(AppConfig).annotate({
      description: "List of application configurations.",
    }),
  ),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the KMS key used to encrypt the application.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
  DataSources: Schema.optionalKey(
    Schema.Array(DataSource).annotate({ description: "List of data sources." }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "An arbitrary set of tags (key-value pairs) for this application.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSApplicationProps = typeof AWSApplicationPropsSchema.Type;

export const AWSApplicationResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "opensearchservice",
    resource: "application",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["KmsKeyArn"]],
    },
    primaryIdentifier: ["/properties/Name"],
  },
);

export const AWSApplicationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSApplicationResourceSchema,
);

export type AWSApplicationOutputs = typeof AWSApplicationOutputsSchema.Type;

export const AWSApplicationOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier of the application.",
    }).check(Schema.isMinCodePoints(3), Schema.isMaxCodePoints(40)),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Amazon Resource Name (ARN) format.",
    }),
  ),
  Name: Schema.String.annotate({
    description: "The name of the application.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(40),
    resourcePattern_1,
  ),
});

export type AWSApplicationRequest = typeof AWSApplicationRequestSchema.Type;

export const AWSApplicationRequestSchema = ResourceInputProperties;

/**
 * The AWSApplicationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApplicationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("opensearchservice"),
  resource: Schema.tag("application"),
});

/**
 * The AWSApplicationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApplicationResource<
  Props = AWSApplicationProps,
> extends ResourceDeclaration<
  typeof AWSApplicationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSApplicationOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSApplicationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSApplicationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSApplicationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApplicationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSApplicationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApplicationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApplicationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApplicationResource(fields);
}

/**
 * The AWSApplication function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApplication = Effect.fn("AWSApplication")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSApplicationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSApplicationPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSApplicationResourceTypeSchema,
    {
      propsSchema: AWSApplicationPropsSchema,
      requestSchema: AWSApplicationRequestSchema,
      outputsSchema: AWSApplicationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSApplicationResource = createAWSApplicationDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
