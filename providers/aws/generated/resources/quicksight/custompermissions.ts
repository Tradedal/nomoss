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
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9+=,.@_-]+$", "u"),
);

const CapabilityState = Schema.Literal("DENY").annotate({
  identifier: "CapabilityState",
});

const Capabilities = Schema.Struct({
  ExportToCsv: Schema.optionalKey(CapabilityState),
  ExportToExcel: Schema.optionalKey(CapabilityState),
  ExportToPdf: Schema.optionalKey(CapabilityState),
  PrintReports: Schema.optionalKey(CapabilityState),
  CreateAndUpdateThemes: Schema.optionalKey(CapabilityState),
  AddOrRunAnomalyDetectionForAnalyses: Schema.optionalKey(CapabilityState),
  ShareAnalyses: Schema.optionalKey(CapabilityState),
  CreateAndUpdateDatasets: Schema.optionalKey(CapabilityState),
  ShareDatasets: Schema.optionalKey(CapabilityState),
  SubscribeDashboardEmailReports: Schema.optionalKey(CapabilityState),
  CreateAndUpdateDashboardEmailReports: Schema.optionalKey(CapabilityState),
  ShareDashboards: Schema.optionalKey(CapabilityState),
  CreateAndUpdateThresholdAlerts: Schema.optionalKey(CapabilityState),
  RenameSharedFolders: Schema.optionalKey(CapabilityState),
  CreateSharedFolders: Schema.optionalKey(CapabilityState),
  CreateAndUpdateDataSources: Schema.optionalKey(CapabilityState),
  ShareDataSources: Schema.optionalKey(CapabilityState),
  ViewAccountSPICECapacity: Schema.optionalKey(CapabilityState),
  CreateSPICEDataset: Schema.optionalKey(CapabilityState),
  ExportToPdfInScheduledReports: Schema.optionalKey(CapabilityState),
  ExportToCsvInScheduledReports: Schema.optionalKey(CapabilityState),
  ExportToExcelInScheduledReports: Schema.optionalKey(CapabilityState),
  IncludeContentInScheduledReportsEmail: Schema.optionalKey(CapabilityState),
  Dashboard: Schema.optionalKey(CapabilityState),
  Analysis: Schema.optionalKey(CapabilityState),
  Automate: Schema.optionalKey(CapabilityState),
  Flow: Schema.optionalKey(CapabilityState),
  Apps: Schema.optionalKey(CapabilityState),
  CreateAndUpdateApps: Schema.optionalKey(CapabilityState),
  ShareApps: Schema.optionalKey(CapabilityState),
  InvokeAppsAIInference: Schema.optionalKey(CapabilityState),
  AccessAppsNativeDataStore: Schema.optionalKey(CapabilityState),
  PublishWithoutApproval: Schema.optionalKey(CapabilityState),
  UseBedrockModels: Schema.optionalKey(CapabilityState),
  PerformFlowUiTask: Schema.optionalKey(CapabilityState),
  ApproveFlowShareRequests: Schema.optionalKey(CapabilityState),
  UseAgentWebSearch: Schema.optionalKey(CapabilityState),
  KnowledgeBase: Schema.optionalKey(CapabilityState),
  CreateAndUpdateKnowledgeBases: Schema.optionalKey(CapabilityState),
  ShareKnowledgeBases: Schema.optionalKey(CapabilityState),
  Action: Schema.optionalKey(CapabilityState),
  GenericHTTPAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateGenericHTTPAction: Schema.optionalKey(CapabilityState),
  ShareGenericHTTPAction: Schema.optionalKey(CapabilityState),
  UseGenericHTTPAction: Schema.optionalKey(CapabilityState),
  AsanaAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateAsanaAction: Schema.optionalKey(CapabilityState),
  ShareAsanaAction: Schema.optionalKey(CapabilityState),
  UseAsanaAction: Schema.optionalKey(CapabilityState),
  SlackAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateSlackAction: Schema.optionalKey(CapabilityState),
  ShareSlackAction: Schema.optionalKey(CapabilityState),
  UseSlackAction: Schema.optionalKey(CapabilityState),
  ServiceNowAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateServiceNowAction: Schema.optionalKey(CapabilityState),
  ShareServiceNowAction: Schema.optionalKey(CapabilityState),
  UseServiceNowAction: Schema.optionalKey(CapabilityState),
  SalesforceAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateSalesforceAction: Schema.optionalKey(CapabilityState),
  ShareSalesforceAction: Schema.optionalKey(CapabilityState),
  UseSalesforceAction: Schema.optionalKey(CapabilityState),
  MSExchangeAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateMSExchangeAction: Schema.optionalKey(CapabilityState),
  ShareMSExchangeAction: Schema.optionalKey(CapabilityState),
  UseMSExchangeAction: Schema.optionalKey(CapabilityState),
  PagerDutyAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdatePagerDutyAction: Schema.optionalKey(CapabilityState),
  SharePagerDutyAction: Schema.optionalKey(CapabilityState),
  UsePagerDutyAction: Schema.optionalKey(CapabilityState),
  JiraAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateJiraAction: Schema.optionalKey(CapabilityState),
  ShareJiraAction: Schema.optionalKey(CapabilityState),
  UseJiraAction: Schema.optionalKey(CapabilityState),
  ConfluenceAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateConfluenceAction: Schema.optionalKey(CapabilityState),
  ShareConfluenceAction: Schema.optionalKey(CapabilityState),
  UseConfluenceAction: Schema.optionalKey(CapabilityState),
  OneDriveAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateOneDriveAction: Schema.optionalKey(CapabilityState),
  ShareOneDriveAction: Schema.optionalKey(CapabilityState),
  UseOneDriveAction: Schema.optionalKey(CapabilityState),
  SharePointAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateSharePointAction: Schema.optionalKey(CapabilityState),
  ShareSharePointAction: Schema.optionalKey(CapabilityState),
  UseSharePointAction: Schema.optionalKey(CapabilityState),
  MSTeamsAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateMSTeamsAction: Schema.optionalKey(CapabilityState),
  ShareMSTeamsAction: Schema.optionalKey(CapabilityState),
  UseMSTeamsAction: Schema.optionalKey(CapabilityState),
  GoogleCalendarAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateGoogleCalendarAction: Schema.optionalKey(CapabilityState),
  ShareGoogleCalendarAction: Schema.optionalKey(CapabilityState),
  UseGoogleCalendarAction: Schema.optionalKey(CapabilityState),
  ZendeskAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateZendeskAction: Schema.optionalKey(CapabilityState),
  ShareZendeskAction: Schema.optionalKey(CapabilityState),
  UseZendeskAction: Schema.optionalKey(CapabilityState),
  SmartsheetAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateSmartsheetAction: Schema.optionalKey(CapabilityState),
  ShareSmartsheetAction: Schema.optionalKey(CapabilityState),
  UseSmartsheetAction: Schema.optionalKey(CapabilityState),
  SAPBusinessPartnerAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateSAPBusinessPartnerAction: Schema.optionalKey(CapabilityState),
  ShareSAPBusinessPartnerAction: Schema.optionalKey(CapabilityState),
  UseSAPBusinessPartnerAction: Schema.optionalKey(CapabilityState),
  SAPProductMasterDataAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateSAPProductMasterDataAction:
    Schema.optionalKey(CapabilityState),
  ShareSAPProductMasterDataAction: Schema.optionalKey(CapabilityState),
  UseSAPProductMasterDataAction: Schema.optionalKey(CapabilityState),
  SAPPhysicalInventoryAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateSAPPhysicalInventoryAction:
    Schema.optionalKey(CapabilityState),
  ShareSAPPhysicalInventoryAction: Schema.optionalKey(CapabilityState),
  UseSAPPhysicalInventoryAction: Schema.optionalKey(CapabilityState),
  SAPBillOfMaterialAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateSAPBillOfMaterialAction: Schema.optionalKey(CapabilityState),
  ShareSAPBillOfMaterialAction: Schema.optionalKey(CapabilityState),
  UseSAPBillOfMaterialAction: Schema.optionalKey(CapabilityState),
  SAPMaterialStockAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateSAPMaterialStockAction: Schema.optionalKey(CapabilityState),
  ShareSAPMaterialStockAction: Schema.optionalKey(CapabilityState),
  UseSAPMaterialStockAction: Schema.optionalKey(CapabilityState),
  FactSetAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateFactSetAction: Schema.optionalKey(CapabilityState),
  ShareFactSetAction: Schema.optionalKey(CapabilityState),
  UseFactSetAction: Schema.optionalKey(CapabilityState),
  AmazonSThreeAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateAmazonSThreeAction: Schema.optionalKey(CapabilityState),
  ShareAmazonSThreeAction: Schema.optionalKey(CapabilityState),
  UseAmazonSThreeAction: Schema.optionalKey(CapabilityState),
  TextractAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateTextractAction: Schema.optionalKey(CapabilityState),
  ShareTextractAction: Schema.optionalKey(CapabilityState),
  UseTextractAction: Schema.optionalKey(CapabilityState),
  ComprehendAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateComprehendAction: Schema.optionalKey(CapabilityState),
  ShareComprehendAction: Schema.optionalKey(CapabilityState),
  UseComprehendAction: Schema.optionalKey(CapabilityState),
  ComprehendMedicalAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateComprehendMedicalAction: Schema.optionalKey(CapabilityState),
  ShareComprehendMedicalAction: Schema.optionalKey(CapabilityState),
  UseComprehendMedicalAction: Schema.optionalKey(CapabilityState),
  AmazonBedrockARSAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateAmazonBedrockARSAction: Schema.optionalKey(CapabilityState),
  ShareAmazonBedrockARSAction: Schema.optionalKey(CapabilityState),
  UseAmazonBedrockARSAction: Schema.optionalKey(CapabilityState),
  AmazonBedrockFSAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateAmazonBedrockFSAction: Schema.optionalKey(CapabilityState),
  ShareAmazonBedrockFSAction: Schema.optionalKey(CapabilityState),
  UseAmazonBedrockFSAction: Schema.optionalKey(CapabilityState),
  AmazonBedrockKRSAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateAmazonBedrockKRSAction: Schema.optionalKey(CapabilityState),
  ShareAmazonBedrockKRSAction: Schema.optionalKey(CapabilityState),
  UseAmazonBedrockKRSAction: Schema.optionalKey(CapabilityState),
  MCPAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateMCPAction: Schema.optionalKey(CapabilityState),
  ShareMCPAction: Schema.optionalKey(CapabilityState),
  UseMCPAction: Schema.optionalKey(CapabilityState),
  OpenAPIAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateOpenAPIAction: Schema.optionalKey(CapabilityState),
  ShareOpenAPIAction: Schema.optionalKey(CapabilityState),
  UseOpenAPIAction: Schema.optionalKey(CapabilityState),
  SandPGMIAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateSandPGMIAction: Schema.optionalKey(CapabilityState),
  ShareSandPGMIAction: Schema.optionalKey(CapabilityState),
  UseSandPGMIAction: Schema.optionalKey(CapabilityState),
  SandPGlobalEnergyAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateSandPGlobalEnergyAction: Schema.optionalKey(CapabilityState),
  ShareSandPGlobalEnergyAction: Schema.optionalKey(CapabilityState),
  UseSandPGlobalEnergyAction: Schema.optionalKey(CapabilityState),
  BambooHRAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateBambooHRAction: Schema.optionalKey(CapabilityState),
  ShareBambooHRAction: Schema.optionalKey(CapabilityState),
  UseBambooHRAction: Schema.optionalKey(CapabilityState),
  BoxAgentAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateBoxAgentAction: Schema.optionalKey(CapabilityState),
  ShareBoxAgentAction: Schema.optionalKey(CapabilityState),
  UseBoxAgentAction: Schema.optionalKey(CapabilityState),
  CanvaAgentAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateCanvaAgentAction: Schema.optionalKey(CapabilityState),
  ShareCanvaAgentAction: Schema.optionalKey(CapabilityState),
  UseCanvaAgentAction: Schema.optionalKey(CapabilityState),
  GithubAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateGithubAction: Schema.optionalKey(CapabilityState),
  ShareGithubAction: Schema.optionalKey(CapabilityState),
  UseGithubAction: Schema.optionalKey(CapabilityState),
  NotionAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateNotionAction: Schema.optionalKey(CapabilityState),
  ShareNotionAction: Schema.optionalKey(CapabilityState),
  UseNotionAction: Schema.optionalKey(CapabilityState),
  LinearAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateLinearAction: Schema.optionalKey(CapabilityState),
  ShareLinearAction: Schema.optionalKey(CapabilityState),
  UseLinearAction: Schema.optionalKey(CapabilityState),
  HuggingFaceAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateHuggingFaceAction: Schema.optionalKey(CapabilityState),
  ShareHuggingFaceAction: Schema.optionalKey(CapabilityState),
  UseHuggingFaceAction: Schema.optionalKey(CapabilityState),
  MondayAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateMondayAction: Schema.optionalKey(CapabilityState),
  ShareMondayAction: Schema.optionalKey(CapabilityState),
  UseMondayAction: Schema.optionalKey(CapabilityState),
  HubspotAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateHubspotAction: Schema.optionalKey(CapabilityState),
  ShareHubspotAction: Schema.optionalKey(CapabilityState),
  UseHubspotAction: Schema.optionalKey(CapabilityState),
  IntercomAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateIntercomAction: Schema.optionalKey(CapabilityState),
  ShareIntercomAction: Schema.optionalKey(CapabilityState),
  UseIntercomAction: Schema.optionalKey(CapabilityState),
  NewRelicAction: Schema.optionalKey(CapabilityState),
  CreateAndUpdateNewRelicAction: Schema.optionalKey(CapabilityState),
  ShareNewRelicAction: Schema.optionalKey(CapabilityState),
  UseNewRelicAction: Schema.optionalKey(CapabilityState),
  Space: Schema.optionalKey(CapabilityState),
  CreateSpaces: Schema.optionalKey(CapabilityState),
  ShareSpaces: Schema.optionalKey(CapabilityState),
  ChatAgent: Schema.optionalKey(CapabilityState),
  CreateChatAgents: Schema.optionalKey(CapabilityState),
  ShareChatAgents: Schema.optionalKey(CapabilityState),
  Research: Schema.optionalKey(CapabilityState),
  Extension: Schema.optionalKey(CapabilityState),
  ManageSharedFolders: Schema.optionalKey(CapabilityState),
  EditVisualWithQ: Schema.optionalKey(CapabilityState),
  BuildCalculatedFieldWithQ: Schema.optionalKey(CapabilityState),
  CreateDashboardExecutiveSummaryWithQ: Schema.optionalKey(CapabilityState),
  Topic: Schema.optionalKey(CapabilityState),
}).annotate({ identifier: "Capabilities" });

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
    resourcePattern_1,
  ),
  Capabilities: Schema.optionalKey(Capabilities),
  CustomPermissionsName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_2,
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(Schema.isMinLength(1), Schema.isMaxLength(200)),
  ),
});

