let movesPic = false;

gsap.registerPlugin(ScrollTrigger);

gsap.to(".bg-cloud-back-left, .bg-cloud-back-right", {
    y: 1500,
    scrollTrigger: {
        trigger: ".character-section",
        start: "top top",
        end: "bottom top",
        scrub: true
    }
});
gsap.to(".bg-forest-back", {
    y: 500,
    scrollTrigger: {
        trigger: ".character-section",
        start: "top top",
        end: "bottom top",
        scrub: true
    }
});
gsap.to(".bg-tree-mid-left,.bg-tree-mid-right", {
    y: -1500,
    scrollTrigger: {
        trigger: ".character-section",
        start: "top top",
        end: "bottom top",
        scrub: true
    }
});
gsap.to(".bg-cliff-front-left", {
    x: -500,
    scrollTrigger: {
        trigger: ".character-section",
        start: "top top",
        end: "bottom top",
        scrub: true
    }
});
gsap.to(".bg-cliff-front-right", {
    x: 500,
    scrollTrigger: {
        trigger: ".character-section",
        start: "top top",
        end: "bottom top",
        scrub: true
    }
});

document.querySelector(".move-character").addEventListener("click", () => {
    movesPic = !movesPic;

    gsap.to(".char-picture", {
        x: movesPic ? 500 : 0,
    });
    gsap.to(".char-description", {
        y: movesPic ? 300 : 0,
        duration: 0.4,
        ease: "power2.out"
    });
});

async function loadCharacter() {
    const chartX = document.getElementById('statChart');
    new Chart(chartX, {
        type: 'radar',
        data: {
            labels: ['ATK', 'DEF', 'AGT', 'MAT', 'MDF'],
            datasets: [{
                label: 'Stats',
                data: charStatic.point,
                borderColor: charStatic.border,
                backgroundColor: charStatic.background,
                borderWidth: 2,
                pointRadius: 0
            }]
        },
        options: {
            scales: {
                r: {
                    grid: { color: 'rgba(255,255,255,0.5)' },
                    angleLines: { color: 'rgba(255,255,255,0.5)' },
                    ticks: { display: false },
                    pointLabels: {
                        color: '#FFFFFF',
                        font: {
                            size: 14,
                            family: 'Nova Mono',
                            weight: 'bold'
                        }
                    }
                }
            },
            plugins: { legend: { display: false } }
        }
    });
}

loadCharacter()