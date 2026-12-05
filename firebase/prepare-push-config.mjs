// Run after entering the PUBLIC Firebase web config; never supply a service key.
import {readFile,writeFile} from 'node:fs/promises';
const source=new URL('../guide/firebase-config.js',import.meta.url);
const config=await import('data:text/javascript;base64,'+Buffer.from(await readFile(source,'utf8')).toString('base64'));
const output='// Generated from firebase-config.js; public web-app identifiers only.\nself.HANSTRIP_FIREBASE_CONFIG = '+JSON.stringify(config.firebaseConfig,null,2)+';\nself.HANSTRIP_FIREBASE_SDK_VERSION = '+JSON.stringify(config.firebaseSdkVersion)+';\n';
await writeFile(new URL('../guide/firebase-push-config.js',import.meta.url),output);
console.log(config.firebaseConfig?'Push config generated. Deploy rules/functions before enabling alerts.':'Push remains unconfigured. No Firebase project credentials supplied.');
