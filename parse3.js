const fs = require('fs');
const html = fs.readFileSync('output.html', 'utf8');
const styles = html.match(/style="([^"]*)"/g);
if(styles) {
  const layoutStyles = styles.filter(s => s.includes('grid-template') || s.includes('max-width') || s.includes('gap'));
  console.log([...new Set(layoutStyles)].slice(0, 30).join('\n'));
}
