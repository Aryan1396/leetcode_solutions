/**
 * @param {number[]} nums
 * @return {number}
 */
var longestConsecutive = function(nums) {
    if(nums.length === 0) return 0;

    const newSet = new Set(nums);
    let longestStreak = 0;

    for(const num of newSet){
        if(!newSet.has(num - 1)){
            let currentNum = num;
            let currentStreK = 1;

            while(newSet.has(currentNum + 1)){
                currentNum++;
                currentStreK++;
            }
            longestStreak = Math.max(currentStreK, longestStreak);
        }
    }
    return longestStreak;
};