/* =====================================================================
   GATEWAY PHOTOGRAPHY — CONTENT
   This is the only file you need to edit to update the site.

   HOW TO ADD AN ALBUM
   1. Scroll to ALBUMS at the bottom. Copy one whole album block, from
      the "{" to the "}," and paste it just under the "[" at the top of
      the list. (Order in the file doesn't matter: the gallery sorts by
      date, newest first.)
   2. Change the fields:
        id           a short unique name: lowercase letters, numbers and
                     dashes, no spaces (lagos-fashion-week). It becomes the
                     share link:  gallery.html#lagos-fashion-week
                     It must NOT be one of: events, portraits, commercial,
                     editorial, brand, brand-campaigns (those are the
                     filter tabs).
        title        the album name
        category     exactly one of: "events"  "portraits"  "commercial"
                     "editorial"  "brand"   ("brand" shows as
                     "Brand Campaigns")
        date         "2026-05-14" or "2026-05" or "2026". It is shown as
                     "May 2026". Anything else is shown exactly as typed.
        location     optional, e.g. "Abuja". Leave "" to hide it.
        description  optional, one line. Leave "" to hide it.
        cover        the picture shown on the album box, about 1200 px
                     wide, 4:3 shape works best.
        featured     true shows the album on the home page (the first 3
                     featured albums, newest first). false keeps it in
                     the gallery only.
        photos       the list of photos, see below.
   3. Delete the "// PLACEHOLDER" line above your block, save, refresh.
   To remove a sample album, delete its whole block. Keep the commas.
   The "24 photos" count is worked out for you.

   HOW TO ADD PHOTOS TO AN ALBUM
   Inside an album, "photos" is a list. Copy one { ... } and paste it
   after another one (keep a comma between them). Each photo has:
        src      the full-size picture, about 2000 px wide. Only opens
                 inside the lightbox.
        thumb    a small version, about 600 px wide. Used for the strip
                 under the lightbox photo.
        alt      REQUIRED. One plain sentence describing what is in the
                 picture, for people who can't see it.
        caption  optional. A line shown under the photo. Leave the line
                 out if you don't need it.
   Tip: put your own pictures in a folder called "img" inside
   photography/ and write "img/my-photo.jpg" in src, thumb and cover.
   Photos are shown in the order you list them.

   CONTACT AND SOCIALS
   Anything left as "" is simply hidden on the site.
   ===================================================================== */

window.SITE = {
  // Source: parent index.html footer, with the domain corrected to
  // thegatewayltd.com to match the site. Confirm the mailbox exists,
  // or change it here.
  email: "hello@thegatewayltd.com",

  // Source: parent index.html footer (address text and Google Maps link).
  address: "Suite 203A, Bahamas Plaza, Joseph Gomwalk St, Gudu, Abuja",
  mapsUrl: "https://maps.app.goo.gl/7uZ9m9jh6bGJCdau7",

  // Source: academy/index.html footer. These are the Gateway Academy's
  // profiles, tidied of tracking parameters. Swap in Photography's own
  // profiles when they exist.
  socials: {
    instagram: "https://www.instagram.com/academy.gatewayltd/",
    youtube: "",
    vimeo: "",
    facebook: "https://www.facebook.com/people/The-Gateway-Academy/61590091418388/",
    tiktok: "https://www.tiktok.com/@gate_wayacademy",
    linkedin: "https://www.linkedin.com/company/the-gateway-academy"
  }
};

