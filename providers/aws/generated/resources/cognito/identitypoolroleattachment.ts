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

interface MappingRule {
  readonly Claim: string;
  readonly MatchType: string;
  readonly RoleARN: string;
  readonly Value: string;
}

const MappingRule = Schema.Struct({
  Claim: Schema.String,
  MatchType: Schema.String,
  RoleARN: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "MappingRule" });

interface RulesConfigurationType {
  readonly Rules: ReadonlyArray<MappingRule>;
}

const RulesConfigurationType = Schema.Struct({
  Rules: Schema.Array(MappingRule),
}).annotate({ identifier: "RulesConfigurationType" });

interface RoleMapping {
  readonly Type: string;
  readonly AmbiguousRoleResolution?: string;
  readonly RulesConfiguration?: RulesConfigurationType;
  readonly IdentityProvider?: string;
}

const RoleMapping = Schema.Struct({
  Type: Schema.String,
  AmbiguousRoleResolution: Schema.optionalKey(Schema.String),
  RulesConfiguration: Schema.optionalKey(RulesConfigurationType),
  IdentityProvider: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "RoleMapping" });

export interface AWSIdentityPoolRoleAttachmentProps {
  readonly IdentityPoolId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cognito";
        readonly resource: "identitypool";
      }>
    | string;
  readonly Roles?:
    | null
    | string
    | number
    | boolean
    | {
        readonly [x: string]: string;
      }
    | ReadonlyArray<Schema.Json>;
  readonly RoleMappings?:
    | null
    | string
    | number
    | boolean
    | {
        readonly [x: string]: RoleMapping;
      }
    | ReadonlyArray<Schema.Json>;
}

export const AWSIdentityPoolRoleAttachmentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cognito",
    resource: "identitypoolroleattachment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["IdentityPoolId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSIdentityPoolRoleAttachmentPropsSchema = annotateResourceSchema(
  Schema.Struct({
    IdentityPoolId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("cognito"),
            resource: Schema.Literal("identitypool"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Id"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
    Roles: Schema.optionalKey(
      Schema.Union([
        Schema.Null,
        Schema.String,
        Schema.Finite,
        Schema.Boolean,
        Schema.Record(
          Schema.String.check(
            Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
              expected: "a string matching the RegExp ^.+$",
            }),
          ),
          Schema.String,
        ),
        Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
      ]),
    ),
    RoleMappings: Schema.optionalKey(
      Schema.Union([
        Schema.Null,
        Schema.String,
        Schema.Finite,
        Schema.Boolean,
        Schema.Record(
          Schema.String.check(
            Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
              expected: "a string matching the RegExp ^.+$",
            }),
          ),
          RoleMapping,
        ),
        Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
      ]),
    ),
  }),
  AWSIdentityPoolRoleAttachmentResourceSchema,
);

export interface AWSIdentityPoolRoleAttachmentOutputs {
  readonly Id?: string;
}

export const AWSIdentityPoolRoleAttachmentOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export interface AWSIdentityPoolRoleAttachmentRequest {
  readonly IdentityPoolId: string;
  readonly Roles?:
    | null
    | string
    | number
    | boolean
    | {
        readonly [x: string]: string;
      }
    | ReadonlyArray<Schema.Json>;
  readonly RoleMappings?:
    | null
    | string
    | number
    | boolean
    | {
        readonly [x: string]: RoleMapping;
      }
    | ReadonlyArray<Schema.Json>;
}

export const AWSIdentityPoolRoleAttachmentRequestSchema = Schema.Struct({
  IdentityPoolId: Schema.String,
  Roles: Schema.optionalKey(
    Schema.Union([
      Schema.Null,
      Schema.String,
      Schema.Finite,
      Schema.Boolean,
      Schema.Record(
        Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
        Schema.String,
      ),
      Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
    ]),
  ),
  RoleMappings: Schema.optionalKey(
    Schema.Union([
      Schema.Null,
      Schema.String,
      Schema.Finite,
      Schema.Boolean,
      Schema.Record(
        Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
        RoleMapping,
      ),
      Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
    ]),
  ),
});

/**
 * The AWSIdentityPoolRoleAttachmentRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSIdentityPoolRoleAttachmentRelationshipIssues = [];

export const AWSIdentityPoolRoleAttachmentResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("cognito"),
  resource: Schema.Literal("identitypoolroleattachment"),
});

/**
 * The AWSIdentityPoolRoleAttachmentResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSIdentityPoolRoleAttachmentResource<
  Props = AWSIdentityPoolRoleAttachmentProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "cognito";
  readonly resource: "identitypoolroleattachment";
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
        resource: "identitypoolroleattachment",
      },
    });
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Id(): Required<AWSIdentityPoolRoleAttachmentOutputs>["Id"] {
    const value: Required<AWSIdentityPoolRoleAttachmentOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(
          AWSIdentityPoolRoleAttachmentOutputsSchema.fields.Id,
        ),
      );
    return value;
  }
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSIdentityPoolRoleAttachmentDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIdentityPoolRoleAttachmentResource<Props> {
  const resource: AWSIdentityPoolRoleAttachmentResource<Props> =
    new AWSIdentityPoolRoleAttachmentResource<Props>(key, props, binding);

  return resource;
}

/**
 * The AWSIdentityPoolRoleAttachment resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSIdentityPoolRoleAttachment = Effect.fn(
  "AWSIdentityPoolRoleAttachment",
)(function* (input: {
  logicalId: string;
  props: AWSIdentityPoolRoleAttachmentProps;
}) {
  const graph = yield* ResourceGraphBuilder;

  const key: ResourceKey = { logicalId: input.logicalId };

  const declaration = yield* graph.resource(key);

  const props = yield* Schema.decodeEffect(
    AWSIdentityPoolRoleAttachmentPropsSchema,
  )(input.props);

  yield* declaration.registerEntity(
    AWSIdentityPoolRoleAttachmentResourceTypeSchema,
    {
      propsSchema: AWSIdentityPoolRoleAttachmentPropsSchema,
      requestSchema: AWSIdentityPoolRoleAttachmentRequestSchema,
      outputsSchema: AWSIdentityPoolRoleAttachmentOutputsSchema,
      props,
    },
  );

  const resource: AWSIdentityPoolRoleAttachmentResource =
    createAWSIdentityPoolRoleAttachmentDeclaration(
      key,
      props,
      declaration.outputs,
    );

  return resource;
});
