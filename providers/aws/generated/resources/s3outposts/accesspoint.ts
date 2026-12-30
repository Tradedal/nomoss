// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[^:]+:s3-outposts:[a-zA-Z0-9\\-]+:\\d{12}:outpost\\/[^:]+\\/bucket\\/[^:]+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9]([a-z0-9\\\\-]*[a-z0-9])?$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[^:]+:s3-outposts:[a-zA-Z0-9\\-]+:\\d{12}:outpost\\/[^:]+\\/accesspoint\\/[^:]+$",
    "u",
  ),
);

const VpcConfiguration = Schema.Struct({
  VpcId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Virtual Private Cloud (VPC) Id from which AccessPoint will allow requests.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
}).annotate({ identifier: "VpcConfiguration" });

export type AWSAccessPointProps = typeof AWSAccessPointPropsSchema.Type;

export const AWSAccessPointResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "s3outposts",
    resource: "accesspoint",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Bucket"], ["Name"], ["VpcConfiguration"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  },
);

export const AWSAccessPointPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Bucket: Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the bucket you want to associate this AccessPoint with.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
    Name: Schema.String.annotate({
      description: "A name for the AccessPoint.",
    }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(50),
      resourcePattern_2,
    ),
    VpcConfiguration: VpcConfiguration,
    Policy: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description:
          "The access point policy associated with this access point.",
      }),
    ),
  }),
  AWSAccessPointResourceSchema,
);

export type AWSAccessPointOutputs = typeof AWSAccessPointOutputsSchema.Type;

export const AWSAccessPointOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the specified AccessPoint.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
});

export type AWSAccessPointRequest = typeof AWSAccessPointRequestSchema.Type;

export const AWSAccessPointRequestSchema = Schema.Struct({
  Bucket: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the bucket you want to associate this AccessPoint with.",
  }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
  Name: Schema.String.annotate({
    description: "A name for the AccessPoint.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(50),
    resourcePattern_2,
  ),
  VpcConfiguration: VpcConfiguration,
  Policy: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description: "The access point policy associated with this access point.",
    }),
  ),
});

/**
 * The AWSAccessPointResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAccessPointResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("s3outposts"),
  resource: Schema.tag("accesspoint"),
});

/**
 * The AWSAccessPointResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAccessPointResource<
  Props = AWSAccessPointProps,
> extends ResourceDeclaration<
  typeof AWSAccessPointResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSAccessPointOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAccessPointOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAccessPointOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAccessPointDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAccessPointDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAccessPointResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAccessPointResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAccessPointResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAccessPointResource(fields);
}

/**
 * The AWSAccessPoint function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAccessPoint = Effect.fn("AWSAccessPoint")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAccessPointProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAccessPointPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAccessPointResourceTypeSchema,
    {
      propsSchema: AWSAccessPointPropsSchema,
      requestSchema: AWSAccessPointRequestSchema,
      outputsSchema: AWSAccessPointOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAccessPointResource = createAWSAccessPointDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
