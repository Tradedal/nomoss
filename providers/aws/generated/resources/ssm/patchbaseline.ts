// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "../../../../../src/core/resource/resourceOutputBinding.js";

interface PatchFilter {
  readonly Values?: ReadonlyArray<string>;
  readonly Key?:
    | "ADVISORY_ID"
    | "ARCH"
    | "BUGZILLA_ID"
    | "CLASSIFICATION"
    | "CVE_ID"
    | "EPOCH"
    | "MSRC_SEVERITY"
    | "NAME"
    | "PATCH_ID"
    | "PATCH_SET"
    | "PRIORITY"
    | "PRODUCT"
    | "PRODUCT_FAMILY"
    | "RELEASE"
    | "REPOSITORY"
    | "SECTION"
    | "SECURITY"
    | "SEVERITY"
    | "VERSION";
}

const PatchFilter = Schema.Struct({
  Values: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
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

interface PatchSource {
  readonly Products?: ReadonlyArray<string>;
  readonly Configuration?: string;
  readonly Name?: string;
}

const PatchSource = Schema.Struct({
  Products: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
  Configuration: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,50}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,50}$",
      }),
    ),
  ),
}).annotate({
  description:
    "Information about the patches to use to update the instances, including target operating systems and source repository. Applies to Linux instances only.",
  identifier: "PatchSource",
});

interface Tag {
  readonly Key: string;
  readonly Value: string;
}

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  Value: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
}).annotate({
  description: "Metadata that you assign to your AWS resources.",
  identifier: "Tag",
});

interface PatchFilterGroup {
  readonly PatchFilters?: ReadonlyArray<PatchFilter>;
}

const PatchFilterGroup = Schema.Struct({
  PatchFilters: Schema.optionalKey(
    Schema.Array(PatchFilter)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
}).annotate({
  description: "The patch filter group that defines the criteria for the rule.",
  identifier: "PatchFilterGroup",
});

interface Rule {
  readonly ApproveUntilDate?: string;
  readonly EnableNonSecurity?: boolean;
  readonly PatchFilterGroup?: PatchFilterGroup;
  readonly ApproveAfterDays?: number;
  readonly ComplianceLevel?:
    | "CRITICAL"
    | "HIGH"
    | "INFORMATIONAL"
    | "LOW"
    | "MEDIUM"
    | "UNSPECIFIED";
}

const Rule = Schema.Struct({
  ApproveUntilDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(10).annotate({
        expected: "a string with at most 10 code points",
      }),
    ),
  ),
  EnableNonSecurity: Schema.optionalKey(Schema.Boolean),
  PatchFilterGroup: Schema.optionalKey(PatchFilterGroup),
  ApproveAfterDays: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(360).annotate({
        expected: "a value less than or equal to 360",
      }),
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

interface RuleGroup {
  readonly PatchRules?: ReadonlyArray<Rule>;
}

const RuleGroup = Schema.Struct({
  PatchRules: Schema.optionalKey(
    Schema.Array(Rule)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
}).annotate({
  description:
    "A set of rules defining the approval rules for a patch baseline.",
  identifier: "RuleGroup",
});

export interface AWSPatchBaselineProps {
  readonly DefaultBaseline?: boolean;
  readonly OperatingSystem?:
    | "WINDOWS"
    | "AMAZON_LINUX"
    | "AMAZON_LINUX_2"
    | "AMAZON_LINUX_2022"
    | "AMAZON_LINUX_2023"
    | "UBUNTU"
    | "REDHAT_ENTERPRISE_LINUX"
    | "SUSE"
    | "CENTOS"
    | "ORACLE_LINUX"
    | "DEBIAN"
    | "MACOS"
    | "RASPBIAN"
    | "ROCKY_LINUX"
    | "ALMA_LINUX";
  readonly Description?: string;
  readonly ApprovalRules?: RuleGroup;
  readonly Sources?: ReadonlyArray<PatchSource>;
  readonly Name: string;
  readonly RejectedPatches?: ReadonlyArray<string>;
  readonly ApprovedPatches?: ReadonlyArray<string>;
  readonly RejectedPatchesAction?: "ALLOW_AS_DEPENDENCY" | "BLOCK";
  readonly PatchGroups?: ReadonlyArray<string>;
  readonly ApprovedPatchesComplianceLevel?:
    | "CRITICAL"
    | "HIGH"
    | "MEDIUM"
    | "LOW"
    | "INFORMATIONAL"
    | "UNSPECIFIED";
  readonly ApprovedPatchesEnableNonSecurity?: boolean;
  readonly GlobalFilters?: PatchFilterGroup;
  readonly AvailableSecurityUpdatesComplianceStatus?:
    | "NON_COMPLIANT"
    | "COMPLIANT";
  readonly Tags?: ReadonlyArray<Tag>;
}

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
  Schema.Struct({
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
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
    ),
    ApprovalRules: Schema.optionalKey(RuleGroup),
    Sources: Schema.optionalKey(
      Schema.Array(PatchSource)
        .annotate({
          description:
            "Information about the patches to use to update the instances, including target operating systems and source repository. Applies to Linux instances only.",
        })
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(20).annotate({
            expected: "a value with a length of at most 20",
          }),
        ),
    ),
    Name: Schema.String.annotate({
      description: "The name of the patch baseline.",
    })
      .check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
        }),
      ),
    RejectedPatches: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ).check(
          Schema.isMaxCodePoints(100).annotate({
            expected: "a string with at most 100 code points",
          }),
        ),
      )
        .annotate({
          description:
            "A list of explicitly rejected patches for the baseline.",
        })
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
    ),
    ApprovedPatches: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ).check(
          Schema.isMaxCodePoints(100).annotate({
            expected: "a string with at most 100 code points",
          }),
        ),
      )
        .annotate({
          description:
            "A list of explicitly approved patches for the baseline.",
        })
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
    ),
    RejectedPatchesAction: Schema.optionalKey(
      Schema.Literals(["ALLOW_AS_DEPENDENCY", "BLOCK"]).annotate({
        description:
          "The action for Patch Manager to take on patches included in the RejectedPackages list.",
      }),
    ),
    PatchGroups: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ).check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        ),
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
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(1000).annotate({
            expected: "a value with a length of at most 1000",
          }),
        ),
    ),
  }),
  AWSPatchBaselineResourceSchema,
);

