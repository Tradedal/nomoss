import { makeAppSyncClient } from "@nomoss/aws-sdk/appsync";
import { AssociateApiRequest } from "@nomoss/aws-sdk/appsync/schemas";
import { Context, Effect, Layer, Option, Schema } from "effect";
import {
  AWSDomainNameApiAssociationOutputsSchema as outputs,
  AWSDomainNameApiAssociationRequestSchema as props,
} from "../../generated/resources/appsync/domainnameapiassociation.js";
import { resourceRequest } from "../resourceRequest.js";
import { AppSyncFailure, appSyncResource } from "./resource.js";

const identity = outputs.pipe(
  Schema.fieldsAssign({
    ApiAssociationIdentifier: Schema.requiredKey(
      outputs.fields.ApiAssociationIdentifier,
    ).pipe(Schema.brand("AppSyncApiAssociationIdentifier")),
  }),
);
const project = (domainName?: string) =>
  Schema.decodeUnknownEffect(identity)({
    ApiAssociationIdentifier: domainName,
  });

/**
 * AppSync accepts one API per custom domain. An association request
 * can return before the new target serves traffic. Dependent resources
 * wait for a successful deployment of the requested API. A reassignment
 * outside the stack prevents the stack from changing or removing it.
 *
 * @see ../../../../refs/aws-api-models/models/appsync/service/2017-07-25/appsync-2017-07-25.json (AssociateApi, GetApiAssociation, DisassociateApi)
 * @see ../../../../src/core/resource/resourceLifecycle.ts (direct)
 */
export class AppSyncDomainNameApiAssociationPolicy extends Context.Service<AppSyncDomainNameApiAssociationPolicy>()(
  "@nomoss/aws-provider/management/appsync/domainNameApiAssociation/AppSyncDomainNameApiAssociationPolicy",
  {
    make: Effect.gen(function* () {
      const client = yield* makeAppSyncClient;
      const read = Effect.fnUntraced(function* (
        { ApiAssociationIdentifier: domainName }: typeof identity.Type,
        { ApiId }: typeof props.Type,
      ) {
        const { apiAssociation } = yield* client.getApiAssociation({
          domainName,
        });
        const reply = yield* Effect.fromNullishOr(apiAssociation);
        const saved = yield* project(reply.domainName);

        return { outputs: saved, reply: { ...reply, expected: ApiId } };
      });
      const { declared, lifecycle } = yield* appSyncResource(
        props,
        identity,
        read,
        (a, b) => a.ApiAssociationIdentifier === b.ApiAssociationIdentifier,
        "30 minutes",
        ({ associationStatus }) =>
          Option.liftPredicate(
            associationStatus,
            (value) => value === "FAILED",
          ).pipe(
            Option.map(
              () =>
                new AppSyncFailure({
                  message: "AppSync could not associate the custom domain.",
                }),
            ),
          ),
      );

      const owned = (
        current:
          | { readonly expected: string; readonly apiId?: string }
          | undefined,
      ) =>
        Effect.fail(
          new AppSyncFailure({
            message: "The custom domain now serves another API.",
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              current === undefined || current.expected !== current.apiId,
            ),
          ),
        );

      return lifecycle.direct({
        checkpoint: identity,
        prepare: (node) =>
          declared(node).pipe(
            Effect.flatMap(
              Schema.decodeEffect(resourceRequest(AssociateApiRequest)),
            ),
          ),
        create: (request) =>
          client
            .associateApi(request)
            .pipe(Effect.flatMap(() => project(request.domainName))),
        update: (request, { reply }) =>
          owned(reply).pipe(Effect.andThen(client.associateApi(request))),
        matches: (request, { reply }) =>
          reply?.associationStatus === "SUCCESS" &&
          reply.apiId === request.apiId,
        destroy: ({ ApiAssociationIdentifier: domainName }, { reply }) =>
          owned(reply).pipe(
            Effect.andThen(client.disassociateApi({ domainName })),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    AppSyncDomainNameApiAssociationPolicy,
    AppSyncDomainNameApiAssociationPolicy.make,
  );
}
