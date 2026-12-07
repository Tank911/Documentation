(function () {
  var btn = document.querySelector('.menu-btn');
  var sidebar = document.getElementById('sidebar');
  if (btn && sidebar) {
    btn.addEventListener('click', function () {
      var open = sidebar.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var input = document.getElementById('search-input');
  var list = document.getElementById('search-results');
  var docs = null;
  if (!input || !list) return;

  function load() {
    if (docs) return Promise.resolve(docs);
    return fetch(window.SEARCH_URL).then(function (r) { return r.json(); })
      .then(function (d) { docs = d; return d; })
      .catch(function () { docs = []; return docs; });
  }

  function render(items) {
    list.innerHTML = '';
    if (!items.length) {
      var li = document.createElement('li');
      li.style.padding = '.6rem .75rem';
      li.textContent = 'No results';
      list.appendChild(li);
    }
    items.forEach(function (d) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = d.url;
      a.textContent = d.title;
      var s = document.createElement('small');
      s.textContent = d.content.slice(0, 90) + '…';
      a.appendChild(s);
      li.appendChild(a);
      list.appendChild(li);
    });
    list.hidden = false;
  }

  input.addEventListener('input', function () {
    var q = input.value.trim().toLowerCase();
    if (q.length < 2) { list.hidden = true; return; }
    load().then(function (all) {
      var words = q.split(/\s+/);
      var hits = all.map(function (d) {
        var t = d.title.toLowerCase(), c = d.content.toLowerCase(), score = 0;
        for (var i = 0; i < words.length; i++) {
          if (t.indexOf(words[i]) > -1) score += 3;
          else if (c.indexOf(words[i]) > -1) score += 1;
          else return null;
        }
        return { d: d, score: score };
      }).filter(Boolean).sort(function (a, b) { return b.score - a.score; })
        .slice(0, 8).map(function (h) { return h.d; });
      render(hits);
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { list.hidden = true; input.blur(); }
    if (e.key === '/' && document.activeElement !== input) { e.preventDefault(); input.focus(); }
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.search')) list.hidden = true;
  });
})();
