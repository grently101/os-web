function ask(question, sample, isName) {
  var s;
  do {
    s = prompt(question, sample);
    if (s == null) return null;
    s = s.trim();
    if (isName && s == "") alert("Введите корректное ФИО");
  } while (s == "");
  return s;
}

function two(n) {
  if (n < 10) return "0" + n;
  return String(n);
}

function showDate(d) {
  return two(d.getDate()) + "." + two(d.getMonth() + 1) +
         "." + d.getFullYear();
}

function weekday(d) {
  switch (d.getDay()) {
    case 0: return "воскресенье";
    case 1: return "понедельник";
    case 2: return "вторник";
    case 3: return "среда";
    case 4: return "четверг";
    case 5: return "пятница";
    case 6: return "суббота";
  }
}

// Число календарных дней считаем без поправки на местный часовой пояс.
function dayNumber(d) {
  return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000;
}

function ending(n, one, few, many) {
  if (n % 100 >= 11 && n % 100 <= 14) return many;
  if (n % 10 == 1) return one;
  if (n % 10 >= 2 && n % 10 <= 4) return few;
  return many;
}

function student() {
  var last = ask("Фамилия", "", true);
  if (last == null) return;
  var first = ask("Имя", "", true);
  if (first == null) return;
  var middle = ask("Отчество", "", true);
  if (middle == null) return;
  var sex = ask("Пол (м или ж)", "м");
  if (sex == null) return;
  sex = sex.toLowerCase();
  if (sex != "м" && sex != "ж") {
    alert("Укажите м или ж.");
    return;
  }
  var group = ask("Группа", "АСУ-25");
  if (group == null) return;
  var date = ask("Дата рождения в формате ДД.ММ.ГГГГ", "");
  if (date == null) return;
  var birth = new Date(Number(date.substring(6)),
      Number(date.substring(3, 5)) - 1, Number(date.substring(0, 2)));
  if (showDate(birth) != date || birth > new Date()) {
    alert("Проверьте дату рождения. Пример записи — 01.09.2007.");
    return;
  }
  var time = ask("Начало сегодняшней пары в формате ЧЧ:ММ", "08:00");
  if (time == null) return;
  var h = Number(time.substring(0, 2));
  var m = Number(time.substring(3));
  if (isNaN(h + m) || h > 23 || m > 59 || two(h) + ":" + two(m) != time) {
    alert("Проверьте время начала пары.");
    return;
  }
  var now = new Date();
  var start = new Date(now.getTime());
  start.setHours(h, m, 0, 0);
  var minutes = Math.floor((now.getTime() - start.getTime()) / 60000);
  var days = dayNumber(now) - dayNumber(birth);
  var name = last + " " + first.charAt(0) + ". " + middle.charAt(0) + ".";
  var who = "студент", born = "родился", lived = "прожил";
  if (sex == "ж") {
    who = "студентка";
    born = "родилась";
    lived = "прожила";
  }
  document.getElementById("data").textContent =
      last + " " + first + " " + middle + ", пол — " + sex +
      ", дата рождения — " + date + ", группа — " + group +
      ". Начало пары в " + time + ".";
  var phrase = "Я, " + who + " группы " + group + " " + name + ", " +
      born + " " + date + ", это был день недели — " + weekday(birth) +
      ". На сегодня " + showDate(now) + " я " + lived + " " + days;
  phrase += ending(days, " день", " дня", " дней");
  if (minutes >= 0) {
    phrase += ", и с начала пары " +
        ending(minutes, "прошла ", "прошло ", "прошло ") + minutes +
        ending(minutes, " минута.", " минуты.", " минут.");
  } else {
    phrase += ". Сегодняшняя пара ещё не началась.";
  }
  document.getElementById("phrase").textContent = phrase;
  series();
}
// Вычисление ряда без массивов, от k = 0 до k = n включительно.
function series() {
  var value = ask("Введите действительное число x", "1");
  if (value == null) return;
  var x = Number(value.replace(",", "."));
  var index = ask("Введите целое n от 0 до 1000", "10");
  if (index == null) return;
  var n = Number(index);
  if (!isFinite(x) || !isFinite(n) || n < 0 || n > 1000 ||
      n != Math.floor(n)) {
    alert("Проверьте x и n. Номер n должен быть целым от 0 до 1000.");
    return;
  }
  var exact = Math.exp(x);
  var term = 1, sum = 0;
  var rows = "<table><tr><th>k</th><th>x<sup>k</sup>/k!</th>" +
             "<th>Частичная сумма</th><th>Погрешность</th></tr>";
  for (var k = 0; k <= n; k++) {
    if (k > 0) term = term * (x / k);
    sum += term;
    if (!isFinite(sum) || !isFinite(exact)) {
      alert("Переполнение. Уменьшите модуль x.");
      return;
    }
    rows += "<tr><td>" + k + "</td><td>" + term + "</td><td>" +
            sum + "</td><td>" + Math.abs(exact - sum) + "</td></tr>";
  }
  document.getElementById("answer").innerHTML =
      "x = " + x + ", n = " + n + "<br>Сумма ряда = " + sum +
      "<br>Math.exp(x) = " + exact +
      "<br>Абсолютная погрешность = " + Math.abs(exact - sum);
  document.getElementById("steps").innerHTML = rows + "</table>";
}
