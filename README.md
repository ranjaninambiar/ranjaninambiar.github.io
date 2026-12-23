# Ranjani & Aditya — mobile-first wedding invitation

## Website flow
- `index.html` is Page 1: a standalone, full-screen wooden-door GIF. It contains no invitation artwork or extra cover text.
- The doors open once over a warm parchment background. Guests can swipe up or tap to continue; the page also transitions automatically after the opening.
- `invitation.html` is Page 2: the approved Vadakkumnathan invitation image appears as a **static PNG**, followed by a continuous long-scroll invitation.

## Approved assets
- `assets/temple-doors-opening.gif` — separate doors-only GIF; it does not contain or merge the invitation image.
- `assets/vadakkumnathan-invitation.png` — the approved invitation image, copied as-is and displayed statically.
- `assets/union-crest.svg` — small antique-gold Chennai kolam + lotus + Kerala muthukuda crest used beside the Rigveda blessing.

## Long-scroll sections
1. Approved invitation artwork
2. Subtle lotus-and-traditions crest with Rigveda 10.85.42, transliteration and meaning
3. Our story: Chennai and Thrissur
4. Celebrations: 1 April (Muhurtham at 8:15 AM, lunch and gathering at Rohini Convention Center thereafter), 3 April (Chackolas Pallazo reception), and 9 April (KMS Mahal, Chennai reception)
5. Countdown to the 1 April 2027, 8:15 AM Muhurtham

## Open in VS Code
1. Extract the ZIP.
2. Open the extracted project folder in VS Code.
3. Use Live Server or any local static HTTP server.
4. Open `index.html` to test the door opening and page transition.

## Editing
- Replace `assets/temple-doors-opening.gif` to change only the first-page door animation.
- Replace `assets/vadakkumnathan-invitation.png` to change the static approved invitation artwork.
- Edit `invitation.html` for event descriptions and content.
- Edit `styles.css` for colours, typography and responsive layout.
- Edit the date in `script.js` if the Muhurtham time changes.

The main invitation image is not converted to a GIF. The two visual assets remain separate.


## Chennai–Thrissur nirapara divider (approved)
- `assets/chennai-thrissur-nirapara-divider.png` is the high-resolution static PNG artwork.
- `assets/chennai-thrissur-nirapara-divider.webp` is the optimized browser asset, with PNG fallback.
- The wide watercolor scene includes the bronze nirapara and golden kathir, lotus, elephants, Chennai gopuram and Kerala temple.
- It appears after the approved invitation artwork and between Our Story and Celebrations.
- The image is responsive (`width: 100%; height: auto`) and is never cropped, stretched or animated.
- The approved invitation PNG and separate wooden-door GIF are unchanged.
- Plain horizontal separators around event cards have been replaced with spacing.


## Our Story — family edition
- The blessing heading now reads `॥ श्री गणेशाय नमः ॥` in Devanagari; it appears only in the blessing section, not in Our Story.
- The three-part union crest uses a fuller, closed Chennai kolam, the shared lotus, and the Kerala muthukuda.
- Our Story now reads “From Chennai to Thrissur” / “A little bit of both our worlds.” followed by the approved introduction.
- The separate Chennai and Thrissur cards have been replaced by an editorial family presentation for Sree Ranjani and Aditya Gopakumar.
- Family names use consistent punctuation for initials (for example, `C. V.`, `K. P.`, and `G.`), with `(Late)` before the relevant grandparents' names.
- Anant Gopakumar appears in a small sibling dedication below Aditya's family details.
- Two blank, arch-shaped portrait frames are ready for static photos. To add a photo later, place the image in `assets/` and add an `<img class="family-photo" src="assets/your-photo.jpg" alt="..." loading="lazy">` inside the relevant `.family-photo-slot`.
- The existing door GIF, approved static invitation image, nirapara divider, event details and countdown are unchanged.


## Family and celebration details
- Groom's siblings now appear beneath a decorative "Sharing Our Happiness" ribbon: Vaishnavi Ravichander and Anant Gopakumar.
- Each celebration card has a Directions link and a downloadable Save the Date calendar file.
- Wedding: Thalliketu Muhurtham, 1 April 2027, 8:00–9:00 AM at Sree Vadakkunnathan Temple, Thrissur. Lunch and gathering thereafter at the highlighted Rohini Hall, Paramekavu Convention Centre. The Rohini Hall panel also has its own Directions link.
- Thrissur Reception: 3 April 2027 at THE PALAZZO – Chakolas, Thrissur.
- Chennai Reception: 9 April 2027 at KMS Mahal, Chennai.
- Reception calendar files are all-day entries because reception times have not yet been supplied. Wedding calendar entry is timed 8:00–9:00 AM IST.
- Edit the files under `assets/events/` if dates, times or locations change.

## Approved invitation typography update
- Replaced `assets/vadakkumnathan-invitation.png` with the approved version using a regular Garamond-style first line while retaining the original italic “Wedding Celebration of” and “Ranjani & Aditya” lettering, divider, spacing, temple illustration, Ganesha and Malayalam inscription.
- The invitation remains a static PNG, separate from the wooden-door opening GIF.


## Scroll dividers and spacing update
- The approved Nirapara divider remains directly after the static invitation cover. The “Scroll to explore” cue now targets this divider first, so it is visible before the blessing content.
- Added the approved Nadaswaram + Thavil + lotus watercolor divider as a static PNG between the Rigveda blessing and Our Story, and again between Celebrations and the countdown.
- The divider is stored as a PNG plus an optimized WebP for browser loading. The original full-margin generated PNG is retained in `assets/nadaswaram-thavil-divider-original.png`.
- Tightened vertical padding around Blessing, Our Story, Celebrations, and Countdown, with smaller mobile-specific spacing. Existing artwork, copy, events, calendars, and the wooden-door GIF are retained.


## Nirapara divider background blending
- Updated the existing Chennai–Thrissur Nirapara divider without changing its composition or 2172 × 724 dimensions.
- Matched the paper tone to the page background (`#F8F4EA`) and softly feathered the image edges into the page colour to remove the visible rectangular panel.
- Both PNG and WebP versions were replaced; `invitation.html` keeps the same asset references.
- All other visual assets, event details, calendar files, page flow, and spacing remain unchanged.


## Closing gap refinement
- Reduced the gap between the countdown date line and the footer crest by trimming the countdown section's bottom padding and footer's top padding.
- Desktop/tablet transition is now 26px combined; mobile transition is 20px combined, before the footer crest's own visual height.
- Kept a small amount of separation so the footer remains a graceful closing element rather than touching the date line.
- Updated the Nadaswaram–Thavil divider assets to the separately blended versions using the same `#F8F4EA` page background. The two existing placements still use the same asset paths.
