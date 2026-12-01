# THE ROYAL INVITATION 👑

A mobile-first Hindi wedding invitation website. Built with HTML, CSS and vanilla JavaScript. No build step or backend required.

## Run locally
Open `index.html` in a browser. For the best experience, use a local static server or GitHub Pages.

## GitHub Pages
1. Create a GitHub repository, for example `royal-invitation`.
2. Upload all files and folders from this project (keep the folder structure).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then Save.
6. Wait for GitHub Pages to publish the site. Your link will appear on the Pages settings screen.

## Add photos
Put your own images in `assets/images/` using these exact names:
- `pic1.jpg` — main couple portrait on the invitation
- `pic2.jpg` — bride portrait
- `pic3.jpg` — groom portrait
- `pic4.jpg`, `pic5.jpg`, `pic6.jpg` — optional gallery images

If you use PNG or WebP, either convert the image to JPG or update the matching `src` in `index.html`.

## Edit wedding information
Open `js/wedding-data.js` and change names, wedding date, venue, address and map URL. The countdown uses the date/time in this file, including the `+05:30` India time offset.

**Date/time note:** The physical card shows the wedding date as 09 December 2026 (Wednesday), but no wedding time is legible. The starter countdown is set to 00:00 IST on that date. Update it when the family confirms the muhurat.

## Details transcribed from the supplied card
- Bride name appears as: सिद्धि माही
- Groom name appears as: आकाश माही
- गोविन्द महाराज का नेवतन — 04 दिसम्बर 2026, शुक्रवार
- गोविन्द महाराज का भुजन — 05 दिसम्बर 2026, शनिवार
- पूजा एवं मटकोर — 05 दिसम्बर 2026, शनिवार
- हल्दी एवं मेहंदी — 08 दिसम्बर 2026, मंगलवार
- शुभ विवाह — 09 दिसम्बर 2026, बुधवार
- विवाह स्थल — ‘पार्टी जोन’, गौशाला चौक, सीतामढ़ी

The parents' names and full postal addresses on the photographed card are too soft to transcribe confidently, so they have intentionally not been added. Please verify the spelling of the bride/groom names with the family before sharing publicly.

## Notes
- The flower-petal effect is decorative and lightweight.
- The website does not autoplay music.
- Google Fonts and GSAP load from CDNs; the site still has a basic no-GSAP opening fallback.
