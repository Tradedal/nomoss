import { Array as Arr, Boolean as Bool, Match, Option } from "effect";
import ts from "typescript-ast";
import type { Token } from "./page.js";

/**
 * The highlight function keeps whitespace and comments intact for source
 * listings. Vite also calls it for the interactive examples so the browser
 * can render the same tokens without the TypeScript compiler.
 *
 * @see node_modules/typescript-ast/lib/typescript.d.ts (createScanner, Scanner.getTokenText and SyntaxKind)
 */
export const highlight = (source: string) => {
  const scanner = ts.createScanner(
    ts.ScriptTarget.Latest,
    false,
    ts.LanguageVariant.Standard,
    source,
  );

  return Arr.unfold<ts.SyntaxKind, Token>(scanner.scan(), (kind) =>
    Bool.match(kind === ts.SyntaxKind.EndOfFileToken, {
      onTrue: () => Option.none(),
      onFalse: () => {
        const text = scanner.getTokenText();

        const role = Match.value(kind).pipe(
          Match.when(
            Match.is(
              ts.SyntaxKind.SingleLineCommentTrivia,
              ts.SyntaxKind.MultiLineCommentTrivia,
            ),
            () => "comment" as const,
          ),
          Match.when(
            (k) =>
              (k >= ts.SyntaxKind.FirstLiteralToken &&
                k <= ts.SyntaxKind.LastLiteralToken) ||
              k === ts.SyntaxKind.TrueKeyword ||
              k === ts.SyntaxKind.FalseKeyword,
            () => "literal" as const,
          ),
          Match.when(
            (k) =>
              k >= ts.SyntaxKind.FirstKeyword && k <= ts.SyntaxKind.LastKeyword,
            () => "keyword" as const,
          ),
          Match.when(
            (k) =>
              k === ts.SyntaxKind.Identifier &&
              (source.startsWith("(", scanner.getTokenEnd()) ||
                source.startsWith(":", scanner.getTokenEnd()) ||
                /^[A-Z]/.test(text)),
            () => "name" as const,
          ),
          Match.orElse(() => "plain" as const),
        );

        return Option.some([{ text, kind: role }, scanner.scan()] as const);
      },
    }),
  );
};
