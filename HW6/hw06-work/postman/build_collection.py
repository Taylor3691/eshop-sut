"""Build a Postman v2.1 collection from the authored HW06 case definitions."""
from __future__ import annotations

import json
import sys
from pathlib import Path

HERE=Path(__file__).resolve().parent
sys.path.insert(0,str(HERE.parent/"cases"))
from build_cases import SPECS, OMIT  # noqa: E402

PRE=r"""
const cfg=__CFG__;
const base=pm.environment.get('baseUrl'),sid=pm.environment.get('studentId');
if(!base || !sid) throw new Error('Cần baseUrl và studentId thật');
if((cfg.api==='B'&&cfg.n===10&&!pm.environment.get('expiredJwt')) ||
   (cfg.api==='C'&&cfg.n===7&&!pm.environment.get('expiredAdminJwt'))){
  pm.execution.skipRequest();
}
const nonce=Date.now().toString()+Math.floor(Math.random()*1000000);
const h={'X-Student-Id':sid,'Content-Type':'application/json'};
pm.request.headers.upsert({key:'X-Student-Id',value:sid});
pm.variables.set('cfg',JSON.stringify(cfg));
pm.variables.set('setupError','');
function req(method,path,body,token,cb){
 const headers={...h};if(token)headers.Authorization='Bearer '+token;
 pm.sendRequest({url:base+path,method,header:headers,body:body===undefined?undefined:{mode:'raw',raw:JSON.stringify(body)}},cb);
}
function fail(reason){pm.variables.set('setupError',reason);}
function auth(email,password,cb){req('POST','/api/login',{email,password},null,(e,r)=>{
 if(e||!r||r.code!==200){fail('login '+email);return cb(null);}
 cb(r.json().token);
});}
function register(email,password,cb){req('POST','/api/register',{name:'Vo Hoang Danh',email,password},null,(e,r)=>{
 if(e||!r||r.code!==200){fail('register '+email);return cb(null);}cb(r.json());
});}
function makeBody(defaults,change,ctx){
 const b={...defaults};
 for(const [k,v] of Object.entries(change)){
  if(k==='authorization'||k==='product'||k==='raw')continue;
  if(v==='<bỏ trường>')delete b[k];
  else if(typeof v==='string')b[k]=v.replaceAll('{{freshEmail}}',ctx.email||'').replaceAll('{{nonce}}',nonce)
   .replaceAll('{{P1.id}}',String(ctx.p1?.id||0)).replaceAll('{{P1.price}}',String(ctx.p1?.price||0))
   .replaceAll('{{nonexistentProductId}}',String(ctx.missingId||999999))
   .replaceAll('{{otherUserId}}',String(ctx.otherUserId||0)).replaceAll('{{codeUnique}}',ctx.code||'')
   .replaceAll('{{codeLower}}',(ctx.code||'').toLowerCase())
   .replaceAll('{{freshEmailUpper}}',(ctx.email||'').toUpperCase());
  else b[k]=v;
 }
 return b;
}
function setAuth(value,defaultToken){
 if(value==='<bỏ header>')pm.request.headers.remove('Authorization');
 else if(value){
  const t=value.replace('{{tamperedJwt}}','invalid.jwt.value').replace('{{userJwt}}',pm.variables.get('userToken')||'')
   .replace('{{adminJwt}}',pm.variables.get('adminToken')||'').replace('{{expiredJwt}}',pm.environment.get('expiredJwt')||'')
   .replace('{{expiredAdminJwt}}',pm.environment.get('expiredAdminJwt')||'');
  pm.request.headers.upsert({key:'Authorization',value:t});
 }else if(defaultToken)pm.request.headers.upsert({key:'Authorization',value:'Bearer '+defaultToken});
}
if(cfg.api==='A'){
 const email=`hw6.a.${cfg.n}.${nonce}@example.test`;
 const ctx={email};let body=makeBody({name:'Vo Hoang Danh',email,password:'Abcdef1!'},cfg.change,ctx);
 pm.variables.set('fixtureEmail',email);pm.variables.set('caseBody',JSON.stringify(body));
 auth(pm.environment.get('adminEmail'),pm.environment.get('adminPassword'),(token)=>{
  if(!token)return;pm.variables.set('adminToken',token);
  req('GET','/api/admin/users',undefined,token,(e,r)=>{
   if(e||!r||r.code!==200||!Array.isArray(r.json())){fail('user snapshot');return;}
   pm.variables.set('beforeUsers',JSON.stringify(r.json()));
   if([2,18,42].includes(cfg.n)){
    register(email,'Abcdef1!',()=>{});
   }
  });
 });
}else if(cfg.api==='B'){
 const email=`hw6.b.${cfg.n}.${nonce}@example.test`;
 register(email,'Abcdef1!',()=>auth(email,'Abcdef1!',(token)=>{
  if(!token)return;pm.variables.set('userToken',token);
  req('GET','/api/products',undefined,null,(e,r)=>{
   if(e||!r||r.code!==200||!Array.isArray(r.json())||r.json().length<2){fail('products');return;}
   const [p1,p2]=r.json();pm.variables.set('p1',JSON.stringify(p1));pm.variables.set('p2',JSON.stringify(p2));
   const p=cfg.change.product==='P2'?p2:p1;
   const body=makeBody({id:p.id,name:p.name,price:p.price,quantity:2},cfg.change,{p1,missingId:Math.max(...r.json().map(x=>x.id))+999});
   if(typeof body.id==='string'&&body.id===String(p1.id)&&cfg.change.id!=='{{P1.id}}')body.id=Number(body.id);
   pm.variables.set('caseBody',cfg.change.raw||JSON.stringify(body));
   setAuth(cfg.change.authorization,token);
   let setup=[];
   if(cfg.n===2)setup=[[p1,2]];
   if(cfg.n===3)setup=[[p1,2]];
   if(cfg.n===4)setup=[[p1,1],[p2,1]];
   if(cfg.n===5||cfg.n===6)setup=[[p1,1]];
   function next(i){if(i>=setup.length)return;const [prod,qty]=setup[i];
    req('POST','/api/cart',{id:prod.id,name:prod.name,price:prod.price,quantity:qty},token,(e2,r2)=>{
     if(e2||!r2||r2.code!==200)fail('cart setup '+i);next(i+1);
    });}
   next(0);
  });
 }));
}else{
 const code=`HW6D${cfg.n}${nonce}`.toUpperCase();pm.variables.set('code',code);
 auth(pm.environment.get('adminEmail'),pm.environment.get('adminPassword'),token=>{
  if(!token)return;pm.variables.set('adminToken',token);
  req('GET','/api/coupons',undefined,token,(e,r)=>{
   if(e||!r||r.code!==200||!Array.isArray(r.json())){fail('coupon snapshot');return;}
   pm.variables.set('beforeCoupons',JSON.stringify(r.json()));
   const body=makeBody({code,type:'percent',discount_value:15,min_order_amount:200000,expired_at:'2099-12-31',max_uses_per_user:1},cfg.change,{code});
   pm.variables.set('caseBody',JSON.stringify(body));
   setAuth(cfg.change.authorization,token);
   if(cfg.n===2||cfg.n===15)req('POST','/api/admin/coupons',{code,type:'percent',discount_value:15,min_order_amount:200000,expired_at:'2099-12-31',max_uses_per_user:1},token,()=>{});
   if([8,9,47].includes(cfg.n)){
    const email=`hw6.c.${cfg.n}.${nonce}@example.test`;
    register(email,'Abcdef1!',()=>auth(email,'Abcdef1!',userToken=>{
      if(userToken){pm.variables.set('userToken',userToken);setAuth(cfg.change.authorization,token);}
    }));
   }
  });
 });
}
"""

