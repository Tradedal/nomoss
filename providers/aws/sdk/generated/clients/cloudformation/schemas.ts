// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import {
  awsXmlList,
  awsXmlMap,
  awsXmlStruct,
} from "@nomoss/aws/rest-xml-codecs";
import { Schema } from "effect";

export type ThirdPartyType = "RESOURCE" | "MODULE" | "HOOK";

export const ThirdPartyType = Schema.Literals([
  "RESOURCE",
  "MODULE",
  "HOOK",
]).annotate({ identifier: "ThirdPartyType" });

export type LoggingConfig = {
  readonly LogRoleArn: string;
  readonly LogGroupName: string;
};

export const LoggingConfig = Schema.Struct({
  LogRoleArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^arn:.+:iam::[0-9]{12}:role\\/.+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:.+:iam::[0-9]{12}:role\\/.+$",
      }),
    ),
  LogGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
      }),
    ),
}).annotate({ identifier: "LoggingConfig" });

export type VersionBump = "MAJOR" | "MINOR";

export const VersionBump = Schema.Literals(["MAJOR", "MINOR"]).annotate({
  identifier: "VersionBump",
});

export type TypeConfigurationIdentifier = {
  readonly TypeArn?: string;
  readonly TypeConfigurationAlias?: string;
  readonly TypeConfigurationArn?: string;
  readonly Type?: ThirdPartyType;
  readonly TypeName?: string;
};

export const TypeConfigurationIdentifier = awsXmlStruct(
  Schema.Struct({
    TypeArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+$",
          }),
        ),
    ),
    TypeConfigurationAlias: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9]{1,256}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9]{1,256}$",
          }),
        ),
    ),
    TypeConfigurationArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type-configuration\\/.+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type-configuration\\/.+$",
          }),
        ),
    ),
    Type: Schema.optionalKey(ThirdPartyType),
    TypeName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(204).annotate({
            expected: "a string with at most 204 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
          }),
        ),
    ),
  }).annotate({ identifier: "TypeConfigurationIdentifier" }),
);

export type BatchDescribeTypeConfigurationsError = {
  readonly ErrorCode?: string;
  readonly ErrorMessage?: string;
  readonly TypeConfigurationIdentifier?: TypeConfigurationIdentifier;
};

export const BatchDescribeTypeConfigurationsError = awsXmlStruct(
  Schema.Struct({
    ErrorCode: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(3).annotate({
          expected: "a string with at most 3 code points",
        }),
      ),
    ),
    ErrorMessage: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
    TypeConfigurationIdentifier: Schema.optionalKey(
      TypeConfigurationIdentifier,
    ),
  }).annotate({ identifier: "BatchDescribeTypeConfigurationsError" }),
);

export type TypeConfigurationDetails = {
  readonly Arn?: string;
  readonly Alias?: string;
  readonly Configuration?: string;
  readonly LastUpdated?: string;
  readonly TypeArn?: string;
  readonly TypeName?: string;
  readonly IsDefaultConfiguration?: boolean;
};

export const TypeConfigurationDetails = awsXmlStruct(
  Schema.Struct({
    Arn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type-configuration\\/.+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type-configuration\\/.+$",
          }),
        ),
    ),
    Alias: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9]{1,256}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9]{1,256}$",
          }),
        ),
    ),
    Configuration: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(204800).annotate({
            expected: "a string with at most 204800 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\s\\S]+$",
          }),
        ),
    ),
    LastUpdated: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    TypeArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+$",
          }),
        ),
    ),
    TypeName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(204).annotate({
            expected: "a string with at most 204 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
          }),
        ),
    ),
    IsDefaultConfiguration: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "TypeConfigurationDetails" }),
);

export type Parameter = {
  readonly ParameterKey?: string;
  readonly ParameterValue?: string;
  readonly UsePreviousValue?: boolean;
  readonly ResolvedValue?: string;
};

export const Parameter = awsXmlStruct(
  Schema.Struct({
    ParameterKey: Schema.optionalKey(Schema.String),
    ParameterValue: Schema.optionalKey(Schema.String),
    UsePreviousValue: Schema.optionalKey(Schema.Boolean),
    ResolvedValue: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Parameter" }),
);

export type Capability =
  | "CAPABILITY_IAM"
  | "CAPABILITY_NAMED_IAM"
  | "CAPABILITY_AUTO_EXPAND";

export const Capability = Schema.Literals([
  "CAPABILITY_IAM",
  "CAPABILITY_NAMED_IAM",
  "CAPABILITY_AUTO_EXPAND",
]).annotate({ identifier: "Capability" });

export type RollbackTrigger = { readonly Arn: string; readonly Type: string };

export const RollbackTrigger = Schema.Struct({
  Arn: Schema.String,
  Type: Schema.String,
}).annotate({ identifier: "RollbackTrigger" });

export type RollbackConfiguration = {
  readonly RollbackTriggers?: globalThis.ReadonlyArray<RollbackTrigger>;
  readonly MonitoringTimeInMinutes?: number;
};

export const RollbackConfiguration = awsXmlStruct(
  Schema.Struct({
    RollbackTriggers: Schema.optionalKey(
      awsXmlList(
        Schema.Array(RollbackTrigger)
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
        "member",
        true,
      ),
    ),
    MonitoringTimeInMinutes: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(180).annotate({
          expected: "a value less than or equal to 180",
        }),
      ),
    ),
  }).annotate({ identifier: "RollbackConfiguration" }),
);

export type Tag = { readonly Key: string; readonly Value: string };

export const Tag = Schema.Struct({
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
}).annotate({ identifier: "Tag" });

export type ChangeSetType = "CREATE" | "UPDATE" | "IMPORT";

export const ChangeSetType = Schema.Literals([
  "CREATE",
  "UPDATE",
  "IMPORT",
]).annotate({ identifier: "ChangeSetType" });

export type ResourceIdentifierProperties = { readonly [x: string]: string };

export const ResourceIdentifierProperties = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
)
  .check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
  )
  .check(
    Schema.isMaxProperties(256).annotate({
      expected: "a value with at most 256 entries",
    }),
  )
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "ResourceIdentifierProperties",
    }),
  );

export type ResourceToImport = {
  readonly ResourceType: string;
  readonly LogicalResourceId: string;
  readonly ResourceIdentifier: ResourceIdentifierProperties;
};

export const ResourceToImport = Schema.Struct({
  ResourceType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  LogicalResourceId: Schema.String,
  ResourceIdentifier: awsXmlMap(
    ResourceIdentifierProperties,
    "key",
    "value",
    false,
    true,
  ),
}).annotate({ identifier: "ResourceToImport" });

export type OnStackFailure = "DO_NOTHING" | "ROLLBACK" | "DELETE";

export const OnStackFailure = Schema.Literals([
  "DO_NOTHING",
  "ROLLBACK",
  "DELETE",
]).annotate({ identifier: "OnStackFailure" });

export type DeploymentMode = "REVERT_DRIFT";

export const DeploymentMode = Schema.Literal("REVERT_DRIFT").annotate({
  identifier: "DeploymentMode",
});

export type DeploymentConfigMode = "STANDARD" | "EXPRESS";

export const DeploymentConfigMode = Schema.Literals([
  "STANDARD",
  "EXPRESS",
]).annotate({ identifier: "DeploymentConfigMode" });

export type DeploymentConfig = {
  readonly Mode?: DeploymentConfigMode;
  readonly DisableRollback?: boolean;
};

export const DeploymentConfig = awsXmlStruct(
  Schema.Struct({
    Mode: Schema.optionalKey(DeploymentConfigMode),
    DisableRollback: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "DeploymentConfig" }),
);

export type ResourceDefinition = {
  readonly ResourceType: string;
  readonly LogicalResourceId?: string;
  readonly ResourceIdentifier: ResourceIdentifierProperties;
};

export const ResourceDefinition = Schema.Struct({
  ResourceType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  LogicalResourceId: Schema.optionalKey(Schema.String),
  ResourceIdentifier: awsXmlMap(
    ResourceIdentifierProperties,
    "key",
    "value",
    false,
    true,
  ),
}).annotate({ identifier: "ResourceDefinition" });

export type GeneratedTemplateDeletionPolicy = "DELETE" | "RETAIN";

export const GeneratedTemplateDeletionPolicy = Schema.Literals([
  "DELETE",
  "RETAIN",
]).annotate({ identifier: "GeneratedTemplateDeletionPolicy" });

export type GeneratedTemplateUpdateReplacePolicy = "DELETE" | "RETAIN";

export const GeneratedTemplateUpdateReplacePolicy = Schema.Literals([
  "DELETE",
  "RETAIN",
]).annotate({ identifier: "GeneratedTemplateUpdateReplacePolicy" });

export type TemplateConfiguration = {
  readonly DeletionPolicy?: GeneratedTemplateDeletionPolicy;
  readonly UpdateReplacePolicy?: GeneratedTemplateUpdateReplacePolicy;
};

export const TemplateConfiguration = awsXmlStruct(
  Schema.Struct({
    DeletionPolicy: Schema.optionalKey(GeneratedTemplateDeletionPolicy),
    UpdateReplacePolicy: Schema.optionalKey(
      GeneratedTemplateUpdateReplacePolicy,
    ),
  }).annotate({ identifier: "TemplateConfiguration" }),
);

export type OnFailure = "DO_NOTHING" | "ROLLBACK" | "DELETE";

export const OnFailure = Schema.Literals([
  "DO_NOTHING",
  "ROLLBACK",
  "DELETE",
]).annotate({ identifier: "OnFailure" });

export type AccountFilterType =
  | "NONE"
  | "INTERSECTION"
  | "DIFFERENCE"
  | "UNION";

export const AccountFilterType = Schema.Literals([
  "NONE",
  "INTERSECTION",
  "DIFFERENCE",
  "UNION",
]).annotate({ identifier: "AccountFilterType" });

export type DeploymentTargets = {
  readonly Accounts?: globalThis.ReadonlyArray<string>;
  readonly AccountsUrl?: string;
  readonly OrganizationalUnitIds?: globalThis.ReadonlyArray<string>;
  readonly AccountFilterType?: AccountFilterType;
};

export const DeploymentTargets = awsXmlStruct(
  Schema.Struct({
    Accounts: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isPattern(
              new globalThis.RegExp("^[0-9]{12}$", "u"),
            ).annotate({
              expected: "a string matching the RegExp ^[0-9]{12}$",
            }),
          ),
        ),
        "member",
        true,
      ),
    ),
    AccountsUrl: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(5120).annotate({
            expected: "a string with at most 5120 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(s3:\\/\\/|http(s?):\\/\\/).+$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^(s3:\\/\\/|http(s?):\\/\\/).+$",
          }),
        ),
    ),
    OrganizationalUnitIds: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^(ou-[a-z0-9]{4,32}-[a-z0-9]{8,32}|r-[a-z0-9]{4,32})$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^(ou-[a-z0-9]{4,32}-[a-z0-9]{8,32}|r-[a-z0-9]{4,32})$",
            }),
          ),
        ),
        "member",
        true,
      ),
    ),
    AccountFilterType: Schema.optionalKey(AccountFilterType),
  }).annotate({ identifier: "DeploymentTargets" }),
);

export type RegionConcurrencyType = "SEQUENTIAL" | "PARALLEL";

export const RegionConcurrencyType = Schema.Literals([
  "SEQUENTIAL",
  "PARALLEL",
]).annotate({ identifier: "RegionConcurrencyType" });

export type ConcurrencyMode =
  | "STRICT_FAILURE_TOLERANCE"
  | "SOFT_FAILURE_TOLERANCE";

export const ConcurrencyMode = Schema.Literals([
  "STRICT_FAILURE_TOLERANCE",
  "SOFT_FAILURE_TOLERANCE",
]).annotate({ identifier: "ConcurrencyMode" });

export type StackSetOperationPreferences = {
  readonly RegionConcurrencyType?: RegionConcurrencyType;
  readonly RegionOrder?: globalThis.ReadonlyArray<string>;
  readonly FailureToleranceCount?: number;
  readonly FailureTolerancePercentage?: number;
  readonly MaxConcurrentCount?: number;
  readonly MaxConcurrentPercentage?: number;
  readonly ConcurrencyMode?: ConcurrencyMode;
};

export const StackSetOperationPreferences = awsXmlStruct(
  Schema.Struct({
    RegionConcurrencyType: Schema.optionalKey(RegionConcurrencyType),
    RegionOrder: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isPattern(
              new globalThis.RegExp("^[a-zA-Z0-9-]{1,128}$", "u"),
            ).annotate({
              expected: "a string matching the RegExp ^[a-zA-Z0-9-]{1,128}$",
            }),
          ),
        ),
        "member",
        true,
      ),
    ),
    FailureToleranceCount: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    FailureTolerancePercentage: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    MaxConcurrentCount: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    MaxConcurrentPercentage: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    ConcurrencyMode: Schema.optionalKey(ConcurrencyMode),
  }).annotate({ identifier: "StackSetOperationPreferences" }),
);

export type CallAs = "SELF" | "DELEGATED_ADMIN";

export const CallAs = Schema.Literals(["SELF", "DELEGATED_ADMIN"]).annotate({
  identifier: "CallAs",
});

export type ResourceLocation = {
  readonly StackName: string;
  readonly LogicalResourceId: string;
};

export const ResourceLocation = Schema.Struct({
  StackName: Schema.String,
  LogicalResourceId: Schema.String,
}).annotate({ identifier: "ResourceLocation" });

export type ResourceMapping = {
  readonly Source: ResourceLocation;
  readonly Destination: ResourceLocation;
};

export const ResourceMapping = Schema.Struct({
  Source: ResourceLocation,
  Destination: ResourceLocation,
}).annotate({ identifier: "ResourceMapping" });

export type StackDefinition = {
  readonly StackName?: string;
  readonly TemplateBody?: string;
  readonly TemplateURL?: string;
};

export const StackDefinition = awsXmlStruct(
  Schema.Struct({
    StackName: Schema.optionalKey(Schema.String),
    TemplateBody: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    TemplateURL: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(5120).annotate({
          expected: "a string with at most 5120 code points",
        }),
      ),
    ),
  }).annotate({ identifier: "StackDefinition" }),
);

export type PermissionModels = "SERVICE_MANAGED" | "SELF_MANAGED";

export const PermissionModels = Schema.Literals([
  "SERVICE_MANAGED",
  "SELF_MANAGED",
]).annotate({ identifier: "PermissionModels" });

export type AutoDeployment = {
  readonly Enabled?: boolean;
  readonly RetainStacksOnAccountRemoval?: boolean;
  readonly DependsOn?: globalThis.ReadonlyArray<string>;
};

export const AutoDeployment = awsXmlStruct(
  Schema.Struct({
    Enabled: Schema.optionalKey(Schema.Boolean),
    RetainStacksOnAccountRemoval: Schema.optionalKey(Schema.Boolean),
    DependsOn: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
  }).annotate({ identifier: "AutoDeployment" }),
);

export type ManagedExecution = { readonly Active?: boolean };

export const ManagedExecution = awsXmlStruct(
  Schema.Struct({ Active: Schema.optionalKey(Schema.Boolean) }).annotate({
    identifier: "ManagedExecution",
  }),
);

export type DeletionMode = "STANDARD" | "FORCE_DELETE_STACK";

export const DeletionMode = Schema.Literals([
  "STANDARD",
  "FORCE_DELETE_STACK",
]).annotate({ identifier: "DeletionMode" });

export type RegistryType = "RESOURCE" | "MODULE" | "HOOK";

export const RegistryType = Schema.Literals([
  "RESOURCE",
  "MODULE",
  "HOOK",
]).annotate({ identifier: "RegistryType" });

export type AccountLimit = { readonly Name?: string; readonly Value?: number };

export const AccountLimit = awsXmlStruct(
  Schema.Struct({
    Name: Schema.optionalKey(Schema.String),
    Value: Schema.optionalKey(Schema.Finite),
  }).annotate({ identifier: "AccountLimit" }),
);

export type ExecutionStatus =
  | "UNAVAILABLE"
  | "AVAILABLE"
  | "EXECUTE_IN_PROGRESS"
  | "EXECUTE_COMPLETE"
  | "EXECUTE_FAILED"
  | "OBSOLETE";

export const ExecutionStatus = Schema.Literals([
  "UNAVAILABLE",
  "AVAILABLE",
  "EXECUTE_IN_PROGRESS",
  "EXECUTE_COMPLETE",
  "EXECUTE_FAILED",
  "OBSOLETE",
]).annotate({ identifier: "ExecutionStatus" });

export type ChangeSetStatus =
  | "CREATE_PENDING"
  | "CREATE_IN_PROGRESS"
  | "CREATE_COMPLETE"
  | "DELETE_PENDING"
  | "DELETE_IN_PROGRESS"
  | "DELETE_COMPLETE"
  | "DELETE_FAILED"
  | "FAILED";

export const ChangeSetStatus = Schema.Literals([
  "CREATE_PENDING",
  "CREATE_IN_PROGRESS",
  "CREATE_COMPLETE",
  "DELETE_PENDING",
  "DELETE_IN_PROGRESS",
  "DELETE_COMPLETE",
  "DELETE_FAILED",
  "FAILED",
]).annotate({ identifier: "ChangeSetStatus" });

export type StackDriftStatus =
  | "DRIFTED"
  | "IN_SYNC"
  | "UNKNOWN"
  | "NOT_CHECKED";

export const StackDriftStatus = Schema.Literals([
  "DRIFTED",
  "IN_SYNC",
  "UNKNOWN",
  "NOT_CHECKED",
]).annotate({ identifier: "StackDriftStatus" });

export type ChangeType = "Resource";

export const ChangeType = Schema.Literal("Resource").annotate({
  identifier: "ChangeType",
});

export type PolicyAction =
  | "Delete"
  | "Retain"
  | "Snapshot"
  | "ReplaceAndDelete"
  | "ReplaceAndRetain"
  | "ReplaceAndSnapshot";

export const PolicyAction = Schema.Literals([
  "Delete",
  "Retain",
  "Snapshot",
  "ReplaceAndDelete",
  "ReplaceAndRetain",
  "ReplaceAndSnapshot",
]).annotate({ identifier: "PolicyAction" });

export type ChangeAction =
  | "Add"
  | "Modify"
  | "Remove"
  | "Import"
  | "Dynamic"
  | "SyncWithActual";

export const ChangeAction = Schema.Literals([
  "Add",
  "Modify",
  "Remove",
  "Import",
  "Dynamic",
  "SyncWithActual",
]).annotate({ identifier: "ChangeAction" });

export type Replacement = "True" | "False" | "Conditional";

export const Replacement = Schema.Literals([
  "True",
  "False",
  "Conditional",
]).annotate({ identifier: "Replacement" });

export type ResourceAttribute =
  | "Properties"
  | "Metadata"
  | "CreationPolicy"
  | "UpdatePolicy"
  | "DeletionPolicy"
  | "UpdateReplacePolicy"
  | "Tags";

export const ResourceAttribute = Schema.Literals([
  "Properties",
  "Metadata",
  "CreationPolicy",
  "UpdatePolicy",
  "DeletionPolicy",
  "UpdateReplacePolicy",
  "Tags",
]).annotate({ identifier: "ResourceAttribute" });

export type StackResourceDriftStatus =
  | "IN_SYNC"
  | "MODIFIED"
  | "DELETED"
  | "NOT_CHECKED"
  | "UNKNOWN"
  | "UNSUPPORTED";

export const StackResourceDriftStatus = Schema.Literals([
  "IN_SYNC",
  "MODIFIED",
  "DELETED",
  "NOT_CHECKED",
  "UNKNOWN",
  "UNSUPPORTED",
]).annotate({ identifier: "StackResourceDriftStatus" });

export type DriftIgnoredReason =
  | "MANAGED_BY_AWS"
  | "WRITE_ONLY_PROPERTY"
  | "SENSITIVE_PROPERTY";

export const DriftIgnoredReason = Schema.Literals([
  "MANAGED_BY_AWS",
  "WRITE_ONLY_PROPERTY",
  "SENSITIVE_PROPERTY",
]).annotate({ identifier: "DriftIgnoredReason" });

export type ResourceDriftIgnoredAttribute = {
  readonly Path?: string;
  readonly Reason?: DriftIgnoredReason;
};

export const ResourceDriftIgnoredAttribute = awsXmlStruct(
  Schema.Struct({
    Path: Schema.optionalKey(Schema.String),
    Reason: Schema.optionalKey(DriftIgnoredReason),
  }).annotate({ identifier: "ResourceDriftIgnoredAttribute" }),
);

export type RequiresRecreation = "Never" | "Conditionally" | "Always";

export const RequiresRecreation = Schema.Literals([
  "Never",
  "Conditionally",
  "Always",
]).annotate({ identifier: "RequiresRecreation" });

export type BeforeValueFrom = "PREVIOUS_DEPLOYMENT_STATE" | "ACTUAL_STATE";

export const BeforeValueFrom = Schema.Literals([
  "PREVIOUS_DEPLOYMENT_STATE",
  "ACTUAL_STATE",
]).annotate({ identifier: "BeforeValueFrom" });

export type AfterValueFrom = "TEMPLATE";

export const AfterValueFrom = Schema.Literal("TEMPLATE").annotate({
  identifier: "AfterValueFrom",
});

export type LiveResourceDrift = {
  readonly PreviousValue?: string;
  readonly ActualValue?: string;
  readonly DriftDetectionTimestamp?: string;
};

export const LiveResourceDrift = awsXmlStruct(
  Schema.Struct({
    PreviousValue: Schema.optionalKey(Schema.String),
    ActualValue: Schema.optionalKey(Schema.String),
    DriftDetectionTimestamp: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "LiveResourceDrift" }),
);

export type AttributeChangeType =
  | "Add"
  | "Remove"
  | "Modify"
  | "SyncWithActual";

export const AttributeChangeType = Schema.Literals([
  "Add",
  "Remove",
  "Modify",
  "SyncWithActual",
]).annotate({ identifier: "AttributeChangeType" });

export type ResourceTargetDefinition = {
  readonly Attribute?: ResourceAttribute;
  readonly Name?: string;
  readonly RequiresRecreation?: RequiresRecreation;
  readonly Path?: string;
  readonly BeforeValue?: string;
  readonly AfterValue?: string;
  readonly BeforeValueFrom?: BeforeValueFrom;
  readonly AfterValueFrom?: AfterValueFrom;
  readonly Drift?: LiveResourceDrift;
  readonly AttributeChangeType?: AttributeChangeType;
};

export const ResourceTargetDefinition = awsXmlStruct(
  Schema.Struct({
    Attribute: Schema.optionalKey(ResourceAttribute),
    Name: Schema.optionalKey(Schema.String),
    RequiresRecreation: Schema.optionalKey(RequiresRecreation),
    Path: Schema.optionalKey(Schema.String),
    BeforeValue: Schema.optionalKey(Schema.String),
    AfterValue: Schema.optionalKey(Schema.String),
    BeforeValueFrom: Schema.optionalKey(BeforeValueFrom),
    AfterValueFrom: Schema.optionalKey(AfterValueFrom),
    Drift: Schema.optionalKey(LiveResourceDrift),
    AttributeChangeType: Schema.optionalKey(AttributeChangeType),
  }).annotate({ identifier: "ResourceTargetDefinition" }),
);

export type EvaluationType = "Static" | "Dynamic";

export const EvaluationType = Schema.Literals(["Static", "Dynamic"]).annotate({
  identifier: "EvaluationType",
});

export type ChangeSource =
  | "ResourceReference"
  | "ParameterReference"
  | "ResourceAttribute"
  | "DirectModification"
  | "Automatic"
  | "NoModification";

export const ChangeSource = Schema.Literals([
  "ResourceReference",
  "ParameterReference",
  "ResourceAttribute",
  "DirectModification",
  "Automatic",
  "NoModification",
]).annotate({ identifier: "ChangeSource" });

export type ResourceChangeDetail = {
  readonly Target?: ResourceTargetDefinition;
  readonly Evaluation?: EvaluationType;
  readonly ChangeSource?: ChangeSource;
  readonly CausingEntity?: string;
};

