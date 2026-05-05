const https = require('https');
const url = 'https://www.bing.com/images/search?q=Playbit+365+logo';
https.get(url, (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    const regex = /\"murl\":\"(https?:\/\/[^\"]+\.(png|jpg|jpeg))\"/g;
    const urls = [];
    let match;
    while ((match = regex.exec(data)) !== null) {
      urls.push(match[1]);
      if (urls.length >= 10) break;
    }
    console.log(urls.join('\n'));
  });
}).on('error', (err) => {
  console.error('ERROR:', err.message);
});
