let p;
    function call(){
           let y= document.querySelector(".k").innerHTML;
           if(y==='subscribe'){
            p=document.querySelector(".k");
            document.querySelector(".k").innerHTML='subscribed';
           p.classList.add('k4');
           } 
           else if(y==='subscribed'){
            document.querySelector(".k").innerHTML='subscribe';
             p.classList.remove('k4');
           }
    }
               function calculator() {
    let cost = Number(document.querySelector('.op').value);

    if (cost >= 0 && cost <= 40) {
        cost += 10;
    }

    document.querySelector('.mahi').innerHTML = `$${cost}`;
}