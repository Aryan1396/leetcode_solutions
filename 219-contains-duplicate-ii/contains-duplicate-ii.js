/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var containsNearbyDuplicate = function(nums, k) {
    let freq = new Map();
    for(let i = 0; i<nums.length; i++){
        if(i - freq.get(nums[i]) <= k) return true;
        freq.set(nums[i], i);
    }
    return false;
};