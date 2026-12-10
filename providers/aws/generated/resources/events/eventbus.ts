// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

interface Tag {
  readonly Key: string;
  readonly Value: string;
}
const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });
type ResourceInputItems = globalThis.ReadonlyArray<Tag>;
const ResourceInputItems = Schema.Array(Tag).annotate({
  description: "Any tags assigned to the event bus.",
});
interface ResourceInputProperties {
  readonly Arn?: string;
}
const ResourceInputProperties = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
}).annotate({ description: "Dead Letter Queue for the event bus." });
interface ResourceInputProperties_1 {
  readonly IncludeDetail?: "FULL" | "NONE";
  readonly Level?: "INFO" | "ERROR" | "TRACE" | "OFF";
}
const ResourceInputProperties_1 = Schema.Struct({
  IncludeDetail: Schema.optionalKey(
    Schema.Literals(["FULL", "NONE"]).annotate({
      description:
        "Configures whether or not to include event detail, input transformer details, target properties, and target input in the applicable log messages.",
    }),
  ),
  Level: Schema.optionalKey(
    Schema.Literals(["INFO", "ERROR", "TRACE", "OFF"]).annotate({
      description:
        "Configures the log level of the EventBus and determines which log messages are sent to Ingestion Hub for delivery.",
    }),
  ),
}).annotate({
  description: "The logging configuration settings for vended logs.",
});
export interface AWSEventBusProps {
  readonly EventSourceName?: string;
  readonly Name: string;
  readonly Tags?: ResourceInputItems;
  readonly Description?: string;
  readonly KmsKeyIdentifier?: string;
  readonly Policy?:
    | {
        readonly [x: string]: ResourceInputJson;
      }
    | string;
  readonly DeadLetterConfig?: ResourceInputProperties;
  readonly LogConfig?: ResourceInputProperties_1;
}
export const AWSEventBusResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "events",
  resource: "eventbus",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Name"],
});
export const AWSEventBusPropsSchema = annotateResourceSchema(
  Schema.Struct({
    EventSourceName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "If you are creating a partner event bus, this specifies the partner event source that the new event bus will be matched with.",
      }),
    ),
    Name: Schema.String.annotate({ description: "The name of the event bus." }),
    Tags: Schema.optionalKey(ResourceInputItems),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the event bus.",
      }),
    ),
    KmsKeyIdentifier: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Kms Key Identifier used to encrypt events at rest in the event bus.",
      }),
    ),
    Policy: Schema.optionalKey(
      Schema.Union([
        Schema.Record(Schema.String, ResourceInputJsonSchema),
        Schema.String,
      ]).annotate({
        description:
          "A JSON string that describes the permission policy statement for the event bus.",
      }),
    ),
    DeadLetterConfig: Schema.optionalKey(ResourceInputProperties),
    LogConfig: Schema.optionalKey(ResourceInputProperties_1),
  }),
  AWSEventBusResourceSchema,
);
export interface AWSEventBusOutputs {
  readonly Arn?: string;
  readonly Name: string;
}
export const AWSEventBusOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) for the event bus.",
    }),
  ),
  Name: Schema.String.annotate({ description: "The name of the event bus." }),
});
export interface AWSEventBusRequest {
  readonly EventSourceName?: string;
  readonly Name: string;
  readonly Tags?: ResourceInputItems;
  readonly Description?: string;
  readonly KmsKeyIdentifier?: string;
  readonly Policy?:
    | {
        readonly [x: string]: Schema.Json;
      }
    | string;
  readonly DeadLetterConfig?: ResourceInputProperties;
  readonly LogConfig?: ResourceInputProperties_1;
}
export const AWSEventBusRequestSchema = Schema.Struct({
  EventSourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If you are creating a partner event bus, this specifies the partner event source that the new event bus will be matched with.",
    }),
  ),
  Name: Schema.String.annotate({ description: "The name of the event bus." }),
  Tags: Schema.optionalKey(ResourceInputItems),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the event bus.",
    }),
  ),
  KmsKeyIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Kms Key Identifier used to encrypt events at rest in the event bus.",
    }),
  ),
  Policy: Schema.optionalKey(
    Schema.Union([
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
      Schema.String,
    ]).annotate({
      description:
        "A JSON string that describes the permission policy statement for the event bus.",
    }),
  ),
  DeadLetterConfig: Schema.optionalKey(ResourceInputProperties),
  LogConfig: Schema.optionalKey(ResourceInputProperties_1),
});
/**
 * The AWSEventBusRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSEventBusRelationshipIssues = [];
export const AWSEventBusResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("events"),
  resource: Schema.Literal("eventbus"),
});
/**
 * The AWSEventBusResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSEventBusResource<
  Props = AWSEventBusProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "events";
  readonly resource: "eventbus";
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
        service: "events",
        resource: "eventbus",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Arn(): Required<AWSEventBusOutputs>["Arn"] {
    const value: Required<AWSEventBusOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSEventBusOutputsSchema.fields.Arn),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Name(): Required<AWSEventBusOutputs>["Name"] {
    const value: Required<AWSEventBusOutputs>["Name"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Name",
        AWSEventBusOutputsSchema.fields.Name,
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSEventBusOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSEventBusOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSEventBusDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEventBusResource<Props> {
  const resource: AWSEventBusResource<Props> = new AWSEventBusResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}
/**
 * The AWSEventBus resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSEventBus = Effect.fn("AWSEventBus")(function* (input: {
  logicalId: string;
  props: AWSEventBusProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSEventBusPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSEventBusResourceTypeSchema, {
    propsSchema: AWSEventBusPropsSchema,
    requestSchema: AWSEventBusRequestSchema,
    outputsSchema: AWSEventBusOutputsSchema,
    props,
  });
  const resource: AWSEventBusResource = createAWSEventBusDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
