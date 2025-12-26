function createSnowflake() {
 
    let snowflake = document.createElement('div');
    snowflake.classList.add('snowflake');

    snowflake.style.left = Math.random() * 100+ 'vw';
    snowflake.style.animationDuration = Math.random() *3+1+'s';
    snowflake.style.opacity = Math.random();
    
    const size = Math.random() * 10+2+ 'px';  //minimum 2px
    snowflake.style.width = size;
    snowflake.style.height = size;
    document.body.appendChild(snowflake);
    

    setTimeout(() => {
        snowflake.remove();
    }, 5000);  //5000ms=5s remove ends 5s to prevent memory leaks
}

// Run the function every 50 milliseconds
setInterval(createSnowflake, 50);

let box1=document.getElementById("box1");
box1.addEventListener("click" ,()=>{
    box1.innerText="Chocalate 🍫";
    box1.style.fontSize='40px';
     box1.style.paddingTop='40px';
});

let box2=document.getElementById("box2");
box2.addEventListener("click" ,()=>{
    box2.innerText="Flowers 🌸";
     box2.style.fontSize='40px';
      box2.style.paddingTop='40px';
});
let box3=document.getElementById("box3");
box3.addEventListener("click" ,()=>{
    box3.innerText="Happiness 😀";
     box3.style.fontSize='40px';
     box3.style.paddingTop='40px';
});