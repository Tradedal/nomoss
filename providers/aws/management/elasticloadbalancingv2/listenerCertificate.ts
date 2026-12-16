import { makeElasticLoadBalancingV2Client } from "@nomoss/aws-sdk/elastic-load-balancing-v2";
import { Certificate } from "@nomoss/aws-sdk/elastic-load-balancing-v2/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Layer,
  Option,
  Schema,
  Stream,
  Struct,
} from "effect";
import { ResourceModel } from "nomoss/core/resource/model";
import { ResourceUpdateRejected } from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSListenerCertificateRequestSchema } from "../../generated/resources/elasticloadbalancingv2/listenercertificate.js";
import { makeAwsResourceName } from "../resourceName.js";

const missing = AwsServiceError.hasCode(
  "ListenerNotFound",
  "ListenerNotFoundException",
);

const identity = Schema.Struct({
  ListenerArn: AwsArn.pipe(Schema.brand("AwsElbListenerArn")),
});

const certificateIdentity = identity.pipe(
  Schema.fieldsAssign({
    Id: Schema.NonEmptyString.pipe(
      Schema.brand("AwsElbCertificateAttachmentId"),
    ),
    Owned: Schema.Array(Schema.NonEmptyString),
  }),
);

const certificateObservation = certificateIdentity.pipe(
  Schema.fieldsAssign({
    Live: Schema.optionalKey(Schema.Array(Schema.NonEmptyString)),
  }),
);

const input = Schema.Struct({
  ListenerArn: identity.fields.ListenerArn,
  Certificates: Schema.Array(
    Schema.Struct({
      CertificateArn: Schema.requiredKey(
        Certificate.fields.CertificateArn,
      ).check(Schema.isNonEmpty()),
    }),
  ).check(Schema.isNonEmpty()),
});

class CertificateAttachmentConflict extends Data.TaggedError(
  "CertificateAttachmentConflict",
)<{
  readonly certificate: string;
}> {
  override get message() {
    return `The listener already has an attachment for certificate ${this.certificate}.`;
  }
}

class CertificateListenerChanged extends Data.TaggedError(
  "CertificateListenerChanged",
) {
  override get message() {
    return "Moving a certificate attachment to a different listener requires replacement.";
  }
}

/**
 * AWS adds or removes one certificate per call. The stack records its
 * intended attachments before sending the first write, and retires only
 * additional certificates from that record.
 *
 * @see ../../../../refs/aws-api-models/models/elastic-load-balancing-v2/service/2015-12-01/elastic-load-balancing-v2-2015-12-01.json (AddListenerCertificates and RemoveListenerCertificates)
 */
