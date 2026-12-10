var findDifference = function(nums1, nums2) {
    let answer1 = [];
    let answer2 = [];
    for(let num of nums1){
        if(!nums2.includes(num) && !answer1.includes(num)){
            answer1.push(num);
        }
    }
    for(let num of nums2){
        if(!nums1.includes(num) && !answer2.includes(num)){
            answer2.push(num);
        }
    }
    return [answer1, answer2];
};