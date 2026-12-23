import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  ConflictException,
  CreateLandingZoneInput,
  CreateLandingZoneResponseContent,
  DeleteLandingZoneInput,
  DeleteLandingZoneResponseContent,
  DisableBaselineInput,
  DisableBaselineResponseContent,
  DisableControlInput,
  DisableControlResponseContent,
  EnableBaselineInput,
  EnableBaselineResponseContent,
  EnableControlInput,
  EnableControlResponseContent,
  GetBaselineInput,
  GetBaselineOperationInput,
  GetBaselineOperationResponseContent,
  GetBaselineResponseContent,
  GetControlOperationInput,
  GetControlOperationResponseContent,
  GetEnabledBaselineInput,
  GetEnabledBaselineResponseContent,
  GetEnabledControlInput,
  GetEnabledControlResponseContent,
  GetLandingZoneInput,
  GetLandingZoneOperationInput,
  GetLandingZoneOperationResponseContent,
  GetLandingZoneResponseContent,
  InternalServerException,
  ListBaselinesInput,
  ListBaselinesResponseContent,
  ListControlOperationsInput,
  ListControlOperationsResponseContent,
  ListEnabledBaselinesInput,
  ListEnabledBaselinesResponseContent,
  ListEnabledControlsInput,
  ListEnabledControlsResponseContent,
  ListLandingZoneOperationsInput,
  ListLandingZoneOperationsResponseContent,
  ListLandingZonesInput,
  ListLandingZonesResponseContent,
  ListTagsForResourceInput,
  ListTagsForResourceResponseContent,
  ResetEnabledBaselineInput,
  ResetEnabledBaselineResponseContent,
  ResetEnabledControlInput,
  ResetEnabledControlResponseContent,
  ResetLandingZoneInput,
  ResetLandingZoneResponseContent,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  TagResourceInput,
  ThrottlingException,
  UntagResourceInput,
  UpdateEnabledBaselineInput,
  UpdateEnabledBaselineResponseContent,
  UpdateEnabledControlInput,
  UpdateEnabledControlResponseContent,
  UpdateLandingZoneInput,
  UpdateLandingZoneResponseContent,
  ValidationException,
} from "./schemas.js";

export const controlTowerService: AwsServiceDefinition = {
  service: "com.amazonaws.controltower#AWSControlTowerApis",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "controltower",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://controltower.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://controltower.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://controltower.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://controltower.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://controltower.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://controltower.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://controltower-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://controltower-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://controltower-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://controltower-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://controltower-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://controltower-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://controltower.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://controltower.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://controltower.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://controltower.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://controltower.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://controltower.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://controltower-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://controltower-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://controltower-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://controltower-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://controltower-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://controltower-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    custom: [
      {
        locations: [
          "aws",
          "aws-us-gov",
          "aws-cn",
          "aws-iso",
          "aws-iso-b",
          "aws-iso-f",
          "aws-eusc",
        ],
        url: "{url}",
      },
    ],
  },
};

const controlTowerErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const controlTowerErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const controlTowerErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const controlTowerErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const controlTowerErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const controlTowerErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const controlTowerErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const createLandingZoneOperation = () =>
  ({
    name: "CreateLandingZone",
    method: "POST",
    path: "/create-landingzone",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateLandingZoneInput.mapFields(
        pick(["manifest", "version", "remediationTypes", "tags"]),
      ),
    },
    input: CreateLandingZoneInput,
    output: CreateLandingZoneResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorConflictException,
      controlTowerErrorInternalServerException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const deleteLandingZoneOperation = () =>
  ({
    name: "DeleteLandingZone",
    method: "POST",
    path: "/delete-landingzone",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteLandingZoneInput.mapFields(
        pick(["landingZoneIdentifier"]),
      ),
    },
    input: DeleteLandingZoneInput,
    output: DeleteLandingZoneResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorConflictException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const disableBaselineOperation = () =>
  ({
    name: "DisableBaseline",
    method: "POST",
    path: "/disable-baseline",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DisableBaselineInput.mapFields(
        pick(["enabledBaselineIdentifier"]),
      ),
    },
    input: DisableBaselineInput,
    output: DisableBaselineResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorConflictException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorServiceQuotaExceededException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const disableControlOperation = () =>
  ({
    name: "DisableControl",
    method: "POST",
    path: "/disable-control",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DisableControlInput.mapFields(
        pick([
          "targetIdentifier",
          "enabledControlIdentifier",
          "controlIdentifier",
        ]),
      ),
    },
    input: DisableControlInput,
    output: DisableControlResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorConflictException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorServiceQuotaExceededException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const enableBaselineOperation = () =>
  ({
    name: "EnableBaseline",
    method: "POST",
    path: "/enable-baseline",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: EnableBaselineInput.mapFields(
        pick([
          "baselineVersion",
          "targetIdentifier",
          "baselineIdentifier",
          "parameters",
          "tags",
        ]),
      ),
    },
    input: EnableBaselineInput,
    output: EnableBaselineResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorConflictException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorServiceQuotaExceededException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const enableControlOperation = () =>
  ({
    name: "EnableControl",
    method: "POST",
    path: "/enable-control",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: EnableControlInput.mapFields(
        pick(["targetIdentifier", "controlIdentifier", "parameters", "tags"]),
      ),
    },
    input: EnableControlInput,
    output: EnableControlResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorConflictException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorServiceQuotaExceededException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const getBaselineOperation = () =>
  ({
    name: "GetBaseline",
    method: "POST",
    path: "/get-baseline",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetBaselineInput.mapFields(pick(["baselineIdentifier"])),
    },
    input: GetBaselineInput,
    output: GetBaselineResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const getBaselineOperationOperation = () =>
  ({
    name: "GetBaselineOperation",
    method: "POST",
    path: "/get-baseline-operation",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetBaselineOperationInput.mapFields(
        pick(["operationIdentifier"]),
      ),
    },
    input: GetBaselineOperationInput,
    output: GetBaselineOperationResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const getControlOperationOperation = () =>
  ({
    name: "GetControlOperation",
    method: "POST",
    path: "/get-control-operation",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetControlOperationInput.mapFields(
        pick(["operationIdentifier"]),
      ),
    },
    input: GetControlOperationInput,
    output: GetControlOperationResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const getEnabledBaselineOperation = () =>
  ({
    name: "GetEnabledBaseline",
    method: "POST",
    path: "/get-enabled-baseline",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetEnabledBaselineInput.mapFields(
        pick(["enabledBaselineIdentifier"]),
      ),
    },
    input: GetEnabledBaselineInput,
    output: GetEnabledBaselineResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const getEnabledControlOperation = () =>
  ({
    name: "GetEnabledControl",
    method: "POST",
    path: "/get-enabled-control",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetEnabledControlInput.mapFields(
        pick(["enabledControlIdentifier"]),
      ),
    },
    input: GetEnabledControlInput,
    output: GetEnabledControlResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const getLandingZoneOperation = () =>
  ({
    name: "GetLandingZone",
    method: "POST",
    path: "/get-landingzone",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetLandingZoneInput.mapFields(pick(["landingZoneIdentifier"])),
    },
    input: GetLandingZoneInput,
    output: GetLandingZoneResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const getLandingZoneOperationOperation = () =>
  ({
    name: "GetLandingZoneOperation",
    method: "POST",
    path: "/get-landingzone-operation",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetLandingZoneOperationInput.mapFields(
        pick(["operationIdentifier"]),
      ),
    },
    input: GetLandingZoneOperationInput,
    output: GetLandingZoneOperationResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const listBaselinesOperation = () =>
  ({
    name: "ListBaselines",
    method: "POST",
    path: "/list-baselines",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListBaselinesInput.mapFields(pick(["nextToken", "maxResults"])),
    },
    input: ListBaselinesInput,
    output: ListBaselinesResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorInternalServerException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const listControlOperationsOperation = () =>
  ({
    name: "ListControlOperations",
    method: "POST",
    path: "/list-control-operations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListControlOperationsInput.mapFields(
        pick(["filter", "nextToken", "maxResults"]),
      ),
    },
    input: ListControlOperationsInput,
    output: ListControlOperationsResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorInternalServerException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const listEnabledBaselinesOperation = () =>
  ({
    name: "ListEnabledBaselines",
    method: "POST",
    path: "/list-enabled-baselines",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListEnabledBaselinesInput.mapFields(
        pick(["filter", "includeChildren", "nextToken", "maxResults"]),
      ),
    },
    input: ListEnabledBaselinesInput,
    output: ListEnabledBaselinesResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorInternalServerException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const listEnabledControlsOperation = () =>
  ({
    name: "ListEnabledControls",
    method: "POST",
    path: "/list-enabled-controls",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListEnabledControlsInput.mapFields(
        pick([
          "filter",
          "targetIdentifier",
          "includeChildren",
          "nextToken",
          "maxResults",
        ]),
      ),
    },
    input: ListEnabledControlsInput,
    output: ListEnabledControlsResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const listLandingZoneOperationsOperation = () =>
  ({
    name: "ListLandingZoneOperations",
    method: "POST",
    path: "/list-landingzone-operations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListLandingZoneOperationsInput.mapFields(
        pick(["filter", "nextToken", "maxResults"]),
      ),
    },
    input: ListLandingZoneOperationsInput,
    output: ListLandingZoneOperationsResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorInternalServerException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const listLandingZonesOperation = () =>
  ({
    name: "ListLandingZones",
    method: "POST",
    path: "/list-landingzones",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListLandingZonesInput.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListLandingZonesInput,
    output: ListLandingZonesResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorInternalServerException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTagsForResourceInput.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceInput,
    output: ListTagsForResourceResponseContent,
    errors: [
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const resetEnabledBaselineOperation = () =>
  ({
    name: "ResetEnabledBaseline",
    method: "POST",
    path: "/reset-enabled-baseline",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ResetEnabledBaselineInput.mapFields(
        pick(["enabledBaselineIdentifier"]),
      ),
    },
    input: ResetEnabledBaselineInput,
    output: ResetEnabledBaselineResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorConflictException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorServiceQuotaExceededException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const resetEnabledControlOperation = () =>
  ({
    name: "ResetEnabledControl",
    method: "POST",
    path: "/reset-enabled-control",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ResetEnabledControlInput.mapFields(
        pick(["enabledControlIdentifier"]),
      ),
    },
    input: ResetEnabledControlInput,
    output: ResetEnabledControlResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorConflictException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorServiceQuotaExceededException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const resetLandingZoneOperation = () =>
  ({
    name: "ResetLandingZone",
    method: "POST",
    path: "/reset-landingzone",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ResetLandingZoneInput.mapFields(pick(["landingZoneIdentifier"])),
    },
    input: ResetLandingZoneInput,
    output: ResetLandingZoneResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorConflictException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: TagResourceInput.mapFields(pick(["resourceArn"])),
      payload: TagResourceInput.mapFields(pick(["tags"])),
    },
    input: TagResourceInput,
    output: Empty(204),
    errors: [
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: UntagResourceInput.mapFields(pick(["resourceArn"])),
      query: UntagResourceInput.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceInput,
    output: Empty(204),
    errors: [
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const updateEnabledBaselineOperation = () =>
  ({
    name: "UpdateEnabledBaseline",
    method: "POST",
    path: "/update-enabled-baseline",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateEnabledBaselineInput.mapFields(
        pick(["enabledBaselineIdentifier", "baselineVersion", "parameters"]),
      ),
    },
    input: UpdateEnabledBaselineInput,
    output: UpdateEnabledBaselineResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorConflictException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorServiceQuotaExceededException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const updateEnabledControlOperation = () =>
  ({
    name: "UpdateEnabledControl",
    method: "POST",
    path: "/update-enabled-control",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateEnabledControlInput.mapFields(
        pick(["enabledControlIdentifier", "parameters"]),
      ),
    },
    input: UpdateEnabledControlInput,
    output: UpdateEnabledControlResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorConflictException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorServiceQuotaExceededException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const updateLandingZoneOperation = () =>
  ({
    name: "UpdateLandingZone",
    method: "POST",
    path: "/update-landingzone",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateLandingZoneInput.mapFields(
        pick([
          "manifest",
          "landingZoneIdentifier",
          "version",
          "remediationTypes",
        ]),
      ),
    },
    input: UpdateLandingZoneInput,
    output: UpdateLandingZoneResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorConflictException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

/** Creates a new landing zone. This API call starts an asynchronous operation that creates and configures a landing zone, based on the parameters specified in the manifest JSON file. */
export const makeCreateLandingZone = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(createLandingZoneOperation()),
  );

/** Decommissions a landing zone. This API call starts an asynchronous operation that deletes Amazon Web Services Control Tower resources deployed in accounts managed by Amazon Web Services Control Tower. */
export const makeDeleteLandingZone = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(deleteLandingZoneOperation()),
  );

/** Disable an EnabledBaseline resource on the specified Target. This API starts an asynchronous operation to remove all resources deployed as part of the baseline enablement. The resource will vary depending on the enabled baseline. For usage examples, see the Amazon Web Services Control Tower User Guide . */
export const makeDisableBaseline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(disableBaselineOperation()),
  );

/** This API call turns off a control. It starts an asynchronous operation that deletes Amazon Web Services resources on the specified organizational unit and the accounts it contains. The resources will vary according to the control that you specify. For usage examples, see the Controls Reference Guide . */
export const makeDisableControl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(disableControlOperation()),
  );

/** Enable (apply) a Baseline to a Target. This API starts an asynchronous operation to deploy resources specified by the Baseline to the specified Target. For usage examples, see the Amazon Web Services Control Tower User Guide . */
export const makeEnableBaseline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(enableBaselineOperation()),
  );

/** This API call activates a control. It starts an asynchronous operation that creates Amazon Web Services resources on the specified organizational unit and the accounts it contains. The resources created will vary according to the control that you specify. For usage examples, see the Controls Reference Guide . */
export const makeEnableControl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(enableControlOperation()),
  );

/** Retrieve details about an existing Baseline resource by specifying its identifier. For usage examples, see the Amazon Web Services Control Tower User Guide . */
export const makeGetBaseline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(getBaselineOperation()),
  );

/** Returns the details of an asynchronous baseline operation, as initiated by any of these APIs: EnableBaseline, DisableBaseline, UpdateEnabledBaseline, ResetEnabledBaseline. A status message is displayed in case of operation failure. For usage examples, see the Amazon Web Services Control Tower User Guide . */
export const makeGetBaselineOperation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(getBaselineOperationOperation()),
  );

/** Returns the status of a particular EnableControl or DisableControl operation. Displays a message in case of error. Details for an operation are available for 90 days. For usage examples, see the Controls Reference Guide . */
export const makeGetControlOperation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(getControlOperationOperation()),
  );

/** Retrieve details of an EnabledBaseline resource by specifying its identifier. */
export const makeGetEnabledBaseline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(getEnabledBaselineOperation()),
  );

/** Retrieves details about an enabled control. For usage examples, see the Controls Reference Guide . */
export const makeGetEnabledControl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(getEnabledControlOperation()),
  );

/** Returns details about the landing zone. Displays a message in case of error. */
export const makeGetLandingZone = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(getLandingZoneOperation()),
  );

/** Returns the status of the specified landing zone operation. Details for an operation are available for 90 days. */
export const makeGetLandingZoneOperation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(getLandingZoneOperationOperation()),
  );

/** Returns a summary list of all available baselines. For usage examples, see the Amazon Web Services Control Tower User Guide . This call returns one page. Use listBaselinesPages to read subsequent pages. */
export const makeListBaselines = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(listBaselinesOperation()),
  );

/** Provides a list of operations in progress or queued. For usage examples, see ListControlOperation examples. This call returns one page. Use listControlOperationsPages to read subsequent pages. */
export const makeListControlOperations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(listControlOperationsOperation()),
  );

/** Returns a list of summaries describing EnabledBaseline resources. You can filter the list by the corresponding Baseline or Target of the EnabledBaseline resources. For usage examples, see the Amazon Web Services Control Tower User Guide . This call returns one page. Use listEnabledBaselinesPages to read subsequent pages. */
export const makeListEnabledBaselines = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(listEnabledBaselinesOperation()),
  );

/** Lists the controls enabled by Amazon Web Services Control Tower on the specified organizational unit and the accounts it contains. For usage examples, see the Controls Reference Guide . This call returns one page. Use listEnabledControlsPages to read subsequent pages. */
export const makeListEnabledControls = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(listEnabledControlsOperation()),
  );

/** Lists all landing zone operations from the past 90 days. Results are sorted by time, with the most recent operation first. This call returns one page. Use listLandingZoneOperationsPages to read subsequent pages. */
export const makeListLandingZoneOperations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(
      listLandingZoneOperationsOperation(),
    ),
  );

/** Returns the landing zone ARN for the landing zone deployed in your managed account. This API also creates an ARN for existing accounts that do not yet have a landing zone ARN. This call returns one page. Use listLandingZonesPages to read subsequent pages. */
export const makeListLandingZones = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(listLandingZonesOperation()),
  );

/** Returns a list of tags associated with the resource. For usage examples, see the Controls Reference Guide . */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(listTagsForResourceOperation()),
  );

/** Re-enables an EnabledBaseline resource. For example, this API can re-apply the existing Baseline after a new member account is moved to the target OU. For usage examples, see the Amazon Web Services Control Tower User Guide . */
export const makeResetEnabledBaseline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(resetEnabledBaselineOperation()),
  );

/** Resets an enabled control. Does not work for controls implemented with SCPs. */
export const makeResetEnabledControl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(resetEnabledControlOperation()),
  );

/** This API call resets a landing zone. It starts an asynchronous operation that resets the landing zone to the parameters specified in the original configuration, which you specified in the manifest file. Nothing in the manifest file's original landing zone configuration is changed during the reset process, by default. This API is not the same as a rollback of a landing zone version, which is not a supported operation. */
export const makeResetLandingZone = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(resetLandingZoneOperation()),
  );

/** Applies tags to a resource. For usage examples, see the Controls Reference Guide . Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(tagResourceOperation()),
  );

/** Removes tags from a resource. For usage examples, see the Controls Reference Guide . Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(untagResourceOperation()),
  );

/** Updates an EnabledBaseline resource's applied parameters or version. For usage examples, see the Amazon Web Services Control Tower User Guide . */
export const makeUpdateEnabledBaseline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(updateEnabledBaselineOperation()),
  );

/** Updates the configuration of an already enabled control. */
export const makeUpdateEnabledControl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(updateEnabledControlOperation()),
  );

/** This API call updates the landing zone. It starts an asynchronous operation that updates the landing zone based on the new landing zone version, or on the changed parameters specified in the updated manifest file. */
export const makeUpdateLandingZone = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(updateLandingZoneOperation()),
  );

