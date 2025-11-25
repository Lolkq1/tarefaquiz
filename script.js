let p = []
let r = []
const btn1 = document.querySelector("#btn1")
const btn2 = document.querySelector("#btn2")
const tema = document.querySelector("#tema")
const perguntas = document.querySelector("#perguntas")
const respostas = document.querySelector("#respostas")
const tema2 = document.querySelector("#tema2")
const divtema = document.querySelector("#div_tema")
const divperguntas = document.querySelector("#div_perguntas")
const divquiz = document.querySelector("#div_quiz")
const divfinal = document.querySelector("#div_final")
const q = document.querySelector("#q")
const qtd = document.querySelector("#qtd")
const question = document.querySelector("#question")
const pacertos = document.querySelector("#pacertos")
const perros = document.querySelector("#perros")
let perguntascount = 0
let recount = 0
let nquestoes = 2
function switchDivs(div1, div2) {
    div1.style.display = 'none';
    div2.style.display = 'block';
}


function switchDivsALL(div1) {
    let divs = document.querySelectorAll("div")
    for (x of divs) {
        if (x !== div1) {
            x.style.display = 'none'
        }
    }
}

btn1.addEventListener("click", () => {
    if (qtd.value < 1) {
        alert('insira um numero valido de questoes.')
    } else {
    if (tema.value.length === 0) {
        alert('insira um tema.')

    } else {
        let teste = false
        for (x of tema.value) {
        if (x !== ' ') {
            teste=true
        }
        }   
    if (teste === false) {
        alert('insira um tema.')
    } else {
        nquestoes = qtd.value
        tema2.textContent = tema.value
        switchDivs(divtema, divperguntas)
    }
    }
    }
})

btn2.addEventListener("click", () => {
    if (perguntascount <= nquestoes) {
        let oi = {
            pergunta: perguntas.value.toLowerCase(),
            resposta: respostas.value.toLowerCase()
        }
        p.push(oi)
        perguntascount++
        if (perguntascount >= nquestoes) {
            console.log('resenha')
            q.textContent = p[0].pergunta
            switchDivs(divperguntas, divquiz)
        }
    } else {
        q.textContent = p[0].pergunta
        switchDivs(divperguntas, divquiz)
    }
    perguntas.value = ''
    respostas.value = ''
})

function appendChildren(a, tab) {
    for (x in tab) {
        a.appendChild(tab[x])
    }
}

function final() {
    let acertos = 0
        let erros = 0
        for (x in r) {
            if ((r[x]).toLowerCase() === p[x].resposta) {
                acertos++
            } else {
                erros++
            }
        }
        pacertos.textContent = 'acertos: '+acertos
        perros.textContent = 'erros: '+erros
        for (x in p) {
            let t = document.createElement('p')
            t.textContent = 'pergunta: '+ p[x].pergunta
            let t2 = document.createElement('p')
            t2.textContent = 'resposta correta: '+p[x].resposta
            let t3 = document.createElement('p')
            t3.textContent = 'sua resposta: '+ r[x]
            appendChildren(divfinal, [t, t2, t3])
            
        }
        switchDivs(divquiz, divfinal)
        console.log('acertos:', acertos)
        console.log('erros:', erros)
}
//recount conta em q questao vc ta
// question é o campo q ta a resposta
btn3.addEventListener('click', () => {
    if (recount <= p.length-1) {
        console.log(p[recount])
        r.push(question.value)
        question.value = ''
        q.textContent = p[recount].pergunta
        console.log('1',recount)
        console.log(p.length)
        recount++
        console.log('2:',recount)
        if (recount > p.length-1) {
            final()
        }
    } else {
        final()
    }
})