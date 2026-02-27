let age = +prompt("Введите возраст:");

if (age > 0 && age <= 18) {
    alert("Вы еще молоды, Вам нужно учиться");
} else if (age > 18 && age <= 50) {
    alert("Вам нужно работать");
} else if (age > 50 && age <= 59) {
    alert("Вам скоро на пенсию");
} else if (age > 59 && age <= 100) {
    alert("Вы пенсионер");
} else {
    alert("Что-то пошло не так");
}


let a = +prompt("Число 1:");
let b = +prompt("Число 2:");
let c = +prompt("Число 3:");

if ((a > b && a < c) || (a < b && a > c)) {
    alert(a);
} else if ((b > a && b < c) || (b < a && b > c)) {
    alert(b);
} else {
    alert(c);
}


let time = +prompt("Введите время:");

switch (true) {
    case (time >= 0 && time <= 6):
        alert(time + " часа ночи");
        break;
    case (time >= 7 && time <= 10):
        alert(time + " часов утра");
        break;
    case (time >= 11 && time <= 17):
        alert((time - 12) + " часа дня");
        break;
    case (time >= 18 && time <= 23):
        alert((time - 12) + " часов вечера");
        break;
    default:
        alert("Ошибка");
}



