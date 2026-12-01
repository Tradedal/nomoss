// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "../../../../../src/core/resource/resourceOutputBinding.js";

export interface AWSBasePathMappingProps {
  readonly BasePath?: string;
  readonly DomainName:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigateway";
        readonly resource: "domainname";
      }>
    | string;
  readonly RestApiId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigateway";
        readonly resource: "restapi";
      }>
    | string;
  readonly Stage?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigateway";
        readonly resource: "stage";
      }>
    | string;
}

export const AWSBasePathMappingResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "apigateway",
    resource: "basepathmapping",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DomainName"], ["BasePath"]],
    },
    primaryIdentifier: ["/properties/DomainName", "/properties/BasePath"],
  });

export const AWSBasePathMappingPropsSchema = annotateResourceSchema(
  Schema.Struct({
    BasePath: Schema.optionalKey(Schema.String.annotate({ description: "" })),
    DomainName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apigateway"),
            resource: Schema.Literal("domainname"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["DomainName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "" }),
    ]),
    RestApiId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("apigateway"),
              resource: Schema.Literal("restapi"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["RestApiId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({ description: "" }),
      ]),
    ),
    Stage: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("apigateway"),
              resource: Schema.Literal("stage"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["StageName"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({ description: "" }),
      ]),
    ),
  }),
  AWSBasePathMappingResourceSchema,
);

export interface AWSBasePathMappingOutputs {
  readonly DomainName: string;
  readonly BasePath?: string;
}

export const AWSBasePathMappingOutputsSchema = Schema.Struct({
  DomainName: Schema.String.annotate({ description: "" }),
  BasePath: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export interface AWSBasePathMappingRequest {
  readonly BasePath?: string;
  readonly DomainName: string;
  readonly RestApiId?: string;
  readonly Stage?: string;
}

export const AWSBasePathMappingRequestSchema = Schema.Struct({
  BasePath: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  DomainName: Schema.String.annotate({ description: "" }),
  RestApiId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Stage: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

/**
 * The AWSBasePathMappingRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSBasePathMappingRelationshipIssues = [];

export const AWSBasePathMappingResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigateway"),
  resource: Schema.Literal("basepathmapping"),
});

/**
 * The AWSBasePathMappingResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSBasePathMappingResource<
  Props = AWSBasePathMappingProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigateway";
  readonly resource: "basepathmapping";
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
        service: "apigateway",
        resource: "basepathmapping",
      },
    });
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get DomainName(): Required<AWSBasePathMappingOutputs>["DomainName"] {
    const value: Required<AWSBasePathMappingOutputs>["DomainName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "DomainName",
        AWSBasePathMappingOutputsSchema.fields.DomainName,
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get BasePath(): Required<AWSBasePathMappingOutputs>["BasePath"] {
    const value: Required<AWSBasePathMappingOutputs>["BasePath"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "BasePath",
        Schema.requiredKey(AWSBasePathMappingOutputsSchema.fields.BasePath),
      );
    return value;
  }
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSBasePathMappingDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBasePathMappingResource<Props> {
  const resource: AWSBasePathMappingResource<Props> =
    new AWSBasePathMappingResource<Props>(key, props, binding);

  return resource;
}

/**
 * The AWSBasePathMapping resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSBasePathMapping = Effect.fn("AWSBasePathMapping")(
  function* (input: { logicalId: string; props: AWSBasePathMappingProps }) {
    const graph = yield* ResourceGraphBuilder;

    const key: ResourceKey = { logicalId: input.logicalId };

    const declaration = yield* graph.resource(key);

    const props = yield* Schema.decodeEffect(AWSBasePathMappingPropsSchema)(
      input.props,
    );

    yield* declaration.registerEntity(AWSBasePathMappingResourceTypeSchema, {
      propsSchema: AWSBasePathMappingPropsSchema,
      requestSchema: AWSBasePathMappingRequestSchema,
      outputsSchema: AWSBasePathMappingOutputsSchema,
      props,
    });

    const resource: AWSBasePathMappingResource =
      createAWSBasePathMappingDeclaration(key, props, declaration.outputs);

    return resource;
  },
);
