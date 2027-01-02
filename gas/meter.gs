// 産地観測隊メーター：地図が開かれた回数だけを数える。名前・メール・だれが開いたかは受け取らず、残さない
// doPost … 1回ふやして、いまの数を返す ／ doGet … ふやさずに、いまの数を返す
var PER_MIN = 60; // 1分にこれより多い分は数えない（いたずら対策）
function doGet() { return out_(read_(PropertiesService.getScriptProperties(), now_())); }
function doPost() {
  var p = PropertiesService.getScriptProperties(), t = now_(), lock = LockService.getScriptLock();
  if (!lock.tryLock(8000)) return out_(read_(p, t));
  try {
    var r = read_(p, t), m = (p.getProperty('min') || '').split('|'), c = m[0] === t.min ? +m[1] : 0;
    if (c < PER_MIN) { r.total++; r.today++; p.setProperties({ total: String(r.total), day: t.day + '|' + r.today, min: t.min + '|' + (c + 1) }); }
    return out_(r);
  } finally { lock.releaseLock(); }
}
function read_(p, t) { var d = (p.getProperty('day') || '').split('|'); return { total: +(p.getProperty('total') || 0), today: d[0] === t.day ? +d[1] : 0 }; }
function now_() { var d = new Date(); return { day: Utilities.formatDate(d, 'Asia/Tokyo', 'yyyy-MM-dd'), min: Utilities.formatDate(d, 'Asia/Tokyo', 'yyyy-MM-dd HH:mm') }; }
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
