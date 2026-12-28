import { makeOrganizationsClient } from "@nomoss/aws-sdk/organizations";
import {
  PolicyId,
  PolicyTargetId,
  PolicyType,
  RootId,
  ServicePrincipal,
} from "@nomoss/aws-sdk/organizations/schemas";
import { AwsAccountId } from "@nomoss/aws-sdk-core/model";
import { Array as Arr, Data, Effect, Option, Schema, Stream } from "effect";
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";
import { AwsResourceEntries } from "../resourceEntries.js";

const delegate = Schema.Struct({ ServicePrincipal, AccountId: AwsAccountId });

export const OrganizationSettingsSchema = Schema.Struct({
  EnabledPolicyTypes: Schema.optionalKey(Schema.Array(PolicyType)),
  ServicePrincipals: Schema.optionalKey(Schema.Array(ServicePrincipal)),
  DelegatedAdministrators: Schema.optionalKey(Schema.Array(delegate)),
});
type Settings = typeof OrganizationSettingsSchema.Type;

class OrganizationSettingConflict extends Data.TaggedError(
  "OrganizationSettingConflict",
)<{ readonly message: string }> {}

/**
 * Pass the last applied settings to prepare as the previous declaration.
 * A live inventory can include registrations owned by other administrators.
 * Using it as the previous declaration would authorize their removal.
 * Call preview before apply to inspect affected attachments and delegates.
 *
 * @see ../../../../refs/aws-api-models/models/organizations/service/2016-11-28/organizations-2016-11-28.json (DisablePolicyType, DisableAWSServiceAccess and DeregisterDelegatedAdministrator)
 */
