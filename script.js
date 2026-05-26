var cor = 0;
var intervalo;

function apagar() {
    document.getElementById("vermelho").style.backgroundColor = "gray";
    document.getElementById("amarelo").style.backgroundColor = "gray";
    document.getElementById("verde").style.backgroundColor = "gray";

    document.getElementById("vermelho").style.boxShadow = "none";
    document.getElementById("amarelo").style.boxShadow = "none";
    document.getElementById("verde").style.boxShadow = "none";
}

function iniciar() {

    clearInterval(intervalo);

    intervalo = setInterval(function() {

        apagar();

        if (cor == 0) {

            document.getElementById("vermelho").style.backgroundColor = "red";
            document.getElementById("vermelho").style.boxShadow = "0px 0px 30px red";

            cor = 1;

        } else if (cor == 1) {

            document.getElementById("amarelo").style.backgroundColor = "yellow";
            document.getElementById("amarelo").style.boxShadow = "0px 0px 30px yellow";

            cor = 2;

        } else {

            document.getElementById("verde").style.backgroundColor = "green";
            document.getElementById("verde").style.boxShadow = "0px 0px 30px green";

            cor = 0;
        }

    }, 1000);
}

function parar() {
    clearInterval(intervalo);
    apagar();
}