//rev a string
/*let str="ranjith"
let rev=""
for(let i=str.length-1;i>=0;i--){
    rev+=str[i] //rev=rev+str[i]
}
console.log(rev)*/

//import console, { log } from "console"

//palindrome

/*let str="madam"
let pal=""
for(let i=str.length-1;i>=0;i--){
    pal+=str[i]
}
if(str==pal){
    console.log("its palindrom",pal)
}else{
    console.log("not pla",pal)
}*/

//duplicate characters in a string
/*let str="programming"

for(let i=0;i<str.length;i++){
    let count=0
    for(let j=0;j<str.length;j++){
        if(str[i]==str[j]){
            count++
        }
    }

let alreadyPrinted=false
for(let k=0;k<i;k++){
    if(str[i]==str[k]){
        alreadyPrinted=true
        break
    }
}
if(count>1 && !alreadyPrinted){
     console.log(str[i]+" "+count)
}
}*/
/* occurance of earc character
let str="training"

for(let i=0;i<str.length;i++){
    let count=0
    let alreadyPrinted=false
    
    for(let k=0;k<i;k++){
    if(str[i]==str[k]){
        alreadyPrinted=true
        break
    }
}
if(alreadyPrinted==false){
for(let j=0;j<str.length;j++){
        if(str[i]==str[j]){
            count++
        }
    }
     console.log(str[i]+" "+count)
}
} */

//Find the first non-repeated character

/*let str="swiss"

for(let i=0;i<str.length;i++){
    let count=0
     for(let j=0;j<str.length;j++){
        if(str[i]==str[j]){
        count++
     }
    }
    if(count===1){
        console.log(str[i])
        break// if we remove beak then will get all non repeating character
    }
} */

    //Reverse a number

/*let num = 256201
let rev=0
while(num>0){
    let dig=num%10
    rev=rev*10+dig
    num=(num-dig)/10
}
console.log(rev) */

//Primw number

/*let num=20
let isprime=true

if(num<=1){
    isprime=false
}
else{
    for(let i=2;i<num;i++){
        if(num%i===0){
            isprime=false
        }
    }
}
if(isprime){
    console.log("is prime",num)
}else
{
    console.log("not prime",num)
} */

//Find factorial of a number

/*let num=5
let fact=1
for(let i=1;i<=num;i++){
    fact=fact*i
}
console.log(fact) */

//Generate Fibonacci series

/*let no=10
let a=0
let b=1
for(let i=1;i<=no;i++){
    console.log(a)

    let next=a+b
    a=b
    b=next
} */

//Find the largest and smallest number in an array

/*let arr=[10,20,48,90,1,120]
let largest=arr[0]
let samllest=arr[0]

for(let i=0;i<arr.length;i++){
    if(arr[i]>largest){
        largest=arr[i]
    }
    if(arr[i]<samllest){
        samllest=arr[i]
    }
}
console.log("largest",largest)
console.log("smallest",samllest) */

//Find the second-largest number in an array

/*let arr=[20,30,10,50,9,99]

let larg=-Infinity
let sec=-Infinity

for(let i=0;i<arr.length;i++){
    if(arr[i]>larg){
        sec=larg
        larg=arr[i]
    }else if(arr[i]>sec && arr[i]!==larg){
        sec=arr[i]

    }
}
if(sec===-Infinity){
    console.log("no sec largest no")
}else{
    console.log(sec)
} */

//Remove duplicates from an array

/*let arr=[10,20,30,20,80]

let unq=[]

for(let i=0;i<arr.length;i++){
    let dup=false
    for(let j=0;j<unq.length;j++){
        if(arr[i]===unq[j]){
            dup=true
            break
        }
    }
    

if(dup===false){
        unq[unq.length]=arr[i]
    }
}
console.log(unq)*/

//Sort an array without using sort()
/*let arr=[3,1,5,4,2]
for(let i=0;i<arr.length;i++){
    for(j=0;j<arr.length-1-i;j++){
        if(arr[j]>arr[j+1]){
            let temp=arr[j]
            arr[j]=arr[j+1]
            arr[j+1]=temp
        }
    }
}
console.log(arr)*/

//Find missing numbers in an array

/*let arr=[1,2,4,6]
let n=6
let i,j;
for(i=1;i<=n;i++){
    let find=false
    for(j=0;j<arr.length;j++){
        
        if(i===arr[j]){
            find=true
            break
        }
    }
    if(find===false){
        console.log("missing no",i)
    }
}*/

//Count vowels and consonants

let str="testing"
let vow=0
let con=0
let i;
for(i=0;i<str.length;i++){
    let ch=str[i]
    if(ch==='a'||ch==='e'||ch==='i'||ch==='o'||ch==='u'||ch==='A'||ch==='E'||ch==='I'||ch==='O'||ch==='U'){
        vow++
    }
    else if((ch>='a' && ch<='z')||(ch>='A' && ch<='Z')){
        con++
    }
}
console.log("vowele",vow)
console.log("consune",con)