import { Array as Arr, Effect, Match, Ref } from "effect";

const response = (action: string, body: string) =>
  new Response(
    `<${action}Response><${action}Result>${body}</${action}Result></${action}Response>`,
  );

const denied = () =>
  new Response(
    "<ErrorResponse><Error><Code>AccessDenied</Code></Error></ErrorResponse>",
    { status: 403 },
  );

/**
 * The makeAwsRdsResponseFixture effect lets a stack see an accepted
 * registration after the first confirmation failed. The group exists
 * before the stack applies its declaration and outlives the stack.
 *
 * @see ../../refs/aws-api-models/models/rds/service/2014-10-31/rds-2014-10-31.json (DescribeDBProxyTargetGroups and DescribeDBProxyTargets)
 * @see ../../refs/effect/packages/effect/src/Ref.ts (update)
 */
export const makeAwsRdsResponseFixture = Effect.fnUntraced(function* (
  account: string,
  region: string,
) {
  const arn = yield* Ref.make(
    `arn:aws:rds:${region}:${account}:target-group:prx-tg-0123456789abcdef0`,
  );
  const instances = yield* Ref.make<readonly string[]>([]);
  const clusters = yield* Ref.make<readonly string[]>([]);

  const timeout = yield* Ref.make("120");
  const maximum = yield* Ref.make("100");
  const idle = yield* Ref.make("50");

  const interruptRegistration = yield* Ref.make(false);
  const rejectRead = yield* Ref.make(false);

  const request = Effect.fnUntraced(function* (form: URLSearchParams) {
    const action = form.get("Action") ?? "";
    const proxy = form.get("DBProxyName");

    yield* Effect.die("Unexpected RDS proxy request").pipe(
      Effect.when(
        Effect.succeed(
          proxy !== "reports" ||
            (action !== "DescribeDBProxies" &&
              form.get("TargetGroupName") !== "default"),
        ),
      ),
    );

    const reply = (body: string) => response(action, body);

    return yield* Match.value(action).pipe(
      Match.when("DescribeDBProxies", () =>
        Effect.succeed(
          reply(
            "<DBProxies><member><DBProxyName>reports</DBProxyName><EngineFamily>MYSQL</EngineFamily></member></DBProxies>",
          ),
        ),
      ),
      Match.when("DescribeDBProxyTargetGroups", () =>
        Effect.gen(function* () {
          const failed = yield* Ref.getAndSet(rejectRead, false);

          const targetGroupArn = yield* Ref.get(arn);
          const limit = yield* Ref.get(maximum);
          const idleLimit = yield* Ref.get(idle);
          const wait = yield* Ref.get(timeout);

          return Match.value(failed).pipe(
            Match.when(true, denied),
            Match.orElse(() =>
              reply(`<TargetGroups><member>
              <DBProxyName>reports</DBProxyName><TargetGroupName>default</TargetGroupName>
              <TargetGroupArn>${targetGroupArn}</TargetGroupArn><IsDefault>true</IsDefault>
              <Status>available</Status><ConnectionPoolConfig>
              <MaxConnectionsPercent>${limit}</MaxConnectionsPercent>
              <MaxIdleConnectionsPercent>${idleLimit}</MaxIdleConnectionsPercent>
              <ConnectionBorrowTimeout>${wait}</ConnectionBorrowTimeout>
              </ConnectionPoolConfig></member></TargetGroups>`),
            ),
          );
        }),
      ),
      Match.when("ModifyDBProxyTargetGroup", () =>
        Effect.gen(function* () {
          yield* Ref.update(
            timeout,
            (value) =>
              form.get("ConnectionPoolConfig.ConnectionBorrowTimeout") ?? value,
          );

          yield* Ref.update(
            maximum,
            (value) =>
              form.get("ConnectionPoolConfig.MaxConnectionsPercent") ?? value,
          );

          yield* Ref.update(
            idle,
            (value) =>
              form.get("ConnectionPoolConfig.MaxIdleConnectionsPercent") ??
              value,
          );

          return reply("");
        }),
      ),
      Match.when("DescribeDBProxyTargets", () =>
        Effect.gen(function* () {
          const dbs = yield* Ref.get(instances);
          const tracked = yield* Ref.get(clusters);

          const instanceRows = dbs.map(
            (id) =>
              `<member><Type>RDS_INSTANCE</Type><RdsResourceId>${id}</RdsResourceId></member>`,
          );
          const clusterRows = tracked.map(
            (id) =>
              `<member><Type>TRACKED_CLUSTER</Type><TrackedClusterId>${id}</TrackedClusterId></member>`,
          );

          return reply(
            `<Targets>${instanceRows.join("")}${clusterRows.join("")}</Targets>`,
          );
        }),
      ),
      Match.when(
        Match.is("RegisterDBProxyTargets", "DeregisterDBProxyTargets"),
        () =>
          Effect.gen(function* () {
            const identifiers = (field: string) =>
              Array.from(form.entries())
                .filter(([name]) => name.startsWith(field))
                .map(([, value]) => value);

            const dbs = identifiers("DBInstanceIdentifiers.member.");
            const tracked = identifiers("DBClusterIdentifiers.member.");

            const registered = [
              ...Arr.intersection(yield* Ref.get(instances), dbs),
              ...Arr.intersection(yield* Ref.get(clusters), tracked),
            ];

            yield* Effect.fail(
              new Response(
                "<ErrorResponse><Error><Code>DBProxyTargetAlreadyRegisteredFault</Code></Error></ErrorResponse>",
                { status: 400 },
              ),
            ).pipe(
              Effect.when(
                Effect.succeed(
                  action === "RegisterDBProxyTargets" && registered.length > 0,
                ),
              ),
            );

            const change = Match.value(action).pipe(
              Match.when(
                "RegisterDBProxyTargets",
                () => Arr.union<string, string>,
              ),
              Match.orElse(() => Arr.difference<string>),
            );

            yield* Ref.update(instances, (current) => change(current, dbs));
            yield* Ref.update(clusters, (current) => change(current, tracked));

            yield* Ref.getAndSet(interruptRegistration, false).pipe(
              Effect.flatMap((fail) => Ref.set(rejectRead, fail)),
              Effect.when(Effect.succeed(action === "RegisterDBProxyTargets")),
            );

            return reply("");
          }).pipe(Effect.catch((response) => Effect.succeed(response))),
      ),
      Match.orElse(() => Effect.die(`Unexpected RDS action: ${action}`)),
    );
  });

  return {
    request,
    interruptRegistration: Ref.set(interruptRegistration, true),
    replaceGroup: Ref.set(
      arn,
      `arn:aws:rds:${region}:${account}:target-group:prx-tg-1123456789abcdef0`,
    ),
  };
});
