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
  new globalThis.RegExp("^#[A-F0-9]{6}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[\\w\\-]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(new globalThis.RegExp("\\S", "u"));

const DataColorPalette = Schema.Struct({
  Colors: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_1))
      .annotate({ description: "<p>The hexadecimal codes for the colors.</p>" })
      .check(Schema.isMinLength(0), Schema.isMaxLength(100)),
  ),
  MinMaxGradient: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_1))
      .annotate({
        description:
          "<p>The minimum and maximum hexadecimal codes that describe a color gradient. </p>",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(100)),
  ),
  EmptyFillColor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The hexadecimal code of a color that applies to charts where a lack of data is\n            highlighted.</p>",
    }).check(resourcePattern_1),
  ),
}).annotate({
  description:
    "<p>The theme colors that are used for data colors in charts. The colors description is a\n            hexadecimal color code that consists of six alphanumerical characters, prefixed with\n                <code>#</code>, for example #37BFF5. </p>",
  identifier: "DataColorPalette",
});

const UIColorPalette = Schema.Struct({
  PrimaryForeground: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The color of text and other foreground elements that appear over the primary\n            background regions, such as grid lines, borders, table banding, icons, and so on.</p>",
    }).check(resourcePattern_1),
  ),
  PrimaryBackground: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The background color that applies to visuals and other high emphasis UI.</p>",
    }).check(resourcePattern_1),
  ),
  SecondaryForeground: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The foreground color that applies to any sheet title, sheet control text, or UI that\n            appears over the secondary background.</p>",
    }).check(resourcePattern_1),
  ),
  SecondaryBackground: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The background color that applies to the sheet background and sheet controls.</p>",
    }).check(resourcePattern_1),
  ),
  Accent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>This color is that applies to selected states and buttons.</p>",
    }).check(resourcePattern_1),
  ),
  AccentForeground: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The foreground color that applies to any text or other elements that appear over the\n            accent color.</p>",
    }).check(resourcePattern_1),
  ),
  Danger: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The color that applies to error messages.</p>",
    }).check(resourcePattern_1),
  ),
  DangerForeground: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The foreground color that applies to any text or other elements that appear over the\n            error color.</p>",
    }).check(resourcePattern_1),
  ),
  Warning: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>This color that applies to warning and informational messages.</p>",
    }).check(resourcePattern_1),
  ),
  WarningForeground: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The foreground color that applies to any text or other elements that appear over the\n            warning color.</p>",
    }).check(resourcePattern_1),
  ),
  Success: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The color that applies to success messages, for example the check mark for a\n            successful download.</p>",
    }).check(resourcePattern_1),
  ),
  SuccessForeground: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The foreground color that applies to any text or other elements that appear over the\n            success color.</p>",
    }).check(resourcePattern_1),
  ),
  Dimension: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The color that applies to the names of fields that are identified as\n            dimensions.</p>",
    }).check(resourcePattern_1),
  ),
  DimensionForeground: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The foreground color that applies to any text or other elements that appear over the\n            dimension color.</p>",
    }).check(resourcePattern_1),
  ),
  Measure: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The color that applies to the names of fields that are identified as measures.</p>",
    }).check(resourcePattern_1),
  ),
  MeasureForeground: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The foreground color that applies to any text or other elements that appear over the\n            measure color.</p>",
    }).check(resourcePattern_1),
  ),
}).annotate({
  description:
    '<p>The theme colors that apply to UI and to charts, excluding data colors. The colors\n            description is a hexadecimal color code that consists of six alphanumerical characters,\n            prefixed with <code>#</code>, for example #37BFF5. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/themes-in-quicksight.html">Using Themes in Amazon QuickSight</a> in the <i>Amazon QuickSight User\n                Guide.</i>\n         </p>',
  identifier: "UIColorPalette",
});

const BorderStyle = Schema.Struct({
  Show: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "<p>The option to enable display of borders for visuals.</p>",
    }),
  ),
}).annotate({
  description: "<p>The display options for tile borders for visuals.</p>",
  identifier: "BorderStyle",
});

const TileStyle = Schema.Struct({
  Border: Schema.optionalKey(BorderStyle),
}).annotate({
  description: "<p>Display options related to tiles on a sheet.</p>",
  identifier: "TileStyle",
});

