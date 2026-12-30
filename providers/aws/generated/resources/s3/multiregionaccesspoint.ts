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
  new globalThis.RegExp("^[a-z0-9][a-z0-9//.//-]*[a-z0-9]$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$", "u"),
);

const PublicAccessBlockConfiguration = Schema.Struct({
  RestrictPublicBuckets: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether Amazon S3 should restrict public bucket policies for this bucket. Setting this element to TRUE restricts access to this bucket to only AWS services and authorized users within this account if the bucket has a public policy.\nEnabling this setting doesn't affect previously stored bucket policies, except that public and cross-account access within any public bucket policy, including non-public delegation to specific accounts, is blocked.",
    }),
  ),
  BlockPublicPolicy: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether Amazon S3 should block public bucket policies for buckets in this account. Setting this element to TRUE causes Amazon S3 to reject calls to PUT Bucket policy if the specified bucket policy allows public access. Enabling this setting doesn't affect existing bucket policies.",
    }),
  ),
  BlockPublicAcls: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether Amazon S3 should block public access control lists (ACLs) for buckets in this account. Setting this element to TRUE causes the following behavior:\n- PUT Bucket acl and PUT Object acl calls fail if the specified ACL is public.\n - PUT Object calls fail if the request includes a public ACL.\n. - PUT Bucket calls fail if the request includes a public ACL.\nEnabling this setting doesn't affect existing policies or ACLs.",
    }),
  ),
  IgnorePublicAcls: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether Amazon S3 should ignore public ACLs for buckets in this account. Setting this element to TRUE causes Amazon S3 to ignore all public ACLs on buckets in this account and any objects that they contain. Enabling this setting doesn't affect the persistence of any existing ACLs and doesn't prevent new public ACLs from being set.",
    }),
  ),
}).annotate({ identifier: "PublicAccessBlockConfiguration" });

const Region = Schema.Struct({
  Bucket: Schema.String.check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(63),
    resourcePattern_1,
  ),
  BucketAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(12),
      resourcePattern_2,
    ),
  ),
}).annotate({ identifier: "Region" });

const ResourceInputProperties = Schema.Struct({
  PublicAccessBlockConfiguration: Schema.optionalKey(
    PublicAccessBlockConfiguration,
  ),
  Regions: Schema.Array(Region)
    .annotate({
      description:
        "The list of buckets that you want to associate this Multi Region Access Point with.",
    })
    .check(Schema.isMinLength(1), Schema.isUnique()),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name you want to assign to this Multi Region Access Point.",
    }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(50),
      resourcePattern_3,
    ),
  ),
});

export type AWSMultiRegionAccessPointProps =
  typeof AWSMultiRegionAccessPointPropsSchema.Type;

export const AWSMultiRegionAccessPointResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "s3",
    resource: "multiregionaccesspoint",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["PublicAccessBlockConfiguration"], ["Regions"]],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSMultiRegionAccessPointPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMultiRegionAccessPointResourceSchema,
);

export type AWSMultiRegionAccessPointOutputs =
  typeof AWSMultiRegionAccessPointOutputsSchema.Type;

export const AWSMultiRegionAccessPointOutputsSchema = Schema.Struct({
  Alias: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The alias is a unique identifier to, and is part of the public DNS name for this Multi Region Access Point",
    }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The timestamp of the when the Multi Region Access Point is created",
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name you want to assign to this Multi Region Access Point.",
    }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(50),
      resourcePattern_3,
    ),
  ),
});

export type AWSMultiRegionAccessPointRequest =
  typeof AWSMultiRegionAccessPointRequestSchema.Type;

export const AWSMultiRegionAccessPointRequestSchema = ResourceInputProperties;

/**
 * The AWSMultiRegionAccessPointResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMultiRegionAccessPointResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("s3"),
  resource: Schema.tag("multiregionaccesspoint"),
});

/**
 * The AWSMultiRegionAccessPointResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMultiRegionAccessPointResource<
  Props = AWSMultiRegionAccessPointProps,
> extends ResourceDeclaration<
  typeof AWSMultiRegionAccessPointResourceTypeSchema.Type,
  Props
> {
  /**
   * The Alias getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Alias() {
    return this.readOutput(
      "Alias",
      Schema.requiredKey(AWSMultiRegionAccessPointOutputsSchema.fields.Alias),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(
        AWSMultiRegionAccessPointOutputsSchema.fields.CreatedAt,
      ),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSMultiRegionAccessPointOutputsSchema.fields.Name),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSMultiRegionAccessPointOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSMultiRegionAccessPointOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSMultiRegionAccessPointDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMultiRegionAccessPointDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMultiRegionAccessPointResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMultiRegionAccessPointResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMultiRegionAccessPointResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMultiRegionAccessPointResource(fields);
}

/**
 * The AWSMultiRegionAccessPoint function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMultiRegionAccessPoint = Effect.fn("AWSMultiRegionAccessPoint")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSMultiRegionAccessPointProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSMultiRegionAccessPointPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSMultiRegionAccessPointResourceTypeSchema,
      {
        propsSchema: AWSMultiRegionAccessPointPropsSchema,
        requestSchema: AWSMultiRegionAccessPointRequestSchema,
        outputsSchema: AWSMultiRegionAccessPointOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSMultiRegionAccessPointResource =
      createAWSMultiRegionAccessPointDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