export type AWSCustomPermissionsProps =
  typeof AWSCustomPermissionsPropsSchema.Type;

export const AWSCustomPermissionsResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "quicksight",
    resource: "custompermissions",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AwsAccountId"], ["CustomPermissionsName"]],
    },
    primaryIdentifier: [
      "/properties/AwsAccountId",
      "/properties/CustomPermissionsName",
    ],
  });

export const AWSCustomPermissionsPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCustomPermissionsResourceSchema,
);

export type AWSCustomPermissionsOutputs =
  typeof AWSCustomPermissionsOutputsSchema.Type;

export const AWSCustomPermissionsOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  AwsAccountId: Schema.String.check(
    Schema.isMinCodePoints(12),
    Schema.isMaxCodePoints(12),
    resourcePattern_1,
  ),
  CustomPermissionsName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_2,
  ),
});

export type AWSCustomPermissionsRequest =
  typeof AWSCustomPermissionsRequestSchema.Type;

export const AWSCustomPermissionsRequestSchema = ResourceInputProperties;

/**
 * The AWSCustomPermissionsResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCustomPermissionsResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("quicksight"),
  resource: Schema.tag("custompermissions"),
});

/**
 * The AWSCustomPermissionsResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCustomPermissionsResource<
  Props = AWSCustomPermissionsProps,
> extends ResourceDeclaration<
  typeof AWSCustomPermissionsResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSCustomPermissionsOutputsSchema.fields.Arn),
    );
  }
  /**
   * The AwsAccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AwsAccountId() {
    return this.readOutput(
      "AwsAccountId",
      AWSCustomPermissionsOutputsSchema.fields.AwsAccountId,
    );
  }
  /**
   * The CustomPermissionsName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CustomPermissionsName() {
    return this.readOutput(
      "CustomPermissionsName",
      AWSCustomPermissionsOutputsSchema.fields.CustomPermissionsName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCustomPermissionsOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCustomPermissionsOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCustomPermissionsDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCustomPermissionsDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCustomPermissionsResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCustomPermissionsResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCustomPermissionsResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCustomPermissionsResource(fields);
}

/**
 * The AWSCustomPermissions function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCustomPermissions = Effect.fn("AWSCustomPermissions")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSCustomPermissionsProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSCustomPermissionsPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSCustomPermissionsResourceTypeSchema,
      {
        propsSchema: AWSCustomPermissionsPropsSchema,
        requestSchema: AWSCustomPermissionsRequestSchema,
        outputsSchema: AWSCustomPermissionsOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSCustomPermissionsResource =
      createAWSCustomPermissionsDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
