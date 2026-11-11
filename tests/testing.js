/////“Hi I am a tester and I am an engineer”
let str = "Hi I am a tester and I am an engineer"
let count= {}
for(let i=0;i<str.length;i++)
{
    let ch=str[i];
    if(count[ch]){
        count[ch]++

    }else
    {
        count[ch]=1
    }
}
console.log(count)
