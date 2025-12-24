// Напишите функцию, которая находит самую длинную строку общего префикса среди массива строк.
//  Если общего префикса нет, то вернуть пустую строку “”.
// Префикс - это сочетание из минимум 2-ух букв 

// Ввод: strs = ["цветок","поток","хлопок"]
// Вывод: "ок"

// Ввод: strs = ["собака","гоночная машина","машина"]
// Вывод: ""


// Чуток не понял почему в названии написано префикс а на деле это просто подстрока по идее, так что буду искать подстроку

// беру самую короткую строку(потому что в ней меньше всего подстрок поэтому надо у нее их искать), 
// перебирает все её подстроки от самых длинных к длине 2 и возвращает первую подстроку которая встречается во всех строках 
// (если такой нет возвращает "").
function longestCommonSubstring(strs) {
  let shortest = strs[0];
  for (const s of strs) {
    if (s.length < shortest.length) shortest = s;
  }

  // длина подстроки: от максимальной к 2
  for (let len = shortest.length; len >= 2; len--) {
    // индекс начала подстроки
    for (let start = 0; start <= shortest.length - len; start++) {
      let substring = shortest.slice(start, start + len);

      // есть ли substring во всех строках
      let isInStrings = true;
      for (let s of strs) {
        if (!s.includes(substring)) {
          isInStrings = false;
          break;
        }
      }

      if (isInStrings) return substring;
    }
  }

  return "";
}

console.log(longestCommonSubstring(["цветок", "поток", "хлопок"])); // "ок"
console.log(longestCommonSubstring(["собака", "гоночная машина", "машина"])); // ""
