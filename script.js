

setInterval(()=>{
    const result=document.getElementById('result');

const currentTime =Date.now();
const OLympicTime=new Date(2028,6,14).getTime();
let timer=OLympicTime-currentTime;
const days=Math.floor((timer)/(1000*60*60*24));
//  (second ,minute,hours,days);
timer%=1000*60*60*24;

const hour=Math.floor((timer)/(1000*60*60));
timer%=1000*60*60;


const minute=Math.floor((timer)/(1000*60));
timer%=1000*60;


const second=Math.floor((timer)/(1000));
timer%=1000;

result.textContent=` ${days} : Days  ${hour}: hours  ${minute} minutes:  ${second} :seconds are left for olympics 2028`;

},1000);