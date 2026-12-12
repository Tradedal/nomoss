import { makeACMClient } from "@nomoss/aws-sdk/acm";
import * as Acm from "@nomoss/aws-sdk/acm/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Clock,
  Context,
  Data,
  Duration,
  Effect,
  Layer,
  Match,
  Option,
  Predicate,
  Record,
  Schema,
  String as Str,
  Stream,
  Struct,
} from "effect";
import { Digest } from "effect/crypto";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
  resourceInstanceKey,
} from "nomoss/core/resource/model";
import {
  ResourceCommandCreation,
  ResourceCommandStackName,
  ResourceUpdateRejected,
} from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";
import { AwsEnvironment } from "../../awsEnvironment.js";
import { AWSCertificateRequestSchema } from "../../generated/resources/certificatemanager/certificate.js";
import { AwsResourceTags } from "../resourceTags.js";
import { absoluteDnsName } from "../route53/changes.js";
import { AcmDnsValidation } from "./dnsValidation.js";

const identity = Schema.Struct({ Id: AwsArn });
const observation = identity.mapFields(
  Struct.assign({
    Certificate: Schema.optionalKey(Schema.toType(Acm.CertificateDetail)),
  }),
);
const decodeIdentity = Schema.decodeUnknownEffect(identity);
const decodeObservation = Schema.decodeUnknownEffect(observation);
const requestSchema = Schema.toType(Acm.RequestCertificateRequest);
const decodeRequest = Schema.decodeUnknownEffect(requestSchema);
const encodeFingerprint = Schema.encodeEffect(
  Schema.fromJsonString(Schema.Json),
);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");
const defined = Record.filter(Predicate.isNotUndefined);
const replayWindow = Duration.toMillis(Duration.hours(1));

class CertificateRejected extends Data.TaggedError("CertificateRejected")<{
  readonly message: string;
}> {}

type CertificateProps = typeof AWSCertificateRequestSchema.Type;
type ValidationOption = NonNullable<
  CertificateProps["DomainValidationOptions"]
>[number];
const managedZone = (
  entry: ValidationOption,
): entry is ValidationOption & { readonly HostedZoneId: string } =>
  entry.HostedZoneId !== undefined;

/**
 * ACM allocates the ARN before it issues the certificate. Keep the ARN in
 * state immediately so a later apply can resume validation and teardown can
 * remove a pending certificate. Dependents receive the ARN after issuance.
 *
 * @see ../../../../refs/aws-api-models/models/acm/service/2015-12-08/acm-2015-12-08.json (RequestCertificate, DescribeCertificate and DeleteCertificate)
 */
