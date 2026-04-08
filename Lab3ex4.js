let num = 102
let number = Math.floor(num/10)
let mas = ["["]

if (num==100){
    console.log('100% Completed')
}
else if (num<0 || num>100){
    console.log('Error')
}
else{
    for (let i = 0; i< 10; i++){
        if (i < number){
            mas.push("#")
        }
        else{
            mas.push("-")
        }
    }

    mas.push("]")
    console.log(mas.join("") + " " + num + "%")
}

