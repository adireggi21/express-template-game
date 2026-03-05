(function () {
    "use strict";

    window.addEventListener('load', function () {
        const grid = document.querySelector('.isotope-container');
        
        imagesLoaded(grid, function () {
            const layout = document.querySelector('.isotope-layout');
            const iso = new Isotope(grid, {
                itemSelector: '.isotope-item',
                layoutMode: layout.getAttribute('data-layout'),
                percentPosition: true,
                masonry: {
                    columnWidth: '.isotope-item',
                    gutter: 10
                }
            });

            // pasang event listener setelah iso siap
            document.querySelectorAll('.konten-filters li').forEach(btn => {
                btn.addEventListener('click', function () {
                    document.querySelectorAll('.konten-filters li').forEach((el) => {
                        el.classList.replace('dark:text-teal-400', 'dark:text-white')
                        el.classList.replace('text-amber-400', 'text-slate-500')
                    });

                    this.classList.replace('dark:text-white', 'dark:text-teal-400')
                    this.classList.replace('text-slate-500', 'text-amber-400')

                    const filter = this.getAttribute('data-filter');
                    iso.arrange({ filter: filter });
                });
            });
        });
    });
})();