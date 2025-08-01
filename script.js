// var arr = [1, 2, 3, 4, 5]
// arr.forEach(function (val) {
//     console.log(val + " hassan")
// })

// var arr = [12, 45, 43, 50]
// let ans = arr.map(function (val) {
//     return val * 3
// })
// console.log(ans)

// var arr = [1, 2, 4, 6, 3]
// let abc=arr.filter(function (val) {
//     if (val > 3) { return true }
//     else {
//         return false;
//     }
// })
// console.log(abc)

// var arr=[1,3,4,2,5]
// let bc=arr.find(function(val){
//     if(val===2){return val}
// })
// console.log(bc);


// const fs = require(`fs`)
// fs.appendFile("hey.txt", " i am good", function (err) {
//     if (err) console.error(err);
//     else console.log("done")
// })

// const fs = require(`fs`)
// fs.rename("hey.txt", "hello.txt", function (err) {
//     if (err) console.error(err);
//     else console.log("done");
// })

// const fs = require(`fs`)
// fs.copyFile("hello.txt", "./copy/copy.txt", function (err) {
//     if (err) console.error(err);
//     else console.log("done");
// });

// file remove 

// const fs = require(`fs`)
// fs.unlink("hello.txt", function (err) {
//     if (err) console.error(err)
//     else console.log("done")
// })
// folder remove

// const fs = require(`fs`)
// fs.rmdir("./copy", { recursive: true }, function (err) {
//     if (err) console.error(err);
//     else console.log("removed")
// })

// const http = require(`http`)
// const server = http.createServer(function (req, res) {
// res.end("hello world")
// })
// server.listen(3000);

const express = require(`express`)
const app = express ()
app.get('/',function(req , res){
    res.send('hassan akram')
})
app.listen(3000);



