<!doctype html>
<html <?php language_attributes(); ?>>
<head><meta charset="<?php bloginfo( 'charset' ); ?>"><meta name="viewport" content="width=device-width, initial-scale=1"><?php wp_head(); ?></head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<header class="site-header"><div class="wrap header-inner">
<a class="wordmark" href="<?php echo esc_url( home_url( '/' ) ); ?>">SAYAN<i>®</i></a>
<nav class="nav" aria-label="Main navigation"><a href="<?php echo esc_url( home_url( '/#about' ) ); ?>">ABOUT</a><a href="<?php echo esc_url( home_url( '/#work' ) ); ?>">WORK</a><a href="<?php echo esc_url( home_url( '/#experience' ) ); ?>">JOURNEY</a><a href="<?php echo esc_url( home_url( '/#contact' ) ); ?>">CONTACT</a></nav>
<div class="socials"><a href="https://github.com/stolencenturies" target="_blank" rel="noopener" aria-label="GitHub">GH</a><a href="https://www.linkedin.com/in/sayan-dhar-5ab66428a/" target="_blank" rel="noopener" aria-label="LinkedIn">IN</a></div>
<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav">☰</button>
<nav class="mobile-nav" id="mobile-nav"><a href="<?php echo esc_url( home_url( '/#about' ) ); ?>">ABOUT</a><a href="<?php echo esc_url( home_url( '/#work' ) ); ?>">WORK</a><a href="<?php echo esc_url( home_url( '/#experience' ) ); ?>">JOURNEY</a><a href="<?php echo esc_url( home_url( '/#contact' ) ); ?>">CONTACT</a></nav>
</div></header>