const GutterStyle = Schema.Struct({
  Show: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "<p>This Boolean value controls whether to display a gutter space between sheet tiles.\n        </p>",
    }),
  ),
}).annotate({
  description:
    "<p>The display options for gutter spacing between tiles on a sheet.</p>",
  identifier: "GutterStyle",
});

const MarginStyle = Schema.Struct({
  Show: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "<p>This Boolean value controls whether to display sheet margins.</p>",
    }),
  ),
}).annotate({
  description:
    "<p>The display options for margins around the outside edge of sheets.</p>",
  identifier: "MarginStyle",
});

const TileLayoutStyle = Schema.Struct({
  Gutter: Schema.optionalKey(GutterStyle),
  Margin: Schema.optionalKey(MarginStyle),
}).annotate({
  description: "<p>The display options for the layout of tiles on a sheet.</p>",
  identifier: "TileLayoutStyle",
});

const SheetStyle = Schema.Struct({
  Tile: Schema.optionalKey(TileStyle),
  TileLayout: Schema.optionalKey(TileLayoutStyle),
}).annotate({
  description: "<p>The theme display options for sheets. </p>",
  identifier: "SheetStyle",
});

const Font = Schema.Struct({
  FontFamily: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Font" });

const Typography = Schema.Struct({
  FontFamilies: Schema.optionalKey(
    Schema.Array(Font).check(Schema.isMinLength(0), Schema.isMaxLength(5)),
  ),
}).annotate({ identifier: "Typography" });

const ThemeConfiguration = Schema.Struct({
  DataColorPalette: Schema.optionalKey(DataColorPalette),
  UIColorPalette: Schema.optionalKey(UIColorPalette),
  Sheet: Schema.optionalKey(SheetStyle),
  Typography: Schema.optionalKey(Typography),
}).annotate({
  description:
    "<p>The theme configuration. This configuration contains all of the display properties for\n            a theme.</p>",
  identifier: "ThemeConfiguration",
});

const ResourcePermission = Schema.Struct({
  Principal: Schema.String.annotate({
    description:
      "<p>The Amazon Resource Name (ARN) of the principal. This can be one of the\n            following:</p>\n         <ul>\n            <li>\n               <p>The ARN of an Amazon QuickSight user or group associated with a data source or dataset. (This is common.)</p>\n            </li>\n            <li>\n               <p>The ARN of an Amazon QuickSight user, group, or namespace associated with an analysis, dashboard, template, or theme. (This is common.)</p>\n            </li>\n            <li>\n               <p>The ARN of an Amazon Web Services account root: This is an IAM ARN rather than a QuickSight\n                    ARN. Use this option only to share resources (templates) across Amazon Web Services accounts.\n                    (This is less common.) </p>\n            </li>\n         </ul>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  Actions: Schema.Array(Schema.String)
    .annotate({
      description: "<p>The IAM action to grant or revoke permissions on.</p>",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(20)),
}).annotate({
  description: "<p>Permission for the resource.</p>",
  identifier: "ResourcePermission",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "<p>Tag key.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Value: Schema.String.annotate({ description: "<p>Tag value.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description:
    "<p>The key or keys of the key-value pairs for the resource tag or tags assigned to the\n            resource.</p>",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  AwsAccountId: Schema.String.check(
    Schema.isMinCodePoints(12),
    Schema.isMaxCodePoints(12),
    resourcePattern_2,
  ),
  BaseThemeId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_3,
  ),
  Configuration: ThemeConfiguration,
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  Permissions: Schema.optionalKey(
    Schema.Array(ResourcePermission).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(64),
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(Schema.isMinLength(1), Schema.isMaxLength(200)),
  ),
  ThemeId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_3,
  ),
  VersionDescription: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
  ),
});

const ThemeErrorType = Schema.Literal("INTERNAL_FAILURE").annotate({
  identifier: "ThemeErrorType",
});

const ThemeError = Schema.Struct({
  Type: Schema.optionalKey(ThemeErrorType),
  Message: Schema.optionalKey(
    Schema.String.annotate({ description: "<p>The error message.</p>" }).check(
      resourcePattern_4,
    ),
  ),
}).annotate({ description: "<p>Theme error.</p>", identifier: "ThemeError" });

const ResourceStatus = Schema.Literals([
  "CREATION_IN_PROGRESS",
  "CREATION_SUCCESSFUL",
  "CREATION_FAILED",
  "UPDATE_IN_PROGRESS",
  "UPDATE_SUCCESSFUL",
  "UPDATE_FAILED",
  "PENDING_UPDATE",
  "DELETED",
]).annotate({ identifier: "ResourceStatus" });

const ThemeVersion = Schema.Struct({
  VersionNumber: Schema.optionalKey(
    Schema.Number.annotate({
      description: "<p>The version number of the theme.</p>",
    }).check(Schema.isFinite(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The Amazon Resource Name (ARN) of the resource.</p>",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The description of the theme.</p>",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
  ),
  BaseThemeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The Amazon QuickSight-defined ID of the theme that a custom theme inherits from. All\n            themes initially inherit from a default Amazon QuickSight theme.</p>",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_3,
    ),
  ),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The date and time that this theme version was created.</p>",
      format: "date-time",
    }),
  ),
  Configuration: Schema.optionalKey(ThemeConfiguration),
  Errors: Schema.optionalKey(
    Schema.Array(ThemeError)
      .annotate({ description: "<p>Errors associated with the theme.</p>" })
      .check(Schema.isMinLength(1)),
  ),
  Status: Schema.optionalKey(ResourceStatus),
}).annotate({
  description: "<p>A version of a theme.</p>",
  identifier: "ThemeVersion",
});

