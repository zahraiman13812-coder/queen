import {existsSync,readFileSync,mkdirSync,writeFileSync} from 'node:fs';
import {join,basename} from 'node:path';
import {inflateRawSync} from 'node:zlib';
import {spawnSync} from 'node:child_process';
const names=['Thin','ExtraLight','Light','Regular','Medium','SemiBold','Bold','ExtraBold','Black'].map(x=>`Vazirmatn-${x}.woff2`);
const dest='public/fonts/VazirMatn';
const previous='public/images/fonts/VazirMatn';
const fontCss='src/app/queen-fonts.css';
mkdirSync('src/app',{recursive:true});
const emitCss=()=>writeFileSync(fontCss,names.map((name,i)=>`@font-face{font-family:Vazirmatn;src:url("/fonts/VazirMatn/${name}") format("woff2");font-weight:${(i+1)*100};font-style:normal;font-display:swap}`).join('\n')+'\n');
const fallback=()=>writeFileSync(fontCss,'/* No local font files; use Tahoma/Arial fallback. */\n');
const validFont=(dir,name)=>{const path=join(dir,name);return existsSync(path)&&readFileSync(path).subarray(0,4).toString()==='wOF2';};
if(names.every(n=>validFont(dest,n))&&!process.argv[2]){emitCss();console.log('Vazirmatn: all 9 fonts present.');process.exit(0)}
if(!process.argv[2]&&names.every(n=>validFont(previous,n))){mkdirSync(dest,{recursive:true});for(const name of names)writeFileSync(join(dest,name),readFileSync(join(previous,name)));emitCss();console.log('Vazirmatn: copied 9 existing webfonts from '+previous);process.exit(0)}
const source=process.argv[2]||['VazirMatn(1).zip','VazirMatn.zip'].find(existsSync);
if(!source){
 // Recover only from the user's own Git history. Do not fetch or download fonts.
 // Binary stdout is deliberately not decoded to a string (Windows-safe).
 for(const ref of ['HEAD','origin/main','main','0819a41^','HEAD^']){
  const recovered=names.map(name=>{
   if(validFont(dest,name))return readFileSync(join(dest,name));
   const result=spawnSync('git',['show',`${ref}:${dest}/${name}`],{windowsHide:true,maxBuffer:2*1024*1024});
   return result.status===0&&Buffer.isBuffer(result.stdout)&&result.stdout.subarray(0,4).toString()==='wOF2'?result.stdout:null;
  });
  if(recovered.every(Boolean)){
   mkdirSync(dest,{recursive:true});
   for(let i=0;i<names.length;i++)if(!validFont(dest,names[i]))writeFileSync(join(dest,names[i]),recovered[i]);
   emitCss();console.log('Vazirmatn: restored all 9 local webfonts from Git.');process.exit(0);
  }
 }
 fallback();console.log('Optional Vazirmatn fonts absent: using Tahoma/Arial. To restore, run npm run setup:fonts -- /path/to/original.zip');process.exit(0);
}
const zip=readFileSync(source);let end=zip.length-22;while(end>=Math.max(0,zip.length-65557)&&zip.readUInt32LE(end)!==0x06054b50)end--;if(end<0||zip.readUInt32LE(end)!==0x06054b50)throw Error('Invalid ZIP');
let pos=zip.readUInt32LE(end+16);const found=new Map();for(let i=0;i<zip.readUInt16LE(end+10);i++){if(zip.readUInt32LE(pos)!==0x02014b50)throw Error('Invalid central directory');const method=zip.readUInt16LE(pos+10),len=zip.readUInt32LE(pos+20),n=zip.readUInt16LE(pos+28),extra=zip.readUInt16LE(pos+30),comment=zip.readUInt16LE(pos+32),offset=zip.readUInt32LE(pos+42),name=basename(zip.subarray(pos+46,pos+46+n).toString('utf8'));pos+=46+n+extra+comment;if(!names.includes(name))continue;const start=offset+30+zip.readUInt16LE(offset+26)+zip.readUInt16LE(offset+28);const raw=zip.subarray(start,start+len);const data=method===0?raw:method===8?inflateRawSync(raw):null;if(!data||data.subarray(0,4).toString()!=='wOF2')throw Error('Invalid font: '+name);found.set(name,data)}
if(names.some(n=>!found.has(n)))throw Error('ZIP does not contain all 9 Vazirmatn webfonts');mkdirSync(dest,{recursive:true});for(const [name,data] of found)writeFileSync(join(dest,name),data);emitCss();console.log('Vazirmatn: installed 9 local webfonts.');
