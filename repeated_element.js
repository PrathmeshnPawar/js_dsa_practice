function mostRepeatedElement(arr) {
  maxCount = 0
  mostRepeated = arr[0]
  for (let i = 0; i < arr.length; i++) {
    let count = 1
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j]) {
        count++
      }

      if (count > maxCount) {
        maxCount = count
        mostRepeated = arr[i]
      }
    }
  }
  return mostRepeated
}

let arr = [1, 2, 3, 4, 1, 4, 2, 4]
console.log(mostRepeatedElement(arr))
