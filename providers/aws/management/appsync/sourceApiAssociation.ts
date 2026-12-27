import { makeAppSyncClient } from "@nomoss/aws-sdk/appsync";
import * as Api from "@nomoss/aws-sdk/appsync/schemas";
import {
  Context,
  DateTime,
  Effect,
  Layer,
  Option,
  Predicate,
  Record,
  Schema,
} from "effect";
import {
  AWSSourceApiAssociationOutputsSchema as outputs,
  AWSSourceApiAssociationRequestSchema as props,
} from "../../generated/resources/appsync/sourceapiassociation.js";
import { containsSettings, resourceRequest } from "../resourceRequest.js";
import { sourceApi } from "./requests.js";
import { AppSyncFailure, appSyncResource } from "./resource.js";

const identity = outputs.pipe(
  Schema.fieldsAssign({
    AssociationArn: Schema.requiredKey(outputs.fields.AssociationArn),
    AssociationId: Schema.requiredKey(outputs.fields.AssociationId).pipe(
      Schema.brand("AppSyncSourceAssociationId"),
    ),
    MergedApiId: Schema.requiredKey(outputs.fields.MergedApiId),
  }),
);
const convert = Schema.encodeEffect(resourceRequest(Api.SourceApiAssociation));
const project = Effect.fnUntraced(function* (reply: Api.SourceApiAssociation) {
  const fields = yield* convert(reply);
  const timestamp = Option.fromUndefinedOr(reply.lastSuccessfulMergeDate).pipe(
    Option.map(DateTime.fromEpochSeconds),
    Option.map(DateTime.formatIso),
    Option.getOrUndefined,
  );

  return yield* Schema.decodeUnknownEffect(identity)(
    Record.filter(
      { ...fields, LastSuccessfulMergeDate: timestamp },
      Predicate.isNotUndefined,
    ),
  );
});

/**
 * AppSync returns the canonical merged API ID even if the caller
 * supplied its ARN. The pair of IDs is required to remove the association
 * after the source declaration disappears.
 *
 * @see ../../../../refs/aws-api-models/models/appsync/service/2017-07-25/appsync-2017-07-25.json (AssociateSourceGraphqlApi, GetSourceApiAssociation, DisassociateSourceGraphqlApi)
 * @see ../../../../src/core/resource/resourceLifecycle.ts (direct)
 */
export class AppSyncSourceApiAssociationPolicy extends Context.Service<AppSyncSourceApiAssociationPolicy>()(
  "@nomoss/aws-provider/management/appsync/sourceApiAssociation/AppSyncSourceApiAssociationPolicy",
  {
    make: Effect.gen(function* () {
      const client = yield* makeAppSyncClient;
      const read = Effect.fnUntraced(function* ({
        AssociationId: associationId,
        MergedApiId: mergedApiIdentifier,
      }: typeof identity.Type) {
        const { sourceApiAssociation } = yield* client.getSourceApiAssociation({
          associationId,
          mergedApiIdentifier,
        });
        const reply = yield* Effect.fromNullishOr(sourceApiAssociation);
        const saved = yield* project(reply);

        return { outputs: saved, reply };
      });
      const { declared, lifecycle } = yield* appSyncResource(
        props,
        identity,
        read,
        (a, b) => a.AssociationArn === b.AssociationArn,
        "15 minutes",
        ({ sourceApiAssociationStatus }) =>
          Option.fromUndefinedOr(sourceApiAssociationStatus).pipe(
            Option.filter((status) => status.endsWith("_FAILED")),
            Option.map(
              (status) =>
                new AppSyncFailure({
                  message: `AppSync reported ${status} for the source API association.`,
                }),
            ),
          ),
      );

      return lifecycle.direct({
        checkpoint: identity,
        prepare: (node) =>
          declared(node).pipe(
            Effect.flatMap(Schema.decodeUnknownEffect(sourceApi)),
          ),
        create: (request) =>
          client.associateSourceGraphqlApi(request).pipe(
            Effect.flatMap(({ sourceApiAssociation }) =>
              Effect.fromNullishOr(sourceApiAssociation),
            ),
            Effect.flatMap(project),
          ),
        update: (request, { AssociationId: associationId }) =>
          Schema.decodeEffect(Api.UpdateSourceApiAssociationRequest)({
            ...request,
            associationId,
          }).pipe(
            Effect.flatMap((input) => client.updateSourceApiAssociation(input)),
          ),
        matches: (
          { sourceApiIdentifier, mergedApiIdentifier, ...settings },
          seen,
        ) =>
          seen.SourceApiAssociationStatus === "MERGE_SUCCESS" &&
          containsSettings(settings, seen.reply),
        destroy: ({
          AssociationId: associationId,
          MergedApiId: mergedApiIdentifier,
        }) =>
          client.disassociateSourceGraphqlApi({
            associationId,
            mergedApiIdentifier,
          }),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    AppSyncSourceApiAssociationPolicy,
    AppSyncSourceApiAssociationPolicy.make,
  );
}
