function getTimes(){
    let tbody = document.getElementById("table-body")

    fetch('./brasileirao.json')
        .then(result => result.json())
        .then(json => 
            tbody.innerHTML = getTimesDoJson(json).join("")
        )
        .then(times => calcularClassificacaoGeral(times))
}

function getTimesDoJson(json){
    
    console.log(json)
    
    //for(let time of times)
    //o map é a mesma coisa, só que em javascript   

    calcularPontos(json.times)
    calcularClassificacaoGeral(json.times)


     return json.times.map(time => {
        
        let classe = calcularClassificacao(time)

        return `
            <tr class="${classe}">
                <td>${time.classificacao}</td>
                <td><img src="${time.escudo}"></td>
                <td>${time.clube}</td>
                <td>${time.pts}</td>
                <td>${time.jogos}</td>
                <td>${time.vit}</td>
                <td>${time.emp}</td>
                <td>${time.der}</td>
                <td>${time.sg}</td>
            </tr>
        `;
    });
}

function calcularPontos(times){
    times.map(time => {
        time.pts = (time.vit * 3) + time.emp
    })

}

function calcularClassificacaoGeral(times){
    console.log(times)
    times = times.sort((a, b) => (b.pts - a.pts))
    times.map (time => {
        time.classificacao = times.indexOf (time) + 1
    })
}


function calcularClassificacao(time){
     let classe = "";

    if (time.classificacao >= 17 && time.classificacao <= 20) {
        classe = "zona-ruim";
    }
    else if (time.classificacao >= 7 && time.classificacao <=12){
        classe = "sul-americana"
    }
    else if (time.classificacao >= 5 && time.classificacao <= 6){
        classe = "pre-liberta"
    }
    else if (time.classificacao >= 1 && time.classificacao <= 4) {
        classe = "liberta";
    }
    

    return classe;
}

getTimes()