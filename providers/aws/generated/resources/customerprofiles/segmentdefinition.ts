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
  new globalThis.RegExp("^[a-zA-Z_][a-zA-Z_0-9-]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const StringDimensionType = Schema.Literals([
  "INCLUSIVE",
  "EXCLUSIVE",
  "CONTAINS",
  "BEGINS_WITH",
  "ENDS_WITH",
]).annotate({
  description: "The type of segment dimension to use for a string dimension.",
  identifier: "StringDimensionType",
});

const ProfileDimension = Schema.Struct({
  DimensionType: StringDimensionType,
  Values: Schema.Array(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(50)),
}).annotate({
  description: "Specifies profile based criteria for a segment.",
  identifier: "ProfileDimension",
});

const ExtraLengthValueProfileDimension = Schema.Struct({
  DimensionType: StringDimensionType,
  Values: Schema.Array(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1000)),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(50)),
}).annotate({
  description:
    "Specifies criteria for a segment using extended-length string values.",
  identifier: "ExtraLengthValueProfileDimension",
});

const DateDimensionType = Schema.Literals([
  "BEFORE",
  "AFTER",
  "BETWEEN",
  "NOT_BETWEEN",
  "ON",
]).annotate({
  description: "The type of segment dimension to use for a date dimension.",
  identifier: "DateDimensionType",
});

const DateDimension = Schema.Struct({
  DimensionType: DateDimensionType,
  Values: Schema.Array(Schema.String).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(50),
  ),
}).annotate({
  description: "Specifies date based criteria for a segment.",
  identifier: "DateDimension",
});

const AddressDimension = Schema.Struct({
  City: Schema.optionalKey(ProfileDimension),
  Country: Schema.optionalKey(ProfileDimension),
  County: Schema.optionalKey(ProfileDimension),
  PostalCode: Schema.optionalKey(ProfileDimension),
  Province: Schema.optionalKey(ProfileDimension),
  State: Schema.optionalKey(ProfileDimension),
}).annotate({
  description: "The address based criteria for the segment.",
  identifier: "AddressDimension",
});

const AttributeDimensionType = Schema.Literals([
  "INCLUSIVE",
  "EXCLUSIVE",
  "CONTAINS",
  "BEGINS_WITH",
  "ENDS_WITH",
  "BEFORE",
  "AFTER",
  "BETWEEN",
  "NOT_BETWEEN",
  "ON",
  "GREATER_THAN",
  "LESS_THAN",
  "GREATER_THAN_OR_EQUAL",
  "LESS_THAN_OR_EQUAL",
  "EQUAL",
]).annotate({
  description: "The type of segment dimension to use.",
  identifier: "AttributeDimensionType",
});

const AttributeDimension = Schema.Struct({
  DimensionType: AttributeDimensionType,
  Values: Schema.Array(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(50)),
}).annotate({
  description: "Specifies attribute based criteria for a segment.",
  identifier: "AttributeDimension",
});

const CustomAttributes = Schema.Record(
  Schema.String.check(resourcePattern_1),
  AttributeDimension,
).annotate({
  description:
    "One or more custom attributes to use as criteria for the segment.",
  identifier: "CustomAttributes",
});

const ProfileTypeDimensionType = Schema.Literals([
  "INCLUSIVE",
  "EXCLUSIVE",
]).annotate({
  description:
    "The type of segment dimension to use for a profile type dimension.",
  identifier: "ProfileTypeDimensionType",
});

const ProfileType = Schema.Literals(["ACCOUNT_PROFILE", "PROFILE"]).annotate({
  description: "The type of profile.",
  identifier: "ProfileType",
});

const ProfileTypeDimension = Schema.Struct({
  DimensionType: ProfileTypeDimensionType,
  Values: Schema.Array(ProfileType).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1),
  ),
}).annotate({
  description: "Specifies profile type based criteria for a segment.",
  identifier: "ProfileTypeDimension",
});

const ProfileAttributes = Schema.Struct({
  AccountNumber: Schema.optionalKey(ProfileDimension),
  AdditionalInformation: Schema.optionalKey(ExtraLengthValueProfileDimension),
  FirstName: Schema.optionalKey(ProfileDimension),
  LastName: Schema.optionalKey(ProfileDimension),
  MiddleName: Schema.optionalKey(ProfileDimension),
  GenderString: Schema.optionalKey(ProfileDimension),
  PartyTypeString: Schema.optionalKey(ProfileDimension),
  BirthDate: Schema.optionalKey(DateDimension),
  PhoneNumber: Schema.optionalKey(ProfileDimension),
  BusinessName: Schema.optionalKey(ProfileDimension),
  BusinessPhoneNumber: Schema.optionalKey(ProfileDimension),
  HomePhoneNumber: Schema.optionalKey(ProfileDimension),
  MobilePhoneNumber: Schema.optionalKey(ProfileDimension),
  EmailAddress: Schema.optionalKey(ProfileDimension),
  PersonalEmailAddress: Schema.optionalKey(ProfileDimension),
  BusinessEmailAddress: Schema.optionalKey(ProfileDimension),
  Address: Schema.optionalKey(AddressDimension),
  ShippingAddress: Schema.optionalKey(AddressDimension),
  MailingAddress: Schema.optionalKey(AddressDimension),
  BillingAddress: Schema.optionalKey(AddressDimension),
  Attributes: Schema.optionalKey(CustomAttributes),
  ProfileType: Schema.optionalKey(ProfileTypeDimension),
}).annotate({
  description:
    "Specifies the dimension settings within profile attributes for a segment.",
  identifier: "ProfileAttributes",
});

