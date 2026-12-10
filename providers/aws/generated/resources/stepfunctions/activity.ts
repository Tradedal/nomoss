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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

interface TagsEntry {
  readonly Key: string;
  readonly Value: string;
}
const TagsEntry = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  Value: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
}).annotate({ identifier: "TagsEntry" });
interface EncryptionConfiguration {
  readonly KmsKeyId?: string;
  readonly KmsDataKeyReusePeriodSeconds?: number;
  readonly Type: "CUSTOMER_MANAGED_KMS_KEY" | "AWS_OWNED_KEY";
}
const EncryptionConfiguration = Schema.Struct({
  KmsKeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  KmsDataKeyReusePeriodSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(60).annotate({
        expected: "a value greater than or equal to 60",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(900).annotate({
        expected: "a value less than or equal to 900",
      }),
    ),
  ),
  Type: Schema.Literals(["CUSTOMER_MANAGED_KMS_KEY", "AWS_OWNED_KEY"]),
}).annotate({ identifier: "EncryptionConfiguration" });
interface ResourceInputProperties {
  readonly Name: string;
  readonly Tags?: globalThis.ReadonlyArray<TagsEntry>;
  readonly EncryptionConfiguration?: EncryptionConfiguration;
}
const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(80).annotate({
      expected: "a string with at most 80 code points",
    }),
  ),
  Tags: Schema.optionalKey(Schema.Array(TagsEntry)),
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
});
export type AWSActivityProps = ResourceInputProperties;
export const AWSActivityResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "stepfunctions",
  resource: "activity",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["EncryptionConfiguration"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});
export const AWSActivityPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSActivityResourceSchema,
);
export interface AWSActivityOutputs {
  readonly Arn?: string;
}
export const AWSActivityOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
});
export type AWSActivityRequest = ResourceInputProperties;
export const AWSActivityRequestSchema = ResourceInputProperties;
/**
 * The AWSActivityRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSActivityRelationshipIssues = [];
export const AWSActivityResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("stepfunctions"),
  resource: Schema.Literal("activity"),
});
/**
 * The AWSActivityResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSActivityResource<
  Props = AWSActivityProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "stepfunctions";
  readonly resource: "activity";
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
        service: "stepfunctions",
        resource: "activity",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Arn(): Required<AWSActivityOutputs>["Arn"] {
    const value: Required<AWSActivityOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSActivityOutputsSchema.fields.Arn),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSActivityOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSActivityOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSActivityDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSActivityResource<Props> {
  const resource: AWSActivityResource<Props> = new AWSActivityResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}
/**
 * The AWSActivity resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSActivity = Effect.fn("AWSActivity")(function* (input: {
  logicalId: string;
  props: AWSActivityProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSActivityPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSActivityResourceTypeSchema, {
    propsSchema: AWSActivityPropsSchema,
    requestSchema: AWSActivityRequestSchema,
    outputsSchema: AWSActivityOutputsSchema,
    props,
  });
  const resource: AWSActivityResource = createAWSActivityDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
