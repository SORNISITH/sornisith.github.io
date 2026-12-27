// Signs the list of official websites, and checks it.
//   node sign.mjs sign KEY.pem     writes the signature into official.js
//   node sign.mjs verify           checks this folder and the live file
import { createPrivateKey, createPublicKey, sign, verify } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const official = ['', 'nz-modules/', 'layout-demo/', 'layout-editor/', 'support-me/'].map(name => (process.env.HOME_URL ?? 'https://sornisith.github.io/') + name);
const file = new URL('official.js', import.meta.url), signer = createPublicKey(readFileSync(new URL('signer.pub', import.meta.url)));
const der = key => key.export({ type: 'spki', format: 'der' }).toString('base64');

function check(source, name) {
  const { text, signature, key } = JSON.parse(source.split('\n')[0].slice('const signed = '.length, -1));
  if (key !== der(signer) || !verify('sha256', Buffer.from(text), { key: signer, dsaEncoding: 'ieee-p1363' }, Buffer.from(signature, 'base64'))) throw new Error(name + ': the signature is wrong');
  console.log(`ok: ${name}, signed on ${JSON.parse(text).date}\n  ${JSON.parse(text).official.join('\n  ')}`);
}

const [command, keyFile] = process.argv.slice(2);
if (command === 'sign' && keyFile) {
  const key = createPrivateKey(readFileSync(keyFile));
  if (der(createPublicKey(key)) !== der(signer)) throw new Error('this key does not belong to signer.pub');
  const text = JSON.stringify({ kind: 'official websites', official, date: new Date().toISOString().slice(0, 10) });
  const signature = sign('sha256', Buffer.from(text), { key, dsaEncoding: 'ieee-p1363' }).toString('base64');
  const code = readFileSync(file, 'utf8').split('\n').slice(1).join('\n');
  writeFileSync(file, `const signed = ${JSON.stringify({ text, signature, key: der(signer) })};\n${code}`);
  check(readFileSync(file, 'utf8'), 'official.js');
} else if (command === 'verify') {
  const local = readFileSync(file, 'utf8'), live = await (await fetch(official[0] + 'official.js', { cache: 'no-store' })).text();
  check(local, 'official.js');
  check(live, official[0] + 'official.js');
  if (live !== local) throw new Error('the live file is not the file of this folder');
} else throw new Error('use: node sign.mjs sign KEY.pem, or node sign.mjs verify');
