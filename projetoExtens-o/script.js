// --- Rolagem suave até as dicas ---
const btnDicas = document.getElementById("btnDicas");
if (btnDicas) {
  btnDicas.addEventListener("click", () => {
    document.getElementById("dicas").scrollIntoView({ behavior: "smooth" });
  });
}

// --- Menu Hamburguer Responsivo ---
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });
}

// --- Checklist de Segurança ---
const checkboxes = document.querySelectorAll('.security-check');
const checklistResult = document.getElementById('checklist-result');
const resultText = checklistResult ? checklistResult.querySelector('.text') : null;
const resultIcon = checklistResult ? checklistResult.querySelector('.icon') : null;

function checkChecklistStatus() {
  if (!checklistResult) return;
  const allChecked = Array.from(checkboxes).every(box => box.checked);

  if (allChecked) {
    checklistResult.classList.remove('neutral');
    checklistResult.classList.add('safe');
    resultIcon.textContent = "✅";
    resultText.textContent = "Tudo parece correto! Prossiga com atenção.";
  } else {
    checklistResult.classList.remove('safe');
    checklistResult.classList.add('neutral');
    resultIcon.textContent = "⚠️";
    resultText.textContent = "Marque todos os itens acima para garantir sua segurança.";
  }
}

if (checkboxes.length > 0) {
  checkboxes.forEach(box => {
    box.addEventListener('change', checkChecklistStatus);
  });
}

// --- QUIZ INTERATIVO (Lógica Corrigida) ---

// Agora temos explicações separadas para ERRO e ACERTO
const quizExplanations = {
  'q1': {
    correct: "Muito bem! O banco NUNCA liga pedindo senhas ou códigos. Eles já têm acesso ao sistema deles.",
    wrong: "Perigo! Jamais passe sua senha. Se alguém ligar pedindo, desligue na hora, pois é um golpista tentando roubar sua conta."
  },
  'q2': {
    correct: "Exato! Ninguém dá dinheiro ou prêmios de graça na internet. 'Sorteios' que você não participou são sempre armadilhas.",
    wrong: "Cuidado! Essa é a isca mais comum. Ao clicar em 'resgatar', você pode baixar um vírus ou dar acesso ao seu WhatsApp para o criminoso."
  }
};

function checkAnswer(button, isCorrect, qId) { 
  const card = button.parentElement;
  const wrapper = card.parentElement;
  
  // Seleciona a caixa de explicação e o título dela
  const explanationBox = wrapper.querySelector('.quiz-explanation');
  const explanationText = wrapper.querySelector('.explanation-text');
  const explanationTitle = wrapper.querySelector('.quiz-explanation h3');

  const feedback = card.querySelector(".feedback");
  const buttons = card.querySelectorAll(".quiz-btn");
  
  // Trava os botões
  buttons.forEach(btn => {
    btn.disabled = true;
    if (btn !== button) {
      btn.style.opacity = "0.5";
    }
  });

  if (isCorrect) {
    // --- ACERTOU ---
    button.style.backgroundColor = "#d4edda";
    button.style.borderColor = "#28a745";
    button.style.color = "#155724";
    button.style.opacity = "1";
    
    feedback.textContent = "✅ Correto! Muito bem.";
    feedback.style.color = "#28a745";
    
    // Configura o texto de sucesso
    explanationTitle.textContent = "Por que você acertou?";
    explanationTitle.style.color = "#155724"; // Verde escuro
    explanationText.textContent = quizExplanations[qId].correct;
    
    // Mostra a explicação (definitivo)
    explanationBox.classList.add('visible');
    explanationBox.classList.remove('error-style'); // Garante estilo padrão

  } else {
    // --- ERROU ---
    button.style.backgroundColor = "#f8d7da";
    button.style.borderColor = "#dc3545";
    button.style.color = "#721c24";
    button.style.opacity = "1";

    feedback.textContent = "❌ Incorreto. Tente novamente em 5 segundos...";
    feedback.style.color = "#dc3545";

    // Configura o texto de alerta/erro
    explanationTitle.textContent = "Por que isso é perigoso?";
    explanationTitle.style.color = "#721c24"; // Vermelho escuro
    explanationText.textContent = quizExplanations[qId].wrong;
    
    // Mostra a explicação e adiciona estilo de alerta
    explanationBox.classList.add('visible');
    explanationBox.classList.add('error-style');

    // Reseta após 5 segundos
    setTimeout(() => {
      buttons.forEach(btn => {
        btn.disabled = false;
        btn.style.backgroundColor = "white";
        btn.style.color = "black";
        btn.style.borderColor = "#ccc";
        btn.style.opacity = "1"; 
      });

      explanationBox.classList.remove('visible');
      explanationText.textContent = ''; 
      feedback.textContent = "";
      
    }, 5000);
  }
}

// --- Botão de Emergência ---
const btnEmergenciaAbrir = document.querySelector('.btn-emergencia');
const containerPassos = document.getElementById("passos-emergencia");
const btnEmergenciaFechar = document.querySelector('.btn-fechar-emergencia');

function abrirEmergencia() {
  if (btnEmergenciaAbrir && containerPassos) {
    btnEmergenciaAbrir.classList.add('oculto');
    containerPassos.classList.add('mostrar');
  }
}

function fecharEmergencia() {
  if (btnEmergenciaAbrir && containerPassos) {
    containerPassos.classList.remove('mostrar');
    btnEmergenciaAbrir.classList.remove('oculto');
  }
}

if (btnEmergenciaAbrir) {
  btnEmergenciaAbrir.addEventListener('click', abrirEmergencia);
}
if (btnEmergenciaFechar) {
  btnEmergenciaFechar.addEventListener('click', fecharEmergencia);
}