const ThemeType = Schema.Literals(["QUICKSIGHT", "CUSTOM", "ALL"]).annotate({
  identifier: "ThemeType",
});

export type AWSThemeProps = typeof AWSThemePropsSchema.Type;

export const AWSThemeResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "quicksight",
  resource: "theme",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["AwsAccountId"], ["ThemeId"]],
  },
  primaryIdentifier: ["/properties/ThemeId", "/properties/AwsAccountId"],
});

export const AWSThemePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSThemeResourceSchema,
);

export type AWSThemeOutputs = typeof AWSThemeOutputsSchema.Type;

export const AWSThemeOutputsSchema = Schema.Struct({
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The date and time that the theme was created.</p>",
      format: "date-time",
    }),
  ),
  Version: Schema.optionalKey(ThemeVersion),
  LastUpdatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The date and time that the theme was last updated.</p>",
      format: "date-time",
    }),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The Amazon Resource Name (ARN) of the theme.</p>",
    }),
  ),
  Type: Schema.optionalKey(ThemeType),
  ThemeId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_3,
  ),
  AwsAccountId: Schema.String.check(
    Schema.isMinCodePoints(12),
    Schema.isMaxCodePoints(12),
    resourcePattern_2,
  ),
});

export type AWSThemeRequest = typeof AWSThemeRequestSchema.Type;

export const AWSThemeRequestSchema = ResourceInputProperties;

/**
 * The AWSThemeResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSThemeResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("quicksight"),
  resource: Schema.tag("theme"),
});

/**
 * The AWSThemeResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSThemeResource<
  Props = AWSThemeProps,
> extends ResourceDeclaration<typeof AWSThemeResourceTypeSchema.Type, Props> {
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSThemeOutputsSchema.fields.CreatedTime),
    );
  }
  /**
   * The Version getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Version() {
    return this.readOutput(
      "Version",
      Schema.requiredKey(AWSThemeOutputsSchema.fields.Version),
    );
  }
  /**
   * The LastUpdatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedTime() {
    return this.readOutput(
      "LastUpdatedTime",
      Schema.requiredKey(AWSThemeOutputsSchema.fields.LastUpdatedTime),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSThemeOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Type getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Type() {
    return this.readOutput(
      "Type",
      Schema.requiredKey(AWSThemeOutputsSchema.fields.Type),
    );
  }
  /**
   * The ThemeId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ThemeId() {
    return this.readOutput("ThemeId", AWSThemeOutputsSchema.fields.ThemeId);
  }
  /**
   * The AwsAccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AwsAccountId() {
    return this.readOutput(
      "AwsAccountId",
      AWSThemeOutputsSchema.fields.AwsAccountId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSThemeOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSThemeOutputsSchema.fields, name);
  }
}

/**
 * The createAWSThemeDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSThemeDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSThemeResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSThemeResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSThemeResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSThemeResource(fields);
}

/**
 * The AWSTheme function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTheme = Effect.fn("AWSTheme")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSThemeProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSThemePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSThemeResourceTypeSchema, {
    propsSchema: AWSThemePropsSchema,
    requestSchema: AWSThemeRequestSchema,
    outputsSchema: AWSThemeOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSThemeResource = createAWSThemeDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
