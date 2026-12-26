import { Array as Arr, Data, type Schema, SchemaIssue } from "effect";
import type { ClientMessage } from "./generated/messages.js";

/**
 * The InvalidMessage error identifies which fields the caller must check
 * when a request or reply fails validation. The direction identifies the
 * sender. Each issue lists field names and array indices separated by dots.
 * An empty path refers to the whole message.
 *
 * @see ../../../tools/dxfeed/specs/asyncapi.yml (AuthMessage)
 */
export class InvalidMessage extends Data.TaggedError("InvalidMessage")<{
  readonly direction: "send" | "receive";
  readonly issues: ReadonlyArray<string>;
}> {}

type Outbound = (typeof ClientMessage.members)[number];

/**
 * The ParametersOf type exposes the settings a caller can choose for a
 * channel. The SDK supplies the message type and the service and channel
 * identifiers from the open channel.
 *
 * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedSetupMessage and DomSetupMessage)
 */
export type ParametersOf<S extends Outbound> = Omit<
  S["schema"]["Type"],
  "type" | "channel" | "service"
>;

/**
 * The format function preserves field names and array indices so a caller
 * can locate a rejected subscription within a message that contains several
 * symbols.
 *
 * @see ../../../refs/effect/packages/effect/src/SchemaIssue.ts (makeFormatterStandardSchemaV1)
 * @see ../../../tools/dxfeed/specs/asyncapi.yml (FeedSubscriptionMessage)
 */
const format = SchemaIssue.makeFormatterStandardSchemaV1();

/**
 * The invalidMessage helper keeps field paths but omits diagnostic text
 * because a schema error can include the token from an AUTH message.
 *
 * @see ../../../refs/effect/packages/effect/src/SchemaIssue.ts (makeFormatterStandardSchemaV1)
 */
export const invalidMessage =
  (direction: InvalidMessage["direction"]) => (error: Schema.SchemaError) =>
    new InvalidMessage({
      direction,
      issues: Arr.map(format(error.issue).issues, ({ path = [] }) =>
        Arr.map(path, String).join("."),
      ),
    });
