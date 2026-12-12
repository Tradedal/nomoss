import { makeAmplifyClient } from "@nomoss/aws-sdk/amplify";
import type {
  GetBranchRequest,
  GetJobRequest,
  JobSummary,
} from "@nomoss/aws-sdk/amplify/schemas";
import {
  Context,
  Data,
  Effect,
  Layer,
  Option,
  Predicate,
  Schema,
  Struct,
} from "effect";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";
import { AWSDeploymentOutputsSchema } from "../../generated/resources/amplify/deployment.js";
import {
  type AWSJobOutputs,
  AWSJobOutputsSchema,
} from "../../generated/resources/amplify/job.js";
import { amplifyRequests, jobSummary, missing } from "./requests.js";

class AmplifyJobFailed extends Data.TaggedError("AmplifyJobFailed")<{
  readonly message: string;
}> {}

type Amplify = Effect.Success<typeof makeAmplifyClient>;

const succeeded = Schema.is(Schema.Literal("SUCCEED"));
const failed = Schema.is(Schema.Literals(["FAILED", "CANCELLED"]));
const terminal = Predicate.or(succeeded, failed);

/**
 * The execution function binds both kinds of Amplify execution to the job ID
 * returned by the start operation. A retry resumes observation of that job.
 * Removing a running job requires Amplify to finish cancellation before the
 * stack can delete its history.
 *
 * @see ../../../../refs/aws-api-models/models/amplify/service/2017-07-25/amplify-2017-07-25.json (JobStatus, GetJob, StopJob and DeleteJob)
 * @see ../../../../refs/effect/packages/effect/src/Effect.ts (when and catchIf)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (encodeEffect)
 */
const execution = Effect.fn("Amplify.execution")(function* <
  Input extends GetBranchRequest,
  Outputs extends AWSJobOutputs,
>(
  input: Schema.Decoder<Input>,
  outputs: Schema.Decoder<Outputs>,
  start: (client: Amplify, request: Input) => ReturnType<Amplify["startJob"]>,
) {
  const amplify = yield* makeAmplifyClient;
  const resources = yield* ResourceLifecycle;
  const stabilization = yield* ResourceStabilization;

  const jobRequest = Schema.decodeUnknownEffect(amplifyRequests.getJob);

  const observe = (
    { appId, branchName }: GetBranchRequest,
    summary: JobSummary,
  ) =>
    Schema.encodeEffect(jobSummary)(summary).pipe(
      Effect.map(Struct.assign({ AppId: appId, BranchName: branchName })),
      Effect.flatMap(Schema.decodeUnknownEffect(outputs)),
    );

  const read = (request: GetJobRequest) =>
    amplify.getJob(request).pipe(
      Effect.flatMap(({ job }) => observe(request, job.summary)),
      Effect.asSome,
      Effect.catchIf(missing, () => Effect.succeedNone),
    );

  const lifecycle = resources.forResource(
    {
      identity: outputs,
      lookup: (saved) => jobRequest(saved).pipe(Effect.flatMap(read)),
      confirmationFailure: ({ JobId, Status }) =>
        Option.liftPredicate(Status, failed).pipe(
          Option.map(
            (status) =>
              new AmplifyJobFailed({
                message: `Amplify job ${JobId} ended with status ${status}`,
              }),
          ),
        ),
    },
    "1 hour",
  );

  const destroy = Effect.fn("Amplify.deleteExecution")(function* (
    saved: Outputs,
    { Status }: Outputs,
  ) {
    const request = yield* jobRequest(saved);

    yield* amplify.stopJob(request).pipe(
      Effect.when(Effect.succeed(Status !== "CANCELLING")),
      Effect.andThen(
        read(request).pipe(
          stabilization.waitFor(
            (job) => Option.isNone(job) || terminal(job.value.Status),
            "5 minutes",
          ),
        ),
      ),
      Effect.when(Effect.succeed(!terminal(Status))),
      Effect.catchIf(missing, () => Effect.void),
    );

    yield* amplify
      .deleteJob(request)
      .pipe(Effect.catchIf(missing, () => Effect.void));
  });

  return lifecycle.direct({
    checkpoint: outputs,
    prepare: (node) => Schema.decodeEffect(input)(node.props),
    create: (desired) =>
      start(amplify, desired).pipe(
        Effect.flatMap(({ jobSummary }) => observe(desired, jobSummary)),
      ),
    matches: (_, { Status }) => succeeded(Status),
    destroy,
  });
});

/**
 * The AmplifyJobPolicy service starts a new run when the declared revision
 * changes. A failed or cancelled run stops apply before dependents execute.
 *
 * @see ../../../../refs/aws-api-models/models/amplify/service/2017-07-25/amplify-2017-07-25.json (StartJob)
 * @see ../../../../refs/effect/packages/effect/src/Context.ts (Service)
 */
export class AmplifyJobPolicy extends Context.Service<AmplifyJobPolicy>()(
  "@nomoss/aws-provider/management/amplify/jobs/AmplifyJobPolicy",
  {
    make: execution(
      amplifyRequests.job,
      AWSJobOutputsSchema,
      (client, request) => client.startJob(request),
    ),
  },
) {
  static readonly layer = Layer.effect(AmplifyJobPolicy, AmplifyJobPolicy.make);
}

/**
 * The AmplifyDeploymentPolicy service accepts a prepared upload or a source
 * URL. Its saved commit ID identifies the revision Amplify deployed.
 *
 * @see ../../../../refs/aws-api-models/models/amplify/service/2017-07-25/amplify-2017-07-25.json (StartDeployment)
 * @see ../../../../refs/effect/packages/effect/src/Context.ts (Service)
 */
export class AmplifyDeploymentPolicy extends Context.Service<AmplifyDeploymentPolicy>()(
  "@nomoss/aws-provider/management/amplify/jobs/AmplifyDeploymentPolicy",
  {
    make: execution(
      amplifyRequests.deployment,
      AWSDeploymentOutputsSchema,
      (client, request) => client.startDeployment(request),
    ),
  },
) {
  static readonly layer = Layer.effect(
    AmplifyDeploymentPolicy,
    AmplifyDeploymentPolicy.make,
  );
}
