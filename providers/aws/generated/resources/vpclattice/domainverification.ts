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
    "^((dv-[0-9a-z]{17})|(arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:domainverification\\/dv-[0-9a-z]{17}))$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:domainverification\\/dv-[0-9a-z]{17}$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  DomainName: Schema.String.check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(255),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(50),
      Schema.isUnique(),
    ),
  ),
});

export type AWSDomainVerificationProps =
  typeof AWSDomainVerificationPropsSchema.Type;

export const AWSDomainVerificationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "vpclattice",
    resource: "domainverification",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DomainName"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSDomainVerificationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDomainVerificationResourceSchema,
);

export type AWSDomainVerificationOutputs =
  typeof AWSDomainVerificationOutputsSchema.Type;

export const AWSDomainVerificationOutputsSchema = Schema.Struct({
  TxtMethodConfig: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      value: Schema.optionalKey(Schema.String),
    }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(["VERIFIED", "PENDING", "VERIFICATION_TIMED_OUT"]),
  ),
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
});

export type AWSDomainVerificationRequest =
  typeof AWSDomainVerificationRequestSchema.Type;

export const AWSDomainVerificationRequestSchema = ResourceInputProperties;

/**
 * The AWSDomainVerificationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDomainVerificationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("vpclattice"),
  resource: Schema.tag("domainverification"),
});

/**
 * The AWSDomainVerificationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDomainVerificationResource<
  Props = AWSDomainVerificationProps,
> extends ResourceDeclaration<
  typeof AWSDomainVerificationResourceTypeSchema.Type,
  Props
> {
  /**
   * The TxtMethodConfig getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TxtMethodConfig() {
    return this.readOutput(
      "TxtMethodConfig",
      Schema.requiredKey(
        AWSDomainVerificationOutputsSchema.fields.TxtMethodConfig,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSDomainVerificationOutputsSchema.fields.Status),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSDomainVerificationOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDomainVerificationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDomainVerificationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSDomainVerificationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSDomainVerificationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDomainVerificationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDomainVerificationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDomainVerificationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDomainVerificationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDomainVerificationResource(fields);
}

/**
 * The AWSDomainVerification function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDomainVerification = Effect.fn("AWSDomainVerification")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDomainVerificationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDomainVerificationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDomainVerificationResourceTypeSchema,
      {
        propsSchema: AWSDomainVerificationPropsSchema,
        requestSchema: AWSDomainVerificationRequestSchema,
        outputsSchema: AWSDomainVerificationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDomainVerificationResource =
      createAWSDomainVerificationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
