var checkIfExist = function(arr) {
    let set = new Set();

    for (const x of arr) {
        if (set.has(2 * x) || (x % 2 === 0 && set.has(x / 2))) {
            return true;
        }
        set.add(x);
    }

    return false;
};