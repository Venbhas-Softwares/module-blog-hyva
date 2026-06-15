/**
 * Venbhas Blog — Hyvä horizontal related-items slider (vanilla JS).
 */
(function () {
    'use strict';

    var gap = 20;

    function initSlider(block) {
        var trackSelector = block.getAttribute('data-track-selector') || '.article-related-products-track';
        var prevSelector = block.getAttribute('data-prev-selector') || '.article-related-slider-prev';
        var nextSelector = block.getAttribute('data-next-selector') || '.article-related-slider-next';
        var itemSelector = block.getAttribute('data-item-selector') || '.product-item';
        var resizeNamespace = block.getAttribute('data-resize-namespace') || 'articleRelatedSlider';
        var visibleCount = Math.max(
            1,
            parseInt(block.getAttribute('data-visible-count'), 10) || 4
        );

        var track = block.querySelector(trackSelector);
        var prev = block.querySelector(prevSelector);
        var next = block.querySelector(nextSelector);
        var items = track ? track.querySelectorAll(itemSelector) : [];

        if (!track || !prev || !next || !items.length) {
            return;
        }

        function setItemWidths() {
            var trackWidth = track.clientWidth;
            if (trackWidth <= 0) {
                return;
            }

            var itemWidth = (trackWidth - (visibleCount - 1) * gap) / visibleCount;
            var width = itemWidth + 'px';

            items.forEach(function (item) {
                item.style.minWidth = width;
                item.style.maxWidth = width;
                item.style.flex = '0 0 ' + width;
            });
        }

        function step() {
            var trackWidth = track.clientWidth;
            var itemWidth = (trackWidth - (visibleCount - 1) * gap) / visibleCount;
            return itemWidth + gap;
        }

        function getMaxScroll() {
            return Math.max(0, track.scrollWidth - track.clientWidth);
        }

        function updateButtons() {
            var maxScroll = getMaxScroll();
            prev.disabled = track.scrollLeft <= 0;
            next.disabled = maxScroll <= 0 || track.scrollLeft >= maxScroll - 1;
        }

        function onResize() {
            setItemWidths();
            updateButtons();
        }

        setItemWidths();

        prev.addEventListener('click', function () {
            if (prev.disabled) {
                return;
            }
            track.scrollLeft = Math.max(0, track.scrollLeft - step());
            updateButtons();
        });

        next.addEventListener('click', function () {
            if (next.disabled) {
                return;
            }
            track.scrollLeft = Math.min(getMaxScroll(), track.scrollLeft + step());
            updateButtons();
        });

        track.addEventListener('scroll', updateButtons);
        window.addEventListener('resize', onResize);
        updateButtons();
    }

    function initAll() {
        document.querySelectorAll('[data-venbhas-article-slider]').forEach(initSlider);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAll);
    } else {
        initAll();
    }
})();