export const ResourceChangeDetail = awsXmlStruct(
  Schema.Struct({
    Target: Schema.optionalKey(ResourceTargetDefinition),
    Evaluation: Schema.optionalKey(EvaluationType),
    ChangeSource: Schema.optionalKey(ChangeSource),
    CausingEntity: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ResourceChangeDetail" }),
);

export type ModuleInfo = {
  readonly TypeHierarchy?: string;
  readonly LogicalIdHierarchy?: string;
};

export const ModuleInfo = awsXmlStruct(
  Schema.Struct({
    TypeHierarchy: Schema.optionalKey(Schema.String),
    LogicalIdHierarchy: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ModuleInfo" }),
);

export type ResourceChange = {
  readonly PolicyAction?: PolicyAction;
  readonly Action?: ChangeAction;
  readonly LogicalResourceId?: string;
  readonly PhysicalResourceId?: string;
  readonly ResourceType?: string;
  readonly Replacement?: Replacement;
  readonly Scope?: globalThis.ReadonlyArray<ResourceAttribute>;
  readonly ResourceDriftStatus?: StackResourceDriftStatus;
  readonly ResourceDriftIgnoredAttributes?: globalThis.ReadonlyArray<ResourceDriftIgnoredAttribute>;
  readonly Details?: globalThis.ReadonlyArray<ResourceChangeDetail>;
  readonly ChangeSetId?: string;
  readonly ModuleInfo?: ModuleInfo;
  readonly BeforeContext?: string;
  readonly AfterContext?: string;
  readonly PreviousDeploymentContext?: string;
};

export const ResourceChange = awsXmlStruct(
  Schema.Struct({
    PolicyAction: Schema.optionalKey(PolicyAction),
    Action: Schema.optionalKey(ChangeAction),
    LogicalResourceId: Schema.optionalKey(Schema.String),
    PhysicalResourceId: Schema.optionalKey(Schema.String),
    ResourceType: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
    Replacement: Schema.optionalKey(Replacement),
    Scope: Schema.optionalKey(
      awsXmlList(Schema.Array(ResourceAttribute), "member", true),
    ),
    ResourceDriftStatus: Schema.optionalKey(StackResourceDriftStatus),
    ResourceDriftIgnoredAttributes: Schema.optionalKey(
      awsXmlList(Schema.Array(ResourceDriftIgnoredAttribute), "member", true),
    ),
    Details: Schema.optionalKey(
      awsXmlList(Schema.Array(ResourceChangeDetail), "member", true),
    ),
    ChangeSetId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isPattern(
          new globalThis.RegExp("^arn:[-a-zA-Z0-9:/]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^arn:[-a-zA-Z0-9:/]*$",
        }),
      ),
    ),
    ModuleInfo: Schema.optionalKey(ModuleInfo),
    BeforeContext: Schema.optionalKey(Schema.String),
    AfterContext: Schema.optionalKey(Schema.String),
    PreviousDeploymentContext: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ResourceChange" }),
);

export type Change = {
  readonly Type?: ChangeType;
  readonly HookInvocationCount?: number;
  readonly ResourceChange?: ResourceChange;
};

export const Change = awsXmlStruct(
  Schema.Struct({
    Type: Schema.optionalKey(ChangeType),
    HookInvocationCount: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    ResourceChange: Schema.optionalKey(ResourceChange),
  }).annotate({ identifier: "Change" }),
);

export type HookInvocationPoint = "PRE_PROVISION";

export const HookInvocationPoint = Schema.Literal("PRE_PROVISION").annotate({
  identifier: "HookInvocationPoint",
});

export type HookFailureMode = "FAIL" | "WARN";

export const HookFailureMode = Schema.Literals(["FAIL", "WARN"]).annotate({
  identifier: "HookFailureMode",
});

export type HookTargetType = "RESOURCE";

export const HookTargetType = Schema.Literal("RESOURCE").annotate({
  identifier: "HookTargetType",
});

export type ChangeSetHookResourceTargetDetails = {
  readonly LogicalResourceId?: string;
  readonly ResourceType?: string;
  readonly ResourceAction?: ChangeAction;
};

export const ChangeSetHookResourceTargetDetails = awsXmlStruct(
  Schema.Struct({
    LogicalResourceId: Schema.optionalKey(Schema.String),
    ResourceType: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[a-zA-Z0-9]{2,64}::[a-zA-Z0-9]{2,64}::[a-zA-Z0-9]{2,64}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-zA-Z0-9]{2,64}::[a-zA-Z0-9]{2,64}::[a-zA-Z0-9]{2,64}$",
          }),
        ),
    ),
    ResourceAction: Schema.optionalKey(ChangeAction),
  }).annotate({ identifier: "ChangeSetHookResourceTargetDetails" }),
);

export type ChangeSetHookTargetDetails = {
  readonly TargetType?: HookTargetType;
  readonly ResourceTargetDetails?: ChangeSetHookResourceTargetDetails;
};

export const ChangeSetHookTargetDetails = awsXmlStruct(
  Schema.Struct({
    TargetType: Schema.optionalKey(HookTargetType),
    ResourceTargetDetails: Schema.optionalKey(
      ChangeSetHookResourceTargetDetails,
    ),
  }).annotate({ identifier: "ChangeSetHookTargetDetails" }),
);

export type ChangeSetHook = {
  readonly InvocationPoint?: HookInvocationPoint;
  readonly FailureMode?: HookFailureMode;
  readonly TypeName?: string;
  readonly TypeVersionId?: string;
  readonly TypeConfigurationVersionId?: string;
  readonly TargetDetails?: ChangeSetHookTargetDetails;
};

export const ChangeSetHook = awsXmlStruct(
  Schema.Struct({
    InvocationPoint: Schema.optionalKey(HookInvocationPoint),
    FailureMode: Schema.optionalKey(HookFailureMode),
    TypeName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(196).annotate({
          expected: "a string with at most 196 code points",
        }),
      ),
    ),
    TypeVersionId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z0-9-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z0-9-]+$",
          }),
        ),
    ),
    TypeConfigurationVersionId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z0-9-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z0-9-]+$",
          }),
        ),
    ),
    TargetDetails: Schema.optionalKey(ChangeSetHookTargetDetails),
  }).annotate({ identifier: "ChangeSetHook" }),
);

export type ChangeSetHooksStatus = "PLANNING" | "PLANNED" | "UNAVAILABLE";

export const ChangeSetHooksStatus = Schema.Literals([
  "PLANNING",
  "PLANNED",
  "UNAVAILABLE",
]).annotate({ identifier: "ChangeSetHooksStatus" });

export type EventFilter = { readonly FailedEvents?: boolean };

export const EventFilter = awsXmlStruct(
  Schema.Struct({ FailedEvents: Schema.optionalKey(Schema.Boolean) }).annotate({
    identifier: "EventFilter",
  }),
);

export type OperationType =
  | "CREATE_STACK"
  | "UPDATE_STACK"
  | "DELETE_STACK"
  | "CONTINUE_ROLLBACK"
  | "ROLLBACK"
  | "CREATE_CHANGESET";

export const OperationType = Schema.Literals([
  "CREATE_STACK",
  "UPDATE_STACK",
  "DELETE_STACK",
  "CONTINUE_ROLLBACK",
  "ROLLBACK",
  "CREATE_CHANGESET",
]).annotate({ identifier: "OperationType" });

export type BeaconStackOperationStatus = "IN_PROGRESS" | "SUCCEEDED" | "FAILED";

export const BeaconStackOperationStatus = Schema.Literals([
  "IN_PROGRESS",
  "SUCCEEDED",
  "FAILED",
]).annotate({ identifier: "BeaconStackOperationStatus" });

export type EventType =
  | "STACK_EVENT"
  | "PROGRESS_EVENT"
  | "VALIDATION_ERROR"
  | "PROVISIONING_ERROR"
  | "HOOK_INVOCATION_ERROR";

export const EventType = Schema.Literals([
  "STACK_EVENT",
  "PROGRESS_EVENT",
  "VALIDATION_ERROR",
  "PROVISIONING_ERROR",
  "HOOK_INVOCATION_ERROR",
]).annotate({ identifier: "EventType" });

export type ResourceStatus =
  | "CREATE_IN_PROGRESS"
  | "CREATE_FAILED"
  | "CREATE_COMPLETE"
  | "DELETE_IN_PROGRESS"
  | "DELETE_FAILED"
  | "DELETE_COMPLETE"
  | "DELETE_SKIPPED"
  | "UPDATE_IN_PROGRESS"
  | "UPDATE_FAILED"
  | "UPDATE_COMPLETE"
  | "IMPORT_FAILED"
  | "IMPORT_COMPLETE"
  | "IMPORT_IN_PROGRESS"
  | "IMPORT_ROLLBACK_IN_PROGRESS"
  | "IMPORT_ROLLBACK_FAILED"
  | "IMPORT_ROLLBACK_COMPLETE"
  | "EXPORT_FAILED"
  | "EXPORT_COMPLETE"
  | "EXPORT_IN_PROGRESS"
  | "EXPORT_ROLLBACK_IN_PROGRESS"
  | "EXPORT_ROLLBACK_FAILED"
  | "EXPORT_ROLLBACK_COMPLETE"
  | "UPDATE_ROLLBACK_IN_PROGRESS"
  | "UPDATE_ROLLBACK_COMPLETE"
  | "UPDATE_ROLLBACK_FAILED"
  | "ROLLBACK_IN_PROGRESS"
  | "ROLLBACK_COMPLETE"
  | "ROLLBACK_FAILED";

export const ResourceStatus = Schema.Literals([
  "CREATE_IN_PROGRESS",
  "CREATE_FAILED",
  "CREATE_COMPLETE",
  "DELETE_IN_PROGRESS",
  "DELETE_FAILED",
  "DELETE_COMPLETE",
  "DELETE_SKIPPED",
  "UPDATE_IN_PROGRESS",
  "UPDATE_FAILED",
  "UPDATE_COMPLETE",
  "IMPORT_FAILED",
  "IMPORT_COMPLETE",
  "IMPORT_IN_PROGRESS",
  "IMPORT_ROLLBACK_IN_PROGRESS",
  "IMPORT_ROLLBACK_FAILED",
  "IMPORT_ROLLBACK_COMPLETE",
  "EXPORT_FAILED",
  "EXPORT_COMPLETE",
  "EXPORT_IN_PROGRESS",
  "EXPORT_ROLLBACK_IN_PROGRESS",
  "EXPORT_ROLLBACK_FAILED",
  "EXPORT_ROLLBACK_COMPLETE",
  "UPDATE_ROLLBACK_IN_PROGRESS",
  "UPDATE_ROLLBACK_COMPLETE",
  "UPDATE_ROLLBACK_FAILED",
  "ROLLBACK_IN_PROGRESS",
  "ROLLBACK_COMPLETE",
  "ROLLBACK_FAILED",
]).annotate({ identifier: "ResourceStatus" });

export type HookStatus =
  | "HOOK_IN_PROGRESS"
  | "HOOK_COMPLETE_SUCCEEDED"
  | "HOOK_COMPLETE_FAILED"
  | "HOOK_FAILED";

export const HookStatus = Schema.Literals([
  "HOOK_IN_PROGRESS",
  "HOOK_COMPLETE_SUCCEEDED",
  "HOOK_COMPLETE_FAILED",
  "HOOK_FAILED",
]).annotate({ identifier: "HookStatus" });

export type DetailedStatus = "CONFIGURATION_COMPLETE" | "VALIDATION_FAILED";

export const DetailedStatus = Schema.Literals([
  "CONFIGURATION_COMPLETE",
  "VALIDATION_FAILED",
]).annotate({ identifier: "DetailedStatus" });

export type ValidationStatus = "FAILED" | "SKIPPED";

export const ValidationStatus = Schema.Literals(["FAILED", "SKIPPED"]).annotate(
  { identifier: "ValidationStatus" },
);

export type OperationEvent = {
  readonly EventId?: string;
  readonly StackId?: string;
  readonly OperationId?: string;
  readonly OperationType?: OperationType;
  readonly OperationStatus?: BeaconStackOperationStatus;
  readonly EventType?: EventType;
  readonly LogicalResourceId?: string;
  readonly PhysicalResourceId?: string;
  readonly ResourceType?: string;
  readonly Timestamp?: string;
  readonly StartTime?: string;
  readonly EndTime?: string;
  readonly ResourceStatus?: ResourceStatus;
  readonly ResourceStatusReason?: string;
  readonly ResourceProperties?: string;
  readonly ClientRequestToken?: string;
  readonly HookType?: string;
  readonly HookStatus?: HookStatus;
  readonly HookStatusReason?: string;
  readonly HookInvocationPoint?: HookInvocationPoint;
  readonly HookFailureMode?: HookFailureMode;
  readonly DetailedStatus?: DetailedStatus;
  readonly ValidationFailureMode?: HookFailureMode;
  readonly ValidationName?: string;
  readonly ValidationStatus?: ValidationStatus;
  readonly ValidationStatusReason?: string;
  readonly ValidationPath?: string;
};

export const OperationEvent = awsXmlStruct(
  Schema.Struct({
    EventId: Schema.optionalKey(Schema.String),
    StackId: Schema.optionalKey(Schema.String),
    OperationId: Schema.optionalKey(Schema.String),
    OperationType: Schema.optionalKey(OperationType),
    OperationStatus: Schema.optionalKey(BeaconStackOperationStatus),
    EventType: Schema.optionalKey(EventType),
    LogicalResourceId: Schema.optionalKey(Schema.String),
    PhysicalResourceId: Schema.optionalKey(Schema.String),
    ResourceType: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
    Timestamp: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    StartTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    EndTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    ResourceStatus: Schema.optionalKey(ResourceStatus),
    ResourceStatusReason: Schema.optionalKey(Schema.String),
    ResourceProperties: Schema.optionalKey(Schema.String),
    ClientRequestToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
          }),
        ),
    ),
    HookType: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
    HookStatus: Schema.optionalKey(HookStatus),
    HookStatusReason: Schema.optionalKey(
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
    HookInvocationPoint: Schema.optionalKey(HookInvocationPoint),
    HookFailureMode: Schema.optionalKey(HookFailureMode),
    DetailedStatus: Schema.optionalKey(DetailedStatus),
    ValidationFailureMode: Schema.optionalKey(HookFailureMode),
    ValidationName: Schema.optionalKey(Schema.String),
    ValidationStatus: Schema.optionalKey(ValidationStatus),
    ValidationStatusReason: Schema.optionalKey(Schema.String),
    ValidationPath: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "OperationEvent" }),
);

export type GeneratedTemplateResourceStatus =
  | "PENDING"
  | "IN_PROGRESS"
  | "FAILED"
  | "COMPLETE";

export const GeneratedTemplateResourceStatus = Schema.Literals([
  "PENDING",
  "IN_PROGRESS",
  "FAILED",
  "COMPLETE",
]).annotate({ identifier: "GeneratedTemplateResourceStatus" });

export type WarningType =
  | "MUTUALLY_EXCLUSIVE_PROPERTIES"
  | "UNSUPPORTED_PROPERTIES"
  | "MUTUALLY_EXCLUSIVE_TYPES"
  | "EXCLUDED_PROPERTIES"
  | "EXCLUDED_RESOURCES";

export const WarningType = Schema.Literals([
  "MUTUALLY_EXCLUSIVE_PROPERTIES",
  "UNSUPPORTED_PROPERTIES",
  "MUTUALLY_EXCLUSIVE_TYPES",
  "EXCLUDED_PROPERTIES",
  "EXCLUDED_RESOURCES",
]).annotate({ identifier: "WarningType" });

export type WarningProperty = {
  readonly PropertyPath?: string;
  readonly Required?: boolean;
  readonly Description?: string;
};

export const WarningProperty = awsXmlStruct(
  Schema.Struct({
    PropertyPath: Schema.optionalKey(Schema.String),
    Required: Schema.optionalKey(Schema.Boolean),
    Description: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "WarningProperty" }),
);

export type WarningDetail = {
  readonly Type?: WarningType;
  readonly Properties?: globalThis.ReadonlyArray<WarningProperty>;
};

export const WarningDetail = awsXmlStruct(
  Schema.Struct({
    Type: Schema.optionalKey(WarningType),
    Properties: Schema.optionalKey(
      awsXmlList(Schema.Array(WarningProperty), "member", true),
    ),
  }).annotate({ identifier: "WarningDetail" }),
);

export type ResourceDetail = {
  readonly ResourceType?: string;
  readonly LogicalResourceId?: string;
  readonly ResourceIdentifier?: ResourceIdentifierProperties;
  readonly ResourceStatus?: GeneratedTemplateResourceStatus;
  readonly ResourceStatusReason?: string;
  readonly Warnings?: globalThis.ReadonlyArray<WarningDetail>;
};

export const ResourceDetail = awsXmlStruct(
  Schema.Struct({
    ResourceType: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
    LogicalResourceId: Schema.optionalKey(Schema.String),
    ResourceIdentifier: Schema.optionalKey(
      awsXmlMap(ResourceIdentifierProperties, "key", "value", false, true),
    ),
    ResourceStatus: Schema.optionalKey(GeneratedTemplateResourceStatus),
    ResourceStatusReason: Schema.optionalKey(Schema.String),
    Warnings: Schema.optionalKey(
      awsXmlList(Schema.Array(WarningDetail), "member", true),
    ),
  }).annotate({ identifier: "ResourceDetail" }),
);

export type GeneratedTemplateStatus =
  | "CREATE_PENDING"
  | "UPDATE_PENDING"
  | "DELETE_PENDING"
  | "CREATE_IN_PROGRESS"
  | "UPDATE_IN_PROGRESS"
  | "DELETE_IN_PROGRESS"
  | "FAILED"
  | "COMPLETE";

export const GeneratedTemplateStatus = Schema.Literals([
  "CREATE_PENDING",
  "UPDATE_PENDING",
  "DELETE_PENDING",
  "CREATE_IN_PROGRESS",
  "UPDATE_IN_PROGRESS",
  "DELETE_IN_PROGRESS",
  "FAILED",
  "COMPLETE",
]).annotate({ identifier: "GeneratedTemplateStatus" });

export type TemplateProgress = {
  readonly ResourcesSucceeded?: number;
  readonly ResourcesFailed?: number;
  readonly ResourcesProcessing?: number;
  readonly ResourcesPending?: number;
};

export const TemplateProgress = awsXmlStruct(
  Schema.Struct({
    ResourcesSucceeded: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ResourcesFailed: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ResourcesProcessing: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ResourcesPending: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "TemplateProgress" }),
);

export type OrganizationStatus =
  | "ENABLED"
  | "DISABLED"
  | "DISABLED_PERMANENTLY";

export const OrganizationStatus = Schema.Literals([
  "ENABLED",
  "DISABLED",
  "DISABLED_PERMANENTLY",
]).annotate({ identifier: "OrganizationStatus" });

export type PublisherStatus = "VERIFIED" | "UNVERIFIED";

export const PublisherStatus = Schema.Literals([
  "VERIFIED",
  "UNVERIFIED",
]).annotate({ identifier: "PublisherStatus" });

export type IdentityProvider = "AWS_Marketplace" | "GitHub" | "Bitbucket";

export const IdentityProvider = Schema.Literals([
  "AWS_Marketplace",
  "GitHub",
  "Bitbucket",
]).annotate({ identifier: "IdentityProvider" });

export type ResourceScanStatus =
  | "IN_PROGRESS"
  | "FAILED"
  | "COMPLETE"
  | "EXPIRED";

export const ResourceScanStatus = Schema.Literals([
  "IN_PROGRESS",
  "FAILED",
  "COMPLETE",
  "EXPIRED",
]).annotate({ identifier: "ResourceScanStatus" });

export type ScanFilter = { readonly Types?: globalThis.ReadonlyArray<string> };

export const ScanFilter = awsXmlStruct(
  Schema.Struct({
    Types: Schema.optionalKey(
      awsXmlList(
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
          .check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
          )
          .check(
            Schema.isMaxLength(100).annotate({
              expected: "a value with a length of at most 100",
            }),
          ),
        "member",
        true,
      ),
    ),
  }).annotate({ identifier: "ScanFilter" }),
);

export type StackDriftDetectionStatus =
  | "DETECTION_IN_PROGRESS"
  | "DETECTION_FAILED"
  | "DETECTION_COMPLETE";

export const StackDriftDetectionStatus = Schema.Literals([
  "DETECTION_IN_PROGRESS",
  "DETECTION_FAILED",
  "DETECTION_COMPLETE",
]).annotate({ identifier: "StackDriftDetectionStatus" });

export type StackEvent = {
  readonly StackId: string;
  readonly EventId: string;
  readonly StackName: string;
  readonly OperationId?: string;
  readonly LogicalResourceId?: string;
  readonly PhysicalResourceId?: string;
  readonly ResourceType?: string;
  readonly Timestamp: string;
  readonly ResourceStatus?: ResourceStatus;
  readonly ResourceStatusReason?: string;
  readonly ResourceProperties?: string;
  readonly ClientRequestToken?: string;
  readonly HookType?: string;
  readonly HookStatus?: HookStatus;
  readonly HookStatusReason?: string;
  readonly HookInvocationPoint?: HookInvocationPoint;
  readonly HookInvocationId?: string;
  readonly HookFailureMode?: HookFailureMode;
  readonly DetailedStatus?: DetailedStatus;
};

export const StackEvent = Schema.Struct({
  StackId: Schema.String,
  EventId: Schema.String,
  StackName: Schema.String,
  OperationId: Schema.optionalKey(Schema.String),
  LogicalResourceId: Schema.optionalKey(Schema.String),
  PhysicalResourceId: Schema.optionalKey(Schema.String),
  ResourceType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  Timestamp: Schema.String.annotate({ format: "date-time" }),
  ResourceStatus: Schema.optionalKey(ResourceStatus),
  ResourceStatusReason: Schema.optionalKey(Schema.String),
  ResourceProperties: Schema.optionalKey(Schema.String),
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
        }),
      ),
  ),
  HookType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  HookStatus: Schema.optionalKey(HookStatus),
  HookStatusReason: Schema.optionalKey(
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
  HookInvocationPoint: Schema.optionalKey(HookInvocationPoint),
  HookInvocationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
        }),
      ),
  ),
  HookFailureMode: Schema.optionalKey(HookFailureMode),
  DetailedStatus: Schema.optionalKey(DetailedStatus),
}).annotate({ identifier: "StackEvent" });

export type StackInstanceStatus = "CURRENT" | "OUTDATED" | "INOPERABLE";

export const StackInstanceStatus = Schema.Literals([
  "CURRENT",
  "OUTDATED",
  "INOPERABLE",
]).annotate({ identifier: "StackInstanceStatus" });

export type StackInstanceDetailedStatus =
  | "PENDING"
  | "RUNNING"
  | "SUCCEEDED"
  | "FAILED"
  | "CANCELLED"
  | "INOPERABLE"
  | "SKIPPED_SUSPENDED_ACCOUNT"
  | "FAILED_IMPORT";

export const StackInstanceDetailedStatus = Schema.Literals([
  "PENDING",
  "RUNNING",
  "SUCCEEDED",
  "FAILED",
  "CANCELLED",
  "INOPERABLE",
  "SKIPPED_SUSPENDED_ACCOUNT",
  "FAILED_IMPORT",
]).annotate({ identifier: "StackInstanceDetailedStatus" });

export type StackInstanceComprehensiveStatus = {
  readonly DetailedStatus?: StackInstanceDetailedStatus;
};

export const StackInstanceComprehensiveStatus = awsXmlStruct(
  Schema.Struct({
    DetailedStatus: Schema.optionalKey(StackInstanceDetailedStatus),
  }).annotate({ identifier: "StackInstanceComprehensiveStatus" }),
);

export type StackInstance = {
  readonly StackSetId?: string;
  readonly Region?: string;
  readonly Account?: string;
  readonly StackId?: string;
  readonly ParameterOverrides?: globalThis.ReadonlyArray<Parameter>;
  readonly Status?: StackInstanceStatus;
  readonly StackInstanceStatus?: StackInstanceComprehensiveStatus;
  readonly StatusReason?: string;
  readonly OrganizationalUnitId?: string;
  readonly DriftStatus?: StackDriftStatus;
  readonly LastDriftCheckTimestamp?: string;
  readonly LastOperationId?: string;
};

export const StackInstance = awsXmlStruct(
  Schema.Struct({
    StackSetId: Schema.optionalKey(Schema.String),
    Region: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9-]{1,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9-]{1,128}$",
        }),
      ),
    ),
    Account: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]{12}$",
        }),
      ),
    ),
    StackId: Schema.optionalKey(Schema.String),
    ParameterOverrides: Schema.optionalKey(
      awsXmlList(Schema.Array(Parameter), "member", true),
    ),
    Status: Schema.optionalKey(StackInstanceStatus),
    StackInstanceStatus: Schema.optionalKey(StackInstanceComprehensiveStatus),
    StatusReason: Schema.optionalKey(Schema.String),
    OrganizationalUnitId: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(ou-[a-z0-9]{4,32}-[a-z0-9]{8,32}|r-[a-z0-9]{4,32})$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(ou-[a-z0-9]{4,32}-[a-z0-9]{8,32}|r-[a-z0-9]{4,32})$",
        }),
      ),
    ),
    DriftStatus: Schema.optionalKey(StackDriftStatus),
    LastDriftCheckTimestamp: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    LastOperationId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
          }),
        ),
    ),
  }).annotate({ identifier: "StackInstance" }),
);

export type StackRefactorExecutionStatus =
  | "UNAVAILABLE"
  | "AVAILABLE"
  | "OBSOLETE"
  | "EXECUTE_IN_PROGRESS"
  | "EXECUTE_COMPLETE"
  | "EXECUTE_FAILED"
  | "ROLLBACK_IN_PROGRESS"
  | "ROLLBACK_COMPLETE"
  | "ROLLBACK_FAILED";

export const StackRefactorExecutionStatus = Schema.Literals([
  "UNAVAILABLE",
  "AVAILABLE",
  "OBSOLETE",
  "EXECUTE_IN_PROGRESS",
  "EXECUTE_COMPLETE",
  "EXECUTE_FAILED",
  "ROLLBACK_IN_PROGRESS",
  "ROLLBACK_COMPLETE",
  "ROLLBACK_FAILED",
]).annotate({ identifier: "StackRefactorExecutionStatus" });

export type StackRefactorStatus =
  | "CREATE_IN_PROGRESS"
  | "CREATE_COMPLETE"
  | "CREATE_FAILED"
  | "DELETE_IN_PROGRESS"
  | "DELETE_COMPLETE"
  | "DELETE_FAILED";

export const StackRefactorStatus = Schema.Literals([
  "CREATE_IN_PROGRESS",
  "CREATE_COMPLETE",
  "CREATE_FAILED",
  "DELETE_IN_PROGRESS",
  "DELETE_COMPLETE",
  "DELETE_FAILED",
]).annotate({ identifier: "StackRefactorStatus" });

export type StackResourceDriftInformation = {
  readonly StackResourceDriftStatus: StackResourceDriftStatus;
  readonly LastCheckTimestamp?: string;
};

export const StackResourceDriftInformation = Schema.Struct({
  StackResourceDriftStatus: StackResourceDriftStatus,
  LastCheckTimestamp: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
}).annotate({ identifier: "StackResourceDriftInformation" });

export type StackResourceDetail = {
  readonly StackName?: string;
  readonly StackId?: string;
  readonly LogicalResourceId: string;
  readonly PhysicalResourceId?: string;
  readonly ResourceType: string;
  readonly LastUpdatedTimestamp: string;
  readonly ResourceStatus: ResourceStatus;
  readonly ResourceStatusReason?: string;
  readonly Description?: string;
  readonly Metadata?: string;
  readonly DriftInformation?: StackResourceDriftInformation;
  readonly ModuleInfo?: ModuleInfo;
};

