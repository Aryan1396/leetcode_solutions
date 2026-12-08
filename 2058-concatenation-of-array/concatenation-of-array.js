/**
 * @param {number[]} nums
 * @return {number[]}
 */
var getConcatenation = function(nums) {
    let copy = [...nums]
    for(num of nums){
        copy.push(num)
    }
    return copy
};