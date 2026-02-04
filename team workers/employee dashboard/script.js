const jsonData='[{"name":"Ravi","dept":"IT","sal":30000,"active":true},{"name":"Anu","dept":"HR","sal":25000,"active":false},{"name":"Kiran","dept":"IT","sal":28000,"active":true}]';

async function processEmployees(){
 const emp=await Promise.resolve(JSON.parse(jsonData));

 const active=emp.filter(e=>e.active)
  .map(e=>({...e,bonus:e.sal*0.1}));

 const deptTotal=active.reduce((a,e)=>{
  a[e.dept]=(a[e.dept]||0)+e.sal+e.bonus;
  return a;
 },{});

 document.getElementById("output").textContent=
 "Before:\n"+JSON.stringify(emp,null,2)+
 "\n\nAfter:\n"+JSON.stringify({active,deptTotal},null,2);
}
