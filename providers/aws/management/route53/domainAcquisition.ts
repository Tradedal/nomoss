import { makeRegisterDomain } from "@nomoss/aws-sdk/route-53-domains";
import { OperationId } from "@nomoss/aws-sdk/route-53-domains/schemas";
import { AwsSingleAttempt } from "@nomoss/aws-sdk-core/http-transport";
import { Context, Effect, FileSystem, Layer, Option, Schema } from "effect";
import { ResourceGraphBuilder } from "nomoss/core/resource/resourceGraphBuilder";
import {
  DomainRegistrationRejected,
  DomainRegistrations,
  domainSelection,
  registeredDomainName,
} from "./domains.js";
import {
  registrationAuthorization,
  registrationRequest,
} from "./registrationRequest.js";

const selection = domainSelection.pipe(
  Schema.fieldsAssign({
    authorization: registrationAuthorization,
    request: registrationRequest.mapFields((fields) => ({
      ...fields,
      DomainName: registeredDomainName,
    })),
  }),
);

/**
 * Callers of the makeRegistrationSubmission effect must verify the account
 * and record the authorized attempt before submission. RegisterDomain has
 * no idempotency token. Check the operation history after a lost response
 * because another submission could incur another charge.
 *
 * @see ../../../../refs/aws-api-models/models/route-53-domains/service/2014-05-15/route-53-domains-2014-05-15.json (RegisterDomainRequest and RegisterDomainResponse.OperationId)
 */
export const makeRegistrationSubmission = Effect.gen(function* () {
  const register = yield* makeRegisterDomain();

  return Effect.fn("Route53Domains.submit")(function* (
    request: typeof registrationRequest.Type,
  ) {
    return yield* register(request).pipe(
      Effect.provideService(AwsSingleAttempt, true),
      Effect.flatMap(({ OperationId: id }) =>
        Schema.decodeUnknownEffect(OperationId.check(Schema.isNonEmpty()))(id),
      ),
      Effect.mapError(
        () =>
          new DomainRegistrationRejected({
            message: `Route 53 Domains did not return a usable receipt for ${request.DomainName}. Check AWS operation history before taking further action.`,
          }),
      ),
    );
  });
});

const directory = ".nomoss/route53-domains";
const receipt = Schema.fromJsonString(
  domainSelection.pipe(
    Schema.fieldsAssign({
      operationId: OperationId,
    }),
  ),
);

/**
 * Route 53 can charge the account before the caller receives an operation
 * ID. This service belongs to a separate acquisition program. The caller
 * must keep the acquisition journal in one shared directory for the AWS
 * account. An existing submission entry requires operator review, even if
 * a reply never arrived.
 *
 * @see ../../../../refs/aws-api-models/models/route-53-domains/service/2014-05-15/route-53-domains-2014-05-15.json (RegisterDomain)
 */
export class DomainAcquisition extends Context.Service<DomainAcquisition>()(
  "@nomoss/aws-provider/management/route53/domainAcquisition",
  {
    make: Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const registrations = yield* DomainRegistrations;
      const submit = yield* makeRegistrationSubmission;

      const journalPath = ({
        account,
        domainName,
      }: typeof domainSelection.Type) =>
        `${directory}/${account}/${domainName}`;

      const writeNew = Effect.fn("DomainAcquisition.writeNew")(function* (
        path: string,
        data: string,
      ) {
        const file = yield* fs.open(path, { flag: "wx", mode: 0o600 });
        yield* file.writeAll(new TextEncoder().encode(data));
        yield* file.sync;
      }, Effect.scoped);

      /**
       * Authorize one registration for the specified account and name.
       * The request gives AWS a maximum price and explicitly chooses
       * whether the registration can renew. Nomoss saves an exclusive
       * submission entry before sending the request. Keep that entry after
       * any failure and use the receipt or AWS operation history to recover.
       *
       * @see ../../../../refs/aws-api-models/models/route-53-domains/service/2014-05-15/route-53-domains-2014-05-15.json (RegisterDomainRequest.Consent and RegisterDomainResponse.OperationId)
       * @see ../../../../refs/effect/packages/effect/src/FileSystem.ts (open and File.sync)
       */
      const acquire = Effect.fn("DomainAcquisition.acquire")(function* (
        input: typeof selection.Encoded,
      ) {
        yield* Effect.fail(
          new DomainRegistrationRejected({
            message:
              "Run domain acquisition separately from the stack declaration.",
          }),
        ).pipe(
          Effect.when(
            Effect.serviceOption(ResourceGraphBuilder).pipe(
              Effect.map(Option.isSome),
            ),
          ),
        );

        const selected = yield* Schema.decodeEffect(selection)(input).pipe(
          Effect.mapError(
            () =>
              new DomainRegistrationRejected({
                message:
                  "Validate the account, domain, contact details, consent and renewal setting in the registration request.",
              }),
          ),
        );
        yield* Effect.fail(
          new DomainRegistrationRejected({
            message: `The registration request must match the authorized domain ${selected.domainName}.`,
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(selected.request.DomainName !== selected.domainName),
          ),
        );
        yield* registrations.verifyAccount(selected.account);

        const path = journalPath(selected);
        yield* fs.makeDirectory(path, { recursive: true, mode: 0o700 });
        // The exclusive file remains present after interruption or a lost
        // reply. RegisterDomain has no request member for an idempotency key.
        // See refs/effect/packages/effect/src/FileSystem.ts (OpenFlag: wx).
        yield* writeNew(
          `${path}/submitted`,
          "Registration submission authorized\n",
        ).pipe(
          Effect.catchIf(
            ({ reason }) => reason._tag === "AlreadyExists",
            () =>
              Effect.fail(
                new DomainRegistrationRejected({
                  message: `A registration submission is already recorded for ${selected.domainName}. Check the receipt or Route 53 Domains operation history.`,
                }),
              ),
          ),
        );

        const operationId = yield* submit(selected.request);
        const result = {
          account: selected.account,
          domainName: selected.domainName,
          operationId,
        };
        const encoded = yield* Schema.encodeEffect(receipt)(result);
        yield* writeNew(`${path}/receipt`, encoded);

        return result;
      });

      /**
       * Return the operation ID from a locally recorded acceptance. If
       * AWS accepted a request but its reply was lost, the submission file
       * remains and operation history must supply the ID.
       *
       * @see ../../../../refs/aws-api-models/models/route-53-domains/service/2014-05-15/route-53-domains-2014-05-15.json (ListOperations)
       */
      const readReceipt = Effect.fn("DomainAcquisition.readReceipt")(function* (
        input: typeof domainSelection.Encoded,
      ) {
        const selected = yield* Schema.decodeEffect(domainSelection)(input);

        return yield* fs
          .readFileString(`${journalPath(selected)}/receipt`)
          .pipe(
            Effect.flatMap(Schema.decodeEffect(receipt)),
            Effect.filterOrFail(
              ({ account, domainName }) =>
                account === selected.account &&
                domainName === selected.domainName,
              () =>
                new DomainRegistrationRejected({
                  message: `The saved registration receipt differs from the selection for ${selected.domainName}.`,
                }),
            ),
          );
      });

      return { acquire, readReceipt };
    }),
  },
) {
  static readonly layer = Layer.effect(
    DomainAcquisition,
    DomainAcquisition.make,
  ).pipe(Layer.provide(DomainRegistrations.layer));
}