// Replace the existing window.ALBUMS array with this data-driven local-image catalog.
var imageFiles = [
  "ANNUAL STAKEHOLDERS WORKSHOP (117).jpeg",
  "ANNUAL STAKEHOLDERS WORKSHOP (124).jpeg",
  "ANNUAL STAKEHOLDERS WORKSHOP (125).jpeg",
  "ANNUAL STAKEHOLDERS WORKSHOP (127).jpeg",
  "ANNUAL STAKEHOLDERS WORKSHOP (129).jpeg",
  "ANNUAL STAKEHOLDERS WORKSHOP (165).jpeg",
  "ANNUAL STAKEHOLDERS WORKSHOP (214).jpeg",
  "ANNUAL STAKEHOLDERS WORKSHOP (242).jpeg",
  "ANNUAL STAKEHOLDERS WORKSHOP (247).jpeg",
  "ANNUAL STAKEHOLDERS WORKSHOP (251).jpeg",
  "ANNUAL STAKEHOLDERS WORKSHOP (259).jpeg",
  "ANNUAL STAKEHOLDERS WORKSHOP (281).jpeg",
  "ANNUAL STAKEHOLDERS WORKSHOP (46).jpeg",
  "ANNUAL STAKEHOLDERS WORKSHOP (61).jpeg",
  "GATES FOUNDATION END OF THE YEAR RETREAT (110).jpeg",
  "GATES FOUNDATION END OF THE YEAR RETREAT (114).jpeg",
  "GATES FOUNDATION END OF THE YEAR RETREAT (137).jpeg",
  "GATES FOUNDATION END OF THE YEAR RETREAT (51).jpeg",
  "GATES FOUNDATION END OF THE YEAR RETREAT (57).jpeg",
  "GATES FOUNDATION END OF THE YEAR RETREAT (60).jpeg",
  "GATES FOUNDATION END OF THE YEAR RETREAT (69).jpeg",
  "GATES FOUNDATION END OF THE YEAR RETREAT (70).jpeg",
  "GFPDV (10)(1).jpeg",
  "GFPDV (10).jpeg",
  "GFPDV (11).jpeg",
  "GFPDV (12).jpeg",
  "GFPDV (13).jpeg",
  "GFPDV (16)(1).jpeg",
  "GFPDV (16).jpeg",
  "GFPDV (18).jpeg",
  "GFPDV (19).jpeg",
  "GFPDV (2).jpeg",
  "GFPDV (20).jpeg",
  "GFPDV (22)(1).jpeg",
  "GFPDV (22).jpeg",
  "GFPDV (23)(1).jpeg",
  "GFPDV (23).jpeg",
  "GFPDV (25).jpeg",
  "GFPDV (27).jpeg",
  "GFPDV (28).jpeg",
  "GFPDV (3).jpeg",
  "GFPDV (32).jpeg",
  "GFPDV (49).jpeg",
  "GFPDV (56).jpeg",
  "GFPDV (57).jpeg",
  "GFPDV (7)(1).jpeg",
  "GFPDV (7).jpeg",
  "IMG_0697 copy.jpeg",
  "IMG_0729.jpeg",
  "IMG_0749.jpeg",
  "IMG_0875 copy.jpeg",
  "IMG_0879.jpeg",
  "IMG_0990.JPG",
  "IMG_0992.JPG",
  "IMG_0996.JPG",
  "IMG_1280.JPG",
  "IMG_1282.JPG",
  "IMG_1283.JPG",
  "IMG_1284.JPG",
  "IMG_1362.jpeg",
  "IMG_1447.jpeg",
  "IMG_1451.jpeg",
  "IMG_1479.jpeg",
  "IMG_1804.JPG",
  "IMG_1805.JPG",
  "IMG_1810.JPG",
  "IMG_1811.JPG",
  "IMG_1812.JPG",
  "IMG_1813.JPG",
  "IMG_6092.jpeg",
  "IMG_6746.jpeg",
  "IMG_6778.jpeg",
  "IMG_6868.jpeg",
  "IMG_6949.jpeg",
  "IMG_7739.jpeg",
  "IMG_7781.jpeg",
  "IMG_7793(1).jpeg",
  "IMG_7793.jpeg",
  "IMG_7835(1).jpeg",
  "IMG_7835.jpeg",
  "IMG_7853(1).jpeg",
  "IMG_7853.jpeg",
  "IMG_8797.jpeg",
  "IMG_8802.jpeg",
  "IMG_8811.jpeg",
  "IMG_8814.jpeg",
  "IMG_8818.jpeg",
  "IMG_8826.jpeg",
  "IMG_8833.jpeg",
  "IMG_8848.jpeg",
  "IMG_8865.CR2.jpeg",
  "IMG_8892r.jpeg",
  "IMG_8898.jpeg",
  "IMG_8915.jpeg",
  "IMG_8924.png",
  "IMG_8924r.jpeg",
  "IMG_8952.jpeg",
  "IMG_8958.jpeg",
  "IMG_8960.jpeg",
  "IMG_8969.jpeg",
  "IMG_8976.jpeg",
  "IMG_8978.jpeg",
  "IMG_9014.jpeg",
  "IMG_9016.jpeg",
  "IMG_9024.jpeg",
  "IMG_9072.jpeg",
  "IMG_9093.jpeg",
  "IMG_9128.jpeg",
  "IMG_9276.jpeg",
  "SWPC (112).jpeg",
  "SWPC (113).jpeg",
  "SWPC (14)(1).jpeg",
  "SWPC (14).jpeg",
  "SWPC (141).jpeg",
  "SWPC (143).jpeg",
  "SWPC (175)(1).jpeg",
  "SWPC (175).jpeg",
  "SWPC (177)(1).jpeg",
  "SWPC (177).jpeg",
  "SWPC (185).jpeg",
  "SWPC (58)(1).jpeg",
  "SWPC (58).jpeg",
  "SWPC (62).jpeg",
  "SWPC (88).jpeg"
];

