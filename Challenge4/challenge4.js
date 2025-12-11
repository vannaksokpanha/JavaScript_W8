text = "Hss sss ks";
let char = 's';
function countChar(text){
    let count =0;
    for (let i=0;i<text.length;i++){
        if (text[i] === char){
            count++;
        }
    }
    return count;
}
console.log(countChar(text));