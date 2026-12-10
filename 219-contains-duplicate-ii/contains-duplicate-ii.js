let containsNearbyDuplicate = (nums, k) =>{
    const hashmap = new Map();

    for(let i = 0; i<nums.length; i++){
        if(i - hashmap.get(nums[i]) <= k) return true;
        hashmap.set(nums[i], i);
    }
    return false;
}