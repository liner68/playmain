let str1="silent"
let str2="listen"
if(str1.length!==str2.length){
    console.log("not anagram");
    
}else{
    let count={}
    for(let i=0;i<str1.length;i++){
        let ch=str1[i]
        count[ch]= (count[ch]||0)+1
    }
    for(let i=0;i<str2.length;i++){
        let ch=str2[i]
        if(!count[ch]){
            console.log("NA");
            process.exit()
        }
        count[ch]--
        
    }
console.log("anagram");
    
}