export const StackResourceDetail = Schema.Struct({
  StackName: Schema.optionalKey(Schema.String),
  StackId: Schema.optionalKey(Schema.String),
  LogicalResourceId: Schema.String,
  PhysicalResourceId: Schema.optionalKey(Schema.String),
  ResourceType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  LastUpdatedTimestamp: Schema.String.annotate({ format: "date-time" }),
  ResourceStatus: ResourceStatus,
  ResourceStatusReason: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(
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
  Metadata: Schema.optionalKey(Schema.String),
  DriftInformation: Schema.optionalKey(StackResourceDriftInformation),
  ModuleInfo: Schema.optionalKey(ModuleInfo),
}).annotate({ identifier: "StackResourceDetail" });

export type PhysicalResourceIdContextKeyValuePair = {
  readonly Key: string;
  readonly Value: string;
};

export const PhysicalResourceIdContextKeyValuePair = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "PhysicalResourceIdContextKeyValuePair" });

export type DifferenceType = "ADD" | "REMOVE" | "NOT_EQUAL";

export const DifferenceType = Schema.Literals([
  "ADD",
  "REMOVE",
  "NOT_EQUAL",
]).annotate({ identifier: "DifferenceType" });

export type PropertyDifference = {
  readonly PropertyPath: string;
  readonly ExpectedValue: string;
  readonly ActualValue: string;
  readonly DifferenceType: DifferenceType;
};

export const PropertyDifference = Schema.Struct({
  PropertyPath: Schema.String,
  ExpectedValue: Schema.String,
  ActualValue: Schema.String,
  DifferenceType: DifferenceType,
}).annotate({ identifier: "PropertyDifference" });

export type StackResourceDrift = {
  readonly StackId: string;
  readonly LogicalResourceId: string;
  readonly PhysicalResourceId?: string;
  readonly PhysicalResourceIdContext?: globalThis.ReadonlyArray<PhysicalResourceIdContextKeyValuePair>;
  readonly ResourceType: string;
  readonly ExpectedProperties?: string;
  readonly ActualProperties?: string;
  readonly PropertyDifferences?: globalThis.ReadonlyArray<PropertyDifference>;
  readonly StackResourceDriftStatus: StackResourceDriftStatus;
  readonly Timestamp: string;
  readonly ModuleInfo?: ModuleInfo;
  readonly DriftStatusReason?: string;
};

export const StackResourceDrift = Schema.Struct({
  StackId: Schema.String,
  LogicalResourceId: Schema.String,
  PhysicalResourceId: Schema.optionalKey(Schema.String),
  PhysicalResourceIdContext: Schema.optionalKey(
    awsXmlList(
      Schema.Array(PhysicalResourceIdContextKeyValuePair)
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
      "member",
      true,
    ),
  ),
  ResourceType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  ExpectedProperties: Schema.optionalKey(Schema.String),
  ActualProperties: Schema.optionalKey(Schema.String),
  PropertyDifferences: Schema.optionalKey(
    awsXmlList(Schema.Array(PropertyDifference), "member", true),
  ),
  StackResourceDriftStatus: StackResourceDriftStatus,
  Timestamp: Schema.String.annotate({ format: "date-time" }),
  ModuleInfo: Schema.optionalKey(ModuleInfo),
  DriftStatusReason: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "StackResourceDrift" });

export type StackResource = {
  readonly StackName?: string;
  readonly StackId?: string;
  readonly LogicalResourceId: string;
  readonly PhysicalResourceId?: string;
  readonly ResourceType: string;
  readonly Timestamp: string;
  readonly ResourceStatus: ResourceStatus;
  readonly ResourceStatusReason?: string;
  readonly Description?: string;
  readonly DriftInformation?: StackResourceDriftInformation;
  readonly ModuleInfo?: ModuleInfo;
};

export const StackResource = Schema.Struct({
  StackName: Schema.optionalKey(Schema.String),
  StackId: Schema.optionalKey(Schema.String),
  LogicalResourceId: Schema.String,
  PhysicalResourceId: Schema.optionalKey(Schema.String),
  ResourceType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  Timestamp: Schema.String.annotate({ format: "date-time" }),
  ResourceStatus: ResourceStatus,
  ResourceStatusReason: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(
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
  DriftInformation: Schema.optionalKey(StackResourceDriftInformation),
  ModuleInfo: Schema.optionalKey(ModuleInfo),
}).annotate({ identifier: "StackResource" });

export type StackSetStatus = "ACTIVE" | "DELETED";

export const StackSetStatus = Schema.Literals(["ACTIVE", "DELETED"]).annotate({
  identifier: "StackSetStatus",
});

export type StackSetDriftStatus = "DRIFTED" | "IN_SYNC" | "NOT_CHECKED";

export const StackSetDriftStatus = Schema.Literals([
  "DRIFTED",
  "IN_SYNC",
  "NOT_CHECKED",
]).annotate({ identifier: "StackSetDriftStatus" });

export type StackSetDriftDetectionStatus =
  | "COMPLETED"
  | "FAILED"
  | "PARTIAL_SUCCESS"
  | "IN_PROGRESS"
  | "STOPPED";

export const StackSetDriftDetectionStatus = Schema.Literals([
  "COMPLETED",
  "FAILED",
  "PARTIAL_SUCCESS",
  "IN_PROGRESS",
  "STOPPED",
]).annotate({ identifier: "StackSetDriftDetectionStatus" });

export type StackSetDriftDetectionDetails = {
  readonly DriftStatus?: StackSetDriftStatus;
  readonly DriftDetectionStatus?: StackSetDriftDetectionStatus;
  readonly LastDriftCheckTimestamp?: string;
  readonly TotalStackInstancesCount?: number;
  readonly DriftedStackInstancesCount?: number;
  readonly InSyncStackInstancesCount?: number;
  readonly InProgressStackInstancesCount?: number;
  readonly FailedStackInstancesCount?: number;
};

export const StackSetDriftDetectionDetails = awsXmlStruct(
  Schema.Struct({
    DriftStatus: Schema.optionalKey(StackSetDriftStatus),
    DriftDetectionStatus: Schema.optionalKey(StackSetDriftDetectionStatus),
    LastDriftCheckTimestamp: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    TotalStackInstancesCount: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    DriftedStackInstancesCount: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    InSyncStackInstancesCount: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    InProgressStackInstancesCount: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    FailedStackInstancesCount: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "StackSetDriftDetectionDetails" }),
);

export type StackSet = {
  readonly StackSetName?: string;
  readonly StackSetId?: string;
  readonly Description?: string;
  readonly Status?: StackSetStatus;
  readonly TemplateBody?: string;
  readonly Parameters?: globalThis.ReadonlyArray<Parameter>;
  readonly Capabilities?: globalThis.ReadonlyArray<Capability>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly StackSetARN?: string;
  readonly AdministrationRoleARN?: string;
  readonly ExecutionRoleName?: string;
  readonly StackSetDriftDetectionDetails?: StackSetDriftDetectionDetails;
  readonly AutoDeployment?: AutoDeployment;
  readonly PermissionModel?: PermissionModels;
  readonly OrganizationalUnitIds?: globalThis.ReadonlyArray<string>;
  readonly ManagedExecution?: ManagedExecution;
  readonly Regions?: globalThis.ReadonlyArray<string>;
};

export const StackSet = awsXmlStruct(
  Schema.Struct({
    StackSetName: Schema.optionalKey(Schema.String),
    StackSetId: Schema.optionalKey(Schema.String),
    Description: Schema.optionalKey(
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
    Status: Schema.optionalKey(StackSetStatus),
    TemplateBody: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    Parameters: Schema.optionalKey(
      awsXmlList(Schema.Array(Parameter), "member", true),
    ),
    Capabilities: Schema.optionalKey(
      awsXmlList(Schema.Array(Capability), "member", true),
    ),
    Tags: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Tag)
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
        "member",
        true,
      ),
    ),
    StackSetARN: Schema.optionalKey(Schema.String),
    AdministrationRoleARN: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    ExecutionRoleName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z_0-9+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z_0-9+=,.@-]+$",
          }),
        ),
    ),
    StackSetDriftDetectionDetails: Schema.optionalKey(
      StackSetDriftDetectionDetails,
    ),
    AutoDeployment: Schema.optionalKey(AutoDeployment),
    PermissionModel: Schema.optionalKey(PermissionModels),
    OrganizationalUnitIds: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^(ou-[a-z0-9]{4,32}-[a-z0-9]{8,32}|r-[a-z0-9]{4,32})$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^(ou-[a-z0-9]{4,32}-[a-z0-9]{8,32}|r-[a-z0-9]{4,32})$",
            }),
          ),
        ),
        "member",
        true,
      ),
    ),
    ManagedExecution: Schema.optionalKey(ManagedExecution),
    Regions: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isPattern(
              new globalThis.RegExp("^[a-zA-Z0-9-]{1,128}$", "u"),
            ).annotate({
              expected: "a string matching the RegExp ^[a-zA-Z0-9-]{1,128}$",
            }),
          ),
        ),
        "member",
        true,
      ),
    ),
  }).annotate({ identifier: "StackSet" }),
);

export type StackSetOperationAction =
  | "CREATE"
  | "UPDATE"
  | "DELETE"
  | "DETECT_DRIFT";

export const StackSetOperationAction = Schema.Literals([
  "CREATE",
  "UPDATE",
  "DELETE",
  "DETECT_DRIFT",
]).annotate({ identifier: "StackSetOperationAction" });

export type StackSetOperationStatus =
  | "RUNNING"
  | "SUCCEEDED"
  | "FAILED"
  | "STOPPING"
  | "STOPPED"
  | "QUEUED";

export const StackSetOperationStatus = Schema.Literals([
  "RUNNING",
  "SUCCEEDED",
  "FAILED",
  "STOPPING",
  "STOPPED",
  "QUEUED",
]).annotate({ identifier: "StackSetOperationStatus" });

export type StackSetOperationStatusDetails = {
  readonly FailedStackInstancesCount?: number;
};

export const StackSetOperationStatusDetails = awsXmlStruct(
  Schema.Struct({
    FailedStackInstancesCount: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "StackSetOperationStatusDetails" }),
);

export type StackSetOperation = {
  readonly OperationId?: string;
  readonly StackSetId?: string;
  readonly Action?: StackSetOperationAction;
  readonly Status?: StackSetOperationStatus;
  readonly OperationPreferences?: StackSetOperationPreferences;
  readonly RetainStacks?: boolean;
  readonly AdministrationRoleARN?: string;
  readonly ExecutionRoleName?: string;
  readonly CreationTimestamp?: string;
  readonly EndTimestamp?: string;
  readonly DeploymentTargets?: DeploymentTargets;
  readonly StackSetDriftDetectionDetails?: StackSetDriftDetectionDetails;
  readonly StatusReason?: string;
  readonly StatusDetails?: StackSetOperationStatusDetails;
};

export const StackSetOperation = awsXmlStruct(
  Schema.Struct({
    OperationId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
          }),
        ),
    ),
    StackSetId: Schema.optionalKey(Schema.String),
    Action: Schema.optionalKey(StackSetOperationAction),
    Status: Schema.optionalKey(StackSetOperationStatus),
    OperationPreferences: Schema.optionalKey(StackSetOperationPreferences),
    RetainStacks: Schema.optionalKey(Schema.Boolean),
    AdministrationRoleARN: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    ExecutionRoleName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z_0-9+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z_0-9+=,.@-]+$",
          }),
        ),
    ),
    CreationTimestamp: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    EndTimestamp: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    DeploymentTargets: Schema.optionalKey(DeploymentTargets),
    StackSetDriftDetectionDetails: Schema.optionalKey(
      StackSetDriftDetectionDetails,
    ),
    StatusReason: Schema.optionalKey(Schema.String),
    StatusDetails: Schema.optionalKey(StackSetOperationStatusDetails),
  }).annotate({ identifier: "StackSetOperation" }),
);

export type StackStatus =
  | "CREATE_IN_PROGRESS"
  | "CREATE_FAILED"
  | "CREATE_COMPLETE"
  | "ROLLBACK_IN_PROGRESS"
  | "ROLLBACK_FAILED"
  | "ROLLBACK_COMPLETE"
  | "DELETE_IN_PROGRESS"
  | "DELETE_FAILED"
  | "DELETE_COMPLETE"
  | "UPDATE_IN_PROGRESS"
  | "UPDATE_COMPLETE_CLEANUP_IN_PROGRESS"
  | "UPDATE_COMPLETE"
  | "UPDATE_FAILED"
  | "UPDATE_ROLLBACK_IN_PROGRESS"
  | "UPDATE_ROLLBACK_FAILED"
  | "UPDATE_ROLLBACK_COMPLETE_CLEANUP_IN_PROGRESS"
  | "UPDATE_ROLLBACK_COMPLETE"
  | "REVIEW_IN_PROGRESS"
  | "IMPORT_IN_PROGRESS"
  | "IMPORT_COMPLETE"
  | "IMPORT_ROLLBACK_IN_PROGRESS"
  | "IMPORT_ROLLBACK_FAILED"
  | "IMPORT_ROLLBACK_COMPLETE";

export const StackStatus = Schema.Literals([
  "CREATE_IN_PROGRESS",
  "CREATE_FAILED",
  "CREATE_COMPLETE",
  "ROLLBACK_IN_PROGRESS",
  "ROLLBACK_FAILED",
  "ROLLBACK_COMPLETE",
  "DELETE_IN_PROGRESS",
  "DELETE_FAILED",
  "DELETE_COMPLETE",
  "UPDATE_IN_PROGRESS",
  "UPDATE_COMPLETE_CLEANUP_IN_PROGRESS",
  "UPDATE_COMPLETE",
  "UPDATE_FAILED",
  "UPDATE_ROLLBACK_IN_PROGRESS",
  "UPDATE_ROLLBACK_FAILED",
  "UPDATE_ROLLBACK_COMPLETE_CLEANUP_IN_PROGRESS",
  "UPDATE_ROLLBACK_COMPLETE",
  "REVIEW_IN_PROGRESS",
  "IMPORT_IN_PROGRESS",
  "IMPORT_COMPLETE",
  "IMPORT_ROLLBACK_IN_PROGRESS",
  "IMPORT_ROLLBACK_FAILED",
  "IMPORT_ROLLBACK_COMPLETE",
]).annotate({ identifier: "StackStatus" });

export type Output = {
  readonly OutputKey?: string;
  readonly OutputValue?: string;
  readonly Description?: string;
  readonly ExportName?: string;
};

export const Output = awsXmlStruct(
  Schema.Struct({
    OutputKey: Schema.optionalKey(Schema.String),
    OutputValue: Schema.optionalKey(Schema.String),
    Description: Schema.optionalKey(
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
    ExportName: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Output" }),
);

export type StackDriftInformation = {
  readonly StackDriftStatus: StackDriftStatus;
  readonly LastCheckTimestamp?: string;
};

export const StackDriftInformation = Schema.Struct({
  StackDriftStatus: StackDriftStatus,
  LastCheckTimestamp: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
}).annotate({ identifier: "StackDriftInformation" });

export type OperationEntry = {
  readonly OperationType?: OperationType;
  readonly OperationId?: string;
};

export const OperationEntry = awsXmlStruct(
  Schema.Struct({
    OperationType: Schema.optionalKey(OperationType),
    OperationId: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "OperationEntry" }),
);

export type Stack = {
  readonly StackId?: string;
  readonly StackName: string;
  readonly ChangeSetId?: string;
  readonly Description?: string;
  readonly Parameters?: globalThis.ReadonlyArray<Parameter>;
  readonly CreationTime: string;
  readonly DeletionTime?: string;
  readonly LastUpdatedTime?: string;
  readonly RollbackConfiguration?: RollbackConfiguration;
  readonly StackStatus: StackStatus;
  readonly StackStatusReason?: string;
  readonly DisableRollback?: boolean;
  readonly DeploymentConfig?: DeploymentConfig;
  readonly NotificationARNs?: globalThis.ReadonlyArray<string>;
  readonly TimeoutInMinutes?: number;
  readonly Capabilities?: globalThis.ReadonlyArray<Capability>;
  readonly Outputs?: globalThis.ReadonlyArray<Output>;
  readonly RoleARN?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly EnableTerminationProtection?: boolean;
  readonly ParentId?: string;
  readonly RootId?: string;
  readonly DriftInformation?: StackDriftInformation;
  readonly RetainExceptOnCreate?: boolean;
  readonly DeletionMode?: DeletionMode;
  readonly DetailedStatus?: DetailedStatus;
  readonly LastOperations?: globalThis.ReadonlyArray<OperationEntry>;
};

export const Stack = Schema.Struct({
  StackId: Schema.optionalKey(Schema.String),
  StackName: Schema.String,
  ChangeSetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isPattern(
        new globalThis.RegExp("^arn:[-a-zA-Z0-9:/]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^arn:[-a-zA-Z0-9:/]*$",
      }),
    ),
  ),
  Description: Schema.optionalKey(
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
  Parameters: Schema.optionalKey(
    awsXmlList(Schema.Array(Parameter), "member", true),
  ),
  CreationTime: Schema.String.annotate({ format: "date-time" }),
  DeletionTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  RollbackConfiguration: Schema.optionalKey(RollbackConfiguration),
  StackStatus: StackStatus,
  StackStatusReason: Schema.optionalKey(Schema.String),
  DisableRollback: Schema.optionalKey(Schema.Boolean),
  DeploymentConfig: Schema.optionalKey(DeploymentConfig),
  NotificationARNs: Schema.optionalKey(
    awsXmlList(
      Schema.Array(Schema.String)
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
      "member",
      true,
    ),
  ),
  TimeoutInMinutes: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  ),
  Capabilities: Schema.optionalKey(
    awsXmlList(Schema.Array(Capability), "member", true),
  ),
  Outputs: Schema.optionalKey(awsXmlList(Schema.Array(Output), "member", true)),
  RoleARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Tags: Schema.optionalKey(
    awsXmlList(
      Schema.Array(Tag)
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
      "member",
      true,
    ),
  ),
  EnableTerminationProtection: Schema.optionalKey(Schema.Boolean),
  ParentId: Schema.optionalKey(Schema.String),
  RootId: Schema.optionalKey(Schema.String),
  DriftInformation: Schema.optionalKey(StackDriftInformation),
  RetainExceptOnCreate: Schema.optionalKey(Schema.Boolean),
  DeletionMode: Schema.optionalKey(DeletionMode),
  DetailedStatus: Schema.optionalKey(DetailedStatus),
  LastOperations: Schema.optionalKey(
    awsXmlList(Schema.Array(OperationEntry), "member", true),
  ),
}).annotate({ identifier: "Stack" });

export type TypeTestsStatus =
  | "PASSED"
  | "FAILED"
  | "IN_PROGRESS"
  | "NOT_TESTED";

export const TypeTestsStatus = Schema.Literals([
  "PASSED",
  "FAILED",
  "IN_PROGRESS",
  "NOT_TESTED",
]).annotate({ identifier: "TypeTestsStatus" });

export type ProvisioningType =
  | "NON_PROVISIONABLE"
  | "IMMUTABLE"
  | "FULLY_MUTABLE";

export const ProvisioningType = Schema.Literals([
  "NON_PROVISIONABLE",
  "IMMUTABLE",
  "FULLY_MUTABLE",
]).annotate({ identifier: "ProvisioningType" });

export type DeprecatedStatus = "LIVE" | "DEPRECATED";

export const DeprecatedStatus = Schema.Literals([
  "LIVE",
  "DEPRECATED",
]).annotate({ identifier: "DeprecatedStatus" });

export type RequiredActivatedType = {
  readonly TypeNameAlias?: string;
  readonly OriginalTypeName?: string;
  readonly PublisherId?: string;
  readonly SupportedMajorVersions?: globalThis.ReadonlyArray<number>;
};

export const RequiredActivatedType = awsXmlStruct(
  Schema.Struct({
    TypeNameAlias: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(204).annotate({
            expected: "a string with at most 204 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
          }),
        ),
    ),
    OriginalTypeName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(204).annotate({
            expected: "a string with at most 204 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
          }),
        ),
    ),
    PublisherId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(40).annotate({
            expected: "a string with at most 40 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-zA-Z]{12,40}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[0-9a-zA-Z]{12,40}$",
          }),
        ),
    ),
    SupportedMajorVersions: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.Finite.check(
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ).check(
            Schema.isLessThanOrEqualTo(65535).annotate({
              expected: "a value less than or equal to 65535",
            }),
          ),
        ),
        "member",
        true,
      ),
    ),
  }).annotate({ identifier: "RequiredActivatedType" }),
);

export type Visibility = "PUBLIC" | "PRIVATE";

export const Visibility = Schema.Literals(["PUBLIC", "PRIVATE"]).annotate({
  identifier: "Visibility",
});

export type RegistrationStatus = "COMPLETE" | "IN_PROGRESS" | "FAILED";

export const RegistrationStatus = Schema.Literals([
  "COMPLETE",
  "IN_PROGRESS",
  "FAILED",
]).annotate({ identifier: "RegistrationStatus" });

export type TemplateFormat = "JSON" | "YAML";

export const TemplateFormat = Schema.Literals(["JSON", "YAML"]).annotate({
  identifier: "TemplateFormat",
});

export type HookTargetAction = "CREATE" | "UPDATE" | "DELETE" | "IMPORT";

export const HookTargetAction = Schema.Literals([
  "CREATE",
  "UPDATE",
  "DELETE",
  "IMPORT",
]).annotate({ identifier: "HookTargetAction" });

export type HookTarget = {
  readonly TargetType: HookTargetType;
  readonly TargetTypeName: string;
  readonly TargetId: string;
  readonly Action: HookTargetAction;
};

export const HookTarget = Schema.Struct({
  TargetType: HookTargetType,
  TargetTypeName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-zA-Z0-9]{2,64}::[a-zA-Z0-9]{2,64}::[a-zA-Z0-9]{2,64}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-zA-Z0-9]{2,64}::[a-zA-Z0-9]{2,64}::[a-zA-Z0-9]{2,64}$",
      }),
    ),
  TargetId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[^_]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[^_]*$",
      }),
    ),
  Action: HookTargetAction,
}).annotate({ identifier: "HookTarget" });

export type AnnotationStatus = "PASSED" | "FAILED" | "SKIPPED";

export const AnnotationStatus = Schema.Literals([
  "PASSED",
  "FAILED",
  "SKIPPED",
]).annotate({ identifier: "AnnotationStatus" });

export type AnnotationSeverityLevel =
  | "INFORMATIONAL"
  | "LOW"
  | "MEDIUM"
  | "HIGH"
  | "CRITICAL";

export const AnnotationSeverityLevel = Schema.Literals([
  "INFORMATIONAL",
  "LOW",
  "MEDIUM",
  "HIGH",
  "CRITICAL",
]).annotate({ identifier: "AnnotationSeverityLevel" });

export type Annotation = {
  readonly AnnotationName?: string;
  readonly Status?: AnnotationStatus;
  readonly StatusMessage?: string;
  readonly RemediationMessage?: string;
  readonly RemediationLink?: string;
  readonly SeverityLevel?: AnnotationSeverityLevel;
};

export const Annotation = awsXmlStruct(
  Schema.Struct({
    AnnotationName: Schema.optionalKey(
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
    Status: Schema.optionalKey(AnnotationStatus),
    StatusMessage: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(16384).annotate({
          expected: "a string with at most 16384 code points",
        }),
      ),
    ),
    RemediationMessage: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(16384).annotate({
          expected: "a string with at most 16384 code points",
        }),
      ),
    ),
    RemediationLink: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(5120).annotate({
          expected: "a string with at most 5120 code points",
        }),
      ),
    ),
    SeverityLevel: Schema.optionalKey(AnnotationSeverityLevel),
  }).annotate({ identifier: "Annotation" }),
);

export type TemplateStage = "Original" | "Processed";

export const TemplateStage = Schema.Literals([
  "Original",
  "Processed",
]).annotate({ identifier: "TemplateStage" });

export type TemplateSummaryConfig = {
  readonly TreatUnrecognizedResourceTypesAsWarnings?: boolean;
};

export const TemplateSummaryConfig = awsXmlStruct(
  Schema.Struct({
    TreatUnrecognizedResourceTypesAsWarnings: Schema.optionalKey(
      Schema.Boolean,
    ),
  }).annotate({ identifier: "TemplateSummaryConfig" }),
);

export type ParameterConstraints = {
  readonly AllowedValues?: globalThis.ReadonlyArray<string>;
};

export const ParameterConstraints = awsXmlStruct(
  Schema.Struct({
    AllowedValues: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
  }).annotate({ identifier: "ParameterConstraints" }),
);

export type ParameterDeclaration = {
  readonly ParameterKey?: string;
  readonly DefaultValue?: string;
  readonly ParameterType?: string;
  readonly NoEcho?: boolean;
  readonly Description?: string;
  readonly ParameterConstraints?: ParameterConstraints;
};

export const ParameterDeclaration = awsXmlStruct(
  Schema.Struct({
    ParameterKey: Schema.optionalKey(Schema.String),
    DefaultValue: Schema.optionalKey(Schema.String),
    ParameterType: Schema.optionalKey(Schema.String),
    NoEcho: Schema.optionalKey(Schema.Boolean),
    Description: Schema.optionalKey(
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
    ParameterConstraints: Schema.optionalKey(ParameterConstraints),
  }).annotate({ identifier: "ParameterDeclaration" }),
);

export type ResourceIdentifierSummary = {
  readonly ResourceType?: string;
  readonly LogicalResourceIds?: globalThis.ReadonlyArray<string>;
  readonly ResourceIdentifiers?: globalThis.ReadonlyArray<string>;
};

export const ResourceIdentifierSummary = awsXmlStruct(
  Schema.Struct({
    ResourceType: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
    LogicalResourceIds: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Schema.String)
          .check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          )
          .check(
            Schema.isMaxLength(200).annotate({
              expected: "a value with a length of at most 200",
            }),
          ),
        "member",
        true,
      ),
    ),
    ResourceIdentifiers: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          ).check(
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
          ),
        ),
        "member",
        true,
      ),
    ),
  }).annotate({ identifier: "ResourceIdentifierSummary" }),
);

export type Warnings = {
  readonly UnrecognizedResourceTypes?: globalThis.ReadonlyArray<string>;
};

