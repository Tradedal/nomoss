import { makeRoute53Client } from "@nomoss/aws-sdk/route-53";
import type { ListHostedZonesByNameRequest } from "@nomoss/aws-sdk/route-53/schemas";
import { makeRoute53DomainsClient } from "@nomoss/aws-sdk/route-53-domains";
import {
  DomainName,
  OperationId,
  OperationStatus,
} from "@nomoss/aws-sdk/route-53-domains/schemas";
import { AwsAccountId, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  HashSet,
  Layer,
  Match,
  Option,
  Schema,
  SchemaTransformation,
  Stream,
} from "effect";
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";
import { AwsEnvironment } from "../../awsEnvironment.js";
import { absoluteDnsName, bareRoute53Id, hostedZoneId } from "./changes.js";

const registrarName = DomainName.pipe(
  Schema.check(
    Schema.isPattern(
      /^[a-z0-9]+(?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9]+(?:[a-z0-9-]*[a-z0-9])?)+$/,
    ),
  ),
  Schema.brand("AwsRegisteredDomainName"),
);

const normalizeRegistrationName = (name: string) =>
  absoluteDnsName(name).replace(/\.$/, "");

/**
 * Accept a terminal DNS dot in a selection while sending the registrar its
 * lowercase domain without the root label. The registration API uses ASCII
 * labels, including Punycode where the TLD supports internationalized names.
 *
 * @see ../../../../refs/aws-api-models/models/route-53-domains/service/2014-05-15/route-53-domains-2014-05-15.json (RegisterDomainRequest.DomainName)
 */
export const registeredDomainName = Schema.String.pipe(
  Schema.decodeTo(
    registrarName,
    SchemaTransformation.transform({
      decode: normalizeRegistrationName,
      encode: (value) => value,
    }),
  ),
);

/**
 * A registrar read needs the account that owns the domain. Checking the
 * active AWS identity lets the service reject a request before reading
 * registration or hosted zone details from the wrong account.
 *
 * @see ../../../../refs/aws-api-models/models/route-53-domains/service/2014-05-15/route-53-domains-2014-05-15.json (GetDomainDetail)
 */
export const domainSelection = Schema.Struct({
  account: AwsAccountId,
  domainName: registeredDomainName,
});

const registrationOperation = domainSelection.pipe(
  Schema.fieldsAssign({ operationId: OperationId.check(Schema.isNonEmpty()) }),
);

const bareZone = bareRoute53Id("/hostedzone/");

/**
 * The message identifies the selection or purchase that needs attention.
 * A purchase failure after submission directs the caller to AWS operation
 * history because the provider may have accepted the request.
 */
export class DomainRegistrationRejected extends Data.TaggedError(
  "DomainRegistrationRejected",
)<{ readonly message: string }> {}

/**
 * Compare complete delegations without relying on AWS's reply order. A
 * duplicate or empty list cannot prove that two delegations match.
 *
 * @see ../../../../refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json (GetHostedZoneResponse.DelegationSet)
 */
export const sameDelegation = (
  expected: ReadonlyArray<string>,
  actual: ReadonlyArray<string>,
) => {
  const names = HashSet.fromIterable(Arr.map(expected, absoluteDnsName));
  const observed = HashSet.fromIterable(Arr.map(actual, absoluteDnsName));

  return (
    expected.length > 0 &&
    !HashSet.has(names, ".") &&
    expected.length === actual.length &&
    HashSet.size(names) === expected.length &&
    HashSet.size(observed) === actual.length &&
    HashSet.isSubset(names, observed)
  );
};

/**
 * A registration is owned by an AWS account and identified by its domain
 * name. Its hosted zone has a separate ID. Registrar details establish the
 * current delegation; Route 53 can return several zones with the same name.
 *
 * @see ../../../../refs/aws-api-models/models/route-53-domains/service/2014-05-15/route-53-domains-2014-05-15.json (GetDomainDetail and RegisterDomain)
 */
