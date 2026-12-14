class Solution {
    twoSum(nums, target) {
        const seen = new Map();
        for (let i = 0; i < nums.length; i++) {
            const complete = target - nums[i];
            if (seen.has(complete)) {
                return [seen.get(complete), i];
            }
            seen.set(nums[i], i);
        }
    }
}