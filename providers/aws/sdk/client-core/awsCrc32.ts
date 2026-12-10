import * as Arr from "effect/Array";
import * as Effect from "effect/Effect";
import * as Iterable from "effect/Iterable";

const polynomial = 0xedb88320;
const byteBits = Arr.range(1, 8);
const table = Uint32Array.from({ length: 256 }, (_, index) =>
  Arr.reduce(
    byteBits,
    index,
    (value) => (value >>> 1) ^ (polynomial & -(value & 1)),
  ),
);

/**
 * AWS compares the unsigned IEEE CRC32 of the transmitted bytes. Fold the
 * typed array in wire order without copying its contents.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/amazon-eventstream.rst (Message Format)
 * @see ../../../../node_modules/effect/src/Iterable.ts (reduce)
 */
export const awsCrc32 = (bytes: Uint8Array) =>
  Effect.sync(() => {
    const checksum = Iterable.reduce(
      bytes,
      0xffffffff,
      (state, byte) => (state >>> 8) ^ table[(state ^ byte) & 0xff],
    );

    return (checksum ^ 0xffffffff) >>> 0;
  });

export const awsCrc32Bytes = (bytes: Uint8Array) =>
  awsCrc32(bytes).pipe(
    Effect.map((checksum) => {
      const encoded = new Uint8Array(4);
      new DataView(encoded.buffer).setUint32(0, checksum);

      return encoded;
    }),
  );
