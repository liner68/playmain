/*let str="hello world"
let target="l"
let count=0
for(let i=0;i<str.length;i++){
    if(str[i]===target){
        count++
    }
}
console.log(count)*/

//rev a string
/*let str="hello world"
let rev=""
for(let i=str.length-1;i>=0;i--){
    rev=rev+str[i]
}
console.log(rev)*/

//palindrome
let str="madam"
let rev=""
for(let i=str.length-1;i>=0;i--){
    rev=rev+str[i]
}
if(str===rev){
    console.log("is palindrome",rev)
}else{
    console.log("not palin");
    
}
console.log(rev)
