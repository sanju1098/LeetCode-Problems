/**
 * @param {number} n
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
var nthUglyNumber = function (n, a, b, c) {
    function gcd(x, y) {
        while (y !== 0) {
            [x, y] = [y, x % y];
        }
        return x;
    }
    function lcm(x, y) {
        return (x / gcd(x, y)) * y;
    }
    const ab = lcm(a, b);
    const bc = lcm(b, c);
    const ac = lcm(a, c);
    const abc = lcm(ab, c);
    function count(x) {
        return (
            Math.floor(x / a) +
            Math.floor(x / b) +
            Math.floor(x / c) -
            Math.floor(x / ab) -
            Math.floor(x / bc) -
            Math.floor(x / ac) +
            Math.floor(x / abc)
        );
    }
    let left = 1;
    let right = 2 * 10 ** 9;
    while (left < right) {
        const mid = left + Math.floor((right - left) / 2);
        if (count(mid) >= n) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }
    return left;
};
