<?php
if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * Theme setup.
 */
function sayan_echo_setup() {
    add_theme_support( 'title-tag' );
    add_theme_support( 'post-thumbnails' );

    add_theme_support(
        'html5',
        array(
            'search-form',
            'comment-form',
            'gallery',
            'caption',
            'style',
            'script',
        )
    );

    register_nav_menus(
        array(
            'primary' => __( 'Primary Menu', 'sayan-echo-portfolio' ),
        )
    );
}
add_action( 'after_setup_theme', 'sayan_echo_setup' );


/**
 * Enqueue theme assets and pass project data to JavaScript.
 */
function sayan_echo_assets() {
    $version = wp_get_theme()->get( 'Version' );

    wp_enqueue_style(
        'sayan-echo-style',
        get_stylesheet_uri(),
        array(),
        $version
    );

    wp_enqueue_script(
        'sayan-echo-interactions',
        get_template_directory_uri() . '/assets/js/portfolio.js',
        array(),
        $version,
        true
    );

    wp_localize_script(
        'sayan-echo-interactions',
        'SayanPortfolio',
        array(
            'projects'      => sayan_echo_project_data(),
            'reducedMotion' => false,
        )
    );
}
add_action( 'wp_enqueue_scripts', 'sayan_echo_assets' );


/**
 * Register the Selected Works custom post type.
 */
function sayan_echo_register_project_type() {
    register_post_type(
        'sayan_work',
        array(
            'labels' => array(
                'name'          => __( 'Selected Works', 'sayan-echo-portfolio' ),
                'singular_name' => __( 'Project', 'sayan-echo-portfolio' ),
                'add_new_item'  => __( 'Add New Project', 'sayan-echo-portfolio' ),
                'edit_item'     => __( 'Edit Project', 'sayan-echo-portfolio' ),
            ),
            'public'       => true,
            'has_archive'  => true,
            'rewrite'      => array( 'slug' => 'work' ),
            'menu_icon'    => 'dashicons-art',
            'supports'     => array( 'title', 'editor', 'excerpt', 'thumbnail' ),
            'show_in_rest' => true,
        )
    );
}
add_action( 'init', 'sayan_echo_register_project_type' );


/**
 * Project data for the interactive homepage wheel.
 */

function sayan_echo_project_data() {
    $base = get_template_directory_uri();

    return array(
        array(
            'title' => 'Relaybox',
            'excerpt' => 'A full-stack webhook inbox for receiving, inspecting, filtering and replaying webhook events. Built with React, TypeScript, Node.js and Express.',
            'url' => 'https://github.com/stolencenturies/relaybox',
            'image' => $base . '/assets/projects/relaybox/01-event-inbox.PNG',
            'year' => '2026',
        ),

        array(
            'title' => 'FORGE',
            'excerpt' => 'An independently designed digital product studio built with a custom WordPress theme, PHP plugin and AI-assisted development workflow.',
            'url' => home_url( '/work/forge-digital-product-studio/' ),
            'image' => $base . '/assets/projects/forge/01-forge-homepage.webp',
            'year' => '2026',
        ),

        array(
            'title' => 'Everwell Clinic',
            'excerpt' => 'A custom WordPress clinic website with a private enquiry workflow and admin dashboard.',
            'url' => 'https://github.com/stolencenturies/everwell-clinic',
            'image' => $base . '/assets/projects/everwell-clinic/01-homepage.webp',
            'year' => '2026',
        ),

        array(
            'title' => 'WalletFlow',
            'excerpt' => 'A React and TypeScript sample crypto dashboard with simulated transactions, wallet interactions and data visualization.',
            'url' => 'https://github.com/stolencenturies/WalletFlow',
            'image' => $base . '/assets/projects/walletflow/01-dashboard.webp',
            'year' => '2026',
        ),

        array(
            'title' => 'PokéCafé',
            'excerpt' => 'A cozy interactive Pokémon café experience built with HTML, CSS and JavaScript, featuring searchable cards and interactive details.',
            'url' => 'https://github.com/stolencenturies/pokecafe-portfolio',
            'image' => $base . '/assets/projects/pokecafe/01-homepage.webp',
            'year' => '2026',
        ),
    );
}

