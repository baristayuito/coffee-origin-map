/** @OnlyCurrentDoc */
// 要望の掲示板。送られた文をこの表に足し、すぐに公開ページへ返す。「隠す」に印を付けた行は出さない
// 残すのは 日時・文・呼び名 だけ。メール・端末・だれが書いたかは受け取らない
var HEAD = ['日時', 'ほしい機能', '呼び名', '状態', '研究所からの返事', '隠す'], STATE = ['検討中', '作っています', 'できました'];
var PER_MIN = 5, PER_DAY = 100, SHOW = 50, TZ = 'Asia/Tokyo';
var BAD = /死ね|殺す|殺し|ぶっ殺|キモい|キモイ|うざい|ウザい|バカ(?![ンロラ])|ばか(?![りす])|馬鹿|アホ(?!ウ)|クズ|ゴミ野郎|セックス|エロい|エロ動画|レイプ|副業|稼げ|\bfuck|\bshit\b|\bporn|casino|カジノ/i;
function doGet() { return out_({ ok: true, list: list_(sheet_()) }); }
function doPost(e) {
  var d; try { d = JSON.parse(e.postData.contents); } catch (x) { return out_({ ok: false, msg: '送れませんでした。もう一度お試しください。' }); }
  var t = clean_(d && d.t), n = clean_(d && d.n), msg = d && d.w ? '送れませんでした。' : check_(t, n);
  if (msg) return out_({ ok: false, msg: msg });
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(8000)) return out_({ ok: false, msg: 'いま混み合っています。少し待ってからお試しください。' });
  try {
    var s = sheet_(), now = new Date(), v = rows_(s), m = 0, day = 0, f = function (x, p) { return Utilities.formatDate(x, TZ, p); };
    for (var i = 0; i < v.length; i++) {
      if (!(v[i][0] instanceof Date)) continue;
      if (now - v[i][0] < 60000) m++;
      if (f(v[i][0], 'yyyy-MM-dd') === f(now, 'yyyy-MM-dd')) day++;
      if (String(v[i][1]) === t) return out_({ ok: false, msg: '同じ内容が、もう届いています。' });
    }
    if (m >= PER_MIN || day >= PER_DAY) return out_({ ok: false, msg: 'いま書き込みが続いています。時間をおいてお試しください。' });
    // 先頭の ' は、式（=で始まる文）として動かないようにするため
    s.getRange(v.length + 2, 1, 1, 6).setValues([[now, "'" + t, n ? "'" + n : '', '', '', false]]);
    SpreadsheetApp.flush();
    return out_({ ok: true, list: list_(s) });
  } finally { lock.releaseLock(); }
}
function clean_(x) { return typeof x === 'string' ? x.slice(0, 1000).replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]+/g, ' ').replace(/\s+/g, ' ').trim() : ''; }
function check_(t, n) {
  var a = (t + ' ' + n).normalize('NFKC');
  if (t.length < 4) return 'ほしい機能を4字以上で書いてください。';
  if (t.length > 200) return '200字までで書いてください。';
  if (n.length > 20) return '呼び名は20字までで書いてください。';
  if (/https?:|www\.|[a-z0-9-]+\.(com|net|org|jp|io|me|ly|gg|xyz|info|shop|site|link|app|co)\b/i.test(a)) return 'リンクは載せられません。文だけで書いてください。';
  if (/\S+@\S+/.test(a)) return 'メールアドレスは載せられません。';
  if (/\d[\d\-() ]{8,}\d/.test(a)) return '電話番号のような数字は載せられません。';
  if (BAD.test(a)) return '載せられない言葉が入っています。言いかえてください。';
  return '';
}
function sheet_() {
  var s = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (s.getRange(1, 1).getValue() !== HEAD[0]) {
    s.getRange(1, 1, 1, 6).setValues([HEAD]).setFontWeight('bold'); s.setFrozenRows(1); s.setColumnWidth(2, 420); s.setColumnWidth(5, 320);
    s.getRange('A2:A').setNumberFormat('yyyy/mm/dd hh:mm'); s.getRange('B2:B').setWrap(true);
    s.getRange('D2:D500').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATE, true).build());
    s.getRange('F2:F500').setDataValidation(SpreadsheetApp.newDataValidation().requireCheckbox().build());
  }
  return s;
}
function rows_(s) { var v = s.getDataRange().getValues().slice(1); while (v.length && !v[v.length - 1][1]) v.pop(); return v; }
function list_(s) {
  return rows_(s).filter(function (r) { return r[1] && r[5] !== true; }).slice(-SHOW).reverse().map(function (r) {
    return { d: r[0] instanceof Date ? Utilities.formatDate(r[0], TZ, 'yyyy-MM-dd') : '', t: String(r[1]), n: String(r[2] || ''), s: STATE.indexOf(r[3]) < 0 ? '' : r[3], r: String(r[4] || '') };
  });
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
