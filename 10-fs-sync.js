const {readFileSync, writeFileSync} = require("fs")

const first = readFileSync("./content/first-content.txt", "utf8")
const second = readFileSync("./content/second-content.txt", "utf8")

const result = writeFileSync("./content/result-content.txt", `Result : ${first, second}`)