/**
 * Contact form shortcode.
 */
function sayan_echo_contact_shortcode() {
    $status = isset( $_GET['message_status'] )
        ? sanitize_key( wp_unslash( $_GET['message_status'] ) )
        : '';

    ob_start();

    if ( 'sent' === $status ) {
        echo '<div class="notice" role="status">Message sent. Thanks for reaching out.</div>';
    }

    if ( 'error' === $status ) {
        echo '<div class="notice error" role="alert">Could not send your message. Please check the fields and try again.</div>';
    }
    ?>

    <form class="contact-form" method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">

        <input type="hidden" name="action" value="sayan_echo_contact">

        <?php wp_nonce_field( 'sayan_echo_contact', 'sayan_echo_nonce' ); ?>

        <p style="position:absolute;left:-9999px" aria-hidden="true">
            <label>
                Leave empty
                <input type="text" name="website_url" tabindex="-1" autocomplete="off">
            </label>
        </p>

        <label for="echo-name">NAME</label>
        <input id="echo-name" name="name" type="text" maxlength="80" required>

        <label for="echo-email">EMAIL</label>
        <input id="echo-email" name="email" type="email" maxlength="120" required>

        <label for="echo-message">MESSAGE</label>
        <textarea id="echo-message" name="message" maxlength="2000" required></textarea>

        <button class="button" type="submit">Send message ↗</button>

    </form>

    <?php
    return ob_get_clean();
}
add_shortcode( 'sayan_echo_contact', 'sayan_echo_contact_shortcode' );


/**
 * Process contact form submissions.
 */
function sayan_echo_handle_contact() {
    $redirect = wp_get_referer()
        ? wp_get_referer()
        : home_url( '/' );

    $fail = function() use ( $redirect ) {
        wp_safe_redirect(
            add_query_arg( 'message_status', 'error', $redirect )
        );
        exit;
    };

    if (
        ! isset( $_POST['sayan_echo_nonce'] ) ||
        ! wp_verify_nonce(
            sanitize_text_field( wp_unslash( $_POST['sayan_echo_nonce'] ) ),
            'sayan_echo_contact'
        )
    ) {
        $fail();
    }

    if ( ! empty( $_POST['website_url'] ) ) {
        $fail();
    }

    $name = isset( $_POST['name'] )
        ? sanitize_text_field( wp_unslash( $_POST['name'] ) )
        : '';

    $email = isset( $_POST['email'] )
        ? sanitize_email( wp_unslash( $_POST['email'] ) )
        : '';

    $message = isset( $_POST['message'] )
        ? sanitize_textarea_field( wp_unslash( $_POST['message'] ) )
        : '';

    if (
        '' === $name ||
        ! is_email( $email ) ||
        '' === $message ||
        strlen( $message ) > 2000
    ) {
        $fail();
    }

    $subject = sprintf( 'Portfolio message from %s', $name );

    $body = "Name: {$name}\nEmail: {$email}\n\nMessage:\n{$message}";

    $headers = array(
        'Reply-To: ' . $name . ' <' . $email . '>',
    );

    if (
        wp_mail(
            get_option( 'admin_email' ),
            $subject,
            $body,
            $headers
        )
    ) {
        wp_safe_redirect(
            add_query_arg( 'message_status', 'sent', $redirect )
        );
        exit;
    }

    $fail();
}

add_action( 'admin_post_nopriv_sayan_echo_contact', 'sayan_echo_handle_contact' );
add_action( 'admin_post_sayan_echo_contact', 'sayan_echo_handle_contact' );


/**
 * Refresh rewrite rules when the theme is activated.
 */
function sayan_echo_flush_rewrites() {
    sayan_echo_register_project_type();
    flush_rewrite_rules();
}
add_action( 'after_switch_theme', 'sayan_echo_flush_rewrites' );
