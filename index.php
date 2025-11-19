<?php

/**
 * Plugin Name: Magnetic Hover
 * Description: Adds a magnetic hover effect to buttons and elements with the class 'magnetic-hover'.
 * Version: 1.0.0
 * Author: Jacob Lodes
 */

// Enqueue the JavaScript file
function enqueue_magnetic_hover_script()
{
    wp_enqueue_script(
        'magnetic-hover-script',
        plugin_dir_url(__FILE__) . 'magnetic-hover.min.js',
        [],
        '1.0.1',
        true
    );
}
add_action('wp_enqueue_scripts', 'enqueue_magnetic_hover_script');
