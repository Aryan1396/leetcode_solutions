var findMaxConsecutiveOnes = function(nums) {

    let count = 0, ans = 0;

    for(let num of nums){
        if(num === 1){
            count++;
            ans = Math.max(count, ans)
        } else {
            count = 0;
        }

    }

    return ans;
};