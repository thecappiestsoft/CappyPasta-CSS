// Pomocnicze funkcje kursu Bootstrap: dokument z dołączonym Bootstrapem 5.3 (CDN zamieniany w podglądzie na kopię lokalną)
var BSCSS = '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">';
var BSJS = '<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>';
function BS(body, o) {
  o = o || {};
  return DOC(body + (o.js ? '\n' + BSJS : ''), { title: o.title || 'Kapi', head: '<meta name="viewport" content="width=device-width, initial-scale=1">\n' + BSCSS + (o.css ? '\n<style>' + o.css + '</style>' : '') });
}
var BW = [375, 800, 1200];
// M – jak w kursie CSS: kolory rgb() na nazwy / kolory Bootstrapa
var BSC = { 'rgb(13, 110, 253)': 'primary', 'rgb(108, 117, 125)': 'secondary', 'rgb(25, 135, 84)': 'success', 'rgb(220, 53, 69)': 'danger', 'rgb(255, 193, 7)': 'warning', 'rgb(13, 202, 240)': 'info', 'rgb(248, 249, 250)': 'light', 'rgb(33, 37, 41)': 'dark', 'rgb(255, 255, 255)': 'white', 'rgb(0, 0, 0)': 'black' };
var M = s => String(s).replace(/(^|;|\n)[a-z-]+=/g, '$1').replace(/rgba?\([^)]*\)/g, c => BSC[c] || c);