export const Warnings = awsXmlStruct(
  Schema.Struct({
    UnrecognizedResourceTypes: Schema.optionalKey(
      awsXmlList(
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
        ),
        "member",
        true,
      ),
    ),
  }).annotate({ identifier: "Warnings" }),
);

export type ChangeSetSummary = {
  readonly StackId?: string;
  readonly StackName?: string;
  readonly ChangeSetId?: string;
  readonly ChangeSetName?: string;
  readonly ExecutionStatus?: ExecutionStatus;
  readonly Status?: ChangeSetStatus;
  readonly StatusReason?: string;
  readonly CreationTime?: string;
  readonly Description?: string;
  readonly IncludeNestedStacks?: boolean;
  readonly ParentChangeSetId?: string;
  readonly RootChangeSetId?: string;
  readonly ImportExistingResources?: boolean;
};

export const ChangeSetSummary = awsXmlStruct(
  Schema.Struct({
    StackId: Schema.optionalKey(Schema.String),
    StackName: Schema.optionalKey(Schema.String),
    ChangeSetId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isPattern(
          new globalThis.RegExp("^arn:[-a-zA-Z0-9:/]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^arn:[-a-zA-Z0-9:/]*$",
        }),
      ),
    ),
    ChangeSetName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*$",
          }),
        ),
    ),
    ExecutionStatus: Schema.optionalKey(ExecutionStatus),
    Status: Schema.optionalKey(ChangeSetStatus),
    StatusReason: Schema.optionalKey(Schema.String),
    CreationTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Description: Schema.optionalKey(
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
    IncludeNestedStacks: Schema.optionalKey(Schema.Boolean),
    ParentChangeSetId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isPattern(
          new globalThis.RegExp("^arn:[-a-zA-Z0-9:/]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^arn:[-a-zA-Z0-9:/]*$",
        }),
      ),
    ),
    RootChangeSetId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isPattern(
          new globalThis.RegExp("^arn:[-a-zA-Z0-9:/]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^arn:[-a-zA-Z0-9:/]*$",
        }),
      ),
    ),
    ImportExistingResources: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "ChangeSetSummary" }),
);

export type Export = {
  readonly ExportingStackId?: string;
  readonly Name?: string;
  readonly Value?: string;
};

export const Export = awsXmlStruct(
  Schema.Struct({
    ExportingStackId: Schema.optionalKey(Schema.String),
    Name: Schema.optionalKey(Schema.String),
    Value: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Export" }),
);

export type TemplateSummary = {
  readonly GeneratedTemplateId?: string;
  readonly GeneratedTemplateName?: string;
  readonly Status?: GeneratedTemplateStatus;
  readonly StatusReason?: string;
  readonly CreationTime?: string;
  readonly LastUpdatedTime?: string;
  readonly NumberOfResources?: number;
};

export const TemplateSummary = awsXmlStruct(
  Schema.Struct({
    GeneratedTemplateId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
    GeneratedTemplateName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ),
    Status: Schema.optionalKey(GeneratedTemplateStatus),
    StatusReason: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
    CreationTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    LastUpdatedTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    NumberOfResources: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "TemplateSummary" }),
);

export type ListHookResultsTargetType =
  | "CHANGE_SET"
  | "STACK"
  | "RESOURCE"
  | "CLOUD_CONTROL";

export const ListHookResultsTargetType = Schema.Literals([
  "CHANGE_SET",
  "STACK",
  "RESOURCE",
  "CLOUD_CONTROL",
]).annotate({ identifier: "ListHookResultsTargetType" });

export type HookResultSummary = {
  readonly HookResultId?: string;
  readonly InvocationPoint?: HookInvocationPoint;
  readonly FailureMode?: HookFailureMode;
  readonly TypeName?: string;
  readonly TypeVersionId?: string;
  readonly TypeConfigurationVersionId?: string;
  readonly Status?: HookStatus;
  readonly HookStatusReason?: string;
  readonly InvokedAt?: string;
  readonly TargetType?: ListHookResultsTargetType;
  readonly TargetId?: string;
  readonly TypeArn?: string;
  readonly HookExecutionTarget?: string;
};

export const HookResultSummary = awsXmlStruct(
  Schema.Struct({
    HookResultId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(36).annotate({
          expected: "a string with at least 36 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(36).annotate({
            expected: "a string with at most 36 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
          }),
        ),
    ),
    InvocationPoint: Schema.optionalKey(HookInvocationPoint),
    FailureMode: Schema.optionalKey(HookFailureMode),
    TypeName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(196).annotate({
          expected: "a string with at most 196 code points",
        }),
      ),
    ),
    TypeVersionId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z0-9-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z0-9-]+$",
          }),
        ),
    ),
    TypeConfigurationVersionId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z0-9-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z0-9-]+$",
          }),
        ),
    ),
    Status: Schema.optionalKey(HookStatus),
    HookStatusReason: Schema.optionalKey(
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
    InvokedAt: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    TargetType: Schema.optionalKey(ListHookResultsTargetType),
    TargetId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:/]*|^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:/]*|^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
          }),
        ),
    ),
    TypeArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/hook\\/[A-Za-z0-9-]+\\/?$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/hook\\/[A-Za-z0-9-]+\\/?$",
          }),
        ),
    ),
    HookExecutionTarget: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:/]*|^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:/]*|^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
          }),
        ),
    ),
  }).annotate({ identifier: "HookResultSummary" }),
);

export type JazzResourceIdentifierProperties = { readonly [x: string]: string };

export const JazzResourceIdentifierProperties = Schema.Record(
  Schema.String,
  Schema.String,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "JazzResourceIdentifierProperties",
  }),
);

export type ScannedResourceIdentifier = {
  readonly ResourceType: string;
  readonly ResourceIdentifier: JazzResourceIdentifierProperties;
};

export const ScannedResourceIdentifier = Schema.Struct({
  ResourceType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  ResourceIdentifier: awsXmlMap(
    JazzResourceIdentifierProperties,
    "key",
    "value",
    false,
    true,
  ),
}).annotate({ identifier: "ScannedResourceIdentifier" });

export type ScannedResource = {
  readonly ResourceType?: string;
  readonly ResourceIdentifier?: JazzResourceIdentifierProperties;
  readonly ManagedByStack?: boolean;
};

export const ScannedResource = awsXmlStruct(
  Schema.Struct({
    ResourceType: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
    ResourceIdentifier: Schema.optionalKey(
      awsXmlMap(JazzResourceIdentifierProperties, "key", "value", false, true),
    ),
    ManagedByStack: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "ScannedResource" }),
);

export type ScanType = "FULL" | "PARTIAL";

export const ScanType = Schema.Literals(["FULL", "PARTIAL"]).annotate({
  identifier: "ScanType",
});

export type ResourceScanSummary = {
  readonly ResourceScanId?: string;
  readonly Status?: ResourceScanStatus;
  readonly StatusReason?: string;
  readonly StartTime?: string;
  readonly EndTime?: string;
  readonly PercentageCompleted?: number;
  readonly ScanType?: ScanType;
};

export const ResourceScanSummary = awsXmlStruct(
  Schema.Struct({
    ResourceScanId: Schema.optionalKey(Schema.String),
    Status: Schema.optionalKey(ResourceScanStatus),
    StatusReason: Schema.optionalKey(Schema.String),
    StartTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    EndTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    PercentageCompleted: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ScanType: Schema.optionalKey(ScanType),
  }).annotate({ identifier: "ResourceScanSummary" }),
);

export type StackInstanceResourceDriftsSummary = {
  readonly StackId: string;
  readonly LogicalResourceId: string;
  readonly PhysicalResourceId?: string;
  readonly PhysicalResourceIdContext?: globalThis.ReadonlyArray<PhysicalResourceIdContextKeyValuePair>;
  readonly ResourceType: string;
  readonly PropertyDifferences?: globalThis.ReadonlyArray<PropertyDifference>;
  readonly StackResourceDriftStatus: StackResourceDriftStatus;
  readonly Timestamp: string;
};

export const StackInstanceResourceDriftsSummary = Schema.Struct({
  StackId: Schema.String,
  LogicalResourceId: Schema.String,
  PhysicalResourceId: Schema.optionalKey(Schema.String),
  PhysicalResourceIdContext: Schema.optionalKey(
    awsXmlList(
      Schema.Array(PhysicalResourceIdContextKeyValuePair)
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
      "member",
      true,
    ),
  ),
  ResourceType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  PropertyDifferences: Schema.optionalKey(
    awsXmlList(Schema.Array(PropertyDifference), "member", true),
  ),
  StackResourceDriftStatus: StackResourceDriftStatus,
  Timestamp: Schema.String.annotate({ format: "date-time" }),
}).annotate({ identifier: "StackInstanceResourceDriftsSummary" });

export type StackInstanceFilterName =
  | "DETAILED_STATUS"
  | "LAST_OPERATION_ID"
  | "DRIFT_STATUS";

export const StackInstanceFilterName = Schema.Literals([
  "DETAILED_STATUS",
  "LAST_OPERATION_ID",
  "DRIFT_STATUS",
]).annotate({ identifier: "StackInstanceFilterName" });

export type StackInstanceFilter = {
  readonly Name?: StackInstanceFilterName;
  readonly Values?: string;
};

export const StackInstanceFilter = awsXmlStruct(
  Schema.Struct({
    Name: Schema.optionalKey(StackInstanceFilterName),
    Values: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^\\S{1,128}$", "u")).annotate(
            { expected: "a string matching the RegExp ^\\S{1,128}$" },
          ),
        ),
    ),
  }).annotate({ identifier: "StackInstanceFilter" }),
);

export type StackInstanceSummary = {
  readonly StackSetId?: string;
  readonly Region?: string;
  readonly Account?: string;
  readonly StackId?: string;
  readonly Status?: StackInstanceStatus;
  readonly StatusReason?: string;
  readonly StackInstanceStatus?: StackInstanceComprehensiveStatus;
  readonly OrganizationalUnitId?: string;
  readonly DriftStatus?: StackDriftStatus;
  readonly LastDriftCheckTimestamp?: string;
  readonly LastOperationId?: string;
};

export const StackInstanceSummary = awsXmlStruct(
  Schema.Struct({
    StackSetId: Schema.optionalKey(Schema.String),
    Region: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9-]{1,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9-]{1,128}$",
        }),
      ),
    ),
    Account: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]{12}$",
        }),
      ),
    ),
    StackId: Schema.optionalKey(Schema.String),
    Status: Schema.optionalKey(StackInstanceStatus),
    StatusReason: Schema.optionalKey(Schema.String),
    StackInstanceStatus: Schema.optionalKey(StackInstanceComprehensiveStatus),
    OrganizationalUnitId: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(ou-[a-z0-9]{4,32}-[a-z0-9]{8,32}|r-[a-z0-9]{4,32})$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(ou-[a-z0-9]{4,32}-[a-z0-9]{8,32}|r-[a-z0-9]{4,32})$",
        }),
      ),
    ),
    DriftStatus: Schema.optionalKey(StackDriftStatus),
    LastDriftCheckTimestamp: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    LastOperationId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
          }),
        ),
    ),
  }).annotate({ identifier: "StackInstanceSummary" }),
);

export type StackRefactorActionType = "MOVE" | "CREATE";

export const StackRefactorActionType = Schema.Literals([
  "MOVE",
  "CREATE",
]).annotate({ identifier: "StackRefactorActionType" });

export type StackRefactorActionEntity = "RESOURCE" | "STACK";

export const StackRefactorActionEntity = Schema.Literals([
  "RESOURCE",
  "STACK",
]).annotate({ identifier: "StackRefactorActionEntity" });

export type StackRefactorDetection = "AUTO" | "MANUAL";

export const StackRefactorDetection = Schema.Literals([
  "AUTO",
  "MANUAL",
]).annotate({ identifier: "StackRefactorDetection" });

export type StackRefactorAction = {
  readonly Action?: StackRefactorActionType;
  readonly Entity?: StackRefactorActionEntity;
  readonly PhysicalResourceId?: string;
  readonly ResourceIdentifier?: string;
  readonly Description?: string;
  readonly Detection?: StackRefactorDetection;
  readonly DetectionReason?: string;
  readonly TagResources?: globalThis.ReadonlyArray<Tag>;
  readonly UntagResources?: globalThis.ReadonlyArray<string>;
  readonly ResourceMapping?: ResourceMapping;
};

export const StackRefactorAction = awsXmlStruct(
  Schema.Struct({
    Action: Schema.optionalKey(StackRefactorActionType),
    Entity: Schema.optionalKey(StackRefactorActionEntity),
    PhysicalResourceId: Schema.optionalKey(Schema.String),
    ResourceIdentifier: Schema.optionalKey(Schema.String),
    Description: Schema.optionalKey(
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
    Detection: Schema.optionalKey(StackRefactorDetection),
    DetectionReason: Schema.optionalKey(Schema.String),
    TagResources: Schema.optionalKey(
      awsXmlList(Schema.Array(Tag), "member", true),
    ),
    UntagResources: Schema.optionalKey(
      awsXmlList(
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
        ),
        "member",
        true,
      ),
    ),
    ResourceMapping: Schema.optionalKey(ResourceMapping),
  }).annotate({ identifier: "StackRefactorAction" }),
);

export type StackRefactorSummary = {
  readonly StackRefactorId?: string;
  readonly Description?: string;
  readonly ExecutionStatus?: StackRefactorExecutionStatus;
  readonly ExecutionStatusReason?: string;
  readonly Status?: StackRefactorStatus;
  readonly StatusReason?: string;
};

export const StackRefactorSummary = awsXmlStruct(
  Schema.Struct({
    StackRefactorId: Schema.optionalKey(Schema.String),
    Description: Schema.optionalKey(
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
    ExecutionStatus: Schema.optionalKey(StackRefactorExecutionStatus),
    ExecutionStatusReason: Schema.optionalKey(Schema.String),
    Status: Schema.optionalKey(StackRefactorStatus),
    StatusReason: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "StackRefactorSummary" }),
);

export type StackResourceDriftInformationSummary = {
  readonly StackResourceDriftStatus: StackResourceDriftStatus;
  readonly LastCheckTimestamp?: string;
};

export const StackResourceDriftInformationSummary = Schema.Struct({
  StackResourceDriftStatus: StackResourceDriftStatus,
  LastCheckTimestamp: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
}).annotate({ identifier: "StackResourceDriftInformationSummary" });

export type StackResourceSummary = {
  readonly LogicalResourceId: string;
  readonly PhysicalResourceId?: string;
  readonly ResourceType: string;
  readonly LastUpdatedTimestamp: string;
  readonly ResourceStatus: ResourceStatus;
  readonly ResourceStatusReason?: string;
  readonly DriftInformation?: StackResourceDriftInformationSummary;
  readonly ModuleInfo?: ModuleInfo;
};

export const StackResourceSummary = Schema.Struct({
  LogicalResourceId: Schema.String,
  PhysicalResourceId: Schema.optionalKey(Schema.String),
  ResourceType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  LastUpdatedTimestamp: Schema.String.annotate({ format: "date-time" }),
  ResourceStatus: ResourceStatus,
  ResourceStatusReason: Schema.optionalKey(Schema.String),
  DriftInformation: Schema.optionalKey(StackResourceDriftInformationSummary),
  ModuleInfo: Schema.optionalKey(ModuleInfo),
}).annotate({ identifier: "StackResourceSummary" });

export type StackSetAutoDeploymentTargetSummary = {
  readonly OrganizationalUnitId?: string;
  readonly Regions?: globalThis.ReadonlyArray<string>;
};

export const StackSetAutoDeploymentTargetSummary = awsXmlStruct(
  Schema.Struct({
    OrganizationalUnitId: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(ou-[a-z0-9]{4,32}-[a-z0-9]{8,32}|r-[a-z0-9]{4,32})$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(ou-[a-z0-9]{4,32}-[a-z0-9]{8,32}|r-[a-z0-9]{4,32})$",
        }),
      ),
    ),
    Regions: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isPattern(
              new globalThis.RegExp("^[a-zA-Z0-9-]{1,128}$", "u"),
            ).annotate({
              expected: "a string matching the RegExp ^[a-zA-Z0-9-]{1,128}$",
            }),
          ),
        ),
        "member",
        true,
      ),
    ),
  }).annotate({ identifier: "StackSetAutoDeploymentTargetSummary" }),
);

export type OperationResultFilterName = "OPERATION_RESULT_STATUS";

export const OperationResultFilterName = Schema.Literal(
  "OPERATION_RESULT_STATUS",
).annotate({ identifier: "OperationResultFilterName" });

export type OperationResultFilter = {
  readonly Name?: OperationResultFilterName;
  readonly Values?: string;
};

export const OperationResultFilter = awsXmlStruct(
  Schema.Struct({
    Name: Schema.optionalKey(OperationResultFilterName),
    Values: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(6).annotate({
          expected: "a string with at least 6 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(9).annotate({
            expected: "a string with at most 9 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^\\S{6,9}$", "u")).annotate({
            expected: "a string matching the RegExp ^\\S{6,9}$",
          }),
        ),
    ),
  }).annotate({ identifier: "OperationResultFilter" }),
);

export type StackSetOperationResultStatus =
  | "PENDING"
  | "RUNNING"
  | "SUCCEEDED"
  | "FAILED"
  | "CANCELLED";

export const StackSetOperationResultStatus = Schema.Literals([
  "PENDING",
  "RUNNING",
  "SUCCEEDED",
  "FAILED",
  "CANCELLED",
]).annotate({ identifier: "StackSetOperationResultStatus" });

export type AccountGateStatus = "SUCCEEDED" | "FAILED" | "SKIPPED";

export const AccountGateStatus = Schema.Literals([
  "SUCCEEDED",
  "FAILED",
  "SKIPPED",
]).annotate({ identifier: "AccountGateStatus" });

export type AccountGateResult = {
  readonly Status?: AccountGateStatus;
  readonly StatusReason?: string;
};

export const AccountGateResult = awsXmlStruct(
  Schema.Struct({
    Status: Schema.optionalKey(AccountGateStatus),
    StatusReason: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "AccountGateResult" }),
);

export type StackSetOperationResultSummary = {
  readonly Account?: string;
  readonly Region?: string;
  readonly Status?: StackSetOperationResultStatus;
  readonly StatusReason?: string;
  readonly AccountGateResult?: AccountGateResult;
  readonly OrganizationalUnitId?: string;
};

export const StackSetOperationResultSummary = awsXmlStruct(
  Schema.Struct({
    Account: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]{12}$",
        }),
      ),
    ),
    Region: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9-]{1,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9-]{1,128}$",
        }),
      ),
    ),
    Status: Schema.optionalKey(StackSetOperationResultStatus),
    StatusReason: Schema.optionalKey(Schema.String),
    AccountGateResult: Schema.optionalKey(AccountGateResult),
    OrganizationalUnitId: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(ou-[a-z0-9]{4,32}-[a-z0-9]{8,32}|r-[a-z0-9]{4,32})$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(ou-[a-z0-9]{4,32}-[a-z0-9]{8,32}|r-[a-z0-9]{4,32})$",
        }),
      ),
    ),
  }).annotate({ identifier: "StackSetOperationResultSummary" }),
);

export type StackSetOperationSummary = {
  readonly OperationId?: string;
  readonly Action?: StackSetOperationAction;
  readonly Status?: StackSetOperationStatus;
  readonly CreationTimestamp?: string;
  readonly EndTimestamp?: string;
  readonly StatusReason?: string;
  readonly StatusDetails?: StackSetOperationStatusDetails;
  readonly OperationPreferences?: StackSetOperationPreferences;
};

export const StackSetOperationSummary = awsXmlStruct(
  Schema.Struct({
    OperationId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
          }),
        ),
    ),
    Action: Schema.optionalKey(StackSetOperationAction),
    Status: Schema.optionalKey(StackSetOperationStatus),
    CreationTimestamp: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    EndTimestamp: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    StatusReason: Schema.optionalKey(Schema.String),
    StatusDetails: Schema.optionalKey(StackSetOperationStatusDetails),
    OperationPreferences: Schema.optionalKey(StackSetOperationPreferences),
  }).annotate({ identifier: "StackSetOperationSummary" }),
);

export type StackSetSummary = {
  readonly StackSetName?: string;
  readonly StackSetId?: string;
  readonly Description?: string;
  readonly Status?: StackSetStatus;
  readonly AutoDeployment?: AutoDeployment;
  readonly PermissionModel?: PermissionModels;
  readonly DriftStatus?: StackDriftStatus;
  readonly LastDriftCheckTimestamp?: string;
  readonly ManagedExecution?: ManagedExecution;
};

export const StackSetSummary = awsXmlStruct(
  Schema.Struct({
    StackSetName: Schema.optionalKey(Schema.String),
    StackSetId: Schema.optionalKey(Schema.String),
    Description: Schema.optionalKey(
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
    Status: Schema.optionalKey(StackSetStatus),
    AutoDeployment: Schema.optionalKey(AutoDeployment),
    PermissionModel: Schema.optionalKey(PermissionModels),
    DriftStatus: Schema.optionalKey(StackDriftStatus),
    LastDriftCheckTimestamp: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    ManagedExecution: Schema.optionalKey(ManagedExecution),
  }).annotate({ identifier: "StackSetSummary" }),
);

export type StackDriftInformationSummary = {
  readonly StackDriftStatus: StackDriftStatus;
  readonly LastCheckTimestamp?: string;
};

export const StackDriftInformationSummary = Schema.Struct({
  StackDriftStatus: StackDriftStatus,
  LastCheckTimestamp: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
}).annotate({ identifier: "StackDriftInformationSummary" });

export type StackSummary = {
  readonly StackId?: string;
  readonly StackName: string;
  readonly TemplateDescription?: string;
  readonly CreationTime: string;
  readonly LastUpdatedTime?: string;
  readonly DeletionTime?: string;
  readonly StackStatus: StackStatus;
  readonly StackStatusReason?: string;
  readonly ParentId?: string;
  readonly RootId?: string;
  readonly DriftInformation?: StackDriftInformationSummary;
  readonly LastOperations?: globalThis.ReadonlyArray<OperationEntry>;
};

export const StackSummary = Schema.Struct({
  StackId: Schema.optionalKey(Schema.String),
  StackName: Schema.String,
  TemplateDescription: Schema.optionalKey(Schema.String),
  CreationTime: Schema.String.annotate({ format: "date-time" }),
  LastUpdatedTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  DeletionTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  StackStatus: StackStatus,
  StackStatusReason: Schema.optionalKey(Schema.String),
  ParentId: Schema.optionalKey(Schema.String),
  RootId: Schema.optionalKey(Schema.String),
  DriftInformation: Schema.optionalKey(StackDriftInformationSummary),
  LastOperations: Schema.optionalKey(
    awsXmlList(Schema.Array(OperationEntry), "member", true),
  ),
}).annotate({ identifier: "StackSummary" });

export type TypeVersionSummary = {
  readonly Type?: RegistryType;
  readonly TypeName?: string;
  readonly VersionId?: string;
  readonly IsDefaultVersion?: boolean;
  readonly Arn?: string;
  readonly TimeCreated?: string;
  readonly Description?: string;
  readonly PublicVersionNumber?: string;
};

export const TypeVersionSummary = awsXmlStruct(
  Schema.Struct({
    Type: Schema.optionalKey(RegistryType),
    TypeName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(204).annotate({
            expected: "a string with at most 204 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
          }),
        ),
    ),
    VersionId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z0-9-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z0-9-]+$",
          }),
        ),
    ),
    IsDefaultVersion: Schema.optionalKey(Schema.Boolean),
    Arn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+$",
          }),
        ),
    ),
    TimeCreated: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Description: Schema.optionalKey(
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
    PublicVersionNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(5).annotate({
          expected: "a string with at least 5 code points",
        }),
      ).check(
        Schema.isPattern(
          new globalThis.RegExp("^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(.*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(.*)$",
        }),
      ),
    ),
  }).annotate({ identifier: "TypeVersionSummary" }),
);

export type Category = "REGISTERED" | "ACTIVATED" | "THIRD_PARTY" | "AWS_TYPES";

export const Category = Schema.Literals([
  "REGISTERED",
  "ACTIVATED",
  "THIRD_PARTY",
  "AWS_TYPES",
]).annotate({ identifier: "Category" });

export type TypeFilters = {
  readonly Category?: Category;
  readonly PublisherId?: string;
  readonly TypeNamePrefix?: string;
};

export const TypeFilters = awsXmlStruct(
  Schema.Struct({
    Category: Schema.optionalKey(Category),
    PublisherId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(40).annotate({
            expected: "a string with at most 40 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-zA-Z]{12,40}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[0-9a-zA-Z]{12,40}$",
          }),
        ),
    ),
    TypeNamePrefix: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(204).annotate({
            expected: "a string with at most 204 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^([A-Za-z0-9]{2,64}::){0,2}([A-Za-z0-9]{2,64}:?){0,1}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^([A-Za-z0-9]{2,64}::){0,2}([A-Za-z0-9]{2,64}:?){0,1}$",
          }),
        ),
    ),
  }).annotate({ identifier: "TypeFilters" }),
);

export type TypeSummary = {
  readonly Type?: RegistryType;
  readonly TypeName?: string;
  readonly DefaultVersionId?: string;
  readonly TypeArn?: string;
  readonly LastUpdated?: string;
  readonly Description?: string;
  readonly PublisherId?: string;
  readonly OriginalTypeName?: string;
  readonly PublicVersionNumber?: string;
  readonly LatestPublicVersion?: string;
  readonly PublisherIdentity?: IdentityProvider;
  readonly PublisherName?: string;
  readonly IsActivated?: boolean;
};

