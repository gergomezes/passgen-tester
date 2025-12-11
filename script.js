document.addEventListener('DOMContentLoaded', function() {
    const translations = {
        en: {
            title: "Password Generator & Tester",
            subtitle: "Create secure passwords and test their strength against various attacks",
            generator: "Password Generator",
            tester: "Password Tester",
            length: "Length:",
            uppercase: "Uppercase (A-Z)",
            lowercase: "Lowercase (a-z)",
            numbers: "Numbers (0-9)",
            special: "Special (!@#$%)",
            generate: "Generate Password",
            copy: "Copy",
            exportTxt: "Export TXT",
            exportCsv: "Export CSV",
            testPassword: "Test Password",
            testStrength: "Test Strength",
            enterPassword: "Enter password to test",
            regexCheck: "Regex Pattern Check",
            crackTime: "Time to Crack Password",
            footer: "Created by: Gergő Mézeš",
            clickGenerate: "Click \"Generate Password\"",
            veryWeak: "Very Weak",
            weak: "Weak",
            medium: "Medium",
            strong: "Strong",
            homePc: "Home PC",
            gamingPc: "Gaming PC",
            gpuCluster: "GPU Cluster",
            botnet: "Botnet",
            supercomputer: "Supercomputer",
            quantum: "Quantum Computer"
        },
        cs: {
            title: "Generátor a Tester Hesel",
            subtitle: "Vytvořte si bezpečná hesla a otestujte jejich sílu proti různým útokům",
            generator: "Generátor hesel",
            tester: "Tester hesel",
            length: "Délka:",
            uppercase: "Velká písmena (A-Z)",
            lowercase: "Malá písmena (a-z)",
            numbers: "Čísla (0-9)",
            special: "Speciální (!@#$%)",
            generate: "Vygenerovat heslo",
            copy: "Kopírovat",
            exportTxt: "Exportovat TXT",
            exportCsv: "Exportovat CSV",
            testPassword: "Testované heslo",
            testStrength: "Otestovat sílu",
            enterPassword: "Zadejte heslo pro test",
            regexCheck: "Kontrola regex vzorů",
            crackTime: "Čas potřebný k prolomení hesla",
            footer: "Created by: Gergő Mézeš",
            clickGenerate: "Klikněte na \"Vygenerovat heslo\"",
            veryWeak: "Velmi slabé",
            weak: "Slabé",
            medium: "Střední",
            strong: "Silné",
            homePc: "Běžný PC",
            gamingPc: "Herní PC",
            gpuCluster: "GPU Cluster",
            botnet: "Botnet",
            supercomputer: "Superpočítač",
            quantum: "Kvantový počítač"
        }
    };

    let currentLanguage = 'en';
    let currentTheme = 'dark';
    let currentPassword = '';
    let history = [];

    const elements = {
        lengthSlider: document.getElementById('length'),
        lengthValue: document.getElementById('lengthValue'),
        uppercaseCheckbox: document.getElementById('uppercase'),
        lowercaseCheckbox: document.getElementById('lowercase'),
        numbersCheckbox: document.getElementById('numbers'),
        specialCheckbox: document.getElementById('special'),
        generateButton: document.getElementById('generate'),
        passwordDisplay: document.getElementById('passwordDisplay'),
        copyButton: document.getElementById('copyBtn'),
        testPasswordInput: document.getElementById('testPassword'),
        testStrengthButton: document.getElementById('testStrength'),
        strengthFill: document.getElementById('strengthFill'),
        strengthText: document.getElementById('strengthText'),
        regexPatterns: document.getElementById('regexPatterns'),
        crackTimes: document.getElementById('crackTimes'),
        themeToggle: document.getElementById('themeToggle'),
        languageToggle: document.getElementById('languageToggle'),
        exportTxtButton: document.getElementById('exportTxt'),
        exportCsvButton: document.getElementById('exportCsv')
    };

    const init = () => {
        loadPreferences();
        setupEventListeners();
        generatePassword();
        updateCrackTimeDisplay();
    };

    const loadPreferences = () => {
        const savedTheme = localStorage.getItem('theme');
        const savedLang = localStorage.getItem('language');
        
        if (savedTheme) {
            currentTheme = savedTheme;
            applyTheme(savedTheme);
        }
        
        if (savedLang) {
            currentLanguage = savedLang;
            updateLanguage(savedLang);
        }
    };

    const setupEventListeners = () => {
        elements.lengthSlider.addEventListener('input', updateLengthValue);
        elements.generateButton.addEventListener('click', generatePassword);
        elements.copyButton.addEventListener('click', copyPassword);
        elements.testStrengthButton.addEventListener('click', testPassword);
        elements.testPasswordInput.addEventListener('input', testPassword);
        elements.themeToggle.addEventListener('click', toggleTheme);
        elements.languageToggle.addEventListener('click', toggleLanguage);
        elements.exportTxtButton.addEventListener('click', exportToTxt);
        elements.exportCsvButton.addEventListener('click', exportToCsv);
    };

    const updateLengthValue = () => {
        elements.lengthValue.textContent = elements.lengthSlider.value;
    };

    const generatePassword = () => {
        const length = parseInt(elements.lengthSlider.value);
        const uppercase = elements.uppercaseCheckbox.checked;
        const lowercase = elements.lowercaseCheckbox.checked;
        const numbers = elements.numbersCheckbox.checked;
        const special = elements.specialCheckbox.checked;

        let charset = '';
        if (uppercase) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        if (lowercase) charset += 'abcdefghijklmnopqrstuvwxyz';
        if (numbers) charset += '0123456789';
        if (special) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?';

        if (charset === '') {
            alert('Select at least one character type!');
            return;
        }

        let password = '';
        const array = new Uint32Array(length);
        window.crypto.getRandomValues(array);
        
        for (let i = 0; i < length; i++) {
            password += charset[array[i] % charset.length];
        }

        currentPassword = password;
        updatePasswordDisplay(password);
        elements.testPasswordInput.value = password;
        testPassword();
    };

    const updatePasswordDisplay = (password) => {
        const copyText = translations[currentLanguage].copy;
        elements.passwordDisplay.innerHTML = `
            <span class="password-text">${password}</span>
            <button class="copy-btn" id="copyBtn"><i class="fas fa-copy"></i> ${copyText}</button>
        `;
        document.getElementById('copyBtn').addEventListener('click', copyPassword);
    };

    const copyPassword = () => {
        navigator.clipboard.writeText(currentPassword).then(() => {
            const copyBtn = document.getElementById('copyBtn');
            copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
            copyBtn.style.background = '#4CAF50';
            setTimeout(() => {
                const copyText = translations[currentLanguage].copy;
                copyBtn.innerHTML = `<i class="fas fa-copy"></i> ${copyText}`;
                copyBtn.style.background = '';
            }, 2000);
        });
    };

    const testPassword = () => {
        const password = elements.testPasswordInput.value;
        if (!password) {
            resetStrengthMeter();
            return;
        }

        const score = calculatePasswordScore(password);
        updateStrengthMeter(score);
        updateRegexPatterns(password);
        calculateCrackTimes(password);
    };

    const calculatePasswordScore = (password) => {
        let score = 0;
        if (password.length >= 8) score++;
        if (password.length >= 12) score++;
        if (password.length >= 16) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[a-z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;
        if (password.length > 20) score++;
        if (!/(.)\1{2,}/.test(password)) score++;

        return Math.min(8, score);
    };

    const resetStrengthMeter = () => {
        elements.strengthFill.style.width = '0%';
        elements.strengthText.textContent = translations[currentLanguage].enterPassword;
        elements.strengthFill.style.background = '#6c757d';
    };

    const updateStrengthMeter = (score) => {
        const percentage = Math.min(100, score * 12.5);
        elements.strengthFill.style.width = percentage + '%';

        let strength, color;
        if (score <= 2) {
            strength = translations[currentLanguage].veryWeak;
            color = '#f72585';
        } else if (score <= 4) {
            strength = translations[currentLanguage].weak;
            color = '#ff9e00';
        } else if (score <= 6) {
            strength = translations[currentLanguage].medium;
            color = '#4cc9f0';
        } else {
            strength = translations[currentLanguage].strong;
            color = '#4CAF50';
        }

        elements.strengthFill.style.background = color;
        elements.strengthText.textContent = `${strength} (${score}/8)`;
    };

    const updateRegexPatterns = (password) => {
        const patterns = [
            { name: 'At least 8 characters', regex: /.{8,}/ },
            { name: 'Contains uppercase letters', regex: /[A-Z]/ },
            { name: 'Contains lowercase letters', regex: /[a-z]/ },
            { name: 'Contains numbers', regex: /[0-9]/ },
            { name: 'Contains special characters', regex: /[^A-Za-z0-9]/ },
            { name: 'No repeating characters', regex: /^(?!.*(.).*\1)/ },
            { name: 'No common words', regex: /^(?!.*(password|123456|qwerty|admin|letmein))/i }
        ];

        elements.regexPatterns.innerHTML = '';
        patterns.forEach(pattern => {
            const isValid = pattern.regex.test(password);
            const item = document.createElement('div');
            item.className = 'regex-item';
            item.innerHTML = `
                <span class="regex-status ${isValid ? 'regex-valid' : 'regex-invalid'}"></span>
                ${pattern.name}: ${isValid ? '✓' : '✗'}
            `;
            elements.regexPatterns.appendChild(item);
        });
    };

    const calculateCrackTimes = (password) => {
        const hashesPerSecond = {
            homePc: 1e6,
            gamingPc: 1e9,
            gpuCluster: 1e12,
            botnet: 1e13,
            supercomputer: 1e15,
            quantum: 1e24
        };

        const charsetSize = calculateCharsetSize(password);
        const possibleCombinations = Math.pow(charsetSize, password.length);
        const seconds = possibleCombinations / hashesPerSecond.homePc;

        const times = [
            { 
                name: translations[currentLanguage].homePc,
                icon: 'fas fa-desktop',
                time: formatTime(seconds / hashesPerSecond.homePc)
            },
            { 
                name: translations[currentLanguage].gamingPc,
                icon: 'fas fa-gamepad',
                time: formatTime(seconds / hashesPerSecond.gamingPc)
            },
            { 
                name: translations[currentLanguage].gpuCluster,
                icon: 'fas fa-server',
                time: formatTime(seconds / hashesPerSecond.gpuCluster)
            },
            { 
                name: translations[currentLanguage].botnet,
                icon: 'fas fa-network-wired',
                time: formatTime(seconds / hashesPerSecond.botnet)
            },
            { 
                name: translations[currentLanguage].supercomputer,
                icon: 'fas fa-microchip',
                time: formatTime(seconds / hashesPerSecond.supercomputer)
            },
            { 
                name: translations[currentLanguage].quantum,
                icon: 'fas fa-atom',
                time: formatTime(seconds / hashesPerSecond.quantum)
            }
        ];

        updateCrackTimeDisplay(times);
    };

    const calculateCharsetSize = (password) => {
        let size = 0;
        if (/[a-z]/.test(password)) size += 26;
        if (/[A-Z]/.test(password)) size += 26;
        if (/[0-9]/.test(password)) size += 10;
        if (/[^A-Za-z0-9]/.test(password)) size += 20;
        return size || 1;
    };

    const formatTime = (seconds) => {
        if (seconds < 0.001) return '< 1 second';
        if (seconds < 1) return '< 1 second';
        if (seconds < 60) return `${seconds.toFixed(1)} seconds`;
        
        const minutes = seconds / 60;
        if (minutes < 60) return `${minutes.toFixed(1)} minutes`;
        
        const hours = minutes / 60;
        if (hours < 24) return `${hours.toFixed(1)} hours`;
        
        const days = hours / 24;
        if (days < 365) return `${days.toFixed(1)} days`;
        
        const years = days / 365;
        if (years < 1000) return `${years.toFixed(1)} years`;
        
        const millennia = years / 1000;
        if (millennia < 1e6) return `${millennia.toFixed(1)} millennia`;
        
        return `${(millennia / 1e6).toFixed(1)} million years`;
    };

    const updateCrackTimeDisplay = (times = null) => {
        if (!times) {
            const defaultTimes = [
                { name: translations[currentLanguage].homePc, icon: 'fas fa-desktop', time: 'N/A' },
                { name: translations[currentLanguage].gamingPc, icon: 'fas fa-gamepad', time: 'N/A' },
                { name: translations[currentLanguage].gpuCluster, icon: 'fas fa-server', time: 'N/A' },
                { name: translations[currentLanguage].botnet, icon: 'fas fa-network-wired', time: 'N/A' },
                { name: translations[currentLanguage].supercomputer, icon: 'fas fa-microchip', time: 'N/A' },
                { name: translations[currentLanguage].quantum, icon: 'fas fa-atom', time: 'N/A' }
            ];
            times = defaultTimes;
        }

        elements.crackTimes.innerHTML = '';
        times.forEach(item => {
            const card = document.createElement('div');
            card.className = 'crack-card';
            card.innerHTML = `
                <div class="crack-icon"><i class="${item.icon}"></i></div>
                <div class="crack-title">${item.name}</div>
                <div class="crack-time">${item.time}</div>
            `;
            elements.crackTimes.appendChild(card);
        });
    };

    const toggleTheme = () => {
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(currentTheme);
        localStorage.setItem('theme', currentTheme);
    };

    const applyTheme = (theme) => {
        document.body.classList.remove('dark-mode', 'light-mode');
        document.body.classList.add(`${theme}-mode`);
        
        const icon = theme === 'dark' ? 'fa-moon' : 'fa-sun';
        const text = theme === 'dark' ? 'Dark Mode' : 'Light Mode';
        elements.themeToggle.innerHTML = `<i class="fas ${icon}"></i> ${text}`;
    };

    const toggleLanguage = () => {
        currentLanguage = currentLanguage === 'en' ? 'cs' : 'en';
        updateLanguage(currentLanguage);
        localStorage.setItem('language', currentLanguage);
    };

    const updateLanguage = (lang) => {
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[lang][key]) {
                element.textContent = translations[lang][key];
            }
        });
        
        elements.languageToggle.innerHTML = `<i class="fas fa-language"></i> ${lang.toUpperCase()}`;
        elements.testPasswordInput.placeholder = lang === 'en' ? 'Enter or paste password to test' : 'Zadejte nebo vložte heslo k otestování';
        
        if (currentPassword) {
            updatePasswordDisplay(currentPassword);
        }
        
        testPassword();
    };

    const exportToTxt = () => {
        const data = [
            'Password Generator & Tester - Export',
            '=====================================',
            '',
            `Generated Password: ${currentPassword || 'None'}`,
            `Tested Password: ${elements.testPasswordInput.value || 'None'}`,
            `Strength: ${elements.strengthText.textContent}`,
            '',
            'Time to Crack Estimates:',
            ...Array.from(elements.crackTimes.querySelectorAll('.crack-card')).map(card => {
                const title = card.querySelector('.crack-title').textContent;
                const time = card.querySelector('.crack-time').textContent;
                return `${title}: ${time}`;
            })
        ].join('\n');

        downloadFile(data, 'password_export.txt', 'text/plain');
    };

    const exportToCsv = () => {
        const data = [
            ['Type', 'Value'],
            ['Generated Password', currentPassword || ''],
            ['Tested Password', elements.testPasswordInput.value || ''],
            ['Strength Score', elements.strengthText.textContent],
            ['', ''],
            ['System', 'Time to Crack'],
            ...Array.from(elements.crackTimes.querySelectorAll('.crack-card')).map(card => [
                card.querySelector('.crack-title').textContent,
                card.querySelector('.crack-time').textContent
            ])
        ].map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');

        downloadFile(data, 'password_export.csv', 'text/csv');
    };

    const downloadFile = (content, filename, type) => {
        const blob = new Blob([content], { type });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    init();
});