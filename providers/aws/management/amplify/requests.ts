import {
  BackendEnvironment,
  CreateBackendEnvironmentRequest,
  CreateWebhookRequest,
  GetBackendEnvironmentRequest,
  GetJobRequest,
  GetWebhookRequest,
  JobSummary,
  StartDeploymentRequest,
  StartJobRequest,
  Webhook,
} from "@nomoss/aws-sdk/amplify/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Record, Schema, Struct } from "effect";
import { resourceRequest } from "../resourceRequest.js";

/**
 * The amplifyRequests codecs supply both the declaration fields and the
 * requests that start an execution. SourceJobId identifies an earlier run
 * to retry. UploadJobId identifies a prepared upload. Each operation returns
 * its own JobId for subsequent reads and removal.
 *
 * @see ../../../../refs/aws-api-models/models/amplify/service/2017-07-25/amplify-2017-07-25.json (StartJobRequest and StartDeploymentRequest)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (encodeKeys)
 */
export const amplifyRequests = {
  backendEnvironment: resourceRequest(CreateBackendEnvironmentRequest),
  getBackendEnvironment: resourceRequest(GetBackendEnvironmentRequest),
  webhook: resourceRequest(CreateWebhookRequest),
  getWebhook: resourceRequest(GetWebhookRequest),
  job: resourceRequest(StartJobRequest, { jobId: "SourceJobId" }),
  deployment: resourceRequest(StartDeploymentRequest, { jobId: "UploadJobId" }),
  getJob: resourceRequest(GetJobRequest),
};

export const backendEnvironmentOutputs = resourceRequest(
  BackendEnvironment.mapFields(Struct.omit(["createTime", "updateTime"])),
  { backendEnvironmentArn: "Arn" },
);

export const webhookOutputs = resourceRequest(
  Webhook.mapFields(Struct.omit(["createTime", "updateTime"])),
  { webhookArn: "Arn" },
);

/**
 * The jobSummary codec gives the declaration compiler and the stack the
 * same names for the values returned by Amplify. Deployment exposes CommitId
 * as an output. Job already accepts CommitId as the revision to build.
 *
 * @see ../../../../refs/aws-api-models/models/amplify/service/2017-07-25/amplify-2017-07-25.json (JobSummary and StartJobRequest)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (Struct.mapFields and encodeKeys)
 */
export const jobSummary = resourceRequest(
  JobSummary.mapFields(Struct.pick(["jobArn", "jobId", "status", "commitId"])),
  { jobArn: "Arn" },
);

export const AmplifyAppId = CreateWebhookRequest.fields.appId.pipe(
  Schema.brand("AmplifyAppId"),
);

export const missing = AwsServiceError.hasCode("NotFoundException");

/**
 * The matchesSettings predicate compares the fields a stack sent with
 * the values Amplify returned. Additional service defaults can appear in
 * the response. An omitted group or a group with no observable fields
 * needs no confirmation. A declared collection must match in full.
 *
 * @see ../../../../refs/effect/packages/effect/src/Record.ts (isSubrecord)
 */
export const matchesSettings = (
  desired: Record.ReadonlyRecord<string, Schema.Json> | undefined,
  observed: Record.ReadonlyRecord<string, Schema.Json> | undefined,
) =>
  desired === undefined ||
  Record.isEmptyRecord(desired) ||
  (observed !== undefined && Record.isSubrecord(desired, observed));
