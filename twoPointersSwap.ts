export type SwapPair = readonly [left: number, right: number];

/**
 * Reverses an array in-place using the two-pointer technique.
 * Returns the same array for convenience.
 */
export function reverseInPlace<T>(arr: T[]): T[] {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    const tmp = arr[left];
    arr[left] = arr[right];
    arr[right] = tmp;

    left++;
    right--;
  }

  return arr;
}

/**
 * Study-friendly variant: performs swaps and also returns a trace
 * of the swapped index pairs (left, right).
 */
export function reverseInPlaceWithTrace<T>(arr: T[]): { result: T[]; swaps: SwapPair[] } {
  let left = 0;
  let right = arr.length - 1;
  const swaps: SwapPair[] = [];

  while (left < right) {
    swaps.push([left, right]);

    const tmp = arr[left];
    arr[left] = arr[right];
    arr[right] = tmp;

    left++;
    right--;
  }

  return { result: arr, swaps };
}

/**
 * Practical example: reverse a string using two pointers.
 * (Strings are immutable, so we convert to an array and back.)
 */
export function reverseStringTwoPointers(input: string): string {
  const chars = input.split("");
  reverseInPlace(chars);
  return chars.join("");
}

// Quick examples (uncomment to run with ts-node, for example)
// console.log(reverseInPlace([1, 2, 3, 4])); // [4, 3, 2, 1]
// console.log(reverseInPlaceWithTrace(["a", "b", "c", "d", "e"]));
// console.log(reverseStringTwoPointers("abcdef")); // "fedcba"
