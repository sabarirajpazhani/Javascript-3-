// const weakSet = new WeakSet();
// let obj = {name:"Sabari",age:21};
// weakSet.add(obj);
// console.log(weakSet.has(obj));
// obj = null;
// console.log(weakSet.has(obj))

const num1 = 123;
const str = "raj";
const bool = true;

const obj = {
  num1,
  str,
  bool,
};
console.log(obj);

import creatPrompt from "prompt-sync";
const prompt = creatPrompt();
outerloop: for (;;) {
  let dob = prompt("Enter the Data of Birth : ");
  console.log(dob);
  let dobRegex = /^\d{4}\-\d{2}\-\d{2}$/;
  if (!dob || dob.trim() == "") {
    console.log("Not should be empty");
    continue outerloop;
  }
  if (!dobRegex.test(dob)) {
    console.log("Invalid DOB...");
    continue outerloop;
  }
  if (new Date(dob) > new Date()) {
    console.log("DOB not in feature");
    continue outerloop;
  }
  let date = new Date(dob);
  if (isNaN(date.getTime())) {
    console.log("Invalid Date");
    continue outerloop;
  }
  const datedob = new Date() - new Date(dob);

  const age = (datedob/(24*60*60*1000))/366;
  console.log("Your Age : "+Math.floor(age));
}
