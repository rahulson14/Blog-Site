const https = require('https');

https.get('https://reado-wbs.framer.website/blog/simple-strategies-to-improve-your-daily-focus', (resp) => {
  let data = '';

  // A chunk of data has been received.
  resp.on('data', (chunk) => {
    data += chunk;
  });

  // The whole response has been received. Print out the result.
  resp.on('end', () => {
    const fs = require('fs');
    fs.writeFileSync('output.html', data);
    console.log('Saved to output.html');
  });

}).on("error", (err) => {
  console.log("Error: " + err.message);
});
