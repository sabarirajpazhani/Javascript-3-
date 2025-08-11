function outer(){
    let counter = 0;
    return function inner(){
        counter ++;
        console.log(counter);
    };
}

const count = outer();

count();
count();
count();


console.log("------------------------ Argument OBJECT-------------------------");

function showArgs(){
    console.log(arguments);

    for(let i = 0; i<arguments.length; i++){
        console.log(i+1+" - "+arguments[i]);
    }
}

showArgs("sabari", 12, 12.3, true, [1,2,3,4], {role:"dev"});