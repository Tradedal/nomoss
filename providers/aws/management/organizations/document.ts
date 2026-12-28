import { Match, Schema } from "effect";

const document = Schema.fromJsonString(Schema.JsonObject);

/**
 * The organizationPolicyDocument codec accepts the object or JSON text allowed
 * in an Organizations declaration. AWS returns JSON text and may change its
 * whitespace without changing the document.
 *
 * @see ../../../../refs/aws-api-models/models/organizations/service/2016-11-28/organizations-2016-11-28.json (Policy.Content and ResourcePolicy.Content)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (fromJsonString and toEquivalence)
 */
export const organizationPolicyDocument = {
  decode: (content: unknown) =>
    Match.value(content).pipe(
      Match.when(Match.string, Schema.decodeEffect(document)),
      Match.orElse(Schema.decodeUnknownEffect(Schema.JsonObject)),
    ),
  encode: Schema.encodeEffect(document),
  equivalent: Schema.toEquivalence(Schema.JsonObject),
};
