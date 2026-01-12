function palindrome(str) {
  let i = 0
  let j = str.length - 1
  while (i < j) {
    if (str[i] !== str[j]) {
      return 'not palindrome'
    }
    i++
    j--
  }
  return 'palindrome'
}

console.log(palindrome('mom'))
console.log(palindrome('hello'))
