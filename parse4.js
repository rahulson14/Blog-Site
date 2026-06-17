const fs = require('fs');
const html = fs.readFileSync('output.html', 'utf8');

// The framer layout uses flexbox or grid. Let's find flex-direction: row with children.
const matches = html.match(/class=\"([^\"]*)\"[^>]*style=\"([^\"]*width:1460px[^\"]*)\"/g);
if(matches) console.log(matches.join('\n'));

// Let's find any element with width:1200px
const matches2 = html.match(/style=\"[^\"]*width:1200px[^\"]*\"/g);
if(matches2) console.log('Found 1200px width:', matches2.length);

// Let's look for gap:130px
const matches3 = html.match(/style=\"[^\"]*gap:130px[^\"]*\"/g);
if(matches3) console.log('Found gap 130px:', matches3.length);

const matches4 = html.match(/style=\"[^\"]*gap:100px[^\"]*\"/g);
if(matches4) console.log('Found gap 100px:', matches4.length);

const matches5 = html.match(/style=\"[^\"]*gap:120px[^\"]*\"/g);
if(matches5) console.log('Found gap 120px:', matches5.length);

const matches6 = html.match(/style=\"[^\"]*gap:80px[^\"]*\"/g);
if(matches6) console.log('Found gap 80px:', matches6.length);

const matches7 = html.match(/style=\"[^\"]*gap:60px[^\"]*\"/g);
if(matches7) console.log('Found gap 60px:', matches7.length);

const matches8 = html.match(/style=\"[^\"]*grid-template-columns[^\"]*\"/g);
if(matches8) console.log('grid-template-columns:', matches8[0]);
