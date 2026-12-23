// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";

export type StripeClaimableSandboxPropsSchemaInputResourceInputProperties = {
  readonly channel?: "public" | "testing";
  readonly enable_mcp_access: boolean;
  readonly onboarding_link_details: {
    readonly refresh_url: string;
    readonly return_url?: string;
  } & { readonly [x: string]: Schema.Json };
  readonly prefill: {
    readonly country: string;
    readonly email: string;
    readonly name?: string;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const StripeClaimableSandboxPropsSchemaInputResourceInputProperties =
  Schema.StructWithRest(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.Literals(["public", "testing"]).annotate({
          description:
            "The distribution channel used to pre-install your Stripe App on the claimable sandbox.\nUse `testing` to install your app's external test version or `public` to install its published version.\nThis field defaults to `public` if omitted.",
        }),
      ),
      enable_mcp_access: Schema.Boolean.annotate({
        description:
          "If true, returns a key that can be used with [Stripe's MCP server](https://docs.stripe.com/mcp).",
      }),
      onboarding_link_details: Schema.StructWithRest(
        Schema.Struct({
          refresh_url: Schema.String.annotate({
            description:
              "The URL the user will be redirected to if the onboarding link is expired or invalid.\nThe URL specified should attempt to generate a new onboarding link,\nand re-direct the user to this new onboarding link so that they can proceed with the onboarding flow.",
          }),
          return_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The URL offered to the user as a way back to your app after they claim the sandbox.",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({ description: "Details about the onboarding link." }),
      prefill: Schema.StructWithRest(
        Schema.Struct({
          country: Schema.String.annotate({
            description:
              "Country in which the account holder resides, or in which the business is legally established.\nUse two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
          }),
          email: Schema.String.annotate({
            description:
              "Email address of the user who will claim the sandbox.\nStripe sends this address an invitation to claim the sandbox and a reminder before the unclaimed sandbox expires.",
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: "Name for the sandbox." }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        description:
          "Values that are prefilled when a user claims the sandbox. When a user claims the sandbox, they will be able to update these values.",
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  );
