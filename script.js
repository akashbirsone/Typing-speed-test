 // --- Data ---
        const paragraphs = {
            en: [
                "The quick brown fox jumps over the lazy dog. This pangram contains every letter of the English alphabet at least once. It has been used for checking typewriters and computer keyboards for generations.",
                "Success is not final, failure is not fatal: it is the courage to continue that counts. Keep pushing forward even when things get tough, because the only real mistake is stopping before you have started.",
                "Technology is best when it brings people together. We live in an age where information travels at the speed of light, connecting minds across vast oceans and continents in a mere heartbeat.",
                "To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment. Authenticity is a rare currency in modern society, yet it remains the most valuable asset one can possess.",
                "Design is not just what it looks like and feels like. Design is how it works. Good design emphasizes the usefulness of a product whilst disregarding anything that could possibly detract from it."
            ],
            hi: [
                "भारत एक विशाल देश है, जहाँ विभिन्न संस्कृतियों और भाषाओं का संगम होता है। यहाँ की विविधता ही इसकी असली पहचान है, जो इसे दुनिया के अन्य देशों से अलग बनाती है।",
                "सफलता का असली मंत्र कड़ी मेहनत और धैर्य है। यदि आप अपने लक्ष्यों के प्रति ईमानदार हैं, तो कोई भी बाधा आपको रोक नहीं सकती। हमेशा अपनी गलतियों से सीखें और आगे बढ़ें।",
                "शिक्षा जीवन का आधार है। यह न केवल हमें ज्ञान देती है, बल्कि हमारे चरित्र का भी निर्माण करती है। एक शिक्षित समाज ही देश की प्रगति का आधार बन सकता है।",
                "समय बहुत मूल्यवान है, इसे व्यर्थ नहीं गंवाना चाहिए। जो लोग समय की कद्र करते हैं, समय उनकी कद्र करता है। हर पल का सदुपयोग करना ही समझदारी है।",
                "प्रकृति हमारी सबसे अच्छी मित्र है। हमें इसकी रक्षा करनी चाहिए और पर्यावरण को स्वच्छ रखना चाहिए। पेड़ लगाना और जल संरक्षण करना हम सबकी जिम्मेदारी है।"
            ],
            mr: [
                "महाराष्ट्र ही संतांची भूमी आहे. येथे अनेक थोर संत होऊन गेले ज्यांनी समाजाला भक्ती आणि मानवतेचा मार्ग दाखवला. त्यांची शिकवण आजही आपल्यासाठी प्रेरणादायी आहे.",
                "यश मिळवण्यासाठी कष्ट आणि जिद्द आवश्यक असते. अपयशाने खचून न जाता पुन्हा नव्या जोमाने प्रयत्न करणे हेच खऱ्या यशस्वी माणसाचे लक्षण आहे.",
                "वाचनाने माणसाचे मन समृद्ध होते. पुस्तके ही आपली खरी मित्र असतात, जी आपल्याला ज्ञान देतात आणि जगाकडे बघण्याचा नवीन दृष्टिकोन देतात.",
                "निसर्गाचे रक्षण करणे हे आपल कर्तव्य आहे. झाडे लावा, झाडे जगवा हा संदेश आपण सर्वांनी अंमलात आणला पाहिजे. पर्यावरण वाचले तरच आपण वाचू.",
                "शिक्षण हे वाघिणीचे दूध आहे, जो ते प्राशन करेल तो गुरगुरल्याशिवाय राहणार नाही. शिक्षणामुळेच समाजाचा विकास होतो आणि अंधश्रद्धा दूर होते."
            ]
        };

        // --- DOM Elements ---
        const typingText = document.querySelector("#typing-text");
        const inpField = document.querySelector("#input-field");
        const timeDisplay = document.querySelector("#time-left");
        const mistakeDisplay = document.querySelector("#mistake-display");
        const wpmDisplay = document.querySelector("#wpm-display");
        const accDisplay = document.querySelector("#accuracy-display");
        const btnGroup = document.querySelectorAll(".time-btn");
        const progressBar = document.querySelector("#progress-bar");
        const focusOverlay = document.querySelector("#focus-overlay");
        const langSelect = document.querySelector("#language-select");
        const keyboard = document.querySelector("#virtual-keyboard");
        
        // Modal Elements
        const modal = document.querySelector("#result-modal");
        const modalContent = document.querySelector("#result-content");
        const modalWpm = document.querySelector("#modal-wpm");
        const modalAcc = document.querySelector("#modal-acc");
        const modalCpm = document.querySelector("#modal-cpm");
        const modalMistakes = document.querySelector("#modal-mistakes");

        // --- State Variables ---
        let timer;
        let maxTime = 30;
        let timeLeft = maxTime;
        let charIndex = 0;
        let mistakes = 0;
        let isTyping = false;
        let correctChars = 0;
        let currentLang = 'en';

        // --- Initialization ---
        function loadParagraph() {
            const langData = paragraphs[currentLang];
            const ranIndex = Math.floor(Math.random() * langData.length);
            typingText.innerHTML = "";
            
            // Adjust Line Height and Fonts based on Lang
            if (currentLang === 'hi' || currentLang === 'mr') {
                typingText.classList.add('lang-hi');
            } else {
                typingText.classList.remove('lang-hi');
            }

            // Split Logic
            langData[ranIndex].split("").forEach(char => {
                let span = `<span>${char}</span>`;
                typingText.innerHTML += span;
            });
            typingText.querySelectorAll("span")[0].classList.add("active");
            
            // Reset scroll
            typingText.parentElement.scrollTop = 0;
        }

        function initTyping(e) {
            // Note: This function is kept for reference but logic is primarily in 'input' event listener below
        }

        // Handle Input Event
        inpField.addEventListener("input", (e) => {
            if(timeLeft <= 0) return;
            
            const chars = typingText.querySelectorAll("span");
            let val = inpField.value;

            if (val === null) return;

            // Handle Backspace
            if (val.length < charIndex) {
                charIndex--;
                if(chars[charIndex].classList.contains("incorrect")) {
                    mistakes--;
                }
                chars[charIndex].classList.remove("correct", "incorrect", "active");
                chars[charIndex].classList.add("active");
                if (chars[charIndex+1]) chars[charIndex+1].classList.remove("active");
            } 
            // Handle Typing
            else if (val.length > charIndex) {
                if(!isTyping) {
                    timer = setInterval(initTimer, 1000);
                    isTyping = true;
                }

                let typedChar = val.slice(-1); 
                
                if(charIndex >= chars.length) {
                    inpField.value = val.slice(0, -1);
                    return;
                }

                if(chars[charIndex].innerText === typedChar) {
                    chars[charIndex].classList.add("correct");
                    correctChars++;
                } else {
                    mistakes++;
                    chars[charIndex].classList.add("incorrect");
                }
                
                chars[charIndex].classList.remove("active");
                charIndex++;
                
                if(charIndex < chars.length) {
                    chars[charIndex].classList.add("active");
                    
                    // Auto Scroll Logic
                    let charElem = chars[charIndex];
                    let wrapper = typingText.parentElement;
                    
                    // Check if char is near bottom of viewable area
                    if(charElem.offsetTop > wrapper.scrollTop + wrapper.offsetHeight - 50) {
                        wrapper.scrollTop += 40; 
                    }
                } else {
                    clearInterval(timer);
                    finishGame();
                }
            }
            
            // Stats
            mistakeDisplay.innerText = mistakes;
            let accuracy = charIndex > 0 ? Math.round(((charIndex - mistakes) / charIndex) * 100) : 100;
            accDisplay.innerText = accuracy + "%";
            
            let timeSpent = maxTime - timeLeft;
            if (timeSpent > 0) {
                let wpm = Math.round(((charIndex / 5) / (timeSpent / 60)));
                wpmDisplay.innerText = wpm;
            }
        });

        function initTimer() {
            if(timeLeft > 0) {
                timeLeft--;
                timeDisplay.innerText = timeLeft;
                
                let percentage = (timeLeft / maxTime) * 100;
                progressBar.style.width = percentage + "%";
                
                let timeSpent = maxTime - timeLeft;
                let wpm = Math.round(((charIndex / 5) / (timeSpent / 60)));
                wpmDisplay.innerText = wpm;
            } else {
                clearInterval(timer);
                finishGame();
            }
        }

        function finishGame() {
            isTyping = false;
            inpField.blur();
            inpField.disabled = true; 
            
            let timeSpent = maxTime - timeLeft;
            timeSpent = timeSpent === 0 ? 1 : timeSpent; 
            
            let wpm = Math.round(((charIndex / 5) / (timeSpent / 60)));
            let cpm = Math.round((charIndex / (timeSpent / 60))); 
            let accuracy = charIndex > 0 ? Math.round(((charIndex - mistakes) / charIndex) * 100) : 0;
            
            modalWpm.innerText = wpm;
            modalAcc.innerText = accuracy + "%";
            modalCpm.innerText = cpm;
            modalMistakes.innerText = mistakes;
            
            saveScore(wpm, accuracy);
            
            modal.classList.remove("hidden");
            setTimeout(() => {
                modal.classList.remove("opacity-0");
                modalContent.classList.remove("scale-95");
            }, 10);
        }

        function saveScore(wpm, acc) {
            let history = JSON.parse(localStorage.getItem('typeHistory')) || [];
            let date = new Date().toLocaleDateString();
            // Added Lang to history
            history.unshift({ date, wpm, acc, time: maxTime, lang: currentLang.toUpperCase() });
            if(history.length > 5) history.pop(); 
            localStorage.setItem('typeHistory', JSON.stringify(history));
            renderHistory();
        }

        function renderHistory() {
            const tbody = document.getElementById('history-body');
            let history = JSON.parse(localStorage.getItem('typeHistory')) || [];
            
            if(history.length === 0) {
                tbody.innerHTML = `<tr><td colspan="4" class="px-6 py-4 text-center text-slate-500">No tests taken yet.</td></tr>`;
                return;
            }

            let html = "";
            history.forEach(item => {
                let langLabel = item.lang || 'EN'; // fallback for old data
                html += `
                    <tr>
                        <td class="px-6 py-4 font-mono">${item.date}</td>
                        <td class="px-6 py-4 text-xs font-bold text-slate-500">${langLabel}</td>
                        <td class="px-6 py-4 font-bold text-brand-500">${item.wpm}</td>
                        <td class="px-6 py-4">${item.acc}%</td>
                    </tr>
                `;
            });
            tbody.innerHTML = html;
        }

        function resetGame() {
            loadParagraph();
            clearInterval(timer);
            timeLeft = maxTime;
            charIndex = mistakes = isTyping = 0;
            correctChars = 0;
            inpField.value = "";
            inpField.disabled = false;
            timeDisplay.innerText = timeLeft;
            wpmDisplay.innerText = 0;
            mistakeDisplay.innerText = 0;
            accDisplay.innerText = "100%";
            progressBar.style.width = "100%";
            focusInput();
        }

        function closeModalAndReset() {
            modal.classList.add("opacity-0");
            modalContent.classList.add("scale-95");
            setTimeout(() => {
                modal.classList.add("hidden");
                resetGame();
            }, 300);
        }

        function focusInput() {
            inpField.focus();
            focusOverlay.classList.remove('opacity-100', 'pointer-events-auto');
            focusOverlay.classList.add('opacity-0', 'pointer-events-none');
            document.getElementById('wrapper-box').classList.add('border-brand-500', 'dark:border-brand-500');
            document.getElementById('wrapper-box').classList.remove('border-red-400');
        }

        // --- Event Listeners ---

        // Language Selection
        langSelect.addEventListener('change', (e) => {
            currentLang = e.target.value;
            // Toggle virtual keyboard based on language
            if(currentLang === 'en') {
                keyboard.classList.remove('hidden');
                keyboard.classList.add('md:block');
            } else {
                keyboard.classList.add('hidden');
                keyboard.classList.remove('md:block');
            }
            resetGame();
        });

        // Timer Selection
        btnGroup.forEach(btn => {
            btn.addEventListener("click", () => {
                btnGroup.forEach(b => {
                    b.classList.remove("bg-brand-500", "text-white");
                    b.classList.add("hover:bg-slate-100", "dark:hover:bg-slate-700");
                });
                btn.classList.add("bg-brand-500", "text-white");
                btn.classList.remove("hover:bg-slate-100", "dark:hover:bg-slate-700");
                
                maxTime = parseInt(btn.dataset.time);
                resetGame();
            });
        });

        // Focus Handling
        inpField.addEventListener("focus", focusInput);
        inpField.addEventListener("blur", () => {
             focusOverlay.classList.remove('opacity-0', 'pointer-events-none');
             focusOverlay.classList.add('opacity-100', 'pointer-events-auto');
             document.getElementById('wrapper-box').classList.remove('border-brand-500', 'dark:border-brand-500');
        });

        // Virtual Keyboard Highlight (Only active if visible)
        document.addEventListener("keydown", (e) => {
            if (e.key === 'Tab') {
                e.preventDefault();
                resetGame();
                return;
            }

            if(currentLang === 'en') {
                const keyEl = document.querySelector(`.key[data-key="${e.key.toLowerCase()}"]`);
                if (keyEl) {
                    keyEl.classList.add("pressed");
                    keyEl.classList.add("bg-brand-500", "text-white", "border-brand-500");
                    keyEl.classList.remove("bg-white", "dark:bg-slate-700", "border-slate-300", "dark:border-slate-900");
                }
            }
        });

        document.addEventListener("keyup", (e) => {
            if(currentLang === 'en') {
                const keyEl = document.querySelector(`.key[data-key="${e.key.toLowerCase()}"]`);
                if (keyEl) {
                    keyEl.classList.remove("pressed");
                    keyEl.classList.remove("bg-brand-500", "text-white", "border-brand-500");
                    keyEl.classList.add("bg-white", "dark:bg-slate-700", "border-slate-300", "dark:border-slate-900");
                }
            }
        });

        // Theme Toggle
        const themeToggle = document.getElementById('theme-toggle');
        const html = document.documentElement;
        
        if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            html.classList.add('dark');
        } else {
            html.classList.remove('dark');
        }

        themeToggle.addEventListener('click', () => {
            html.classList.toggle('dark');
            localStorage.setItem('theme', html.classList.contains('dark') ? 'dark' : 'light');
        });

        // Initial Load
        loadParagraph();
        renderHistory();
        focusInput();