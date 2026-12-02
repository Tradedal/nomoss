import { Console, Effect, Layer, Schema } from "effect";
import { Command } from "effect/cli";
import {
  TastytradeClient,
  tastytradeClientConfigFromEnv,
} from "nomoss/providers/tastytrade";

const Account = Schema.Struct({
  account: Schema.Struct({ "account-number": Schema.NonEmptyString }),
  "authority-level": Schema.NonEmptyString,
});

const listAccounts = Effect.fn("TastytradeCli.listAccounts")(function* () {
  const client = yield* TastytradeClient;
  const result =
    yield* client.accounts.customers.getCustomersCustomerIdAccounts({
      params: { customer_id: "me" },
    });
  const entries = yield* Schema.decodeUnknownEffect(Schema.Array(Account))(
    result.data.items,
  );

  yield* Effect.forEach(
    entries,
    ({ account, "authority-level": authority }) =>
      Console.log(`${account["account-number"]}\t${authority}`),
    { discard: true },
  );
});

const accounts = Command.make("accounts", {}, listAccounts).pipe(
  Command.withDescription(
    "List the accounts available to the configured Tastytrade user",
  ),
  Command.provide(
    TastytradeClient.layer.pipe(Layer.provide(tastytradeClientConfigFromEnv)),
  ),
);

export const tastytradeCommands = Command.make("tastytrade").pipe(
  Command.withDescription("Read data using the generated Tastytrade SDK"),
  Command.withSubcommands([accounts]),
);
