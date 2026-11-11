let str="hi , i am QA tester"
let count={}
for(let i=0;i<str.length;i++){
    let ch=str[i]
    if(/\s/.test(ch)){
        continue
    }
    if(count[ch]){
        count[ch]++
    }else{
        count[ch]=1
    }
}
for(let ch in count){
    if(count[ch]>1){
        console.log(ch+" "+count[ch])
    }
}

let latestStr=""
for(let i=0;i<str.length;i++){
    let ch=str[i]
    if(!/\s/.test(ch) && count[ch]===1){
        latestStr+=ch
    }
}
console.log(latestStr)