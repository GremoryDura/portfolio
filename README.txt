GREMORY PORTFOLIO V3

Included:
- Your supplied Gremory logo recolored to monochrome.
- Your supplied Bodoni Moda font file, used throughout the design.
- One-page navigation: Home, Work, About, Contact (smooth scroll).
- Hero logo, tagline and blinking commission status.
- Black and white archive/gallery with working category filters and search.
- Click-to-enlarge project previews.
- Centered Contact Me section with three social buttons and Discord username.

PREVIEW
Open index.html in a browser.

COMMISSION STATUS
Open script.js and change:
const COMMISSION_STATUS="open";
to:
const COMMISSION_STATUS="closed";
Open is green; closed is red. The dot blinks either way.

LINKS
In index.html, update the href values on the three contact-card links with your exact guns.lol profile, Discord portfolio invite/page, and Roblox profile URLs. The current links are generic placeholders.
Replace YOUR contact details if you later add an email address.

PROJECT IMAGES
Create an "images" folder in this project directory. Add:
poseidon-trident.jpg
rengoku-nichirin.jpg
bigmomskin.jpg
haori-texture.jpg
character-sculpt.jpg
slash-effect.jpg
The project preview buttons already point to those paths. To show images in gallery cards, replace each placeholder div with an img element, e.g.
<div class="project-image"><img src="images/poseidon-trident.jpg" alt="Poseidon Trident"></div>
and add to styles.css:
.project-image img {width:100%;height:100%;object-fit:cover;display:block;}

DEPLOY TO VERCEL
1. Create a GitHub repository and upload all files/folders in this project.
2. Go to https://vercel.com/new and import the repository.
3. Choose Framework Preset: Other. Leave Build Command empty. Deploy.
4. Vercel provides your live .vercel.app URL.


CUSTOM BACKGROUND
1. Choose a background image (JPG, PNG or WebP). A wide image around 1920x1080 works well.
2. Rename it to background.jpg.
3. Replace assets/background.jpg with your image.
4. In styles.css, edit these variables near the top:
   --background-opacity:.34;  (try .15 for subtle, .5 for stronger)
   --background-blur:0px;     (try 4px for a softer background)
The dark overlay keeps text readable. The grid remains on top; remove the .grid-bg element from index.html if you want no grid.

LOGO CLIPPING FIX
The logo image has been tightly cropped to its visible artwork and placed on a larger transparent canvas. The hero and navbar now use contain sizing and extra padding to keep the full artwork visible.
