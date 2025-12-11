text = "Hss sss ks hshe ksekh";
function countWord(text){
    let count =1;
    for (let i=0;i<text.length;i++){
        if (text[i] === " "){
            count++;
        }
    }
    return count;
}
console.log(countWord(text));   