TEST=r"""
const cfg=JSON.parse(pm.variables.get('cfg'));
const base=pm.environment.get('baseUrl'),sid=pm.environment.get('studentId');
pm.test(cfg.id+' request mang MSSV',()=>pm.expect(pm.request.headers.get('X-Student-Id')).to.equal(sid));
pm.test(cfg.id+' fixture hợp lệ',()=>pm.expect(pm.variables.get('setupError')).to.equal(''));
const code=pm.response.code;
let body=null;try{body=pm.response.json();}catch(e){}
const header={'X-Student-Id':sid};
function get(path,token,cb){const h={...header};if(token)h.Authorization='Bearer '+token;
 pm.sendRequest({url:base+path,method:'GET',header:h},(e,r)=>{
  pm.test(cfg.id+' hậu kiểm đọc được',()=>{pm.expect(e).to.equal(null);pm.expect(r.code).to.equal(200);});
  if(!e&&r&&r.code===200)cb(r.json());
 });}
if(cfg.api==='A'){
 get('/api/admin/users',pm.variables.get('adminToken'),users=>{
  const before=JSON.parse(pm.variables.get('beforeUsers')||'[]');
  const delta=users.length-before.length;
  const precreated=[2,18,42].includes(cfg.n)?1:0;
  if(cfg.verdict==='accept')pm.test(cfg.id+' đăng ký hợp lệ',()=>{
   pm.expect(code).to.equal(200);pm.expect(delta).to.equal(precreated+1);
   pm.expect(body).to.be.an('object');pm.expect(body.id).to.exist;
  });
  if(cfg.verdict==='reject')pm.test(cfg.id+' từ chối và không tạo user',()=>{
   pm.expect(code).not.to.equal(200);pm.expect(delta).to.equal(precreated);
  });
  if(cfg.n===40||cfg.n===41)pm.test(cfg.id+' response không lộ mật khẩu',()=>{
   pm.expect(JSON.stringify(body||{})).not.to.include('Abcdef1!');
  });
  if(cfg.n===1||cfg.n===41)pm.test(cfg.id+' schema thành công đã nêu',()=>{
   pm.expect(code).to.equal(200);pm.expect(body.message).to.be.a('string');pm.expect(body.id).to.exist;
  });
 });
}else if(cfg.api==='B'){
 get('/api/cart',pm.variables.get('userToken'),cart=>{
  if(cfg.verdict==='cart-one')pm.test(cfg.id+' một dòng P1 đúng số lượng',()=>{
   const p1=JSON.parse(pm.variables.get('p1'));pm.expect(cart.filter(x=>x.id===p1.id)).to.have.length(1);
   pm.expect(Number(cart.find(x=>x.id===p1.id).quantity)).to.equal(cfg.n===1?1:2);
  });
  if(cfg.verdict==='cart-sum')pm.test(cfg.id+' thêm lại cộng số lượng một dòng',()=>{
   const p1=JSON.parse(pm.variables.get('p1'));pm.expect(cart.filter(x=>x.id===p1.id)).to.have.length(1);
   pm.expect(Number(cart.find(x=>x.id===p1.id).quantity)).to.equal(5);
  });
  if(cfg.verdict==='cart-two')pm.test(cfg.id+' hai sản phẩm riêng',()=>{
   const p1=JSON.parse(pm.variables.get('p1')),p2=JSON.parse(pm.variables.get('p2'));
   pm.expect(cart.filter(x=>x.id===p1.id)).to.have.length(1);
   pm.expect(cart.filter(x=>x.id===p2.id)).to.have.length(1);
  });
  if(cfg.verdict==='auth-reject')pm.test(cfg.id+' JWT bị từ chối, giỏ giữ nguyên',()=>{
   pm.expect(code).to.be.within(400,499);
   pm.expect(cart.length).to.equal(cfg.n===6?1:0);
  });
 });
}else{
 get('/api/coupons',pm.variables.get('adminToken'),coupons=>{
  const codeText=pm.variables.get('code');
  const after=coupons.filter(x=>x.code===codeText).length;
  const before=JSON.parse(pm.variables.get('beforeCoupons')||'[]').filter(x=>x.code===codeText).length;
  if(cfg.verdict==='accept')pm.test(cfg.id+' coupon được tạo đúng một lần',()=>{
   pm.expect(code).to.be.within(200,299);pm.expect(after-before).to.equal(1);
  });
  if(cfg.verdict==='reject')pm.test(cfg.id+' coupon sai bị từ chối',()=>{
   pm.expect(code).not.to.be.within(200,299);pm.expect(after-before).to.equal(cfg.n===2?1:0);
  });
  const token=pm.variables.get('adminToken');
  for(const coupon of coupons.filter(x=>x.code===codeText)){
   pm.sendRequest({url:base+'/api/admin/coupons/'+coupon.id,method:'DELETE',header:{'X-Student-Id':sid,'Authorization':'Bearer '+token}},()=>{});
  }
 });
}
"""

