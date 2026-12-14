function byId(id) { return document.getElementById(id); }

function showPath() {
  var windows = byId("os").value == "Windows";
  byId("path").textContent = windows ?
    "C:\\Windows\\System32\\drivers\\etc\\hosts" : "/etc/hosts";
}

// Адреса берутся из меню текущей страницы.
function findTopic() {
  var q = byId("query").value.trim().toLowerCase();
  var result = "";
  function match(id, words, title) {
    if (q && words.indexOf(q) >= 0) {
      var url = byId(id).getAttribute("href");
      result += '<a href="' + url + '">' + title + '</a><br>';
    }
  }
  match("home", "ос операционные системы карта сайта веб", "Карта сайта");
  match("win", "windows виндовс nt iis hosts браузер http сервер microsoft " +
       "internet explorer файл путь", "Windows и IIS");
  match("unix", "unix юникс apache hosts dns регистр файл путь сервер " +
       "каталог имя рисунок", "UNIX и Apache");
  match("quiz", "тест практика самопроверка знания", "Самопроверка");
  var labs = document.querySelectorAll(".labs a");
  for (var i = 0; i < labs.length; i++) {
    var link = labs[i];
    var num = link.querySelector("span").textContent;
    var words = ("лабораторная работа " + num + " лабораторная " + num.slice(2) +
                 " лаба " + num.slice(2) + " лр" + num.slice(2) +
                 " лр " + num.slice(2) + " " + link.getAttribute("data-words"));
    if (q && words.indexOf(q) >= 0) {
      result += '<a href="' + link.getAttribute("href") + '">' +
                link.textContent + '</a><br>';
    }
  }
  byId("found").innerHTML = result || (q ? "Тем не найдено." : "Введите слово.");
  return false;
}

function clearTest() {
  byId("score").textContent = "";
  for (var i = 1; i <= 3; i++) byId("tip" + i).textContent = "";
}

function checkTest() {
  var form = byId("test");
  var correct = 0;
  function verify(i, answer, explanation) {
    var ok = form.elements["q" + i].value == answer;
    if (ok) correct++;
    byId("tip" + i).textContent = (ok ? "Верно. " : "Ошибка. ") + explanation;
  }
  verify(1, "1", "Браузер получает ответ и показывает страницу.");
  verify(2, "0", "Путь /etc/hosts начинается от корня.");
  verify(3, "2", "Нужно сохранить регистр всех букв, включая расширение.");
  byId("score").textContent = "Правильных ответов — " + correct + " из 3.";
  return false;
}

if (byId("test")) byId("test").onchange = clearTest;
if (byId("os")) showPath();
