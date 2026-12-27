import { makeAppSyncClient } from "@nomoss/aws-sdk/appsync";
import {
  CreateDomainNameRequest,
  type DomainNameConfig,
} from "@nomoss/aws-sdk/appsync/schemas";
import {
  Context,
  Effect,
  Layer,
  type Option,
  Predicate,
  Record,
  Schema,
} from "effect";
import type { ResourceNode } from "nomoss/core/resource/model";
import type { ResourceUpdate } from "nomoss/core/resource/resourceLifecycle";
import {
  AWSDomainNameOutputsSchema as outputs,
  AWSDomainNameRequestSchema as props,
} from "../../generated/resources/appsync/domainname.js";
import { containsSettings, resourceRequest } from "../resourceRequest.js";
import { appSyncResource, appSyncTags } from "./resource.js";

const identity = outputs.pipe(
  Schema.fieldsAssign({
    DomainNameArn: Schema.requiredKey(outputs.fields.DomainNameArn).pipe(
      Schema.brand("AppSyncDomainArn"),
    ),
  }),
);
const project = (domain: DomainNameConfig) =>
  Schema.decodeUnknownEffect(identity)(
    Record.filter(
      {
        DomainName: domain.domainName,
        DomainNameArn: domain.domainNameArn,
        AppSyncDomainName: domain.appsyncDomainName,
        HostedZoneId: domain.hostedZoneId,
      },
      Predicate.isNotUndefined,
    ),
  );

/**
 * The custom name and certificate belong to AppSync. DNS records
 * can use the assigned target and hosted zone after creation. Changing
 * the certificate requires replacement of the domain.
 *
 * @see ../../../../refs/aws-api-models/models/appsync/service/2017-07-25/appsync-2017-07-25.json (CreateDomainName, UpdateDomainName)
 * @see ../../../../src/core/resource/resourceLifecycle.ts (direct)
 */
export class AppSyncDomainNamePolicy extends Context.Service<AppSyncDomainNamePolicy>()(
  "@nomoss/aws-provider/management/appsync/domainName/AppSyncDomainNamePolicy",
  {
    make: Effect.gen(function* () {
      const client = yield* makeAppSyncClient;
      const tags = yield* appSyncTags;
      const read = Effect.fnUntraced(function* ({
        DomainName: domainName,
      }: typeof identity.Type) {
        const { domainNameConfig } = yield* client.getDomainName({
          domainName,
        });
        const reply = yield* Effect.fromNullishOr(domainNameConfig);
        const saved = yield* project(reply);

        return { outputs: saved, reply };
      });
      const { declared, lifecycle } = yield* appSyncResource(
        props,
        identity,
        read,
        (a, b) =>
          a.DomainName === b.DomainName && a.DomainNameArn === b.DomainNameArn,
        "30 minutes",
      );
      const prepare = Effect.fnUntraced(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const { Tags, ...input } = yield* declared(node);
        const owned = yield* tags(Tags, update);
        const request = yield* Schema.decodeEffect(
          resourceRequest(CreateDomainNameRequest),
        )(input);

        return { request, owned };
      });
      return lifecycle.direct({
        checkpoint: identity,
        prepare,
        create: ({ request, owned }) =>
          client.createDomainName({ ...request, ...owned.create }).pipe(
            Effect.flatMap(({ domainNameConfig }) =>
              Effect.fromNullishOr(domainNameConfig),
            ),
            Effect.flatMap(project),
          ),
        update: ({ request, owned }, seen) =>
          client
            .updateDomainName({
              domainName: request.domainName,
              description: request.description ?? "",
            })
            .pipe(
              Effect.andThen(() =>
                owned.apply(seen.DomainNameArn, seen.reply?.tags),
              ),
            ),
        matches: ({ request, owned }, { reply }) =>
          reply !== undefined &&
          containsSettings(request, reply) &&
          owned.matches(reply.tags) &&
          reply.appsyncDomainName !== undefined &&
          reply.hostedZoneId !== undefined,
        destroy: ({ DomainName: domainName }) =>
          client.deleteDomainName({ domainName }),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    AppSyncDomainNamePolicy,
    AppSyncDomainNamePolicy.make,
  );
}
