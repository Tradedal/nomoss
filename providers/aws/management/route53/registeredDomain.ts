import { Context, Effect, Layer, Struct } from "effect";
import { ResourceCommandUnsupported } from "nomoss/core/resource/lifecycle";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSRegisteredDomainOutputsSchema } from "../../generated/resources/route53domains/registereddomain.js";
import { makeAwsCreateAttempt } from "../createAttempt.js";
import { makeRegistrationSubmission } from "./domainAcquisition.js";
import {
  DomainRegistrationRejected,
  DomainRegistrations,
  registeredDomainName,
} from "./domains.js";
import { registeredDomain } from "./registrationRequest.js";

const requestSchema = registeredDomain.mapFields((fields) => ({
  ...fields,
  DomainName: registeredDomainName,
}));

/**
 * The RegisteredDomainPolicy service accepts one paid registration per
 * authorized create. The stack records the attempt before submission and
 * saves the operation ID before confirmation. If AWS loses the reply, the
 * operator must inspect Route 53 history before another purchase.
 *
 * @see ../../../../refs/aws-api-models/models/route-53-domains/service/2014-05-15/route-53-domains-2014-05-15.json (RegisterDomain and GetOperationDetail)
 * @see ../../../../src/core/resource/resourceLifecycle.ts (create)
 */
export class RegisteredDomainPolicy extends Context.Service<RegisteredDomainPolicy>()(
  "@nomoss/aws-provider/management/route53/registeredDomain/RegisteredDomainPolicy",
  {
    make: Effect.gen(function* () {
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const registrations = yield* DomainRegistrations;
      const submit = yield* makeRegistrationSubmission;
      const uncertain = (name: string) =>
        new DomainRegistrationRejected({
          message: `Check Route 53 Domains operation history for ${name} before another registration. An earlier request may have succeeded.`,
        });
      const prepareAttempt = yield* makeAwsCreateAttempt(uncertain);

      const lifecycle = resources.forResource(
        {
          identity: AWSRegisteredDomainOutputsSchema,
          lookup: Effect.fnUntraced(function* (saved) {
            const {
              AccountId: account,
              DomainName: domainName,
              OperationId: operationId,
            } = saved;
            const { status } = yield* registrations
              .readOperation({ account, domainName, operationId })
              .pipe(
                Effect.filterOrFail(
                  ({ status }) => status !== "FAILED" && status !== "ERROR",
                  ({ status }) =>
                    new DomainRegistrationRejected({
                      message: `Registration ${operationId} for ${domainName}: ${status}. Check Route 53 Domains operation history.`,
                    }),
                ),
              );

            return yield* registrations.read({ account, domainName }).pipe(
              Effect.map(() => saved),
              Effect.when(Effect.succeed(status === "SUCCESSFUL")),
            );
          }),
        },
        "15 minutes",
      );

      const register = Effect.fn("RegisteredDomainPolicy.register")(function* (
        node: ResourceNode,
      ) {
        const props = yield* model.decodeProps(node, requestSchema);
        const { ExpectedAccountId, DomainName } = props;
        const { account } =
          yield* registrations.verifyAccount(ExpectedAccountId);

        const attempt = yield* prepareAttempt(node, node.props).pipe(
          Effect.filterOrFail(
            ({ replay }) => !replay,
            () => uncertain(DomainName),
          ),
        );
        yield* attempt.record;
        const OperationId = yield* submit(
          Struct.omit(props, ["ExpectedAccountId", "Authorization"]),
        );
        return { AccountId: account, DomainName, OperationId };
      });

      const execute = Effect.fn("RegisteredDomainPolicy.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: ({ node }) =>
              lifecycle
                .create(node, register(node), {
                  checkpoint: AWSRegisteredDomainOutputsSchema,
                })
                .pipe(
                  Effect.catchTag("TimeoutError", () =>
                    Effect.fail(
                      new DomainRegistrationRejected({
                        message:
                          "Route 53 Domains has not confirmed registration. Check the operation in AWS and rerun create with the same stack state to resume confirmation.",
                      }),
                    ),
                  ),
                  Effect.map(({ observed }) => lifecycle.created(observed)),
                ),
            Read: lifecycle.observe,
            Update: ResourceLifecycle.unsupported,
            Destroy: (command) =>
              Effect.fail(new ResourceCommandUnsupported({ command })),
          }),
        ),
      );

      return { execute };
    }),
  },
) {
  static readonly layer = Layer.effect(
    RegisteredDomainPolicy,
    RegisteredDomainPolicy.make,
  ).pipe(Layer.provide(DomainRegistrations.layer));
}
