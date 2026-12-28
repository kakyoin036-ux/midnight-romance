// ELEMENTOS DA PRIMEIRA TELA
const discoverButton = document.querySelector("#discover-btn");
const hero = document.querySelector(".hero");

// ELEMENTOS DA SEGUNDA TELA
const letterSection = document.querySelector("#letter-section");
const envelope = document.querySelector("#envelope-btn");
const letterContent = document.querySelector("#letter-content");
const envelopeHint = document.querySelector("#envelope-hint");

// ELEMENTOS DA TERCEIRA TELA
const storyButton = document.querySelector("#story-button");
const storySection = document.querySelector("#story-section");

// ELEMENTOS DA QUARTA TELA
const reasonsButton = document.querySelector("#reasons-button");
const reasonsSection = document.querySelector("#reasons-section");

// CONTROLE DA ANIMAÇÃO DE ESCRITA
let typingSession = 0;

// NAVEGAÇÃO: PRIMEIRA PARA SEGUNDA TELA
discoverButton.addEventListener("click", () => {
    hero.classList.add("is-hidden");
    letterSection.classList.add("is-active");

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            letterSection.classList.add("is-visible");
        });
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth",
    });
});

// FUNÇÃO PARA ESCREVER A CARTA
async function typeLetter() {
    const currentSession = ++typingSession;

    storyButton.classList.remove("is-visible");

    const elements = document.querySelectorAll(".typewriter");

    elements.forEach((element) => {
        element.textContent = "";
        element.classList.remove("is-typing");
    });

    for (const element of elements) {
        const text = element.dataset.text || "";

        element.classList.add("is-typing");

        for (const character of text) {
            if (currentSession !== typingSession) {
                return;
            }

            element.textContent += character;

            await new Promise((resolve) => setTimeout(resolve, 40));
        }

        element.classList.remove("is-typing");

        await new Promise((resolve) => setTimeout(resolve, 450));
    }

    // O botão só aparece depois que a carta inteira termina.
    if (currentSession === typingSession) {
        storyButton.classList.add("is-visible");
    }
}

// ABERTURA DO ENVELOPE
envelope.addEventListener("click", () => {
    const isOpen = envelope.classList.toggle("is-open");

    envelope.setAttribute("aria-expanded", String(isOpen));

    if (isOpen) {
        envelopeHint.textContent = "Your letter is waiting for you ♥";

        setTimeout(() => {
            // Evita revelar/iniciar a carta se o envelope já tiver sido fechado.
            if (!envelope.classList.contains("is-open")) {
                return;
            }

            letterContent.classList.add("is-revealed");
            typeLetter();
        }, 700);
    } else {
        // Cancela a escrita atual.
        typingSession++;

        letterContent.classList.remove("is-revealed");
        storyButton.classList.remove("is-visible");

        envelopeHint.textContent = "Toque para abrir sua carta";
    }
});

// PLAYER DE MÚSICA
const backgroundMusic = document.querySelector("#background-music");
const musicButton = document.querySelector("#music-toggle");
const musicIcon = document.querySelector("#music-icon");
const volumeSlider = document.querySelector("#volume-slider");

// VOLUME INICIAL
backgroundMusic.volume = 0.35;

// CONTROLE PLAY / PAUSE
musicButton.addEventListener("click", async () => {
    if (backgroundMusic.paused) {
        try {
            await backgroundMusic.play();

            musicIcon.textContent = "Ⅱ";
            musicButton.classList.add("is-playing");
            musicButton.setAttribute("aria-label", "Pausar música");
            musicButton.setAttribute("aria-pressed", "true");
        } catch (error) {
            console.error("Não foi possível reproduzir a música:", error);
        }
    } else {
        backgroundMusic.pause();

        musicIcon.textContent = "♫";
        musicButton.classList.remove("is-playing");
        musicButton.setAttribute("aria-label", "Reproduzir música");
        musicButton.setAttribute("aria-pressed", "false");
    }
});

// ATUALIZA O VISUAL DO PLAYER QUANDO A MÚSICA TERMINA OU É PAUSADA.
backgroundMusic.addEventListener("pause", () => {
    musicIcon.textContent = "♫";
    musicButton.classList.remove("is-playing");
    musicButton.setAttribute("aria-label", "Reproduzir música");
    musicButton.setAttribute("aria-pressed", "false");
});

backgroundMusic.addEventListener("play", () => {
    musicIcon.textContent = "Ⅱ";
    musicButton.classList.add("is-playing");
    musicButton.setAttribute("aria-label", "Pausar música");
    musicButton.setAttribute("aria-pressed", "true");
});

// CONTROLE DE VOLUME
volumeSlider.addEventListener("input", () => {
    const volume = Number(volumeSlider.value);
    backgroundMusic.volume = volume / 100;
});

// NAVEGAÇÃO: SEGUNDA PARA TERCEIRA TELA
storyButton.addEventListener("click", () => {
    letterSection.classList.remove("is-visible");
    storySection.classList.add("is-visible");

    window.scrollTo({
        top: 0,
        behavior: "smooth",
    });
});

// ANIMAÇÃO DOS CARTÕES DE MEMÓRIA
const messageCards = document.querySelectorAll(".message-card");

const messageObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-revealed");

                messageObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15,
    }
);

messageCards.forEach((card) => {
    messageObserver.observe(card);
});

// NAVEGAÇÃO: TERCEIRA PARA QUARTA TELA
reasonsButton.addEventListener("click", () => {
    storySection.classList.remove("is-visible");
    reasonsSection.classList.add("is-visible");

    window.scrollTo({
        top: 0,
        behavior: "smooth",
    });
});

// INTERAÇÃO DOS CARTÕES DA QUARTA TELA
const reasonCards = document.querySelectorAll(".reason-card");

reasonCards.forEach((card) => {
    card.addEventListener("click", () => {
        card.classList.toggle("is-flipped");
    });
});
