/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    let result = new Map();

    for(let i = 0; i<nums.length; i++){
        let needed = target - nums[i];
        if(result.has(needed)){
            return [result.get(needed), i]
        }
        result.set(nums[i], i)

    }
};