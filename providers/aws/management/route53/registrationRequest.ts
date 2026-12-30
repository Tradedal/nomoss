import { RegisterDomainRequest } from "@nomoss/aws-sdk/route-53-domains/schemas";
import { AwsAccountId } from "@nomoss/aws-sdk-core/model";
import { Schema } from "effect";

/**
 * The registrationRequest schema requires a price limit and a renewal
 * decision before Route 53 can charge the account. ExpectedAccountId and
 * Authorization belong to the stack and stay out of the AWS request.
 *
 * @see ../../../../refs/aws-api-models/models/route-53-domains/service/2014-05-15/route-53-domains-2014-05-15.json (RegisterDomainRequest.Consent and AutoRenew)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (mapFields and requiredKey)
 */
export const registrationRequest = RegisterDomainRequest.mapFields(
  (fields) => ({
    ...fields,
    Consent: Schema.requiredKey(fields.Consent),
    AutoRenew: Schema.requiredKey(fields.AutoRenew),
  }),
);

export const registrationAuthorization = Schema.Literal("register-domain");

export const registeredDomain = registrationRequest.pipe(
  Schema.fieldsAssign({
    ExpectedAccountId: AwsAccountId,
    Authorization: registrationAuthorization,
  }),
);
