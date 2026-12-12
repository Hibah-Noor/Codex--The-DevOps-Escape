
/* =====================================
   CODEX - CORA INTERACTIVE GUIDE
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const guideSteps = document.querySelectorAll(".guide-step");
    const cora = document.getElementById("coraCharacter");

    const progressNumber = document.getElementById("progressNumber");
    const progressFill = document.getElementById("progressFill");

    const guideVisual = document.querySelector(".guide-visual");
    const guideLabel = document.querySelector(".guide-label");

    if (!guideSteps.length || !cora || !guideVisual) {
        return;
    }

    // CREATE CORA'S FIXED EXPLANATION PANEL

    const speechPanel = document.createElement("div");
    speechPanel.className = "cora-speech";

    speechPanel.innerHTML = `
        <p class="speech-label">CORA SAYS</p>
        <h3 id="speechTitle">Welcome to CodeX!</h3>
        <p id="speechText">
            Hey there! I'm CORA, your guide.
            Are you ready for an adventure?
        </p>
    `;

    guideLabel.insertAdjacentElement("afterend", speechPanel);

    const speechTitle = document.getElementById("speechTitle");
    const speechText = document.getElementById("speechText");

    let currentStep = -1;

    function activateStep(index) {

        if (index < 0 || index >= guideSteps.length) {
            return;
        }

        if (currentStep === index) {
            return;
        }

        currentStep = index;

        const activeStep = guideSteps[index];

        // UPDATE ACTIVE SECTION

        guideSteps.forEach((step, i) => {
            step.classList.toggle("active", i === index);
        });

        // UPDATE CORA'S EXPLANATION

        speechTitle.textContent =
            activeStep.dataset.title;

        speechText.textContent =
            activeStep.dataset.description;

        // UPDATE PROGRESS

        progressNumber.textContent =
            `0${index + 1} / 0${guideSteps.length}`;

        progressFill.style.width =
            `${((index + 1) / guideSteps.length) * 100}%`;

        // MOVE CORA DOWN GRADUALLY

        cora.style.transform =
            `translateY(${index * 16}px)`;

        // CORA ARRIVAL ANIMATION

        cora.classList.remove("step-move");

        void cora.offsetWidth;

        cora.classList.add("step-move");

        // UPDATE SPEECH PANEL ANIMATION

        speechPanel.classList.remove("speech-change");

        void speechPanel.offsetWidth;

        speechPanel.classList.add("speech-change");
    }


    // DETECT WHICH STEP IS VISIBLE

    const observer = new IntersectionObserver(
        (entries) => {

            const visibleSteps = entries
                .filter(entry => entry.isIntersecting)
                .sort((a, b) => {
                    return b.intersectionRatio - a.intersectionRatio;
                });

            if (visibleSteps.length > 0) {

                const index = Array.from(guideSteps)
                    .indexOf(visibleSteps[0].target);

                activateStep(index);
            }

        },
        {
            root: null,
            rootMargin: "-30% 0px -30% 0px",
            threshold: [0, 0.2, 0.4, 0.6, 0.8]
        }
    );


    guideSteps.forEach(step => {
        observer.observe(step);
    });


    // INITIAL STATE

    activateStep(0);


    // CLEAN ANIMATION WHEN NOT NEEDED

    cora.addEventListener("animationend", () => {
        cora.classList.remove("step-move");
    });

});


/* =====================================
   NAVBAR ACTIVE LINK
===================================== */

const sections = document.querySelectorAll(
    "main section[id]"
);

const navLinks = document.querySelectorAll(
    ".navbar nav a[href^='#']"
);

const sectionObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                navLinks.forEach(link => {
                    link.classList.remove("active");
                });

                const activeLink = document.querySelector(
                    `.navbar nav a[href="#${entry.target.id}"]`
                );

                if (activeLink) {
                    activeLink.classList.add("active");
                }

            }

        });

    },
    {
        threshold: 0.35
    }
);

sections.forEach(section => {
    sectionObserver.observe(section);
});
