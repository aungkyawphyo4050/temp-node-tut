const { log } = require("console")
const path = require("path")

const filePath = path.join("/content", 'subfoldre', 'text.txt')
console.log(filePath)

const base = path.basename(filePath)
console.log(base)

const absolute = path.resolve(__dirname, "content", 'subfoldre', 'text.txt')
console.log(absolute)