export class DomainRegistrations extends Context.Service<DomainRegistrations>()(
  "@nomoss/aws-provider/management/route53/domains/DomainRegistrations",
  {
    make: Effect.gen(function* () {
      const domains = yield* makeRoute53DomainsClient;
      const route53 = yield* makeRoute53Client;
      const environment = yield* AwsEnvironment;
      const stabilization = yield* ResourceStabilization;

      /**
       * Verify the commercial AWS account before reading its registered
       * domains. Use us-east-1 for both registration and recovery so the
       * operator can inspect the same account's operation history there.
       *
       * @see ../../../../refs/aws-api-models/models/route-53-domains/service/2014-05-15/route-53-domains-2014-05-15.json (ListOperations)
       */
      const verifyAccount = Effect.fn("DomainRegistrations.verifyAccount")(
        (expected: AwsAccountId) =>
          environment.resolve().pipe(
            Effect.filterOrFail(
              ({ account, region, partition }) =>
                account === expected &&
                region === "us-east-1" &&
                partition === "aws",
              () =>
                new DomainRegistrationRejected({
                  message:
                    "Select the expected AWS account in us-east-1 for Route 53 Domains.",
                }),
            ),
          ),
      );

      /**
       * Read a registration's name servers and renewal setting without
       * returning its contact details. A different returned domain fails
       * the read before its name servers can be used to select a zone.
       *
       * @see ../../../../refs/aws-api-models/models/route-53-domains/service/2014-05-15/route-53-domains-2014-05-15.json (GetDomainDetail)
       */
      const read = Effect.fn("DomainRegistrations.read")(function* (
        input: typeof domainSelection.Encoded,
      ) {
        const { account, domainName } =
          yield* Schema.decodeEffect(domainSelection)(input);
        yield* verifyAccount(account);

        const result = yield* domains
          .getDomainDetail({ DomainName: domainName })
          .pipe(
            Effect.filterOrFail(
              ({ DomainName }) =>
                DomainName !== undefined &&
                normalizeRegistrationName(DomainName) === domainName,
              () =>
                new DomainRegistrationRejected({
                  message: `Route 53 Domains did not confirm the identity of ${domainName}.`,
                }),
            ),
          );

        return {
          account,
          domainName,
          nameServers: Arr.map(result.Nameservers ?? [], ({ Name }) => Name),
          autoRenew: result.AutoRenew,
          expirationDate: result.ExpirationDate,
        };
      });

      /**
       * Check an operation ID returned by RegisterDomain. A successful
       * status is evidence for the selected domain only after AWS confirms
       * the operation ID, type, and domain in the same account.
       *
       * @see ../../../../refs/aws-api-models/models/route-53-domains/service/2014-05-15/route-53-domains-2014-05-15.json (GetOperationDetailResponse)
       */
      const readOperation = Effect.fn("DomainRegistrations.readOperation")(
        function* (input: typeof registrationOperation.Encoded) {
          const { account, domainName, operationId } =
            yield* Schema.decodeEffect(registrationOperation)(input);
          yield* verifyAccount(account);

          const result = yield* domains
            .getOperationDetail({ OperationId: operationId })
            .pipe(
              Effect.filterOrFail(
                ({ OperationId, DomainName, Type }) =>
                  OperationId === operationId &&
                  DomainName !== undefined &&
                  normalizeRegistrationName(DomainName) === domainName &&
                  Type === "REGISTER_DOMAIN",
                () =>
                  new DomainRegistrationRejected({
                    message: `Route 53 Domains did not confirm registration operation ${operationId} for ${domainName}.`,
                  }),
              ),
            );

          const status = yield* Schema.decodeUnknownEffect(OperationStatus)(
            result.Status,
          );
          return {
            account,
            domainName,
            operationId,
            status,
            statusFlag: result.StatusFlag,
          };
        },
      );

      /**
       * Route 53 sorts hosted zones under the requested name before the next
       * name. The second cursor value distinguishes zones that share a name.
       * An unavailable candidate keeps the lookup open because its delegation
       * could match once Route 53 returns the zone's details.
       *
       * @see ../../../../refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json (ListHostedZonesByName and GetHostedZone)
       */
      const findHostedZone = Effect.fn("DomainRegistrations.findHostedZone")(
        function* (input: typeof domainSelection.Encoded) {
          const registration = yield* read(input);
          const DNSName = absoluteDnsName(registration.domainName);
          const request: ListHostedZonesByNameRequest = { DNSName };
          const initial = {
            request,
            seen: HashSet.empty<string>(),
          };

          const candidates = yield* Stream.paginate(
            initial,
            Effect.fnUntraced(function* ({ request, seen }) {
              const page = yield* route53.listHostedZonesByName(request);
              const zones = Arr.filter(
                page.HostedZones,
                (zone) =>
                  absoluteDnsName(zone.Name) === DNSName &&
                  zone.Config?.PrivateZone !== true,
              );

              const next = yield* Match.value(page).pipe(
                Match.when({ IsTruncated: false }, () => Effect.succeedNone),
                Match.when(
                  { NextDNSName: Match.string, NextHostedZoneId: Match.string },
                  ({ NextDNSName, NextHostedZoneId }) =>
                    Effect.gen(function* () {
                      const cursor = yield* Schema.decodeEffect(hostedZoneId)(
                        bareZone(NextHostedZoneId),
                      );
                      yield* Effect.fail(
                        new DomainRegistrationRejected({
                          message: `Route 53 returned an invalid or repeated hosted zone cursor for ${DNSName}.`,
                        }),
                      ).pipe(
                        Effect.when(
                          Effect.succeed(
                            !NextDNSName || HashSet.has(seen, cursor),
                          ),
                        ),
                      );

                      return Option.liftPredicate(
                        {
                          request: {
                            DNSName: NextDNSName,
                            HostedZoneId: cursor,
                          },
                          seen: HashSet.add(seen, cursor),
                        },
                        () => absoluteDnsName(NextDNSName) === DNSName,
                      );
                    }),
                ),
                Match.orElse(() =>
                  Effect.fail(
                    new DomainRegistrationRejected({
                      message: `Route 53 returned an incomplete hosted zone cursor for ${DNSName}.`,
                    }),
                  ),
                ),
              );

              return [zones, next] as const;
            }),
          ).pipe(
            Stream.map(({ Id }) => bareZone(Id)),
            Stream.runCollect,
            Effect.map(Arr.dedupe),
            Effect.flatMap((ids) =>
              Effect.forEach(
                ids,
                Effect.fnUntraced(function* (id) {
                  const Id = yield* Schema.decodeEffect(hostedZoneId)(id);
                  return yield* route53.getHostedZone({ Id }).pipe(
                    Effect.filterOrFail(
                      ({ HostedZone }) =>
                        bareZone(HostedZone.Id) === Id &&
                        absoluteDnsName(HostedZone.Name) === DNSName,
                      () =>
                        new DomainRegistrationRejected({
                          message: `Route 53 returned a different hosted zone for ${Id}.`,
                        }),
                    ),
                    Effect.map(({ HostedZone, DelegationSet }) =>
                      Option.liftPredicate(
                        { Id, HostedZone, DelegationSet },
                        ({ HostedZone, DelegationSet }) =>
                          HostedZone.Config?.PrivateZone === true ||
                          (HostedZone.Config?.PrivateZone === false &&
                            Arr.isReadonlyArrayNonEmpty(
                              DelegationSet?.NameServers ?? [],
                            )),
                      ),
                    ),
                    Effect.catchIf(
                      AwsServiceError.hasCode("NoSuchHostedZone"),
                      () => Effect.succeedNone,
                    ),
                  );
                }),
              ),
            ),
          );

          const known = Arr.getSomes(candidates);
          const matches = Arr.filter(
            known,
            ({ HostedZone, DelegationSet }) =>
              HostedZone.Config?.PrivateZone === false &&
              sameDelegation(
                registration.nameServers,
                DelegationSet?.NameServers ?? [],
              ),
          );

          yield* Effect.fail(
            new DomainRegistrationRejected({
              message: `Several public hosted zones match the delegation for ${DNSName}.`,
            }),
          ).pipe(Effect.when(Effect.succeed(matches.length > 1)));

          return Arr.head(matches).pipe(
            Option.filter(() => known.length === candidates.length),
            Option.map(({ Id: hostedZoneId }) => ({
              ...registration,
              hostedZoneId,
            })),
          );
        },
      );

      /**
       * Wait for a registration's public zone to become visible. An
       * explicit operation ID requires a successful registration before
       * the registrar's live delegation can identify the zone.
       *
       * @see ../../../../docs/design/aws-resource-lifecycle-management.md (Resource policy and recovery)
       */
      const waitForHostedZone = Effect.fn(
        "DomainRegistrations.waitForHostedZone",
      )(function* (
        input: typeof domainSelection.Encoded & {
          readonly operationId?: string | undefined;
        },
      ) {
        yield* Option.fromUndefinedOr(input.operationId).pipe(
          Option.map((operationId) =>
            readOperation({ ...input, operationId }).pipe(
              Effect.filterOrFail(
                ({ status }) => status === "SUCCESSFUL",
                ({ status }) =>
                  new DomainRegistrationRejected({
                    message: `Registration operation ${operationId} has status ${status}. Check its status before selecting a hosted zone.`,
                  }),
              ),
            ),
          ),
          Effect.transposeOption,
        );

        return yield* findHostedZone(input).pipe(
          stabilization.waitForPresence("2 minutes"),
        );
      });

      return { verifyAccount, read, readOperation, waitForHostedZone };
    }),
  },
) {
  static readonly layer = Layer.effect(
    DomainRegistrations,
    DomainRegistrations.make,
  );
}
