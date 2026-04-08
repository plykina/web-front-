function min(a, b) {
    const numbers = [];

    for (let i = 0; i < arguments.length; i++) {
        const arg = arguments[i];

        if (Array.isArray(arg)) {
            for (const item of arg) {
                if (typeof item === 'number' && !isNaN(item)) {
                    numbers.push(item);
                }
            }
        } else if (typeof arg === 'number' && !isNaN(arg)) {
            numbers.push(arg);
        }
    }

    if (numbers.length === 0) return undefined;

    let result = numbers[0];
    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] < result) result = numbers[i];
    }
    return result;
}

console.log(min(100, 1));           
console.log(min(1, 100));          
console.log(min(4, 3, 2, 1));       
console.log(min(100, [1, 2, 3]));   
console.log(min([1, 2, 3], 100));  
console.log(min(1));               
console.log(min(undefined, 1));    
console.log(min(NaN, null, undefined, 1)); 
