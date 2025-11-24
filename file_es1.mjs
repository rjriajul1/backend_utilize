// const {a}= require('./file1')
import {a} from "./file_es2.mjs"


// const {a:x}= require('./file3')
import {a as x} from "./file_es3.mjs"

// const {add,sub} = require("./utils")

// console.log(a,x);
import utils from './utils_esm/index.mjs'
console.log(utils.boyog(x,a), utils.add(3,2));
console.log(a,x);