export const TypeSummary = awsXmlStruct(
  Schema.Struct({
    Type: Schema.optionalKey(RegistryType),
    TypeName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(204).annotate({
            expected: "a string with at most 204 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
          }),
        ),
    ),
    DefaultVersionId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z0-9-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z0-9-]+$",
          }),
        ),
    ),
    TypeArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+$",
          }),
        ),
    ),
    LastUpdated: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Description: Schema.optionalKey(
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
    PublisherId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(40).annotate({
            expected: "a string with at most 40 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-zA-Z]{12,40}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[0-9a-zA-Z]{12,40}$",
          }),
        ),
    ),
    OriginalTypeName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(204).annotate({
            expected: "a string with at most 204 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
          }),
        ),
    ),
    PublicVersionNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(5).annotate({
          expected: "a string with at least 5 code points",
        }),
      ).check(
        Schema.isPattern(
          new globalThis.RegExp("^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(.*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(.*)$",
        }),
      ),
    ),
    LatestPublicVersion: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(5).annotate({
          expected: "a string with at least 5 code points",
        }),
      ).check(
        Schema.isPattern(
          new globalThis.RegExp("^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(.*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(.*)$",
        }),
      ),
    ),
    PublisherIdentity: Schema.optionalKey(IdentityProvider),
    PublisherName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(100).annotate({
            expected: "a string with at most 100 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\s\\S]+$",
          }),
        ),
    ),
    IsActivated: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "TypeSummary" }),
);

export type OperationStatus = "PENDING" | "IN_PROGRESS" | "SUCCESS" | "FAILED";

export const OperationStatus = Schema.Literals([
  "PENDING",
  "IN_PROGRESS",
  "SUCCESS",
  "FAILED",
]).annotate({ identifier: "OperationStatus" });

export type HandlerErrorCode =
  | "NotUpdatable"
  | "InvalidRequest"
  | "AccessDenied"
  | "InvalidCredentials"
  | "AlreadyExists"
  | "NotFound"
  | "ResourceConflict"
  | "Throttling"
  | "ServiceLimitExceeded"
  | "NotStabilized"
  | "GeneralServiceException"
  | "ServiceInternalError"
  | "NetworkFailure"
  | "InternalFailure"
  | "InvalidTypeConfiguration"
  | "HandlerInternalFailure"
  | "NonCompliant"
  | "Unknown"
  | "UnsupportedTarget";

export const HandlerErrorCode = Schema.Literals([
  "NotUpdatable",
  "InvalidRequest",
  "AccessDenied",
  "InvalidCredentials",
  "AlreadyExists",
  "NotFound",
  "ResourceConflict",
  "Throttling",
  "ServiceLimitExceeded",
  "NotStabilized",
  "GeneralServiceException",
  "ServiceInternalError",
  "NetworkFailure",
  "InternalFailure",
  "InvalidTypeConfiguration",
  "HandlerInternalFailure",
  "NonCompliant",
  "Unknown",
  "UnsupportedTarget",
]).annotate({ identifier: "HandlerErrorCode" });

export type ResourceSignalStatus = "SUCCESS" | "FAILURE";

export const ResourceSignalStatus = Schema.Literals([
  "SUCCESS",
  "FAILURE",
]).annotate({ identifier: "ResourceSignalStatus" });

export type TemplateParameter = {
  readonly ParameterKey?: string;
  readonly DefaultValue?: string;
  readonly NoEcho?: boolean;
  readonly Description?: string;
};

export const TemplateParameter = awsXmlStruct(
  Schema.Struct({
    ParameterKey: Schema.optionalKey(Schema.String),
    DefaultValue: Schema.optionalKey(Schema.String),
    NoEcho: Schema.optionalKey(Schema.Boolean),
    Description: Schema.optionalKey(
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
  }).annotate({ identifier: "TemplateParameter" }),
);

export type ActivateOrganizationsAccessInput = { readonly [x: string]: never };

export const ActivateOrganizationsAccessInput = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type ActivateOrganizationsAccessOutput = {
  readonly [x: string]: Schema.Json;
};

export const ActivateOrganizationsAccessOutput = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type InvalidOperationException = { readonly Message?: string };

export const InvalidOperationException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  }),
);

export type OperationNotFoundException = { readonly Message?: string };

export const OperationNotFoundException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  }),
);

export type ActivateTypeInput = {
  readonly Type?: ThirdPartyType;
  readonly PublicTypeArn?: string;
  readonly PublisherId?: string;
  readonly TypeName?: string;
  readonly TypeNameAlias?: string;
  readonly AutoUpdate?: boolean;
  readonly LoggingConfig?: LoggingConfig;
  readonly ExecutionRoleArn?: string;
  readonly VersionBump?: VersionBump;
  readonly MajorVersion?: number;
};

export const ActivateTypeInput = awsXmlStruct(
  Schema.Struct({
    Type: Schema.optionalKey(ThirdPartyType),
    PublicTypeArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}::type\\/.+\\/[0-9a-zA-Z]{12,40}\\/.+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}::type\\/.+\\/[0-9a-zA-Z]{12,40}\\/.+$",
          }),
        ),
    ),
    PublisherId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(40).annotate({
            expected: "a string with at most 40 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-zA-Z]{12,40}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[0-9a-zA-Z]{12,40}$",
          }),
        ),
    ),
    TypeName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(204).annotate({
            expected: "a string with at most 204 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
          }),
        ),
    ),
    TypeNameAlias: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(204).annotate({
            expected: "a string with at most 204 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
          }),
        ),
    ),
    AutoUpdate: Schema.optionalKey(Schema.Boolean),
    LoggingConfig: Schema.optionalKey(LoggingConfig),
    ExecutionRoleArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^arn:.+:iam::[0-9]{12}:role\\/.+$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:.+:iam::[0-9]{12}:role\\/.+$",
          }),
        ),
    ),
    VersionBump: Schema.optionalKey(VersionBump),
    MajorVersion: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100000).annotate({
          expected: "a value less than or equal to 100000",
        }),
      ),
    ),
  }),
);

export type ActivateTypeOutput = { readonly Arn?: string };

export const ActivateTypeOutput = awsXmlStruct(
  Schema.Struct({
    Arn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\\/.+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\\/.+$",
          }),
        ),
    ),
  }),
);

export type CFNRegistryException = { readonly Message?: string };

export const CFNRegistryException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  }),
);

export type TypeNotFoundException = { readonly Message?: string };

export const TypeNotFoundException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  }),
);

export type BatchDescribeTypeConfigurationsInput = {
  readonly TypeConfigurationIdentifiers: globalThis.ReadonlyArray<TypeConfigurationIdentifier>;
};

export const BatchDescribeTypeConfigurationsInput = Schema.Struct({
  TypeConfigurationIdentifiers: awsXmlList(
    Schema.Array(TypeConfigurationIdentifier).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
    "member",
    true,
  ),
});

export type BatchDescribeTypeConfigurationsOutput = {
  readonly Errors?: globalThis.ReadonlyArray<BatchDescribeTypeConfigurationsError>;
  readonly UnprocessedTypeConfigurations?: globalThis.ReadonlyArray<TypeConfigurationIdentifier>;
  readonly TypeConfigurations?: globalThis.ReadonlyArray<TypeConfigurationDetails>;
};

export const BatchDescribeTypeConfigurationsOutput = awsXmlStruct(
  Schema.Struct({
    Errors: Schema.optionalKey(
      awsXmlList(
        Schema.Array(BatchDescribeTypeConfigurationsError),
        "member",
        true,
      ),
    ),
    UnprocessedTypeConfigurations: Schema.optionalKey(
      awsXmlList(Schema.Array(TypeConfigurationIdentifier), "member", true),
    ),
    TypeConfigurations: Schema.optionalKey(
      awsXmlList(Schema.Array(TypeConfigurationDetails), "member", true),
    ),
  }),
);

export type TypeConfigurationNotFoundException = { readonly Message?: string };

export const TypeConfigurationNotFoundException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  }),
);

export type CancelUpdateStackInput = {
  readonly StackName: string;
  readonly ClientRequestToken?: string;
};

export const CancelUpdateStackInput = Schema.Struct({
  StackName: Schema.String,
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
        }),
      ),
  ),
});

export type TokenAlreadyExistsException = { readonly Message?: string };

export const TokenAlreadyExistsException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  }),
);

export type ContinueUpdateRollbackInput = {
  readonly StackName: string;
  readonly RoleARN?: string;
  readonly ResourcesToSkip?: globalThis.ReadonlyArray<string>;
  readonly ClientRequestToken?: string;
  readonly ForceRollback?: boolean;
};

export const ContinueUpdateRollbackInput = Schema.Struct({
  StackName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)$",
    }),
  ),
  RoleARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  ResourcesToSkip: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[a-zA-Z0-9]+|[a-zA-Z][-a-zA-Z0-9]*\\.[a-zA-Z0-9]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-zA-Z0-9]+|[a-zA-Z][-a-zA-Z0-9]*\\.[a-zA-Z0-9]+$",
          }),
        ),
      ),
      "member",
      true,
    ),
  ),
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
        }),
      ),
  ),
  ForceRollback: Schema.optionalKey(Schema.Boolean),
});

export type ContinueUpdateRollbackOutput = {
  readonly [x: string]: Schema.Json;
};

export const ContinueUpdateRollbackOutput = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type CreateChangeSetInput = {
  readonly StackName: string;
  readonly TemplateBody?: string;
  readonly TemplateURL?: string;
  readonly UsePreviousTemplate?: boolean;
  readonly Parameters?: globalThis.ReadonlyArray<Parameter>;
  readonly Capabilities?: globalThis.ReadonlyArray<Capability>;
  readonly ResourceTypes?: globalThis.ReadonlyArray<string>;
  readonly RoleARN?: string;
  readonly RollbackConfiguration?: RollbackConfiguration;
  readonly NotificationARNs?: globalThis.ReadonlyArray<string>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly ChangeSetName: string;
  readonly ClientToken?: string;
  readonly Description?: string;
  readonly ChangeSetType?: ChangeSetType;
  readonly ResourcesToImport?: globalThis.ReadonlyArray<ResourceToImport>;
  readonly IncludeNestedStacks?: boolean;
  readonly OnStackFailure?: OnStackFailure;
  readonly ImportExistingResources?: boolean;
  readonly DeploymentMode?: DeploymentMode;
  readonly DeploymentConfig?: DeploymentConfig;
  readonly DisableValidation?: boolean;
};

export const CreateChangeSetInput = Schema.Struct({
  StackName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)$",
    }),
  ),
  TemplateBody: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  TemplateURL: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5120).annotate({
        expected: "a string with at most 5120 code points",
      }),
    ),
  ),
  UsePreviousTemplate: Schema.optionalKey(Schema.Boolean),
  Parameters: Schema.optionalKey(
    awsXmlList(Schema.Array(Parameter), "member", true),
  ),
  Capabilities: Schema.optionalKey(
    awsXmlList(Schema.Array(Capability), "member", true),
  ),
  ResourceTypes: Schema.optionalKey(
    awsXmlList(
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
      ),
      "member",
      true,
    ),
  ),
  RoleARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  RollbackConfiguration: Schema.optionalKey(RollbackConfiguration),
  NotificationARNs: Schema.optionalKey(
    awsXmlList(
      Schema.Array(Schema.String)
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
      "member",
      true,
    ),
  ),
  Tags: Schema.optionalKey(
    awsXmlList(
      Schema.Array(Tag)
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
      "member",
      true,
    ),
  ),
  ChangeSetName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*$",
      }),
    ),
  ClientToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  Description: Schema.optionalKey(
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
  ChangeSetType: Schema.optionalKey(ChangeSetType),
  ResourcesToImport: Schema.optionalKey(
    awsXmlList(
      Schema.Array(ResourceToImport)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(200).annotate({
            expected: "a value with a length of at most 200",
          }),
        ),
      "member",
      true,
    ),
  ),
  IncludeNestedStacks: Schema.optionalKey(Schema.Boolean),
  OnStackFailure: Schema.optionalKey(OnStackFailure),
  ImportExistingResources: Schema.optionalKey(Schema.Boolean),
  DeploymentMode: Schema.optionalKey(DeploymentMode),
  DeploymentConfig: Schema.optionalKey(DeploymentConfig),
  DisableValidation: Schema.optionalKey(Schema.Boolean),
});

export type CreateChangeSetOutput = {
  readonly Id?: string;
  readonly StackId?: string;
};

export const CreateChangeSetOutput = awsXmlStruct(
  Schema.Struct({
    Id: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isPattern(
          new globalThis.RegExp("^arn:[-a-zA-Z0-9:/]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^arn:[-a-zA-Z0-9:/]*$",
        }),
      ),
    ),
    StackId: Schema.optionalKey(Schema.String),
  }),
);

export type AlreadyExistsException = { readonly Message?: string };

export const AlreadyExistsException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  }),
);

export type InsufficientCapabilitiesException = { readonly Message?: string };

export const InsufficientCapabilitiesException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  }),
);

export type LimitExceededException = { readonly Message?: string };

export const LimitExceededException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  }),
);

export type CreateGeneratedTemplateInput = {
  readonly Resources?: globalThis.ReadonlyArray<ResourceDefinition>;
  readonly GeneratedTemplateName: string;
  readonly StackName?: string;
  readonly TemplateConfiguration?: TemplateConfiguration;
};

export const CreateGeneratedTemplateInput = Schema.Struct({
  Resources: Schema.optionalKey(
    awsXmlList(
      Schema.Array(ResourceDefinition)
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxLength(500).annotate({
            expected: "a value with a length of at most 500",
          }),
        ),
      "member",
      true,
    ),
  ),
  GeneratedTemplateName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  StackName: Schema.optionalKey(Schema.String),
  TemplateConfiguration: Schema.optionalKey(TemplateConfiguration),
});

export type CreateGeneratedTemplateOutput = {
  readonly GeneratedTemplateId?: string;
};

export const CreateGeneratedTemplateOutput = awsXmlStruct(
  Schema.Struct({
    GeneratedTemplateId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
  }),
);

export type ConcurrentResourcesLimitExceededException = {
  readonly Message?: string;
};

export const ConcurrentResourcesLimitExceededException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  }),
);

export type CreateStackInput = {
  readonly StackName: string;
  readonly TemplateBody?: string;
  readonly TemplateURL?: string;
  readonly Parameters?: globalThis.ReadonlyArray<Parameter>;
  readonly DisableRollback?: boolean;
  readonly RollbackConfiguration?: RollbackConfiguration;
  readonly TimeoutInMinutes?: number;
  readonly NotificationARNs?: globalThis.ReadonlyArray<string>;
  readonly Capabilities?: globalThis.ReadonlyArray<Capability>;
  readonly ResourceTypes?: globalThis.ReadonlyArray<string>;
  readonly RoleARN?: string;
  readonly OnFailure?: OnFailure;
  readonly StackPolicyBody?: string;
  readonly StackPolicyURL?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly ClientRequestToken?: string;
  readonly EnableTerminationProtection?: boolean;
  readonly RetainExceptOnCreate?: boolean;
  readonly DeploymentConfig?: DeploymentConfig;
  readonly DisableValidation?: boolean;
};

export const CreateStackInput = Schema.Struct({
  StackName: Schema.String,
  TemplateBody: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  TemplateURL: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5120).annotate({
        expected: "a string with at most 5120 code points",
      }),
    ),
  ),
  Parameters: Schema.optionalKey(
    awsXmlList(Schema.Array(Parameter), "member", true),
  ),
  DisableRollback: Schema.optionalKey(Schema.Boolean),
  RollbackConfiguration: Schema.optionalKey(RollbackConfiguration),
  TimeoutInMinutes: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  ),
  NotificationARNs: Schema.optionalKey(
    awsXmlList(
      Schema.Array(Schema.String)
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
      "member",
      true,
    ),
  ),
  Capabilities: Schema.optionalKey(
    awsXmlList(Schema.Array(Capability), "member", true),
  ),
  ResourceTypes: Schema.optionalKey(
    awsXmlList(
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
      ),
      "member",
      true,
    ),
  ),
  RoleARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  OnFailure: Schema.optionalKey(OnFailure),
  StackPolicyBody: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(16384).annotate({
        expected: "a string with at most 16384 code points",
      }),
    ),
  ),
  StackPolicyURL: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5120).annotate({
        expected: "a string with at most 5120 code points",
      }),
    ),
  ),
  Tags: Schema.optionalKey(
    awsXmlList(
      Schema.Array(Tag)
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
      "member",
      true,
    ),
  ),
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
        }),
      ),
  ),
  EnableTerminationProtection: Schema.optionalKey(Schema.Boolean),
  RetainExceptOnCreate: Schema.optionalKey(Schema.Boolean),
  DeploymentConfig: Schema.optionalKey(DeploymentConfig),
  DisableValidation: Schema.optionalKey(Schema.Boolean),
});

export type CreateStackOutput = {
  readonly StackId?: string;
  readonly OperationId?: string;
};

export const CreateStackOutput = awsXmlStruct(
  Schema.Struct({
    StackId: Schema.optionalKey(Schema.String),
    OperationId: Schema.optionalKey(Schema.String),
  }),
);

export type CreateStackInstancesInput = {
  readonly StackSetName: string;
  readonly Accounts?: globalThis.ReadonlyArray<string>;
  readonly DeploymentTargets?: DeploymentTargets;
  readonly Regions: globalThis.ReadonlyArray<string>;
  readonly ParameterOverrides?: globalThis.ReadonlyArray<Parameter>;
  readonly OperationPreferences?: StackSetOperationPreferences;
  readonly OperationId?: string;
  readonly CallAs?: CallAs;
};

export const CreateStackInstancesInput = Schema.Struct({
  StackSetName: Schema.String,
  Accounts: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
            expected: "a string matching the RegExp ^[0-9]{12}$",
          }),
        ),
      ),
      "member",
      true,
    ),
  ),
  DeploymentTargets: Schema.optionalKey(DeploymentTargets),
  Regions: awsXmlList(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9-]{1,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9-]{1,128}$",
        }),
      ),
    ),
    "member",
    true,
  ),
  ParameterOverrides: Schema.optionalKey(
    awsXmlList(Schema.Array(Parameter), "member", true),
  ),
  OperationPreferences: Schema.optionalKey(StackSetOperationPreferences),
  OperationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
        }),
      ),
  ),
  CallAs: Schema.optionalKey(CallAs),
});

export type CreateStackInstancesOutput = { readonly OperationId?: string };

export const CreateStackInstancesOutput = awsXmlStruct(
  Schema.Struct({
    OperationId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
          }),
        ),
    ),
  }),
);

export type OperationIdAlreadyExistsException = { readonly Message?: string };

export const OperationIdAlreadyExistsException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  }),
);

export type OperationInProgressException = { readonly Message?: string };

export const OperationInProgressException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  }),
);

export type StackSetNotFoundException = { readonly Message?: string };

export const StackSetNotFoundException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  }),
);

export type StaleRequestException = { readonly Message?: string };

export const StaleRequestException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  }),
);

export type CreateStackRefactorInput = {
  readonly Description?: string;
  readonly EnableStackCreation?: boolean;
  readonly ResourceMappings?: globalThis.ReadonlyArray<ResourceMapping>;
  readonly StackDefinitions: globalThis.ReadonlyArray<StackDefinition>;
};

export const CreateStackRefactorInput = Schema.Struct({
  Description: Schema.optionalKey(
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
  EnableStackCreation: Schema.optionalKey(Schema.Boolean),
  ResourceMappings: Schema.optionalKey(
    awsXmlList(Schema.Array(ResourceMapping), "member", true),
  ),
  StackDefinitions: awsXmlList(Schema.Array(StackDefinition), "member", true),
});

export type CreateStackRefactorOutput = { readonly StackRefactorId: string };

export const CreateStackRefactorOutput = Schema.Struct({
  StackRefactorId: Schema.String,
});

export type CreateStackSetInput = {
  readonly StackSetName: string;
  readonly Description?: string;
  readonly TemplateBody?: string;
  readonly TemplateURL?: string;
  readonly StackId?: string;
  readonly Parameters?: globalThis.ReadonlyArray<Parameter>;
  readonly Capabilities?: globalThis.ReadonlyArray<Capability>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly AdministrationRoleARN?: string;
  readonly ExecutionRoleName?: string;
  readonly PermissionModel?: PermissionModels;
  readonly AutoDeployment?: AutoDeployment;
  readonly CallAs?: CallAs;
  readonly ClientRequestToken?: string;
  readonly ManagedExecution?: ManagedExecution;
};

export const CreateStackSetInput = Schema.Struct({
  StackSetName: Schema.String,
  Description: Schema.optionalKey(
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
  TemplateBody: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  TemplateURL: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5120).annotate({
        expected: "a string with at most 5120 code points",
      }),
    ),
  ),
  StackId: Schema.optionalKey(Schema.String),
  Parameters: Schema.optionalKey(
    awsXmlList(Schema.Array(Parameter), "member", true),
  ),
  Capabilities: Schema.optionalKey(
    awsXmlList(Schema.Array(Capability), "member", true),
  ),
  Tags: Schema.optionalKey(
    awsXmlList(
      Schema.Array(Tag)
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
      "member",
      true,
    ),
  ),
  AdministrationRoleARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  ExecutionRoleName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z_0-9+=,.@-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z_0-9+=,.@-]+$",
        }),
      ),
  ),
  PermissionModel: Schema.optionalKey(PermissionModels),
  AutoDeployment: Schema.optionalKey(AutoDeployment),
  CallAs: Schema.optionalKey(CallAs),
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
        }),
      ),
  ),
  ManagedExecution: Schema.optionalKey(ManagedExecution),
});

export type CreateStackSetOutput = { readonly StackSetId?: string };

export const CreateStackSetOutput = awsXmlStruct(
  Schema.Struct({ StackSetId: Schema.optionalKey(Schema.String) }),
);

export type CreatedButModifiedException = { readonly Message?: string };

export const CreatedButModifiedException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  }),
);

export type NameAlreadyExistsException = { readonly Message?: string };

export const NameAlreadyExistsException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  }),
);

export type DeactivateOrganizationsAccessInput = {
  readonly [x: string]: never;
};

export const DeactivateOrganizationsAccessInput = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type DeactivateOrganizationsAccessOutput = {
  readonly [x: string]: Schema.Json;
};

export const DeactivateOrganizationsAccessOutput = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type DeactivateTypeInput = {
  readonly TypeName?: string;
  readonly Type?: ThirdPartyType;
  readonly Arn?: string;
};

export const DeactivateTypeInput = awsXmlStruct(
  Schema.Struct({
    TypeName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(204).annotate({
            expected: "a string with at most 204 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
          }),
        ),
    ),
    Type: Schema.optionalKey(ThirdPartyType),
    Arn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\\/.+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\\/.+$",
          }),
        ),
    ),
  }),
);

export type DeactivateTypeOutput = { readonly [x: string]: Schema.Json };

export const DeactivateTypeOutput = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type DeleteChangeSetInput = {
  readonly ChangeSetName: string;
  readonly StackName?: string;
};

export const DeleteChangeSetInput = Schema.Struct({
  ChangeSetName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:/]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:/]*$",
      }),
    ),
  StackName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)$",
      }),
    ),
  ),
});

export type DeleteChangeSetOutput = { readonly [x: string]: Schema.Json };

export const DeleteChangeSetOutput = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type InvalidChangeSetStatusException = { readonly Message?: string };

export const InvalidChangeSetStatusException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  }),
);

export type DeleteGeneratedTemplateInput = {
  readonly GeneratedTemplateName: string;
};

export const DeleteGeneratedTemplateInput = Schema.Struct({
  GeneratedTemplateName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
});

export type GeneratedTemplateNotFoundException = { readonly Message?: string };

export const GeneratedTemplateNotFoundException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  }),
);

export type DeleteStackInput = {
  readonly StackName: string;
  readonly RetainResources?: globalThis.ReadonlyArray<string>;
  readonly RoleARN?: string;
  readonly ClientRequestToken?: string;
  readonly DeletionMode?: DeletionMode;
  readonly DeploymentConfig?: DeploymentConfig;
};

export const DeleteStackInput = Schema.Struct({
  StackName: Schema.String,
  RetainResources: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "member", true),
  ),
  RoleARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
        }),
      ),
  ),
  DeletionMode: Schema.optionalKey(DeletionMode),
  DeploymentConfig: Schema.optionalKey(DeploymentConfig),
});

export type DeleteStackInstancesInput = {
  readonly StackSetName: string;
  readonly Accounts?: globalThis.ReadonlyArray<string>;
  readonly DeploymentTargets?: DeploymentTargets;
  readonly Regions: globalThis.ReadonlyArray<string>;
  readonly OperationPreferences?: StackSetOperationPreferences;
  readonly RetainStacks: boolean;
  readonly OperationId?: string;
  readonly CallAs?: CallAs;
};

export const DeleteStackInstancesInput = Schema.Struct({
  StackSetName: Schema.String,
  Accounts: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
            expected: "a string matching the RegExp ^[0-9]{12}$",
          }),
        ),
      ),
      "member",
      true,
    ),
  ),
  DeploymentTargets: Schema.optionalKey(DeploymentTargets),
  Regions: awsXmlList(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9-]{1,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9-]{1,128}$",
        }),
      ),
    ),
    "member",
    true,
  ),
  OperationPreferences: Schema.optionalKey(StackSetOperationPreferences),
  RetainStacks: Schema.Boolean,
  OperationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
        }),
      ),
  ),
  CallAs: Schema.optionalKey(CallAs),
});

export type DeleteStackInstancesOutput = { readonly OperationId?: string };

export const DeleteStackInstancesOutput = awsXmlStruct(
  Schema.Struct({
    OperationId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
          }),
        ),
    ),
  }),
);

export type DeleteStackSetInput = {
  readonly StackSetName: string;
  readonly CallAs?: CallAs;
};

export const DeleteStackSetInput = Schema.Struct({
  StackSetName: Schema.String,
  CallAs: Schema.optionalKey(CallAs),
});

export type DeleteStackSetOutput = { readonly [x: string]: Schema.Json };

export const DeleteStackSetOutput = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type StackSetNotEmptyException = { readonly Message?: string };

export const StackSetNotEmptyException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  }),
);

export type DeregisterTypeInput = {
  readonly Arn?: string;
  readonly Type?: RegistryType;
  readonly TypeName?: string;
  readonly VersionId?: string;
};

