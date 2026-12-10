// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

interface TagsEntry {
  readonly Value: string;
  readonly Key: string;
}
const TagsEntry = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "TagsEntry" });
type ResourceInputItems = globalThis.ReadonlyArray<TagsEntry>;
const ResourceInputItems = Schema.Array(TagsEntry).annotate({
  description: "Tags associated with the resource.",
});
export interface AWSDiscovererProps {
  readonly Description?: string;
  readonly SourceArn:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "events";
        readonly resource: "eventbus";
      }>
    | string;
  readonly CrossAccount?: boolean;
  readonly Tags?: ResourceInputItems;
}
export const AWSDiscovererResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "eventschemas",
  resource: "discoverer",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["SourceArn"]],
  },
  primaryIdentifier: ["/properties/DiscovererArn"],
});
export const AWSDiscovererPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "A description for the discoverer.",
      }),
    ),
    SourceArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("events"),
            resource: Schema.Literal("eventbus"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "The ARN of the event bus." }),
    ]),
    CrossAccount: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Defines whether event schemas from other accounts are discovered. Default is True.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSDiscovererResourceSchema,
);
export interface AWSDiscovererOutputs {
  readonly DiscovererArn?: string;
  readonly DiscovererId?: string;
  readonly State?: string;
}
export const AWSDiscovererOutputsSchema = Schema.Struct({
  DiscovererArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the discoverer." }),
  ),
  DiscovererId: Schema.optionalKey(
    Schema.String.annotate({ description: "The Id of the discoverer." }),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({
      description: "Defines the current state of the discoverer.",
    }),
  ),
});
export interface AWSDiscovererRequest {
  readonly Description?: string;
  readonly SourceArn: string;
  readonly CrossAccount?: boolean;
  readonly Tags?: ResourceInputItems;
}
export const AWSDiscovererRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description for the discoverer.",
    }),
  ),
  SourceArn: Schema.String.annotate({
    description: "The ARN of the event bus.",
  }),
  CrossAccount: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Defines whether event schemas from other accounts are discovered. Default is True.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});
/**
 * The AWSDiscovererRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSDiscovererRelationshipIssues = [];
export const AWSDiscovererResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("eventschemas"),
  resource: Schema.Literal("discoverer"),
});
/**
 * The AWSDiscovererResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSDiscovererResource<
  Props = AWSDiscovererProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "eventschemas";
  readonly resource: "discoverer";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "eventschemas",
        resource: "discoverer",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get DiscovererArn(): Required<AWSDiscovererOutputs>["DiscovererArn"] {
    const value: Required<AWSDiscovererOutputs>["DiscovererArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "DiscovererArn",
        Schema.requiredKey(AWSDiscovererOutputsSchema.fields.DiscovererArn),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get DiscovererId(): Required<AWSDiscovererOutputs>["DiscovererId"] {
    const value: Required<AWSDiscovererOutputs>["DiscovererId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "DiscovererId",
        Schema.requiredKey(AWSDiscovererOutputsSchema.fields.DiscovererId),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get State(): Required<AWSDiscovererOutputs>["State"] {
    const value: Required<AWSDiscovererOutputs>["State"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "State",
        Schema.requiredKey(AWSDiscovererOutputsSchema.fields.State),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSDiscovererOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSDiscovererOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSDiscovererDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDiscovererResource<Props> {
  const resource: AWSDiscovererResource<Props> =
    new AWSDiscovererResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSDiscoverer resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSDiscoverer = Effect.fn("AWSDiscoverer")(function* (input: {
  logicalId: string;
  props: AWSDiscovererProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSDiscovererPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSDiscovererResourceTypeSchema, {
    propsSchema: AWSDiscovererPropsSchema,
    requestSchema: AWSDiscovererRequestSchema,
    outputsSchema: AWSDiscovererOutputsSchema,
    props,
  });
  const resource: AWSDiscovererResource = createAWSDiscovererDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
