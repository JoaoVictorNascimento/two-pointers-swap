# two-pointers-swap

A simple reference to study the **two pointers** technique applied to **swaps** to reverse sequences.

## What's included

- `twoPointersSwap.ts`
  - `reverseInPlace<T>(arr: T[]): T[]`: reverses an array **in-place** using two pointers.
  - `reverseInPlaceWithTrace<T>(arr: T[])`: same idea, but also returns a swap **trace** (pairs of indices).
  - `reverseStringTwoPointers(input: string): string`: example of how to apply the logic to **reverse a string**.

## Idea (two pointers)

You keep two indices:

- `left` starts at the beginning (`0`)
- `right` starts at the end (`arr.length - 1`)

While `left < right`, you swap `arr[left]` with `arr[right]` and move the pointers inward:

- `left++`
- `right--`

This performs a full reversal with:

- **Time**: \(O(n)\)
- **Extra memory**: \(O(1)\) (for arrays, because the swaps are in-place)

## Examples

### Reverse an array (in-place)

```ts
import { reverseInPlace } from "./twoPointersSwap";

const nums = [1, 2, 3, 4];
reverseInPlace(nums);
console.log(nums); // [4, 3, 2, 1]
```

### Reverse and inspect the swap trace

```ts
import { reverseInPlaceWithTrace } from "./twoPointersSwap";

const { result, swaps } = reverseInPlaceWithTrace(["a", "b", "c", "d", "e"]);
console.log(result); // ["e", "d", "c", "b", "a"]
console.log(swaps);  // [[0,4], [1,3]]
```

### Reverse a string (by creating a char array)

```ts
import { reverseStringTwoPointers } from "./twoPointersSwap";

console.log(reverseStringTwoPointers("abcdef")); // "fedcba"
```
