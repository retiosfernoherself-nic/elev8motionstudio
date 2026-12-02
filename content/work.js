/* =====================================================================
   ELEV8 MOTION STUDIO · YOUR WORK
   ---------------------------------------------------------------------
   To add a new piece:
     1. Put the image or video in the "media" folder.
     2. Copy the example block below, paste it at the TOP of the list
        (straight after "window.WORK = ["), delete the comment marks
        around it and change the details. Keep the comma after the
        closing }.
     3. Commit the change on GitHub (see the guide).

   Every piece shows in "Our work", newest first. While the list is
   empty, that section hides itself.

   file    : the file name in the media folder (.jpg .png .mp4 .webm)
   poster  : for videos, a still image shown before it is tapped
   sound   : true if the video has sound worth hearing (adds a button)
   tags    : the little labels under the piece
   kicker  : small line above the title (used when it is the only
             piece in "Our work")
   ===================================================================== */

window.WORK = [
  {
    id: "watermelon-wave",
    title: "Watermelon character",
    file: "watermelon-wave.mp4",
    poster: "watermelon-wave.jpg",
    text: "A hand-painted watermelon slice that peeks in, spots you, and walks over waving.",
    tags: ["Animated character", "Digital"],
    alt: "Animated hand-painted watermelon slice peeking in from the side, then walking into the middle and waving"
  },
  {
    id: "cupcake-wink",
    title: "Cupcake character",
    file: "cupcake-wink.mp4",
    poster: "cupcake-wink.jpg",
    text: "A hand-painted cherry cupcake with a cheeky wink and a thumbs-up.",
    tags: ["Animated character", "Digital"],
    alt: "Animated hand-painted chocolate cupcake with a cherry on top, smiling, winking and giving a thumbs-up"
  },
  {
    id: "cappuccino-waving",
    title: "Cappuccino character",
    file: "cappuccino-waving.mp4",
    poster: "cappuccino-waving.jpg",
    text: "A hand-drawn cappuccino brought to life: a happy face, a little wave and a blink.",
    tags: ["Animated character", "Digital"],
    alt: "Animated hand-drawn cappuccino character with a straw and foam, smiling, blinking and waving"
  },
  {
    id: "products-doodle",
    title: "Full-page products doodle",
    file: "products-doodle.jpg",
    text: "Shakes, sweets, snacks and a menu, all on one hand-drawn page. Full-page doodles also print beautifully on wrapping paper, gift boxes and packaging.",
    tags: ["Page doodle", "Digital"],
    alt: "Colourful hand-drawn doodle page of a berry shake, lollipop, cookies, soda, a menu and more"
  },
  /* EXAMPLE, copy this:
  {
    title: "Bakery products doodle",
    file: "bakery-doodle.jpg",
    text: "Every best-seller on one hand-drawn page.",
    tags: ["Products doodle", "Digital"],
    alt: "Hand-drawn doodle of a bakery's products"
  },
  */
];

/* =====================================================================
   BEHIND THE DESIGN · screen recordings of you drawing
   Same idea: add a block at the top. "steps" is a list of
   ["Short title.", "What happens in this step."] pairs.
   "seeIn" is the id of a finished piece above (optional; give that
   piece an id: "..." line). The section hides itself while empty.
   ===================================================================== */

window.PROCESS = [
  {
    title: "Drawing a full-page products doodle",
    file: "doodle-timelapse.mp4",
    poster: "doodle-timelapse.jpg",
    kicker: "Screen recording · sped up to 30 seconds",
    steps: [
      ["Sketch.", "The whole page roughed out in pencil lines."],
      ["Colour blobs.", "Colours dabbed over the sketch to plan the palette."],
      ["Inking.", "Every shape traced in clean, bold black lines."],
      ["Colouring.", "Flat colour fills, and the page comes to life."]
    ],
    seeIn: "products-doodle",
    alt: "Sped-up screen recording of a full-page doodle being sketched, inked and coloured by hand"
  },
  /* EXAMPLE, copy this:
  {
    title: "Drawing a cupcake character",
    file: "cupcake-process.mp4",
    poster: "cupcake-process.jpg",
    sound: true,
    kicker: "Screen recording · 40 s · with music",
    steps: [
      ["Outline.", "The shape and face, sketched in line first."],
      ["Colour.", "Flat fills for the frosting and case."],
      ["Details.", "Sprinkles, shine and clean edges."]
    ],
    alt: "Screen recording of a cupcake character being drawn"
  },
  */
];
