const prompt = require('prompt-sync')()
const temp = Number(prompt('Horario atual de Brasília: '))
const ftemp = temp + 5

if( ftemp >= 24 ){
   console.log('Horário na França: ' + (ftemp - 24) + 'H')
}
 else{
    console.log("Horário na França: " + ftemp + 'H')
 }