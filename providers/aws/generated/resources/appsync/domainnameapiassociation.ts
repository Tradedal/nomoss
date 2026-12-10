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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^(\\*[a-z\\d-]*\\.)?([a-z\\d-]+\\.)+[a-z\\d-]+$", "u"),
);
export interface AWSDomainNameApiAssociationProps {
  readonly DomainName:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "appsync";
        readonly resource: "domainname";
      }>
    | string;
  readonly ApiId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "appsync";
        readonly resource: "graphqlapi";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "appsync";
        readonly resource: "api";
      }>
    | string;
}
export const AWSDomainNameApiAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "appsync",
    resource: "domainnameapiassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DomainName"]],
    },
    primaryIdentifier: ["/properties/ApiAssociationIdentifier"],
  });
export const AWSDomainNameApiAssociationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    DomainName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("appsync"),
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
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(253).annotate({
            expected: "a string with at most 253 code points",
          }),
        )
        .check(
          resourcePattern_1.annotate({
            expected:
              "a string matching the RegExp ^(\\*[a-z\\d-]*\\.)?([a-z\\d-]+\\.)+[a-z\\d-]+$",
          }),
        ),
    ]),
    ApiId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("appsync"),
            resource: Schema.Literal("graphqlapi"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["ApiId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("appsync"),
            resource: Schema.Literal("api"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["ApiId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  }),
  AWSDomainNameApiAssociationResourceSchema,
);
export interface AWSDomainNameApiAssociationOutputs {
  readonly ApiAssociationIdentifier?: string;
}
export const AWSDomainNameApiAssociationOutputsSchema = Schema.Struct({
  ApiAssociationIdentifier: Schema.optionalKey(Schema.String),
});
export interface AWSDomainNameApiAssociationRequest {
  readonly DomainName: string;
  readonly ApiId: string;
}
export const AWSDomainNameApiAssociationRequestSchema = Schema.Struct({
  DomainName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(253).annotate({
        expected: "a string with at most 253 code points",
      }),
    )
    .check(
      resourcePattern_1.annotate({
        expected:
          "a string matching the RegExp ^(\\*[a-z\\d-]*\\.)?([a-z\\d-]+\\.)+[a-z\\d-]+$",
      }),
    ),
  ApiId: Schema.String,
});
/**
 * The AWSDomainNameApiAssociationRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSDomainNameApiAssociationRelationshipIssues = [];
export const AWSDomainNameApiAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("appsync"),
  resource: Schema.Literal("domainnameapiassociation"),
});
/**
 * The AWSDomainNameApiAssociationResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSDomainNameApiAssociationResource<
  Props = AWSDomainNameApiAssociationProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "appsync";
  readonly resource: "domainnameapiassociation";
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
        service: "appsync",
        resource: "domainnameapiassociation",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get ApiAssociationIdentifier(): Required<AWSDomainNameApiAssociationOutputs>["ApiAssociationIdentifier"] {
    const value: Required<AWSDomainNameApiAssociationOutputs>["ApiAssociationIdentifier"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ApiAssociationIdentifier",
        Schema.requiredKey(
          AWSDomainNameApiAssociationOutputsSchema.fields
            .ApiAssociationIdentifier,
        ),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<
    Name extends keyof typeof AWSDomainNameApiAssociationOutputsSchema.fields,
  >(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSDomainNameApiAssociationOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSDomainNameApiAssociationDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDomainNameApiAssociationResource<Props> {
  const resource: AWSDomainNameApiAssociationResource<Props> =
    new AWSDomainNameApiAssociationResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSDomainNameApiAssociation resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSDomainNameApiAssociation = Effect.fn(
  "AWSDomainNameApiAssociation",
)(function* (input: {
  logicalId: string;
  props: AWSDomainNameApiAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(
    AWSDomainNameApiAssociationPropsSchema,
  )(input.props);
  yield* declaration.registerEntity(
    AWSDomainNameApiAssociationResourceTypeSchema,
    {
      propsSchema: AWSDomainNameApiAssociationPropsSchema,
      requestSchema: AWSDomainNameApiAssociationRequestSchema,
      outputsSchema: AWSDomainNameApiAssociationOutputsSchema,
      props,
    },
  );
  const resource: AWSDomainNameApiAssociationResource =
    createAWSDomainNameApiAssociationDeclaration(
      key,
      props,
      declaration.outputs,
    );
  return resource;
});
