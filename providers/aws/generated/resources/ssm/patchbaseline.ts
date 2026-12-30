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
  new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,50}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_\\-:/]{20,128}$", "u"),
);

const PatchFilter = Schema.Struct({
  Values: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(20)),
  ),
  Key: Schema.optionalKey(
    Schema.Literals([
      "ADVISORY_ID",
      "ARCH",
      "BUGZILLA_ID",
      "CLASSIFICATION",
      "CVE_ID",
      "EPOCH",
      "MSRC_SEVERITY",
      "NAME",
      "PATCH_ID",
      "PATCH_SET",
      "PRIORITY",
      "PRODUCT",
      "PRODUCT_FAMILY",
      "RELEASE",
      "REPOSITORY",
      "SECTION",
      "SECURITY",
      "SEVERITY",
      "VERSION",
    ]),
  ),
}).annotate({
  description: "Defines which patches should be included in a patch baseline.",
  identifier: "PatchFilter",
});

const PatchFilterGroup = Schema.Struct({
  PatchFilters: Schema.optionalKey(
    Schema.Array(PatchFilter).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(5),
    ),
  ),
}).annotate({
  description: "The patch filter group that defines the criteria for the rule.",
  identifier: "PatchFilterGroup",
});

const Rule = Schema.Struct({
  ApproveUntilDate: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(10)),
  ),
  EnableNonSecurity: Schema.optionalKey(Schema.Boolean),
  PatchFilterGroup: Schema.optionalKey(PatchFilterGroup),
  ApproveAfterDays: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(360),
    ),
  ),
  ComplianceLevel: Schema.optionalKey(
    Schema.Literals([
      "CRITICAL",
      "HIGH",
      "INFORMATIONAL",
      "LOW",
      "MEDIUM",
      "UNSPECIFIED",
    ]),
  ),
}).annotate({
  description: "Defines an approval rule for a patch baseline.",
  identifier: "Rule",
});

const RuleGroup = Schema.Struct({
  PatchRules: Schema.optionalKey(
    Schema.Array(Rule).check(Schema.isMinLength(0), Schema.isMaxLength(10)),
  ),
}).annotate({
  description:
    "A set of rules defining the approval rules for a patch baseline.",
  identifier: "RuleGroup",
});

const PatchSource = Schema.Struct({
  Products: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(20)),
  ),
  Configuration: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  Name: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
}).annotate({
  description:
    "Information about the patches to use to update the instances, including target operating systems and source repository. Applies to Linux instances only.",
  identifier: "PatchSource",
});

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description: "Metadata that you assign to your AWS resources.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  DefaultBaseline: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set the baseline as default baseline. Only registering to default patch baseline is allowed.",
    }),
  ),
  OperatingSystem: Schema.optionalKey(
    Schema.Literals([
      "WINDOWS",
      "AMAZON_LINUX",
      "AMAZON_LINUX_2",
      "AMAZON_LINUX_2022",
      "AMAZON_LINUX_2023",
      "UBUNTU",
      "REDHAT_ENTERPRISE_LINUX",
      "SUSE",
      "CENTOS",
      "ORACLE_LINUX",
      "DEBIAN",
      "MACOS",
      "RASPBIAN",
      "ROCKY_LINUX",
      "ALMA_LINUX",
    ]).annotate({
      description:
        "Defines the operating system the patch baseline applies to. The Default value is WINDOWS.",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the patch baseline.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  ApprovalRules: Schema.optionalKey(RuleGroup),
  Sources: Schema.optionalKey(
    Schema.Array(PatchSource)
      .annotate({
        description:
          "Information about the patches to use to update the instances, including target operating systems and source repository. Applies to Linux instances only.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(20)),
  ),
  Name: Schema.String.annotate({
    description: "The name of the patch baseline.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  RejectedPatches: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
    )
      .annotate({
        description: "A list of explicitly rejected patches for the baseline.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50)),
  ),
  ApprovedPatches: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
    )
      .annotate({
        description: "A list of explicitly approved patches for the baseline.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50)),
  ),
  RejectedPatchesAction: Schema.optionalKey(
    Schema.Literals(["ALLOW_AS_DEPENDENCY", "BLOCK"]).annotate({
      description:
        "The action for Patch Manager to take on patches included in the RejectedPackages list.",
    }),
  ),
  PatchGroups: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    ).annotate({
      description:
        "PatchGroups is used to associate instances with a specific patch baseline",
    }),
  ),
  ApprovedPatchesComplianceLevel: Schema.optionalKey(
    Schema.Literals([
      "CRITICAL",
      "HIGH",
      "MEDIUM",
      "LOW",
      "INFORMATIONAL",
      "UNSPECIFIED",
    ]).annotate({
      description:
        "Defines the compliance level for approved patches. This means that if an approved patch is reported as missing, this is the severity of the compliance violation. The default value is UNSPECIFIED.",
    }),
  ),
  ApprovedPatchesEnableNonSecurity: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the list of approved patches includes non-security updates that should be applied to the instances. The default value is 'false'. Applies to Linux instances only.",
    }),
  ),
  GlobalFilters: Schema.optionalKey(PatchFilterGroup),
  AvailableSecurityUpdatesComplianceStatus: Schema.optionalKey(
    Schema.Literals(["NON_COMPLIANT", "COMPLIANT"]).annotate({
      description:
        "The compliance status for vendor recommended security updates that are not approved by this patch baseline.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "Optional metadata that you assign to a resource. Tags enable you to categorize a resource in different ways.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(1000)),
  ),
});

export type AWSPatchBaselineProps = typeof AWSPatchBaselinePropsSchema.Type;

export const AWSPatchBaselineResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ssm",
    resource: "patchbaseline",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["OperatingSystem"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSPatchBaselinePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPatchBaselineResourceSchema,
);

export type AWSPatchBaselineOutputs = typeof AWSPatchBaselineOutputsSchema.Type;

export const AWSPatchBaselineOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the patch baseline.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
});

export type AWSPatchBaselineRequest = typeof AWSPatchBaselineRequestSchema.Type;

export const AWSPatchBaselineRequestSchema = ResourceInputProperties;

/**
 * The AWSPatchBaselineResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPatchBaselineResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ssm"),
  resource: Schema.tag("patchbaseline"),
});

/**
 * The AWSPatchBaselineResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPatchBaselineResource<
  Props = AWSPatchBaselineProps,
> extends ResourceDeclaration<
  typeof AWSPatchBaselineResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSPatchBaselineOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPatchBaselineOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPatchBaselineOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPatchBaselineDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPatchBaselineDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPatchBaselineResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPatchBaselineResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPatchBaselineResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPatchBaselineResource(fields);
}

/**
 * The AWSPatchBaseline function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPatchBaseline = Effect.fn("AWSPatchBaseline")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSPatchBaselineProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSPatchBaselinePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSPatchBaselineResourceTypeSchema,
      {
        propsSchema: AWSPatchBaselinePropsSchema,
        requestSchema: AWSPatchBaselineRequestSchema,
        outputsSchema: AWSPatchBaselineOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSPatchBaselineResource =
      createAWSPatchBaselineDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
