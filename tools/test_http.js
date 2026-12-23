const fs=require('fs');const path=require('path');
module.exports=function appHandler(file=path.resolve(__dirname,'../index.html'),override){
 const root=path.dirname(file);
 return (req,res)=>{
  const name=new URL(req.url,'http://localhost').pathname.slice(1);
  if(name.startsWith('assets/') || name.startsWith('icons/') || name.startsWith('world/') || name==='auth-providers.json'){
    const target=path.resolve(root,name);
    if(!target.startsWith(root+path.sep)||!fs.existsSync(target)){res.writeHead(404);res.end();return;}
    const ext=path.extname(name);res.setHeader('Content-Type',({'.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png'})[ext]||'application/octet-stream');res.end(fs.readFileSync(target));return;
  }
  res.setHeader('Content-Type','text/html; charset=utf-8');res.end(override || fs.readFileSync(file));
 };
};
