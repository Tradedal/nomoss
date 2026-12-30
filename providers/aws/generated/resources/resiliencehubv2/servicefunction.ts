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
    "^arn:(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:([a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-[0-9]):[0-9]{12}:[A-Za-z0-9/][A-Za-z0-9:_/+.-]{0,1023}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9_\\-]{1,59}$", "u"),
);

const ResourceInputProperties = Schema.Struct({
  ServiceArn: Schema.String.annotate({
    description: "The ARN of the parent service.",
  }).check(resourcePattern_1),
  Name: Schema.String.annotate({
    description: "The name of the service function.",
  }).check(resourcePattern_2),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the service function.",
    }).check(Schema.isMaxCodePoints(500)),
  ),
  Criticality: Schema.Literals(["PRIMARY", "SUPPLEMENTAL"]).annotate({
    description: "The criticality of the service function.",
  }),
});

export type AWSServiceFunctionProps = typeof AWSServiceFunctionPropsSchema.Type;

export const AWSServiceFunctionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "resiliencehubv2",
    resource: "servicefunction",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ServiceArn"]],
    },
    primaryIdentifier: [
      "/properties/ServiceArn",
      "/properties/ServiceFunctionId",
    ],
  });

export const AWSServiceFunctionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSServiceFunctionResourceSchema,
);

export type AWSServiceFunctionOutputs =
  typeof AWSServiceFunctionOutputsSchema.Type;

export const AWSServiceFunctionOutputsSchema = Schema.Struct({
  ServiceFunctionId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The server-generated service function ID.",
    }),
  ),
  ResourceCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The number of resources associated with this function.",
    }).check(Schema.isInt()),
  ),
  Source: Schema.optionalKey(
    Schema.Literals(["AI_GENERATED", "USER"]).annotate({
      description: "The source of the service function.",
    }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the service function was created.",
      format: "date-time",
    }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the service function was last updated.",
      format: "date-time",
    }),
  ),
  ServiceArn: Schema.String.annotate({
    description: "The ARN of the parent service.",
  }).check(resourcePattern_1),
});

export type AWSServiceFunctionRequest =
  typeof AWSServiceFunctionRequestSchema.Type;

export const AWSServiceFunctionRequestSchema = ResourceInputProperties;

/**
 * The AWSServiceFunctionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSServiceFunctionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("resiliencehubv2"),
  resource: Schema.tag("servicefunction"),
});

/**
 * The AWSServiceFunctionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSServiceFunctionResource<
  Props = AWSServiceFunctionProps,
> extends ResourceDeclaration<
  typeof AWSServiceFunctionResourceTypeSchema.Type,
  Props
> {
  /**
   * The ServiceFunctionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServiceFunctionId() {
    return this.readOutput(
      "ServiceFunctionId",
      Schema.requiredKey(
        AWSServiceFunctionOutputsSchema.fields.ServiceFunctionId,
      ),
    );
  }
  /**
   * The ResourceCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceCount() {
    return this.readOutput(
      "ResourceCount",
      Schema.requiredKey(AWSServiceFunctionOutputsSchema.fields.ResourceCount),
    );
  }
  /**
   * The Source getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Source() {
    return this.readOutput(
      "Source",
      Schema.requiredKey(AWSServiceFunctionOutputsSchema.fields.Source),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSServiceFunctionOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSServiceFunctionOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The ServiceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServiceArn() {
    return this.readOutput(
      "ServiceArn",
      AWSServiceFunctionOutputsSchema.fields.ServiceArn,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSServiceFunctionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSServiceFunctionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSServiceFunctionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSServiceFunctionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSServiceFunctionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSServiceFunctionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSServiceFunctionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSServiceFunctionResource(fields);
}

/**
 * The AWSServiceFunction function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSServiceFunction = Effect.fn("AWSServiceFunction")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSServiceFunctionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSServiceFunctionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSServiceFunctionResourceTypeSchema,
      {
        propsSchema: AWSServiceFunctionPropsSchema,
        requestSchema: AWSServiceFunctionRequestSchema,
        outputsSchema: AWSServiceFunctionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSServiceFunctionResource =
      createAWSServiceFunctionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
