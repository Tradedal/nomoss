import { assert, it } from "@effect/vitest";
import { makeACMClient } from "@nomoss/aws-sdk/acm";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect } from "effect";
import { AWSCertificateResourceSchema } from "../../../../providers/aws/generated/resources/certificatemanager/certificate.js";
import { ResourceNodeSchema } from "../../../../src/core/resource/model.js";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  AwsResponseFixture,
  advanceAwsFixtureClock,
  awsResourceTestLayer,
} from "../../../support/awsResourceTestLayer.js";

it.effect(
  "Destroy keeps an associated certificate in the stack and removes it after ACM releases the association",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const aws = yield* AwsResponseFixture;
      const acm = yield* makeACMClient;
      const stack = "retired-domain";
      const CertificateArn =
        "arn:aws:acm:us-east-1:123456789012:certificate/4dbf3c8d-6b06-4480-8906-d48397661802";
      const saved = ResourceNodeSchema.make({
        key: { logicalId: "Certificate" },
        schema: AWSCertificateResourceSchema,
        props: { DomainName: "retired.example.com" },
        outputs: { Id: CertificateArn },
      });

      yield* state.saveResources(stack, [saved]);
      yield* aws.associateCertificate(CertificateArn, Number.POSITIVE_INFINITY);
      const prepared = yield* stacks.Stack(
        stack,
        Effect.succeed(() => undefined),
      );

      const failure = yield* stacks
        .destroy(prepared)
        .pipe(Effect.flip, Effect.raceFirst(advanceAwsFixtureClock));

      assert.nestedPropertyVal(failure, "cause.code", "ResourceInUseException");
      const retained = state.ownedResources(
        yield* state.readSavedStates(stack),
      );
      assert.deepEqual(retained, [saved]);

      yield* aws.associateCertificate(CertificateArn, 1);
      const result = yield* stacks
        .destroy(prepared)
        .pipe(Effect.raceFirst(advanceAwsFixtureClock));
      const missing = yield* acm
        .describeCertificate({ CertificateArn })
        .pipe(Effect.flip);

      assert.isTrue(result.destroyed);
      assert.isTrue(
        AwsServiceError.hasCode("ResourceNotFoundException")(missing),
      );
      assert.isEmpty(state.ownedResources(yield* state.readSavedStates(stack)));
    }).pipe(Effect.provide(awsResourceTestLayer)),
);
