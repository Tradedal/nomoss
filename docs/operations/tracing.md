# Trace stack commands with Jaeger

Use a Jaeger trace to distinguish time spent on AWS requests from time spent on prerequisites, retries and confirmation checks. Each command has a root span. Its child spans show when individual operations started and how long they took.

## Trace export

Run Jaeger locally with its OTLP HTTP receiver listening on port 4318. After you [set up the checkout](../cli/stack-commands.md#repository-setup), run `diff` for the queue example from the repository root. This gives you a trace of plan preparation without a deployment.

```sh
OTEL_TRACES_EXPORTER=otlp \
OTEL_EXPORTER_OTLP_ENDPOINT=http://127.0.0.1:4318 \
OTEL_BSP_SCHEDULE_DELAY=1000 \
yarn examples queue diff
```

After the command exits, open [Jaeger](http://127.0.0.1:16686). Select the `nomoss` service and search the time interval when you ran the command. Open the completed trace and check that the root outcome matches the terminal result. This trace covers the work Nomoss did to produce the plan. To inspect an AWS write, select the trace of a deployment that performed that write.

If the trace is missing, check the collector's status and logs. Export requires `OTEL_TRACES_EXPORTER=otlp` and a collector address. `OTEL_EXPORTER_OTLP_TRACES_ENDPOINT` supplies the complete traces URL in place of the base URL above. `OTEL_SDK_DISABLED=true` disables export.

## Diagnose deployment delays and retries

For a slow deployment, find the affected logical resource under the stack span. Compare the start of its action with the completion of its last prerequisite. The resource cannot start before that prerequisite finishes. If the action starts later, check whether other actions occupied the available [concurrency slots](../cli/stack-commands.md#review-and-apply-infrastructure-changes).

Compare the duration of each HTTP request with the gaps between attempts. After a failed request, the `AwsClient` events identify the cause and the delay before the next attempt. Repeated successful status reads mean the provider may still be preparing the resource. Compare those polls with the lifecycle span to measure the wait for confirmation.

For a performance change, record the original trace ID and the durations of the root and affected spans. Repeat the same workload after the change, including the original assertions and cleanup. Report the cause, both trace IDs and comparable timings alongside the [implementation checks](../development/testing.md#final-validation).

## Application instrumentation

Install [`NomossTracingLive`](../../src/core/runtime/tracing.ts) once in the shared runtime. Effect's `OtlpTracer` and `OtlpSerialization` export batches over a dedicated HTTP client and flush completed spans when the application scope closes. Optional Effect DevTools observe the same tracer.

Use one root span for a command or finite integration workflow. Include everything the caller waits for, such as stream consumption, child process exit and cleanup. Use named `Effect.fn` operations and `Effect.withSpan` for services within that scope. Name spans `Service.operation` and keep incidental calculations inside the service span. Use recorded parent relationships and durations to verify the actual call order.

### Resource and operation context

Annotate the stack span with planned action counts. Use `Effect.annotateCurrentSpan` to carry the stack name, logical ID and provider-qualified resource type through reads and persistence. Log decisions and failures as events. Keep properties, command arguments, credentials and uploaded contents out of annotations.

For AWS, use the signing name and API operation, for example `cloudcontrolapi.CreateResource`. Give each request its own context so a creation can be distinguished from a `GetResourceRequestStatus` poll or a final `GetResource` read. The client span covers preparation through decoding. Record the region, HTTP status and provider request ID when available. Verify the expected span hierarchy and resource context in a completed trace of the real operation.
