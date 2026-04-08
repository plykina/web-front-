let gender = 'MAN'
let name ='SMith'

let firstLetter = name[0]
let newName = name.slice(1)

if(gender.toLowerCase() === 'man'){
    console.log(`Dear Mr. ` + firstLetter.toUpperCase() + newName.toLowerCase())
}
else{
    console.log(`Dear Mrs. ` + firstLetter.toUpperCase() + newName.toLowerCase())
}
