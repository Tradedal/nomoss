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
  new globalThis.RegExp("^(s3|mediastore|lambda|mediapackagev2)$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(never|no-override|always|always-amz-auth)$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(sigv4)$", "u"),
);

const OriginAccessControlConfig = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description of the origin access control.",
    }),
  ),
  Name: Schema.String.annotate({
    description:
      "A name to identify the origin access control. You can specify up to 64 characters.",
  }),
  OriginAccessControlOriginType: Schema.String.annotate({
    description: "The type of origin that this origin access control is for.",
  }).check(resourcePattern_1),
  SigningBehavior: Schema.String.annotate({
    description:
      "Specifies which requests CloudFront signs (adds authentication information to). Specify ``always`` for the most common use case. For more information, see [origin access control advanced settings](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html#oac-advanced-settings) in the *Amazon CloudFront Developer Guide*.\n This field can have one of the following values:\n  +  ``always`` – CloudFront signs all origin requests, overwriting the ``Authorization`` header from the viewer request if one exists.\n  +  ``never`` – CloudFront doesn't sign any origin requests. This value turns off origin access control for all origins in all distributions that use this origin access control.\n  +  ``no-override`` – If the viewer request doesn't contain the ``Authorization`` header, then CloudFront signs the origin request. If the viewer request contains the ``Authorization`` header, then CloudFront doesn't sign the origin request and instead passes along the ``Authorization`` header from the viewer request. *WARNING: To pass along the Authorization header from the viewer request, you must add the Authorization header to a cache policy for all cache behaviors that use origins associated with this origin access control.*",
  }).check(resourcePattern_2),
  SigningProtocol: Schema.String.annotate({
    description:
      "The signing protocol of the origin access control, which determines how CloudFront signs (authenticates) requests. The only valid value is ``sigv4``.",
  }).check(resourcePattern_3),
}).annotate({
  description:
    "Creates a new origin access control in CloudFront. After you create an origin access control, you can add it to an origin in a CloudFront distribution so that CloudFront sends authenticated (signed) requests to the origin.\n This makes it possible to block public access to the origin, allowing viewers (users) to access the origin's content only through CloudFront.\n For more information about using a CloudFront origin access control, see [Restricting access to an origin](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-origin.html) in the *Amazon CloudFront Developer Guide*.",
  identifier: "OriginAccessControlConfig",
});

const ResourceInputProperties = Schema.Struct({
  OriginAccessControlConfig: OriginAccessControlConfig,
});

export type AWSOriginAccessControlProps =
  typeof AWSOriginAccessControlPropsSchema.Type;

export const AWSOriginAccessControlResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloudfront",
    resource: "originaccesscontrol",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSOriginAccessControlPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSOriginAccessControlResourceSchema,
);

export type AWSOriginAccessControlOutputs =
  typeof AWSOriginAccessControlOutputsSchema.Type;

export const AWSOriginAccessControlOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export type AWSOriginAccessControlRequest =
  typeof AWSOriginAccessControlRequestSchema.Type;

export const AWSOriginAccessControlRequestSchema = ResourceInputProperties;

/**
 * The AWSOriginAccessControlResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSOriginAccessControlResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudfront"),
  resource: Schema.tag("originaccesscontrol"),
});

/**
 * The AWSOriginAccessControlResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSOriginAccessControlResource<
  Props = AWSOriginAccessControlProps,
> extends ResourceDeclaration<
  typeof AWSOriginAccessControlResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSOriginAccessControlOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSOriginAccessControlOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSOriginAccessControlOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSOriginAccessControlDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSOriginAccessControlDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSOriginAccessControlResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSOriginAccessControlResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSOriginAccessControlResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSOriginAccessControlResource(fields);
}

/**
 * The AWSOriginAccessControl function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSOriginAccessControl = Effect.fn("AWSOriginAccessControl")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSOriginAccessControlProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSOriginAccessControlPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSOriginAccessControlResourceTypeSchema,
      {
        propsSchema: AWSOriginAccessControlPropsSchema,
        requestSchema: AWSOriginAccessControlRequestSchema,
        outputsSchema: AWSOriginAccessControlOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSOriginAccessControlResource =
      createAWSOriginAccessControlDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
