// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^(s3|mediastore|lambda|mediapackagev2)$", "u"),
);
const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(never|no-override|always)$", "u"),
);
const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(sigv4)$", "u"),
);
interface OriginAccessControlConfig {
  readonly Description?: string;
  readonly Name: string;
  readonly OriginAccessControlOriginType: string;
  readonly SigningBehavior: string;
  readonly SigningProtocol: string;
}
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
  }).check(
    resourcePattern_1.annotate({
      expected:
        "a string matching the RegExp ^(s3|mediastore|lambda|mediapackagev2)$",
    }),
  ),
  SigningBehavior: Schema.String.annotate({
    description:
      "Specifies which requests CloudFront signs (adds authentication information to). Specify ``always`` for the most common use case. For more information, see [origin access control advanced settings](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html#oac-advanced-settings) in the *Amazon CloudFront Developer Guide*.\n This field can have one of the following values:\n  +  ``always`` – CloudFront signs all origin requests, overwriting the ``Authorization`` header from the viewer request if one exists.\n  +  ``never`` – CloudFront doesn't sign any origin requests. This value turns off origin access control for all origins in all distributions that use this origin access control.\n  +  ``no-override`` – If the viewer request doesn't contain the ``Authorization`` header, then CloudFront signs the origin request. If the viewer request contains the ``Authorization`` header, then CloudFront doesn't sign the origin request and instead passes along the ``Authorization`` header from the viewer request. *WARNING: To pass along the Authorization header from the viewer request, you must add the Authorization header to a cache policy for all cache behaviors that use origins associated with this origin access control.*",
  }).check(
    resourcePattern_2.annotate({
      expected: "a string matching the RegExp ^(never|no-override|always)$",
    }),
  ),
  SigningProtocol: Schema.String.annotate({
    description:
      "The signing protocol of the origin access control, which determines how CloudFront signs (authenticates) requests. The only valid value is ``sigv4``.",
  }).check(
    resourcePattern_3.annotate({
      expected: "a string matching the RegExp ^(sigv4)$",
    }),
  ),
}).annotate({
  description:
    "Creates a new origin access control in CloudFront. After you create an origin access control, you can add it to an origin in a CloudFront distribution so that CloudFront sends authenticated (signed) requests to the origin.\n This makes it possible to block public access to the origin, allowing viewers (users) to access the origin's content only through CloudFront.\n For more information about using a CloudFront origin access control, see [Restricting access to an origin](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-origin.html) in the *Amazon CloudFront Developer Guide*.",
  identifier: "OriginAccessControlConfig",
});
interface ResourceInputProperties {
  readonly OriginAccessControlConfig: OriginAccessControlConfig;
}
const ResourceInputProperties = Schema.Struct({
  OriginAccessControlConfig: OriginAccessControlConfig,
});
export type AWSOriginAccessControlProps = ResourceInputProperties;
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
export interface AWSOriginAccessControlOutputs {
  readonly Id?: string;
}
export const AWSOriginAccessControlOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});
export type AWSOriginAccessControlRequest = ResourceInputProperties;
export const AWSOriginAccessControlRequestSchema = ResourceInputProperties;
/**
 * The AWSOriginAccessControlRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSOriginAccessControlRelationshipIssues = [];
export const AWSOriginAccessControlResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("cloudfront"),
  resource: Schema.Literal("originaccesscontrol"),
});
/**
 * The AWSOriginAccessControlResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSOriginAccessControlResource<
  Props = AWSOriginAccessControlProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "cloudfront";
  readonly resource: "originaccesscontrol";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "cloudfront",
        resource: "originaccesscontrol",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Id(): Required<AWSOriginAccessControlOutputs>["Id"] {
    const value: Required<AWSOriginAccessControlOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSOriginAccessControlOutputsSchema.fields.Id),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSOriginAccessControlOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSOriginAccessControlOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSOriginAccessControlDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSOriginAccessControlResource<Props> {
  const resource: AWSOriginAccessControlResource<Props> =
    new AWSOriginAccessControlResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSOriginAccessControl resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSOriginAccessControl = Effect.fn("AWSOriginAccessControl")(
  function* (input: { logicalId: string; props: AWSOriginAccessControlProps }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSOriginAccessControlPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(
      AWSOriginAccessControlResourceTypeSchema,
      {
        propsSchema: AWSOriginAccessControlPropsSchema,
        requestSchema: AWSOriginAccessControlRequestSchema,
        outputsSchema: AWSOriginAccessControlOutputsSchema,
        props,
      },
    );
    const resource: AWSOriginAccessControlResource =
      createAWSOriginAccessControlDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
