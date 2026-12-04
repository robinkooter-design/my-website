MAD MADRID ARTES DIGITALES - EXHIBITIONS WEBSITE

Files:
  index.html        - homepage with the 5 shows
  tutankhamun.html  - show pages (one per show, all built the same way)
  pompeii.html
  titanic.html
  cleopatra.html
  odyssey.html
  css/style.css     - the look (colours, fonts, spacing)
  js/checklist.js   - the to-do list and the % counter
  images/           - put your logo and photos here

To see your website:
  Double-click index.html. It opens in your web browser.

To add your logo:
  Save it as images/logo.png. It appears next to the company name automatically.

To add your photos (they appear automatically, no code changes):
  images/tutankhamun.jpg
  images/pompeii.jpg
  images/titanic.jpg
  images/cleopatra.jpg
  images/odyssey.jpg
  Landscape photos look best (they are shown in a 4:3 frame).

To add the 3 extra photos on each show page (any shape; the photo is shown
whole at its own shape, save them as .jpg with exactly these names):
  images/<show>-panels.jpg      e.g. images/tutankhamun-panels.jpg
  images/<show>-brochure.jpg    e.g. images/tutankhamun-brochure.jpg
  images/<show>-education.jpg   e.g. images/tutankhamun-education.jpg
  <show> is one of: tutankhamun, pompeii, titanic, cleopatra, odyssey

Your full-size originals of these photos are kept in images/originals/
(not needed on the website).

To add the Pictures film strips (one coloured strip per show):
  images/<show>-photo-1.jpg  ...  images/<show>-photo-5.jpg
  (The Odyssey has 6.) Each strip shows 3 photos; the arrows roll them.
  To add an extra photo to a strip, ask for a new frame to be added.

To add the Behind the scenes video (best: YouTube or Vimeo):
  1. Upload the video to YouTube or Vimeo. Choose "Unlisted" if it should
     not be findable there. Use the full original from images/originals/video/.
  2. Copy the video's link (e.g. https://youtu.be/... or https://vimeo.com/...).
  3. Open index.html, search for data-video-link="" and paste the link
     between the quotes: data-video-link="https://youtu.be/..."
  The video now plays from YouTube (link already filled in).
  The 720p copy and the full original are kept in images/originals/video/.

To add the Creative Department photos:
  images/person-1.jpg
  images/person-2.jpg
  Square photos look best. The names and texts are in index.html,
  in the section "The Creative Department".

To add the 2 photos in Important Themes (Build-up / Build-down):
  images/build-1.jpg
  images/build-2.jpg
  images/display-lid-sticker.jpg   (Display lid sticker)
  images/sign-1.jpg, images/sign-2.jpg   (Signage, wide photos)

To fill in "Important Themes":
  Open index.html and search for "important-themes". Replace the
  placeholder texts in that section.
  Each theme is one <article class="themes-sheet paper" id="theme-..."> block.
  To add a theme: copy a block, give it a new id (e.g. id="theme-lighting"),
  and add a line for it in the list at the top of the section:
      <li><a href="#theme-lighting"><span class="num">07</span> Lighting</a></li>

To change the to-do list (same list for all 5 shows):
  Open js/checklist.js and edit the list at the top.
  Keep the quotes and commas exactly as they are.

To change a show colour:
  Open css/style.css and change the hex values at the top
  (e.g. .theme-titanic { --show: #d3eaf5; }).

Good to know:
  Ticks are saved in each visitor's own browser. Other visitors do not see them,
  and clearing the browser data resets them.

HIDDEN CITY VERSIONS (now: /barcelona.lor)
  Each city has its own folder next to index.html, e.g. barcelona.lor/.
  It holds NO copy of the website: its pages show the normal pages of the
  main site and only add that city's own items (like "Barcelona Materials").
  So when you change the main site, every city shows the change at once.
  The normal website never mentions the cities, and search engines are
  told not to list them ("noindex"). Note: this hides a city, it does not
  lock it. Anyone who has (or guesses) the address can open it, and once
  published, the links are visible on GitHub because the repository is public.

  THE LINKS FILE:  barcelona.lor/links.js  (the only file you edit)
  For every show there are two lines:
      materials: ""   -> the show's folder becomes a clickable
                         "Barcelona Materials" folder opening this link.
      upload: ""      -> adds an extra "Barcelona Uploads" folder.
  Paste a OneDrive/SharePoint link BETWEEN THE QUOTES and save.
  Leave "" to change nothing on that show page.
  Keep the quotes and the comma at the end of the line.

  LOCK A LINK WITH A CODE (recommended, because the website is public)
  1. Double-click _cities-setup/lock-link.html (opens in your browser,
     works offline, nothing is sent anywhere).
  2. Paste the link, choose a code (or click "Suggest one"), click
     "Lock the link" and then "Copy".
  3. In links.js, replace the normal link with the copied text. It starts
     with lock:  ->  materials: "lock:x9Fq2LmZ...",
  Visitors then see "Enter the code" when they click the folder. With the
  right code the folder opens; capitals don't matter. The code is stored
  NOWHERE, so write it down. Use one code for all links of a city: after
  typing it once, the other locked folders of that city open directly.
  Forgot the code? Lock the link again with a new code.

  PHOTO IN THE FOLDER
  Put a photo named after the show in the city's photos folder, e.g.
      barcelona.lor/photos/odyssey.jpg
  Until then the show's own photo is shown.

  ADD ANOTHER CITY (e.g. Malaga): open Terminal and run
      python3 ~/Documents/my-website/_cities-setup/cities.py malaga
  This makes malaga/ with an empty links.js. Then paste its links there.

  ADDED A NEW PAGE TO THE MAIN SITE (e.g. a 6th show)? Run the same
  command without a city name, so every city gets that page too:
      python3 ~/Documents/my-website/_cities-setup/cities.py

  Never rename a city folder: that would break its shared link.
  Ticks in a city version are saved separately from the normal website.

  City versions only work on a web server (published, or a local preview),
  not by double-clicking the file. Local preview: open Terminal, run
      cd ~/Documents/my-website && python3 -m http.server 8000
  and open http://localhost:8000/ (main) or
  http://localhost:8000/barcelona.lor/ (Barcelona). Ctrl+C stops it.

To publish:
  The site is published with GitHub Pages from the repository
  robinkooter-design/my-website. In GitHub Desktop: write a short summary,
  click "Commit to main", then "Push origin". About a minute later it is
  live at https://robinkooter-design.github.io/my-website/
  _cities-setup, images/originals, .claude and CLAUDE.md are never uploaded
  (they are listed in .gitignore).
