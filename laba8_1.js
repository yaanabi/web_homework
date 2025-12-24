// Написать функцию pickPropArray,
//  которая принимает 2 аргумента - массив с объектами и свойство объекта. 
// На выходе должен получиться массив со значениями объектов по заданному свойству,
//  если такое свойство есть в этом объекте



// буду проходить по массиву объектов,
// брать у каждого значение по ключу prop и добавлять его в результат 
// только если оно не undefined (то есть свойство есть), пропуская остальные
function pickPropArray(arr, prop) {
  let result = [];

  for (let obj of arr) {
    // значение свойства
    let value = obj[prop];

    // если свойства нет будет undefined -> пропускаем
    if (value !== undefined) {
      result.push(value);
    }
  }

  return result;
}


const students = [
   { name: 'Павел', age: 20 },
   { name: 'Иван', age: 20 },
   { name: 'Эдем', age: 20 },
   { name: 'Денис', age: 20 },
   { name: 'Виктория', age: 20 },
   { age: 40 },
]

const result = pickPropArray(students, 'name')

console.log(result) 


// [ 'Павел', 'Иван', 'Эдем', 'Денис', 'Виктория' ]
