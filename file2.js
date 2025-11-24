const {a}= require('./file1')
const {a:x}= require('./file3')
const {add,sub} = require("./utils")


// console.log(a,x);
console.log(sub(x,a), add(x,a));
