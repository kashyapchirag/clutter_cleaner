import { readdir } from 'fs'
import fs from 'fs/promises'
import path from 'path';

let dir = './'

let items = await fs.readdir(dir,{withFileTypes:true});

for(let item of items){

    //if item is not a file then skip 
    if(!item.isFile()) continue;

    //skip the file that has no extension to avoid creating folders with no name
    if(path.extname(item.name)=="" || path.extname(item.name)==".js" || path.extname(item.name)==".json") continue;

    // create folder of extname if it exits then no change
    await fs.mkdir(path.join(dir,(path.extname(item.name)).slice(1)) , {recursive:true});

    //move the file to its appropriate folder
    await fs.rename(path.join(dir,item.name),path.join(dir,(path.extname(item.name)).slice(1),item.name));
    console.log('hello');
    
}
