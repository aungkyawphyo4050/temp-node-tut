// CommonJS - every file is module (by default)
// Modules - Encapsulated code (only share minimum)

const sayHi = require('./5-utils.js')
const names = require('./4-names.js')
require('./6-mind-grenade.js')

sayHi(names.john)
console.log(names)