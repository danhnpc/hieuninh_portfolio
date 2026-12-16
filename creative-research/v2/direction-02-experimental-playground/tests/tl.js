const {launch}=require('./cdp');
const fs=require('fs');
const EV=require('path').resolve(__dirname,'../evidence')+'/';
const results=[];
function T(name,ok,detail){results.push({name,ok,detail});console.log((ok?'PASS ':'FAIL ')+name+(detail!==undefined?'  -> '+(typeof detail==='string'?detail:JSON.stringify(detail)):''))}
module.exports={T,results,EV,launch,fs};
