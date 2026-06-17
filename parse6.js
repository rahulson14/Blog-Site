const fs = require('fs');
const html = fs.readFileSync('output.html', 'utf8');

// The class for Content is framer-19olr67. Let's find its CSS.
const styles = html.match(/\.framer-19olr67\{[^\}]*\}/g);
if(styles) console.log('19olr67:', styles.join('\n'));

// Let's find .framer-smoxqw (Left)
const styles2 = html.match(/\.framer-smoxqw\{[^\}]*\}/g);
if(styles2) console.log('smoxqw:', styles2.join('\n'));
