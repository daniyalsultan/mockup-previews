const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

const dirs = require('fs')
  .readdirSync(__dirname, { withFileTypes: true })
  .filter((d) => d.isDirectory() && !d.name.startsWith('.') && d.name !== 'node_modules')
  .map((d) => d.name)
  .sort();

for (const slug of dirs) {
  app.use(`/${slug}`, express.static(path.join(__dirname, slug)));
}

app.get('/', (req, res) => {
  res.send(
    `<!doctype html><html><body style="font-family:system-ui;padding:2rem">
      <h1>Mockup previews (internal)</h1>
      <ul>${dirs.map((s) => `<li><a href="/${s}/">${s}</a></li>`).join('')}</ul>
    </body></html>`
  );
});

app.listen(PORT, () => console.log(`listening on ${PORT}`));
