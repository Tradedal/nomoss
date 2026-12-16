import { Array as Arr, Equivalence, String as Str } from "effect";

/**
 * CloudWatch can return alarm actions and emitted log fields in a different
 * order. Sorting only for comparison preserves the list sent to AWS.
 *
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (overrideToEquivalence)
 * @see ../../../../refs/effect/packages/effect/src/Equivalence.ts (mapInput)
 */
export const unorderedStrings = Equivalence.mapInput(
  Arr.makeEquivalence(Str.Equivalence),
  (values: readonly string[]) => Arr.sort(values, Str.Order),
);
