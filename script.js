// Projeto: Cidades Verdes e Inteligentes 🌿
// Script Unificado: Conteúdo da Referência + Cálculos Interativos

// Base de dados massiva e com textos longos expandidos para a maquete
const dados = [
    {
        numero: "01",
        titulo: "🌱 Vantagens da Agricultura Urbana em Larga Escala",
        sub: "Segurança alimentar e regulação de microclimas locais",
        texto: "A agricultura urbana vai muito além do simples cultivo doméstico de hortaliças. Ao implementar fazendas verticais automatizadas e estufas hidropônicas em coberturas de arranha-céus, conseguimos mitigar drasticamente o efeito de 'ilhas de calor' que sufoca os grandes centros urbanos. Adicionalmente, a produção hiperlocal reduz a dependência de transportes logísticos de longa distância, oferecendo vegetais frescos diretamente para as comunidades locais, impulsionando a segurança alimentar e diminuindo o desperdício de insumos em até 40%."
    },
    {
        numero: "02",
        titulo: "⚙️ Como Funciona o Ecossistema Tecnológico Urbano",
        sub: "A internet das coisas (IoT) a serviço do gerenciamento ecológico",
        texto: "A espinha dorsal de uma cidade verde digital baseia-se em redes densas de sensores IoT alimentados por mini painéis solares. Estes dispositivos medem continuamente a umidade do solo, a saturação de CO2 no ar e a radiação ultravioleta das praças públicas. Os dados coletados são enviados para algoritmos que controlam a irrigação automatizada por gotejamento, garantindo que as plantas recebam a quantidade exata de água necessária, prevenindo qualquer tipo de desperdício hídrico urbano."
    },
    {
        numero: "03",
        titulo: "🌍 O Verdadeiro Impacto Ambiental Global das Cidades",
        sub: "Descarbonização sistêmica e filtragem ativa de poluentes",
        texto: "Estudos recentes apontam que a conversão de apenas 20% das superfícies cimentadas de uma metrópole em fachadas vivas e corredores ecológicos pode capturar toneladas de gases do efeito estufa anualmente. As folhas das árvores agem como filtros biológicos naturais, retendo o material particulado expelido por escapamentos que causa graves doenças respiratórias na população. O resultado direto é uma redução nos gastos de saúde pública e uma melhora drástica no índice de qualidade do ar."
    },
    {
        numero: "04",
        titulo: "🌿 Sustentabilidade Holística e Economia Circular",
        sub: "Fechando os ciclos de resíduos e gerando novas matrizes",
        texto: "Aplicar a sustentabilidade nas cidades inteligentes significa extinguir o conceito tradicional de 'lixo'. Todo o resíduo orgânico coletado das podas urbanas e das fazendas verticais é direcionado para biodigestores locais, gerando biogás para frotas de transporte público e adubo orgânico de altíssima qualidade para reiniciar o ciclo produtivo. Essa abordagem circular reduz os custos de manutenção governamental e promove um ciclo econômico limpo e autossustentável."
    },
    {
        numero: "05",
        titulo: "🏢 Tecnologia de Telhados Verdes e Retenção Pluvial",
        sub: "Prevenção de enchentes através da infraestrutura viva",
        texto: "Os telhados verdes modernos funcionam como esponjas arquitetônicas de alta eficiência. Durante tempestades volumosas, as camadas de substrato e vegetação absorvem até 70% da água da chuva que sobrecarregaria as galerias pluviais. A água retida passa por uma filtragem natural pelas raízes e é liberada gradativamente de volta para a atmosfera via evapotranspiração, resfriando o prédio e dispensando o uso massivo de aparelhos de ar-condicionado."
    }
];

/* ========================================================
   LÓGICA DA INTERFACE DE REFERÊNCIA (MAQUETE)
======================================================== */

function irPara(id){
    const el = document.getElementById(id);
    if(el) el.scrollIntoView({ behavior: "smooth" });
    
    document.querySelectorAll('.menu div').forEach(div => div.classList.remove('active'));
    if(id === 'home') document.getElementById('nav-home')?.classList.add('active');
    if(id === 'info') document.getElementById('nav-info')?.classList.add('active');
    if(id === 'news') document.getElementById('nav-news')?.classList.add('active');
}

function executarLogin() {
    alert("🔐 [Login] Redirecionando para o portal de autenticação segura do cidadão eco-ativo...");
}

function executarCadastro() {
    alert("📝 [Sign Up] Abrindo formulário de registro no banco de dados ecológicos de Green Cities!");
}

