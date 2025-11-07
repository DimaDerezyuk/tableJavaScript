function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const rows = 10, cols = 10;
let arr = [];

for (let i = 0; i < rows; i++) {
   arr[i] = [];
   for (let m = 0; m < cols; m++) { 
    arr[i][m] = Math.floor(Math.random() * 10) + 1;
   } 
  }

document.write("<table border='1' cellspacing='0' cellpadding='5'>");

for (let i = 0; i < rows; i++) {
  document.write("<tr>");
  let sum = 0;
  let minimym = 10;
  let maximym = 1;

  for (let j = 0; j < cols; j++) {
    let num = arr[i][j];
    document.write("<td>" + num + "</td>");
    sum += num;
    if (num < minimym) minimym = num;
    if (num > maximym) maximym = num;
  }

  let avg = (sum / cols).toFixed(2);
  document.write("<td>min: " + minimym + "</td><td>max: " + maximym + "</td><td>avg: " + avg + "</td>");
  document.write("</tr>");
}

document.write("</table>");