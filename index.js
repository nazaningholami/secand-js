// truthy and falsy values
const number1 = 23;
const number2 = 29;
// 0 false 
if(number1){
    console.log("Hi everyone");
}else{
    console.log("Good Bay")
}
const name = prompt("Enter your Name");
 const result = name.trim()? "you have inserted a name": "you have not inserted your name"
 console.log(result)
 const myname = prompt("enter your name");
 const trimedName = myname.trim()
 if(trimedName.length>2 && trimedName.length<20){
    console.log("your entered a valid name")
 }
else{
    console.log("you entered unvalid name")
}