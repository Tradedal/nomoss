import { makeAmplifyClient } from "@nomoss/aws-sdk/amplify";
import type { GetWebhookResponseContent } from "@nomoss/aws-sdk/amplify/schemas";
import { AwsArn } from "@nomoss/aws-sdk-core/model";
import { Context, Effect, Layer, Schema, Struct } from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
} from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import {
  AWSWebhookOutputsSchema,
  AWSWebhookRequestSchema,
} from "../../generated/resources/amplify/webhook.js";
import {
  AmplifyAppId,
  amplifyRequests,
  missing,
  webhookOutputs,
} from "./requests.js";

const identity = AWSWebhookOutputsSchema.pipe(
  Schema.fieldsAssign({
    Arn: AwsArn,
    AppId: AmplifyAppId,
    WebhookId: AWSWebhookOutputsSchema.fields.WebhookId.check(
      Schema.isNonEmpty(),
    ).pipe(Schema.brand("AmplifyWebhookId")),
  }),
);
const observation = identity.pipe(
  Schema.fieldsAssign({
    Description: AWSWebhookRequestSchema.fields.Description,
  }),
);
const request = Schema.decodeUnknownEffect(amplifyRequests.getWebhook);

/**
 * The observeWebhook helper keeps the owning app ID available when Amplify
 * omits it from a webhook response. The branch comes from the response
 * because a successful update can move the webhook to another branch.
 *
 * @see ../../../../refs/aws-api-models/models/amplify/service/2017-07-25/amplify-2017-07-25.json (Webhook)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (decodeUnknownEffect)
 */
const observeWebhook =
  (appId: string) =>
  ({ webhook }: GetWebhookResponseContent) =>
    Schema.encodeEffect(webhookOutputs)(webhook).pipe(
      Effect.map(Struct.assign({ AppId: webhook.appId ?? appId })),
      Effect.flatMap(Schema.decodeUnknownEffect(observation)),
    );

/**
 * The AmplifyWebhookPolicy service lets a stack change the target branch
 * without issuing a new webhook URL. Removing Description requests an empty
 * description. Apply waits until Amplify reports both settings on the saved
 * webhook before dependents receive its outputs.
 *
 * @see ../../../../refs/aws-api-models/models/amplify/service/2017-07-25/amplify-2017-07-25.json (UpdateWebhook and GetWebhook)
 * @see ../../../../src/core/resource/resourceLifecycle.ts (direct)
 * @see ../../../../refs/effect/packages/effect/src/Context.ts (Service)
 */
export class AmplifyWebhookPolicy extends Context.Service<AmplifyWebhookPolicy>()(
  "@nomoss/aws-provider/management/amplify/webhook/AmplifyWebhookPolicy",
  {
    make: Effect.gen(function* () {
      const amplify = yield* makeAmplifyClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: (saved) =>
            request(saved).pipe(
              Effect.flatMap(amplify.getWebhook),
              Effect.flatMap(observeWebhook(saved.AppId)),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          projectOutputs: (seen) => Struct.omit(seen, ["Description"]),
          ownership: {
            matches: (saved, seen) =>
              saved.Arn === seen.Arn &&
              saved.WebhookId === seen.WebhookId &&
              saved.AppId === seen.AppId,
            onMismatch: ({ Arn }) =>
              new ResourceIdentityMismatch({
                property: "Arn",
                expected: Arn,
                actual: null,
              }),
          },
        },
        "3 minutes",
      );

      return lifecycle.direct({
        checkpoint: identity,
        prepare: (node) =>
          model.decodeProps(node, AWSWebhookRequestSchema).pipe(
            Effect.flatMap(Schema.decodeEffect(amplifyRequests.webhook)),
            Effect.map((props) =>
              Struct.assign(props, { description: props.description ?? "" }),
            ),
          ),
        create: (desired) =>
          amplify
            .createWebhook(desired)
            .pipe(Effect.flatMap(observeWebhook(desired.appId))),
        update: ({ branchName, description }, { WebhookId }) =>
          amplify.updateWebhook({
            webhookId: WebhookId,
            branchName,
            description,
          }),
        matches: (desired, seen) =>
          desired.appId === seen.AppId &&
          desired.branchName === seen.BranchName &&
          desired.description === seen.Description,
        destroy: (saved) =>
          request(saved).pipe(
            Effect.flatMap(amplify.deleteWebhook),
            Effect.catchIf(missing, () => Effect.void),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    AmplifyWebhookPolicy,
    AmplifyWebhookPolicy.make,
  );
}