/** The makeControlTowerClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeControlTowerClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(controlTowerService);
  const bindOperationPages = aws.bindOperationPages(controlTowerService);
  const listBaselinesOperationDefinition = listBaselinesOperation();
  const listControlOperationsOperationDefinition =
    listControlOperationsOperation();
  const listEnabledBaselinesOperationDefinition =
    listEnabledBaselinesOperation();
  const listEnabledControlsOperationDefinition = listEnabledControlsOperation();
  const listLandingZoneOperationsOperationDefinition =
    listLandingZoneOperationsOperation();
  const listLandingZonesOperationDefinition = listLandingZonesOperation();
  return {
    /** Creates a new landing zone. This API call starts an asynchronous operation that creates and configures a landing zone, based on the parameters specified in the manifest JSON file. */
    createLandingZone: bindOperation(createLandingZoneOperation()),
    /** Decommissions a landing zone. This API call starts an asynchronous operation that deletes Amazon Web Services Control Tower resources deployed in accounts managed by Amazon Web Services Control Tower. */
    deleteLandingZone: bindOperation(deleteLandingZoneOperation()),
    /** Disable an EnabledBaseline resource on the specified Target. This API starts an asynchronous operation to remove all resources deployed as part of the baseline enablement. The resource will vary depending on the enabled baseline. For usage examples, see the Amazon Web Services Control Tower User Guide . */
    disableBaseline: bindOperation(disableBaselineOperation()),
    /** This API call turns off a control. It starts an asynchronous operation that deletes Amazon Web Services resources on the specified organizational unit and the accounts it contains. The resources will vary according to the control that you specify. For usage examples, see the Controls Reference Guide . */
    disableControl: bindOperation(disableControlOperation()),
    /** Enable (apply) a Baseline to a Target. This API starts an asynchronous operation to deploy resources specified by the Baseline to the specified Target. For usage examples, see the Amazon Web Services Control Tower User Guide . */
    enableBaseline: bindOperation(enableBaselineOperation()),
    /** This API call activates a control. It starts an asynchronous operation that creates Amazon Web Services resources on the specified organizational unit and the accounts it contains. The resources created will vary according to the control that you specify. For usage examples, see the Controls Reference Guide . */
    enableControl: bindOperation(enableControlOperation()),
    /** Retrieve details about an existing Baseline resource by specifying its identifier. For usage examples, see the Amazon Web Services Control Tower User Guide . */
    getBaseline: bindOperation(getBaselineOperation()),
    /** Returns the details of an asynchronous baseline operation, as initiated by any of these APIs: EnableBaseline, DisableBaseline, UpdateEnabledBaseline, ResetEnabledBaseline. A status message is displayed in case of operation failure. For usage examples, see the Amazon Web Services Control Tower User Guide . */
    getBaselineOperation: bindOperation(getBaselineOperationOperation()),
    /** Returns the status of a particular EnableControl or DisableControl operation. Displays a message in case of error. Details for an operation are available for 90 days. For usage examples, see the Controls Reference Guide . */
    getControlOperation: bindOperation(getControlOperationOperation()),
    /** Retrieve details of an EnabledBaseline resource by specifying its identifier. */
    getEnabledBaseline: bindOperation(getEnabledBaselineOperation()),
    /** Retrieves details about an enabled control. For usage examples, see the Controls Reference Guide . */
    getEnabledControl: bindOperation(getEnabledControlOperation()),
    /** Returns details about the landing zone. Displays a message in case of error. */
    getLandingZone: bindOperation(getLandingZoneOperation()),
    /** Returns the status of the specified landing zone operation. Details for an operation are available for 90 days. */
    getLandingZoneOperation: bindOperation(getLandingZoneOperationOperation()),
    /** Returns a summary list of all available baselines. For usage examples, see the Amazon Web Services Control Tower User Guide . This call returns one page. Use listBaselinesPages to read subsequent pages. */
    listBaselines: bindOperation(listBaselinesOperationDefinition),
    /** Provides a list of operations in progress or queued. For usage examples, see ListControlOperation examples. This call returns one page. Use listControlOperationsPages to read subsequent pages. */
    listControlOperations: bindOperation(
      listControlOperationsOperationDefinition,
    ),
    /** Returns a list of summaries describing EnabledBaseline resources. You can filter the list by the corresponding Baseline or Target of the EnabledBaseline resources. For usage examples, see the Amazon Web Services Control Tower User Guide . This call returns one page. Use listEnabledBaselinesPages to read subsequent pages. */
    listEnabledBaselines: bindOperation(
      listEnabledBaselinesOperationDefinition,
    ),
    /** Lists the controls enabled by Amazon Web Services Control Tower on the specified organizational unit and the accounts it contains. For usage examples, see the Controls Reference Guide . This call returns one page. Use listEnabledControlsPages to read subsequent pages. */
    listEnabledControls: bindOperation(listEnabledControlsOperationDefinition),
    /** Lists all landing zone operations from the past 90 days. Results are sorted by time, with the most recent operation first. This call returns one page. Use listLandingZoneOperationsPages to read subsequent pages. */
    listLandingZoneOperations: bindOperation(
      listLandingZoneOperationsOperationDefinition,
    ),
    /** Returns the landing zone ARN for the landing zone deployed in your managed account. This API also creates an ARN for existing accounts that do not yet have a landing zone ARN. This call returns one page. Use listLandingZonesPages to read subsequent pages. */
    listLandingZones: bindOperation(listLandingZonesOperationDefinition),
    /** Returns a list of tags associated with the resource. For usage examples, see the Controls Reference Guide . */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Re-enables an EnabledBaseline resource. For example, this API can re-apply the existing Baseline after a new member account is moved to the target OU. For usage examples, see the Amazon Web Services Control Tower User Guide . */
    resetEnabledBaseline: bindOperation(resetEnabledBaselineOperation()),
    /** Resets an enabled control. Does not work for controls implemented with SCPs. */
    resetEnabledControl: bindOperation(resetEnabledControlOperation()),
    /** This API call resets a landing zone. It starts an asynchronous operation that resets the landing zone to the parameters specified in the original configuration, which you specified in the manifest file. Nothing in the manifest file's original landing zone configuration is changed during the reset process, by default. This API is not the same as a rollback of a landing zone version, which is not a supported operation. */
    resetLandingZone: bindOperation(resetLandingZoneOperation()),
    /** Applies tags to a resource. For usage examples, see the Controls Reference Guide . Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes tags from a resource. For usage examples, see the Controls Reference Guide . Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates an EnabledBaseline resource's applied parameters or version. For usage examples, see the Amazon Web Services Control Tower User Guide . */
    updateEnabledBaseline: bindOperation(updateEnabledBaselineOperation()),
    /** Updates the configuration of an already enabled control. */
    updateEnabledControl: bindOperation(updateEnabledControlOperation()),
    /** This API call updates the landing zone. It starts an asynchronous operation that updates the landing zone based on the new landing zone version, or on the changed parameters specified in the updated manifest file. */
    updateLandingZone: bindOperation(updateLandingZoneOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listBaselinesPages: bindOperationPages(listBaselinesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listControlOperationsPages: bindOperationPages(
      listControlOperationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEnabledBaselinesPages: bindOperationPages(
      listEnabledBaselinesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEnabledControlsPages: bindOperationPages(
      listEnabledControlsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listLandingZoneOperationsPages: bindOperationPages(
      listLandingZoneOperationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listLandingZonesPages: bindOperationPages(
      listLandingZonesOperationDefinition,
    ),
  };
});
