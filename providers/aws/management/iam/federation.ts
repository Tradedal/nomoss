import { makeIAMClient } from "@nomoss/aws-sdk/iam";
import {
  ClientIDType,
  CreateOpenIDConnectProviderRequest,
  CreateSAMLProviderRequest,
  GetOpenIDConnectProviderResponse,
  GetSAMLProviderResponse,
  Tag,
  ThumbprintType,
  UpdateSAMLProviderRequest,
} from "@nomoss/aws-sdk/iam/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Layer,
  Match,
  Option,
  Record,
  Schema,
  String as Str,
  Stream,
  Struct,
} from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSOIDCProviderRequestSchema } from "../../generated/resources/iam/oidcprovider.js";
import { AWSSAMLProviderRequestSchema } from "../../generated/resources/iam/samlprovider.js";
import { AwsResourceEntries } from "../resourceEntries.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";
import { AwsResourceTags } from "../resourceTags.js";

const missing = AwsServiceError.hasCode(
  "NoSuchEntity",
  "NoSuchEntityException",
);
const tagPolicy = Effect.fnUntraced(function* () {
  const tags = yield* AwsResourceTags;

  return tags.forResource({
    declared: Schema.Array(Tag),
    observed: Schema.Array(Tag),
    key: ({ Key }) => Key,
  });
});
const oidcIdentity = Schema.Struct({
  Arn: AwsArn.pipe(Schema.brand("IamOidcProviderArn")),
});
const oidcObservation = oidcIdentity.mapFields(
  Struct.assign({
    Provider: Schema.optionalKey(
      Schema.toType(GetOpenIDConnectProviderResponse),
    ),
  }),
);
const observeOidc = Schema.decodeUnknownEffect(oidcObservation);
const oidcRequestFields = CreateOpenIDConnectProviderRequest.mapFields(
  (fields) =>
    Struct.assign(Struct.omit(fields, ["Tags"]), {
      ClientIDList: Schema.toType(fields.ClientIDList),
      ThumbprintList: Schema.toType(fields.ThumbprintList),
    }),
);
const oidcCreateRequest = oidcRequestFields.pipe(
  Schema.encodeKeys({ ClientIDList: "ClientIdList" }),
);
const decodeOidcCreate = Schema.decodeUnknownEffect(oidcCreateRequest);
const thumbprints = (values: ReadonlyArray<string>) =>
  Arr.sort(Arr.map(values, Str.toLowerCase), Str.Order);
const thumbprintsEquivalent = Schema.toEquivalence(
  Schema.Array(ThumbprintType),
);

class IamOidcThumbprintResetUnsupported extends Data.TaggedError(
  "IamOidcThumbprintResetUnsupported",
)<{ readonly message: string }> {}

/**
 * The OidcProviderPolicy service updates the audiences at the provider's saved
 * ARN. IAM can discover a certificate thumbprint when it creates a provider.
 * An update that clears the stack's explicit thumbprints cannot request that
 * discovery again, so the stack requires a replacement or a new explicit list.
 *
 * @see ../../../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (CreateOpenIDConnectProvider and UpdateOpenIDConnectProviderThumbprint)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (encodeKeys)
 */