def verdict(letter,n,case):
    if case["oracle_level"] in ("ASSUMPTION","UNKNOWN"):return "observe"
    if letter=="A":
        if n in {1,25,26,31,32,33,34,35,36,40,42}:return "accept"
        if n in {2,5,6,7,11,12,13,14,15,16,17,21,22,23,24,27,28,29,30,43}:return "reject"
        return "observe"
    if letter=="B":
        if n==1 or n==14:return "cart-one"
        if n==2:return "cart-sum"
        if n==3 or n==4:return "cart-two"
        if n in {6,7,8,9,10,11}:return "auth-reject"
        return "observe"
    if n in {1,18,28,32,36,37}:return "accept"
    if n in {2,5,6,7,8,9,10,12,13,14,17,19,20,21,23,24,25,26,30,31,33,34,35,39,40,41}:return "reject"
    return "observe"

def item(letter,n,case):
    spec=SPECS[letter]
    case_id=f"{spec['prefix']}-{n:03d}"
    cfg={"api":letter,"n":n,"id":case_id,"change":case["change"],"verdict":verdict(letter,n,case)}
    if case["change"].get("authorization") in ("Bearer {{expiredJwt}}","Bearer {{expiredAdminJwt}}"):
        cfg["verdict"]="observe"
    pre=PRE.replace("__CFG__",json.dumps(cfg,ensure_ascii=False))
    headers=[{"key":"X-Student-Id","value":"{{studentId}}"},{"key":"Content-Type","value":"application/json"}]
    if letter!="A":headers.append({"key":"Authorization","value":"Bearer {{token}}"})
    return {"name":case_id+(" [PROVISIONAL]" if case["oracle_level"] in ("ASSUMPTION","UNKNOWN") else ""),
            "request":{"method":"POST","header":headers,"url":"{{baseUrl}}"+spec["path"],
                       "body":{"mode":"raw","raw":"{{caseBody}}","options":{"raw":{"language":"json"}}},
                       "description":f"Source: HW6/hw06-work/cases/{spec['folder']}/{case_id}.md; oracle {case['oracle_level']}."},
            "event":[{"listen":"prerequest","script":{"type":"text/javascript","exec":pre.strip().splitlines()}},
                     {"listen":"test","script":{"type":"text/javascript","exec":TEST.strip().splitlines()}}]}

def main():
    out={"info":{"name":"HW06 Danh API F01 F07 F17","schema":"https://schema.getpostman.com/json/collection/v2.1.0/collection.json"},
         "item":[{"name":f"API-{letter} {spec['name']}","item":[item(letter,n,c) for n,c in enumerate(spec["cases"],1)]}
                 for letter,spec in SPECS.items()]}
    p=HERE/"eshop.postman_collection.json"
    p.write_text(json.dumps(out,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    env={"id":"hw06-danh-template","name":"HW06 Danh environment template","values":[
        {"key":"baseUrl","value":"http://127.0.0.1:3000","enabled":True},
        {"key":"studentId","value":"","enabled":True},
        {"key":"adminEmail","value":"","enabled":True},
        {"key":"adminPassword","value":"","enabled":True},
        {"key":"expiredJwt","value":"","enabled":True},
        {"key":"expiredAdminJwt","value":"","enabled":True}]}
    (HERE/"eshop.postman_environment.json").write_text(json.dumps(env,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    print("collection",sum(len(s["cases"]) for s in SPECS.values()),"items")

if __name__=="__main__":main()
