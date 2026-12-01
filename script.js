let inscritos=  0;
let time1 = 0;
let time2 = 0;
let time3 =0;
let time4 =0;
 

function inscrever(){
inscritos++;
let min = 1;
    let max = 10;
    let dif = max - min;
    let aleatorio = Math.random();
    let num = min + Math.trunc(dif* aleatorio);

let mostrar = document.getElementById ("resultado"); 

mostrar.innerHTML = `<p> agora sao ${inscritos} inscritos </p>`

if(inscritos == num ){
    time1++;
    aleatorio ++;
    let mostrar = document.getElementById ("resultado"); 
mostrar.innerHTML = `<p1> tem  ${time1} times </p>`
}
if( inscritos == ){
    time2++;
     aleatorio ++;
    let mostrar = document.getElementById ("resultado"); 
mostrar.innerHTML = `<p> tem  ${time2} times </p>`
}
if(inscritos == ){
    time3++;
     aleatorio ++; 
    let mostrar = document.getElementById ("resultado"); 
mostrar.innerHTML = `<p> tem  ${time3} times  </p>`
}
if(inscritos ==num ){
    time4++;
     aleatorio ++;
    let mostrar = document.getElementById ("resultado"); 
mostrar.innerHTML = `<p> tem  ${time4} times </p>`
}

}
