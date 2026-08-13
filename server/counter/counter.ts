// Актуальное состояние в виде переменной

let counter = 0

// Метод получения и изменения состояния
export function getCounter() {
  return counter
}

export function incrementCounter() {
  return ++counter
}

export function decrementCounter() {
  return --counter
}
