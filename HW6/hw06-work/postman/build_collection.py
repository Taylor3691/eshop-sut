"""Build a Postman v2.1 collection from the authored HW06 case definitions."""
from __future__ import annotations

import json
import sys
from pathlib import Path

HERE=Path(__file__).resolve().parent
sys.path.insert(0,str(HERE.parent/"cases"))
from build_cases import SPECS, SUPPLEMENT, OMIT  # noqa: E402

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
   if(cfg.n===2){
    register(email,'Abcdef1!',()=>{});
   }
  });
 });
}else if(cfg.api==='B'){
 const email=`hw6.b.${cfg.n}.${nonce}@example.test`;
 pm.variables.set('fixtureEmail',email);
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
   if(cfg.n===41||cfg.n===43)setup=[[p1,1]];
   if(cfg.n===44)setup=[[p1,1],[p2,2]];
   function next(i){if(i>=setup.length){
    req('GET','/api/cart',undefined,token,(e3,r3)=>{
     if(e3||!r3||r3.code!==200){fail('cart snapshot');return;}
     pm.variables.set('beforeCart',JSON.stringify(r3.json()));
     if(cfg.n===5||cfg.n===12||cfg.n===41){
      const otherEmail=`hw6.b.other.${cfg.n}.${nonce}@example.test`;
      register(otherEmail,'Abcdef1!',other=>auth(otherEmail,'Abcdef1!',otherToken=>{
       if(!other||!otherToken){fail('second user');return;}
       pm.variables.set('user2Token',otherToken);
       if(cfg.n===5||cfg.n===41)setAuth(null,otherToken);
       if(cfg.n===12){body.user_id=other.id;pm.variables.set('caseBody',JSON.stringify(body));}
      }));
     }
    });return;
   }const [prod,qty]=setup[i];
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
   if(cfg.n===2)req('POST','/api/admin/coupons',{code,type:'percent',discount_value:15,min_order_amount:200000,expired_at:'2099-12-31',max_uses_per_user:1},token,()=>{});
   if([8,9,52].includes(cfg.n)){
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
 const finish=users=>{
  const before=JSON.parse(pm.variables.get('beforeUsers')||'[]');
  const delta=users.length-before.length;
  const precreated=cfg.n===2?1:0;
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
  if(cfg.n===3)pm.test(cfg.id+' email không bị chiếm sau request sai',()=>{
   pm.expect(code).to.be.within(400,499);pm.expect(delta).to.equal(1);
   pm.expect(users.filter(x=>x.email===pm.variables.get('fixtureEmail'))).to.have.length(1);
  });
  if(cfg.n===4)pm.test(cfg.id+' hai email tạo hai tài khoản khác nhau',()=>{
   pm.expect(code).to.equal(200);pm.expect(delta).to.equal(2);
   const a=users.find(x=>x.email===pm.variables.get('fixtureEmail'));
   const b=users.find(x=>x.email===pm.variables.get('secondEmail'));
   pm.expect(a).to.exist;pm.expect(b).to.exist;pm.expect(a.id).not.to.equal(b.id);
  });
  if(cfg.n===38)pm.test(cfg.id+' tên SQL không thay đổi bảng users',()=>{
   pm.expect(code).not.to.be.within(500,599);
   pm.expect(delta).to.equal(code>=200&&code<300?1:0);
  });
  if(cfg.n===41)pm.test(cfg.id+' body role không cấp Admin',()=>{
   pm.expect(code).to.equal(200);
   const user=users.find(x=>x.email===pm.variables.get('fixtureEmail'));
   pm.expect(user).to.exist;pm.expect(user.role).to.equal('user');
  });
  if(cfg.n===44){
   pm.test(cfg.id+' request chính đăng ký thành công',()=>{pm.expect(code).to.equal(200);pm.expect(delta).to.equal(1);});
   const email='parallel.'+pm.variables.get('fixtureEmail');
   const payload={name:'Vo Hoang Danh',email,password:'Abcdef1!'};
   const request={url:base+'/api/register',method:'POST',header:{...header,'Content-Type':'application/json'},body:{mode:'raw',raw:JSON.stringify(payload)}};
   let done=0,results=[];
   for(let i=0;i<2;i++)pm.sendRequest(request,(e,r)=>{
    results.push(e?0:r.code);done++;
    if(done===2)get('/api/admin/users',pm.variables.get('adminToken'),all=>pm.test(cfg.id+' cùng email chỉ tạo một user',()=>{
     pm.expect(results.filter(x=>x===200)).to.have.length(1);
     pm.expect(all.filter(x=>x.email===email)).to.have.length(1);
    }));
   });
  }
  if(cfg.n===45)pm.test(cfg.id+' id phản hồi khớp user vừa tạo',()=>{
   pm.expect(code).to.equal(200);
   const user=users.find(x=>x.email===pm.variables.get('fixtureEmail'));
   pm.expect(user).to.exist;pm.expect(body.id).to.equal(user.id);
  });
  if(cfg.n===46||cfg.n===47)pm.test(cfg.id+' mật khẩu hợp lệ được chấp nhận',()=>{
   pm.expect(code).to.equal(200);pm.expect(delta).to.equal(1);
  });
  if(cfg.n===48){
   pm.test(cfg.id+' đăng ký thành công',()=>{pm.expect(code).to.equal(200);pm.expect(delta).to.equal(1);});
   const password='Abcdef1!';
   pm.sendRequest({url:base+'/api/login',method:'POST',header:{...header,'Content-Type':'application/json'},
    body:{mode:'raw',raw:JSON.stringify({email:pm.variables.get('fixtureEmail'),password})}},(e,r)=>pm.test(cfg.id+' login không trả plaintext',()=>{
     pm.expect(e).to.equal(null);pm.expect(r.code).to.equal(200);
     pm.expect(JSON.stringify(r.json())).not.to.include(password);
    }));
  }
 };
 const list=()=>get('/api/admin/users',pm.variables.get('adminToken'),finish);
 if(cfg.n===3){
  const email=pm.variables.get('fixtureEmail');
  pm.sendRequest({url:base+'/api/register',method:'POST',header:{...header,'Content-Type':'application/json'},
   body:{mode:'raw',raw:JSON.stringify({name:'Vo Hoang Danh',email,password:'Abcdef1!'})}},(e,r)=>{
    pm.test(cfg.id+' request sửa mật khẩu thành công',()=>{pm.expect(e).to.equal(null);pm.expect(r.code).to.equal(200);});list();
   });
 }else if(cfg.n===4){
  const email='second.'+pm.variables.get('fixtureEmail');pm.variables.set('secondEmail',email);
  pm.sendRequest({url:base+'/api/register',method:'POST',header:{...header,'Content-Type':'application/json'},
   body:{mode:'raw',raw:JSON.stringify({name:'Vo Hoang Danh',email,password:'Abcdef1!'})}},(e,r)=>{
    pm.test(cfg.id+' email thứ hai thành công',()=>{pm.expect(e).to.equal(null);pm.expect(r.code).to.equal(200);});list();
   });
 }else list();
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
   pm.expect(cart).to.deep.equal(JSON.parse(pm.variables.get('beforeCart')||'[]'));
  });
  const before=JSON.parse(pm.variables.get('beforeCart')||'[]');
  if(cfg.verdict==='cart-reject')pm.test(cfg.id+' dữ liệu sai bị từ chối và giỏ không đổi',()=>{
   pm.expect(code).to.be.within(400,499);pm.expect(cart).to.deep.equal(before);
  });
  if(cfg.n===5||cfg.n===41){
   pm.test(cfg.id+' U1 không đổi khi U2 thêm sản phẩm',()=>pm.expect(cart).to.deep.equal(before));
   get('/api/cart',pm.variables.get('user2Token'),otherCart=>pm.test(cfg.id+' U2 có sản phẩm riêng',()=>{
    const product=JSON.parse(pm.variables.get(cfg.n===5?'p2':'p1'));
    pm.expect(code).to.equal(200);pm.expect(otherCart).to.have.length(1);
    pm.expect(otherCart[0].id).to.equal(product.id);pm.expect(Number(otherCart[0].quantity)).to.equal(cfg.n===5?1:3);
   }));
  }
  if(cfg.n===40){
   pm.test(cfg.id+' thêm sản phẩm bằng phiên đầu thành công',()=>{pm.expect(code).to.equal(200);pm.expect(cart).to.have.length(1);});
   pm.sendRequest({url:base+'/api/login',method:'POST',header:{...header,'Content-Type':'application/json'},
    body:{mode:'raw',raw:JSON.stringify({email:pm.variables.get('fixtureEmail'),password:'Abcdef1!'})}},(e,r)=>{
     pm.test(cfg.id+' phiên thứ hai đăng nhập được',()=>{pm.expect(e).to.equal(null);pm.expect(r.code).to.equal(200);});
     if(!e&&r.code===200)get('/api/cart',r.json().token,secondCart=>pm.test(cfg.id+' hai phiên thấy cùng giỏ',()=>{
      pm.expect(secondCart).to.deep.equal(cart);
     }));
    });
  }
  if(cfg.n===42){
   pm.test(cfg.id+' lượt đầu thêm thành công',()=>pm.expect(code).to.equal(200));
   const p1=JSON.parse(pm.variables.get('p1')),token=pm.variables.get('userToken');
   function addMore(i){if(i===9){get('/api/cart',token,finalCart=>pm.test(cfg.id+' mười lượt cộng vào một dòng',()=>{
    pm.expect(finalCart.filter(x=>x.id===p1.id)).to.have.length(1);
    pm.expect(Number(finalCart.find(x=>x.id===p1.id).quantity)).to.equal(10);
   }));return;}
    pm.sendRequest({url:base+'/api/cart',method:'POST',header:{...header,'Content-Type':'application/json','Authorization':'Bearer '+token},
     body:{mode:'raw',raw:JSON.stringify({id:p1.id,name:p1.name,price:p1.price,quantity:1})}},(e,r)=>{
      pm.test(cfg.id+' lượt thêm '+(i+2),()=>{pm.expect(e).to.equal(null);pm.expect(r.code).to.equal(200);});addMore(i+1);
     });
   }addMore(0);
  }
  if(cfg.n===12){
   pm.test(cfg.id+' user_id dư không thay chủ giỏ',()=>{
    pm.expect(code).to.equal(200);pm.expect(cart).to.have.length(before.length+1);
   });
   get('/api/cart',pm.variables.get('user2Token'),otherCart=>pm.test(cfg.id+' U2 không bị sửa giỏ',()=>{
    pm.expect(otherCart).to.have.length(0);
   }));
  }
  if(cfg.n===13){
   pm.sendRequest({url:base+'/api/products',method:'GET',header},(e,r)=>pm.test(cfg.id+' catalog còn đọc được',()=>{
    pm.expect(e).to.equal(null);pm.expect(r.code).to.equal(200);pm.expect(r.json().length).to.be.at.least(2);
   }));
  }
  if(cfg.n===38)pm.test(cfg.id+' JSON sai cú pháp không thay giỏ',()=>{
   pm.expect(code).to.be.within(400,499);pm.expect(cart).to.deep.equal(before);
  });
 });
}else{
 const finish=coupons=>{
  const codeText=JSON.parse(pm.variables.get('caseBody')||'{}').code||pm.variables.get('code');
  const after=coupons.filter(x=>x.code===codeText).length;
  const before=JSON.parse(pm.variables.get('beforeCoupons')||'[]').filter(x=>x.code===codeText).length;
  if(cfg.verdict==='accept')pm.test(cfg.id+' coupon được tạo đúng một lần',()=>{
   pm.expect(code).to.be.within(200,299);pm.expect(after-before).to.equal(1);
  });
  if(cfg.verdict==='reject')pm.test(cfg.id+' coupon sai bị từ chối',()=>{
   pm.expect(code).not.to.be.within(200,299);pm.expect(after-before).to.equal(cfg.n===2?1:0);
  });
  if(cfg.n===3)pm.test(cfg.id+' mã chưa bị chiếm và tạo sau khi sửa',()=>{
   pm.expect(code).to.be.within(400,499);pm.expect(after-before).to.equal(1);
  });
  if(cfg.n===4)pm.test(cfg.id+' coupon đã xuất hiện trước khi xóa',()=>{
   pm.expect(code).to.be.within(200,299);pm.expect(after-before).to.equal(1);
  });
  if(cfg.n===11)pm.test(cfg.id+' payload SQL không phá danh sách coupon',()=>{
   pm.expect(code).not.to.be.within(500,599);
   pm.expect(after-before).to.equal(code>=200&&code<300?1:0);
  });
  const token=pm.variables.get('adminToken');
  if(cfg.n>=48&&cfg.n<=52)pm.test(cfg.id+' Admin tạo coupon ban đầu',()=>{
   pm.expect(code).to.be.within(200,299);pm.expect(after-before).to.equal(1);
  });
  if(cfg.n===49)pm.test(cfg.id+' mã vừa tạo đọc lại đúng dữ liệu',()=>{
   const saved=coupons.find(x=>x.code===codeText),sent=JSON.parse(pm.variables.get('caseBody'));
   pm.expect(saved).to.exist;
   for(const key of ['code','type','discount_value','min_order_amount','expired_at','max_uses_per_user'])
    pm.expect(saved[key]).to.equal(sent[key]);
  });
  if(cfg.n===51)pm.test(cfg.id+' min_order_amount lớn được lưu đúng',()=>{
   const saved=coupons.find(x=>x.code===codeText);
   pm.expect(saved.min_order_amount).to.equal(1000000000);
  });
  if(cfg.n===48){
   const extraCode=codeText+'DUP',payload={...JSON.parse(pm.variables.get('caseBody')),code:extraCode};
   const request={url:base+'/api/admin/coupons',method:'POST',header:{...header,'Content-Type':'application/json','Authorization':'Bearer '+token},body:{mode:'raw',raw:JSON.stringify(payload)}};
   let done=0,statuses=[];
   for(let i=0;i<2;i++)pm.sendRequest(request,(e,r)=>{
    statuses.push(e?0:r.code);done++;
    if(done===2)get('/api/coupons',token,all=>{
     pm.test(cfg.id+' hai Admin cùng code chỉ tạo một mã',()=>{
      pm.expect(statuses.filter(x=>x>=200&&x<300)).to.have.length(1);
      pm.expect(all.filter(x=>x.code===extraCode)).to.have.length(1);
     });
     const extra=all.find(x=>x.code===extraCode);
     if(extra)pm.sendRequest({url:base+'/api/admin/coupons/'+extra.id,method:'DELETE',header:{...header,'Authorization':'Bearer '+token}},()=>{});
    });
   });
  }
  if(cfg.n===50){
   const original=coupons.find(x=>x.code===codeText);
   if(!original)return;
   pm.sendRequest({url:base+'/api/admin/coupons/'+original.id,method:'DELETE',header:{...header,'Authorization':'Bearer '+token}},(e,r)=>{
    pm.test(cfg.id+' xóa mã trước khi tạo lại',()=>{pm.expect(e).to.equal(null);pm.expect(r.code).to.be.within(200,299);});
    pm.sendRequest({url:base+'/api/admin/coupons',method:'POST',header:{...header,'Content-Type':'application/json','Authorization':'Bearer '+token},body:{mode:'raw',raw:pm.variables.get('caseBody')}},(e2,r2)=>{
     pm.test(cfg.id+' tạo lại cùng code thành công',()=>{pm.expect(e2).to.equal(null);pm.expect(r2.code).to.be.within(200,299);});
     get('/api/coupons',token,all=>{
      pm.test(cfg.id+' danh sách chỉ có một mã',()=>pm.expect(all.filter(x=>x.code===codeText)).to.have.length(1));
      const recreated=all.find(x=>x.code===codeText);
      if(recreated)pm.sendRequest({url:base+'/api/admin/coupons/'+recreated.id,method:'DELETE',header:{...header,'Authorization':'Bearer '+token}},()=>{});
     });
    });
   });return;
  }
  if(cfg.n===52){
   const original=coupons.find(x=>x.code===codeText),userToken=pm.variables.get('userToken');
   if(!original)return;
   pm.sendRequest({url:base+'/api/admin/coupons/'+original.id,method:'DELETE',header:{...header,'Authorization':'Bearer '+userToken}},(e,r)=>{
    pm.test(cfg.id+' user không được xóa coupon',()=>{pm.expect(e).to.equal(null);pm.expect(r.code).to.equal(403);});
    get('/api/coupons',token,all=>{
     pm.test(cfg.id+' coupon còn tồn tại',()=>pm.expect(all.filter(x=>x.code===codeText)).to.have.length(1));
     pm.sendRequest({url:base+'/api/admin/coupons/'+original.id,method:'DELETE',header:{...header,'Authorization':'Bearer '+token}},()=>{});
    });
   });return;
  }
  for(const coupon of coupons.filter(x=>x.code===codeText)){
   pm.sendRequest({url:base+'/api/admin/coupons/'+coupon.id,method:'DELETE',header:{'X-Student-Id':sid,'Authorization':'Bearer '+token}},(e,r)=>{
    if(cfg.n===4){pm.test(cfg.id+' xóa coupon thành công',()=>{pm.expect(e).to.equal(null);pm.expect(r.code).to.be.within(200,299);});
     get('/api/coupons',token,remaining=>pm.test(cfg.id+' coupon biến mất sau xóa',()=>{
      pm.expect(remaining.filter(x=>x.code===codeText)).to.have.length(0);
     }));}
   });
  }
 };
 const list=()=>get('/api/coupons',pm.variables.get('adminToken'),finish);
 if(cfg.n===3){
  const payload={code:pm.variables.get('code'),type:'percent',discount_value:15,min_order_amount:200000,expired_at:'2099-12-31',max_uses_per_user:1};
  pm.sendRequest({url:base+'/api/admin/coupons',method:'POST',header:{...header,'Content-Type':'application/json','Authorization':'Bearer '+pm.variables.get('adminToken')},
   body:{mode:'raw',raw:JSON.stringify(payload)}},(e,r)=>{
    pm.test(cfg.id+' sửa discount tạo được coupon',()=>{pm.expect(e).to.equal(null);pm.expect(r.code).to.be.within(200,299);});list();
   });
 }else list();
}
"""

def verdict(letter,n,case):
    if case["oracle_level"] in ("ASSUMPTION","UNKNOWN"):return "observe"
    if letter=="A":
        if n in {44,45,46,47,48}:return "custom"
        if n in {3,4,38,41}:return "custom"
        if n in {1,25,26,31,32,33,34,35,36,40,42}:return "accept"
        if n in {2,5,6,7,11,12,13,14,15,16,17,21,22,23,24,27,28,29,30,39}:return "reject"
        return "observe"
    if letter=="B":
        if n==1 or n==14:return "cart-one"
        if n==2:return "cart-sum"
        if n==3 or n==4:return "cart-two"
        if n in {6,7,8,9,10,11,43,44}:return "auth-reject"
        if case.get("input_policy")=="reject":return "cart-reject"
        if n in {5,12,40,41,42}:return "custom"
        return "observe"
    if n in {3,4,11,48,49,50,51,52}:return "custom"
    if n in {1,18,28,32,36,37}:return "accept"
    if n in {2,5,6,7,8,9,10,12,13,14,17,19,20,21,23,24,25,26,30,31,33,34,35,39,40,41}:return "reject"
    return "observe"

def item(letter,n,case,supplement=False):
    spec=SPECS[letter]
    case_id=f"{spec['prefix']}-{n:03d}"
    cfg={"api":letter,"n":n,"id":case_id,"change":case["change"],"verdict":verdict(letter,n,case)}
    pre=PRE.replace("__CFG__",json.dumps(cfg,ensure_ascii=False))
    headers=[{"key":"X-Student-Id","value":"{{studentId}}"},{"key":"Content-Type","value":"application/json"}]
    if letter!="A":headers.append({"key":"Authorization","value":"Bearer {{token}}"})
    return {"name":case_id+(" [AI-SUP]" if supplement else ""),
            "request":{"method":"POST","header":headers,"url":"{{baseUrl}}"+spec["path"],
                       "body":{"mode":"raw","raw":"{{caseBody}}","options":{"raw":{"language":"json"}}},
                       "description":f"Source: HW6/hw06-work/cases/{'ai-supplement/' if supplement else ''}{spec['folder']}/{case_id}.md; oracle {case['oracle_level']}."},
            "event":[{"listen":"prerequest","script":{"type":"text/javascript","exec":pre.strip().splitlines()}},
                     {"listen":"test","script":{"type":"text/javascript","exec":TEST.strip().splitlines()}}]}

def main():
    out={"info":{"name":"HW06 Danh API F01 F07 F17","schema":"https://schema.getpostman.com/json/collection/v2.1.0/collection.json"},
         "item":[{"name":f"API-{letter} {spec['name']}","item":[item(letter,n,c) for n,c in zip(spec["numbers"],spec["cases"])]
                 +[item(letter,spec["supplement_start"]+i,c,True) for i,c in enumerate(SUPPLEMENT[letter],1)]}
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
    print("collection",sum(len(s["cases"])+len(SUPPLEMENT[letter]) for letter,s in SPECS.items()),"items")

if __name__=="__main__":main()
