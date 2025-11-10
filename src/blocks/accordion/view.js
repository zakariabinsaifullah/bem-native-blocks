jQuery(document).ready(function ($) {
    $('.wp-block-bem-accordion').each(function () {
        const $accordion = $(this);
        const $items = $accordion.find('.wp-block-bem-accordion-item');
        const keepAllClosed = $accordion.data('keepclosed');

        // Open first item on load
        if (!keepAllClosed) {
            $items.first().addClass('active');
            $items.first().find('.bem-accordion-content').slideDown(300);
        }

        // Add click handlers
        $items.each(function () {
            const $item = $(this);
            const $header = $item.find('.bem-accordion-head');
            const $content = $item.find('.bem-accordion-content');

            $header.on('click', function () {
                const isActive = $item.hasClass('active');

                // Close all items
                $items.removeClass('active');
                $items.find('.bem-accordion-content').slideUp(300);

                // Open clicked item if it wasn't active
                if (!isActive) {
                    $item.addClass('active');
                    $content.slideDown(300);
                }
            });
        });
    });
});
