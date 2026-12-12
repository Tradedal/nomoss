import { makeAmplifyClient } from "@nomoss/aws-sdk/amplify";
import {
  Certificate,
  CertificateSettings,
  CreateDomainAssociationRequest,
  DomainAssociation,
  GetDomainAssociationRequest,
  type GetDomainAssociationResponseContent,
  SubDomainSetting,
} from "@nomoss/aws-sdk/amplify/schemas";
import { AwsArn } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Layer,
  Option,
  Schema,
  Struct,
  UndefinedOr,
} from "effect";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSDomainOutputsSchema } from "../../generated/resources/amplify/domain.js";
import { resourceRequest } from "../resourceRequest.js";
import { matchesSettings, missing } from "./requests.js";

class AmplifyDomainFailed extends Data.TaggedError("AmplifyDomainFailed")<{
  readonly message: string;
}> {}

/**
 * The certificateSettings codec supplies Amplify's managed certificate
 * default when the stack specifies settings without a certificate type.
 * A custom certificate must identify the ACM certificate to install.
 *
 * @see ../../../../refs/aws-api-models/models/amplify/service/2017-07-25/amplify-2017-07-25.json (CertificateSettings)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (fieldsAssign and withDecodingDefaultKey)
 */
const certificateSettings = resourceRequest(
  CertificateSettings.pipe(
    Schema.fieldsAssign({
      type: CertificateSettings.fields.type.pipe(
        Schema.withDecodingDefaultKey(Effect.succeed("AMPLIFY_MANAGED")),
      ),
    }),
    Schema.check(
      Schema.makeFilter(
        ({ type, customCertificateArn }) =>
          (type === "CUSTOM") === (customCertificateArn !== undefined) ||
          "Only CUSTOM certificates require a CustomCertificateArn",
      ),
    ),
  ),
  { type: "CertificateType" },
);

const domainRequest = resourceRequest(
  CreateDomainAssociationRequest.pipe(
    Schema.fieldsAssign({
      certificateSettings: Schema.optionalKey(certificateSettings),
      subDomainSettings: Schema.Array(resourceRequest(SubDomainSetting)),
    }),
  ),
);
const request = Schema.decodeUnknownEffect(
  resourceRequest(GetDomainAssociationRequest),
);
const domainOutputs = resourceRequest(
  DomainAssociation.pipe(
    Schema.fieldsAssign({
      certificate: Schema.optionalKey(
        resourceRequest(Certificate, {
          type: "CertificateType",
          customCertificateArn: "CertificateArn",
        }),
      ),
    }),
  ),
  {
    domainAssociationArn: "Arn",
    certificateVerificationDNSRecord: "CertificateRecord",
  },
);

const identity = AWSDomainOutputsSchema.pipe(
  Schema.fieldsAssign({ Arn: AwsArn }),
);
const observation = identity.pipe(
  Schema.fieldsAssign({
    association: Schema.optionalKey(Schema.toType(DomainAssociation)),
  }),
);
const observe =
  (AppId: string) =>
  ({ domainAssociation }: GetDomainAssociationResponseContent) =>
    Schema.encodeEffect(domainOutputs)(domainAssociation).pipe(
      Effect.map(Struct.assign({ AppId, association: domainAssociation })),
      Effect.flatMap(Schema.decodeUnknownEffect(observation)),
    );

/**
 * The AmplifyDomainPolicy service waits for Amplify to serve the requested
 * branches. A domain can remain available while a certificate update fails,
 * so the stack checks the update result before it releases dependent work.
 *
 * @see ../../../../refs/aws-api-models/models/amplify/service/2017-07-25/amplify-2017-07-25.json (DomainAssociation and UpdateStatus)
 * @see ../../../../refs/effect/packages/effect/src/Array.ts (difference)
 * @see ../../../../refs/effect/packages/effect/src/Record.ts (isSubrecord)
 * @see ../../../../refs/effect/packages/effect/src/UndefinedOr.ts (match)
 */
export class AmplifyDomainPolicy extends Context.Service<AmplifyDomainPolicy>()(
  "@nomoss/aws-provider/management/amplify/domain/AmplifyDomainPolicy",
  {
    make: Effect.gen(function* () {
      const amplify = yield* makeAmplifyClient;
      const resources = yield* ResourceLifecycle;
      const lifecycle = resources.forResource(
        {
          identity,
          lookup: (saved) =>
            request(saved).pipe(
              Effect.flatMap(amplify.getDomainAssociation),
              Effect.flatMap(observe(saved.AppId)),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          projectOutputs: (seen) => Struct.omit(seen, ["association"]),
          confirmationFailure: (seen) =>
            Option.liftPredicate(
              seen,
              ({ DomainStatus, UpdateStatus }) =>
                DomainStatus === "FAILED" || UpdateStatus === "UPDATE_FAILED",
            ).pipe(
              Option.map(
                ({ DomainName, StatusReason }) =>
                  new AmplifyDomainFailed({
                    message: `Amplify domain ${DomainName}: ${StatusReason}`,
                  }),
              ),
            ),
        },
        "1 hour",
      );

      return lifecycle.direct({
        checkpoint: identity,
        prepare: (node) =>
          Schema.decodeUnknownEffect(domainRequest)(node.props),
        create: (desired) =>
          amplify
            .createDomainAssociation(desired)
            .pipe(Effect.flatMap(observe(desired.appId))),
        update: amplify.updateDomainAssociation,
        matches: (desired, seen) =>
          UndefinedOr.match(seen.association, {
            onUndefined: () => false,
            onDefined: (association) => {
              const settings = Struct.omit(desired, [
                "appId",
                "certificateSettings",
                "subDomainSettings",
              ]);

              const routes = Arr.map(
                association.subDomains,
                (domain) => domain.subDomainSetting,
              );

              return (
                association.domainStatus === "AVAILABLE" &&
                (association.updateStatus === undefined ||
                  association.updateStatus === "UPDATE_COMPLETE") &&
                matchesSettings(settings, association) &&
                matchesSettings(
                  desired.certificateSettings,
                  association.certificate,
                ) &&
                Arr.isReadonlyArrayEmpty(
                  Arr.difference(desired.subDomainSettings, routes),
                ) &&
                (association.enableAutoSubDomain ||
                  routes.length === desired.subDomainSettings.length)
              );
            },
          }),
        destroy: (saved) =>
          request(saved).pipe(
            Effect.flatMap(amplify.deleteDomainAssociation),
            Effect.catchIf(missing, () => Effect.void),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    AmplifyDomainPolicy,
    AmplifyDomainPolicy.make,
  );
}
