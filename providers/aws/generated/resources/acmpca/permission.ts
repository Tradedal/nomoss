// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const ResourceInputItems = Schema.Array(Schema.String).annotate({
  description:
    "The actions that the specified AWS service principal can use. Actions IssueCertificate, GetCertificate and ListPermissions must be provided.",
});

export type AWSPermissionProps = typeof AWSPermissionPropsSchema.Type;

export const AWSPermissionResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "acmpca",
  resource: "permission",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["Actions"],
      ["CertificateAuthorityArn"],
      ["Principal"],
      ["SourceAccount"],
    ],
  },
  primaryIdentifier: [
    "/properties/CertificateAuthorityArn",
    "/properties/Principal",
  ],
});

export const AWSPermissionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Actions: ResourceInputItems,
    CertificateAuthorityArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("acmpca"),
            resource: Schema.Literal("certificateauthority"),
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
      Schema.String.annotate({
        description:
          "The Amazon Resource Name (ARN) of the Private Certificate Authority that grants the permission.",
      }),
    ]),
    Principal: Schema.String.annotate({
      description:
        "The AWS service or identity that receives the permission. At this time, the only valid principal is acm.amazonaws.com.",
    }),
    SourceAccount: Schema.optionalKey(
      Schema.String.annotate({ description: "The ID of the calling account." }),
    ),
  }),
  AWSPermissionResourceSchema,
);

export type AWSPermissionOutputs = typeof AWSPermissionOutputsSchema.Type;

export const AWSPermissionOutputsSchema = Schema.Struct({
  CertificateAuthorityArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the Private Certificate Authority that grants the permission.",
  }),
  Principal: Schema.String.annotate({
    description:
      "The AWS service or identity that receives the permission. At this time, the only valid principal is acm.amazonaws.com.",
  }),
});

export type AWSPermissionRequest = typeof AWSPermissionRequestSchema.Type;

export const AWSPermissionRequestSchema = Schema.Struct({
  Actions: ResourceInputItems,
  CertificateAuthorityArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the Private Certificate Authority that grants the permission.",
  }),
  Principal: Schema.String.annotate({
    description:
      "The AWS service or identity that receives the permission. At this time, the only valid principal is acm.amazonaws.com.",
  }),
  SourceAccount: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the calling account." }),
  ),
});

/**
 * The AWSPermissionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPermissionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("acmpca"),
  resource: Schema.tag("permission"),
});

/**
 * The AWSPermissionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPermissionResource<
  Props = AWSPermissionProps,
> extends ResourceDeclaration<
  typeof AWSPermissionResourceTypeSchema.Type,
  Props
> {
  /**
   * The CertificateAuthorityArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CertificateAuthorityArn() {
    return this.readOutput(
      "CertificateAuthorityArn",
      AWSPermissionOutputsSchema.fields.CertificateAuthorityArn,
    );
  }
  /**
   * The Principal getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Principal() {
    return this.readOutput(
      "Principal",
      AWSPermissionOutputsSchema.fields.Principal,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPermissionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPermissionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPermissionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPermissionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPermissionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPermissionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPermissionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPermissionResource(fields);
}

/**
 * The AWSPermission function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPermission = Effect.fn("AWSPermission")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPermissionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPermissionPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPermissionResourceTypeSchema,
    {
      propsSchema: AWSPermissionPropsSchema,
      requestSchema: AWSPermissionRequestSchema,
      outputsSchema: AWSPermissionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPermissionResource = createAWSPermissionDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
