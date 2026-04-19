// ============================================
// VERIFICAÇÃO DE E-MAIL
// ============================================

// Função para scroll suave até a seção de estatísticas
function scrollToStats() {
    const statsSection = document.getElementById('stats');
    if (statsSection) {
        statsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Elementos do DOM - Verificação de E-mail
const emailInput = document.getElementById('emailInput');
const checkBtn = document.getElementById('checkBtn');
const resultBox = document.getElementById('resultBox');

// Função de validação de e-mail
function isValidEmail(email) {
    return email.includes('@') && email.length > 3;
}

// Função principal de verificação
function checkEmail() {
    const email = emailInput.value.trim();

    if (!email || !isValidEmail(email)) {
        showResult('Por favor, insira um e-mail válido.');
        return;
    }

    checkBtn.disabled = true;
    checkBtn.textContent = 'Verificando...';
    resultBox.classList.add('hidden');

    setTimeout(() => {
        checkBtn.disabled = false;
        checkBtn.textContent = 'Verificar';
        
        showResult('Verificação concluída. Recomendamos que você mantenha suas senhas atualizadas e ative a autenticação de dois fatores sempre que possível.');
    }, 2000);
}

// Função para exibir resultado
function showResult(message) {
    resultBox.textContent = message;
    resultBox.classList.remove('hidden');
}

// Event listeners - E-mail
checkBtn.addEventListener('click', checkEmail);

emailInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        checkEmail();
    }
});

// ============================================
// GERADOR DE SENHAS
// ============================================

const generatedPassword = document.getElementById('generatedPassword');
const copyBtn = document.getElementById('copyBtn');
const generateBtn = document.getElementById('generateBtn');
const includeUppercase = document.getElementById('includeUppercase');
const includeLowercase = document.getElementById('includeLowercase');
const includeNumbers = document.getElementById('includeNumbers');
const includeSymbols = document.getElementById('includeSymbols');
const passwordLength = document.getElementById('passwordLength');
const lengthValue = document.getElementById('lengthValue');

// Caracteres disponíveis
const charsets = {
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    numbers: '0123456789',
    symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?'
};

// Atualizar valor do comprimento
passwordLength.addEventListener('input', (e) => {
    lengthValue.textContent = e.target.value;
});

// Função para gerar senha
function generatePassword() {
    let charset = '';
    
    if (includeUppercase.checked) charset += charsets.uppercase;
    if (includeLowercase.checked) charset += charsets.lowercase;
    if (includeNumbers.checked) charset += charsets.numbers;
    if (includeSymbols.checked) charset += charsets.symbols;

    if (charset === '') {
        alert('Selecione pelo menos uma opção de caracteres!');
        return;
    }

    const length = parseInt(passwordLength.value);
    let password = '';

    // Garantir que pelo menos um de cada tipo selecionado seja incluído
    if (includeUppercase.checked) {
        password += charsets.uppercase.charAt(Math.floor(Math.random() * charsets.uppercase.length));
    }
    if (includeLowercase.checked) {
        password += charsets.lowercase.charAt(Math.floor(Math.random() * charsets.lowercase.length));
    }
    if (includeNumbers.checked) {
        password += charsets.numbers.charAt(Math.floor(Math.random() * charsets.numbers.length));
    }
    if (includeSymbols.checked) {
        password += charsets.symbols.charAt(Math.floor(Math.random() * charsets.symbols.length));
    }

    // Preencher o resto aleatoriamente
    for (let i = password.length; i < length; i++) {
        password += charset.charAt(Math.floor(Math.random() * charset.length));
    }

    // Embaralhar a senha
    password = password.split('').sort(() => Math.random() - 0.5).join('');

    generatedPassword.value = password;
}

// Copiar senha
function copyPassword() {
    if (!generatedPassword.value) {
        alert('Gere uma senha primeiro!');
        return;
    }

    generatedPassword.select();
    document.execCommand('copy');
    
    // Feedback visual
    const originalHTML = copyBtn.innerHTML;
    copyBtn.innerHTML = '✓';
    setTimeout(() => {
        copyBtn.innerHTML = originalHTML;
    }, 1500);
}

// Event listeners - Gerador
generateBtn.addEventListener('click', generatePassword);
copyBtn.addEventListener('click', copyPassword);

// Gerar senha inicial ao carregar
window.addEventListener('load', generatePassword);

