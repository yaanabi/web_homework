// Напишите функцию spinWords,
//  которая принимает строку из одного или нескольких слов и возвращает ту же строку,
//  но с перевернутыми словами из пяти или более букв.


// Разбиваю строку на слова, переворачивает те слова, у которых длина 5 или больше,
// потом собирает слова обратно в одну строку слова через пробел
function spinWords(str) {
  return str
    .split(' ')
    .map(word => {
      if (word.length >= 5) {
        return word.split('').reverse().join('');
      }
      return word;
    })
    .join(' ');
}


const result1 = spinWords( "Привет от Legacy" )
console.log(result1) // тевирП от ycageL

const result2 = spinWords( "This is a test" )
console.log(result2) // This is a test