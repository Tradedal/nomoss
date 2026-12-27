# Adaptive retry mode for AWS clients

## Tracker maintenance

Keep this section at the top of each tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow repository validation guidance.

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

When handing off work from an agent worktree, record the branch, reviewed commit, target branch, and validation results beside the affected task. Follow [Worktree handoffs](../docs/development/worktree-handoffs.md) to record the integration result.

## Scope statement

A guest maintenance command uses one Cognito Identity client per identity pool. It calls `ListIdentities` for successive pages and sends eligible guest IDs to `DeleteIdentities` in batches of up to 60. The command selects `retryMode: "adaptive"` and `maxAttempts: 8`. After Cognito throttles a request, the client must slow subsequent requests for that pool, including the first attempt of the next operation.

The [generated Cognito client](../providers/aws/sdk/generated/clients/cognito-identity/client.ts) uses the same [transport](../providers/aws/sdk/client-core/awsHttpTransport.ts) for both operations. The [retry policy](../providers/aws/sdk/client-core/awsRetryPolicy.ts) controls backoff within a request. The [adaptive rate limiter](../providers/aws/sdk/client-core/awsAdaptiveRateLimiter.ts) controls when the same client can send its next request.

## Direction

Put adaptive mode in the [shared AWS client](../providers/aws/sdk/README.md#aws-client-services). Keep the current retry behavior as the default. Follow Smithy's [adaptive strategy](../refs/smithy-typescript/packages/core/src/submodules/retry/util-retry/AdaptiveRetryStrategy.ts) for when the client waits and its [rate limiter](../refs/smithy-typescript/packages/core/src/submodules/retry/util-retry/DefaultRateLimiter.ts) for how the rate changes after throttling and recovery.

## Completed work

- [x] Applications can select adaptive mode and eight total attempts through [AwsRetryOptions](../providers/aws/sdk/client-core/awsClientConfig.ts). The [SDK example](../providers/aws/sdk/README.md#adaptive-retries) shows how to keep one client per pool. Existing callers retain the default retry policy.
- [x] The [AWS client tests](../tests/unit/aws/sdk/awsClient.test.ts) use a controlled clock and local HTTP responses. A delayed `TooManyRequestsException` on the first `ListIdentities` request slows the retry and the next `DeleteIdentities` call. The next page waits less after the successful deletion. A second client on the same transport sends immediately. The [Cognito model](../refs/aws-api-models/models/cognito-identity/service/2014-06-30/cognito-identity-2014-06-30.json) assigns HTTP 429 to this error.
- [x] The client also recognizes a throttle by its [Smithy error name](../refs/smithy-typescript/packages/core/src/submodules/retry/service-error-classification/constants.ts). It honors `Retry-After` and returns the eighth rejection when throttling persists. A permanent rejection stops the operation immediately. The existing S3 fixture verifies that a failed streamed upload leaves the previous report intact in adaptive mode.

## Handoff

The source branch is `feat/aws-adaptive-retry` in `.nomoss/worktrees/aws-adaptive-retry`. Its parent, `b1945f29`, has the same tree as local `dev` at `ecca4e90`.

The [code review](../docs/development/review-code.md) caught a delay before the first response that could give the client a token before it received any feedback. The bucket now starts empty on the first response. The transport also retains the limiter's inferred type across the generated client bindings.

`yarn exec vitest run tests/unit/aws/sdk/awsClient.test.ts --pool forks` passed all 22 tests with local fixtures. Scoped Biome lint passed for the ten changed TypeScript files. `yarn exec effect-tsgo tsc --build . --checkers 1` and `git diff --check` passed.
