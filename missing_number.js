function missingnumber(arr) {
  const n = arr.length + 1
  const expectedsum = (n * (n + 1)) / 2
  const actualsum = arr.reduce((sum, num) => sum + num, 0)
  const missingnumber = expectedsum - actualsum
  return missingnumber
}
console.log(missingnumber([1, 2, 4, 5]))

function xorMissingNumber(arr) {
  xor = 0
  // let n =
  for (let i = 1; i <= arr.length + 1; i++) {
    xor ^= i
  }

  for (let num of arr) {
    xor ^= num
  }

  return xor
}

console.log(xorMissingNumber([1, 2, 3, 5]))
