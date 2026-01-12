function findDuplicateNumber(arr) {
  let duplicates = []
  let k = 0

  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] === arr[i]) {
        let exist = false
        for (let l = 0; l < duplicates.length; l++) {
          if (duplicates[l] === arr[i]) {
            exist = true
            break
          }
        }

        if (!exist) {
          duplicates[k] = arr[i]
          k++
        }
      }
    }
  }
  return duplicates
}
const numbers = [1, 2, 3, 4, 2, 7, 8, 8, 3]
const result = findDuplicateNumber(numbers)

console.log('Original Array:', numbers)
console.log('Duplicate Elements:', result)