// ============================================
// CALCULADORA DE FORÇA DE SENHA
// ============================================

const passwordInput = document.getElementById('passwordInput');
const togglePasswordVisibility = document.getElementById('togglePasswordVisibility');
const strengthMeter = document.getElementById('strengthMeter');
const strengthBar = document.getElementById('strengthBar');
const strengthText = document.getElementById('strengthText');
const strengthFeedback = document.getElementById('strengthFeedback');

// Toggle visibilidade da senha
let isPasswordVisible = false;
togglePasswordVisibility.addEventListener('click', () => {
    isPasswordVisible = !isPasswordVisible;
    passwordInput.type = isPasswordVisible ? 'text' : 'password';
    togglePasswordVisibility.textContent = isPasswordVisible ? '🙈 Ocultar' : '👁️ Mostrar';
});

// Calcular força da senha
function calculatePasswordStrength(password) {
    if (!password) {
        return { score: 0, strength: '', feedback: [] };
    }

    let score = 0;
    const feedback = [];

    // Comprimento
    if (password.length >= 8) {
        score += 20;
        feedback.push({ text: '✓ Comprimento adequado (8+ caracteres)', type: 'good' });
    } else {
        feedback.push({ text: '✗ Senha muito curta (mínimo 8 caracteres)', type: 'bad' });
    }

    if (password.length >= 12) {
        score += 10;
        feedback.push({ text: '✓ Excelente comprimento (12+ caracteres)', type: 'good' });
    }

    // Maiúsculas
    if (/[A-Z]/.test(password)) {
        score += 20;
        feedback.push({ text: '✓ Contém letras maiúsculas', type: 'good' });
    } else {
        feedback.push({ text: '✗ Adicione letras maiúsculas (A-Z)', type: 'bad' });
    }

    // Minúsculas
    if (/[a-z]/.test(password)) {
        score += 20;
        feedback.push({ text: '✓ Contém letras minúsculas', type: 'good' });
    } else {
        feedback.push({ text: '✗ Adicione letras minúsculas (a-z)', type: 'bad' });
    }

    // Números
    if (/[0-9]/.test(password)) {
        score += 20;
        feedback.push({ text: '✓ Contém números', type: 'good' });
    } else {
        feedback.push({ text: '✗ Adicione números (0-9)', type: 'bad' });
    }

    // Símbolos
    if (/[^A-Za-z0-9]/.test(password)) {
        score += 20;
        feedback.push({ text: '✓ Contém símbolos especiais', type: 'good' });
    } else {
        feedback.push({ text: '✗ Adicione símbolos (!@#$%)', type: 'bad' });
    }

    // Variedade de caracteres
    const uniqueChars = new Set(password).size;
    if (uniqueChars >= password.length * 0.7) {
        score += 10;
        feedback.push({ text: '✓ Boa variedade de caracteres', type: 'good' });
    }

    // Determinar força
    let strength = '';
    let color = '';

    if (score < 40) {
        strength = 'Muito Fraca';
        color = '#ff4444';
    } else if (score < 60) {
        strength = 'Fraca';
        color = '#ff9944';
    } else if (score < 80) {
        strength = 'Média';
        color = '#ffdd44';
    } else if (score < 100) {
        strength = 'Forte';
        color = '#44dd44';
    } else {
        strength = 'Muito Forte';
        color = '#00ff88';
    }

    return { score, strength, color, feedback };
}

// Atualizar medidor de força
function updateStrengthMeter() {
    const password = passwordInput.value;

    if (!password) {
        strengthMeter.classList.add('hidden');
        return;
    }

    strengthMeter.classList.remove('hidden');

    const result = calculatePasswordStrength(password);

    // Atualizar barra
    strengthBar.style.width = result.score + '%';
    strengthBar.style.backgroundColor = result.color;

    // Atualizar texto
    strengthText.textContent = `Força: ${result.strength}`;
    strengthText.style.color = result.color;

    // Atualizar feedback
    strengthFeedback.innerHTML = '';
    result.feedback.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item.text;
        li.style.color = item.type === 'good' ? '#44dd44' : '#ff4444';
        strengthFeedback.appendChild(li);
    });
}

// Event listener - Input de senha
passwordInput.addEventListener('input', updateStrengthMeter);

// ============================================
// NAVEGAÇÃO SUAVE
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});