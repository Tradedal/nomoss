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
    "^arn:aws[A-Za-z0-9-]{0,64}:acm:[A-Za-z0-9-]{1,64}:([0-9]{12})?:certificate\\/.+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[A-Za-z0-9-]{0,64}:iam:.*:([0-9]{12})?:role\\/.+$",
    "u",
  ),
);

const ResourceInputProperties = Schema.Struct({
  CertificateArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the ACM certificate with which to associate the IAM role.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1283),
    resourcePattern_1,
  ),
  RoleArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the IAM role to associate with the ACM certificate. You can associate up to 16 IAM roles with an ACM certificate.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1283),
    resourcePattern_2,
  ),
});

export type AWSEnclaveCertificateIamRoleAssociationProps =
  typeof AWSEnclaveCertificateIamRoleAssociationPropsSchema.Type;

export const AWSEnclaveCertificateIamRoleAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "enclavecertificateiamroleassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["CertificateArn"], ["RoleArn"]],
    },
    primaryIdentifier: ["/properties/CertificateArn", "/properties/RoleArn"],
  });

export const AWSEnclaveCertificateIamRoleAssociationPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSEnclaveCertificateIamRoleAssociationResourceSchema,
  );

export type AWSEnclaveCertificateIamRoleAssociationOutputs =
  typeof AWSEnclaveCertificateIamRoleAssociationOutputsSchema.Type;

export const AWSEnclaveCertificateIamRoleAssociationOutputsSchema =
  Schema.Struct({
    CertificateS3BucketName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the Amazon S3 bucket to which the certificate was uploaded.",
      }),
    ),
    CertificateS3ObjectKey: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The Amazon S3 object key where the certificate, certificate chain, and encrypted private key bundle are stored.",
      }),
    ),
    EncryptionKmsKeyId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of the AWS KMS CMK used to encrypt the private key of the certificate.",
      }),
    ),
    CertificateArn: Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the ACM certificate with which to associate the IAM role.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1283),
      resourcePattern_1,
    ),
    RoleArn: Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the IAM role to associate with the ACM certificate. You can associate up to 16 IAM roles with an ACM certificate.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1283),
      resourcePattern_2,
    ),
  });

export type AWSEnclaveCertificateIamRoleAssociationRequest =
  typeof AWSEnclaveCertificateIamRoleAssociationRequestSchema.Type;

export const AWSEnclaveCertificateIamRoleAssociationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSEnclaveCertificateIamRoleAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEnclaveCertificateIamRoleAssociationResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("ec2"),
    resource: Schema.tag("enclavecertificateiamroleassociation"),
  });

/**
 * The AWSEnclaveCertificateIamRoleAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEnclaveCertificateIamRoleAssociationResource<
  Props = AWSEnclaveCertificateIamRoleAssociationProps,
> extends ResourceDeclaration<
  typeof AWSEnclaveCertificateIamRoleAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The CertificateS3BucketName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CertificateS3BucketName() {
    return this.readOutput(
      "CertificateS3BucketName",
      Schema.requiredKey(
        AWSEnclaveCertificateIamRoleAssociationOutputsSchema.fields
          .CertificateS3BucketName,
      ),
    );
  }
  /**
   * The CertificateS3ObjectKey getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CertificateS3ObjectKey() {
    return this.readOutput(
      "CertificateS3ObjectKey",
      Schema.requiredKey(
        AWSEnclaveCertificateIamRoleAssociationOutputsSchema.fields
          .CertificateS3ObjectKey,
      ),
    );
  }
  /**
   * The EncryptionKmsKeyId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EncryptionKmsKeyId() {
    return this.readOutput(
      "EncryptionKmsKeyId",
      Schema.requiredKey(
        AWSEnclaveCertificateIamRoleAssociationOutputsSchema.fields
          .EncryptionKmsKeyId,
      ),
    );
  }
  /**
   * The CertificateArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CertificateArn() {
    return this.readOutput(
      "CertificateArn",
      AWSEnclaveCertificateIamRoleAssociationOutputsSchema.fields
        .CertificateArn,
    );
  }
  /**
   * The RoleArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RoleArn() {
    return this.readOutput(
      "RoleArn",
      AWSEnclaveCertificateIamRoleAssociationOutputsSchema.fields.RoleArn,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSEnclaveCertificateIamRoleAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSEnclaveCertificateIamRoleAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSEnclaveCertificateIamRoleAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEnclaveCertificateIamRoleAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSEnclaveCertificateIamRoleAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEnclaveCertificateIamRoleAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEnclaveCertificateIamRoleAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEnclaveCertificateIamRoleAssociationResource(fields);
}

/**
 * The AWSEnclaveCertificateIamRoleAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEnclaveCertificateIamRoleAssociation = Effect.fn(
  "AWSEnclaveCertificateIamRoleAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEnclaveCertificateIamRoleAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSEnclaveCertificateIamRoleAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEnclaveCertificateIamRoleAssociationResourceTypeSchema,
    {
      propsSchema: AWSEnclaveCertificateIamRoleAssociationPropsSchema,
      requestSchema: AWSEnclaveCertificateIamRoleAssociationRequestSchema,
      outputsSchema: AWSEnclaveCertificateIamRoleAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEnclaveCertificateIamRoleAssociationResource =
    createAWSEnclaveCertificateIamRoleAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
