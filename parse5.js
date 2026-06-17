const fs = require('fs');
const html = fs.readFileSync('output.html', 'utf8');

const imgMatch = html.match(/<img[^>]*width="1600"[^>]*>/);
if(imgMatch) {
  const idx = html.indexOf(imgMatch[0]);
  console.log(html.substring(Math.max(0, idx - 500), idx + 300));
}
