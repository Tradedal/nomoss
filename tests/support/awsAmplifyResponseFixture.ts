import type { JobSummary } from "@nomoss/aws-sdk/amplify/schemas";
import { awsJsonEventPayload } from "@nomoss/aws-sdk-core/json-codecs";
import {
  Boolean as Bool,
  Effect,
  HashMap,
  Match,
  Ref,
  Schema,
  Struct,
} from "effect";
import { type HttpClientRequest, HttpServerResponse } from "effect/http";

const branch = "/apps/dsite/branches/main";
const decode = Schema.decodeEffect(awsJsonEventPayload(Schema.JsonObject));
const reject = (code: string, status: number) =>
  HttpServerResponse.json(
    { message: code },
    { status, headers: { "x-amzn-errortype": code } },
  );

/**
 * The makeAwsAmplifyResponseFixture operation assigns a fresh job ID on every
 * submission. A denied read leaves the job running so a retry can distinguish
 * recovery from a second submission.
 *
 * @see ../../refs/aws-api-models/models/amplify/service/2017-07-25/amplify-2017-07-25.json (StartJob, StartDeployment and GetJob)
 * @see ../../refs/effect/packages/effect/src/Ref.ts (getAndSet)
 */
export const makeAwsAmplifyResponseFixture = Effect.gen(function* () {
  const sequence = yield* Ref.make(0);
  const jobs = yield* Ref.make(HashMap.empty<string, JobSummary>());
  const denied = yield* Ref.make(false);

  const start = Effect.fn("AmplifyFixture.start")(function* (
    body: Uint8Array,
    path: string,
  ) {
    const input = yield* decode(body);
    const jobType = yield* Match.value({ path, input }).pipe(
      Match.when(
        { path: `${branch}/jobs`, input: { jobType: "RETRY", jobId: "42" } },
        () => Effect.succeed("RETRY"),
      ),
      Match.when(
        { path: `${branch}/deployments/start`, input: { jobId: "37" } },
        () => Effect.succeed("MANUAL"),
      ),
      Match.orElse(() =>
        Effect.die(new Error(`Unexpected Amplify submission: ${path}`)),
      ),
    );
    const jobId = String(yield* Ref.updateAndGet(sequence, (n) => n + 1));
    const jobSummary: JobSummary = {
      jobId,
      jobType,
      jobArn: `arn:aws:amplify:us-east-1:123456789012:${branch}/jobs/${jobId}`,
      commitId: "revision",
      commitTime: 1,
      commitMessage: "Deploy site",
      startTime: 2,
      status: "RUNNING",
    };
    yield* Ref.update(jobs, HashMap.set(`${branch}/jobs/${jobId}`, jobSummary));

    return yield* HttpServerResponse.json({ jobSummary });
  });

  const read = Effect.fn("AmplifyFixture.read")(function* (
    current: JobSummary,
  ) {
    const deniedRead = yield* Ref.getAndSet(denied, false);
    const summary = Struct.assign(current, { status: "SUCCEED" });

    return yield* Bool.match(deniedRead, {
      onTrue: () => reject("UnauthorizedException", 403),
      onFalse: () => HttpServerResponse.json({ job: { summary, steps: [] } }),
    });
  });

  const remove = Effect.fn("AmplifyFixture.remove")(function* (
    path: string,
    jobSummary: JobSummary,
  ) {
    yield* Ref.update(jobs, HashMap.remove(path));
    return yield* HttpServerResponse.json({ jobSummary });
  });

  const respond = Effect.fn("AmplifyFixture.respond")(function* (
    { method, body }: HttpClientRequest.HttpClientRequest,
    { pathname: path }: URL,
  ) {
    const saved = HashMap.get(yield* Ref.get(jobs), path);

    return yield* Match.value({ method, body, saved }).pipe(
      Match.when({ method: "POST", body: { _tag: "Uint8Array" } }, ({ body }) =>
        start(body.body, path),
      ),
      Match.when({ method: "GET", saved: { _tag: "Some" } }, ({ saved }) =>
        read(saved.value),
      ),
      Match.when({ method: "DELETE", saved: { _tag: "Some" } }, ({ saved }) =>
        remove(path, saved.value),
      ),
      Match.when({ method: Match.is("GET", "DELETE") }, () =>
        reject("NotFoundException", 404),
      ),
      Match.orElse(() =>
        Effect.die(new Error(`Unexpected Amplify request: ${method} ${path}`)),
      ),
      Effect.map(HttpServerResponse.toWeb),
      Effect.orDie,
    );
  });

  return { respond, rejectNextJobRead: Ref.set(denied, true) };
});
