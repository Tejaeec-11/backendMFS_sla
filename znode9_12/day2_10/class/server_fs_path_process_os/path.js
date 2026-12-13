       //1,Node module =https,path,file fs,process,os

// 1 PATH = help to create o/p notes\node\demo.txt 
import path from 'path'

// const filePath = path.join("notes","node","demo.txt")//(path.join = segment join )
// console.log(filePath); //o/p node path.js 
// //path take filename  o/p demo.txt
// const fileName = path.basename(filePath)
// console.log(fileName);
// //path directery name o/p notes\node
// const folderName = path.dirname(filePath)
// console.log(folderName);
// //path extension name o/p .txt
// const extenName = path.extname(filePath)
// console.log(extenName);
// //path absolute path =full path o/p D:\backend10_14\znode9_12\day2_10\class\server_fs_path_process_os\notes\node\demo.txt
// const fullPath = path.resolve(filePath)
// console.log(fullPath);

//========================================================

// 2 file
import fs from 'fs'
// // first path create 
// const filePath = path.resolve("demo.txt") 
// //file create o/p file create (automatically ) in system
// fs.writeFile(filePath,"Name: teja\n",{flag:"wx"},()=>{  //path,    name,\nextline,  wx already file program again and run agadhu  ,callback()
//     console.log("File Created");
// })
// //file inside content read in output directly o/p Name: tej in system
// fs.readFile(filePath,"utf-8",(_,directread)=>{//filepath,high level language=all language,symol,emoji,(error,)
// console.log(directread); 
// })
// //file add extra content o/p Name: tej Course:MERN in system
// fs.appendFile(filePath,"Course:MERN\n",()=>{
//     console.log("detail added");
// })
// //file delete o/p file delete in system
// fs.unlink(filePath,()=>{
//     console.log('File deleted');
// })
//--------------------------------------
// // folder create method folder create in system o/p node => notes
// const filePath = path.join("node","notes") 
// fs.mkdir(filePath,{recursive:true},()=>{
//     console.log('folder Created');
// })
// // floder ula file create and add content o/p demo.txt
// fs.writeFile("demo.txt","text is the node",{flag:"wx"},()=>{
//     console.log('File created');
// })

//======================================================
// 3 process
// process current used path output varum o/p D:\backend10_14\znode9_12\day2_10\class\server_fs_path_process_os\path.js
import process from 'process'
import dotenv from 'dotenv'
// const name = process.argv[1] || "teja" //index 0,1,2,3 current runnign or oru name index2  
// console.log(name);
//--------------------------------------------
// // .env 
// const filePath = path.join("node","notes") 
// dotenv.config()//epdi panna o/p 0000 or else o/p 3000 varum
// console.log(process); //file=>packjon=>cmd=>npm i dotenv (it is libaray) epdi panna o/p 0000 or else o/p 3000 varum
// const port = process.env.PORT || 3000 //processula envula iruka port or anynumber api
// console.log(port);
//-----------------------------------------------------
// process current working dir o/p D:\backend10_14\znode9_12\day2_10\class\server_fs_path_process_os
// const working = process.cwd()
// console.log(working);
// // arch? o/p win32 
// const arck = process.platform
// console.log(arck);