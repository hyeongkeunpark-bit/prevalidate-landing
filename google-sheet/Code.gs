/**
 * 사전신청 폼 → 이 구글시트에 행 추가하는 Apps Script.
 * (코드 수정 불필요 — 그대로 붙여넣고 배포만)
 *
 * 배포: Apps Script 편집기 > [배포] > [새 배포] > 유형 "웹 앱"
 *   - 실행 계정: 나
 *   - 액세스 권한: "모든 사용자"
 *   > 배포 > 웹 앱 URL 복사
 * 그 URL을 랜딩 프로젝트 .env 의 PUBLIC_SIGNUP_ENDPOINT 에 붙여넣기.
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['시각', '이름', '이메일/연락처', '메모', '출처']);
    }
    var p = (e && e.parameter) || {};
    sheet.appendRow([
      p.ts || new Date().toISOString(),
      p.name || '',
      p.contact || '',
      p.note || '',
      p.source || '',
    ]);
    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
