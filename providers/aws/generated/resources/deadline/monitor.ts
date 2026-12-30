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
  new globalThis.RegExp("^[a-z0-9-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*):iam::\\d{12}:role(\\/[!-.0-~]+)*\\/[\\w+=,.@-]+$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9-]{1,100}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^monitor-[0-9a-f]{32}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*):deadline:[a-z0-9-]+:[0-9]+:monitor\\/monitor-[0-9a-z]{32}$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  DisplayName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
  ),
  IdentityCenterInstanceArn: Schema.String.check(resourcePattern_1),
  IdentityCenterRegion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS region where IAM Identity Center is enabled. Required when Identity Center is in a different region than the monitor.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(25),
      resourcePattern_2,
    ),
  ),
  RoleArn: Schema.String.check(resourcePattern_3),
  Subdomain: Schema.String.check(resourcePattern_4),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSMonitorProps = typeof AWSMonitorPropsSchema.Type;

export const AWSMonitorResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "deadline",
  resource: "monitor",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["IdentityCenterInstanceArn"], ["IdentityCenterRegion"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSMonitorPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMonitorResourceSchema,
);

export type AWSMonitorOutputs = typeof AWSMonitorOutputsSchema.Type;

export const AWSMonitorOutputsSchema = Schema.Struct({
  IdentityCenterApplicationArn: Schema.optionalKey(Schema.String),
  MonitorId: Schema.optionalKey(Schema.String.check(resourcePattern_5)),
  Url: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String.check(resourcePattern_6)),
});

export type AWSMonitorRequest = typeof AWSMonitorRequestSchema.Type;

export const AWSMonitorRequestSchema = ResourceInputProperties;

/**
 * The AWSMonitorResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMonitorResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("deadline"),
  resource: Schema.tag("monitor"),
});

/**
 * The AWSMonitorResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMonitorResource<
  Props = AWSMonitorProps,
> extends ResourceDeclaration<typeof AWSMonitorResourceTypeSchema.Type, Props> {
  /**
   * The IdentityCenterApplicationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IdentityCenterApplicationArn() {
    return this.readOutput(
      "IdentityCenterApplicationArn",
      Schema.requiredKey(
        AWSMonitorOutputsSchema.fields.IdentityCenterApplicationArn,
      ),
    );
  }
  /**
   * The MonitorId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MonitorId() {
    return this.readOutput(
      "MonitorId",
      Schema.requiredKey(AWSMonitorOutputsSchema.fields.MonitorId),
    );
  }
  /**
   * The Url getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Url() {
    return this.readOutput(
      "Url",
      Schema.requiredKey(AWSMonitorOutputsSchema.fields.Url),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSMonitorOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMonitorOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSMonitorOutputsSchema.fields, name);
  }
}

/**
 * The createAWSMonitorDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMonitorDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMonitorResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMonitorResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMonitorResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMonitorResource(fields);
}

/**
 * The AWSMonitor function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMonitor = Effect.fn("AWSMonitor")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSMonitorProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSMonitorPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSMonitorResourceTypeSchema,
    {
      propsSchema: AWSMonitorPropsSchema,
      requestSchema: AWSMonitorRequestSchema,
      outputsSchema: AWSMonitorOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSMonitorResource = createAWSMonitorDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
