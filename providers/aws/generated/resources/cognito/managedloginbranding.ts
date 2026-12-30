// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[\\w\\- ]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[4][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$",
    "u",
  ),
);

const CategoryType = Schema.Literals([
  "FAVICON_ICO",
  "FAVICON_SVG",
  "EMAIL_GRAPHIC",
  "SMS_GRAPHIC",
  "AUTH_APP_GRAPHIC",
  "PASSWORD_GRAPHIC",
  "PASSKEY_GRAPHIC",
  "PAGE_HEADER_LOGO",
  "PAGE_HEADER_BACKGROUND",
  "PAGE_FOOTER_LOGO",
  "PAGE_FOOTER_BACKGROUND",
  "PAGE_BACKGROUND",
  "FORM_BACKGROUND",
  "FORM_LOGO",
  "IDP_BUTTON_ICON",
]).annotate({ identifier: "CategoryType" });

const ColorModeType = Schema.Literals(["LIGHT", "DARK", "DYNAMIC"]).annotate({
  identifier: "ColorModeType",
});

const ExtensionType = Schema.Literals([
  "ICO",
  "JPEG",
  "PNG",
  "SVG",
  "WEBP",
]).annotate({ identifier: "ExtensionType" });

const BytesType = Schema.String.check(
  Schema.isMaxCodePoints(1000000).annotate({
    expected: "a string with at most 1000000 code points",
    identifier: "BytesType",
  }),
);

const ResourceIdType = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(40),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[\\w\\- ]+$",
    identifier: "ResourceIdType",
  }),
);

const AssetType = Schema.Struct({
  Category: CategoryType,
  ColorMode: ColorModeType,
  Extension: ExtensionType,
  Bytes: Schema.optionalKey(BytesType),
  ResourceId: Schema.optionalKey(ResourceIdType),
}).annotate({ identifier: "AssetType" });

const AssetList = Schema.Array(AssetType).annotate({ identifier: "AssetList" });

const ManagedLoginBrandingIdType = Schema.String.check(
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[4][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$",
    identifier: "ManagedLoginBrandingIdType",
  }),
);

export type AWSManagedLoginBrandingProps =
  typeof AWSManagedLoginBrandingPropsSchema.Type;

export const AWSManagedLoginBrandingResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cognito",
    resource: "managedloginbranding",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["UserPoolId"], ["ClientId"]],
    },
    primaryIdentifier: [
      "/properties/UserPoolId",
      "/properties/ManagedLoginBrandingId",
    ],
  });

export const AWSManagedLoginBrandingPropsSchema = annotateResourceSchema(
  Schema.Struct({
    UserPoolId: Schema.String,
    ClientId: Schema.optionalKey(Schema.String),
    UseCognitoProvidedValues: Schema.optionalKey(Schema.Boolean),
    Settings: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
    Assets: Schema.optionalKey(AssetList),
    ReturnMergedResources: Schema.optionalKey(Schema.Boolean),
  }),
  AWSManagedLoginBrandingResourceSchema,
);

export type AWSManagedLoginBrandingOutputs =
  typeof AWSManagedLoginBrandingOutputsSchema.Type;

export const AWSManagedLoginBrandingOutputsSchema = Schema.Struct({
  ManagedLoginBrandingId: Schema.optionalKey(ManagedLoginBrandingIdType),
  UserPoolId: Schema.String,
});

export type AWSManagedLoginBrandingRequest =
  typeof AWSManagedLoginBrandingRequestSchema.Type;

export const AWSManagedLoginBrandingRequestSchema = Schema.Struct({
  UserPoolId: Schema.String,
  ClientId: Schema.optionalKey(Schema.String),
  UseCognitoProvidedValues: Schema.optionalKey(Schema.Boolean),
  Settings: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  Assets: Schema.optionalKey(AssetList),
  ReturnMergedResources: Schema.optionalKey(Schema.Boolean),
});

/**
 * The AWSManagedLoginBrandingResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSManagedLoginBrandingResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cognito"),
  resource: Schema.tag("managedloginbranding"),
});

/**
 * The AWSManagedLoginBrandingResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSManagedLoginBrandingResource<
  Props = AWSManagedLoginBrandingProps,
> extends ResourceDeclaration<
  typeof AWSManagedLoginBrandingResourceTypeSchema.Type,
  Props
> {
  /**
   * The ManagedLoginBrandingId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ManagedLoginBrandingId() {
    return this.readOutput(
      "ManagedLoginBrandingId",
      Schema.requiredKey(
        AWSManagedLoginBrandingOutputsSchema.fields.ManagedLoginBrandingId,
      ),
    );
  }
  /**
   * The UserPoolId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UserPoolId() {
    return this.readOutput(
      "UserPoolId",
      AWSManagedLoginBrandingOutputsSchema.fields.UserPoolId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSManagedLoginBrandingOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSManagedLoginBrandingOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSManagedLoginBrandingDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSManagedLoginBrandingDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSManagedLoginBrandingResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSManagedLoginBrandingResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSManagedLoginBrandingResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSManagedLoginBrandingResource(fields);
}

/**
 * The AWSManagedLoginBranding function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSManagedLoginBranding = Effect.fn("AWSManagedLoginBranding")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSManagedLoginBrandingProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSManagedLoginBrandingPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSManagedLoginBrandingResourceTypeSchema,
      {
        propsSchema: AWSManagedLoginBrandingPropsSchema,
        requestSchema: AWSManagedLoginBrandingRequestSchema,
        outputsSchema: AWSManagedLoginBrandingOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSManagedLoginBrandingResource =
      createAWSManagedLoginBrandingDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
