function truncateString(text, digit) {
  if (text.length > digit) {
    return `${text.slice(0, digit)}...`;
  } else {
    return text;
  }
}

let result = truncateString('A-tisket a-tasket A green and yellow basket', 8);
console.log(result);
