var findMaxConsecutiveOnes = function(nums) {

    let count = 0, ans = 0;

     for (let i = 0; i < nums.length; i++) {
        if(nums[i] === 1){
            count++;
            ans = Math.max(count, ans)
        } else {
            count = 0;
        }

    }

    return ans;
};