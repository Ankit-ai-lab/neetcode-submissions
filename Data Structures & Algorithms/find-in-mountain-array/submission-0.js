/**
 * // This is the MountainArray's API interface.
 * // You should not implement it, or speculate about its implementation
 * class MountainArray {
 *     @param {number} index
 *     @return {number}
 *     get(index) {
 *         ...
 *     }
 *
 *     @return {number}
 *     length() {
 *         ...
 *     }
 * }
 */

class Solution {
    /**
     * @param {number} target
     * @param {MountainArray} mountainArr
     * @return {number}
     */
    findInMountainArray(target, mountainArr) {
        const n = mountainArr.length();

        // STEP 1: Find peak index
        let left = 0, right = n - 1;
        while (left < right) {
            let mid = Math.floor((left + right) / 2);
            let midVal = mountainArr.get(mid);
            let nextVal = mountainArr.get(mid + 1);

            if (midVal < nextVal) {
                left = mid + 1;   // move right
            } else {
                right = mid;      // move left
            }
        }
        const peak = left;

        // STEP 2: Search in ascending part
        let idx = this.binarySearch(mountainArr, 0, peak, target, true);
        if (idx !== -1) return idx;

        // STEP 3: Search in descending part
        return this.binarySearch(mountainArr, peak + 1, n - 1, target, false);
    }

    // Optimized binary search (no extra calls)
    binarySearch(arr, left, right, target, asc) {
        while (left <= right) {
            const mid = Math.floor((left + right) / 2);
            const val = arr.get(mid);

            if (val === target) return mid;

            if (asc) {
                if (val < target) left = mid + 1;
                else right = mid - 1;
            } else {
                if (val < target) right = mid - 1;
                else left = mid + 1;
            }
        }
        return -1;
    }
}
