// 9qu1.com のゲームの「開かれた回数」「遊ばれた回数」を数える。
// 送るのはゲームの名前と種類（view / play）だけ。Cookie も端末の番号も使わない。
(function () {
  var test = !!window.__kazoeTest; // 確かめ用（本当の数に入れない）
  if (location.hostname !== '9qu1.com' || (navigator.webdriver && !test)) return;
  var g = test ? 'test' : location.pathname.split('/')[1];
  var queue = (window.kazoe && window.kazoe.q) || [];
  function send(k) {
    try {
      fetch('https://kazoe.nakamido.workers.dev/c', { method: 'POST', body: JSON.stringify({ g: g, k: k }), keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer', headers: { 'content-type': 'text/plain' } }).catch(function () {});
    } catch (e) { /* 数えられなくてもゲームはそのまま */ }
  }
  // kazoe('play') … 毎回数える ／ kazoe('play', '名前') … 同じタブでは1回だけ（読みなおしで二重にしない）
  function kazoe(k, once) {
    if (once) {
      var key = 'kazoe:' + g + ':' + once;
      try { if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key, '1'); } catch (e) { if (kazoe[key]) return; kazoe[key] = 1; }
    }
    send(k);
  }
  window.kazoe = kazoe;
  function start() { send('view'); for (var i = 0; i < queue.length; i++) kazoe.apply(null, queue[i]); }
  if (document.prerendering) document.addEventListener('prerenderingchange', start, { once: true }); else start();
})();
