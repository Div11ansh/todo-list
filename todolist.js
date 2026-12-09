let arr1 = [];
let s='';
let k=0;
    function render() {
    for (let i = k; i < arr1.length; i++) {
        let v1 = arr1[i].name;
        let v2 = arr1[i].date;

        let html = `<p><span class="s1">${v1}</span> <span class="s2">${v2}</span>
        <button class="s3" onclick="erase(${i})">delete</button></p>`;

        s += html;
        document.querySelector('.k2').innerHTML = s;
        k++;
    }
}
function print() {
    let x = document.querySelector('.k1');
    let namee = x.value;
    let y = document.querySelector('.k3');
    let namee1 = y.value;
    if(namee!=='' && namee1!==''){
    arr1.push({name:namee,date:namee1});
    console.log(arr1);
    x.value = '';
     y.value = '';
    render();
    }
}
function printkey(event) {
    if (event.key === 'Enter') {
        let x = document.querySelector('.k1');
    let namee = x.value;
    let y = document.querySelector('.k3');
    let namee1 = y.value;
    arr1.push({name:namee,date:namee1});
    console.log(arr1);
    x.value = '';
     y.value = '';
    render();
    }
}
function erase(i) {
    arr1.splice(i, 1);
    s = '';
    k = 0;
    document.querySelector('.k2').innerHTML = '';
    render();
}