export const DeregisterTypeInput = awsXmlStruct(
  Schema.Struct({
    Arn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\\/.+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\\/.+$",
          }),
        ),
    ),
    Type: Schema.optionalKey(RegistryType),
    TypeName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(204).annotate({
            expected: "a string with at most 204 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
          }),
        ),
    ),
    VersionId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z0-9-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z0-9-]+$",
          }),
        ),
    ),
  }),
);

export type DeregisterTypeOutput = { readonly [x: string]: Schema.Json };

export const DeregisterTypeOutput = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type DescribeAccountLimitsInput = { readonly NextToken?: string };

export const DescribeAccountLimitsInput = awsXmlStruct(
  Schema.Struct({
    NextToken: Schema.optionalKey(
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
  }),
);

export type DescribeAccountLimitsOutput = {
  readonly AccountLimits?: globalThis.ReadonlyArray<AccountLimit>;
  readonly NextToken?: string;
};

export const DescribeAccountLimitsOutput = awsXmlStruct(
  Schema.Struct({
    AccountLimits: Schema.optionalKey(
      awsXmlList(Schema.Array(AccountLimit), "member", true),
    ),
    NextToken: Schema.optionalKey(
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
  }),
);

export type DescribeChangeSetInput = {
  readonly ChangeSetName: string;
  readonly StackName?: string;
  readonly NextToken?: string;
  readonly IncludePropertyValues?: boolean;
};

export const DescribeChangeSetInput = Schema.Struct({
  ChangeSetName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:/]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:/]*$",
      }),
    ),
  StackName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)$",
      }),
    ),
  ),
  NextToken: Schema.optionalKey(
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
  IncludePropertyValues: Schema.optionalKey(Schema.Boolean),
});

export type DescribeChangeSetOutput = {
  readonly ChangeSetName?: string;
  readonly ChangeSetId?: string;
  readonly StackId?: string;
  readonly StackName?: string;
  readonly Description?: string;
  readonly Parameters?: globalThis.ReadonlyArray<Parameter>;
  readonly CreationTime?: string;
  readonly ExecutionStatus?: ExecutionStatus;
  readonly Status?: ChangeSetStatus;
  readonly StatusReason?: string;
  readonly StackDriftStatus?: StackDriftStatus;
  readonly NotificationARNs?: globalThis.ReadonlyArray<string>;
  readonly RollbackConfiguration?: RollbackConfiguration;
  readonly Capabilities?: globalThis.ReadonlyArray<Capability>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly Changes?: globalThis.ReadonlyArray<Change>;
  readonly NextToken?: string;
  readonly IncludeNestedStacks?: boolean;
  readonly ParentChangeSetId?: string;
  readonly RootChangeSetId?: string;
  readonly OnStackFailure?: OnStackFailure;
  readonly ImportExistingResources?: boolean;
  readonly DeploymentMode?: DeploymentMode;
  readonly DeploymentConfig?: DeploymentConfig;
};

export const DescribeChangeSetOutput = awsXmlStruct(
  Schema.Struct({
    ChangeSetName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*$",
          }),
        ),
    ),
    ChangeSetId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isPattern(
          new globalThis.RegExp("^arn:[-a-zA-Z0-9:/]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^arn:[-a-zA-Z0-9:/]*$",
        }),
      ),
    ),
    StackId: Schema.optionalKey(Schema.String),
    StackName: Schema.optionalKey(Schema.String),
    Description: Schema.optionalKey(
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
    Parameters: Schema.optionalKey(
      awsXmlList(Schema.Array(Parameter), "member", true),
    ),
    CreationTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    ExecutionStatus: Schema.optionalKey(ExecutionStatus),
    Status: Schema.optionalKey(ChangeSetStatus),
    StatusReason: Schema.optionalKey(Schema.String),
    StackDriftStatus: Schema.optionalKey(StackDriftStatus),
    NotificationARNs: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Schema.String)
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
        "member",
        true,
      ),
    ),
    RollbackConfiguration: Schema.optionalKey(RollbackConfiguration),
    Capabilities: Schema.optionalKey(
      awsXmlList(Schema.Array(Capability), "member", true),
    ),
    Tags: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Tag)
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
        "member",
        true,
      ),
    ),
    Changes: Schema.optionalKey(
      awsXmlList(Schema.Array(Change), "member", true),
    ),
    NextToken: Schema.optionalKey(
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
    IncludeNestedStacks: Schema.optionalKey(Schema.Boolean),
    ParentChangeSetId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isPattern(
          new globalThis.RegExp("^arn:[-a-zA-Z0-9:/]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^arn:[-a-zA-Z0-9:/]*$",
        }),
      ),
    ),
    RootChangeSetId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isPattern(
          new globalThis.RegExp("^arn:[-a-zA-Z0-9:/]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^arn:[-a-zA-Z0-9:/]*$",
        }),
      ),
    ),
    OnStackFailure: Schema.optionalKey(OnStackFailure),
    ImportExistingResources: Schema.optionalKey(Schema.Boolean),
    DeploymentMode: Schema.optionalKey(DeploymentMode),
    DeploymentConfig: Schema.optionalKey(DeploymentConfig),
  }),
);

export type ChangeSetNotFoundException = { readonly Message?: string };

export const ChangeSetNotFoundException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  }),
);

export type DescribeChangeSetHooksInput = {
  readonly ChangeSetName: string;
  readonly StackName?: string;
  readonly NextToken?: string;
  readonly LogicalResourceId?: string;
};

export const DescribeChangeSetHooksInput = Schema.Struct({
  ChangeSetName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:/]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:/]*$",
      }),
    ),
  StackName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)$",
      }),
    ),
  ),
  NextToken: Schema.optionalKey(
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
  LogicalResourceId: Schema.optionalKey(Schema.String),
});

export type DescribeChangeSetHooksOutput = {
  readonly ChangeSetId?: string;
  readonly ChangeSetName?: string;
  readonly Hooks?: globalThis.ReadonlyArray<ChangeSetHook>;
  readonly Status?: ChangeSetHooksStatus;
  readonly NextToken?: string;
  readonly StackId?: string;
  readonly StackName?: string;
};

export const DescribeChangeSetHooksOutput = awsXmlStruct(
  Schema.Struct({
    ChangeSetId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isPattern(
          new globalThis.RegExp("^arn:[-a-zA-Z0-9:/]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^arn:[-a-zA-Z0-9:/]*$",
        }),
      ),
    ),
    ChangeSetName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*$",
          }),
        ),
    ),
    Hooks: Schema.optionalKey(
      awsXmlList(Schema.Array(ChangeSetHook), "member", true),
    ),
    Status: Schema.optionalKey(ChangeSetHooksStatus),
    NextToken: Schema.optionalKey(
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
    StackId: Schema.optionalKey(Schema.String),
    StackName: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeEventsInput = {
  readonly StackName?: string;
  readonly ChangeSetName?: string;
  readonly OperationId?: string;
  readonly Filters?: EventFilter;
  readonly NextToken?: string;
};

export const DescribeEventsInput = awsXmlStruct(
  Schema.Struct({
    StackName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)$",
        }),
      ),
    ),
    ChangeSetName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:/]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:/]*$",
          }),
        ),
    ),
    OperationId: Schema.optionalKey(Schema.String),
    Filters: Schema.optionalKey(EventFilter),
    NextToken: Schema.optionalKey(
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
  }),
);

export type DescribeEventsOutput = {
  readonly OperationEvents?: globalThis.ReadonlyArray<OperationEvent>;
  readonly NextToken?: string;
};

export const DescribeEventsOutput = awsXmlStruct(
  Schema.Struct({
    OperationEvents: Schema.optionalKey(
      awsXmlList(Schema.Array(OperationEvent), "member", true),
    ),
    NextToken: Schema.optionalKey(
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
  }),
);

export type DescribeGeneratedTemplateInput = {
  readonly GeneratedTemplateName: string;
};

export const DescribeGeneratedTemplateInput = Schema.Struct({
  GeneratedTemplateName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
});

export type DescribeGeneratedTemplateOutput = {
  readonly GeneratedTemplateId?: string;
  readonly GeneratedTemplateName?: string;
  readonly Resources?: globalThis.ReadonlyArray<ResourceDetail>;
  readonly Status?: GeneratedTemplateStatus;
  readonly StatusReason?: string;
  readonly CreationTime?: string;
  readonly LastUpdatedTime?: string;
  readonly Progress?: TemplateProgress;
  readonly StackId?: string;
  readonly TemplateConfiguration?: TemplateConfiguration;
  readonly TotalWarnings?: number;
};

export const DescribeGeneratedTemplateOutput = awsXmlStruct(
  Schema.Struct({
    GeneratedTemplateId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
    GeneratedTemplateName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ),
    Resources: Schema.optionalKey(
      awsXmlList(
        Schema.Array(ResourceDetail)
          .check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          )
          .check(
            Schema.isMaxLength(500).annotate({
              expected: "a value with a length of at most 500",
            }),
          ),
        "member",
        true,
      ),
    ),
    Status: Schema.optionalKey(GeneratedTemplateStatus),
    StatusReason: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
    CreationTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    LastUpdatedTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Progress: Schema.optionalKey(TemplateProgress),
    StackId: Schema.optionalKey(Schema.String),
    TemplateConfiguration: Schema.optionalKey(TemplateConfiguration),
    TotalWarnings: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type DescribeOrganizationsAccessInput = { readonly CallAs?: CallAs };

export const DescribeOrganizationsAccessInput = awsXmlStruct(
  Schema.Struct({ CallAs: Schema.optionalKey(CallAs) }),
);

export type DescribeOrganizationsAccessOutput = {
  readonly Status?: OrganizationStatus;
};

export const DescribeOrganizationsAccessOutput = awsXmlStruct(
  Schema.Struct({ Status: Schema.optionalKey(OrganizationStatus) }),
);

export type DescribePublisherInput = { readonly PublisherId?: string };

export const DescribePublisherInput = awsXmlStruct(
  Schema.Struct({
    PublisherId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(40).annotate({
            expected: "a string with at most 40 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-zA-Z]{12,40}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[0-9a-zA-Z]{12,40}$",
          }),
        ),
    ),
  }),
);

export type DescribePublisherOutput = {
  readonly PublisherId?: string;
  readonly PublisherStatus?: PublisherStatus;
  readonly IdentityProvider?: IdentityProvider;
  readonly PublisherProfile?: string;
};

export const DescribePublisherOutput = awsXmlStruct(
  Schema.Struct({
    PublisherId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(40).annotate({
            expected: "a string with at most 40 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-zA-Z]{12,40}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[0-9a-zA-Z]{12,40}$",
          }),
        ),
    ),
    PublisherStatus: Schema.optionalKey(PublisherStatus),
    IdentityProvider: Schema.optionalKey(IdentityProvider),
    PublisherProfile: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(http:|https:)+[^\\s]+[\\w]$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^(http:|https:)+[^\\s]+[\\w]$",
          }),
        ),
    ),
  }),
);

export type DescribeResourceScanInput = { readonly ResourceScanId: string };

export const DescribeResourceScanInput = Schema.Struct({
  ResourceScanId: Schema.String,
});

export type DescribeResourceScanOutput = {
  readonly ResourceScanId?: string;
  readonly Status?: ResourceScanStatus;
  readonly StatusReason?: string;
  readonly StartTime?: string;
  readonly EndTime?: string;
  readonly PercentageCompleted?: number;
  readonly ResourceTypes?: globalThis.ReadonlyArray<string>;
  readonly ResourcesScanned?: number;
  readonly ResourcesRead?: number;
  readonly ScanFilters?: globalThis.ReadonlyArray<ScanFilter>;
};

export const DescribeResourceScanOutput = awsXmlStruct(
  Schema.Struct({
    ResourceScanId: Schema.optionalKey(Schema.String),
    Status: Schema.optionalKey(ResourceScanStatus),
    StatusReason: Schema.optionalKey(Schema.String),
    StartTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    EndTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    PercentageCompleted: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ResourceTypes: Schema.optionalKey(
      awsXmlList(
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
        ),
        "member",
        true,
      ),
    ),
    ResourcesScanned: Schema.optionalKey(Schema.Finite),
    ResourcesRead: Schema.optionalKey(Schema.Finite),
    ScanFilters: Schema.optionalKey(
      awsXmlList(
        Schema.Array(ScanFilter)
          .check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          )
          .check(
            Schema.isMaxLength(1).annotate({
              expected: "a value with a length of at most 1",
            }),
          ),
        "member",
        true,
      ),
    ),
  }),
);

export type ResourceScanNotFoundException = { readonly Message?: string };

export const ResourceScanNotFoundException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  }),
);

export type DescribeStackDriftDetectionStatusInput = {
  readonly StackDriftDetectionId: string;
};

export const DescribeStackDriftDetectionStatusInput = Schema.Struct({
  StackDriftDetectionId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
  ),
});

export type DescribeStackDriftDetectionStatusOutput = {
  readonly StackId: string;
  readonly StackDriftDetectionId: string;
  readonly StackDriftStatus?: StackDriftStatus;
  readonly DetectionStatus: StackDriftDetectionStatus;
  readonly DetectionStatusReason?: string;
  readonly DriftedStackResourceCount?: number;
  readonly Timestamp: string;
};

export const DescribeStackDriftDetectionStatusOutput = Schema.Struct({
  StackId: Schema.String,
  StackDriftDetectionId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
  ),
  StackDriftStatus: Schema.optionalKey(StackDriftStatus),
  DetectionStatus: StackDriftDetectionStatus,
  DetectionStatusReason: Schema.optionalKey(Schema.String),
  DriftedStackResourceCount: Schema.optionalKey(Schema.Finite),
  Timestamp: Schema.String.annotate({ format: "date-time" }),
});

export type DescribeStackEventsInput = {
  readonly StackName: string;
  readonly NextToken?: string;
};

export const DescribeStackEventsInput = Schema.Struct({
  StackName: Schema.String,
  NextToken: Schema.optionalKey(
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
});

export type DescribeStackEventsOutput = {
  readonly StackEvents?: globalThis.ReadonlyArray<StackEvent>;
  readonly NextToken?: string;
};

export const DescribeStackEventsOutput = awsXmlStruct(
  Schema.Struct({
    StackEvents: Schema.optionalKey(
      awsXmlList(Schema.Array(StackEvent), "member", true),
    ),
    NextToken: Schema.optionalKey(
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
  }),
);

export type DescribeStackInstanceInput = {
  readonly StackSetName: string;
  readonly StackInstanceAccount: string;
  readonly StackInstanceRegion: string;
  readonly CallAs?: CallAs;
};

export const DescribeStackInstanceInput = Schema.Struct({
  StackSetName: Schema.String,
  StackInstanceAccount: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
      expected: "a string matching the RegExp ^[0-9]{12}$",
    }),
  ),
  StackInstanceRegion: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9-]{1,128}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9-]{1,128}$",
    }),
  ),
  CallAs: Schema.optionalKey(CallAs),
});

export type DescribeStackInstanceOutput = {
  readonly StackInstance?: StackInstance;
};

export const DescribeStackInstanceOutput = awsXmlStruct(
  Schema.Struct({ StackInstance: Schema.optionalKey(StackInstance) }),
);

export type StackInstanceNotFoundException = { readonly Message?: string };

export const StackInstanceNotFoundException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  }),
);

export type DescribeStackRefactorInput = { readonly StackRefactorId: string };

export const DescribeStackRefactorInput = Schema.Struct({
  StackRefactorId: Schema.String,
});

export type DescribeStackRefactorOutput = {
  readonly Description?: string;
  readonly StackRefactorId?: string;
  readonly StackIds?: globalThis.ReadonlyArray<string>;
  readonly ExecutionStatus?: StackRefactorExecutionStatus;
  readonly ExecutionStatusReason?: string;
  readonly Status?: StackRefactorStatus;
  readonly StatusReason?: string;
};

export const DescribeStackRefactorOutput = awsXmlStruct(
  Schema.Struct({
    Description: Schema.optionalKey(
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
    StackRefactorId: Schema.optionalKey(Schema.String),
    StackIds: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    ExecutionStatus: Schema.optionalKey(StackRefactorExecutionStatus),
    ExecutionStatusReason: Schema.optionalKey(Schema.String),
    Status: Schema.optionalKey(StackRefactorStatus),
    StatusReason: Schema.optionalKey(Schema.String),
  }),
);

export type StackRefactorNotFoundException = { readonly Message?: string };

export const StackRefactorNotFoundException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  }),
);

export type DescribeStackResourceInput = {
  readonly StackName: string;
  readonly LogicalResourceId: string;
};

export const DescribeStackResourceInput = Schema.Struct({
  StackName: Schema.String,
  LogicalResourceId: Schema.String,
});

export type DescribeStackResourceOutput = {
  readonly StackResourceDetail?: StackResourceDetail;
};

export const DescribeStackResourceOutput = awsXmlStruct(
  Schema.Struct({
    StackResourceDetail: Schema.optionalKey(StackResourceDetail),
  }),
);

export type DescribeStackResourceDriftsInput = {
  readonly StackName: string;
  readonly StackResourceDriftStatusFilters?: globalThis.ReadonlyArray<StackResourceDriftStatus>;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const DescribeStackResourceDriftsInput = Schema.Struct({
  StackName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)$",
    }),
  ),
  StackResourceDriftStatusFilters: Schema.optionalKey(
    awsXmlList(
      Schema.Array(StackResourceDriftStatus)
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxLength(4).annotate({
            expected: "a value with a length of at most 4",
          }),
        ),
      "member",
      true,
    ),
  ),
  NextToken: Schema.optionalKey(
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
  MaxResults: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  ),
});

export type DescribeStackResourceDriftsOutput = {
  readonly StackResourceDrifts: globalThis.ReadonlyArray<StackResourceDrift>;
  readonly NextToken?: string;
};

export const DescribeStackResourceDriftsOutput = Schema.Struct({
  StackResourceDrifts: awsXmlList(
    Schema.Array(StackResourceDrift),
    "member",
    true,
  ),
  NextToken: Schema.optionalKey(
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
});

export type DescribeStackResourcesInput = {
  readonly StackName?: string;
  readonly LogicalResourceId?: string;
  readonly PhysicalResourceId?: string;
};

export const DescribeStackResourcesInput = awsXmlStruct(
  Schema.Struct({
    StackName: Schema.optionalKey(Schema.String),
    LogicalResourceId: Schema.optionalKey(Schema.String),
    PhysicalResourceId: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeStackResourcesOutput = {
  readonly StackResources?: globalThis.ReadonlyArray<StackResource>;
};

export const DescribeStackResourcesOutput = awsXmlStruct(
  Schema.Struct({
    StackResources: Schema.optionalKey(
      awsXmlList(Schema.Array(StackResource), "member", true),
    ),
  }),
);

export type DescribeStackSetInput = {
  readonly StackSetName: string;
  readonly CallAs?: CallAs;
};

export const DescribeStackSetInput = Schema.Struct({
  StackSetName: Schema.String,
  CallAs: Schema.optionalKey(CallAs),
});

export type DescribeStackSetOutput = { readonly StackSet?: StackSet };

export const DescribeStackSetOutput = awsXmlStruct(
  Schema.Struct({ StackSet: Schema.optionalKey(StackSet) }),
);

export type DescribeStackSetOperationInput = {
  readonly StackSetName: string;
  readonly OperationId: string;
  readonly CallAs?: CallAs;
};

export const DescribeStackSetOperationInput = Schema.Struct({
  StackSetName: Schema.String,
  OperationId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
      }),
    ),
  CallAs: Schema.optionalKey(CallAs),
});

export type DescribeStackSetOperationOutput = {
  readonly StackSetOperation?: StackSetOperation;
};

export const DescribeStackSetOperationOutput = awsXmlStruct(
  Schema.Struct({ StackSetOperation: Schema.optionalKey(StackSetOperation) }),
);

export type DescribeStacksInput = {
  readonly StackName?: string;
  readonly NextToken?: string;
};

export const DescribeStacksInput = awsXmlStruct(
  Schema.Struct({
    StackName: Schema.optionalKey(Schema.String),
    NextToken: Schema.optionalKey(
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
  }),
);

export type DescribeStacksOutput = {
  readonly Stacks?: globalThis.ReadonlyArray<Stack>;
  readonly NextToken?: string;
};

export const DescribeStacksOutput = awsXmlStruct(
  Schema.Struct({
    Stacks: Schema.optionalKey(awsXmlList(Schema.Array(Stack), "member", true)),
    NextToken: Schema.optionalKey(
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
  }),
);

export type DescribeTypeInput = {
  readonly Type?: RegistryType;
  readonly TypeName?: string;
  readonly Arn?: string;
  readonly VersionId?: string;
  readonly PublisherId?: string;
  readonly PublicVersionNumber?: string;
};

export const DescribeTypeInput = awsXmlStruct(
  Schema.Struct({
    Type: Schema.optionalKey(RegistryType),
    TypeName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(204).annotate({
            expected: "a string with at most 204 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
          }),
        ),
    ),
    Arn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+$",
          }),
        ),
    ),
    VersionId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z0-9-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z0-9-]+$",
          }),
        ),
    ),
    PublisherId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(40).annotate({
            expected: "a string with at most 40 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-zA-Z]{12,40}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[0-9a-zA-Z]{12,40}$",
          }),
        ),
    ),
    PublicVersionNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(5).annotate({
          expected: "a string with at least 5 code points",
        }),
      ).check(
        Schema.isPattern(
          new globalThis.RegExp("^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(.*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(.*)$",
        }),
      ),
    ),
  }),
);

export type DescribeTypeOutput = {
  readonly Arn?: string;
  readonly Type?: RegistryType;
  readonly TypeName?: string;
  readonly DefaultVersionId?: string;
  readonly IsDefaultVersion?: boolean;
  readonly TypeTestsStatus?: TypeTestsStatus;
  readonly TypeTestsStatusDescription?: string;
  readonly Description?: string;
  readonly Schema?: string;
  readonly ProvisioningType?: ProvisioningType;
  readonly DeprecatedStatus?: DeprecatedStatus;
  readonly LoggingConfig?: LoggingConfig;
  readonly RequiredActivatedTypes?: globalThis.ReadonlyArray<RequiredActivatedType>;
  readonly ExecutionRoleArn?: string;
  readonly Visibility?: Visibility;
  readonly SourceUrl?: string;
  readonly DocumentationUrl?: string;
  readonly LastUpdated?: string;
  readonly TimeCreated?: string;
  readonly ConfigurationSchema?: string;
  readonly PublisherId?: string;
  readonly OriginalTypeName?: string;
  readonly OriginalTypeArn?: string;
  readonly PublicVersionNumber?: string;
  readonly LatestPublicVersion?: string;
  readonly IsActivated?: boolean;
  readonly AutoUpdate?: boolean;
};

export const DescribeTypeOutput = awsXmlStruct(
  Schema.Struct({
    Arn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+$",
          }),
        ),
    ),
    Type: Schema.optionalKey(RegistryType),
    TypeName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(204).annotate({
            expected: "a string with at most 204 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
          }),
        ),
    ),
    DefaultVersionId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z0-9-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z0-9-]+$",
          }),
        ),
    ),
    IsDefaultVersion: Schema.optionalKey(Schema.Boolean),
    TypeTestsStatus: Schema.optionalKey(TypeTestsStatus),
    TypeTestsStatusDescription: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\s\\S]+$",
          }),
        ),
    ),
    Description: Schema.optionalKey(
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
    Schema: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(16777216).annotate({
          expected: "a string with at most 16777216 code points",
        }),
      ),
    ),
    ProvisioningType: Schema.optionalKey(ProvisioningType),
    DeprecatedStatus: Schema.optionalKey(DeprecatedStatus),
    LoggingConfig: Schema.optionalKey(LoggingConfig),
    RequiredActivatedTypes: Schema.optionalKey(
      awsXmlList(Schema.Array(RequiredActivatedType), "member", true),
    ),
    ExecutionRoleArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^arn:.+:iam::[0-9]{12}:role\\/.+$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:.+:iam::[0-9]{12}:role\\/.+$",
          }),
        ),
    ),
    Visibility: Schema.optionalKey(Visibility),
    SourceUrl: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      ),
    ),
    DocumentationUrl: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      ),
    ),
    LastUpdated: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    TimeCreated: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    ConfigurationSchema: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(60000).annotate({
            expected: "a string with at most 60000 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\s\\S]+$",
          }),
        ),
    ),
    PublisherId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(40).annotate({
            expected: "a string with at most 40 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-zA-Z]{12,40}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[0-9a-zA-Z]{12,40}$",
          }),
        ),
    ),
    OriginalTypeName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(204).annotate({
            expected: "a string with at most 204 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
          }),
        ),
    ),
    OriginalTypeArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+$",
          }),
        ),
    ),
    PublicVersionNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(5).annotate({
          expected: "a string with at least 5 code points",
        }),
      ).check(
        Schema.isPattern(
          new globalThis.RegExp("^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(.*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(.*)$",
        }),
      ),
    ),
    LatestPublicVersion: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(5).annotate({
          expected: "a string with at least 5 code points",
        }),
      ).check(
        Schema.isPattern(
          new globalThis.RegExp("^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(.*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(.*)$",
        }),
      ),
    ),
    IsActivated: Schema.optionalKey(Schema.Boolean),
    AutoUpdate: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DescribeTypeRegistrationInput = {
  readonly RegistrationToken: string;
};

export const DescribeTypeRegistrationInput = Schema.Struct({
  RegistrationToken: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
      }),
    ),
});

export type DescribeTypeRegistrationOutput = {
  readonly ProgressStatus?: RegistrationStatus;
  readonly Description?: string;
  readonly TypeArn?: string;
  readonly TypeVersionArn?: string;
};

export const DescribeTypeRegistrationOutput = awsXmlStruct(
  Schema.Struct({
    ProgressStatus: Schema.optionalKey(RegistrationStatus),
    Description: Schema.optionalKey(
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
    TypeArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+$",
          }),
        ),
    ),
    TypeVersionArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+$",
          }),
        ),
    ),
  }),
);

export type DetectStackDriftInput = {
  readonly StackName: string;
  readonly LogicalResourceIds?: globalThis.ReadonlyArray<string>;
};