export class AcmCertificatePolicy extends Context.Service<AcmCertificatePolicy>()(
  "@nomoss/aws-provider/management/acm/certificate/AcmCertificatePolicy",
  {
    make: Effect.gen(function* () {
      const acm = yield* makeACMClient;
      const dns = yield* AcmDnsValidation;
      const model = yield* ResourceModel;
      const environment = yield* AwsEnvironment;
      const resourceLifecycle = yield* ResourceLifecycle;
      const stabilization = yield* ResourceStabilization;
      const digest = yield* Digest.Digest;
      const tags = (yield* AwsResourceTags).forResource({
        declared: Schema.Array(Acm.Tag),
        observed: Schema.Array(Acm.Tag),
        key: ({ Key }) => Key,
      });

      const lookup = ({ Id }: typeof identity.Type) =>
        acm.describeCertificate({ CertificateArn: Id }).pipe(
          Effect.flatMap(({ Certificate }) =>
            decodeObservation({ Id: Certificate?.CertificateArn, Certificate }),
          ),
          Effect.asSome,
          Effect.catchIf(missing, () => Effect.succeedNone),
        );
      const lifecycle = resourceLifecycle.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.pick(["Id"]),
          ownership: {
            matches: (saved, actual) => saved.Id === actual.Id,
            onMismatch: ({ Id }) =>
              new ResourceIdentityMismatch({
                property: "Id",
                expected: Id,
                actual: null,
              }),
          },
        },
        "15 minutes",
      );

      const prepare = Effect.fn("AcmCertificate.prepare")(function* (
        node: ResourceNode,
      ) {
        const {
          CertificateTransparencyLoggingPreference,
          CertificateExport,
          DomainValidationOptions = [],
          ValidationMethod,
          Tags = [],
          ...props
        } = yield* model.decodeProps(node, AWSCertificateRequestSchema);
        const domains = Arr.filter(DomainValidationOptions, managedZone);
        const hasManagedZones = Arr.isReadonlyArrayNonEmpty(domains);
        const mode =
          ValidationMethod ??
          Option.getOrUndefined(
            Option.liftPredicate("DNS" as const, () => hasManagedZones),
          );
        const usesPublicDns =
          mode === "DNS" && props.CertificateAuthorityArn === undefined;

        yield* Effect.fail(
          new CertificateRejected({
            message:
              "HostedZoneId requires a public certificate with DNS validation.",
          }),
        ).pipe(Effect.when(Effect.succeed(hasManagedZones && !usesPublicDns)));
        yield* Effect.fail(
          new CertificateRejected({
            message:
              "ACM requires certificate transparency logging for public certificates.",
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              props.CertificateAuthorityArn === undefined &&
                CertificateTransparencyLoggingPreference === "DISABLED",
            ),
          ),
        );

        const emailDomains = Arr.getSomes(
          Arr.map(DomainValidationOptions, ({ DomainName, ValidationDomain }) =>
            Option.liftPredicate(
              { DomainName, ValidationDomain: ValidationDomain ?? DomainName },
              () => mode === "EMAIL" || ValidationDomain !== undefined,
            ),
          ),
        );
        const ownedTags = yield* tags.prepare(Tags);
        const request = yield* decodeRequest(
          defined({
            ...props,
            ValidationMethod: mode,
            DomainValidationOptions: Option.getOrUndefined(
              Option.liftPredicate(emailDomains, Arr.isReadonlyArrayNonEmpty),
            ),
            Options: defined({
              CertificateTransparencyLoggingPreference,
              Export: CertificateExport,
            }),
            Tags: Option.getOrUndefined(
              Option.liftPredicate(
                Record.values(ownedTags),
                Arr.isReadonlyArrayNonEmpty,
              ),
            ),
          }),
        );

        return { request, domains, ownedTags };
      });

      /**
       * ACM deduplicates requests with the same token for one hour. Save the
       * request fingerprint and first submission time before sending the request
       * so a retry can refuse an expired token without issuing a second certificate.
       *
       * @see ../../../../refs/aws-api-models/models/acm/service/2015-12-08/acm-2015-12-08.json (RequestCertificateRequest.IdempotencyToken)
       */
      const submit = Effect.fn("AcmCertificate.submit")(function* (
        node: ResourceNode,
        request: Acm.RequestCertificateRequest,
      ) {
        const command = yield* ResourceCommandCreation.pipe(
          Effect.flatMap(Effect.fromOption),
        );
        const stack = yield* ResourceCommandStackName.pipe(
          Effect.flatMap(Effect.fromOption),
        );
        const { account, region } = yield* environment.resolve();
        const startedAt = yield* Clock.currentTimeMillis;
        const encoded = yield* encodeFingerprint([
          account,
          region,
          stack,
          resourceInstanceKey(node),
          request,
        ]);
        const fingerprint = yield* digest.digestHex(
          Digest.sha256,
          new TextEncoder().encode(encoded),
        );
        const attempt = Option.getOrElse(command.attempt, () => ({
          token: Str.takeLeft(32)(fingerprint),
          fingerprint,
          startedAt,
        }));
        const replayAge = startedAt - attempt.startedAt;
        const replayMatches =
          attempt.fingerprint === fingerprint &&
          replayAge >= 0 &&
          replayAge < replayWindow;
        const safeToSubmit = Option.match(command.attempt, {
          onNone: () => command.canSubmit,
          onSome: () => replayMatches,
        });

        yield* Effect.fail(
          new CertificateRejected({
            message: "ACM cannot safely replay the saved certificate request.",
          }),
        ).pipe(Effect.when(Effect.succeed(!safeToSubmit)));
        yield* command
          .recordAttempt(attempt)
          .pipe(Effect.when(Effect.succeed(Option.isNone(command.attempt))));

        const response = yield* acm.requestCertificate({
          ...request,
          IdempotencyToken: attempt.token,
        });

        return yield* decodeIdentity({ Id: response.CertificateArn });
      });

      const issuance = ({ Certificate, Id }: typeof observation.Type) =>
        Match.value(Certificate?.Status).pipe(
          Match.whenOr(
            "ISSUED",
            "PENDING_VALIDATION",
            Predicate.isUndefined,
            () => Effect.succeed(Certificate),
          ),
          Match.orElse((status) =>
            Effect.fail(
              new CertificateRejected({
                message: `ACM certificate ${Id} reached ${status}.`,
              }),
            ),
          ),
        );
      const challenges = (
        certificate: Acm.CertificateDetail | undefined,
        domain: string,
      ) =>
        Arr.findFirst(
          certificate?.DomainValidationOptions ?? [],
          (option) =>
            absoluteDnsName(option.DomainName) === absoluteDnsName(domain),
        ).pipe(
          Option.flatMap((option) =>
            Option.fromUndefinedOr(option.ResourceRecord),
          ),
        );

      const create = Effect.fn("AcmCertificate.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);
        const { afterConfiguration } = yield* lifecycle.create(
          node,
          submit(node, desired.request),
          { checkpoint: observation },
        );

        yield* afterConfiguration.pipe(
          Stream.mapEffect(({ outputs }) => issuance(outputs)),
          Stream.filter(
            (certificate) =>
              certificate?.Status === "ISSUED" ||
              Arr.every(desired.domains, ({ DomainName }) =>
                Option.isSome(challenges(certificate, DomainName)),
              ),
          ),
          Stream.runHead,
          Effect.flatMap(Effect.fromOption),
          Effect.flatMap((certificate) =>
            Effect.forEach(
              desired.domains,
              ({ HostedZoneId, DomainName }) =>
                challenges(certificate, DomainName).pipe(
                  Effect.fromOption,
                  Effect.flatMap((record) => dns.publish(HostedZoneId, record)),
                ),
              { discard: true },
            ).pipe(
              Effect.when(Effect.succeed(certificate?.Status !== "ISSUED")),
            ),
          ),
          Effect.timeout("2 minutes"),
          Effect.when(
            Effect.succeed(Arr.isReadonlyArrayNonEmpty(desired.domains)),
          ),
        );

        return yield* afterConfiguration.pipe(
          Stream.filterEffect(({ outputs }) =>
            issuance(outputs).pipe(
              Effect.map((certificate) => certificate?.Status === "ISSUED"),
            ),
          ),
          lifecycle.confirmCreated,
        );
      });

      const update = Effect.fn("AcmCertificate.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { desired, previous } = yield* Effect.all({
          desired: prepare(node),
          previous: prepare(current),
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );
        const { Id: CertificateArn } = yield* lifecycle.readForUpdate(current);

        const readTags = () =>
          acm
            .listTagsForCertificate({ CertificateArn })
            .pipe(Effect.map(({ Tags }) => Tags ?? []));
        const tagChanges = tags.reconcile(
          desired.ownedTags,
          previous.ownedTags,
        );

        yield* readTags().pipe(
          tagChanges.planWrites.incremental,
          Stream.runForEach((write) =>
            Match.value(write).pipe(
              Match.tagsExhaustive({
                UpsertTags: ({ tags: Tags }) =>
                  acm.addTagsToCertificate({ CertificateArn, Tags }),
                RemoveTags: ({ tags }) =>
                  acm.removeTagsFromCertificate({
                    CertificateArn,
                    Tags: Arr.map(tags, ({ Key }) => ({ Key })),
                  }),
              }),
            ),
          ),
        );

        const observations = yield* lifecycle.observeUpdate(
          node,
          current.outputs,
        );

        return yield* observations.pipe(
          Stream.filterEffect(({ outputs }) =>
            issuance(outputs).pipe(
              Effect.map((certificate) => certificate?.Status === "ISSUED"),
            ),
          ),
          Stream.filterEffect(() => tagChanges.confirm(readTags())),
          lifecycle.confirmUpdate,
        );
      });

      /**
       * ACM can still report an association after the dependent service confirms
       * deletion. If it persists past the retry budget, the stack retains the
       * certificate identity and reports the provider rejection.
       * @see ../../../../refs/aws-api-models/models/acm/service/2015-12-08/acm-2015-12-08.json (DeleteCertificate, ResourceInUseException)
       * @see ../../../../refs/effect/packages/effect/src/Effect.ts (retry)
       */
      const destroy = lifecycle.remove(({ identity: { Id } }) =>
        acm.deleteCertificate({ CertificateArn: Id }).pipe(
          Effect.retry(
            stabilization.retrySchedule(
              AwsServiceError.hasCode("ResourceInUseException"),
              "2 minutes",
            ),
          ),
          Effect.catchIf(missing, () => Effect.void),
        ),
      );

      const execute = Effect.fn("ResourceLifecycle.execute")(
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
    AcmCertificatePolicy,
    AcmCertificatePolicy.make,
  ).pipe(Layer.provide(AcmDnsValidation.layer));
}
