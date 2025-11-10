document.addEventListener('DOMContentLoaded', function () {
    const interactiveHereoBlocks = document.querySelectorAll('.wp-block-ntbs-interactive-hero');
    if (interactiveHereoBlocks.length > 0) {
        interactiveHereoBlocks.forEach(block => {
            const expandCollapseButton = block.querySelector('#bem-expand-collapse');
            const tickerContent = block.querySelector('.bem-ticker-text-seamless');

            if (expandCollapseButton && tickerContent) {
                expandCollapseButton.addEventListener('click', () => {
                    tickerContent.classList.toggle('expanded');
                    expandCollapseButton.classList.toggle('expanded');
                });
            }
        });
    }
});