export const DetectStackDriftInput = Schema.Struct({
  StackName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)$",
    }),
  ),
  LogicalResourceIds: Schema.optionalKey(
    awsXmlList(
      Schema.Array(Schema.String)
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxLength(200).annotate({
            expected: "a value with a length of at most 200",
          }),
        ),
      "member",
      true,
    ),
  ),
});

export type DetectStackDriftOutput = { readonly StackDriftDetectionId: string };

export const DetectStackDriftOutput = Schema.Struct({
  StackDriftDetectionId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
  ),
});

export type DetectStackResourceDriftInput = {
  readonly StackName: string;
  readonly LogicalResourceId: string;
};

export const DetectStackResourceDriftInput = Schema.Struct({
  StackName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)$",
    }),
  ),
  LogicalResourceId: Schema.String,
});

export type DetectStackResourceDriftOutput = {
  readonly StackResourceDrift: StackResourceDrift;
};

export const DetectStackResourceDriftOutput = Schema.Struct({
  StackResourceDrift: StackResourceDrift,
});

export type DetectStackSetDriftInput = {
  readonly StackSetName: string;
  readonly OperationPreferences?: StackSetOperationPreferences;
  readonly OperationId?: string;
  readonly CallAs?: CallAs;
};

export const DetectStackSetDriftInput = Schema.Struct({
  StackSetName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?$",
    }),
  ),
  OperationPreferences: Schema.optionalKey(StackSetOperationPreferences),
  OperationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
        }),
      ),
  ),
  CallAs: Schema.optionalKey(CallAs),
});

export type DetectStackSetDriftOutput = { readonly OperationId?: string };

export const DetectStackSetDriftOutput = awsXmlStruct(
  Schema.Struct({
    OperationId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
          }),
        ),
    ),
  }),
);

export type EstimateTemplateCostInput = {
  readonly TemplateBody?: string;
  readonly TemplateURL?: string;
  readonly Parameters?: globalThis.ReadonlyArray<Parameter>;
};

export const EstimateTemplateCostInput = awsXmlStruct(
  Schema.Struct({
    TemplateBody: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    TemplateURL: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(5120).annotate({
          expected: "a string with at most 5120 code points",
        }),
      ),
    ),
    Parameters: Schema.optionalKey(
      awsXmlList(Schema.Array(Parameter), "member", true),
    ),
  }),
);

export type EstimateTemplateCostOutput = { readonly Url?: string };

export const EstimateTemplateCostOutput = awsXmlStruct(
  Schema.Struct({ Url: Schema.optionalKey(Schema.String) }),
);

export type ExecuteChangeSetInput = {
  readonly ChangeSetName: string;
  readonly StackName?: string;
  readonly ClientRequestToken?: string;
  readonly DisableRollback?: boolean;
  readonly RetainExceptOnCreate?: boolean;
};

export const ExecuteChangeSetInput = Schema.Struct({
  ChangeSetName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:/]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:/]*$",
      }),
    ),
  StackName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)$",
      }),
    ),
  ),
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
        }),
      ),
  ),
  DisableRollback: Schema.optionalKey(Schema.Boolean),
  RetainExceptOnCreate: Schema.optionalKey(Schema.Boolean),
});

export type ExecuteChangeSetOutput = { readonly [x: string]: Schema.Json };

export const ExecuteChangeSetOutput = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type ExecuteStackRefactorInput = { readonly StackRefactorId: string };

export const ExecuteStackRefactorInput = Schema.Struct({
  StackRefactorId: Schema.String,
});

export type GetGeneratedTemplateInput = {
  readonly Format?: TemplateFormat;
  readonly GeneratedTemplateName: string;
};

export const GetGeneratedTemplateInput = Schema.Struct({
  Format: Schema.optionalKey(TemplateFormat),
  GeneratedTemplateName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
});

export type GetGeneratedTemplateOutput = {
  readonly Status?: GeneratedTemplateStatus;
  readonly TemplateBody?: string;
};

export const GetGeneratedTemplateOutput = awsXmlStruct(
  Schema.Struct({
    Status: Schema.optionalKey(GeneratedTemplateStatus),
    TemplateBody: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
  }),
);

export type GetHookResultInput = { readonly HookResultId?: string };

export const GetHookResultInput = awsXmlStruct(
  Schema.Struct({
    HookResultId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(36).annotate({
          expected: "a string with at least 36 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(36).annotate({
            expected: "a string with at most 36 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
          }),
        ),
    ),
  }),
);

export type GetHookResultOutput = {
  readonly HookResultId?: string;
  readonly InvocationPoint?: HookInvocationPoint;
  readonly FailureMode?: HookFailureMode;
  readonly TypeName?: string;
  readonly OriginalTypeName?: string;
  readonly TypeVersionId?: string;
  readonly TypeConfigurationVersionId?: string;
  readonly TypeArn?: string;
  readonly Status?: HookStatus;
  readonly HookStatusReason?: string;
  readonly InvokedAt?: string;
  readonly Target?: HookTarget;
  readonly Annotations?: globalThis.ReadonlyArray<Annotation>;
};

export const GetHookResultOutput = awsXmlStruct(
  Schema.Struct({
    HookResultId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(36).annotate({
          expected: "a string with at least 36 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(36).annotate({
            expected: "a string with at most 36 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
          }),
        ),
    ),
    InvocationPoint: Schema.optionalKey(HookInvocationPoint),
    FailureMode: Schema.optionalKey(HookFailureMode),
    TypeName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(196).annotate({
          expected: "a string with at most 196 code points",
        }),
      ),
    ),
    OriginalTypeName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(196).annotate({
          expected: "a string with at most 196 code points",
        }),
      ),
    ),
    TypeVersionId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z0-9-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z0-9-]+$",
          }),
        ),
    ),
    TypeConfigurationVersionId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z0-9-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z0-9-]+$",
          }),
        ),
    ),
    TypeArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/hook\\/[A-Za-z0-9-]+\\/?$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/hook\\/[A-Za-z0-9-]+\\/?$",
          }),
        ),
    ),
    Status: Schema.optionalKey(HookStatus),
    HookStatusReason: Schema.optionalKey(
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
    InvokedAt: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Target: Schema.optionalKey(HookTarget),
    Annotations: Schema.optionalKey(
      awsXmlList(Schema.Array(Annotation), "member", true),
    ),
  }),
);

export type HookResultNotFoundException = { readonly Message?: string };

export const HookResultNotFoundException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  }),
);

export type GetStackPolicyInput = { readonly StackName: string };

export const GetStackPolicyInput = Schema.Struct({ StackName: Schema.String });

export type GetStackPolicyOutput = { readonly StackPolicyBody?: string };

export const GetStackPolicyOutput = awsXmlStruct(
  Schema.Struct({
    StackPolicyBody: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(16384).annotate({
          expected: "a string with at most 16384 code points",
        }),
      ),
    ),
  }),
);

export type GetTemplateInput = {
  readonly StackName?: string;
  readonly ChangeSetName?: string;
  readonly TemplateStage?: TemplateStage;
};

export const GetTemplateInput = awsXmlStruct(
  Schema.Struct({
    StackName: Schema.optionalKey(Schema.String),
    ChangeSetName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:/]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:/]*$",
          }),
        ),
    ),
    TemplateStage: Schema.optionalKey(TemplateStage),
  }),
);

export type GetTemplateOutput = {
  readonly TemplateBody?: string;
  readonly StagesAvailable?: globalThis.ReadonlyArray<TemplateStage>;
};

export const GetTemplateOutput = awsXmlStruct(
  Schema.Struct({
    TemplateBody: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    StagesAvailable: Schema.optionalKey(
      awsXmlList(Schema.Array(TemplateStage), "member", true),
    ),
  }),
);

export type GetTemplateSummaryInput = {
  readonly TemplateBody?: string;
  readonly TemplateURL?: string;
  readonly StackName?: string;
  readonly StackSetName?: string;
  readonly CallAs?: CallAs;
  readonly TemplateSummaryConfig?: TemplateSummaryConfig;
};

export const GetTemplateSummaryInput = awsXmlStruct(
  Schema.Struct({
    TemplateBody: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    TemplateURL: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(5120).annotate({
          expected: "a string with at most 5120 code points",
        }),
      ),
    ),
    StackName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)$",
        }),
      ),
    ),
    StackSetName: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?$",
        }),
      ),
    ),
    CallAs: Schema.optionalKey(CallAs),
    TemplateSummaryConfig: Schema.optionalKey(TemplateSummaryConfig),
  }),
);

export type GetTemplateSummaryOutput = {
  readonly Parameters?: globalThis.ReadonlyArray<ParameterDeclaration>;
  readonly Description?: string;
  readonly Capabilities?: globalThis.ReadonlyArray<Capability>;
  readonly CapabilitiesReason?: string;
  readonly ResourceTypes?: globalThis.ReadonlyArray<string>;
  readonly Version?: string;
  readonly Metadata?: string;
  readonly DeclaredTransforms?: globalThis.ReadonlyArray<string>;
  readonly ResourceIdentifierSummaries?: globalThis.ReadonlyArray<ResourceIdentifierSummary>;
  readonly Warnings?: Warnings;
};

export const GetTemplateSummaryOutput = awsXmlStruct(
  Schema.Struct({
    Parameters: Schema.optionalKey(
      awsXmlList(Schema.Array(ParameterDeclaration), "member", true),
    ),
    Description: Schema.optionalKey(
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
    Capabilities: Schema.optionalKey(
      awsXmlList(Schema.Array(Capability), "member", true),
    ),
    CapabilitiesReason: Schema.optionalKey(Schema.String),
    ResourceTypes: Schema.optionalKey(
      awsXmlList(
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
        ),
        "member",
        true,
      ),
    ),
    Version: Schema.optionalKey(Schema.String),
    Metadata: Schema.optionalKey(Schema.String),
    DeclaredTransforms: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    ResourceIdentifierSummaries: Schema.optionalKey(
      awsXmlList(Schema.Array(ResourceIdentifierSummary), "member", true),
    ),
    Warnings: Schema.optionalKey(Warnings),
  }),
);

export type ImportStacksToStackSetInput = {
  readonly StackSetName: string;
  readonly StackIds?: globalThis.ReadonlyArray<string>;
  readonly StackIdsUrl?: string;
  readonly OrganizationalUnitIds?: globalThis.ReadonlyArray<string>;
  readonly OperationPreferences?: StackSetOperationPreferences;
  readonly OperationId?: string;
  readonly CallAs?: CallAs;
};

export const ImportStacksToStackSetInput = Schema.Struct({
  StackSetName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?$",
    }),
  ),
  StackIds: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "member", true),
  ),
  StackIdsUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(5120).annotate({
          expected: "a string with at most 5120 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(s3:\\/\\/|http(s?):\\/\\/).+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(s3:\\/\\/|http(s?):\\/\\/).+$",
        }),
      ),
  ),
  OrganizationalUnitIds: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(ou-[a-z0-9]{4,32}-[a-z0-9]{8,32}|r-[a-z0-9]{4,32})$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(ou-[a-z0-9]{4,32}-[a-z0-9]{8,32}|r-[a-z0-9]{4,32})$",
          }),
        ),
      ),
      "member",
      true,
    ),
  ),
  OperationPreferences: Schema.optionalKey(StackSetOperationPreferences),
  OperationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
        }),
      ),
  ),
  CallAs: Schema.optionalKey(CallAs),
});

export type ImportStacksToStackSetOutput = { readonly OperationId?: string };

export const ImportStacksToStackSetOutput = awsXmlStruct(
  Schema.Struct({
    OperationId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
          }),
        ),
    ),
  }),
);

export type StackNotFoundException = { readonly Message?: string };

export const StackNotFoundException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  }),
);

export type ListChangeSetsInput = {
  readonly StackName: string;
  readonly NextToken?: string;
};

export const ListChangeSetsInput = Schema.Struct({
  StackName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)$",
    }),
  ),
  NextToken: Schema.optionalKey(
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
});

export type ListChangeSetsOutput = {
  readonly Summaries?: globalThis.ReadonlyArray<ChangeSetSummary>;
  readonly NextToken?: string;
};

export const ListChangeSetsOutput = awsXmlStruct(
  Schema.Struct({
    Summaries: Schema.optionalKey(
      awsXmlList(Schema.Array(ChangeSetSummary), "member", true),
    ),
    NextToken: Schema.optionalKey(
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
  }),
);

export type ListExportsInput = { readonly NextToken?: string };

export const ListExportsInput = awsXmlStruct(
  Schema.Struct({
    NextToken: Schema.optionalKey(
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
  }),
);

export type ListExportsOutput = {
  readonly Exports?: globalThis.ReadonlyArray<Export>;
  readonly NextToken?: string;
};

export const ListExportsOutput = awsXmlStruct(
  Schema.Struct({
    Exports: Schema.optionalKey(
      awsXmlList(Schema.Array(Export), "member", true),
    ),
    NextToken: Schema.optionalKey(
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
  }),
);

export type ListGeneratedTemplatesInput = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListGeneratedTemplatesInput = awsXmlStruct(
  Schema.Struct({
    NextToken: Schema.optionalKey(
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
    MaxResults: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListGeneratedTemplatesOutput = {
  readonly Summaries?: globalThis.ReadonlyArray<TemplateSummary>;
  readonly NextToken?: string;
};

export const ListGeneratedTemplatesOutput = awsXmlStruct(
  Schema.Struct({
    Summaries: Schema.optionalKey(
      awsXmlList(Schema.Array(TemplateSummary), "member", true),
    ),
    NextToken: Schema.optionalKey(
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
  }),
);

export type ListHookResultsInput = {
  readonly TargetType?: ListHookResultsTargetType;
  readonly TargetId?: string;
  readonly TypeArn?: string;
  readonly Status?: HookStatus;
  readonly NextToken?: string;
};

export const ListHookResultsInput = awsXmlStruct(
  Schema.Struct({
    TargetType: Schema.optionalKey(ListHookResultsTargetType),
    TargetId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:/]*|^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:/]*|^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
          }),
        ),
    ),
    TypeArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/hook\\/[A-Za-z0-9-]+\\/?$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/hook\\/[A-Za-z0-9-]+\\/?$",
          }),
        ),
    ),
    Status: Schema.optionalKey(HookStatus),
    NextToken: Schema.optionalKey(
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
  }),
);

export type ListHookResultsOutput = {
  readonly TargetType?: ListHookResultsTargetType;
  readonly TargetId?: string;
  readonly HookResults?: globalThis.ReadonlyArray<HookResultSummary>;
  readonly NextToken?: string;
};

export const ListHookResultsOutput = awsXmlStruct(
  Schema.Struct({
    TargetType: Schema.optionalKey(ListHookResultsTargetType),
    TargetId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:/]*|^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:/]*|^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
          }),
        ),
    ),
    HookResults: Schema.optionalKey(
      awsXmlList(Schema.Array(HookResultSummary), "member", true),
    ),
    NextToken: Schema.optionalKey(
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
  }),
);

export type ListImportsInput = {
  readonly ExportName: string;
  readonly NextToken?: string;
};

export const ListImportsInput = Schema.Struct({
  ExportName: Schema.String,
  NextToken: Schema.optionalKey(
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
});

export type ListImportsOutput = {
  readonly Imports?: globalThis.ReadonlyArray<string>;
  readonly NextToken?: string;
};

export const ListImportsOutput = awsXmlStruct(
  Schema.Struct({
    Imports: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    NextToken: Schema.optionalKey(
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
  }),
);

export type ListResourceScanRelatedResourcesInput = {
  readonly ResourceScanId: string;
  readonly Resources: globalThis.ReadonlyArray<ScannedResourceIdentifier>;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListResourceScanRelatedResourcesInput = Schema.Struct({
  ResourceScanId: Schema.String,
  Resources: awsXmlList(
    Schema.Array(ScannedResourceIdentifier),
    "member",
    true,
  ),
  NextToken: Schema.optionalKey(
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
  MaxResults: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  ),
});

export type ListResourceScanRelatedResourcesOutput = {
  readonly RelatedResources?: globalThis.ReadonlyArray<ScannedResource>;
  readonly NextToken?: string;
};

export const ListResourceScanRelatedResourcesOutput = awsXmlStruct(
  Schema.Struct({
    RelatedResources: Schema.optionalKey(
      awsXmlList(Schema.Array(ScannedResource), "member", true),
    ),
    NextToken: Schema.optionalKey(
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
  }),
);

export type ResourceScanInProgressException = { readonly Message?: string };

export const ResourceScanInProgressException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  }),
);

export type ListResourceScanResourcesInput = {
  readonly ResourceScanId: string;
  readonly ResourceIdentifier?: string;
  readonly ResourceTypePrefix?: string;
  readonly TagKey?: string;
  readonly TagValue?: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListResourceScanResourcesInput = Schema.Struct({
  ResourceScanId: Schema.String,
  ResourceIdentifier: Schema.optionalKey(Schema.String),
  ResourceTypePrefix: Schema.optionalKey(Schema.String),
  TagKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  TagValue: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  NextToken: Schema.optionalKey(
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
  MaxResults: Schema.optionalKey(Schema.Finite),
});

export type ListResourceScanResourcesOutput = {
  readonly Resources?: globalThis.ReadonlyArray<ScannedResource>;
  readonly NextToken?: string;
};

export const ListResourceScanResourcesOutput = awsXmlStruct(
  Schema.Struct({
    Resources: Schema.optionalKey(
      awsXmlList(Schema.Array(ScannedResource), "member", true),
    ),
    NextToken: Schema.optionalKey(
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
  }),
);

export type ListResourceScansInput = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly ScanTypeFilter?: ScanType;
};

export const ListResourceScansInput = awsXmlStruct(
  Schema.Struct({
    NextToken: Schema.optionalKey(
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
    MaxResults: Schema.optionalKey(Schema.Finite),
    ScanTypeFilter: Schema.optionalKey(ScanType),
  }),
);

export type ListResourceScansOutput = {
  readonly ResourceScanSummaries?: globalThis.ReadonlyArray<ResourceScanSummary>;
  readonly NextToken?: string;
};

export const ListResourceScansOutput = awsXmlStruct(
  Schema.Struct({
    ResourceScanSummaries: Schema.optionalKey(
      awsXmlList(Schema.Array(ResourceScanSummary), "member", true),
    ),
    NextToken: Schema.optionalKey(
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
  }),
);

export type ListStackInstanceResourceDriftsInput = {
  readonly StackSetName: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly StackInstanceResourceDriftStatuses?: globalThis.ReadonlyArray<StackResourceDriftStatus>;
  readonly StackInstanceAccount: string;
  readonly StackInstanceRegion: string;
  readonly OperationId: string;
  readonly CallAs?: CallAs;
};

export const ListStackInstanceResourceDriftsInput = Schema.Struct({
  StackSetName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?$",
    }),
  ),
  NextToken: Schema.optionalKey(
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
  MaxResults: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  ),
  StackInstanceResourceDriftStatuses: Schema.optionalKey(
    awsXmlList(
      Schema.Array(StackResourceDriftStatus)
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxLength(4).annotate({
            expected: "a value with a length of at most 4",
          }),
        ),
      "member",
      true,
    ),
  ),
  StackInstanceAccount: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
      expected: "a string matching the RegExp ^[0-9]{12}$",
    }),
  ),
  StackInstanceRegion: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9-]{1,128}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9-]{1,128}$",
    }),
  ),
  OperationId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
      }),
    ),
  CallAs: Schema.optionalKey(CallAs),
});

export type ListStackInstanceResourceDriftsOutput = {
  readonly Summaries?: globalThis.ReadonlyArray<StackInstanceResourceDriftsSummary>;
  readonly NextToken?: string;
};

export const ListStackInstanceResourceDriftsOutput = awsXmlStruct(
  Schema.Struct({
    Summaries: Schema.optionalKey(
      awsXmlList(
        Schema.Array(StackInstanceResourceDriftsSummary),
        "member",
        true,
      ),
    ),
    NextToken: Schema.optionalKey(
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
  }),
);

export type ListStackInstancesInput = {
  readonly StackSetName: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly Filters?: globalThis.ReadonlyArray<StackInstanceFilter>;
  readonly StackInstanceAccount?: string;
  readonly StackInstanceRegion?: string;
  readonly CallAs?: CallAs;
};

export const ListStackInstancesInput = Schema.Struct({
  StackSetName: Schema.String,
  NextToken: Schema.optionalKey(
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
  MaxResults: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  ),
  Filters: Schema.optionalKey(
    awsXmlList(
      Schema.Array(StackInstanceFilter)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(3).annotate({
            expected: "a value with a length of at most 3",
          }),
        ),
      "member",
      true,
    ),
  ),
  StackInstanceAccount: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  StackInstanceRegion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9-]{1,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9-]{1,128}$",
      }),
    ),
  ),
  CallAs: Schema.optionalKey(CallAs),
});

export type ListStackInstancesOutput = {
  readonly Summaries?: globalThis.ReadonlyArray<StackInstanceSummary>;
  readonly NextToken?: string;
};

export const ListStackInstancesOutput = awsXmlStruct(
  Schema.Struct({
    Summaries: Schema.optionalKey(
      awsXmlList(Schema.Array(StackInstanceSummary), "member", true),
    ),
    NextToken: Schema.optionalKey(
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
  }),
);

export type ListStackRefactorActionsInput = {
  readonly StackRefactorId: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListStackRefactorActionsInput = Schema.Struct({
  StackRefactorId: Schema.String,
  NextToken: Schema.optionalKey(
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
  MaxResults: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  ),
});

export type ListStackRefactorActionsOutput = {
  readonly StackRefactorActions: globalThis.ReadonlyArray<StackRefactorAction>;
  readonly NextToken?: string;
};

export const ListStackRefactorActionsOutput = Schema.Struct({
  StackRefactorActions: awsXmlList(
    Schema.Array(StackRefactorAction),
    "member",
    true,
  ),
  NextToken: Schema.optionalKey(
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
});

export type ListStackRefactorsInput = {
  readonly ExecutionStatusFilter?: globalThis.ReadonlyArray<StackRefactorExecutionStatus>;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListStackRefactorsInput = awsXmlStruct(
  Schema.Struct({
    ExecutionStatusFilter: Schema.optionalKey(
      awsXmlList(Schema.Array(StackRefactorExecutionStatus), "member", true),
    ),
    NextToken: Schema.optionalKey(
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
    MaxResults: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListStackRefactorsOutput = {
  readonly StackRefactorSummaries: globalThis.ReadonlyArray<StackRefactorSummary>;
  readonly NextToken?: string;
};

export const ListStackRefactorsOutput = Schema.Struct({
  StackRefactorSummaries: awsXmlList(
    Schema.Array(StackRefactorSummary),
    "member",
    true,
  ),
  NextToken: Schema.optionalKey(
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
});

export type ListStackResourcesInput = {
  readonly StackName: string;
  readonly NextToken?: string;
};

export const ListStackResourcesInput = Schema.Struct({
  StackName: Schema.String,
  NextToken: Schema.optionalKey(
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
});

export type ListStackResourcesOutput = {
  readonly StackResourceSummaries?: globalThis.ReadonlyArray<StackResourceSummary>;
  readonly NextToken?: string;
};

export const ListStackResourcesOutput = awsXmlStruct(
  Schema.Struct({
    StackResourceSummaries: Schema.optionalKey(
      awsXmlList(Schema.Array(StackResourceSummary), "member", true),
    ),
    NextToken: Schema.optionalKey(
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
  }),
);

export type ListStackSetAutoDeploymentTargetsInput = {
  readonly StackSetName: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly CallAs?: CallAs;
};

export const ListStackSetAutoDeploymentTargetsInput = Schema.Struct({
  StackSetName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?$",
    }),
  ),
  NextToken: Schema.optionalKey(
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
  MaxResults: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  ),
  CallAs: Schema.optionalKey(CallAs),
});

export type ListStackSetAutoDeploymentTargetsOutput = {
  readonly Summaries?: globalThis.ReadonlyArray<StackSetAutoDeploymentTargetSummary>;
  readonly NextToken?: string;
};

export const ListStackSetAutoDeploymentTargetsOutput = awsXmlStruct(
  Schema.Struct({
    Summaries: Schema.optionalKey(
      awsXmlList(
        Schema.Array(StackSetAutoDeploymentTargetSummary),
        "member",
        true,
      ),
    ),
    NextToken: Schema.optionalKey(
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
  }),
);

export type ListStackSetOperationResultsInput = {
  readonly StackSetName: string;
  readonly OperationId: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly CallAs?: CallAs;
  readonly Filters?: globalThis.ReadonlyArray<OperationResultFilter>;
};

export const ListStackSetOperationResultsInput = Schema.Struct({
  StackSetName: Schema.String,
  OperationId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
      }),
    ),
  NextToken: Schema.optionalKey(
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
  MaxResults: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  ),
  CallAs: Schema.optionalKey(CallAs),
  Filters: Schema.optionalKey(
    awsXmlList(
      Schema.Array(OperationResultFilter)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
      "member",
      true,
    ),
  ),
});

export type ListStackSetOperationResultsOutput = {
  readonly Summaries?: globalThis.ReadonlyArray<StackSetOperationResultSummary>;
  readonly NextToken?: string;
};

export const ListStackSetOperationResultsOutput = awsXmlStruct(
  Schema.Struct({
    Summaries: Schema.optionalKey(
      awsXmlList(Schema.Array(StackSetOperationResultSummary), "member", true),
    ),
    NextToken: Schema.optionalKey(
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
  }),
);

export type ListStackSetOperationsInput = {
  readonly StackSetName: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly CallAs?: CallAs;
};

export const ListStackSetOperationsInput = Schema.Struct({
  StackSetName: Schema.String,
  NextToken: Schema.optionalKey(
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
  MaxResults: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  ),
  CallAs: Schema.optionalKey(CallAs),
});

export type ListStackSetOperationsOutput = {
  readonly Summaries?: globalThis.ReadonlyArray<StackSetOperationSummary>;
  readonly NextToken?: string;
};

export const ListStackSetOperationsOutput = awsXmlStruct(
  Schema.Struct({
    Summaries: Schema.optionalKey(
      awsXmlList(Schema.Array(StackSetOperationSummary), "member", true),
    ),
    NextToken: Schema.optionalKey(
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
  }),
);

export type ListStackSetsInput = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly Status?: StackSetStatus;
  readonly CallAs?: CallAs;
};

export const ListStackSetsInput = awsXmlStruct(
  Schema.Struct({
    NextToken: Schema.optionalKey(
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
    MaxResults: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    Status: Schema.optionalKey(StackSetStatus),
    CallAs: Schema.optionalKey(CallAs),
  }),
);

export type ListStackSetsOutput = {
  readonly Summaries?: globalThis.ReadonlyArray<StackSetSummary>;
  readonly NextToken?: string;
};

export const ListStackSetsOutput = awsXmlStruct(
  Schema.Struct({
    Summaries: Schema.optionalKey(
      awsXmlList(Schema.Array(StackSetSummary), "member", true),
    ),
    NextToken: Schema.optionalKey(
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
  }),
);

export type ListStacksInput = {
  readonly NextToken?: string;
  readonly StackStatusFilter?: globalThis.ReadonlyArray<StackStatus>;
};

export const ListStacksInput = awsXmlStruct(
  Schema.Struct({
    NextToken: Schema.optionalKey(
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
    StackStatusFilter: Schema.optionalKey(
      awsXmlList(Schema.Array(StackStatus), "member", true),
    ),
  }),
);

export type ListStacksOutput = {
  readonly StackSummaries?: globalThis.ReadonlyArray<StackSummary>;
  readonly NextToken?: string;
};

export const ListStacksOutput = awsXmlStruct(
  Schema.Struct({
    StackSummaries: Schema.optionalKey(
      awsXmlList(Schema.Array(StackSummary), "member", true),
    ),
    NextToken: Schema.optionalKey(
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
  }),
);

export type ListTypeRegistrationsInput = {
  readonly Type?: RegistryType;
  readonly TypeName?: string;
  readonly TypeArn?: string;
  readonly RegistrationStatusFilter?: RegistrationStatus;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListTypeRegistrationsInput = awsXmlStruct(
  Schema.Struct({
    Type: Schema.optionalKey(RegistryType),
    TypeName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(204).annotate({
            expected: "a string with at most 204 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
          }),
        ),
    ),
    TypeArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+$",
          }),
        ),
    ),
    RegistrationStatusFilter: Schema.optionalKey(RegistrationStatus),
    MaxResults: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(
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
  }),
);

export type ListTypeRegistrationsOutput = {
  readonly RegistrationTokenList?: globalThis.ReadonlyArray<string>;
  readonly NextToken?: string;
};

export const ListTypeRegistrationsOutput = awsXmlStruct(
  Schema.Struct({
    RegistrationTokenList: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          )
            .check(
              Schema.isMaxCodePoints(128).annotate({
                expected: "a string with at most 128 code points",
              }),
            )
            .check(
              Schema.isPattern(
                new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
              ).annotate({
                expected:
                  "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
              }),
            ),
        ),
        "member",
        true,
      ),
    ),
    NextToken: Schema.optionalKey(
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
  }),
);

export type ListTypeVersionsInput = {
  readonly Type?: RegistryType;
  readonly TypeName?: string;
  readonly Arn?: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly DeprecatedStatus?: DeprecatedStatus;
  readonly PublisherId?: string;
};

export const ListTypeVersionsInput = awsXmlStruct(
  Schema.Struct({
    Type: Schema.optionalKey(RegistryType),
    TypeName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(204).annotate({
            expected: "a string with at most 204 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
          }),
        ),
    ),
    Arn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+$",
          }),
        ),
    ),
    MaxResults: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(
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
    DeprecatedStatus: Schema.optionalKey(DeprecatedStatus),
    PublisherId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(40).annotate({
            expected: "a string with at most 40 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-zA-Z]{12,40}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[0-9a-zA-Z]{12,40}$",
          }),
        ),
    ),
  }),
);

