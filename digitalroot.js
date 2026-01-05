function fdr(number) {
let store=number.toString().split('');


while(true){
let result=0;
  store.forEach(element=>{
  numbify=Number(element)
  result+=numbify
})
console.log(result)
store=result.toString().split('');
if(result.toString().length==1){
  break;
}

}

}

fdr(123457679644)