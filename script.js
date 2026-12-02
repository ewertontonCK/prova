let inscritos=  0;
let time1 = 0;
let time2 = 0;
let time3 =0;
let time4 =0;
 

function inscrever(){
    if (time1 >= 10 || time2 >= 10 || time3 >= 10 || time4 >= 10) {
        return;
    }
inscritos++;
    let min = 1;
    let max = 4;
    let dif = max - min;
    let aleatorio = Math.random();
    let num = min + Math.trunc(dif* aleatorio);

if(num==1){
    time1++;
}
 else if(num==2){
    time2++;
}
else if(num==3){
    time3++;
}
else if(num == 5){
    time4++;
}
let mostrar = document.getElementById ("resultado");
mostrar.innerHTML =`<p> agora sao ${inscritos} inscritos </p>
<p>Grupo 1: ${time1} pessoas</p>
<p>Grupo 2: ${time2} pessoas</p>
<p>Grupo 3: ${time3} pessoas</p>
<p>Grupo 4: ${time4} pessoas</p>`
;
if (time1 == 10) {
        mostrar.innerHTML += `<p><strong>O Grupo 1 atingiu 10 pessoas e é o vencedor!</strong></p>`;
    } else if (time2 == 10) {
        mostrar.innerHTML += `<p><strong>O Grupo 2 atingiu 10 pessoas e é o vencedor!</strong></p>`;
    } else if (time3 == 10) {
        mostrar.innerHTML += `<p><strong>O Grupo 3 atingiu 10 pessoas e é o vencedor!</strong></p>`;
    } else if (time4 == 10) {
        mostrar.innerHTML += `<p><strong>O Grupo 4 atingiu 10 pessoas e é o vencedor!</strong></p>`;
    }
}



