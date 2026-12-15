var numIdenticalPairs = function(nums) {
    let map1 = new Map();
    let result = 0;

    for (let num of nums) {
        result += map1.get(num) || 0;

        map1.set(num, (map1.get(num) || 0) + 1);
    }

    return result;
};