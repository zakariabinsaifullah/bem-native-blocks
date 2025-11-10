// show and hide content
document.addEventListener('DOMContentLoaded', function () {
    const bemProductCategoryContents = document.querySelectorAll('.bem-section-after-category-products');
    if (bemProductCategoryContents) {
        bemProductCategoryContents.forEach(function (bemProductCategoryContent) {
            const foldUnfoldBtn = bemProductCategoryContent.querySelector('.bem-fold-unfold');
            const foldText = foldUnfoldBtn.querySelector('.bem-fold');
            const unfoldText = foldUnfoldBtn.querySelector('.bem-unfold');
            const hiddenContent = bemProductCategoryContent.querySelector('.bem-hidden-content');

            // Initially hide the hidden content and show unfold text
            hiddenContent.style.display = 'none';
            foldText.style.display = 'none';

            foldUnfoldBtn.addEventListener('click', function () {
                const isHidden = hiddenContent.style.display === 'none';

                if (isHidden) {
                    hiddenContent.style.display = 'block';
                    foldText.style.display = 'inline-flex';
                    unfoldText.style.display = 'none';
                } else {
                    hiddenContent.style.display = 'none';
                    foldText.style.display = 'none';
                    unfoldText.style.display = 'inline-flex';
                }
            });
        });
    }
});

// accordion
document.addEventListener('DOMContentLoaded', function () {
    const bemFAQs = document.querySelectorAll('.bem-faqs');

    if (bemFAQs) {
        bemFAQs.forEach(function (bemFAQ) {
            const bemFAQItem = bemFAQ.querySelectorAll('.bem-faq-item');

            bemFAQItem.forEach(function (item, index) {
                const question = item.querySelector('.bem-faq-question');
                const answer = item.querySelector('.bem-faq-answer');

                // Open the first item initially
                if (index === 0) {
                    item.classList.add('open');
                    answer.style.display = 'block';
                }

                question.addEventListener('click', function () {
                    const isOpen = item.classList.contains('open');

                    // Close all items
                    bemFAQItem.forEach(function (i) {
                        i.classList.remove('open');
                        i.querySelector('.bem-faq-answer').style.display = 'none';
                    });

                    // Toggle current item
                    if (!isOpen) {
                        item.classList.add('open');
                        answer.style.display = 'block';
                    }
                });
            });
        });
    }
});

// Select all sticky elements
// Select all sticky elements
const stickyElements = document.querySelectorAll('.is-style-bem-desktop-sticky, .is-style-bem-always-sticky');

stickyElements.forEach(stickyElement => {
    // Find the inner element within each sticky element
    const innerElement = stickyElement.querySelector('.wp-block-group');

    // Only proceed if inner element exists
    if (!innerElement) return;

    // Get initial position
    const stickyTop = stickyElement.offsetTop;

    // Check on scroll
    const checkSticky = () => {
        if (window.pageYOffset >= stickyTop) {
            innerElement.classList.add('is-stuck');
        } else {
            innerElement.classList.remove('is-stuck');
        }
    };

    // Check initially and on scroll
    checkSticky();
    window.addEventListener('scroll', checkSticky);
});
