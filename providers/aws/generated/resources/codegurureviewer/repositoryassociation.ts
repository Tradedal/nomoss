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
  new globalThis.RegExp("^\\S[\\w.-]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^\\S(.*\\S)?$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("arn:aws(-[\\w]+)*:.+:.+:[0-9]{12}:.+", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. The allowed characters across services are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length. The allowed characters across services are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "Name of the repository to be associated.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_1,
  ),
  Type: Schema.Literals([
    "CodeCommit",
    "Bitbucket",
    "GitHubEnterpriseServer",
    "S3Bucket",
  ]).annotate({ description: "The type of repository to be associated." }),
  Owner: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The owner of the repository. For a Bitbucket repository, this is the username for the account that owns the repository.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_2,
    ),
  ),
  BucketName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the S3 bucket associated with an associated S3 repository. It must start with `codeguru-reviewer-`.",
    }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(63),
      resourcePattern_2,
    ),
  ),
  ConnectionArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of an AWS CodeStar Connections connection.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_3),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "The tags associated with a repository association.",
      })
      .check(Schema.isMaxLength(50)),
  ),
});

export type AWSRepositoryAssociationProps =
  typeof AWSRepositoryAssociationPropsSchema.Type;

export const AWSRepositoryAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "codegurureviewer",
    resource: "repositoryassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Name"],
        ["Type"],
        ["Tags"],
        ["BucketName"],
        ["Owner"],
        ["ConnectionArn"],
      ],
    },
    primaryIdentifier: ["/properties/AssociationArn"],
  });

export const AWSRepositoryAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRepositoryAssociationResourceSchema,
);

export type AWSRepositoryAssociationOutputs =
  typeof AWSRepositoryAssociationOutputsSchema.Type;

export const AWSRepositoryAssociationOutputsSchema = Schema.Struct({
  AssociationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the repository association.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_3),
  ),
});

export type AWSRepositoryAssociationRequest =
  typeof AWSRepositoryAssociationRequestSchema.Type;

export const AWSRepositoryAssociationRequestSchema = ResourceInputProperties;

/**
 * The AWSRepositoryAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRepositoryAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("codegurureviewer"),
  resource: Schema.tag("repositoryassociation"),
});

/**
 * The AWSRepositoryAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRepositoryAssociationResource<
  Props = AWSRepositoryAssociationProps,
> extends ResourceDeclaration<
  typeof AWSRepositoryAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The AssociationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssociationArn() {
    return this.readOutput(
      "AssociationArn",
      Schema.requiredKey(
        AWSRepositoryAssociationOutputsSchema.fields.AssociationArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSRepositoryAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSRepositoryAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSRepositoryAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRepositoryAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRepositoryAssociationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRepositoryAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRepositoryAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRepositoryAssociationResource(fields);
}

/**
 * The AWSRepositoryAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRepositoryAssociation = Effect.fn("AWSRepositoryAssociation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSRepositoryAssociationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSRepositoryAssociationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSRepositoryAssociationResourceTypeSchema,
      {
        propsSchema: AWSRepositoryAssociationPropsSchema,
        requestSchema: AWSRepositoryAssociationRequestSchema,
        outputsSchema: AWSRepositoryAssociationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSRepositoryAssociationResource =
      createAWSRepositoryAssociationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
