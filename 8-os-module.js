const os = require("os")

// current user info
const user = os.userInfo()
console.log(user)

// 
const uptime  = os.uptime()
console.log(`Current uptime is ${uptime} seconds.`)

const currentOS = {
    name: os.type(),
    release: os.release(),
    totalmem: os.totalmem(),
    freemem: os.freemem(),
}

console.log(currentOS)