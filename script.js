

// setInterval(()=>{
//     const result=document.getElementById('result');

// const currentTime =Date.now();
// const OLympicTime=new Date(2028,6,14).getTime();
// let timer=OLympicTime-currentTime;
// const days=Math.floor((timer)/(1000*60*60*24));
// //  (second ,minute,hours,days);
// timer%=1000*60*60*24;

// const hour=Math.floor((timer)/(1000*60*60));
// timer%=1000*60*60;


// const minute=Math.floor((timer)/(1000*60));
// timer%=1000*60;


// const second=Math.floor((timer)/(1000));
// timer%=1000;

// result.textContent=` ${days} : Days  ${hour}: hours  ${minute} minutes:  ${second} :seconds are left for olympics 2028`;

// },1000);
const result = document.getElementById("result");
const olympicTime = new Date(2028, 6, 14).getTime();

setInterval(() => {
    const currentTime = Date.now();
    let timer = olympicTime - currentTime;

    if (timer <= 0) {
        result.textContent = "🏅 Olympics have started!";
        return;
    }

    const days = Math.floor(timer / (1000 * 60 * 60 * 24));
    timer %= 1000 * 60 * 60 * 24;

    const hours = Math.floor(timer / (1000 * 60 * 60));
    timer %= 1000 * 60 * 60;

    const minutes = Math.floor(timer / (1000 * 60));
    timer %= 1000 * 60;

    const seconds = Math.floor(timer / 1000);

    result.textContent =
        `${days} Days : ${hours} Hours : ${minutes} Minutes : ${seconds} Seconds`;
}, 1000);