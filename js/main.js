/* 頁面共用行為：報名按鈕連結 */
(function () {
  'use strict';
  var url = (window.SITE_CONFIG || {}).formUrl;
  var note = document.getElementById('formNote');
  document.querySelectorAll('[data-form]').forEach(function (a) {
    if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; }
  });
  if (url && note) note.textContent = '';
})();
