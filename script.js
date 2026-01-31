let array = [];

while (true) {
  let user = prompt("enter one word you want");

  if (user == "stop") {
    break;
  }

  if (user.startsWith("add ")) {
    let show = user.slice(4);
    array.push(show);
  } else if (user.startsWith("del ")) {
    let show2 = user.slice(4);
    let box = array.indexOf(show2);

    if (box !== -1) {
      array.splice(box, 1);
    }
  }
}

console.log("result", array);
