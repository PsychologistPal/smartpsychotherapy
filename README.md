# Smart Psychotherapy Clinic: website

Plain HTML/CSS, hosted free on GitHub Pages (repo: PsychologistPal/smartpsychotherapy).

## Adding a new therapist
1. Open `build/build.py` (ask Claude to do it) and copy the block inside `TEAM = [ ... ]`.
2. Change name, credentials, languages, focus, bio, and the photo file names.
3. Add their portrait photo (about 900x1200) to the site folder.
4. Rebuild. A card appears automatically on Home, Our Team, About, the Farsi page and the contact form,
   and the therapist gets their own profile page at /team/<their-name>/.

## Contact form
Sends to smartpychotherapyclinic@gmail.com via FormSubmit. After going live, send one test message
and click the confirmation link FormSubmit emails you.
