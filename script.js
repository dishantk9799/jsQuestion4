// Task1
function task1(func) {
    console.log("loading...");
    setTimeout(func, 3000);
}
// task1(function(){
//     console.log('hello 👋');
// });


// Task2
function task2(func, time) {
    setInterval(func, time * 1000);
}
// task2(function(){
//     console.log("Sorry 🙏🏻");
// },1);


// Task3
function task3() {
    let c = 0;
    return function () {
        return ++c;
    }
}
// const count=task3();
// console.log(count());
// console.log(count());
// console.log(count());


// Task4
function task4(arr,func){
    let value=[];
    for (let i = 0; i < arr.length; i++) {
        value.push(func(arr[i],i)); 
    }
    return value;
}
// let result=task4([1,2,3,4],(num,i)=>num*i+1);
// console.log(result);


// Task5
function task5(func,limit){
    let count=0;
    return function(){
        if(count<limit){
            func();
            count++;
        }
    }
}
// let hello=task5(()=>console.log("hello 👋"),2);
// hello();
// hello();
// hello();

// Task6
function task6(func) {
    let flag=false;
    return function(...args){
        if(!flag){
            flag=true;
            return func(...args);
        }
    }
}
// let hello=task6(()=>console.log("Hello 👋"));
// hello();
// hello();


// Task7
function task7(func,delay){
    let last=0;
    return function(...args){
        let now = Date.now();
        if (now-last>=delay){
            last=now;
            func(...args);
        }
    }
}
// let hello=task7(()=>console.log("Hello 👋"),2000);
// hello();
// hello();
// hello();




