
// Big O(1)
function BigO1 (arr) {
  return arr[1]
}
// console.log(BigO1('a','b','c'))



// Big O(n)
function BigOn(arr){
  for(let i of arr){
    console.log(i)
  }
}
BigOn('a','b','c')


//--------------------------//
// Big O(n^2)
function BigOnSquare(arr){
    for(let i = 0; i <arr.length; i ++){      // arr.length = n
        for(let j = 0; j < arr.length; j++){  // arr.length = n
            console.log(arr[i], arr[j])
        }
    }
}
BigOnSquare('a','b','c')


// Big O(Log n)
function targetNumber(n){
    while(n>1){
        console.log(n)
        n = Math.floor(n/2)
    }
}
targetNumber(16)