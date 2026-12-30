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
  new globalThis.RegExp("^\\w+:\\/\\/.*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\/\\._\\-\\*]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\/\\._ \\-]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9/\\._\\-]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:app-integrations:[-a-z0-9]*:[0-9]{12}:application\\/[-a-zA-Z0-9]*",
    "u",
  ),
);

const ApprovedOrigins = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1000),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^\\w+:\\/\\/.*$",
    identifier: "ApprovedOrigins",
  }),
);

const ExternalUrlConfig = Schema.Struct({
  AccessUrl: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1000),
    resourcePattern_1,
  ),
  ApprovedOrigins: Schema.optionalKey(
    Schema.Array(ApprovedOrigins).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(50),
    ),
  ),
}).annotate({ identifier: "ExternalUrlConfig" });

const Permissions = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9\\/\\._\\-\\*]+$",
    identifier: "Permissions",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "A key to identify the tag.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_3,
  ),
  Value: Schema.String.annotate({
    description: "Corresponding tag value for the key.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A label for tagging Application resources",
  identifier: "Tag",
});

const ContactHandling = Schema.Struct({
  Scope: Schema.Literals(["CROSS_CONTACTS", "PER_CONTACT"]),
}).annotate({ identifier: "ContactHandling" });

const ApplicationConfig = Schema.Struct({
  ContactHandling: Schema.optionalKey(ContactHandling),
}).annotate({ identifier: "ApplicationConfig" });

const IframeConfig = Schema.Struct({
  Allow: Schema.optionalKey(Schema.Array(Schema.String)),
  Sandbox: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "IframeConfig" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the application.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_4,
  ),
  Namespace: Schema.String.annotate({
    description: "The namespace of the application.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_5,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The application description.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1000)),
  ),
  ApplicationSourceConfig: Schema.Struct({
    ExternalUrlConfig: ExternalUrlConfig,
  }).annotate({ description: "Application source config" }),
  Permissions: Schema.optionalKey(
    Schema.Array(Permissions)
      .annotate({
        description:
          "The configuration of events or requests that the application has access to.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(150)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "The tags (keys and values) associated with the application.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
  IsService: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Indicates if the application is a service",
    }),
  ),
  ApplicationType: Schema.optionalKey(
    Schema.Literals(["STANDARD", "SERVICE", "MCP_SERVER"]).annotate({
      description: "The type of application",
    }),
  ),
  InitializationTimeout: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The initialization timeout in milliseconds. Required when IsService is true.",
    }).check(Schema.isInt()),
  ),
  ApplicationConfig: Schema.optionalKey(ApplicationConfig),
  IframeConfig: Schema.optionalKey(IframeConfig),
});

export type AWSApplicationProps = typeof AWSApplicationPropsSchema.Type;

export const AWSApplicationResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "appintegrations",
    resource: "application",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/ApplicationArn"],
  },
);

export const AWSApplicationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSApplicationResourceSchema,
);

export type AWSApplicationOutputs = typeof AWSApplicationOutputsSchema.Type;

export const AWSApplicationOutputsSchema = Schema.Struct({
  ApplicationArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the application.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_6,
    ),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "The id of the application." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_5,
    ),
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
  service: Schema.tag("appintegrations"),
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
   * The ApplicationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationArn() {
    return this.readOutput(
      "ApplicationArn",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.ApplicationArn),
    );
  }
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
