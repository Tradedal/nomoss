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
  new globalThis.RegExp("^\\d{12}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^vpc-[A-Za-z0-9]{1,17}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(?=^[a-z][a-z0-9]*(-[a-z0-9]+)*$).{1,63}$", "u"),
);

const AwsAccount = Schema.String.check(
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^\\d{12}$",
    identifier: "AwsAccount",
  }),
);

const VpcId = Schema.String.check(
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^vpc-[A-Za-z0-9]{1,17}$",
    identifier: "VpcId",
  }),
);

export type AWSEndpointAuthorizationProps =
  typeof AWSEndpointAuthorizationPropsSchema.Type;

export const AWSEndpointAuthorizationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "redshift",
    resource: "endpointauthorization",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ClusterIdentifier"], ["Account"]],
    },
    primaryIdentifier: ["/properties/ClusterIdentifier", "/properties/Account"],
  });

export const AWSEndpointAuthorizationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Account: AwsAccount,
    Force: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          " Indicates whether to force the revoke action. If true, the Redshift-managed VPC endpoints associated with the endpoint authorization are also deleted.",
      }),
    ),
    VpcIds: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("ec2"),
                resource: Schema.Literal("vpc"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["VpcId"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          VpcId,
        ]),
      ).annotate({
        description:
          "The virtual private cloud (VPC) identifiers to grant or revoke access to.",
      }),
    ),
    ClusterIdentifier: Schema.String.annotate({
      description: "The cluster identifier.",
    }).check(resourcePattern_3),
  }),
  AWSEndpointAuthorizationResourceSchema,
);

export type AWSEndpointAuthorizationOutputs =
  typeof AWSEndpointAuthorizationOutputsSchema.Type;

export const AWSEndpointAuthorizationOutputsSchema = Schema.Struct({
  Grantor: Schema.optionalKey(AwsAccount),
  Grantee: Schema.optionalKey(AwsAccount),
  AuthorizeTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time (UTC) when the authorization was created.",
    }),
  ),
  ClusterStatus: Schema.optionalKey(
    Schema.String.annotate({ description: "The status of the cluster." }),
  ),
  Status: Schema.optionalKey(
    Schema.String.annotate({
      description: "The status of the authorization action.",
    }),
  ),
  AllowedAllVPCs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether all VPCs in the grantee account are allowed access to the cluster.",
    }),
  ),
  AllowedVPCs: Schema.optionalKey(
    Schema.Array(VpcId).annotate({
      description: "The VPCs allowed access to the cluster.",
    }),
  ),
  EndpointCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of Redshift-managed VPC endpoints created for the authorization.",
    }).check(Schema.isInt()),
  ),
  ClusterIdentifier: Schema.String.annotate({
    description: "The cluster identifier.",
  }).check(resourcePattern_3),
  Account: AwsAccount,
});

export type AWSEndpointAuthorizationRequest =
  typeof AWSEndpointAuthorizationRequestSchema.Type;

export const AWSEndpointAuthorizationRequestSchema = Schema.Struct({
  Account: AwsAccount,
  Force: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        " Indicates whether to force the revoke action. If true, the Redshift-managed VPC endpoints associated with the endpoint authorization are also deleted.",
    }),
  ),
  VpcIds: Schema.optionalKey(
    Schema.Array(VpcId).annotate({
      description:
        "The virtual private cloud (VPC) identifiers to grant or revoke access to.",
    }),
  ),
  ClusterIdentifier: Schema.String.annotate({
    description: "The cluster identifier.",
  }).check(resourcePattern_3),
});

/**
 * The AWSEndpointAuthorizationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEndpointAuthorizationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("redshift"),
  resource: Schema.tag("endpointauthorization"),
});

/**
 * The AWSEndpointAuthorizationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEndpointAuthorizationResource<
  Props = AWSEndpointAuthorizationProps,
> extends ResourceDeclaration<
  typeof AWSEndpointAuthorizationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Grantor getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Grantor() {
    return this.readOutput(
      "Grantor",
      Schema.requiredKey(AWSEndpointAuthorizationOutputsSchema.fields.Grantor),
    );
  }
  /**
   * The Grantee getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Grantee() {
    return this.readOutput(
      "Grantee",
      Schema.requiredKey(AWSEndpointAuthorizationOutputsSchema.fields.Grantee),
    );
  }
  /**
   * The AuthorizeTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AuthorizeTime() {
    return this.readOutput(
      "AuthorizeTime",
      Schema.requiredKey(
        AWSEndpointAuthorizationOutputsSchema.fields.AuthorizeTime,
      ),
    );
  }
  /**
   * The ClusterStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClusterStatus() {
    return this.readOutput(
      "ClusterStatus",
      Schema.requiredKey(
        AWSEndpointAuthorizationOutputsSchema.fields.ClusterStatus,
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
      Schema.requiredKey(AWSEndpointAuthorizationOutputsSchema.fields.Status),
    );
  }
  /**
   * The AllowedAllVPCs getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AllowedAllVPCs() {
    return this.readOutput(
      "AllowedAllVPCs",
      Schema.requiredKey(
        AWSEndpointAuthorizationOutputsSchema.fields.AllowedAllVPCs,
      ),
    );
  }
  /**
   * The AllowedVPCs getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AllowedVPCs() {
    return this.readOutput(
      "AllowedVPCs",
      Schema.requiredKey(
        AWSEndpointAuthorizationOutputsSchema.fields.AllowedVPCs,
      ),
    );
  }
  /**
   * The EndpointCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EndpointCount() {
    return this.readOutput(
      "EndpointCount",
      Schema.requiredKey(
        AWSEndpointAuthorizationOutputsSchema.fields.EndpointCount,
      ),
    );
  }
  /**
   * The ClusterIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClusterIdentifier() {
    return this.readOutput(
      "ClusterIdentifier",
      AWSEndpointAuthorizationOutputsSchema.fields.ClusterIdentifier,
    );
  }
  /**
   * The Account getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Account() {
    return this.readOutput(
      "Account",
      AWSEndpointAuthorizationOutputsSchema.fields.Account,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSEndpointAuthorizationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSEndpointAuthorizationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSEndpointAuthorizationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEndpointAuthorizationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEndpointAuthorizationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEndpointAuthorizationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEndpointAuthorizationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEndpointAuthorizationResource(fields);
}

/**
 * The AWSEndpointAuthorization function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEndpointAuthorization = Effect.fn("AWSEndpointAuthorization")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSEndpointAuthorizationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSEndpointAuthorizationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSEndpointAuthorizationResourceTypeSchema,
      {
        propsSchema: AWSEndpointAuthorizationPropsSchema,
        requestSchema: AWSEndpointAuthorizationRequestSchema,
        outputsSchema: AWSEndpointAuthorizationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSEndpointAuthorizationResource =
      createAWSEndpointAuthorizationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
