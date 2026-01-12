function twoSum(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      for (let k = i + 2; k < arr.length; k++) {
        if (arr[i] + arr[j] + arr[k] === target) {
          return [i, j, k]
        }
      }
    }
  }
  return []
}

let arr = [1, 2, 3, 4, 5, 6, 7]

console.log(twoSum(arr, 15))
