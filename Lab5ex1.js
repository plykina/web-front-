let array1 = [3, 3, 3];
let array2 = [-3, -3, -3];
let array3 = [-5, 11, 3, 0, -2];

function modifyArray(array){
    let modifiedArray = [];

    for(let i = 0; i < array.length; i++){
        if (array[i] > 0){
            modifiedArray[i] = array[i] - i
        } else if (array[i] < 0) {
            modifiedArray[i] = array[i] + i
        } else modifiedArray[i] = array[i]
    }

    return modifiedArray
}
console.log('[' + array2 + ']')
console.log('[' + modifyArray(array2) + ']')





