let arr = [1, 2, 3, 4, 5];

function averagee(arr) {
    let sum =0;
    for (let i=0;i<arr.length;i++) {
        sum +=arr[i];
    }       
    average=sum/arr.length;
    return average;
}

console.log(averagee(arr)); 