var CDN_BASE_URL = "https://gatewayltd-media.b-cdn.net/";

function imageUrl(filename) {
  var encodedFilename = encodeURIComponent(filename)
    .replace(/\(/g, "%28")
    .replace(/\)/g, "%29");
  return CDN_BASE_URL + encodedFilename;
}

function previewUrl(filename) {
  return imageUrl(filename) + "?width=1200&quality=85";
}

function makeAlbum(id, title, prefix, category, description, cover, featured, alt) {
  var photos = imageFiles.filter(function (filename) {
    return filename.indexOf(prefix) === 0;
  }).map(function (filename) {
    var src = imageUrl(filename);
    return { src: src, thumb: previewUrl(filename), alt: alt };
  });

  return {
    id: id,
    title: title,
    category: category,
    date: "",
    location: "Abuja",
    description: description,
    cover: previewUrl(cover),
    featured: featured,
    photos: photos
  };
}

window.ALBUMS = [
  makeAlbum(
    "annual-stakeholders-workshop",
    "Annual Stakeholders Workshop",
    "ANNUAL STAKEHOLDERS WORKSHOP",
    "events",
    "Moments and attendees from the Annual Stakeholders Workshop.",
    "ANNUAL STAKEHOLDERS WORKSHOP (117).jpeg",
    true,
    "Attendees and moments from the Annual Stakeholders Workshop."
  ),
  makeAlbum(
    "gfpdv",
    "GFPDV",
    "GFPDV",
    "events",
    "People and event moments from the GFPDV collection.",
    "GFPDV (19).jpeg",
    true,
    "People and event moments from the GFPDV collection."
  ),
  makeAlbum(
    "swpc",
    "SWPC",
    "SWPC",
    "events",
    "Event photography from the SWPC collection.",
    "SWPC (175).jpeg",
    true,
    "Speakers and attendees at an SWPC event."
  ),
  makeAlbum(
    "gates-foundation-retreat",
    "Gates Foundation End of the Year Retreat",
    "GATES FOUNDATION END OF THE YEAR RETREAT",
    "events",
    "People and moments from the Gates Foundation end-of-year retreat.",
    "GATES FOUNDATION END OF THE YEAR RETREAT (110).jpeg",
    false,
    "Attendees and moments from the Gates Foundation end-of-year retreat."
  ),
  makeAlbum(
    "photography-highlights",
    "Photography Highlights",
    "IMG_",
    "portraits",
    "Portraits and event moments captured by Gateway Photography.",
    "IMG_8811.jpeg",
    false,
    "A portrait or event moment captured by Gateway Photography."
  )
];
