<?php
/**
 * Plugin Name: Bem Native Blocks
 * Description: Custom native blocks for Gutenberg editor.
 * Author: Everything Creative
 * Author URI: https://everythingcreative.com/
 * Version: 1.4.2
 * Text Domain: bem-blocks
 * Domain Path: /languages
 * License: GPLv2 or later
 * License URI: http://www.gnu.org/licenses/gpl-2.0.html
 *
 * @package BemNativeBlocks
 */

if (!defined("ABSPATH")) {
    exit(); // Exit if accessed directly.
}

if (!class_exists("BemNativeBlocks")) {
    class BemNativeBlocks
    {
        /**
         * Single instance of the class
         *
         * @var BemNativeBlocks
         */
        private static $instance = null;

        /**
         * Plugin version
         *
         * @var string
         */
        public $version = "1.4.2";

        /**
         * Plugin path
         *
         * @var string
         */
        public $plugin_path;

        /**
         * Plugin URL
         *
         * @var string
         */
        public $plugin_url;

        /**
         * Get single instance of the class
         *
         * @return BemNativeBlocks
         */
        public static function get_instance()
        {
            if (null === self::$instance) {
                self::$instance = new self();
            }
            return self::$instance;
        }

        /**
         * Constructor
         */
        private function __construct()
        {
            $this->plugin_path = plugin_dir_path(__FILE__);
            $this->plugin_url = plugin_dir_url(__FILE__);

            $this->init();
        }

        /**
         * Initialize the plugin
         */
        public function init()
        {
            add_action("init", [$this, "register_blocks"]);
            add_action(
                "woocommerce_after_shop_loop",
                [$this, "bem_section_after_category_products"],
                20,
            );
            add_action("wp_enqueue_scripts", [$this, "enqueue_assets"]);

            // style for both editor and frontend
            add_action("enqueue_block_assets", [
                $this,
                "enqueue_blocks_assets",
            ]);

            // load widget here
            add_action("bem_before_footer", [
                $this,
                "load_product_category_before_footer",
            ]);

            // add custom block styles
            add_action("init", [$this, "add_block_styles"]);

            // page template
            add_filter("theme_page_templates", [$this, "add_page_templates"]);
            add_filter("template_include", [$this, "redirect_page_template"]);
        }

        /**
         * Register all blocks from build/blocks/* folders
         */
        public function register_blocks()
        {
            $blocks_dir = $this->plugin_path . "build/blocks/";

            // Check if build/blocks directory exists
            if (!is_dir($blocks_dir)) {
                return;
            }

            // Get all folders in build/blocks directory
            $block_folders = array_filter(glob($blocks_dir . "*"), "is_dir");

            foreach ($block_folders as $block_folder) {
                $block_name = basename($block_folder);
                $block_json_path = $block_folder . "/block.json";

                // Check if block.json exists
                if (file_exists($block_json_path)) {
                    register_block_type($block_folder);
                }
            }
        }

        // Custom section after category products
        public function bem_section_after_category_products()
        {
            if (is_product_category()) {

                $term = get_queried_object(); // current category object
                $term_id = $term->term_id;

                // data
                $cat_title = get_field("category_title", $term);
                $desc_one = get_field(
                    "category_description_1",
                    "product_cat_" . $term_id,
                );
                $desc_two = get_field(
                    "category_description_2",
                    "product_cat_" . $term_id,
                );

                $faqs = get_field("faqs", "product_cat_" . $term_id);
                ?>
                <div class="bem-section-after-category-products">
                        <?php if ($cat_title): ?>
                            <h2 class="bem-category-title"><?php echo esc_html(
                                $cat_title,
                            ); ?></h2>
                        <?php endif; ?>

                        <?php if ($desc_one): ?>
                            <p class="bem-category-description"><?php echo esc_html(
                                $desc_one,
                            ); ?></p>
                        <?php endif; ?>
                    <div class="bem-hidden-content">
                        <?php if ($desc_two): ?>
                            <p class="bem-category-description"><?php echo esc_html(
                                $desc_two,
                            ); ?></p>
                        <?php endif; ?>

                        <?php if ($faqs): ?>
                            <div class="bem-faqs-section">
                                <h3 class="bem-faqs-title">
                                    <?php esc_html_e("FAQS", "bem-blocks"); ?>
                                </h3>
                                <div class="bem-faqs">
                                    <?php foreach ($faqs as $faq): ?>
                                        <div class="bem-faq-item">
                                            <p class="bem-faq-question">
                                                <span class="bem-faq-text"><?php echo esc_html(
                                                    $faq["question"],
                                                ); ?></span>
                                                <span class="bem-faq-icon">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                                                        <path d="M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z"/>
                                                    </svg>
                                                </span>
                                            </p>
                                            <p class="bem-faq-answer"><?php echo esc_html(
                                                $faq["answer"],
                                            ); ?></p>
                                        </div>
                                    <?php endforeach; ?>
                                </div>
                            </div>
                        <?php endif; ?>
                    </div>
                    <?php if ($desc_two || $faqs): ?>
                    <button class="bem-fold-unfold">
                        <span class="bem-unfold">
                            <?php esc_html_e("Read More", "bem-blocks"); ?>
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                                <path fill-rule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"/>
                            </svg>
                        </span>
                        <span class="bem-fold">
                            <?php esc_html_e("Close", "bem-blocks"); ?>
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                                <path fill-rule="evenodd" d="M7.646 4.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1-.708.708L8 5.707l-5.646 5.647a.5.5 0 0 1-.708-.708z"/>
                            </svg>
                        </span>
                    </button>
                    <?php endif; ?>
                </div>
                <?php
            }
        }

        /**
         * Enqueue frontend assets
         */
        public function enqueue_assets()
        {
            wp_enqueue_style(
                "bem-style",
                $this->plugin_url . "assets/css/bem-style.css",
                [],
                $this->version,
            );
            wp_enqueue_script(
                "bem-script",
                $this->plugin_url . "assets/js/bem-script.js",
                [],
                $this->version,
                true,
            );
        }

        // Enqueue block assets for both editor and frontend
        public function enqueue_blocks_assets()
        {
            wp_enqueue_style(
                "bem-blocks-style",
                $this->plugin_url . "assets/css/bem-blocks-style.css",
                [],
                $this->version,
            );
        }

        // Load product category before footer
        public function load_product_category_before_footer()
        {
            if (is_product_category()) {

                $term = get_queried_object(); // current category object
                $term_id = $term->term_id;
                $cards = get_field("cards", "product_cat_" . $term_id);

                // guide
                $guide_subtitle = get_field(
                    "guide_subtitle",
                    "product_cat_" . $term_id,
                );
                $guide_title = get_field(
                    "guide_title",
                    "product_cat_" . $term_id,
                );
                $guide_link = get_field(
                    "guide_link",
                    "product_cat_" . $term_id,
                );
                $guide_banner = get_field(
                    "guide_banner",
                    "product_cat_" . $term_id,
                );
                ?>
                    <?php if ($cards): ?>
                        <div class="bem-cards cards-<?php echo esc_attr(
                            count($cards),
                        ); ?>">
                            <?php foreach ($cards as $card):

                                $card_image = $card["photo"];
                                $card_link = $card["link"];
                                ?>
                                <div class="bem-card-wrapper">
                                    <a href="<?php echo esc_url(
                                        $card_link["url"],
                                    ); ?>" class="bem-card-item" style="background-image: url('<?php echo esc_url(
    $card_image,
); ?>');">
                                        <h2 class="bem-card-title">
                                            <?php echo esc_html(
                                                $card_link["title"],
                                            ); ?>
                                        </h2>
                                    </a>
                                </div>
                            <?php
                            endforeach; ?>
                        </div>
                    <?php endif; ?>
                    <?php if (
                        $guide_banner ||
                        $guide_title ||
                        $guide_subtitle ||
                        $guide_link
                    ): ?>
                    <div class="bem-category-guide" style="background-image: url('<?php echo esc_url(
                        $guide_banner,
                    ); ?>');">
                        <div class="bem-category-guide-content">
                            <?php if ($guide_subtitle): ?>
                                <p class="bem-category-guide-subtitle"><?php echo esc_html(
                                    $guide_subtitle,
                                ); ?></p>
                            <?php endif; ?>
                            <?php if ($guide_title): ?>
                                <h2 class="bem-category-guide-title"><?php echo esc_html(
                                    $guide_title,
                                ); ?></h2>
                            <?php endif; ?>
                            <?php if ($guide_link): ?>
                                <a href="<?php echo esc_url(
                                    $guide_link["url"],
                                ); ?>" class="bem-category-guide-link" target="<?php echo esc_attr(
    $guide_link["target"] ? $guide_link["target"] : "_self",
); ?>">
                                    <?php echo esc_html(
                                        $guide_link["title"],
                                    ); ?>
                                </a>
                            <?php endif; ?>
                        </div>
                    </div>
                    <?php endif; ?>
                <?php
            }
        }

        // Add custom templates to the dropdown
        public function add_page_templates($templates)
        {
            $templates["full-width.php"] = __(
                "Full Width Template",
                "bem-blocks",
            );
            return $templates;
        }

        // Load the custom template
        public function redirect_page_template($template)
        {
            global $post;

            if (!$post) {
                return $template;
            }

            $page_template = get_post_meta(
                $post->ID,
                "_wp_page_template",
                true,
            );

            // Check if our custom template is selected
            if ($page_template == "full-width.php") {
                $plugin_template =
                    plugin_dir_path(__FILE__) . "templates/full-width.php";
                if (file_exists($plugin_template)) {
                    return $plugin_template;
                }
            }

            return $template;
        }

        // Example of adding custom block style
        public function add_block_styles()
        {
            register_block_style(
                "core/group", // Block name
                [
                    "name" => "multi-columns",
                    "label" => "Multi Column",
                ],
            );

            register_block_style(
                "core/group", // Block name
                [
                    "name" => "container",
                    "label" => "Container",
                ],
            );

            register_block_style(
                "core/group", // Block name
                [
                    "name" => "post-container",
                    "label" => "Post Container",
                ],
            );

            register_block_style(
                "core/group", // Block name
                [
                    "name" => "bem-desktop-sticky",
                    "label" => "Desktop Sticky",
                ],
            );

            register_block_style(
                "core/group", // Block name
                [
                    "name" => "bem-always-sticky",
                    "label" => "Always Sticky",
                ],
            );

            register_block_style(
                "core/media-text", // Block name
                [
                    "name" => "narrow",
                    "label" => "Narrow",
                ],
            );

            register_block_style(
                "core/media-text", // Block name
                [
                    "name" => "narrow-right",
                    "label" => "Narrow Right",
                ],
            );
			
			
            register_block_style(
                "bem/accordion", // Block name
                [
                    "name" => "accordion-alt",
                    "label" => "Alternative",
                ],
            );
        }
    }
}

// Initialize the plugin
BemNativeBlocks::get_instance();