export const organizationSettings = Effect.fnUntraced(function* () {
  const aws = yield* makeOrganizationsClient;
  const entries = yield* AwsResourceEntries;
  const stabilization = yield* ResourceStabilization;

  const policies = entries.forEntries(
    "EnabledPolicyTypes",
    (type: typeof PolicyType.Type) => type,
    (a, b) => a === b,
  );

  const principals = entries.forEntries(
    "ServicePrincipals",
    (service: string) => service,
    (a, b) => a === b,
  );

  const delegates = entries.forEntries(
    "DelegatedAdministrators",
    (item: typeof delegate.Type) =>
      `${item.ServicePrincipal}:${item.AccountId}`,
    (a, b) =>
      a.AccountId === b.AccountId && a.ServicePrincipal === b.ServicePrincipal,
  );

  const policyTypes = (root: string) =>
    aws.listRootsPages({}).pipe(
      Stream.flatMap(({ Roots }) => Stream.fromIterable(Roots ?? [])),
      Stream.filter(({ Id }) => Id === root),
      Stream.runHead,
      Effect.flatMap((found) =>
        Effect.fromOption(
          found,
          () =>
            new OrganizationSettingConflict({
              message:
                "The selected root is absent from the active organization.",
            }),
        ),
      ),
      Effect.map(({ PolicyTypes }) => PolicyTypes ?? []),
      stabilization.waitFor(
        (types) => types.every(({ Status }) => Status === "ENABLED"),
        "3 minutes",
      ),
      Effect.flatMap((types) =>
        Effect.forEach(types, ({ Type }) =>
          Schema.decodeUnknownEffect(PolicyType)(Type),
        ),
      ),
    );

  const services = () =>
    aws.listAWSServiceAccessForOrganizationPages({}).pipe(
      Stream.flatMap(({ EnabledServicePrincipals }) =>
        Stream.fromIterable(EnabledServicePrincipals ?? []),
      ),
      Stream.mapEffect((service) =>
        Schema.decodeUnknownEffect(ServicePrincipal)(service.ServicePrincipal),
      ),
      Stream.runCollect,
    );

  const administrators = (service: string) =>
    aws.listDelegatedAdministratorsPages({ ServicePrincipal: service }).pipe(
      Stream.flatMap(({ DelegatedAdministrators }) =>
        Stream.fromIterable(DelegatedAdministrators ?? []),
      ),
      Stream.mapEffect(({ Id }) =>
        Schema.decodeUnknownEffect(delegate)({
          ServicePrincipal: service,
          AccountId: Id,
        }),
      ),
      Stream.runCollect,
    );

  const attachments = (Filter: typeof PolicyType.Type) =>
    aws.listPoliciesPages({ Filter }).pipe(
      Stream.flatMap(({ Policies }) => Stream.fromIterable(Policies ?? [])),
      Stream.mapEffect(({ Id }) => Schema.decodeUnknownEffect(PolicyId)(Id)),
      Stream.flatMap((PolicyId) =>
        aws.listTargetsForPolicyPages({ PolicyId }).pipe(
          Stream.flatMap(({ Targets }) => Stream.fromIterable(Targets ?? [])),
          Stream.mapEffect(({ TargetId }) =>
            Schema.decodeUnknownEffect(PolicyTargetId)(TargetId).pipe(
              Effect.map((target) => ({ PolicyId, TargetId: target })),
            ),
          ),
        ),
      ),
      Stream.runCollect,
    );

  const prepare = Effect.fnUntraced(function* (
    requested: typeof OrganizationSettingsSchema.Encoded,
    saved: typeof OrganizationSettingsSchema.Encoded = {},
  ) {
    const desired = yield* Schema.decodeEffect(OrganizationSettingsSchema)(
      requested,
    );
    const previous = yield* Schema.decodeEffect(OrganizationSettingsSchema)(
      saved,
    );

    const desiredPolicies = yield* policies.prepare(
      desired.EnabledPolicyTypes ?? [],
    );
    const priorPolicies = yield* policies.prepare(
      previous.EnabledPolicyTypes ?? [],
    );
    const types = policies.compare(desiredPolicies, priorPolicies);

    const desiredPrincipals = yield* principals.prepare(
      desired.ServicePrincipals ?? [],
    );
    const priorPrincipals = yield* principals.prepare(
      previous.ServicePrincipals ?? [],
    );
    const access = principals.compare(desiredPrincipals, priorPrincipals);

    const desiredDelegates = yield* delegates.prepare(
      desired.DelegatedAdministrators ?? [],
    );
    const priorDelegates = yield* delegates.prepare(
      previous.DelegatedAdministrators ?? [],
    );
    const registration = delegates.compare(desiredDelegates, priorDelegates);

    const affected = Arr.dedupe(
      [
        ...Object.values(desiredDelegates),
        ...Object.values(priorDelegates),
      ].map(({ ServicePrincipal }) => ServicePrincipal),
    );

    const read = Effect.fnUntraced(function* (root: string) {
      const enabled = yield* policyTypes(root);
      const trusted = yield* services().pipe(
        Effect.when(Effect.succeed(access.managed)),
      );
      const delegated = yield* Effect.forEach(affected, administrators);

      return {
        EnabledPolicyTypes: enabled,
        ServicePrincipals: Option.getOrElse(trusted, () => Arr.empty<string>()),
        DelegatedAdministrators: delegated.flat(),
      };
    });

    const matches = (seen: Settings) =>
      types.matches(seen.EnabledPolicyTypes ?? []) &&
      access.matches(seen.ServicePrincipals ?? []) &&
      registration.matches(seen.DelegatedAdministrators ?? []);

    const preview = Effect.fnUntraced(function* (root: string) {
      const seen = yield* read(root);

      const policies = yield* Effect.forEach(
        types.withdrawn.filter((type) =>
          seen.EnabledPolicyTypes.includes(type),
        ),
        (type) =>
          attachments(type).pipe(Effect.map((targets) => ({ type, targets }))),
      );

      const delegates = yield* Effect.forEach(
        access.withdrawn.filter((principal) =>
          seen.ServicePrincipals.includes(principal),
        ),
        administrators,
      );

      return { policies, delegates: Arr.flatten(delegates) };
    });

    const apply = Effect.fnUntraced(function* (rootId: unknown) {
      const root = yield* Schema.decodeUnknownEffect(RootId)(rootId);
      const seen = yield* read(root);

      yield* types.planChanges(Effect.succeed(seen.EnabledPolicyTypes)).pipe(
        Stream.runForEach(({ changed, removed }) =>
          Effect.gen(function* () {
            yield* Effect.forEach(changed, (PolicyType) =>
              aws
                .enablePolicyType({ PolicyType, RootId: root })
                .pipe(
                  Effect.andThen(
                    policyTypes(root).pipe(
                      stabilization.waitFor(
                        (enabled) => enabled.includes(PolicyType),
                        "3 minutes",
                      ),
                    ),
                  ),
                ),
            );

            yield* Effect.forEach(removed, (PolicyType) =>
              aws
                .disablePolicyType({ PolicyType, RootId: root })
                .pipe(
                  Effect.andThen(
                    policyTypes(root).pipe(
                      stabilization.waitFor(
                        (enabled) => !enabled.includes(PolicyType),
                        "3 minutes",
                      ),
                    ),
                  ),
                ),
            );
          }),
        ),
      );

      yield* access
        .planChanges(Effect.succeed(seen.ServicePrincipals))
        .pipe(
          Stream.runForEach(({ changed }) =>
            Effect.forEach(changed, (ServicePrincipal) =>
              aws
                .enableAWSServiceAccess({ ServicePrincipal })
                .pipe(
                  Effect.andThen(
                    services().pipe(
                      stabilization.waitFor(
                        (active) => active.includes(ServicePrincipal),
                        "3 minutes",
                      ),
                    ),
                  ),
                ),
            ),
          ),
        );

      yield* registration
        .planChanges(Effect.succeed(seen.DelegatedAdministrators))
        .pipe(
          Stream.runForEach(({ changed, removed }) =>
            Effect.gen(function* () {
              yield* Effect.forEach(changed, (registration) =>
                aws.registerDelegatedAdministrator(registration),
              );

              yield* Effect.forEach(removed, (registration) =>
                aws
                  .deregisterDelegatedAdministrator(registration)
                  .pipe(
                    Effect.andThen(
                      administrators(registration.ServicePrincipal).pipe(
                        stabilization.waitFor(
                          (current) =>
                            current.every(
                              ({ AccountId }) =>
                                AccountId !== registration.AccountId,
                            ),
                          "3 minutes",
                        ),
                      ),
                    ),
                  ),
              );
            }),
          ),
        );

      yield* access.planChanges(Effect.succeed(seen.ServicePrincipals)).pipe(
        Stream.runForEach(({ removed }) =>
          Effect.forEach(removed, (ServicePrincipal) =>
            administrators(ServicePrincipal).pipe(
              Effect.filterOrFail(
                (active) => active.length === 0,
                (active) =>
                  new OrganizationSettingConflict({
                    message:
                      "Trusted access still has delegated administrators: " +
                      active.map(({ AccountId }) => AccountId).join(", "),
                  }),
              ),
              Effect.andThen(aws.disableAWSServiceAccess({ ServicePrincipal })),
            ),
          ),
        ),
      );

      yield* read(root).pipe(stabilization.waitFor(matches, "3 minutes"));
    });

    return { matches, apply, read, preview };
  });

  return { prepare, attachments, administrators };
});