export class OidcProviderPolicy extends Context.Service<OidcProviderPolicy>()(
  "@nomoss/aws-provider/management/iam/federation/OidcProviderPolicy",
  {
    make: Effect.gen(function* () {
      const iam = yield* makeIAMClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const tags = yield* tagPolicy();
      const entries = yield* AwsResourceEntries;

      const audiences = entries.forEntries(
        "ClientIdList",
        (audience: string) => audience,
        Schema.toEquivalence(ClientIDType),
      );

      const lifecycle = resources.forResource(
        {
          identity: oidcIdentity,
          lookup: ({ Arn }: typeof oidcIdentity.Type) =>
            iam
              .getOpenIDConnectProvider({ OpenIDConnectProviderArn: Arn })
              .pipe(
                Effect.flatMap((Provider) => observeOidc({ Arn, Provider })),
                Effect.asSome,
                Effect.catchIf(missing, () => Effect.succeedNone),
              ),
          projectOutputs: (seen) => Struct.pick(seen, ["Arn"]),
        },
        "2 minutes",
      );
      const readProps = (node: ResourceNode) =>
        model.decodeProps(node, AWSOIDCProviderRequestSchema);
      const prepare = Effect.fn("OidcProviderPolicy.prepare")(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const props = yield* readProps(node);
        const previous = yield* Option.map(update, ({ current }) =>
          readProps(current),
        ).pipe(Effect.transposeOption);
        const { Tags, ...settings } = props;
        const request = yield* decodeOidcCreate(settings);

        yield* Effect.fail(
          new IamOidcThumbprintResetUnsupported({
            message:
              "Supply at least one thumbprint or replace the OIDC provider to let IAM discover its thumbprint.",
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              (request.ThumbprintList?.length ?? 0) === 0 &&
                Option.exists(
                  previous,
                  ({ ThumbprintList }) => (ThumbprintList?.length ?? 0) > 0,
                ),
            ),
          ),
        );

        const ownedTags = yield* tags.prepare(Tags ?? []);
        const ownedAudiences = yield* audiences.prepare(
          request.ClientIDList ?? [],
        );
        const priorTags = yield* tags.prepare(
          Option.flatMap(previous, ({ Tags }) =>
            Option.fromUndefinedOr(Tags),
          ).pipe(Option.getOrElse(() => [])),
        );
        const priorAudiences = yield* audiences.prepare(
          Option.flatMap(previous, ({ ClientIdList }) =>
            Option.fromUndefinedOr(ClientIdList),
          ).pipe(Option.getOrElse(() => [])),
        );

        return {
          request,
          ownedTags,
          tagChanges: tags.reconcile(ownedTags, priorTags),
          audienceChanges: audiences.compare(ownedAudiences, priorAudiences),
        };
      });

      return lifecycle.direct({
        checkpoint: oidcObservation,
        prepare,
        create: ({ request, ownedTags }) =>
          iam
            .createOpenIDConnectProvider({
              ...request,
              Tags: Record.values(ownedTags),
            })
            .pipe(
              Effect.flatMap(({ OpenIDConnectProviderArn }) =>
                observeOidc({ Arn: OpenIDConnectProviderArn }),
              ),
            ),
        update: Effect.fn("OidcProviderPolicy.update")(function* (
          {
            request,
            tagChanges,
            audienceChanges,
          }: Effect.Success<ReturnType<typeof prepare>>,
          saved: typeof oidcObservation.Type,
        ) {
          const OpenIDConnectProviderArn = saved.Arn;
          const Provider = yield* Effect.fromOption(
            Option.fromUndefinedOr(saved.Provider),
          );

          const updateAudiences = Effect.fnUntraced(function* ({
            removed,
            changed,
          }: {
            readonly removed: ReadonlyArray<string>;
            readonly changed: ReadonlyArray<string>;
          }) {
            yield* Effect.forEach(
              removed,
              (ClientID) =>
                iam.removeClientIDFromOpenIDConnectProvider({
                  OpenIDConnectProviderArn,
                  ClientID,
                }),
              { discard: true },
            );
            yield* Effect.forEach(
              changed,
              (ClientID) =>
                iam.addClientIDToOpenIDConnectProvider({
                  OpenIDConnectProviderArn,
                  ClientID,
                }),
              { discard: true },
            );
          });
          yield* Effect.succeed(Provider.ClientIDList ?? []).pipe(
            audienceChanges.planChanges,
            Stream.runForEach(updateAudiences),
          );

          yield* Option.fromUndefinedOr(request.ThumbprintList).pipe(
            Option.filter(
              (desired) =>
                desired.length > 0 &&
                !thumbprintsEquivalent(
                  thumbprints(desired),
                  thumbprints(Provider.ThumbprintList ?? []),
                ),
            ),
            Option.map((ThumbprintList) =>
              iam.updateOpenIDConnectProviderThumbprint({
                OpenIDConnectProviderArn,
                ThumbprintList,
              }),
            ),
            Effect.transposeOption,
          );

          yield* Effect.succeed(Provider.Tags ?? []).pipe(
            tagChanges.planWrites.incremental,
            Stream.runForEach((change) =>
              Match.value(change).pipe(
                Match.tagsExhaustive({
                  UpsertTags: ({ tags: Tags }) =>
                    iam.tagOpenIDConnectProvider({
                      OpenIDConnectProviderArn,
                      Tags,
                    }),
                  RemoveTags: ({ tags }) =>
                    iam.untagOpenIDConnectProvider({
                      OpenIDConnectProviderArn,
                      TagKeys: Arr.map(tags, ({ Key }) => Key),
                    }),
                }),
              ),
            ),
          );
        }),
        matches: ({ request, tagChanges, audienceChanges }, { Provider }) =>
          Provider !== undefined &&
          tagChanges.matches(Provider.Tags ?? []) &&
          audienceChanges.matches(Provider.ClientIDList ?? []) &&
          ((request.ThumbprintList?.length ?? 0) === 0 ||
            thumbprintsEquivalent(
              thumbprints(request.ThumbprintList ?? []),
              thumbprints(Provider.ThumbprintList ?? []),
            )),
        destroy: ({ Arn }) =>
          iam
            .deleteOpenIDConnectProvider({ OpenIDConnectProviderArn: Arn })
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    OidcProviderPolicy,
    OidcProviderPolicy.make,
  );
}

const samlIdentity = Schema.Struct({
  Arn: AwsArn.pipe(Schema.brand("IamSamlProviderArn")),
  SamlProviderUUID: GetSAMLProviderResponse.fields.SAMLProviderUUID,
});
const samlObservation = samlIdentity.mapFields(
  Struct.assign({
    Provider: Schema.optionalKey(Schema.toType(GetSAMLProviderResponse)),
  }),
);
const observeSaml = Schema.decodeUnknownEffect(samlObservation);
const samlCreateRequest = CreateSAMLProviderRequest.mapFields(
  Struct.omit(["Tags", "AddPrivateKey"]),
).pipe(Schema.encodeKeys({ SAMLMetadataDocument: "SamlMetadataDocument" }));
const decodeSamlCreate = Schema.decodeUnknownEffect(samlCreateRequest);
const decodeSamlUpdate = Schema.decodeUnknownEffect(
  Schema.toType(UpdateSAMLProviderRequest),
);

class IamSamlPrivateKeyManagementUnsupported extends Data.TaggedError(
  "IamSamlPrivateKeyManagementUnsupported",
)<{ readonly message: string }> {}

/**
 * The SamlProviderPolicy service changes the public metadata at a saved
 * provider ARN. IAM assigns a unique provider ID, which distinguishes a
 * deleted provider from a later provider created with the same name.
 *
 * @see ../../../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (GetSAMLProviderResponse and UpdateSAMLProvider)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (encodeKeys)
 */
export class SamlProviderPolicy extends Context.Service<SamlProviderPolicy>()(
  "@nomoss/aws-provider/management/iam/federation/SamlProviderPolicy",
  {
    make: Effect.gen(function* () {
      const iam = yield* makeIAMClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const tags = yield* tagPolicy();
      const nameFor = yield* makeAwsResourceName;

      const lifecycle = resources.forResource(
        {
          identity: samlIdentity,
          lookup: ({ Arn }: typeof samlIdentity.Type) =>
            iam.getSAMLProvider({ SAMLProviderArn: Arn }).pipe(
              Effect.flatMap((Provider) =>
                observeSaml({
                  Arn,
                  SamlProviderUUID: Provider.SAMLProviderUUID,
                  Provider,
                }),
              ),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          projectOutputs: (seen) => Struct.omit(seen, ["Provider"]),
          ownership: {
            matches: (saved, seen) =>
              saved.SamlProviderUUID === undefined ||
              saved.SamlProviderUUID === seen.SamlProviderUUID,
            onMismatch: ({ SamlProviderUUID }) =>
              new ResourceIdentityMismatch({
                property: "SamlProviderUUID",
                expected: SamlProviderUUID ?? null,
                actual: null,
              }),
          },
        },
        "2 minutes",
      );
      const readProps = (node: ResourceNode) =>
        model.decodeProps(node, AWSSAMLProviderRequestSchema);
      const prepare = Effect.fn("SamlProviderPolicy.prepare")(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const props = yield* readProps(node);
        yield* Effect.fail(
          new IamSamlPrivateKeyManagementUnsupported({
            message:
              "SAML private key management requires protected credential inputs; this policy accepts public metadata.",
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              props.AddPrivateKey !== undefined ||
                props.RemovePrivateKey !== undefined ||
                props.PrivateKeyList !== undefined,
            ),
          ),
        );

        const Name = yield* resolveAwsResourceName(nameFor, node, props.Name);
        const request = yield* decodeSamlCreate({
          Name,
          SamlMetadataDocument: props.SamlMetadataDocument,
          AssertionEncryptionMode: props.AssertionEncryptionMode ?? "Allowed",
        });
        const ownedTags = yield* tags.prepare(props.Tags ?? []);
        const previous = yield* Option.map(update, ({ current }) =>
          readProps(current),
        ).pipe(Effect.transposeOption);
        const priorTags = yield* tags.prepare(
          Option.flatMap(previous, ({ Tags }) =>
            Option.fromUndefinedOr(Tags),
          ).pipe(Option.getOrElse(() => [])),
        );

        return {
          request,
          ownedTags,
          changes: tags.reconcile(ownedTags, priorTags),
        };
      });

      return lifecycle.direct({
        checkpoint: samlObservation,
        prepare,
        create: ({ request, ownedTags }) =>
          iam
            .createSAMLProvider({
              ...request,
              Tags: Record.values(ownedTags),
            })
            .pipe(
              Effect.flatMap(({ SAMLProviderArn }) =>
                observeSaml({ Arn: SAMLProviderArn }),
              ),
            ),
        update: ({ request, changes }, saved) =>
          decodeSamlUpdate({
            SAMLProviderArn: saved.Arn,
            SAMLMetadataDocument: request.SAMLMetadataDocument,
            AssertionEncryptionMode: request.AssertionEncryptionMode,
          }).pipe(
            Effect.flatMap(iam.updateSAMLProvider),
            Effect.andThen(
              Effect.succeed(saved.Provider?.Tags ?? []).pipe(
                changes.planWrites.incremental,
                Stream.runForEach((change) =>
                  Match.value(change).pipe(
                    Match.tagsExhaustive({
                      UpsertTags: ({ tags: Tags }) =>
                        iam.tagSAMLProvider({
                          SAMLProviderArn: saved.Arn,
                          Tags,
                        }),
                      RemoveTags: ({ tags }) =>
                        iam.untagSAMLProvider({
                          SAMLProviderArn: saved.Arn,
                          TagKeys: Arr.map(tags, ({ Key }) => Key),
                        }),
                    }),
                  ),
                ),
              ),
            ),
          ),
        matches: ({ request, changes }, { Provider }) =>
          Provider !== undefined &&
          Provider.SAMLMetadataDocument === request.SAMLMetadataDocument &&
          (Provider.AssertionEncryptionMode ?? "Allowed") ===
            request.AssertionEncryptionMode &&
          changes.matches(Provider.Tags ?? []),
        destroy: ({ Arn }) =>
          iam
            .deleteSAMLProvider({ SAMLProviderArn: Arn })
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    SamlProviderPolicy,
    SamlProviderPolicy.make,
  );
}
