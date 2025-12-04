// Consegna:
// Scrivi un programma che stampi i numeri da 1 a 100,
for (let i=0; i<=100; i++){

    // i = 7
    if ( i % 3 === 0  && i % 5 === 0) {
        console.log("FizzBuzz");
    }
    else if ( i % 3 === 0) {
        console.log("Fizz");
    }
    else if ( i % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(i)
    }
}

 


// ma per i multipli di 3 stampi “Fizz” al posto del numero
/*    if ( i % 3 === 0 && i % 5 !==0) {
        console.log("Fizz");
    }
// e per i multipli di 5 stampi Buzz.
    else if ( i % 5 === 0 && i % 3 !==0){
        console.log("Buzz");
    }
// Per i numeri che sono sia multipli di 3 che di 5 stampi FizzBuzz.
    else if ( i % 3 === 0 && i % 5 ===0){
        console.log("FizzBuzz");
    }
    else{
        console.log(i);
    }
}*/


