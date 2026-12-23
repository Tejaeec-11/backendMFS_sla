import fs from 'fs'
import path from 'path'
import os from 'os'
import process from 'process'


const osDetails = async ()=>{//time folder =>file if not use asyn file => folder = error

const folder = path.join(process.cwd(),"node","notes","os")//createfolder cwd = current working dir

const file = path.join(folder,"os-details.txt")//then create file

fs.mkdirSync(folder,{recursive:true})//folder already exit not create again recurvise , create dir
const details = `OS:Details ${os.platform()}, ${os.arch()},${os.hostname()}`
  
fs.writeFileSync(file,details,"utf-8")//create file
console.log('File Created');

fs.readFile(file,'utf-8',(_,datas)=>{//read agum
console.log(datas);
})
}
export default osDetails