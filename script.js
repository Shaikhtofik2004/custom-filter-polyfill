
// let arr = [2, 4, 5, 8, 9];

// let result = arr.filter((el) => {
//     return el % 2 === 0;
// });

// console.log(result);





let arr1 = [2, 4, 5, 8, 9];
let arr2 = [9, 6, 1, 8, 5, 4];


Array.prototype.coustomFilter = function (cb) {
    let result = [];
    for (let i = 0; i < this.length; i++) {
        if (cb(this[i])) {
            result.push(this[i]);
        }
    }
    return result;
}

let one = arr1.coustomFilter(num => num > 5);
console.log(one);

let two = arr2.coustomFilter(num => num % 2 === 0);
console.log(two);