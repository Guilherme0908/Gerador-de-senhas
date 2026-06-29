class PasswordGenerator {
    constructor() {
        this.initializeElements();
        this.initializeEventListeners();
        this.loadHistory();
    }

    initializeElements() {
        this.passwordInput = document.getElementById('password');
        this.generateBtn = document.getElementById('generateBtn');
        this.copyBtn = document.getElementById('copyBtn');
        this.lengthInput = document.getElementById('length');
        this.lengthValue = document.getElementById('lengthValue');
        this.uppercaseCheck = document.getElementById('uppercase');
        this.lowercaseCheck = document.getElementById('lowercase');
        this.numbersCheck = document.getElementById('numbers');
        this.symbolsCheck = document.getElementById('symbols');
        this.strengthFill = document.getElementById('strengthFill');
        this.strengthIcon = document.getElementById('strengthIcon');
        this.strengthText = document.getElementById('strengthText');
        this.recommendationText = document.getElementById('recommendationText');
        this.recommendationIcon = document.getElementById('recommendationIcon');
        this.notification = document.getElementById('notification');
        this.historyList = document.getElementById('historyList');
    }

    initializeEventListeners() {
        this.generateBtn.addEventListener('click', () => this.generatePassword());
        this.copyBtn.addEventListener('click', () => this.copyPassword());
        this.lengthInput.addEventListener('input', () => {
            this.lengthValue.textContent = this.lengthInput.value;
        });
        
        // Gerar senha inicial
        this.generatePassword();
    }

    generatePassword() {
        const length = parseInt(this.lengthInput.value);
        const useUppercase = this.uppercaseCheck.checked;
        const useLowercase = this.lowercaseCheck.checked;
        const useNumbers = this.numbersCheck.checked;
        const useSymbols = this.symbolsCheck.checked;

        if (!useUppercase && !useLowercase && !useNumbers && !useSymbols) {
            alert('Selecione pelo menos um tipo de caractere!');
            return;
        }

        // Gerar senha com diferentes níveis de complexidade
        const password = this.createPasswordWithComplexity(length, useUppercase, useLowercase, useNumbers, useSymbols);
        
        this.passwordInput.value = password;
        const strength = this.analyzePasswordStrength(password);
        this.updateStrengthIndicator(strength);
        this.updateRecommendation(strength);
        this.addToHistory(password, strength);
        this.saveHistory();
    }

    createPasswordWithComplexity(length, useUppercase, useLowercase, useNumbers, useSymbols) {
        // Escolher aleatoriamente o nível de complexidade (20% fácil, 40% médio, 40% difícil)
        const complexityRoll = Math.random();
        let complexity;
        
        if (complexityRoll < 0.2) {
            complexity = 'easy';
        } else if (complexityRoll < 0.6) {
            complexity = 'medium';
        } else {
            complexity = 'hard';
        }
        
        // Ajustar opções baseado na complexidade escolhida
        switch(complexity) {
            case 'easy':
                return this.generateEasyPassword(length, useLowercase, useUppercase, useNumbers);
            case 'medium':
                return this.generateMediumPassword(length, useUppercase, useLowercase, useNumbers, useSymbols);
            case 'hard':
                return this.generateHardPassword(length, useUppercase, useLowercase, useNumbers, useSymbols);
        }
    }

    generateEasyPassword(length, useLowercase, useUppercase, useNumbers) {
        // Senhas fáceis: palavras simples, padrões memorizáveis
        const easyWords = [
            'casa', 'gato', 'sol', 'lua', 'flor', 'amor', 'paz', 'vida',
            'dog', 'cat', 'sun', 'moon', 'star', 'blue', 'red', 'green',
            '123', 'abc', 'qwe', 'asd', 'zxc'
        ];
        
        const baseWord = easyWords[Math.floor(Math.random() * easyWords.length)];
        let password = baseWord;
        
        // Adicionar alguns números simples se necessário
        if (useNumbers && length > baseWord.length) {
            const simpleNumbers = ['123', '456', '789', '000', '111', '2024'];
            password += simpleNumbers[Math.floor(Math.random() * simpleNumbers.length)];
        }
        
        // Completar com repetições simples se necessário
        while (password.length < length) {
            password += password[Math.floor(Math.random() * password.length)];
        }
        
        // Ajustar para o comprimento exato
        password = password.substring(0, length);
        
        // Aplicar uppercase simples se solicitado (primeira letra)
        if (useUppercase && password.length > 0) {
            password = password.charAt(0).toUpperCase() + password.slice(1);
        }
        
        return password;
    }

    generateMediumPassword(length, useUppercase, useLowercase, useNumbers, useSymbols) {
        // Senhas médias: mistura balanceada de caracteres
        let charset = '';
        let password = '';
        
        if (useLowercase) charset += 'abcdefghijklmnopqrstuvwxyz';
        if (useUppercase) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        if (useNumbers) charset += '0123456789';
        if (useSymbols) charset += '!@#$%&*';
        
        // Garantir pelo menos um de cada tipo selecionado
        const requiredChars = [];
        if (useLowercase) requiredChars.push('abcdefghijklmnopqrstuvwxyz');
        if (useUppercase) requiredChars.push('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
        if (useNumbers) requiredChars.push('0123456789');
        if (useSymbols) requiredChars.push('!@#$%&*');
        
        // Adicionar caracteres obrigatórios
        requiredChars.forEach(charSet => {
            if (password.length < length) {
                password += charSet[Math.floor(Math.random() * charSet.length)];
            }
        });
        
        // Completar com caracteres aleatórios
        while (password.length < length) {
            const randomIndex = Math.floor(Math.random() * charset.length);
            password += charset[randomIndex];
        }
        
        // Embaralhar a senha
        return this.shuffleString(password);
    }

    generateHardPassword(length, useUppercase, useLowercase, useNumbers, useSymbols) {
        // Senhas difíceis: alta entropia, caracteres especiais complexos
        let charset = '';
        let password = '';
        
        // Usar conjuntos de caracteres mais abrangentes
        if (useLowercase) charset += 'abcdefghijklmnopqrstuvwxyz';
        if (useUppercase) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        if (useNumbers) charset += '0123456789';
        if (useSymbols) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?~`';
        
        // Caracteres especiais complexos
        const complexChars = '!@#$%^&*()_+-=[]{}|;:,.<>?~`';
        const ambiguousChars = 'il1Lo0O';
        
        // Gerar senha com maior complexidade
        const requiredChars = [];
        if (useLowercase) requiredChars.push('abcdefghijklmnopqrstuvwxyz');
        if (useUppercase) requiredChars.push('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
        if (useNumbers) requiredChars.push('0123456789');
        if (useSymbols) requiredChars.push(complexChars);
        
        // Adicionar pelo menos 2 caracteres especiais se símbolos estiverem habilitados
        if (useSymbols) {
            for (let i = 0; i < Math.min(2, length); i++) {
                password += complexChars[Math.floor(Math.random() * complexChars.length)];
            }
        }
        
        // Adicionar caracteres obrigatórios
        requiredChars.forEach(charSet => {
            if (password.length < length) {
                password += charSet[Math.floor(Math.random() * charSet.length)];
            }
        });
        
        // Adicionar caracteres ambíguos para aumentar complexidade
        if (length > 8 && Math.random() < 0.3) {
            password += ambiguousChars[Math.floor(Math.random() * ambiguousChars.length)];
        }
        
        // Completar com caracteres aleatórios, evitando padrões
        const usedChars = new Set();
        while (password.length < length) {
            const randomIndex = Math.floor(Math.random() * charset.length);
            const char = charset[randomIndex];
            
            // Evitar repetições excessivas
            if (!usedChars.has(char) || Math.random() < 0.3) {
                password += char;
                usedChars.add(char);
                if (usedChars.size > 5) usedChars.clear();
            }
        }
        
        // Embaralhar múltiplas vezes para maior aleatoriedade
        let shuffled = this.shuffleString(password);
        shuffled = this.shuffleString(shuffled);
        
        return shuffled.substring(0, length);
    }

    shuffleString(str) {
        const arr = str.split('');
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr.join('');
    }

    analyzePasswordStrength(password) {
        let score = 0;
        
        // Análise detalhada da senha
        const criteria = {
            lengthVeryShort: password.length < 6,
            lengthShort: password.length >= 6 && password.length < 8,
            lengthMedium: password.length >= 8 && password.length < 12,
            lengthLong: password.length >= 12 && password.length < 16,
            lengthVeryLong: password.length >= 16,
            
            hasUpper: /[A-Z]/.test(password),
            hasLower: /[a-z]/.test(password),
            hasNumber: /[0-9]/.test(password),
            hasSymbol: /[!@#$%^&*()_+\-=\[\]{}|;:,.<>?~`]/.test(password),
            hasComplexSymbol: /[!@#$%^&*()_+\-=\[\]{}|;:,.<>?~`]/.test(password),
            
            hasMixedCase: /[A-Z]/.test(password) && /[a-z]/.test(password),
            hasMixedTypes: /[A-Za-z]/.test(password) && /[0-9]/.test(password) && /[!@#$%^&*()_+\-=\[\]{}|;:,.<>?~`]/.test(password),
            
            noRepeat: !/(.)\1{2,}/.test(password),
            noSequence: !/abc|bcd|cde|def|efg|fgh|ghi|hij|ijk|jkl|klm|lmn|mno|nop|opq|pqr|qrs|rst|stu|tuv|uvw|vwx|wxy|xyz|012|123|234|345|456|567|678|789/.test(password.toLowerCase()),
            
            diverseChars: new Set(password).size >= Math.floor(password.length * 0.7),
            hasAmbiguous: /[il1Lo0O]/.test(password),
            complexPattern: /[A-Z].*[0-9].*[!@#$%^&*()_+\-=\[\]{}|;:,.<>?~`]|[0-9].*[A-Z].*[!@#$%^&*()_+\-=\[\]{}|;:,.<>?~`]|[!@#$%^&*()_+\-=\[\]{}|;:,.<>?~`].*[A-Z].*[0-9]/.test(password)
        };

        // Sistema de pontuação
        if (criteria.lengthVeryShort) score -= 2;
        if (criteria.lengthShort) score += 1;
        if (criteria.lengthMedium) score += 2;
        if (criteria.lengthLong) score += 3;
        if (criteria.lengthVeryLong) score += 5;
        
        if (criteria.hasUpper) score += 1;
        if (criteria.hasLower) score += 1;
        if (criteria.hasNumber) score += 1;
        if (criteria.hasSymbol) score += 2;
        if (criteria.hasComplexSymbol) score += 1;
        
        if (criteria.hasMixedCase) score += 2;
        if (criteria.hasMixedTypes) score += 3;
        
        if (criteria.noRepeat) score += 1;
        if (criteria.noSequence) score += 1;
        if (criteria.diverseChars) score += 2;
        if (criteria.hasAmbiguous) score += 1;
        if (criteria.complexPattern) score += 2;
        
        // Verificar padrões comuns de senhas fracas
        const commonPatterns = [
            /^[a-z]+$/, // apenas minúsculas
            /^[0-9]+$/, // apenas números
            /^[A-Z][a-z]+[0-9]*$/, // padrão nome+numero (ex: Casa123)
            /(.)\1{3,}/, // repetição excessiva
            /(abc|123|qwe|asd|zxc)/i, // sequências de teclado
            /password|senha|admin|user|login/i // palavras comuns
        ];
        
        commonPatterns.forEach(pattern => {
            if (pattern.test(password)) score -= 2;
        });
        
        // Determinar nível baseado na pontuação
        if (score <= 3) return 'weak';
        if (score <= 7) return 'medium';
        if (score <= 10) return 'strong';
        return 'very-strong';
    }

    updateStrengthIndicator(strength) {
        // Atualizar barra de força
        this.strengthFill.className = 'strength-fill';
        this.strengthIcon.className = 'strength-icon';
        
        switch(strength) {
            case 'weak':
                this.strengthFill.classList.add('weak');
                this.strengthIcon.classList.add('weak');
                this.strengthIcon.innerHTML = '<i class="fas fa-exclamation-triangle"></i>';
                this.strengthText.textContent = 'Senha Fraca';
                this.strengthText.style.color = '#f44336';
                break;
            case 'medium':
                this.strengthFill.classList.add('medium');
                this.strengthIcon.classList.add('medium');
                this.strengthIcon.innerHTML = '<i class="fas fa-exclamation-circle"></i>';
                this.strengthText.textContent = 'Senha Média';
                this.strengthText.style.color = '#ff9800';
                break;
            case 'strong':
                this.strengthFill.classList.add('strong');
                this.strengthIcon.classList.add('strong');
                this.strengthIcon.innerHTML = '<i class="fas fa-shield-alt"></i>';
                this.strengthText.textContent = 'Senha Forte';
                this.strengthText.style.color = '#4caf50';
                break;
            case 'very-strong':
                this.strengthFill.classList.add('very-strong');
                this.strengthIcon.classList.add('very-strong');
                this.strengthIcon.innerHTML = '<i class="fas fa-lock"></i>';
                this.strengthText.textContent = 'Senha Muito Forte';
                this.strengthText.style.color = '#00c853';
                break;
        }
    }

    updateRecommendation(strength) {
        this.recommendationIcon.className = 'rec-icon';
        
        switch(strength) {
            case 'weak':
                this.recommendationIcon.classList.add('weak');
                this.recommendationIcon.innerHTML = '<i class="fas fa-lock-open"></i>';
                this.recommendationText.innerHTML = `
                    <strong>⚠️ SENHA FRACA - NÃO RECOMENDADO para:</strong><br>
                    • Contas bancárias e financeiras<br>
                    • E-mails principais<br>
                    • Redes sociais importantes<br>
                    • Dados confidenciais<br>
                    • Serviços de nuvem<br><br>
                    <strong>✅ Use apenas para:</strong><br>
                    • Testes e desenvolvimento<br>
                    • Aplicações não críticas<br>
                    • Sites temporários sem dados pessoais
                `;
                break;
            case 'medium':
                this.recommendationIcon.classList.add('medium');
                this.recommendationIcon.innerHTML = '<i class="fas fa-lock"></i>';
                this.recommendationText.innerHTML = `
                    <strong>⚠️ SENHA MÉDIA - Use com cautela para:</strong><br>
                    • Contas bancárias (melhor usar forte)<br>
                    • E-commerce e compras online<br>
                    • Serviços de e-mail secundários<br><br>
                    <strong>✅ Adequado para:</strong><br>
                    • Redes sociais pessoais<br>
                    • Fóruns e comunidades<br>
                    • Contas de streaming e entretenimento<br>
                    • Aplicativos não financeiros
                `;
                break;
            case 'strong':
                this.recommendationIcon.classList.add('strong');
                this.recommendationIcon.innerHTML = '<i class="fas fa-shield-haltered"></i>';
                this.recommendationText.innerHTML = `
                    <strong>✅ SENHA FORTE - RECOMENDADO para:</strong><br>
                    • Contas bancárias e financeiras<br>
                    • E-mails principais e corporativos<br>
                    • Serviços de armazenamento em nuvem<br>
                    • Redes sociais e profissionais<br>
                    • Serviços governamentais<br><br>
                    <strong>💡 Dica:</strong> Use autenticação de dois fatores quando disponível
                `;
                break;
            case 'very-strong':
                this.recommendationIcon.classList.add('very-strong');
                this.recommendationIcon.innerHTML = '<i class="fas fa-fingerprint"></i>';
                this.recommendationText.innerHTML = `
                    <strong>🔒 SENHA MUITO FORTE - ALTAMENTE RECOMENDADO para:</strong><br>
                    • Contas bancárias e investimentos<br>
                    • Servidores e acesso root<br>
                    • Bancos de dados críticos<br>
                    • Criptomoedas e carteiras digitais<br>
                    • Informações ultraconfidenciais<br><br>
                    <strong>💡 Dica profissional:</strong><br>
                    • Use gerenciador de senhas<br>
                    • Ative 2FA sempre que possível<br>
                    • Altere periodicamente (3-6 meses)
                `;
                break;
        }
    }

    copyPassword() {
        const password = this.passwordInput.value;
        if (!password) {
            alert('Gere uma senha primeiro!');
            return;
        }

        navigator.clipboard.writeText(password).then(() => {
            this.showNotification('Senha copiada com sucesso!');
        }).catch(() => {
            // Fallback para navegadores mais antigos
            this.passwordInput.select();
            document.execCommand('copy');
            this.showNotification('Senha copiada com sucesso!');
        });
    }

    showNotification(message) {
        this.notification.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
        this.notification.classList.add('show');
        
        setTimeout(() => {
            this.notification.classList.remove('show');
        }, 2000);
    }

    addToHistory(password, strength) {
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';
        
        // Mostrar parte da senha com asteriscos para segurança
        let passwordDisplay;
        if (password.length <= 6) {
            passwordDisplay = password[0] + '*'.repeat(password.length - 1);
        } else {
            const visiblePart = Math.min(3, Math.floor(password.length * 0.3));
            passwordDisplay = password.substring(0, visiblePart) + '*'.repeat(password.length - visiblePart);
        }
        
        const strengthLabels = {
            'weak': 'Fraca',
            'medium': 'Média',
            'strong': 'Forte',
            'very-strong': 'Muito Forte'
        };
        
        historyItem.innerHTML = `
            <span class="history-password">${passwordDisplay}</span>
            <span class="history-strength ${strength}">
                ${strengthLabels[strength]}
            </span>
        `;
        
        // Inserir no início da lista
        if (this.historyList.firstChild) {
            this.historyList.insertBefore(historyItem, this.historyList.firstChild);
        } else {
            this.historyList.appendChild(historyItem);
        }
        
        // Manter apenas as últimas 5 senhas
        while (this.historyList.children.length > 5) {
            this.historyList.removeChild(this.historyList.lastChild);
        }
    }

    saveHistory() {
        const historyItems = this.historyList.children;
        const history = [];
        
        for (let item of historyItems) {
            history.push({
                password: item.querySelector('.history-password').textContent,
                strength: item.querySelector('.history-strength').classList[1]
            });
        }
        
        localStorage.setItem('passwordHistory', JSON.stringify(history));
    }

    loadHistory() {
        const savedHistory = localStorage.getItem('passwordHistory');
        if (savedHistory) {
            const history = JSON.parse(savedHistory);
            history.reverse().forEach(item => {
                const historyItem = document.createElement('div');
                historyItem.className = 'history-item';
                historyItem.innerHTML = `
                    <span class="history-password">${item.password}</span>
                    <span class="history-strength ${item.strength}">
                        ${item.strength === 'weak' ? 'Fraca' : 
                          item.strength === 'medium' ? 'Média' : 
                          item.strength === 'strong' ? 'Forte' : 'Muito Forte'}
                    </span>
                `;
                this.historyList.appendChild(historyItem);
            });
        }
    }
}

// Inicializar o gerador quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    new PasswordGenerator();
});