const wm = new WeakMap();
let obj={};
wm.set(obj,{name:"Sabari",age:21})
console.log(wm)
console.log(wm.get(obj));
console.log(wm.has(obj));
// wm.delete(obj);
// console.log(wm.has(obj))

obj = null ;

console.log(wm.has(obj))