let contadorWidgets = 3;
function adicionarNovoWidget() {
    const container = document.getElementById("widgetsContainer");
    if(!container) return;
    const emojis = ["🌳", "💧", "🔋", "🚲", "🐝"];
    const emojiAleatorio = emojis[Math.floor(Math.random() * emojis.length)];
    
    const novoId = `widget${contadorWidgets}`;
    const novoWidget = document.createElement("div");
    novoWidget.className = "widget-item";
    novoWidget.id = novoId;
    novoWidget.innerHTML = `<button class="close-btn" onclick="fecharWidget('${novoId}')">×</button> ${emojiAleatorio}`;
    
    container.appendChild(novoWidget);
    contadorWidgets++;
}

function fecharWidget(id) {
    const elemento = document.getElementById(id);
    if(elemento) {
        elemento.style.opacity = "0";
        elemento.style.transform = "scale(0.5)";
        setTimeout(() => { elemento.remove(); }, 300);
    }
}

function saibaMais(){
    const infoDiv = document.getElementById("heroInfo");
    const btn = document.getElementById("readMoreBtn");
    if(!infoDiv || !btn) return;
    
    if (infoDiv.style.display === "none" || infoDiv.style.display === "") {
        infoDiv.style.display = "block";
        infoDiv.innerHTML = `
            <br>
            🌱 <b>Diretrizes de Infraestrutura Urbana do Futuro:</b><br><br>
            As Cidades Verdes Inteligentes operam sob rígidos pilares de bioengenharia civil automatizada para garantir o equilíbrio ecológico:
            <br><br>
            1. <b>Autossuficiência Hídrica Coletiva:</b> Captação automatizada de águas pluviais combinada com centrais locais de purificação e redistribuição secundária.<br>
            2. <b>Matriz Energética Descentralizada:</b> Fachadas prediais cobertas por vidros fotovoltaicos geradores de energia e micro-turbinas eólicas urbanas.<br>
            3. <b>Mobilidade Zero Carbono:</b> Desenho urbanístico planejado para priorizar modais elétricos autônomos integrados e ciclovias arborizadas com sensor térmico.
        `;
        btn.innerText = "Read Less";
    } else {
        infoDiv.style.display = "none";
        btn.innerText = "Read More";
    }
}

function criarPost(i){
    const news = document.getElementById("news");
    if(!news) return;
    news.innerHTML = ""; 

    const dadosSelecionados = dados[i];
    if(!dadosSelecionados) return;

    const post = document.createElement("div");
    post.className = "post";
    post.innerHTML = `
        <div class="post-number">${dadosSelecionados.numero}</div>
        <div class="post-content">
            <h2>${dadosSelecionados.titulo}</h2>
            <h4>${dadosSelecionados.sub}</h4>
            <p>${dadosSelecionados.texto}</p>
        </div>
    `;
    
    news.appendChild(post);

    if(window.innerWidth < 1024) {
        document.getElementById('news').scrollIntoView({ behavior: "smooth" });
    }
}

function blackoutPrevention(tipo) {
    criarPost(tipo);
}


/* ========================================================
   SUA LÓGICA ORIGINAL DE LOGS E CÁLCULOS (PRESERVADA)
======================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* BOTÃO VANTAGENS ADICIONAL */
    const btnVantagens = document.getElementById("btn1");
    if (btnVantagens) {
        btnVantagens.addEventListener("click", () => {
            alert("🌿 As cidades verdes transformam áreas urbanas em espaços sustentáveis, com mais plantas, menos calor e ar mais limpo.");
            console.log("Botão vantagens clicado.");
        });
    }

    /* CÁLCULO DE ÁREA VERDE */
    const btnCalcular = document.getElementById("btnCalcular");
    if (btnCalcular) {
        btnCalcular.addEventListener("click", () => {
            const areaInput = Number(document.getElementById("inputArea")?.value || 0);
            const plantasInput = Number(document.getElementById("inputPlantas")?.value || 0);

            const coberturaTotal = areaInput * plantasInput;
            const resultado = document.getElementById("res");

            if (resultado) {
                resultado.innerHTML = `🌱 Cobertura estimada: <b>${coberturaTotal} m²</b>`;
                resultado.style.color = coberturaTotal > 100 ? "#2e7d32" : "#4caf50";
            }
            console.log("Cálculo da cobertura:", coberturaTotal);
        });
    }

    /* CÁLCULO DE INVESTIMENTO */
    const btnInvestimento = document.getElementById("btnInvestimento");
    if (btnInvestimento) {
        btnInvestimento.addEventListener("click", () => {
            const areaVerde = Number(document.getElementById("inputArea")?.value || 0);
            const custoPorMetro = 150;

            const investimento = areaVerde * custoPorMetro;
            const display = document.getElementById("resultadoDisplay");

            if (display) {
                display.innerHTML = `
                    💰 Investimento estimado: <b>R$ ${investimento.toFixed(2)}</b><br><br>
                    🌿 Benefícios: produção de alimentos, purificação do ar, redução do calor urbano
                `;
                display.style.color = areaVerde > 50 ? "#2e7d32" : "#4caf50";
            }
            console.log("Investimento calculado:", investimento);
        });
    }
});