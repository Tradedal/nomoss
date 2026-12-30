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
  new globalThis.RegExp(".*\\S.*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?!\\.$)(?!\\.\\.$)[\\p{L}\\p{Z}\\p{N}\\-_.:=@'|]+$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^$|^[\\p{L}\\p{Z}\\p{N}\\-_.:=@'|]{3,}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[\\P{C}\\r\\n\t]*$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[\\P{C}]*$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/workspace\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^.{0,256}$", "u"),
);

const Visibility = Schema.Literals(["ALL", "ASSIGNED", "NONE"]).annotate({
  description: "The visibility of the Connect workspace",
  identifier: "Visibility",
});

const ThemeString = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(127),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp .*\\S.*",
    identifier: "ThemeString",
  }),
);

const PaletteHeader = Schema.Struct({
  Background: Schema.optionalKey(ThemeString),
  Text: Schema.optionalKey(ThemeString),
  TextHover: Schema.optionalKey(ThemeString),
  InvertActionsColors: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "PaletteHeader" });

const PaletteNavigation = Schema.Struct({
  Background: Schema.optionalKey(ThemeString),
  TextBackgroundHover: Schema.optionalKey(ThemeString),
  TextBackgroundActive: Schema.optionalKey(ThemeString),
  Text: Schema.optionalKey(ThemeString),
  TextHover: Schema.optionalKey(ThemeString),
  TextActive: Schema.optionalKey(ThemeString),
  InvertActionsColors: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "PaletteNavigation" });

const PaletteCanvas = Schema.Struct({
  ContainerBackground: Schema.optionalKey(ThemeString),
  PageBackground: Schema.optionalKey(ThemeString),
  ActiveBackground: Schema.optionalKey(ThemeString),
}).annotate({ identifier: "PaletteCanvas" });

const PalettePrimary = Schema.Struct({
  Default: Schema.optionalKey(ThemeString),
  Active: Schema.optionalKey(ThemeString),
  ContrastText: Schema.optionalKey(ThemeString),
}).annotate({ identifier: "PalettePrimary" });

const WorkspaceThemePalette = Schema.Struct({
  Header: Schema.optionalKey(PaletteHeader),
  Navigation: Schema.optionalKey(PaletteNavigation),
  Canvas: Schema.optionalKey(PaletteCanvas),
  Primary: Schema.optionalKey(PalettePrimary),
}).annotate({ identifier: "WorkspaceThemePalette" });

const WorkspaceFontFamily = Schema.Literals([
  "ARIAL",
  "COURIER_NEW",
  "GEORGIA",
  "TIMES_NEW_ROMAN",
  "TREBUCHET",
  "VERDANA",
]).annotate({ identifier: "WorkspaceFontFamily" });

const FontFamily = Schema.Struct({
  Default: Schema.optionalKey(WorkspaceFontFamily),
}).annotate({ identifier: "FontFamily" });

const WorkspaceThemeTypography = Schema.Struct({
  FontFamily: Schema.optionalKey(FontFamily),
}).annotate({ identifier: "WorkspaceThemeTypography" });

const WorkspaceThemeConfig = Schema.Struct({
  Palette: Schema.optionalKey(WorkspaceThemePalette),
  Typography: Schema.optionalKey(WorkspaceThemeTypography),
}).annotate({ identifier: "WorkspaceThemeConfig" });

const WorkspaceTheme = Schema.Struct({
  Light: Schema.optionalKey(WorkspaceThemeConfig),
  Dark: Schema.optionalKey(WorkspaceThemeConfig),
}).annotate({
  description: "The theme configuration for the Connect workspace",
  identifier: "WorkspaceTheme",
});

const MediaType = Schema.Literals([
  "IMAGE_LOGO_LIGHT_FAVICON",
  "IMAGE_LOGO_DARK_FAVICON",
  "IMAGE_LOGO_LIGHT_HORIZONTAL",
  "IMAGE_LOGO_DARK_HORIZONTAL",
]).annotate({ description: "The type of media", identifier: "MediaType" });

const MediaItem = Schema.Struct({
  Type: MediaType,
  Source: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(533333),
      resourcePattern_1,
    ),
  ),
}).annotate({ identifier: "MediaItem" });

const WorkspacePage = Schema.Struct({
  ResourceArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the resource associated with the page.",
  }).check(Schema.isMaxCodePoints(2048)),
  Page: Schema.String.annotate({ description: "The page identifier." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(25),
    resourcePattern_2,
  ),
  Slug: Schema.optionalKey(
    Schema.String.annotate({ description: "The slug for the page." }).check(
      Schema.isMaxCodePoints(63),
      resourcePattern_3,
    ),
  ),
  InputData: Schema.optionalKey(
    Schema.String.annotate({
      description: "The input data for the page.",
    }).check(Schema.isMaxCodePoints(4096)),
  ),
}).annotate({ identifier: "WorkspacePage" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the workspace.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(127),
    resourcePattern_1,
  ),
  InstanceArn: Schema.String.annotate({
    description: "The identifier of the Amazon Connect instance.",
  }).check(resourcePattern_4),
  Visibility: Schema.optionalKey(Visibility),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the workspace",
    }).check(Schema.isMaxCodePoints(500), resourcePattern_5),
  ),
  Title: Schema.optionalKey(
    Schema.String.annotate({ description: "The title of the workspace" }).check(
      Schema.isMaxCodePoints(127),
      resourcePattern_6,
    ),
  ),
  Theme: Schema.optionalKey(WorkspaceTheme),
  Media: Schema.optionalKey(
    Schema.Array(MediaItem)
      .annotate({ description: "The media items for the workspace" })
      .check(Schema.isMaxLength(4), Schema.isUnique()),
  ),
  Pages: Schema.optionalKey(
    Schema.Array(WorkspacePage)
      .annotate({ description: "The pages associated with the workspace" })
      .check(Schema.isUnique()),
  ),
  Associations: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isMaxCodePoints(2048)))
      .annotate({
        description: "The resource ARNs associated with the workspace",
      })
      .check(Schema.isUnique()),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSWorkspaceProps = typeof AWSWorkspacePropsSchema.Type;

export const AWSWorkspaceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "connect",
  resource: "workspace",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["InstanceArn"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSWorkspacePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSWorkspaceResourceSchema,
);

export type AWSWorkspaceOutputs = typeof AWSWorkspaceOutputsSchema.Type;

export const AWSWorkspaceOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) for the workspace.",
    }).check(resourcePattern_7),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier of the workspace.",
    }).check(resourcePattern_8),
  ),
});

export type AWSWorkspaceRequest = typeof AWSWorkspaceRequestSchema.Type;

export const AWSWorkspaceRequestSchema = ResourceInputProperties;

/**
 * The AWSWorkspaceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWorkspaceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("workspace"),
});

/**
 * The AWSWorkspaceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWorkspaceResource<
  Props = AWSWorkspaceProps,
> extends ResourceDeclaration<
  typeof AWSWorkspaceResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSWorkspaceOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSWorkspaceOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWorkspaceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSWorkspaceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSWorkspaceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWorkspaceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWorkspaceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWorkspaceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWorkspaceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWorkspaceResource(fields);
}

/**
 * The AWSWorkspace function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWorkspace = Effect.fn("AWSWorkspace")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSWorkspaceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSWorkspacePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSWorkspaceResourceTypeSchema,
    {
      propsSchema: AWSWorkspacePropsSchema,
      requestSchema: AWSWorkspaceRequestSchema,
      outputsSchema: AWSWorkspaceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSWorkspaceResource = createAWSWorkspaceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
