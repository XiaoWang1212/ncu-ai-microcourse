/* 頁面共用行為：報名按鈕與聯絡信箱 */
(function () {
  'use strict';
  var cfg = window.SITE_CONFIG || {};
  var url = cfg.formUrl;
  if (url) {
    document.querySelectorAll('[data-form]').forEach(function (a) {
      a.href = url; a.target = '_blank'; a.rel = 'noopener';
      a.textContent = '立即報名';
    });
    document.querySelectorAll('[data-form-hint]').forEach(function (el) { el.hidden = true; });
  }
  var mail = cfg.contactEmail;
  if (mail) {
    document.querySelectorAll('[data-contact]').forEach(function (el) {
      var a = document.createElement('a');
      a.href = 'mailto:' + mail; a.textContent = mail;
      el.replaceChildren(a);
    });
  }
})();
