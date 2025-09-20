const fs = require("fs"); // importing a module

const filePath = "./text.txt";

console.log(`${Date.now()} started reading file`);

const data = fs.readFileSync(filePath, "utf-8"); //15 ms

//console.log("finished reading file", data.length);

console.log(`${Date.now()} finished reading file`);
