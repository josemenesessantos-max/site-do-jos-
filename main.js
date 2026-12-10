// 1. Alternância entre Modo Claro e Modo Escuro
const btnTema = document.getElementById('btn-tema');
const body = document.body;

btnTema.addEventListener('click', () => {
    body.classList.toggle('dark-mode');

    if (body.classList.contains('dark-mode')) {
        btnTema.textContent = '☀️ Modo Claro';
    } else {
        btnTema.textContent = '🌙 Modo Escuro';
    }
});

// 2. Interatividade do Quiz sobre o Tema
function verificarResposta(ehCorreta) {
    const feedback = document.getElementById('quiz-feedback');
    
    // Limpa classes anteriores
    feedback.classList.remove('correto', 'incorreto');

    if (ehCorreta) {
        feedback.textContent = '✅ Resposta correta! A combinação entre ferramentas de IA e pensamento crítico humano é o grande diferencial profissional.';
        feedback.classList.add('correto');
    } else {
        feedback.textContent = '❌ Ops! Tente novamente. Nem ignorar a IA nem depender 100% dela sem revisão é o caminho ideal.';
        feedback.classList.add('incorreto');
    }
}