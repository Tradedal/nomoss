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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[\\.\\-_A-Za-z0-9]+", "u"),
);
const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/.+$",
    "u",
  ),
);
export interface AWSArchiveProps {
  readonly ArchiveName?: string;
  readonly SourceArn:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "events";
        readonly resource: "eventbus";
      }>
    | string;
  readonly Description?: string;
  readonly EventPattern?: {
    readonly [x: string]: ResourceInputJson;
  };
  readonly RetentionDays?: number;
  readonly KmsKeyIdentifier?: string;
}
export const AWSArchiveResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "events",
  resource: "archive",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ArchiveName"], ["SourceArn"]],
  },
  primaryIdentifier: ["/properties/ArchiveName"],
});
export const AWSArchivePropsSchema = annotateResourceSchema(
  Schema.Struct({
    ArchiveName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(48).annotate({
            expected: "a string with at most 48 code points",
          }),
        )
        .check(
          resourcePattern_1.annotate({
            expected: "a string matching the RegExp [\\.\\-_A-Za-z0-9]+",
          }),
        ),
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
      Schema.String,
    ]),
    Description: Schema.optionalKey(Schema.String),
    EventPattern: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
    RetentionDays: Schema.optionalKey(Schema.Int),
    KmsKeyIdentifier: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  }),
  AWSArchiveResourceSchema,
);
export interface AWSArchiveOutputs {
  readonly Arn?: string;
  readonly ArchiveName?: string;
}
export const AWSArchiveOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      resourcePattern_2.annotate({
        expected:
          "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/.+$",
      }),
    ),
  ),
  ArchiveName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(48).annotate({
          expected: "a string with at most 48 code points",
        }),
      )
      .check(
        resourcePattern_1.annotate({
          expected: "a string matching the RegExp [\\.\\-_A-Za-z0-9]+",
        }),
      ),
  ),
});
export interface AWSArchiveRequest {
  readonly ArchiveName?: string;
  readonly SourceArn: string;
  readonly Description?: string;
  readonly EventPattern?: {
    readonly [x: string]: Schema.Json;
  };
  readonly RetentionDays?: number;
  readonly KmsKeyIdentifier?: string;
}
export const AWSArchiveRequestSchema = Schema.Struct({
  ArchiveName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(48).annotate({
          expected: "a string with at most 48 code points",
        }),
      )
      .check(
        resourcePattern_1.annotate({
          expected: "a string matching the RegExp [\\.\\-_A-Za-z0-9]+",
        }),
      ),
  ),
  SourceArn: Schema.String,
  Description: Schema.optionalKey(Schema.String),
  EventPattern: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  RetentionDays: Schema.optionalKey(Schema.Int),
  KmsKeyIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
});
/**
 * The AWSArchiveRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSArchiveRelationshipIssues = [];
export const AWSArchiveResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("events"),
  resource: Schema.Literal("archive"),
});
/**
 * The AWSArchiveResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSArchiveResource<
  Props = AWSArchiveProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "events";
  readonly resource: "archive";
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
        resource: "archive",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Arn(): Required<AWSArchiveOutputs>["Arn"] {
    const value: Required<AWSArchiveOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSArchiveOutputsSchema.fields.Arn),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get ArchiveName(): Required<AWSArchiveOutputs>["ArchiveName"] {
    const value: Required<AWSArchiveOutputs>["ArchiveName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ArchiveName",
        Schema.requiredKey(AWSArchiveOutputsSchema.fields.ArchiveName),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSArchiveOutputsSchema.fields>(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSArchiveOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSArchiveDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSArchiveResource<Props> {
  const resource: AWSArchiveResource<Props> = new AWSArchiveResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}
/**
 * The AWSArchive resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSArchive = Effect.fn("AWSArchive")(function* (input: {
  logicalId: string;
  props: AWSArchiveProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSArchivePropsSchema)(input.props);
  yield* declaration.registerEntity(AWSArchiveResourceTypeSchema, {
    propsSchema: AWSArchivePropsSchema,
    requestSchema: AWSArchiveRequestSchema,
    outputsSchema: AWSArchiveOutputsSchema,
    props,
  });
  const resource: AWSArchiveResource = createAWSArchiveDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
