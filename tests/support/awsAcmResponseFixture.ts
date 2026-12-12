import * as Acm from "@nomoss/aws-sdk/acm/schemas";
import {
  Boolean as Bool,
  Effect,
  HashMap,
  Match,
  Option,
  Ref,
  Schema,
} from "effect";
import type { HttpClientRequest } from "effect/http";

const describeRequest = Schema.fromJsonString(Acm.DescribeCertificateRequest);
const deleteRequest = Schema.fromJsonString(Acm.DeleteCertificateRequest);

const missing = () =>
  Response.json({ __type: "ResourceNotFoundException" }, { status: 400 });

export const makeAwsAcmResponseFixture = Effect.gen(function* () {
  const certificates = yield* Ref.make(HashMap.empty<string, number>());
  const associate = (arn: string, blockedDeletes: number) =>
    Ref.update(certificates, HashMap.set(arn, blockedDeletes));

  const describe = Effect.fn("AwsAcmResponseFixture.describe")(
    (body: Uint8Array) =>
      Schema.decodeEffect(describeRequest)(new TextDecoder().decode(body)).pipe(
        Effect.zipWith(Ref.get(certificates), ({ CertificateArn }, current) =>
          Bool.match(HashMap.has(current, CertificateArn), {
            onTrue: () =>
              Response.json({
                Certificate: { CertificateArn, Status: "ISSUED" },
              }),
            onFalse: missing,
          }),
        ),
      ),
  );

  const remove = Effect.fn("AwsAcmResponseFixture.remove")((body: Uint8Array) =>
    Schema.decodeEffect(deleteRequest)(new TextDecoder().decode(body)).pipe(
      Effect.flatMap(({ CertificateArn }) =>
        Ref.modify(certificates, (current) =>
          Option.match(HashMap.get(current, CertificateArn), {
            onNone: () => [missing(), current] as const,
            onSome: (blocked) =>
              Bool.match(blocked > 0, {
                onTrue: () =>
                  [
                    Response.json(
                      {
                        __type: "ResourceInUseException",
                        message:
                          "The certificate is still associated with an AWS service.",
                      },
                      { status: 400 },
                    ),
                    HashMap.set(current, CertificateArn, blocked - 1),
                  ] as const,
                onFalse: () =>
                  [
                    Response.json({}),
                    HashMap.remove(current, CertificateArn),
                  ] as const,
              }),
          }),
        ),
      ),
    ),
  );

  const respond = Effect.fn("AwsAcmResponseFixture.respond")(
    (request: HttpClientRequest.HttpClientRequest) =>
      Match.value({
        method: request.method,
        body: request.body,
        target: request.headers["x-amz-target"],
      }).pipe(
        Match.when(
          {
            method: "POST",
            target: "CertificateManager.DescribeCertificate",
            body: { _tag: "Uint8Array" },
          },
          ({ body: { body } }) => describe(body),
        ),
        Match.when(
          {
            method: "POST",
            target: "CertificateManager.DeleteCertificate",
            body: { _tag: "Uint8Array" },
          },
          ({ body: { body } }) => remove(body),
        ),
        Match.orElse(({ target }) =>
          Effect.die(new Error(`Unexpected ACM request: ${target}`)),
        ),
        Effect.orDie,
      ),
  );

  return { associate, respond };
});
