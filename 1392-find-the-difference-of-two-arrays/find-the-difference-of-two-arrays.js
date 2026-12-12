/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[][]}
 */
var findDifference = function(nums1, nums2) {
    let set1 = new Set(nums1);
    let set2 = new Set(nums2);
    let arr1 = [];
    let arr2 = [];

    for(const set of set1){
        if(!set2.has(set)) arr1.push(set);
    }
     for(const set of set2){
        if(!set1.has(set)) arr2.push(set);
    }
    return [arr1, arr2];

};