const RangeOverride = Schema.Struct({
  Start: Schema.Number.annotate({
    description:
      "The starting point for this overridden range. Positive numbers indicate how many days in the past data should be included, and negative numbers indicate how many days in the future.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-2147483648),
    Schema.isLessThanOrEqualTo(2147483647),
  ),
  End: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The ending point for this overridden range. Positive numbers indicate how many days in the past data should be included, and negative numbers indicate how many days in the future.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  Unit: Schema.Literal("DAYS").annotate({
    description: "The unit to be applied to the range.",
  }),
}).annotate({
  description:
    "Defines the range to be applied to the calculated attribute definition.",
  identifier: "RangeOverride",
});

const ConditionOverrides = Schema.Struct({
  Range: Schema.optionalKey(RangeOverride),
}).annotate({
  description:
    "Overrides the condition block within the original calculated attribute definition.",
  identifier: "ConditionOverrides",
});

const CalculatedAttributeDimension = Schema.Struct({
  DimensionType: AttributeDimensionType,
  Values: Schema.Array(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(50)),
  ConditionOverrides: Schema.optionalKey(ConditionOverrides),
}).annotate({
  description: "Specifies calculated attribute based criteria for a segment.",
  identifier: "CalculatedAttributeDimension",
});

const CalculatedCustomAttributes = Schema.Record(
  Schema.String.check(resourcePattern_1),
  CalculatedAttributeDimension,
).annotate({
  description:
    "One or more calculated attributes to use as criteria for the segment.",
  identifier: "CalculatedCustomAttributes",
});

const Dimension = Schema.Union(
  [
    Schema.Struct({ ProfileAttributes: ProfileAttributes }).annotate({
      title: "ProfileAttributes",
    }),
    Schema.Struct({
      CalculatedAttributes: Schema.optionalKey(CalculatedCustomAttributes),
    }).annotate({ title: "CalculatedAttributes" }),
  ],
  { mode: "oneOf" },
).annotate({
  description: "The criteria that define the dimensions for the segment.",
  identifier: "Dimension",
});

const SourceSegment = Schema.Struct({
  SegmentDefinitionName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_2,
    ),
  ),
}).annotate({
  description: "The base segment to build the segment on.",
  identifier: "SourceSegment",
});

const IncludeOptions = Schema.Literals(["ALL", "ANY", "NONE"]).annotate({
  description:
    "Specifies the operator on how to handle multiple groups within the same segment.",
  identifier: "IncludeOptions",
});

const Group = Schema.Struct({
  Dimensions: Schema.optionalKey(Schema.Array(Dimension)),
  SourceSegments: Schema.optionalKey(Schema.Array(SourceSegment)),
  SourceType: Schema.optionalKey(IncludeOptions),
  Type: Schema.optionalKey(IncludeOptions),
}).annotate({
  description:
    "An array that defines the set of segment criteria to evaluate when handling segment groups for the segment.",
  identifier: "Group",
});

const SegmentGroup = Schema.Struct({
  Groups: Schema.optionalKey(Schema.Array(Group)),
  Include: Schema.optionalKey(IncludeOptions),
}).annotate({ identifier: "SegmentGroup" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_3,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const SegmentSortOrder = Schema.Literals(["ASC", "DESC"]).annotate({
  description: "The sort order for the attribute (ascending or descending).",
  identifier: "SegmentSortOrder",
});

const SegmentSortDataType = Schema.Literals([
  "STRING",
  "NUMBER",
  "DATE",
]).annotate({
  description:
    "The data type of the sort attribute (e.g., string, number, date).",
  identifier: "SegmentSortDataType",
});

const SortAttributeType = Schema.Literals(["PROFILE", "CALCULATED"]).annotate({
  description: "The type of attribute (e.g., profile, calculated).",
  identifier: "SortAttributeType",
});

const SortAttribute = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the attribute to sort by.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  Order: SegmentSortOrder,
  DataType: Schema.optionalKey(SegmentSortDataType),
  Type: Schema.optionalKey(SortAttributeType),
}).annotate({
  description:
    "Defines the characteristics and rules for sorting by a specific attribute.",
  identifier: "SortAttribute",
});

