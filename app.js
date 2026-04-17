function primes(start, end){
    let arr=[];
    for (let i=start; i<=end; i++){
        if (i<2) continue;
        let isPrime= true;
        for ( let j= 2; j<= Math.sqrt(i); j++){
            if(i%j===0){
                isPrime= false;
                break;
            }
        }
        if (isPrime){
            arr.push(i);
        }
    }return arr.length>0? arr:null;
}
console.log(primes(100,200));