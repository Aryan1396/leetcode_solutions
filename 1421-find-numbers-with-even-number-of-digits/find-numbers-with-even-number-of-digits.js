var findNumbers = function(nums) {
    let count = 0;

    for (let x of nums) {
        let digits = 0;

        while (x > 0) {
            digits++;
            x = Math.floor(x / 10);
        }

        if (digits % 2 === 0) {
            count++;
        }
    }

    return count;
};