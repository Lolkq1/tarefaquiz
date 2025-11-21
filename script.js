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
const q = document.querySelector("#q")
const question = document.querySelector("#question")
let perguntascount = 0
let recount = 0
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
    tema2.textContent = tema.value
    switchDivs(divtema, divperguntas)
})

btn2.addEventListener("click", () => {
    if (perguntascount <= 3) {
        let oi = {
            pergunta: perguntas.value.toLowerCase(),
            resposta: respostas.value.toLowerCase()
        }
        p.push(oi)
        console.log(perguntascount)
        console.log(p)
        perguntascount++
        if (perguntascount === 3) {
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
        recount++
        if (recount > p.length-1) {
            final()
        }
    } else {
        final()
    }
})