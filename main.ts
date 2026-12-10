f=require('fs'),I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',d=f.readdirSync(I)[0],f.writeFileSync(O+'/'+d.slice(0,-2)+'out',f.readFileSync(I+'/'+d,'utf8').replace(/\d+\n|(.)\1*/g,(a,b)=>b?a.length+b:''))
//out
// round2