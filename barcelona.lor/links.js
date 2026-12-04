/* =====================================================================
   BARCELONA LINKS  -  the only file you need to edit for /barcelona.lor

   HOW TO ADD OR CHANGE A LINK
   1. In OneDrive/SharePoint, click "Share" (or "Copy link") on the folder.
   2. Paste the link BETWEEN THE QUOTES on the right line below, e.g.
        materials: "https://madridartesdigitales-my.sharepoint.com/...",
   3. Save this file. Done - no other file needs to change.

   WHAT EACH LINE DOES (per show)
   materials  ->  makes the show's folder on /barcelona.lor a clickable
                  "Barcelona Materials" folder that opens this link.
   upload     ->  adds an extra "Barcelona Uploads" folder that opens
                  this link (e.g. a OneDrive "Request files" link).
   Leave a line as ""  ->  nothing changes on that show page.

   PHOTO IN THE FOLDER (optional)
   Put a photo in barcelona.lor/photos/ named after the show, e.g.
   barcelona.lor/photos/odyssey.jpg. Until then the show's own photo is used.

   LOCK A LINK WITH A CODE (recommended - the website is public)
   1. Double-click  _cities-setup/lock-link.html  in your website folder.
   2. Paste the link, choose a code, click "Lock the link", click "Copy".
   3. Paste the result here instead of the normal link. It starts with
      lock:  e.g.   materials: "lock:x9Fq2LmZ...",
   Visitors must then type the code before the folder opens. The code is
   stored nowhere, so write it down. Use one code for all links of a city.

   Keep the quotes and the comma at the end of each line.
   ===================================================================== */

window.MAD_CITY = {
  name: "Barcelona",

  shows: {
    odyssey: {
      materials: "lock:uFW8VM3t07ekFQ5yZBAJlpWopBW8-YTMHlC4lJpkqVtL1I7wqxbSMRnFbJ9YtoxasQfgPAzu08ay5Y1NiJ30EKr8bujTwpmwznx56dR66QkhuxNgbIaHxg4ZlElTtW5ylR77KpEdpI57rh8bGaWE7NcCHta0fmgCqrYcpNbI4wDq8WQRsIuKEqrrSuKQNaXpYEFt450-soKVRSiC3ux9",
      upload: "",
    },
    cleopatra: {
      materials: "",
      upload: "",
    },
    titanic: {
      materials: "",
      upload: "",
    },
    pompeii: {
      materials: "",
      upload: "",
    },
    tutankhamun: {
      materials: "",
      upload: "",
    },
  }
};
