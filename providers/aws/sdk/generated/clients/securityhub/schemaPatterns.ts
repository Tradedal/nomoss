// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { Function as Fn } from "effect";
import { isPattern as Schema_isPattern } from "effect/Schema";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);

export const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("\\S", "u")),
);

export const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")),
);

export const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\x21-\\x7E]{1,64}$", "u")),
);

export const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

export const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:aws:securityhub:", "u")),
);

export const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u")),
);

export const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([^\\u0000-\\u007F]|[-_ a-zA-Z0-9])+$", "u"),
  ),
);

export const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]+$",
      "u",
    ),
  ),
);