export interface AWSPatchBaselineOutputs {
  readonly Id?: string;
}

export const AWSPatchBaselineOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the patch baseline." })
      .check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-:/]{20,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-:/]{20,128}$",
        }),
      ),
  ),
});

export interface AWSPatchBaselineRequest {
  readonly DefaultBaseline?: boolean;
  readonly OperatingSystem?:
    | "WINDOWS"
    | "AMAZON_LINUX"
    | "AMAZON_LINUX_2"
    | "AMAZON_LINUX_2022"
    | "AMAZON_LINUX_2023"
    | "UBUNTU"
    | "REDHAT_ENTERPRISE_LINUX"
    | "SUSE"
    | "CENTOS"
    | "ORACLE_LINUX"
    | "DEBIAN"
    | "MACOS"
    | "RASPBIAN"
    | "ROCKY_LINUX"
    | "ALMA_LINUX";
  readonly Description?: string;
  readonly ApprovalRules?: RuleGroup;
  readonly Sources?: ReadonlyArray<PatchSource>;
  readonly Name: string;
  readonly RejectedPatches?: ReadonlyArray<string>;
  readonly ApprovedPatches?: ReadonlyArray<string>;
  readonly RejectedPatchesAction?: "ALLOW_AS_DEPENDENCY" | "BLOCK";
  readonly PatchGroups?: ReadonlyArray<string>;
  readonly ApprovedPatchesComplianceLevel?:
    | "CRITICAL"
    | "HIGH"
    | "MEDIUM"
    | "LOW"
    | "INFORMATIONAL"
    | "UNSPECIFIED";
  readonly ApprovedPatchesEnableNonSecurity?: boolean;
  readonly GlobalFilters?: PatchFilterGroup;
  readonly AvailableSecurityUpdatesComplianceStatus?:
    | "NON_COMPLIANT"
    | "COMPLIANT";
  readonly Tags?: ReadonlyArray<Tag>;
}

export const AWSPatchBaselineRequestSchema = Schema.Struct({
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
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
  ),
  ApprovalRules: Schema.optionalKey(RuleGroup),
  Sources: Schema.optionalKey(
    Schema.Array(PatchSource)
      .annotate({
        description:
          "Information about the patches to use to update the instances, including target operating systems and source repository. Applies to Linux instances only.",
      })
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
  Name: Schema.String.annotate({
    description: "The name of the patch baseline.",
  })
    .check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
      }),
    ),
  RejectedPatches: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      ),
    )
      .annotate({
        description: "A list of explicitly rejected patches for the baseline.",
      })
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  ApprovedPatches: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      ),
    )
      .annotate({
        description: "A list of explicitly approved patches for the baseline.",
      })
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  RejectedPatchesAction: Schema.optionalKey(
    Schema.Literals(["ALLOW_AS_DEPENDENCY", "BLOCK"]).annotate({
      description:
        "The action for Patch Manager to take on patches included in the RejectedPackages list.",
    }),
  ),
  PatchGroups: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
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
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
  ),
});

/**
 * The AWSPatchBaselineRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSPatchBaselineRelationshipIssues = [];

export const AWSPatchBaselineResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ssm"),
  resource: Schema.Literal("patchbaseline"),
});

/**
 * The AWSPatchBaselineResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSPatchBaselineResource<
  Props = AWSPatchBaselineProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ssm";
  readonly resource: "patchbaseline";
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
        service: "ssm",
        resource: "patchbaseline",
      },
    });
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Id(): Required<AWSPatchBaselineOutputs>["Id"] {
    const value: Required<AWSPatchBaselineOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSPatchBaselineOutputsSchema.fields.Id),
      );
    return value;
  }
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSPatchBaselineDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPatchBaselineResource<Props> {
  const resource: AWSPatchBaselineResource<Props> =
    new AWSPatchBaselineResource<Props>(key, props, binding);

  return resource;
}

/**
 * The AWSPatchBaseline resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSPatchBaseline = Effect.fn("AWSPatchBaseline")(
  function* (input: { logicalId: string; props: AWSPatchBaselineProps }) {
    const graph = yield* ResourceGraphBuilder;

    const key: ResourceKey = { logicalId: input.logicalId };

    const declaration = yield* graph.resource(key);

    const props = yield* Schema.decodeEffect(AWSPatchBaselinePropsSchema)(
      input.props,
    );

    yield* declaration.registerEntity(AWSPatchBaselineResourceTypeSchema, {
      propsSchema: AWSPatchBaselinePropsSchema,
      requestSchema: AWSPatchBaselineRequestSchema,
      outputsSchema: AWSPatchBaselineOutputsSchema,
      props,
    });

    const resource: AWSPatchBaselineResource =
      createAWSPatchBaselineDeclaration(key, props, declaration.outputs);

    return resource;
  },
);
