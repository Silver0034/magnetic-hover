# Magnetic Hover

A lightweight WordPress plugin that adds a magnetic hover effect to elements, creating an engaging and interactive user experience. Perfect for buttons, images, or any element you want to make more dynamic.

## Features

-   Smooth magnetic hover effect for any element
-   Easy integration with existing themes and plugins
-   Minimal dependencies and optimized for performance

## Installation

1. Upload the `magnetic-hover` folder to your WordPress site's `wp-content/plugins/` directory.
2. Activate the plugin through the WordPress admin dashboard (`Plugins > Installed Plugins`).
3. The magnetic hover effect will be available for use on your site.

## Usage

Add the `magnetic-hover` class to any HTML element you want to apply the effect to. For example:

```html
<button class="magnetic-hover">Hover Me!</button>
```

You can also use it on images, links, or custom elements:

```html
<img src="example.jpg" class="magnetic-hover" alt="Magnetic Image" />
<a href="#" class="magnetic-hover">Magnetic Link</a>
```

## Customization

-   The effect can be customized by editing the JavaScript in `magnetic-hover.js`.
-   For advanced users, you can modify the effect's strength, speed, or target selectors in the source file.

## Development

-   Source: `magnetic-hover.js`
-   Minified: `magnetic-hover.min.js`
-   Build process uses Webpack and Babel (see `webpack.config.js` and `.babelrc`).
-   To build or modify the plugin, run:

```bash
npm install
npm run build
```

## Changelog

-   **1.0.0** – Initial release

## Credits

Developed by Jacob Lodes.

---

For support or feature requests, please open an issue on the plugin repository or contact the developer.
