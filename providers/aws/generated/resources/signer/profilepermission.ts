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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-zA-Z_]{2,64}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-zA-Z]{10}$", "u"),
);

export type AWSProfilePermissionProps =
  typeof AWSProfilePermissionPropsSchema.Type;

export const AWSProfilePermissionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "signer",
    resource: "profilepermission",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ProfileName"],
        ["Action"],
        ["Principal"],
        ["StatementId"],
        ["ProfileVersion"],
      ],
    },
    primaryIdentifier: ["/properties/StatementId", "/properties/ProfileName"],
  });

export const AWSProfilePermissionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ProfileName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("signer"),
            resource: Schema.Literal("signingprofile"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["ProfileName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.check(resourcePattern_1),
    ]),
    ProfileVersion: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
    Action: Schema.String,
    Principal: Schema.String,
    StatementId: Schema.String,
  }),
  AWSProfilePermissionResourceSchema,
);

export type AWSProfilePermissionOutputs =
  typeof AWSProfilePermissionOutputsSchema.Type;

export const AWSProfilePermissionOutputsSchema = Schema.Struct({
  StatementId: Schema.String,
  ProfileName: Schema.String.check(resourcePattern_1),
});

export type AWSProfilePermissionRequest =
  typeof AWSProfilePermissionRequestSchema.Type;

export const AWSProfilePermissionRequestSchema = Schema.Struct({
  ProfileName: Schema.String.check(resourcePattern_1),
  ProfileVersion: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
  Action: Schema.String,
  Principal: Schema.String,
  StatementId: Schema.String,
});

/**
 * The AWSProfilePermissionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSProfilePermissionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("signer"),
  resource: Schema.tag("profilepermission"),
});

/**
 * The AWSProfilePermissionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSProfilePermissionResource<
  Props = AWSProfilePermissionProps,
> extends ResourceDeclaration<
  typeof AWSProfilePermissionResourceTypeSchema.Type,
  Props
> {
  /**
   * The StatementId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatementId() {
    return this.readOutput(
      "StatementId",
      AWSProfilePermissionOutputsSchema.fields.StatementId,
    );
  }
  /**
   * The ProfileName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProfileName() {
    return this.readOutput(
      "ProfileName",
      AWSProfilePermissionOutputsSchema.fields.ProfileName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSProfilePermissionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSProfilePermissionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSProfilePermissionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSProfilePermissionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSProfilePermissionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSProfilePermissionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSProfilePermissionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSProfilePermissionResource(fields);
}

/**
 * The AWSProfilePermission function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSProfilePermission = Effect.fn("AWSProfilePermission")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSProfilePermissionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSProfilePermissionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSProfilePermissionResourceTypeSchema,
      {
        propsSchema: AWSProfilePermissionPropsSchema,
        requestSchema: AWSProfilePermissionRequestSchema,
        outputsSchema: AWSProfilePermissionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSProfilePermissionResource =
      createAWSProfilePermissionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
