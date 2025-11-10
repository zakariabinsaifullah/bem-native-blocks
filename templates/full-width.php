<?php

/**
 * Template for full width page 
 * @package BEM_Native_Blocks
 */

get_header(); ?>
<?php 
    while ( have_posts() ) :
        the_post();
        the_content();
    endwhile;
?>
<?php get_footer(); ?>
