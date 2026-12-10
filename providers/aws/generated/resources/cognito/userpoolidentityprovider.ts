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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);
type ResourceInputItems = globalThis.ReadonlyArray<string>;
const ResourceInputItems = Schema.Array(Schema.String);
export interface AWSUserPoolIdentityProviderProps {
  readonly UserPoolId: string;
  readonly ProviderName: string;
  readonly ProviderType: string;
  readonly ProviderDetails: {
    readonly [x: string]: string | ResourceOutput<string>;
  };
  readonly IdpIdentifiers?: ResourceInputItems;
  readonly AttributeMapping?: {
    readonly [x: string]: string | ResourceOutput<string>;
  };
}
export const AWSUserPoolIdentityProviderResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cognito",
    resource: "userpoolidentityprovider",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["UserPoolId"], ["ProviderName"], ["ProviderType"]],
    },
    primaryIdentifier: ["/properties/UserPoolId", "/properties/ProviderName"],
  });
export const AWSUserPoolIdentityProviderPropsSchema = annotateResourceSchema(
  Schema.Struct({
    UserPoolId: Schema.String,
    ProviderName: Schema.String,
    ProviderType: Schema.String,
    ProviderDetails: Schema.Record(
      Schema.String.check(
        resourcePattern_1.annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
        }),
      ),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ),
    IdpIdentifiers: Schema.optionalKey(ResourceInputItems),
    AttributeMapping: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(
          resourcePattern_1.annotate({
            expected:
              "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
          }),
        ),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ),
    ),
  }),
  AWSUserPoolIdentityProviderResourceSchema,
);
export interface AWSUserPoolIdentityProviderOutputs {
  readonly UserPoolId: string;
  readonly ProviderName: string;
}
export const AWSUserPoolIdentityProviderOutputsSchema = Schema.Struct({
  UserPoolId: Schema.String,
  ProviderName: Schema.String,
});
export interface AWSUserPoolIdentityProviderRequest {
  readonly UserPoolId: string;
  readonly ProviderName: string;
  readonly ProviderType: string;
  readonly ProviderDetails: {
    readonly [x: string]: string;
  };
  readonly IdpIdentifiers?: ResourceInputItems;
  readonly AttributeMapping?: {
    readonly [x: string]: string;
  };
}
export const AWSUserPoolIdentityProviderRequestSchema = Schema.Struct({
  UserPoolId: Schema.String,
  ProviderName: Schema.String,
  ProviderType: Schema.String,
  ProviderDetails: Schema.Record(
    Schema.String.check(
      resourcePattern_1.annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      }),
    ),
    Schema.String,
  ),
  IdpIdentifiers: Schema.optionalKey(ResourceInputItems),
  AttributeMapping: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(
        resourcePattern_1.annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
        }),
      ),
      Schema.String,
    ),
  ),
});
/**
 * The AWSUserPoolIdentityProviderRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSUserPoolIdentityProviderRelationshipIssues = [];
export const AWSUserPoolIdentityProviderResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("cognito"),
  resource: Schema.Literal("userpoolidentityprovider"),
});
/**
 * The AWSUserPoolIdentityProviderResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSUserPoolIdentityProviderResource<
  Props = AWSUserPoolIdentityProviderProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "cognito";
  readonly resource: "userpoolidentityprovider";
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
        service: "cognito",
        resource: "userpoolidentityprovider",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get UserPoolId(): Required<AWSUserPoolIdentityProviderOutputs>["UserPoolId"] {
    const value: Required<AWSUserPoolIdentityProviderOutputs>["UserPoolId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "UserPoolId",
        AWSUserPoolIdentityProviderOutputsSchema.fields.UserPoolId,
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get ProviderName(): Required<AWSUserPoolIdentityProviderOutputs>["ProviderName"] {
    const value: Required<AWSUserPoolIdentityProviderOutputs>["ProviderName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ProviderName",
        AWSUserPoolIdentityProviderOutputsSchema.fields.ProviderName,
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<
    Name extends keyof typeof AWSUserPoolIdentityProviderOutputsSchema.fields,
  >(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSUserPoolIdentityProviderOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSUserPoolIdentityProviderDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserPoolIdentityProviderResource<Props> {
  const resource: AWSUserPoolIdentityProviderResource<Props> =
    new AWSUserPoolIdentityProviderResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSUserPoolIdentityProvider resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSUserPoolIdentityProvider = Effect.fn(
  "AWSUserPoolIdentityProvider",
)(function* (input: {
  logicalId: string;
  props: AWSUserPoolIdentityProviderProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(
    AWSUserPoolIdentityProviderPropsSchema,
  )(input.props);
  yield* declaration.registerEntity(
    AWSUserPoolIdentityProviderResourceTypeSchema,
    {
      propsSchema: AWSUserPoolIdentityProviderPropsSchema,
      requestSchema: AWSUserPoolIdentityProviderRequestSchema,
      outputsSchema: AWSUserPoolIdentityProviderOutputsSchema,
      props,
    },
  );
  const resource: AWSUserPoolIdentityProviderResource =
    createAWSUserPoolIdentityProviderDeclaration(
      key,
      props,
      declaration.outputs,
    );
  return resource;
});
