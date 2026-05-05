// 1. Função de Navegação de Telas
function navigateTo(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
}

// 2. Função para o botão "Confirmar Rega" (Cards de Plantio)
function confirmarRega(button) {
    // Altera o texto, visual e desabilita o botão
    button.innerHTML = "Regado ✅";
    button.disabled = true;
    
    // Altera o estilo diretamente para dar o feedback verde
    button.style.backgroundColor = "var(--green-light)";
    button.style.color = "var(--green-dark)";
    button.style.borderColor = "var(--green-dark)";
    button.style.cursor = "default";
    button.style.transform = "none";
    button.style.boxShadow = "none";
}

// 3. Função para Alternar o Status (Tabela Painel e Alertas do ADM)
function toggleStatus(button, acaoOriginal) {
    // Verifica se o botão está no estado de ALERTA (Vermelho)
    if (button.classList.contains('tag-red') || button.classList.contains('bg-red')) {
        
        // Remove a cor vermelha e adiciona a verde
        button.classList.remove('tag-red', 'bg-red');
        button.classList.add('tag-green');
        
        // Altera o texto dependendo se era para Regar ou Colher
        if (acaoOriginal.includes('REGAR')) {
            button.innerHTML = "REGADO ✓";
        } else if (acaoOriginal.includes('COLHER')) {
            button.innerHTML = "COLHIDO ✓";
        } else {
            button.innerHTML = "FEITO ✓";
        }
        
    } else {
        // Se clicar de novo (desfazer), volta para o estado vermelho
        button.classList.remove('tag-green');
        
        // Volta a classe correspondente ao elemento
        if (button.tagName.toLowerCase() === 'button' && !button.classList.contains('card')) {
            button.classList.add('tag-red');
        } else {
            button.classList.add('bg-red');
        }
        
        // Restaura o texto original
        button.innerHTML = acaoOriginal;
    }
}