const fs = require("fs"); //import

const filepath = "small.txt";

console.log(`${Date.now()} started reading file`);

const data = fs.readFile(filepath, "utf-8", (err, data) => {
  console.log("file reading completed length of the file is", data.length);
});

console.log(`${Date.now()} finished reading file`);

const tmp = [];
for (let i = 0; i < 10000; i++) {
  tmp.push(i);
}
console.log("pushed all the number to tmp", tmp.length);
