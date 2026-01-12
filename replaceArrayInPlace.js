function reverseString(arr) {
  let reversed = ''
  for (let i = arr.length - 1; i >= 0; i--) {
    reversed += arr[i]
  }

  return reversed
}

const original = 'Prathamesh'
console.log('Original:', original)
console.log('Reversed:', reverseString(original))
