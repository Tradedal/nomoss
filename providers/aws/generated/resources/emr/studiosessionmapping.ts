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
  new globalThis.RegExp(
    "^arn:aws(-(cn|us-gov|iso-f|iso-e))?:iam::([0-9]{12})?:policy\\/[^.]+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^es-[0-9A-Z]+", "u"),
);

const ResourceInputAlternatives = Schema.Literals(["USER", "GROUP"]).annotate({
  description:
    "Specifies whether the identity to map to the Studio is a user or a group.",
});

const IamPolicyArn = Schema.String.check(
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^arn:aws(-(cn|us-gov|iso-f|iso-e))?:iam::([0-9]{12})?:policy\\/[^.]+$",
    identifier: "IamPolicyArn",
  }),
);

export type AWSStudioSessionMappingProps =
  typeof AWSStudioSessionMappingPropsSchema.Type;

export const AWSStudioSessionMappingResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "emr",
    resource: "studiosessionmapping",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["StudioId"], ["IdentityType"], ["IdentityName"]],
    },
    primaryIdentifier: [
      "/properties/StudioId",
      "/properties/IdentityType",
      "/properties/IdentityName",
    ],
  });

export const AWSStudioSessionMappingPropsSchema = annotateResourceSchema(
  Schema.Struct({
    IdentityName: Schema.String.annotate({
      description:
        "The name of the user or group. For more information, see UserName and DisplayName in the AWS SSO Identity Store API Reference. Either IdentityName or IdentityId must be specified.",
    }),
    IdentityType: ResourceInputAlternatives,
    SessionPolicyArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("managedpolicy"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["PolicyArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      IamPolicyArn,
    ]),
    StudioId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("emr"),
            resource: Schema.Literal("studio"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["StudioId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The ID of the Amazon EMR Studio to which the user or group will be mapped.",
      }).check(
        Schema.isMinCodePoints(4),
        Schema.isMaxCodePoints(256),
        resourcePattern_2,
      ),
    ]),
  }),
  AWSStudioSessionMappingResourceSchema,
);

export type AWSStudioSessionMappingOutputs =
  typeof AWSStudioSessionMappingOutputsSchema.Type;

export const AWSStudioSessionMappingOutputsSchema = Schema.Struct({
  StudioId: Schema.String.annotate({
    description:
      "The ID of the Amazon EMR Studio to which the user or group will be mapped.",
  }).check(
    Schema.isMinCodePoints(4),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
  IdentityType: Schema.Literals(["USER", "GROUP"]).annotate({
    description:
      "Specifies whether the identity to map to the Studio is a user or a group.",
  }),
  IdentityName: Schema.String.annotate({
    description:
      "The name of the user or group. For more information, see UserName and DisplayName in the AWS SSO Identity Store API Reference. Either IdentityName or IdentityId must be specified.",
  }),
});

export type AWSStudioSessionMappingRequest =
  typeof AWSStudioSessionMappingRequestSchema.Type;

export const AWSStudioSessionMappingRequestSchema = Schema.Struct({
  IdentityName: Schema.String.annotate({
    description:
      "The name of the user or group. For more information, see UserName and DisplayName in the AWS SSO Identity Store API Reference. Either IdentityName or IdentityId must be specified.",
  }),
  IdentityType: ResourceInputAlternatives,
  SessionPolicyArn: IamPolicyArn,
  StudioId: Schema.String.annotate({
    description:
      "The ID of the Amazon EMR Studio to which the user or group will be mapped.",
  }).check(
    Schema.isMinCodePoints(4),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
});

/**
 * The AWSStudioSessionMappingResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSStudioSessionMappingResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("emr"),
  resource: Schema.tag("studiosessionmapping"),
});

/**
 * The AWSStudioSessionMappingResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSStudioSessionMappingResource<
  Props = AWSStudioSessionMappingProps,
> extends ResourceDeclaration<
  typeof AWSStudioSessionMappingResourceTypeSchema.Type,
  Props
> {
  /**
   * The StudioId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StudioId() {
    return this.readOutput(
      "StudioId",
      AWSStudioSessionMappingOutputsSchema.fields.StudioId,
    );
  }
  /**
   * The IdentityType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IdentityType() {
    return this.readOutput(
      "IdentityType",
      AWSStudioSessionMappingOutputsSchema.fields.IdentityType,
    );
  }
  /**
   * The IdentityName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IdentityName() {
    return this.readOutput(
      "IdentityName",
      AWSStudioSessionMappingOutputsSchema.fields.IdentityName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSStudioSessionMappingOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSStudioSessionMappingOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSStudioSessionMappingDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSStudioSessionMappingDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSStudioSessionMappingResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStudioSessionMappingResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSStudioSessionMappingResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSStudioSessionMappingResource(fields);
}

/**
 * The AWSStudioSessionMapping function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSStudioSessionMapping = Effect.fn("AWSStudioSessionMapping")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSStudioSessionMappingProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSStudioSessionMappingPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSStudioSessionMappingResourceTypeSchema,
      {
        propsSchema: AWSStudioSessionMappingPropsSchema,
        requestSchema: AWSStudioSessionMappingRequestSchema,
        outputsSchema: AWSStudioSessionMappingOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSStudioSessionMappingResource =
      createAWSStudioSessionMappingDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
