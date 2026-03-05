(function(window) {
    "use strict"

    function Helper_Page() {
        this.initialize()
    }

    Helper_Page.prototype.initialize = function() {
        this.initButtonSkin.initialize()
    }

    Helper_Page.prototype.url2Obj = function() {
        let searchUrl = location.search.substring(1);
        if (searchUrl != '') {
            let url = JSON.parse('{"' + decodeURI(searchUrl).replace(/"/g, '\\"').replace(/&/g, '","').replace(/=/g,'":"') + '"}')
            return url;
        }

        return null
    }

    Helper_Page.prototype.initButtonSkin = {
        id: null,
        parent: null,
        initialize() {
            const focus = this;
            $(document).on('click', '[data-skin]', function() {
                focus.id = $(this).data('skin');
                focus.parent = $(this).closest('.group');

                focus.showSkin();
            });
        },
        showSkin() {
            const image = this.parent.find('[data-image="character"]').eq(0);
            const list = image.data('list-skin').split(',');
            const newSrc = `/img/character/char/${list[this.id]}.webp`;

            gsap.timeline()
            .to(image, { opacity: 0, duration: 0.4 })
            .add(() => image.attr('src', newSrc))
            .to(image, { opacity: 1, duration: 0.4 });
        }
    };

    const helper = new Helper_Page();

    Object.defineProperty(window, '$helper', {
        value: helper,
        writable: false
    });
})(window)