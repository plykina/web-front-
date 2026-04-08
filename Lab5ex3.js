let array1 = [[1,2,3], [4,5,6], [7,8,9]]
let array2 = [[9,8,7], [6,5,4], [3,2,1]]

for (const i in array1) {
    if (!Object.hasOwn(array1, i)) continue;
    
    console.log(array1[i])
}
console.log()

for (const i in sortArrayMain(array1)) {
    if (!Object.hasOwn(sortArrayMain(array1), i)) continue;
    
    console.log(sortArrayMain(array1)[i])
    
}

function sortArrayASC(array){
    let length = array.length;
    while(length != 0){
        let max_index = 0;
        for(let i = 1; i < length; i++) {
            if(array[i-1] > array[i]){
                let temp = array[i-1]
                array[i-1] = array[i]
                array[i] = temp

                max_index = i
            }
        }
        length = max_index
    }

}

function sortArrayMain(array){
    for(let i = 0; i < array.length; i++){
        if(i % 2 == 0){
            sortArrayASC(array[i])
            array[i] = array[i].reverse()
        } else {
            sortArrayASC(array[i])
        }
    }
    return array
}