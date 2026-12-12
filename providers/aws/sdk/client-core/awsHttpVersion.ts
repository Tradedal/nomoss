import { Reference } from "effect/Context";
import { none, type Option } from "effect/Option";

/**
 * An operation's HTTP version applies only while the live client executes
 * that call. Other calls keep their usual transport.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-json-1_1-protocol.rst (eventStreamHttp)
 */
export const AwsHttpVersion = Reference<Option<"h2">>(
  "@nomoss/aws-sdk/http-version",
  { defaultValue: none },
);
