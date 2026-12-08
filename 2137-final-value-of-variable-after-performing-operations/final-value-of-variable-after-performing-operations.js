var finalValueAfterOperations = function(operations) {
    let ans = 0;

    for (let x of operations) {
        if (x === "++X" || x === "X++") {
            ans++;
        } 
        else {
            ans--;
        }
    }

    return ans;
};