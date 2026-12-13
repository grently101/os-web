// Поиск по заголовку и ключевым словам единственной статьи.
function searchPost() {
  var word = document.getElementById("query").value.trim().toLowerCase();
  var keys = "структура html-документа заголовок title head body " +
      "веб-страница теги пример разметки привет мир абзац " +
      "служебная часть содержимое страницы";
  var result = document.getElementById("result");
  if (word == "") {
    result.innerHTML = "Введите слово.";
  } else if (keys.indexOf(word) >= 0) {
    result.innerHTML =
        '<a href="article.html">Структура HTML-документа</a>';
  } else {
    result.innerHTML = "Записей не найдено.";
  }
  return false;
}
