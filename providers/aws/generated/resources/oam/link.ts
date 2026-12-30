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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:.*).{1,128}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:.*).{0,256}$", "u"),
);

const ResourceType = Schema.Literals([
  "AWS::CloudWatch::Metric",
  "AWS::Logs::LogGroup",
  "AWS::XRay::Trace",
  "AWS::ApplicationInsights::Application",
  "AWS::InternetMonitor::Monitor",
  "AWS::ApplicationSignals::Service",
  "AWS::ApplicationSignals::ServiceLevelObjective",
]).annotate({ identifier: "ResourceType" });

const ResourceInputItems = Schema.Array(ResourceType).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(50),
  Schema.isUnique(),
);

const LinkFilter = Schema.Struct({
  Filter: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2000),
  ),
}).annotate({ identifier: "LinkFilter" });

const LinkConfiguration = Schema.Struct({
  MetricConfiguration: Schema.optionalKey(LinkFilter),
  LogGroupConfiguration: Schema.optionalKey(LinkFilter),
}).annotate({ identifier: "LinkConfiguration" });

export type AWSLinkProps = typeof AWSLinkPropsSchema.Type;

export const AWSLinkResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "oam",
  resource: "link",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "destroyBeforeCreate",
    properties: [["SinkIdentifier"], ["LabelTemplate"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSLinkPropsSchema = annotateResourceSchema(
  Schema.Struct({
    LabelTemplate: Schema.optionalKey(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
    ),
    ResourceTypes: ResourceInputItems,
    SinkIdentifier: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
    ),
    LinkConfiguration: Schema.optionalKey(LinkConfiguration),
    Tags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String.annotate({
            description:
              "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:.",
          }).check(Schema.isMaxCodePoints(256), resourcePattern_2),
          ResourceOutputSchema(
            Schema.String.annotate({
              description:
                "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:.",
            }).check(Schema.isMaxCodePoints(256), resourcePattern_2),
          ).annotate({ expected: "ResourceOutput" }),
        ]),
      ).annotate({ description: "Tags to apply to the link" }),
    ),
  }),
  AWSLinkResourceSchema,
);

export type AWSLinkOutputs = typeof AWSLinkOutputsSchema.Type;

export const AWSLinkOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(2048))),
  Label: Schema.optionalKey(Schema.String),
});

export type AWSLinkRequest = typeof AWSLinkRequestSchema.Type;

export const AWSLinkRequestSchema = Schema.Struct({
  LabelTemplate: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
  ResourceTypes: ResourceInputItems,
  SinkIdentifier: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  LinkConfiguration: Schema.optionalKey(LinkConfiguration),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String.annotate({
        description:
          "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:.",
      }).check(Schema.isMaxCodePoints(256), resourcePattern_2),
    ).annotate({ description: "Tags to apply to the link" }),
  ),
});

/**
 * The AWSLinkResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLinkResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("oam"),
  resource: Schema.tag("link"),
});

/**
 * The AWSLinkResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLinkResource<Props = AWSLinkProps> extends ResourceDeclaration<
  typeof AWSLinkResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSLinkOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Label getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Label() {
    return this.readOutput(
      "Label",
      Schema.requiredKey(AWSLinkOutputsSchema.fields.Label),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLinkOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSLinkOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLinkDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLinkDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSLinkResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLinkResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLinkResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLinkResource(fields);
}

/**
 * The AWSLink function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLink = Effect.fn("AWSLink")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLinkProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSLinkPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSLinkResourceTypeSchema, {
    propsSchema: AWSLinkPropsSchema,
    requestSchema: AWSLinkRequestSchema,
    outputsSchema: AWSLinkOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSLinkResource = createAWSLinkDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
