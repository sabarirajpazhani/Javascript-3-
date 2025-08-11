console.log(process.argv);
const args = process.argv.slice(2);
console.log(args);
console.log(args[2])

console.log("------------------- Convert into Object formate -----------------------");
const arg = process.argv.slice(2);
const obj = {};

for(let i = 0; i<arg.length; i+=2){
    const key = arg[i];
    const value = arg[i+1];
    obj[key] = value;
}

console.log(obj)
console.log(obj.hello +" ---- "+ obj.true);

// // console.log("--------------- Global CLI Tools -----------------");
// // const name = process.arvg[2]|| "Guest";
// // console.log(`Welcome ${name}`);