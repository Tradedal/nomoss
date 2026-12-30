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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^\\S{1,1000}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^\\S{1,100}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^\\S{1,50}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z][A-Za-z0-9_\\-]{1,59}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:).+$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:([a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-[0-9]):[0-9]{12}:[A-Za-z0-9/][A-Za-z0-9:_/+=,@.-]{0,1023}$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9:/\\-]{1,100}$", "u"),
);

const M2ManagedActionType = Schema.Literals([
  "Configure",
  "Deconfigure",
]).annotate({ identifier: "M2ManagedActionType" });

const M2ManagedActionProperties = Schema.Struct({
  ForceStop: Schema.optionalKey(Schema.Boolean),
  ImportDataSetLocation: Schema.optionalKey(
    Schema.String.check(resourcePattern_1),
  ),
}).annotate({ identifier: "M2ManagedActionProperties" });

const M2ManagedApplicationAction = Schema.Struct({
  Resource: Schema.String.check(resourcePattern_1),
  ActionType: M2ManagedActionType,
  Properties: Schema.optionalKey(M2ManagedActionProperties),
}).annotate({ identifier: "M2ManagedApplicationAction" });

const M2NonManagedActionType = Schema.Literals([
  "Configure",
  "Deconfigure",
]).annotate({ identifier: "M2NonManagedActionType" });

const M2NonManagedApplicationAction = Schema.Struct({
  Resource: Schema.String.check(resourcePattern_1),
  ActionType: M2NonManagedActionType,
}).annotate({ identifier: "M2NonManagedApplicationAction" });

const CloudFormationActionType = Schema.Literals(["Create", "Delete"]).annotate(
  { identifier: "CloudFormationActionType" },
);

const CloudFormationAction = Schema.Struct({
  Resource: Schema.String.check(resourcePattern_1),
  ActionType: Schema.optionalKey(CloudFormationActionType),
}).annotate({ identifier: "CloudFormationAction" });

