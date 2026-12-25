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

export type ParametersOf<S extends Outbound> = Omit<
  S["schema"]["Type"],
  "type" | "channel" | "service"
>;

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
      issues: Arr.map(format(error.issue).issues, ({ path }) =>
        Arr.map(path ?? [], String).join("."),
      ),
    });
