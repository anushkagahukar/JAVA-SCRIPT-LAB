
function reverseString() {
  let input = document.getElementById("reverseInput").value;
  if (input === "") {
    document.getElementById("reverseResult").innerHTML = "Please enter a string!";
    return;
  }
  let reversed = input.split("").reverse().join("");
  document.getElementById("reverseResult").innerHTML = "Reversed String: " + reversed;
}


function countVowels() {
  let text = document.getElementById("vowelInput").value;
  if (text === "") {
    document.getElementById("vowelResult").innerHTML = "Please enter a paragraph!";
    return;
  }
  let matches = text.match(/[aeiouAEIOU]/g);
  let count = matches ? matches.length : 0;
  document.getElementById("vowelResult").innerHTML = "Total Vowels: " + count;
}