const ResourceAction = Schema.Union(
  [
    Schema.Struct({
      M2ManagedApplicationAction: M2ManagedApplicationAction,
    }).annotate({ title: "M2ManagedApplicationAction" }),
    Schema.Struct({
      M2NonManagedApplicationAction: M2NonManagedApplicationAction,
    }).annotate({ title: "M2NonManagedApplicationAction" }),
    Schema.Struct({ CloudFormationAction: CloudFormationAction }).annotate({
      title: "CloudFormationAction",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ResourceAction" });

const ResourceInputProperties = Schema.Struct({
  ResourceAction: ResourceAction,
}).annotate({ title: "ResourceAction" });

const BatchJobParameters = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.Union([
    Schema.String,
    ResourceOutputSchema(Schema.String).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).annotate({ identifier: "BatchJobParameters" });

const ResourceInputItems = Schema.Array(Schema.String.check(resourcePattern_3));

const Batch = Schema.Struct({
  BatchJobName: Schema.String.check(resourcePattern_1),
  BatchJobParameters: Schema.optionalKey(BatchJobParameters),
  ExportDataSetNames: Schema.optionalKey(ResourceInputItems),
}).annotate({ identifier: "Batch" });

const ScriptType = Schema.Literal("Selenium").annotate({
  identifier: "ScriptType",
});

const Script = Schema.Struct({
  ScriptLocation: Schema.String.check(Schema.isMaxCodePoints(1024)),
  Type: ScriptType,
}).annotate({ identifier: "Script" });

const TN3270 = Schema.Struct({
  Script: Script,
  ExportDataSetNames: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_3)),
  ),
}).annotate({ identifier: "TN3270" });

const ResourceInputProperties_1 = Schema.Struct({ Tn3270: TN3270 }).annotate({
  title: "Tn3270",
});

const MainframeActionType = Schema.Union(
  [
    Schema.Struct({ Batch: Batch }).annotate({ title: "Batch" }),
    ResourceInputProperties_1,
  ],
  { mode: "oneOf" },
).annotate({ identifier: "MainframeActionType" });

const MainframeActionProperties = Schema.Struct({
  DmsTaskArn: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
}).annotate({ identifier: "MainframeActionProperties" });

const MainframeAction = Schema.Struct({
  Resource: Schema.String.check(resourcePattern_1),
  ActionType: MainframeActionType,
  Properties: Schema.optionalKey(MainframeActionProperties),
}).annotate({ identifier: "MainframeAction" });

const DataSetType = Schema.Literal("PS").annotate({
  identifier: "DataSetType",
});

const Format = Schema.Literals([
  "FIXED",
  "VARIABLE",
  "LINE_SEQUENTIAL",
]).annotate({ identifier: "Format" });

const DataSet = Schema.Struct({
  Type: DataSetType,
  Name: Schema.String.check(resourcePattern_3),
  Ccsid: Schema.String.check(resourcePattern_4),
  Format: Format,
  Length: Schema.Finite,
}).annotate({ identifier: "DataSet" });

const SourceDatabase = Schema.Literal("z/OS-DB2").annotate({
  identifier: "SourceDatabase",
});

const CaptureTool = Schema.Literals(["Precisely", "AWS DMS"]).annotate({
  identifier: "CaptureTool",
});

const SourceDatabaseMetadata = Schema.Struct({
  Type: SourceDatabase,
  CaptureTool: CaptureTool,
}).annotate({ identifier: "SourceDatabaseMetadata" });

const TargetDatabase = Schema.Literal("PostgreSQL").annotate({
  identifier: "TargetDatabase",
});

const TargetDatabaseMetadata = Schema.Struct({
  Type: TargetDatabase,
  CaptureTool: CaptureTool,
}).annotate({ identifier: "TargetDatabaseMetadata" });

const DatabaseCDC = Schema.Struct({
  SourceMetadata: SourceDatabaseMetadata,
  TargetMetadata: TargetDatabaseMetadata,
}).annotate({ identifier: "DatabaseCDC" });

const FileMetadata = Schema.Union(
  [
    Schema.Struct({ DataSets: Schema.Array(DataSet) }).annotate({
      title: "DataSets",
    }),
    Schema.Struct({ DatabaseCDC: DatabaseCDC }).annotate({
      title: "DatabaseCDC",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "FileMetadata" });

const InputFile = Schema.Struct({
  SourceLocation: Schema.String.check(resourcePattern_1),
  TargetLocation: Schema.String.check(resourcePattern_1),
  FileMetadata: FileMetadata,
}).annotate({ identifier: "InputFile" });

const Input = Schema.Union(
  [Schema.Struct({ File: InputFile }).annotate({ title: "File" })],
  { mode: "oneOf" },
).annotate({ identifier: "Input" });

const OutputFile = Schema.Struct({
  FileLocation: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
}).annotate({ identifier: "OutputFile" });

const Output = Schema.Union(
  [Schema.Struct({ File: OutputFile }).annotate({ title: "File" })],
  { mode: "oneOf" },
).annotate({ identifier: "Output" });

const CompareAction = Schema.Struct({
  Input: Input,
  Output: Schema.optionalKey(Output),
}).annotate({ identifier: "CompareAction" });

const ResourceInputProperties_2 = Schema.Struct({
  CompareAction: CompareAction,
}).annotate({ title: "CompareAction" });

const StepAction = Schema.Union(
  [
    ResourceInputProperties,
    Schema.Struct({ MainframeAction: MainframeAction }).annotate({
      title: "MainframeAction",
    }),
    ResourceInputProperties_2,
  ],
  { mode: "oneOf" },
).annotate({ identifier: "StepAction" });

const Step = Schema.Struct({
  Name: Schema.String.check(resourcePattern_5),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1000)),
  ),
  Action: StepAction,
}).annotate({ identifier: "Step" });

const TagMap = Schema.Record(
  Schema.String.check(resourcePattern_6),
  Schema.Union([
    Schema.String.check(Schema.isMaxCodePoints(256)),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMaxCodePoints(256)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).check(
  Schema.isMinProperties(0),
  Schema.isMaxProperties(200).annotate({
    expected: "a value with at most 200 entries",
    identifier: "TagMap",
  }),
);

const TestCaseLifecycle = Schema.Literals(["Active", "Deleting"]).annotate({
  identifier: "TestCaseLifecycle",
});

const TestCaseLatestVersion = Schema.Struct({
  Version: Schema.Finite,
  Status: TestCaseLifecycle,
}).annotate({ identifier: "TestCaseLatestVersion" });

const BatchJobParameters_1 = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.String,
).annotate({ identifier: "BatchJobParameters_1" });

const Batch_1 = Schema.Struct({
  BatchJobName: Schema.String.check(resourcePattern_1),
  BatchJobParameters: Schema.optionalKey(BatchJobParameters_1),
  ExportDataSetNames: Schema.optionalKey(ResourceInputItems),
}).annotate({ identifier: "Batch_1" });

const MainframeActionType_1 = Schema.Union(
  [
    Schema.Struct({ Batch: Batch_1 }).annotate({ title: "Batch" }),
    ResourceInputProperties_1,
  ],
  { mode: "oneOf" },
).annotate({ identifier: "MainframeActionType_1" });

const MainframeAction_1 = Schema.Struct({
  Resource: Schema.String.check(resourcePattern_1),
  ActionType: MainframeActionType_1,
  Properties: Schema.optionalKey(MainframeActionProperties),
}).annotate({ identifier: "MainframeAction_1" });

const StepAction_1 = Schema.Union(
  [
    ResourceInputProperties,
    Schema.Struct({ MainframeAction: MainframeAction_1 }).annotate({
      title: "MainframeAction",
    }),
    ResourceInputProperties_2,
  ],
  { mode: "oneOf" },
).annotate({ identifier: "StepAction_1" });

const Step_1 = Schema.Struct({
  Name: Schema.String.check(resourcePattern_5),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1000)),
  ),
  Action: StepAction_1,
}).annotate({ identifier: "Step_1" });

const TagMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_6),
  Schema.String.check(Schema.isMaxCodePoints(256)),
).check(
  Schema.isMinProperties(0),
  Schema.isMaxProperties(200).annotate({
    expected: "a value with at most 200 entries",
    identifier: "TagMap_1",
  }),
);

export type AWSTestCaseProps = typeof AWSTestCasePropsSchema.Type;

export const AWSTestCaseResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "apptest",
  resource: "testcase",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/TestCaseId"],
});

export const AWSTestCasePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(1000)),
    ),
    Name: Schema.String.check(resourcePattern_5),
    Steps: Schema.Array(Step).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(20),
    ),
    Tags: Schema.optionalKey(TagMap),
  }),
  AWSTestCaseResourceSchema,
);

export type AWSTestCaseOutputs = typeof AWSTestCaseOutputsSchema.Type;

export const AWSTestCaseOutputsSchema = Schema.Struct({
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  LastUpdateTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  LatestVersion: Schema.optionalKey(TestCaseLatestVersion),
  Status: Schema.optionalKey(TestCaseLifecycle),
  TestCaseArn: Schema.optionalKey(Schema.String.check(resourcePattern_7)),
  TestCaseId: Schema.optionalKey(Schema.String.check(resourcePattern_8)),
  TestCaseVersion: Schema.optionalKey(Schema.Finite),
});

export type AWSTestCaseRequest = typeof AWSTestCaseRequestSchema.Type;

export const AWSTestCaseRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1000)),
  ),
  Name: Schema.String.check(resourcePattern_5),
  Steps: Schema.Array(Step_1).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(20),
  ),
  Tags: Schema.optionalKey(TagMap_1),
});

/**
 * The AWSTestCaseResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTestCaseResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apptest"),
  resource: Schema.tag("testcase"),
});

/**
 * The AWSTestCaseResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTestCaseResource<
  Props = AWSTestCaseProps,
> extends ResourceDeclaration<
  typeof AWSTestCaseResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSTestCaseOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The LastUpdateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdateTime() {
    return this.readOutput(
      "LastUpdateTime",
      Schema.requiredKey(AWSTestCaseOutputsSchema.fields.LastUpdateTime),
    );
  }
  /**
   * The LatestVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LatestVersion() {
    return this.readOutput(
      "LatestVersion",
      Schema.requiredKey(AWSTestCaseOutputsSchema.fields.LatestVersion),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSTestCaseOutputsSchema.fields.Status),
    );
  }
  /**
   * The TestCaseArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TestCaseArn() {
    return this.readOutput(
      "TestCaseArn",
      Schema.requiredKey(AWSTestCaseOutputsSchema.fields.TestCaseArn),
    );
  }
  /**
   * The TestCaseId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TestCaseId() {
    return this.readOutput(
      "TestCaseId",
      Schema.requiredKey(AWSTestCaseOutputsSchema.fields.TestCaseId),
    );
  }
  /**
   * The TestCaseVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TestCaseVersion() {
    return this.readOutput(
      "TestCaseVersion",
      Schema.requiredKey(AWSTestCaseOutputsSchema.fields.TestCaseVersion),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTestCaseOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSTestCaseOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTestCaseDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTestCaseDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTestCaseResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTestCaseResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTestCaseResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTestCaseResource(fields);
}

/**
 * The AWSTestCase function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTestCase = Effect.fn("AWSTestCase")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTestCaseProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTestCasePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTestCaseResourceTypeSchema,
    {
      propsSchema: AWSTestCasePropsSchema,
      requestSchema: AWSTestCaseRequestSchema,
      outputsSchema: AWSTestCaseOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTestCaseResource = createAWSTestCaseDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
