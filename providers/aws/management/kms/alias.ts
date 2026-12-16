import { makeKMSClient } from "@nomoss/aws-sdk/kms";
import {
  AliasListEntry,
  CreateAliasRequest,
} from "@nomoss/aws-sdk/kms/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Context, Effect, Layer, Schema, Stream } from "effect";
import type { ResourceNode } from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";

const missing = AwsServiceError.hasCode("NotFoundException");
const aliasName = CreateAliasRequest.fields.AliasName.pipe(
  Schema.brand("AwsKmsAliasName"),
);
const identity = Schema.Struct({ AliasName: aliasName });
const observation = identity.pipe(
  Schema.fieldsAssign({
    TargetKeyId: AliasListEntry.fields.TargetKeyId,
  }),
);
const decode = Schema.decodeUnknownEffect(observation);

/**
 * An alias can move to another key of the same type and usage while both keys
 * retain their identities. KMS returns an empty reply after CreateAlias, so
 * the policy saves the requested name and confirms the association through
 * a paginated ListAliases read.
 *
 * @see ../../../../refs/aws-api-models/models/kms/service/2014-11-01/kms-2014-11-01.json (CreateAlias, UpdateAlias, and ListAliases)
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (runHead)
 */
export class KmsAliasPolicy extends Context.Service<KmsAliasPolicy>()(
  "@nomoss/aws-provider/management/kms/alias/KmsAliasPolicy",
  {
    make: Effect.gen(function* () {
      const kms = yield* makeKMSClient;
      const resources = yield* ResourceLifecycle;
      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ AliasName }) =>
            kms.listAliasesPages({}).pipe(
              Stream.flatMap(({ Aliases }) =>
                Stream.fromIterable(Aliases ?? []),
              ),
              Stream.filter((alias) => alias.AliasName === AliasName),
              Stream.mapEffect((alias) => decode(alias)),
              Stream.runHead,
            ),
          projectOutputs: ({ AliasName }) => ({ AliasName }),
        },
        "2 minutes",
      );

      return lifecycle.direct({
        checkpoint: observation,
        prepare: (node: ResourceNode) =>
          Schema.decodeUnknownEffect(CreateAliasRequest)(node.props).pipe(
            Effect.flatMap(({ AliasName, TargetKeyId }) =>
              kms.describeKey({ KeyId: TargetKeyId }).pipe(
                Effect.flatMap(({ KeyMetadata }) =>
                  Effect.fromNullishOr(KeyMetadata),
                ),
                Effect.map(({ KeyId }) => ({ AliasName, TargetKeyId: KeyId })),
              ),
            ),
          ),
        create: (request) =>
          decode(request).pipe(Effect.tap(() => kms.createAlias(request))),
        update: (request, current) =>
          kms
            .updateAlias(request)
            .pipe(
              Effect.when(
                Effect.succeed(request.TargetKeyId !== current.TargetKeyId),
              ),
            ),
        matches: (request, current) =>
          request.TargetKeyId === current.TargetKeyId,
        destroy: (saved) =>
          kms
            .deleteAlias(saved)
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(KmsAliasPolicy, KmsAliasPolicy.make);
}
