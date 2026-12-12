# Living ASCII Portrait

An interactive image-to-ASCII experience built with vanilla HTML, CSS, JavaScript, and the Canvas API. Upload an image, convert it into a colourful character portrait, and move your pointer over the canvas to push the characters away before they spring back into place.

## Features

- Upload PNG, JPG, GIF, or WebP images.
- Render image pixels as coloured ASCII characters.
- Responsive canvas with adjustable character density.
- Pointer interaction with smooth repulsion and spring-back animation.
- Reset the interaction and download the generated portrait as a PNG.
- No frameworks, build tools, or dependencies required.

## Run locally

1. Clone the repository:
   ```bash
   git clone https://github.com/sanyam07official-star/living-ascii-potrait.git
   cd living-ascii-potrait
   ```
2. Open `index.html` in a modern browser. For best results, serve the folder with a local static server.

## How to use

1. Choose **Upload image** and select a picture.
2. Adjust **Character size** to change the ASCII detail.
3. Move your pointer across the portrait to interact with the characters.
4. Use **Reset motion** to return every character to its original position.
5. Choose **Download PNG** to save the current canvas.

## Tech

- HTML5
- CSS3
- Vanilla JavaScript
- Canvas 2D API

## Notes

The image is processed locally in your browser. It is not uploaded to a server. Very large images are scaled down for smooth rendering.

## License

Released under the MIT License. See [LICENSE](LICENSE).
