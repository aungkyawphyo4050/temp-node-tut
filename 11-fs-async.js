const { readFile, writeFile } = require('fs')
console.log("start")
readFile("./content/first-content.txt", 'utf8', (err, result) => {
    if(err){
        console.log(err)
        return;
    }

    const first = result;
        
    readFile("./content/second-content.txt", 'utf8', (err, result) => {
        if(err){
            console.log(err)
            return;
        }

        const second = result;

        
        writeFile(
            "./content/result-content.txt", 
            `Async Result : ${first, second}.`, 
            (err, result) => {
                if(err){
                    console.log(err)
                    return;
            }
            console.log('done!!!')
        })
    })
})

console.log('starting again!!!')