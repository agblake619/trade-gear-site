# Trade Gear

Trade Gear is a static site for contractors and plumbers. Open `index.html` in a browser to preview it. GitHub Pages can serve it from the repository root with no build step.

## Replace the affiliate links on GitHub

1. On github.com, open your repository and navigate to `assets/links.js`.
2. Select the pencil icon to edit the file.
3. Set `tag` to your Amazon Associates tracking ID.
4. For each product, copy its real link from Amazon SiteStripe and paste it between the quotes in place of the placeholder URL. Keep the product keys as written. Each button uses the complete URL you paste, so make sure SiteStripe generated it with the right tracking ID.
5. Select **Commit changes**. Once GitHub Pages publishes the update, open each guide and test the buttons.

All affiliate URLs are stored in `assets/links.js`. If a product URL is missing, its button is hidden and the browser console identifies the missing key.