export class ListenerCertificatePolicy extends Context.Service<ListenerCertificatePolicy>()(
  "@nomoss/aws-provider/management/elasticloadbalancingv2/listenerCertificate/ListenerCertificatePolicy",
  {
    make: Effect.gen(function* () {
      const sdk = yield* makeElasticLoadBalancingV2Client;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const name = yield* makeAwsResourceName;

      const read = (ListenerArn: string) =>
        sdk.describeListenerCertificatesPages({ ListenerArn }).pipe(
          Stream.flatMap(({ Certificates }) =>
            Stream.fromIterable(Certificates ?? []),
          ),
          Stream.filter(({ IsDefault }) => IsDefault === false),
          Stream.mapEffect(({ CertificateArn }) =>
            Schema.decodeUnknownEffect(Schema.NonEmptyString)(CertificateArn),
          ),
          Stream.runCollect,
        );

      const lifecycle = resources.forResource(
        {
          identity: certificateIdentity,
          lookup: (saved) =>
            read(saved.ListenerArn).pipe(
              Effect.map((Live) =>
                Option.some(certificateObservation.make({ ...saved, Live })),
              ),
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          projectOutputs: (found) => Struct.omit(found, ["Live"]),
        },
        "2 minutes",
      );

      const prepare = (node: ResourceUpdate["node"]) =>
        model.decodeProps(node, AWSListenerCertificateRequestSchema).pipe(
          Effect.flatMap(Schema.decodeUnknownEffect(input)),
          Effect.map(({ ListenerArn, Certificates }) => ({
            ListenerArn,
            Owned: Certificates.map(({ CertificateArn }) => CertificateArn),
          })),
        );

      const checkUnowned = Effect.fnUntraced(function* (
        desired: ReadonlyArray<string>,
        owned: ReadonlyArray<string>,
        live: ReadonlyArray<string>,
      ) {
        const conflict = Arr.findFirst(
          desired,
          (arn) => !owned.includes(arn) && live.includes(arn),
        );

        yield* Option.match(conflict, {
          onNone: () => Effect.void,
          onSome: (certificate) =>
            Effect.fail(new CertificateAttachmentConflict({ certificate })),
        });
      });

      const revise = Effect.fnUntraced(function* (
        ListenerArn: string,
        owned: ReadonlyArray<string>,
        next: ReadonlyArray<string>,
        live: ReadonlyArray<string>,
      ) {
        yield* Effect.forEach(
          next.filter((arn) => !live.includes(arn)),
          (CertificateArn) =>
            sdk.addListenerCertificates({
              ListenerArn,
              Certificates: [{ CertificateArn }],
            }),
          { discard: true },
        );

        yield* Effect.forEach(
          owned.filter((arn) => !next.includes(arn) && live.includes(arn)),
          (CertificateArn) =>
            sdk.removeListenerCertificates({
              ListenerArn,
              Certificates: [{ CertificateArn }],
            }),
          { discard: true },
        );
      });

      const matches = (
        found: typeof certificateObservation.Type,
        wanted: ReadonlyArray<string>,
        previous: ReadonlyArray<string>,
      ) =>
        Option.exists(
          Option.fromUndefinedOr(found.Live),
          (live) =>
            wanted.every((arn) => live.includes(arn)) &&
            previous.every(
              (arn) => wanted.includes(arn) || !live.includes(arn),
            ),
        );

      const create = Effect.fn("ListenerCertificate.create")(function* ({
        node,
      }: Pick<ResourceUpdate, "node">) {
        const desired = yield* prepare(node);

        const Id = yield* name(node).pipe(
          Effect.flatMap(Schema.decodeEffect(certificateIdentity.fields.Id)),
        );

        const { observed, afterConfiguration } = yield* lifecycle.create(
          node,
          read(desired.ListenerArn).pipe(
            Effect.flatMap((live) => checkUnowned(desired.Owned, [], live)),
            Effect.map(() => ({ Id, ...desired })),
          ),
          { checkpoint: certificateIdentity },
        );

        const live = yield* Effect.fromNullishOr(observed.outputs.Live);

        yield* revise(desired.ListenerArn, [], desired.Owned, live);

        return yield* afterConfiguration.pipe(
          Stream.filter(({ outputs }) => matches(outputs, desired.Owned, [])),
          lifecycle.confirmCreated,
        );
      });

      const update = Effect.fn("ListenerCertificate.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const desired = yield* prepare(node).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );

        const found = yield* lifecycle.readForUpdate(current);

        const moved = desired.ListenerArn !== found.ListenerArn;
        const cause = new CertificateListenerChanged();

        yield* Effect.fail(new ResourceUpdateRejected({ cause })).pipe(
          Effect.when(Effect.succeed(moved)),
        );

        const live = yield* Effect.fromNullishOr(found.Live);

        yield* checkUnowned(desired.Owned, found.Owned, live).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );

        yield* revise(found.ListenerArn, found.Owned, desired.Owned, live);

        const updates = yield* lifecycle.observeUpdate(node, {
          Id: found.Id,
          ...desired,
        });

        return yield* updates.pipe(
          Stream.filter(({ outputs }) =>
            matches(outputs, desired.Owned, found.Owned),
          ),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(
        ({ identity, observed }) =>
          Effect.fromNullishOr(observed.Live).pipe(
            Effect.flatMap((live) =>
              revise(identity.ListenerArn, identity.Owned, [], live),
            ),
            Effect.catchIf(missing, () => Effect.void),
          ),
        (found) => matches(found, [], found.Owned),
      );

      const execute = Effect.fn("ListenerCertificate.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: lifecycle.observe,
            Update: update,
            Destroy: destroy,
          }),
        ),
      );

      return { execute };
    }),
  },
) {
  static readonly layer = Layer.effect(
    ListenerCertificatePolicy,
    ListenerCertificatePolicy.make,
  );
}
