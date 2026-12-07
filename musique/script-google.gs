// The Last Deal · Choix des musiques
// À coller dans le Google Sheet : Extensions > Apps Script, puis Déployer > Nouveau déploiement > Application Web,
// « Exécuter en tant que : Moi », « Qui a accès : Tout le monde ».
function doPost(e) {
  var d = JSON.parse(e.postData.contents);
  var f = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var ligne = [new Date(), d.qui || "", d.tour || 1].concat(d.colonnes || []).concat([d.autre || ""]);
  var vals = f.getDataRange().getValues(), trouve = 0;
  for (var i = 1; i < vals.length; i++) {
    if (String(vals[i][1]).toLowerCase() == String(d.qui || "").toLowerCase() && String(vals[i][2]) == String(d.tour || 1)) { trouve = i + 1; break; }
  }
  if (trouve) f.getRange(trouve, 1, 1, ligne.length).setValues([ligne]); else f.appendRow(ligne);
  return ContentService.createTextOutput("ok");
}
function doGet() { return ContentService.createTextOutput("ok"); }