export type ListTypeVersionsOutput = {
  readonly TypeVersionSummaries?: globalThis.ReadonlyArray<TypeVersionSummary>;
  readonly NextToken?: string;
};

export const ListTypeVersionsOutput = awsXmlStruct(
  Schema.Struct({
    TypeVersionSummaries: Schema.optionalKey(
      awsXmlList(Schema.Array(TypeVersionSummary), "member", true),
    ),
    NextToken: Schema.optionalKey(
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
  }),
);

export type ListTypesInput = {
  readonly Visibility?: Visibility;
  readonly ProvisioningType?: ProvisioningType;
  readonly DeprecatedStatus?: DeprecatedStatus;
  readonly Type?: RegistryType;
  readonly Filters?: TypeFilters;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListTypesInput = awsXmlStruct(
  Schema.Struct({
    Visibility: Schema.optionalKey(Visibility),
    ProvisioningType: Schema.optionalKey(ProvisioningType),
    DeprecatedStatus: Schema.optionalKey(DeprecatedStatus),
    Type: Schema.optionalKey(RegistryType),
    Filters: Schema.optionalKey(TypeFilters),
    MaxResults: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(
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
  }),
);

export type ListTypesOutput = {
  readonly TypeSummaries?: globalThis.ReadonlyArray<TypeSummary>;
  readonly NextToken?: string;
};

export const ListTypesOutput = awsXmlStruct(
  Schema.Struct({
    TypeSummaries: Schema.optionalKey(
      awsXmlList(Schema.Array(TypeSummary), "member", true),
    ),
    NextToken: Schema.optionalKey(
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
  }),
);

export type PublishTypeInput = {
  readonly Type?: ThirdPartyType;
  readonly Arn?: string;
  readonly TypeName?: string;
  readonly PublicVersionNumber?: string;
};

export const PublishTypeInput = awsXmlStruct(
  Schema.Struct({
    Type: Schema.optionalKey(ThirdPartyType),
    Arn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\\/.+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\\/.+$",
          }),
        ),
    ),
    TypeName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(204).annotate({
            expected: "a string with at most 204 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
          }),
        ),
    ),
    PublicVersionNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(5).annotate({
          expected: "a string with at least 5 code points",
        }),
      ).check(
        Schema.isPattern(
          new globalThis.RegExp("^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(.*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(.*)$",
        }),
      ),
    ),
  }),
);

export type PublishTypeOutput = { readonly PublicTypeArn?: string };

export const PublishTypeOutput = awsXmlStruct(
  Schema.Struct({
    PublicTypeArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+$",
          }),
        ),
    ),
  }),
);

export type RecordHandlerProgressInput = {
  readonly BearerToken: string;
  readonly OperationStatus: OperationStatus;
  readonly CurrentOperationStatus?: OperationStatus;
  readonly StatusMessage?: string;
  readonly ErrorCode?: HandlerErrorCode;
  readonly ResourceModel?: string;
  readonly ClientRequestToken?: string;
};

export const RecordHandlerProgressInput = Schema.Struct({
  BearerToken: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  OperationStatus: OperationStatus,
  CurrentOperationStatus: Schema.optionalKey(OperationStatus),
  StatusMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  ErrorCode: Schema.optionalKey(HandlerErrorCode),
  ResourceModel: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(16384).annotate({
        expected: "a string with at most 16384 code points",
      }),
    ),
  ),
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
        }),
      ),
  ),
});

export type RecordHandlerProgressOutput = { readonly [x: string]: Schema.Json };

export const RecordHandlerProgressOutput = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type InvalidStateTransitionException = { readonly Message?: string };

export const InvalidStateTransitionException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  }),
);

export type OperationStatusCheckFailedException = { readonly Message?: string };

export const OperationStatusCheckFailedException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  }),
);

export type RegisterPublisherInput = {
  readonly AcceptTermsAndConditions?: boolean;
  readonly ConnectionArn?: string;
};

export const RegisterPublisherInput = awsXmlStruct(
  Schema.Struct({
    AcceptTermsAndConditions: Schema.optionalKey(Schema.Boolean),
    ConnectionArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws(-[\\w]+)*:.+:.+:[0-9]{12}:.+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws(-[\\w]+)*:.+:.+:[0-9]{12}:.+$",
          }),
        ),
    ),
  }),
);

export type RegisterPublisherOutput = { readonly PublisherId?: string };

export const RegisterPublisherOutput = awsXmlStruct(
  Schema.Struct({
    PublisherId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(40).annotate({
            expected: "a string with at most 40 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-zA-Z]{12,40}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[0-9a-zA-Z]{12,40}$",
          }),
        ),
    ),
  }),
);

export type RegisterTypeInput = {
  readonly Type?: RegistryType;
  readonly TypeName: string;
  readonly SchemaHandlerPackage: string;
  readonly LoggingConfig?: LoggingConfig;
  readonly ExecutionRoleArn?: string;
  readonly ClientRequestToken?: string;
};

export const RegisterTypeInput = Schema.Struct({
  Type: Schema.optionalKey(RegistryType),
  TypeName: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(204).annotate({
        expected: "a string with at most 204 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
      }),
    ),
  SchemaHandlerPackage: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(4096).annotate({
      expected: "a string with at most 4096 code points",
    }),
  ),
  LoggingConfig: Schema.optionalKey(LoggingConfig),
  ExecutionRoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^arn:.+:iam::[0-9]{12}:role\\/.+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:.+:iam::[0-9]{12}:role\\/.+$",
        }),
      ),
  ),
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
        }),
      ),
  ),
});

export type RegisterTypeOutput = { readonly RegistrationToken?: string };

export const RegisterTypeOutput = awsXmlStruct(
  Schema.Struct({
    RegistrationToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
          }),
        ),
    ),
  }),
);

export type RollbackStackInput = {
  readonly StackName: string;
  readonly RoleARN?: string;
  readonly ClientRequestToken?: string;
  readonly RetainExceptOnCreate?: boolean;
  readonly DeploymentConfig?: DeploymentConfig;
};

export const RollbackStackInput = Schema.Struct({
  StackName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)$",
    }),
  ),
  RoleARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
        }),
      ),
  ),
  RetainExceptOnCreate: Schema.optionalKey(Schema.Boolean),
  DeploymentConfig: Schema.optionalKey(DeploymentConfig),
});

export type RollbackStackOutput = {
  readonly StackId?: string;
  readonly OperationId?: string;
};

export const RollbackStackOutput = awsXmlStruct(
  Schema.Struct({
    StackId: Schema.optionalKey(Schema.String),
    OperationId: Schema.optionalKey(Schema.String),
  }),
);

export type SetStackPolicyInput = {
  readonly StackName: string;
  readonly StackPolicyBody?: string;
  readonly StackPolicyURL?: string;
};

export const SetStackPolicyInput = Schema.Struct({
  StackName: Schema.String,
  StackPolicyBody: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(16384).annotate({
        expected: "a string with at most 16384 code points",
      }),
    ),
  ),
  StackPolicyURL: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5120).annotate({
        expected: "a string with at most 5120 code points",
      }),
    ),
  ),
});

export type SetTypeConfigurationInput = {
  readonly TypeArn?: string;
  readonly Configuration: string;
  readonly ConfigurationAlias?: string;
  readonly TypeName?: string;
  readonly Type?: ThirdPartyType;
};

export const SetTypeConfigurationInput = Schema.Struct({
  TypeArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+$",
        }),
      ),
  ),
  Configuration: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(204800).annotate({
        expected: "a string with at most 204800 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\s\\S]+$",
      }),
    ),
  ConfigurationAlias: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9]{1,256}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9]{1,256}$",
        }),
      ),
  ),
  TypeName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(204).annotate({
          expected: "a string with at most 204 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
        }),
      ),
  ),
  Type: Schema.optionalKey(ThirdPartyType),
});

export type SetTypeConfigurationOutput = { readonly ConfigurationArn?: string };

export const SetTypeConfigurationOutput = awsXmlStruct(
  Schema.Struct({
    ConfigurationArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type-configuration\\/.+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type-configuration\\/.+$",
          }),
        ),
    ),
  }),
);

export type SetTypeDefaultVersionInput = {
  readonly Arn?: string;
  readonly Type?: RegistryType;
  readonly TypeName?: string;
  readonly VersionId?: string;
};

export const SetTypeDefaultVersionInput = awsXmlStruct(
  Schema.Struct({
    Arn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\\/.+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\\/.+$",
          }),
        ),
    ),
    Type: Schema.optionalKey(RegistryType),
    TypeName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(204).annotate({
            expected: "a string with at most 204 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
          }),
        ),
    ),
    VersionId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z0-9-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z0-9-]+$",
          }),
        ),
    ),
  }),
);

export type SetTypeDefaultVersionOutput = { readonly [x: string]: Schema.Json };

export const SetTypeDefaultVersionOutput = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type SignalResourceInput = {
  readonly StackName: string;
  readonly LogicalResourceId: string;
  readonly UniqueId: string;
  readonly Status: ResourceSignalStatus;
};

export const SignalResourceInput = Schema.Struct({
  StackName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)$",
    }),
  ),
  LogicalResourceId: Schema.String,
  UniqueId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  Status: ResourceSignalStatus,
});

export type StartResourceScanInput = {
  readonly ClientRequestToken?: string;
  readonly ScanFilters?: globalThis.ReadonlyArray<ScanFilter>;
};

export const StartResourceScanInput = awsXmlStruct(
  Schema.Struct({
    ClientRequestToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
          }),
        ),
    ),
    ScanFilters: Schema.optionalKey(
      awsXmlList(
        Schema.Array(ScanFilter)
          .check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          )
          .check(
            Schema.isMaxLength(1).annotate({
              expected: "a value with a length of at most 1",
            }),
          ),
        "member",
        true,
      ),
    ),
  }),
);

export type StartResourceScanOutput = { readonly ResourceScanId?: string };

export const StartResourceScanOutput = awsXmlStruct(
  Schema.Struct({ ResourceScanId: Schema.optionalKey(Schema.String) }),
);

export type ResourceScanLimitExceededException = { readonly Message?: string };

export const ResourceScanLimitExceededException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  }),
);

export type StopStackSetOperationInput = {
  readonly StackSetName: string;
  readonly OperationId: string;
  readonly CallAs?: CallAs;
};

export const StopStackSetOperationInput = Schema.Struct({
  StackSetName: Schema.String,
  OperationId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
      }),
    ),
  CallAs: Schema.optionalKey(CallAs),
});

export type StopStackSetOperationOutput = { readonly [x: string]: Schema.Json };

export const StopStackSetOperationOutput = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type TestTypeInput = {
  readonly Arn?: string;
  readonly Type?: ThirdPartyType;
  readonly TypeName?: string;
  readonly VersionId?: string;
  readonly LogDeliveryBucket?: string;
};

export const TestTypeInput = awsXmlStruct(
  Schema.Struct({
    Arn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+$",
          }),
        ),
    ),
    Type: Schema.optionalKey(ThirdPartyType),
    TypeName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(204).annotate({
            expected: "a string with at most 204 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
          }),
        ),
    ),
    VersionId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z0-9-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z0-9-]+$",
          }),
        ),
    ),
    LogDeliveryBucket: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(63).annotate({
            expected: "a string with at most 63 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\s\\S]+$",
          }),
        ),
    ),
  }),
);

export type TestTypeOutput = { readonly TypeVersionArn?: string };

export const TestTypeOutput = awsXmlStruct(
  Schema.Struct({
    TypeVersionArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+$",
          }),
        ),
    ),
  }),
);

export type UpdateGeneratedTemplateInput = {
  readonly GeneratedTemplateName: string;
  readonly NewGeneratedTemplateName?: string;
  readonly AddResources?: globalThis.ReadonlyArray<ResourceDefinition>;
  readonly RemoveResources?: globalThis.ReadonlyArray<string>;
  readonly RefreshAllResources?: boolean;
  readonly TemplateConfiguration?: TemplateConfiguration;
};

export const UpdateGeneratedTemplateInput = Schema.Struct({
  GeneratedTemplateName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  NewGeneratedTemplateName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  AddResources: Schema.optionalKey(
    awsXmlList(
      Schema.Array(ResourceDefinition)
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxLength(500).annotate({
            expected: "a value with a length of at most 500",
          }),
        ),
      "member",
      true,
    ),
  ),
  RemoveResources: Schema.optionalKey(
    awsXmlList(
      Schema.Array(Schema.String)
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxLength(500).annotate({
            expected: "a value with a length of at most 500",
          }),
        ),
      "member",
      true,
    ),
  ),
  RefreshAllResources: Schema.optionalKey(Schema.Boolean),
  TemplateConfiguration: Schema.optionalKey(TemplateConfiguration),
});

export type UpdateGeneratedTemplateOutput = {
  readonly GeneratedTemplateId?: string;
};

export const UpdateGeneratedTemplateOutput = awsXmlStruct(
  Schema.Struct({
    GeneratedTemplateId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
  }),
);

export type UpdateStackInput = {
  readonly StackName: string;
  readonly TemplateBody?: string;
  readonly TemplateURL?: string;
  readonly UsePreviousTemplate?: boolean;
  readonly StackPolicyDuringUpdateBody?: string;
  readonly StackPolicyDuringUpdateURL?: string;
  readonly Parameters?: globalThis.ReadonlyArray<Parameter>;
  readonly Capabilities?: globalThis.ReadonlyArray<Capability>;
  readonly ResourceTypes?: globalThis.ReadonlyArray<string>;
  readonly RoleARN?: string;
  readonly RollbackConfiguration?: RollbackConfiguration;
  readonly StackPolicyBody?: string;
  readonly StackPolicyURL?: string;
  readonly NotificationARNs?: globalThis.ReadonlyArray<string>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly DisableRollback?: boolean;
  readonly ClientRequestToken?: string;
  readonly RetainExceptOnCreate?: boolean;
  readonly DeploymentConfig?: DeploymentConfig;
  readonly DisableValidation?: boolean;
};

export const UpdateStackInput = Schema.Struct({
  StackName: Schema.String,
  TemplateBody: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  TemplateURL: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5120).annotate({
        expected: "a string with at most 5120 code points",
      }),
    ),
  ),
  UsePreviousTemplate: Schema.optionalKey(Schema.Boolean),
  StackPolicyDuringUpdateBody: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(16384).annotate({
        expected: "a string with at most 16384 code points",
      }),
    ),
  ),
  StackPolicyDuringUpdateURL: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5120).annotate({
        expected: "a string with at most 5120 code points",
      }),
    ),
  ),
  Parameters: Schema.optionalKey(
    awsXmlList(Schema.Array(Parameter), "member", true),
  ),
  Capabilities: Schema.optionalKey(
    awsXmlList(Schema.Array(Capability), "member", true),
  ),
  ResourceTypes: Schema.optionalKey(
    awsXmlList(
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
      ),
      "member",
      true,
    ),
  ),
  RoleARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  RollbackConfiguration: Schema.optionalKey(RollbackConfiguration),
  StackPolicyBody: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(16384).annotate({
        expected: "a string with at most 16384 code points",
      }),
    ),
  ),
  StackPolicyURL: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5120).annotate({
        expected: "a string with at most 5120 code points",
      }),
    ),
  ),
  NotificationARNs: Schema.optionalKey(
    awsXmlList(
      Schema.Array(Schema.String)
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
      "member",
      true,
    ),
  ),
  Tags: Schema.optionalKey(
    awsXmlList(
      Schema.Array(Tag)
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
      "member",
      true,
    ),
  ),
  DisableRollback: Schema.optionalKey(Schema.Boolean),
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
        }),
      ),
  ),
  RetainExceptOnCreate: Schema.optionalKey(Schema.Boolean),
  DeploymentConfig: Schema.optionalKey(DeploymentConfig),
  DisableValidation: Schema.optionalKey(Schema.Boolean),
});

export type UpdateStackOutput = {
  readonly StackId?: string;
  readonly OperationId?: string;
};

export const UpdateStackOutput = awsXmlStruct(
  Schema.Struct({
    StackId: Schema.optionalKey(Schema.String),
    OperationId: Schema.optionalKey(Schema.String),
  }),
);

export type UpdateStackInstancesInput = {
  readonly StackSetName: string;
  readonly Accounts?: globalThis.ReadonlyArray<string>;
  readonly DeploymentTargets?: DeploymentTargets;
  readonly Regions: globalThis.ReadonlyArray<string>;
  readonly ParameterOverrides?: globalThis.ReadonlyArray<Parameter>;
  readonly OperationPreferences?: StackSetOperationPreferences;
  readonly OperationId?: string;
  readonly CallAs?: CallAs;
};

export const UpdateStackInstancesInput = Schema.Struct({
  StackSetName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?$",
    }),
  ),
  Accounts: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
            expected: "a string matching the RegExp ^[0-9]{12}$",
          }),
        ),
      ),
      "member",
      true,
    ),
  ),
  DeploymentTargets: Schema.optionalKey(DeploymentTargets),
  Regions: awsXmlList(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9-]{1,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9-]{1,128}$",
        }),
      ),
    ),
    "member",
    true,
  ),
  ParameterOverrides: Schema.optionalKey(
    awsXmlList(Schema.Array(Parameter), "member", true),
  ),
  OperationPreferences: Schema.optionalKey(StackSetOperationPreferences),
  OperationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
        }),
      ),
  ),
  CallAs: Schema.optionalKey(CallAs),
});

export type UpdateStackInstancesOutput = { readonly OperationId?: string };

export const UpdateStackInstancesOutput = awsXmlStruct(
  Schema.Struct({
    OperationId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
          }),
        ),
    ),
  }),
);

export type UpdateStackSetInput = {
  readonly StackSetName: string;
  readonly Description?: string;
  readonly TemplateBody?: string;
  readonly TemplateURL?: string;
  readonly UsePreviousTemplate?: boolean;
  readonly Parameters?: globalThis.ReadonlyArray<Parameter>;
  readonly Capabilities?: globalThis.ReadonlyArray<Capability>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly OperationPreferences?: StackSetOperationPreferences;
  readonly AdministrationRoleARN?: string;
  readonly ExecutionRoleName?: string;
  readonly DeploymentTargets?: DeploymentTargets;
  readonly PermissionModel?: PermissionModels;
  readonly AutoDeployment?: AutoDeployment;
  readonly OperationId?: string;
  readonly Accounts?: globalThis.ReadonlyArray<string>;
  readonly Regions?: globalThis.ReadonlyArray<string>;
  readonly CallAs?: CallAs;
  readonly ManagedExecution?: ManagedExecution;
};

export const UpdateStackSetInput = Schema.Struct({
  StackSetName: Schema.String,
  Description: Schema.optionalKey(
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
  TemplateBody: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  TemplateURL: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(5120).annotate({
        expected: "a string with at most 5120 code points",
      }),
    ),
  ),
  UsePreviousTemplate: Schema.optionalKey(Schema.Boolean),
  Parameters: Schema.optionalKey(
    awsXmlList(Schema.Array(Parameter), "member", true),
  ),
  Capabilities: Schema.optionalKey(
    awsXmlList(Schema.Array(Capability), "member", true),
  ),
  Tags: Schema.optionalKey(
    awsXmlList(
      Schema.Array(Tag)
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
      "member",
      true,
    ),
  ),
  OperationPreferences: Schema.optionalKey(StackSetOperationPreferences),
  AdministrationRoleARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  ExecutionRoleName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z_0-9+=,.@-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z_0-9+=,.@-]+$",
        }),
      ),
  ),
  DeploymentTargets: Schema.optionalKey(DeploymentTargets),
  PermissionModel: Schema.optionalKey(PermissionModels),
  AutoDeployment: Schema.optionalKey(AutoDeployment),
  OperationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
        }),
      ),
  ),
  Accounts: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
            expected: "a string matching the RegExp ^[0-9]{12}$",
          }),
        ),
      ),
      "member",
      true,
    ),
  ),
  Regions: Schema.optionalKey(
    awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9-]{1,128}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9-]{1,128}$",
          }),
        ),
      ),
      "member",
      true,
    ),
  ),
  CallAs: Schema.optionalKey(CallAs),
  ManagedExecution: Schema.optionalKey(ManagedExecution),
});

export type UpdateStackSetOutput = { readonly OperationId?: string };

export const UpdateStackSetOutput = awsXmlStruct(
  Schema.Struct({
    OperationId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9][-a-zA-Z0-9]*$",
          }),
        ),
    ),
  }),
);

export type UpdateTerminationProtectionInput = {
  readonly EnableTerminationProtection: boolean;
  readonly StackName: string;
};

export const UpdateTerminationProtectionInput = Schema.Struct({
  EnableTerminationProtection: Schema.Boolean,
  StackName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)$",
    }),
  ),
});

export type UpdateTerminationProtectionOutput = { readonly StackId?: string };

export const UpdateTerminationProtectionOutput = awsXmlStruct(
  Schema.Struct({ StackId: Schema.optionalKey(Schema.String) }),
);

export type ValidateTemplateInput = {
  readonly TemplateBody?: string;
  readonly TemplateURL?: string;
};

export const ValidateTemplateInput = awsXmlStruct(
  Schema.Struct({
    TemplateBody: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    TemplateURL: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(5120).annotate({
          expected: "a string with at most 5120 code points",
        }),
      ),
    ),
  }),
);

export type ValidateTemplateOutput = {
  readonly Parameters?: globalThis.ReadonlyArray<TemplateParameter>;
  readonly Description?: string;
  readonly Capabilities?: globalThis.ReadonlyArray<Capability>;
  readonly CapabilitiesReason?: string;
  readonly DeclaredTransforms?: globalThis.ReadonlyArray<string>;
};

export const ValidateTemplateOutput = awsXmlStruct(
  Schema.Struct({
    Parameters: Schema.optionalKey(
      awsXmlList(Schema.Array(TemplateParameter), "member", true),
    ),
    Description: Schema.optionalKey(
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
    Capabilities: Schema.optionalKey(
      awsXmlList(Schema.Array(Capability), "member", true),
    ),
    CapabilitiesReason: Schema.optionalKey(Schema.String),
    DeclaredTransforms: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
  }),
);