const SegmentSort = Schema.Struct({
  Attributes: Schema.Array(SortAttribute)
    .annotate({
      description:
        "A list of attributes used to sort the segments and their ordering preferences.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(10)),
}).annotate({
  description:
    "Defines how segments should be sorted and ordered in the results.",
  identifier: "SegmentSort",
});

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the segment definition.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(4000)),
  ),
  DisplayName: Schema.String.annotate({
    description: "The display name of the segment definition.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  DomainName: Schema.String.annotate({
    description: "The unique name of the domain.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_2,
  ),
  SegmentDefinitionName: Schema.String.annotate({
    description: "The unique name of the segment definition.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_2,
  ),
  SegmentGroups: Schema.optionalKey(SegmentGroup),
  SegmentSqlQuery: Schema.optionalKey(
    Schema.String.annotate({
      description: "The SQL query that defines the segment criteria.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(50000)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "The tags used to organize, track, or control access for this resource.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique()),
  ),
  SegmentSort: Schema.optionalKey(SegmentSort),
});

export type AWSSegmentDefinitionProps =
  typeof AWSSegmentDefinitionPropsSchema.Type;

export const AWSSegmentDefinitionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "customerprofiles",
    resource: "segmentdefinition",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["DomainName"],
        ["SegmentDefinitionName"],
        ["DisplayName"],
        ["SegmentGroups"],
        ["SegmentSqlQuery"],
      ],
    },
    primaryIdentifier: [
      "/properties/DomainName",
      "/properties/SegmentDefinitionName",
    ],
  });

export const AWSSegmentDefinitionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSegmentDefinitionResourceSchema,
);

export type AWSSegmentDefinitionOutputs =
  typeof AWSSegmentDefinitionOutputsSchema.Type;

export const AWSSegmentDefinitionOutputsSchema = Schema.Struct({
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time of this segment definition got created.",
      format: "date-time",
    }),
  ),
  SegmentDefinitionArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the segment definition.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  SegmentType: Schema.optionalKey(
    Schema.Literals(["CLASSIC", "ENHANCED"]).annotate({
      description: "The SQL query that defines the segment criteria.",
    }),
  ),
  DomainName: Schema.String.annotate({
    description: "The unique name of the domain.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_2,
  ),
  SegmentDefinitionName: Schema.String.annotate({
    description: "The unique name of the segment definition.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_2,
  ),
});

export type AWSSegmentDefinitionRequest =
  typeof AWSSegmentDefinitionRequestSchema.Type;

export const AWSSegmentDefinitionRequestSchema = ResourceInputProperties;

/**
 * The AWSSegmentDefinitionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSegmentDefinitionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("customerprofiles"),
  resource: Schema.tag("segmentdefinition"),
});

/**
 * The AWSSegmentDefinitionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSegmentDefinitionResource<
  Props = AWSSegmentDefinitionProps,
> extends ResourceDeclaration<
  typeof AWSSegmentDefinitionResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSSegmentDefinitionOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The SegmentDefinitionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SegmentDefinitionArn() {
    return this.readOutput(
      "SegmentDefinitionArn",
      Schema.requiredKey(
        AWSSegmentDefinitionOutputsSchema.fields.SegmentDefinitionArn,
      ),
    );
  }
  /**
   * The SegmentType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SegmentType() {
    return this.readOutput(
      "SegmentType",
      Schema.requiredKey(AWSSegmentDefinitionOutputsSchema.fields.SegmentType),
    );
  }
  /**
   * The DomainName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainName() {
    return this.readOutput(
      "DomainName",
      AWSSegmentDefinitionOutputsSchema.fields.DomainName,
    );
  }
  /**
   * The SegmentDefinitionName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SegmentDefinitionName() {
    return this.readOutput(
      "SegmentDefinitionName",
      AWSSegmentDefinitionOutputsSchema.fields.SegmentDefinitionName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSegmentDefinitionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSegmentDefinitionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSegmentDefinitionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSegmentDefinitionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSegmentDefinitionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSegmentDefinitionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSegmentDefinitionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSegmentDefinitionResource(fields);
}

/**
 * The AWSSegmentDefinition function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSegmentDefinition = Effect.fn("AWSSegmentDefinition")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSegmentDefinitionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSSegmentDefinitionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSegmentDefinitionResourceTypeSchema,
      {
        propsSchema: AWSSegmentDefinitionPropsSchema,
        requestSchema: AWSSegmentDefinitionRequestSchema,
        outputsSchema: AWSSegmentDefinitionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSegmentDefinitionResource =
      createAWSSegmentDefinitionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
