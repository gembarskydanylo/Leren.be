/* Leren.be offline cache. Relative paths support GitHub Pages project sites. */
const CACHE_NAME = "leren-be-v314";
const APP_FILES = ["./img/lexi/states/greeting.webp", "./modules/audio-manager/audio.js?v=305", "./img/lexi/states/thinking.webp", "./img/lexi/states/correct.webp", "./img/lexi/states/support.webp", "./course-curriculum.js?v=301", "./modules/card-art/art.js?v=297", "./modules/card-art/people.js?v=135", "./modules/card-art/food.js?v=135", "./modules/card-art/things.js?v=135", "./modules/card-art/places.js?v=135", "./modules/card-art/more-people.js?v=135", "./modules/card-art/more-things.js?v=135", "./modules/emoji/cards.js?v=146", "./modules/emoji/variants.js?v=147", "./modules/emoji/renderer.js?v=311", "./modules/clock/clock.js?v=198", "./modules/exam/exam-core.js?v=306", "./modules/exam/exam11.js?v=305", "./modules/exam/exam12-data.js?v=173", "./modules/exam/exam12.js?v=305", "./", "./index.html", "./app.js?v=314", "./boot.js?v=311", "./manifest.webmanifest", "./favicon-32.png","./favicon-96.png", "./apple-touch-icon.png", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./privacy.html", "./reviews.html", "./learn-life.html", "./modules/learn-life/style.css?v=3", "./learn-life-story.html", "./modules/learn-life/story.css?v=6-i18n", "./modules/learn-life/story-ui.mjs?v=305", "./modules/learn-life/i18n.mjs?v=1", "./modules/learn-life/i18n-story.mjs?v=2", "./modules/learn-life/stories/index.mjs?v=4", "./modules/learn-life/stories/first-day.mjs?v=3", "./modules/learn-life/story-engine.mjs?v=263", "./modules/learn-life/visuals.mjs?v=3", "./modules/learn-life/data.mjs?v=3", "./modules/learn-life/engine.mjs", "./modules/learn-life/ui.mjs?v=3", "./reviews.css?v=309", "./reviews.js?v=310", "./fonts/nunito.woff", "./fonts/unbounded.woff", "./fonts/unbounded.woff2","./fonts/unbounded-core.woff2", "./fonts/nunito.woff2", "./dict/nl.json", "./modules/clock/widget.html", "./modules/clock/widget.js?v=198", "./modules/diphthongs/widget.js?v=306", "./modules/diphthongs/widget.html?v=306", "./modules/diphthongs/widget.css?v=87", "./modules/diphthongs/words.json?v=87", "./img/topics/birthday.svg", "./img/topics/comm.svg", "./img/topics/contact.svg", "./img/topics/dag.svg", "./img/topics/food.svg", "./img/topics/forms.svg", "./img/topics/grammar.svg", "./img/topics/grammar2.svg", "./img/topics/health.svg", "./img/topics/holiday.svg", "./img/topics/nums.svg", "./img/topics/opening.svg", "./img/topics/past.svg", "./img/topics/people.svg", "./img/topics/plans.svg", "./img/topics/reading.svg", "./img/topics/service.svg", "./img/topics/shopping.svg", "./img/topics/travel.svg", "./img/topics/travelTime.svg", "./img/topics/wonen.svg", "./img/topics/daily.svg", "./img/topics/work.svg", "./img/topics/a2work.svg", "./img/topics/a2wonen.svg", "./img/topics/a2zorg.svg", "./img/topics/a2admin.svg", "./img/topics/a2school.svg", "./img/topics/a2geld.svg", "./img/topics/a2nieuws.svg", "./img/topics/a2samen.svg", "./img/topics/a2gram.svg", "./img/topics/zorg.svg", "./img/topics/stad.svg", "./img/topics/school.svg", "./img/topics/vrijetijd.svg", "./img/topics/sociaal.svg", "./img/topics/future.svg", "./modules/diphthongs/lesson-core.js?v=87", "./modules/sync/merge.js?v=306", "./modules/review/srs.js?v=175", "./modules/insights/core.js?v=176", "./modules/courses/registry.js?v=306", "./modules/learning-path/core.js?v=301", "./modules/courses/en.js?v=3", "./modules/courses/en12.js?v=2", "./modules/courses/en-exam.js?v=1", "./modules/courses/en-exam12.js?v=1", "./modules/courses/fr.js?v=301", "./modules/course-player/exam.js?v=306", "./modules/course-player/ui.js?v=305", "./modules/course-player/style.css?v=5", "./modules/rewards/core.js?v=174", "./modules/companion/ui.js?v=305", "./modules/rewards/gifts.js?v=174", "./modules/rewards/ui.js?v=305", "./modules/learning-path/invitation.js?v=301", "./modules/learning-path/invitation.css?v=1", "./modules/guided/core.js?v=281", "./modules/today/ui.js?v=309",
  "./modules/focus-lesson/ui.js?v=306",
  "./modules/focus-lesson/style.css?v=2", "./modules/today/style.css?v=307", "./modules/learning-path/ui.js?v=312", "./modules/home-v2/ui.js?v=306", "./modules/home-v2/style.css?v=6", "./img/home/hero-cat-v196-320.webp", "./img/home/home-visuals.json", "./modules/dialogues/translations.js?v=177", "./modules/learning-path/style.css?v=305", "./modules/rewards/style.css?v=102", "./modules/companion/style.css?v=297", "./img/mascot/level-a11.webp", "./img/mascot/level-a12.webp", "./img/mascot/level-a2.webp", "./modules/focused-home/ui.js?v=305", "./modules/desktop-home/ui.js?v=150", "./modules/desktop-home/style.css?v=290", "./modules/focused-home/style.css?v=263", "./modules/test-library/ui.js?v=297", "./modules/test-library/style.css?v=109", "./img/tests/first-steps-v109.webp", "./img/tests/everyday-v109.webp", "./img/tests/practice-v109.webp", "./modules/game-gallery/style.css?v=301", "./img/games/story-v111.webp", "./img/games/ai-v111.webp", "./img/games/ask-v111.webp", "./img/games/dlg-v111.webp", "./img/games/rp-v111.webp", "./img/games/sp-v111.webp", "./img/games/bl-v111.webp", "./img/games/mm-v111.webp", "./img/games/dc-v111.webp", "./img/games/md-v111.webp", "./img/games/om-v111.webp", "./img/games/ks-v111.webp", "./modules/lesson-conversation/content.js?v=292", "./modules/lesson-conversation/engine.js?v=292", "./modules/lesson-conversation/lessons.js?v=292", "./modules/lesson-conversation/core.js?v=292", "./modules/lesson-conversation/ui.js?v=306", "./modules/ai-coach/core.js?v=301", "./modules/ai-coach/ui.js?v=306", "./modules/lexi/engine.js?v=301", "./modules/word-builder/art.js?v=150", "./modules/word-builder/game.js?v=314", "./modules/word-builder/style.css?v=314", "./img/games/wb-v114.webp", "./modules/kamer/game.js?v=306", "./modules/kamer/style.css?v=282", "./modules/afval/style.css?v=314", "./modules/afval/art.js?v=297", "./modules/afval/game.js?v=314", "./img/games/afval-v295.webp?v=301", "./img/games/kamer-v186.webp", "./img/games/kamer1-v196.jpg", "./splash.js?v=305", "./img/mascot/student-cat-v1-900.webp", "./modules/learn-life/i18n-fence.mjs?v=1", "./audio/nl/pronunciation-v105/7dc692a9.m4a", "./audio/nl/pronunciation-v105/c79493aa.m4a", "./audio/nl-f/pronunciation-v105/7dc692a9.m4a", "./audio/nl-f/pronunciation-v105/c79493aa.m4a"];

// Optional game illustrations. The original drawings remain available if a download fails.
APP_FILES.push(
  "./img/emoji/fx-2b50.png",
  "./img/games/cards/alutray.webp",
  "./img/games/cards/applecore.webp",
  "./img/games/cards/bag.webp",
  "./img/games/cards/bakingpaper.webp",
  "./img/games/cards/ballon.webp",
  "./img/games/cards/banana.webp",
  "./img/games/cards/berg.webp",
  "./img/games/cards/boot.webp",
  "./img/games/cards/brief.webp",
  "./img/games/cards/brood.webp",
  "./img/games/cards/brug.webp",
  "./img/games/cards/bulb.webp",
  "./img/games/cards/butter.webp",
  "./img/games/cards/cadeau.webp",
  "./img/games/cards/can.webp",
  "./img/games/cards/capsule.webp",
  "./img/games/cards/catlitter.webp",
  "./img/games/cards/chips.webp",
  "./img/games/cards/citroen.webp",
  "./img/games/cards/clingfilmroll.webp",
  "./img/games/cards/deodorant.webp",
  "./img/games/cards/diaper.webp",
  "./img/games/cards/dokter.webp",
  "./img/games/cards/drinkglass.webp",
  "./img/games/cards/eend.webp",
  "./img/games/cards/eggbox.webp",
  "./img/games/cards/eggshell.webp",
  "./img/games/cards/ei.webp",
  "./img/games/cards/flyer.webp",
  "./img/games/cards/foil.webp",
  "./img/games/cards/foodscraps.webp",
  "./img/games/cards/glassjar.webp",
  "./img/games/cards/hamer.webp",
  "./img/games/cards/handschoen.webp",
  "./img/games/cards/hazardbottle.webp",
  "./img/games/cards/isomo.webp",
  "./img/games/cards/jacket.webp",
  "./img/games/cards/kaars.webp",
  "./img/games/cards/kat.webp",
  "./img/games/cards/kitchenpaper.webp",
  "./img/games/cards/konijn.webp",
  "./img/games/cards/kopje.webp",
  "./img/games/cards/medicines.webp",
  "./img/games/cards/mirror.webp",
  "./img/games/cards/paard.webp",
  "./img/games/cards/paint.webp",
  "./img/games/cards/pan.webp",
  "./img/games/cards/paraplu.webp",
  "./img/games/cards/peer.webp",
  "./img/games/cards/pizza.webp",
  "./img/games/cards/pizzabox.webp",
  "./img/games/cards/schaar.webp",
  "./img/games/cards/schoen.webp",
  "./img/games/cards/shoes.webp",
  "./img/games/cards/sinaasappel.webp",
  "./img/games/cards/sok.webp",
  "./img/games/cards/taart.webp",
  "./img/games/cards/toothbrush.webp",
  "./img/games/cards/vis.webp",
  "./img/games/cards/vliegtuig.webp",
  "./img/games/cards/vogel.webp",
  "./img/games/cards/vuur.webp",
  "./img/games/cards/water.webp",
  "./img/games/cards/wolk.webp",
  "./img/games/cards/wortel.webp",
  "./img/games/cards/yoghurt.webp"
);
// TEST-034: beta texts of the reviews and privacy pages in the interface language
APP_FILES.push("./reviews-i18n.js?v=310", "./privacy-lang.js?v=1");
// Install offer (PWA): a quiet bar after the first lesson + a Settings row
APP_FILES.push("./modules/install/ui.js?v=305");
APP_FILES.push("./modules/lexi/lesson-help.js?v=301", "./modules/lexi/chat.js?v=301", "./modules/lexi/copy.js?v=301", "./modules/lexi/mock.js?v=301", "./modules/lexi/chat.css?v=301", "./img/lexi/lexi.webp", "./img/lexi/lexi-emotions.webp");
APP_FILES.push("./modules/home-showcase/ui.js?v=305", "./modules/home-showcase/style.css?v=283", "./img/home/hero-cat-v196-512.webp");
// TEST-017: HERO pictures (img/home/home-hero-*.webp) are not precached — each device caches only the one it shows.
// This note also changes the worker bytes, so installed test copies re-fetch img/home/home-visuals.json with the approved art.
APP_FILES.push("./img/learning-path/wake-cat-v1-656.webp");
// TEST-027: img/mascot/fill-gap-cat.png (349 KB) is not used in app/ — no longer precached.
for (const f of ["kb-been.png", "kb-bonnetje.png", "kb-boter.png", "kb-confituur.png", "kb-cornflakes.png", "kb-dochter.png", "kb-havermout.png", "kb-kassa.png", "kb-ketchup.png", "kb-kinderen.png", "kb-knie.png", "kb-krant.png", "kb-margarine.png", "kb-mayonaise.png", "kb-melk.png", "kb-melkproducten.png", "kb-moeder.png", "kb-muesli.png", "kb-oom.png", "kb-tante.png", "kb-teen.png", "kb-vader.png", "kb-voet.png", "kb-volkoren.png", "kb-vrouw.png", "kb-witbrood.png", "kb-yoghurt.png", "kb-zoetbeleg.png"]) APP_FILES.push("./img/emoji/" + f);
for (const f of ["card-1f170.png", "card-1f17f.png", "card-1f195.png", "card-1f303.png", "card-1f304.png", "card-1f305.png", "card-1f30d.png", "card-1f321.png", "card-1f32c.png", "card-1f337.png", "card-1f33f.png", "card-1f342.png", "card-1f34f.png", "card-1f354.png", "card-1f372.png", "card-1f374.png", "card-1f37b.png", "card-1f386.png", "card-1f388.png", "card-1f393.png", "card-1f39f.png", "card-1f3a9.png", "card-1f3ab.png", "card-1f3ac.png", "card-1f3b5.png", "card-1f3c3.png", "card-1f3ca.png", "card-1f3cb.png", "card-1f3d6.png", "card-1f3d8.png", "card-1f3e7.png", "card-1f3f7.png", "card-1f404.png", "card-1f407.png", "card-1f415.png", "card-1f416.png", "card-1f418.png", "card-1f41c.png", "card-1f422.png", "card-1f440.png", "card-1f441.png", "card-1f442.png", "card-1f443.png", "card-1f444.png", "card-1f445.png", "card-1f446.png", "card-1f449.png", "card-1f44b.png", "card-1f44c.png", "card-1f44d.png", "card-1f44e.png", "card-1f454.png", "card-1f464.png", "card-1f465.png", "card-1f466.png", "card-1f467.png", "card-1f468-200d-1f3eb.png", "card-1f468-200d-1f469-200d-1f467.png", "card-1f468.png", "card-1f469-200d-1f9b0.png", "card-1f469.png", "card-1f46a.png", "card-1f46b.png", "card-1f46d.png", "card-1f46e.png", "card-1f474.png", "card-1f47b.png", "card-1f483.png", "card-1f48a.png", "card-1f48c.png", "card-1f490.png", "card-1f492.png", "card-1f4a1.png", "card-1f4a7.png", "card-1f4ac.png", "card-1f4b5.png", "card-1f4b6.png", "card-1f4b8.png", "card-1f4bc.png", "card-1f4c2.png", "card-1f4c4.png", "card-1f4ca.png", "card-1f4cd.png", "card-1f4ce.png", "card-1f4cf.png", "card-1f4d1.png", "card-1f4dc.png", "card-1f4dd.png", "card-1f4e4.png", "card-1f4e5.png", "card-1f4e6.png", "card-1f4e7.png", "card-1f4e9.png", "card-1f4ec.png", "card-1f4f8.png", "card-1f4fa.png", "card-1f4fc.png", "card-1f501.png", "card-1f502.png", "card-1f507.png", "card-1f50d.png", "card-1f50e.png", "card-1f513.png", "card-1f51a.png", "card-1f51c.png", "card-1f51f.png", "card-1f520.png", "card-1f524.png", "card-1f525.png", "card-1f527.png", "card-1f52a.png", "card-1f52e.png", "card-1f53c.png", "card-1f550.png", "card-1f554.png", "card-1f556.png", "card-1f558.png", "card-1f559.png", "card-1f55b.png", "card-1f55c.png", "card-1f55e.png", "card-1f560.png", "card-1f562.png", "card-1f563.png", "card-1f564.png", "card-1f570.png", "card-1f573.png", "card-1f590.png", "card-1f5b1.png", "card-1f5e3.png", "card-1f600.png", "card-1f60a.png", "card-1f60b.png", "card-1f60c.png", "card-1f614.png", "card-1f616.png", "card-1f61e.png", "card-1f634.png", "card-1f637.png", "card-1f642.png", "card-1f645.png", "card-1f647.png", "card-1f64b-200d-2642.png", "card-1f64f.png", "card-1f682.png", "card-1f68a.png", "card-1f68f.png", "card-1f69a.png", "card-1f6a7.png", "card-1f6ab.png", "card-1f6b4.png", "card-1f6b6.png", "card-1f6bd.png", "card-1f6bf.png", "card-1f6c1.png", "card-1f6c2.png", "card-1f6cb.png", "card-1f6cd.png", "card-1f6d1.png", "card-1f6e0.png", "card-1f6e4.png", "card-1f912.png", "card-1f914.png", "card-1f915.png", "card-1f91d.png", "card-1f91e.png", "card-1f922.png", "card-1f926.png", "card-1f927.png", "card-1f932.png", "card-1f937-200d-2642.png", "card-1f937.png", "card-1f942.png", "card-1f944.png", "card-1f961.png", "card-1f9b5.png", "card-1f9b6.png", "card-1f9b7.png", "card-1f9c3.png", "card-1f9ca.png", "card-1f9d1-200d-1f33e.png", "card-1f9d1-200d-1f4bc.png", "card-1f9d1-200d-1f91d-200d-1f9d1.png", "card-1f9d1.png", "card-1f9d2.png", "card-1f9e0.png", "card-1f9f3.png", "card-1f9f4.png", "card-1f9f9.png", "card-1f9fa.png", "card-1f9fd.png", "card-1f9fe.png", "card-1fa7a.png", "card-1faa5.png", "card-1faaa.png", "card-1fac1.png", "card-1fac3.png", "card-1fad9.png", "card-2139.png", "card-21a9.png", "card-21aa.png", "card-23ee.png", "card-23f2.png", "card-23f3.png", "card-2696.png", "card-26a0.png", "card-26bd.png", "card-26d4.png", "card-26f5.png", "card-270b.png", "card-270d.png", "card-270f.png", "card-2764.png", "card-2795.png", "card-9ed2-677f.png", "fx-1f306.png", "fx-1f319.png", "fx-1f324.png", "fx-1f327.png", "fx-1f331.png", "fx-1f333.png", "fx-1f338.png", "fx-1f345.png", "fx-1f347.png", "fx-1f34c.png", "fx-1f34e.png", "fx-1f353.png", "fx-1f355.png", "fx-1f35a.png", "fx-1f35d.png", "fx-1f35e.png", "fx-1f35f.png", "fx-1f36a.png", "fx-1f36b.png", "fx-1f36c.png", "fx-1f36e.png", "fx-1f373.png", "fx-1f375.png", "fx-1f377.png", "fx-1f37a.png", "fx-1f37d.png", "fx-1f381.png", "fx-1f382.png", "fx-1f389.png", "fx-1f392.png", "fx-1f3a7.png", "fx-1f3af.png", "fx-1f3c1.png", "fx-1f3d9.png", "fx-1f3db.png", "fx-1f3e0.png", "fx-1f3e1.png", "fx-1f3e2.png", "fx-1f3e5.png", "fx-1f3e6.png", "fx-1f3e8.png", "fx-1f3ea.png", "fx-1f3eb.png", "fx-1f408.png", "fx-1f41f.png", "fx-1f426.png", "fx-1f430.png", "fx-1f434.png", "fx-1f453.png", "fx-1f455.png", "fx-1f456.png", "fx-1f457.png", "fx-1f45c.png", "fx-1f45f.png", "fx-1f475.png", "fx-1f477.png", "fx-1f487.png", "fx-1f4a8.png", "fx-1f4aa.png", "fx-1f4b0.png", "fx-1f4b3.png", "fx-1f4bb.png", "fx-1f4c5.png", "fx-1f4c6.png", "fx-1f4cb.png", "fx-1f4d2.png", "fx-1f4d3.png", "fx-1f4d6.png", "fx-1f4da.png", "fx-1f4de.png", "fx-1f4e8.png", "fx-1f4ee.png", "fx-1f4f0.png", "fx-1f4f1.png", "fx-1f504.png", "fx-1f511.png", "fx-1f512.png", "fx-1f522.png", "fx-1f535.png", "fx-1f552.png", "fx-1f5d3.png", "fx-1f5fa.png", "fx-1f64b.png", "fx-1f686.png", "fx-1f689.png", "fx-1f68b.png", "fx-1f68c.png", "fx-1f697.png", "fx-1f6a6.png", "fx-1f6aa.png", "fx-1f6b2.png", "fx-1f6b8.png", "fx-1f6cf.png", "fx-1f6d2.png", "fx-1f6d7.png", "fx-1f6e3.png", "fx-1f917.png", "fx-1f935.png", "fx-1f950.png", "fx-1f952.png", "fx-1f953.png", "fx-1f954.png", "fx-1f956.png", "fx-1f957.png", "fx-1f95b.png", "fx-1f963.png", "fx-1f964.png", "fx-1f966.png", "fx-1f969.png", "fx-1f96a.png", "fx-1f96b.png", "fx-1f9c0.png", "fx-1f9c2.png", "fx-1f9c5.png", "fx-1f9c8.png", "fx-1f9cd.png", "fx-1f9ce.png", "fx-1f9d1-200d-1f373.png", "fx-1f9d1-200d-2695.png", "fx-1f9e2.png", "fx-1f9e3.png", "fx-1f9e4.png", "fx-1f9e5.png", "fx-1f9e6.png", "fx-1f9e9.png", "fx-1f9f6.png", "fx-1fa91.png", "fx-1fa9f.png", "fx-1fad8.png", "fx-231a.png", "fx-231b.png", "fx-23f0.png", "fx-23f1.png", "fx-23f8.png", "fx-2600.png", "fx-2602.png", "fx-2615.png", "fx-261d.png", "fx-26a1.png", "fx-26ea.png", "fx-2705.png", "fx-2709.png", "fx-2728.png", "fx-2744.png", "fx-274c.png", "fx-2753.png", "fx-2757.png", "fx-2b06.png", "fx-30-20e3.png", "fx-31-20e3.png", "fx-32-20e3.png", "fx-33-20e3.png", "fx-34-20e3.png", "fx-35-20e3.png", "fx-36-20e3.png", "fx-37-20e3.png", "fx-38-20e3.png", "fx-39-20e3.png"]) APP_FILES.push("./img/emoji/" + f);
for (const group of ["cat", "learn", "animal", "games", "weather", "places", "symbol", "travel", "food", "status", "clothes"]) {
  const count = group === "food" ? 40 : 20;
  for (let i = 1; i <= count; i++) {
    APP_FILES.push("./img/emoji/" + group + "-" + String(i).padStart(2, "0") + ".png");
  }
}

// Errors inside the service worker never reach the page: report them like the page does (POST /errors on lerenbe.com,
// at most 5 different ones while this worker runs; only technical text).
const swErrSeen = new Set();
function swReport(msg, stack) {
  msg = String(msg == null ? "" : msg).slice(0, 300);
  if (!/^(www\.)?lerenbe\.com$/.test(self.location.hostname) || !msg || swErrSeen.size >= 5 || swErrSeen.has(msg)) return;
  swErrSeen.add(msg);
  try {
    fetch("https://leren-ai.gembarsky-d.workers.dev/errors", {method: "POST", headers: {"Content-Type": "text/plain"},
      body: JSON.stringify({kind: "sw", msg, src: CACHE_NAME, stack: String(stack || "").slice(0, 1500), v: CACHE_NAME.replace(/\D+/g, ""), page: "sw.js",
        online: self.navigator ? self.navigator.onLine : true, ua: self.navigator ? String(self.navigator.userAgent).slice(0, 200) : ""})}).catch(() => {});
  } catch (_) {}
}
self.addEventListener("error", e => swReport(e.message, e.error && e.error.stack));
self.addEventListener("unhandledrejection", e => swReport(e.reason && e.reason.message || e.reason, e.reason && e.reason.stack));

// LerenBe 273 (Codex P1-02): the app shell is every page, script and stylesheet of the release, not 7 files. A script that
// failed to download used to be skipped like a picture, the update activated anyway and deleted the previous cache, and
// offline the app could not start (the scripts are classic globals: one missing file breaks the next ones). Now:
// - install: every shell file must arrive with 200 and be readable from the new cache, otherwise the install fails, this
//   worker is dropped and the working release with its cache stays in charge (the browser retries the update later);
// - pictures, recordings and other media stay optional (healCache fills the holes later);
// - activate: older caches are deleted only after the new release's shell is checked complete once more.
const critical = ["./", "./index.html", "./app.js?v=314", "./modules/lexi/engine.js?v=301", "./boot.js?v=311", "./course-curriculum.js?v=301", "./manifest.webmanifest"];
// A function: files are added to APP_FILES further down this file too (scenes, design system).
const shellFiles = () => [...new Set([...critical, ...APP_FILES.filter(file => /\.(?:js|mjs|css)(?:\?|$)/.test(file))])];
const SHELL_INTEGRITY = {"./":"sha256-vOR2khB1QOop+SGZ2XXjfi2WylzW9PKnpiFPy/Kanlg=","./index.html":"sha256-vOR2khB1QOop+SGZ2XXjfi2WylzW9PKnpiFPy/Kanlg=","./app.js?v=314":"sha256-ze+wLDaQqhVuEOQX7NZ6TmuBb9fwgBEJjmQLBlMYf54=","./modules/lexi/engine.js?v=301":"sha256-6dV9nKn7fGYobqvstq8BtLPts1uewud5h1HZtSYJ+A4=","./boot.js?v=311":"sha256-GqUz9pWH+YjDpqpN2NmjMjbTj46HjZRL+znKAC+Jwd4=","./course-curriculum.js?v=301":"sha256-3HCPwlF2No9Sjq3jUfblVnTxc8XKwb+WE0iLVckC4qE=","./manifest.webmanifest":"sha256-H2fwcmRKhTTxJVFD1pv/dP2BJ/pHQMK3dRIFzPcdHms=","./modules/audio-manager/audio.js?v=305":"sha256-xXpcHxfEdJHJP1oFYgAukc4jH/cnKzvtLTzuNtEUez0=","./modules/card-art/art.js?v=297":"sha256-kWa7NrToFiKLDLjR67gsulR0jcRwJmS43+8akiaWjUo=","./modules/card-art/people.js?v=135":"sha256-sPC25InKMiQFPOZQ4hi4xPh70RwaRtcm3O7yQjmMh1I=","./modules/card-art/food.js?v=135":"sha256-t0o5eIs0on/jUf4SS6uD4O74w6nvPL9KfGr113FlMyA=","./modules/card-art/things.js?v=135":"sha256-uPU31bYdrtqXQkh3nJbXtQsjKtd9TFbSEVEsKeLgOBY=","./modules/card-art/places.js?v=135":"sha256-O34XkwDcan4QxctIOw+ZUxUDV2FJH8zjVf29L+KQyaw=","./modules/card-art/more-people.js?v=135":"sha256-1uIE3KKGNJrM7954HS8bvzIZ2xj6AjgENIbdGgJLz0M=","./modules/card-art/more-things.js?v=135":"sha256-fSqZ0sjn6lf75EBTcHBw1T15TE7CMQUN22qkaOlFZ44=","./modules/emoji/cards.js?v=146":"sha256-cQcgDnxrGymDB+U8TK4V75glVSkYaolko8YH8lk2ews=","./modules/emoji/variants.js?v=147":"sha256-7ksCOSPp58iIBJ9Y18zmBHoKqdNyt20O3u0OZWH3zWA=","./modules/emoji/renderer.js?v=311":"sha256-ewjwXOyK7Au2HJTyLfx8YjKeagwjJF50zrPaCgWojk0=","./modules/clock/clock.js?v=198":"sha256-s8hHQjB8PuoZJfAc0cETD/ME1pFHbAiy8mbvuUwtKgI=","./modules/exam/exam-core.js?v=306":"sha256-akhQqocze1DlE0cgc+5hACUS1YXea3OdedraDqSWNCs=","./modules/exam/exam11.js?v=305":"sha256-bAUubQmFgd+XkrUUe72VSnRQHp49xUF18JXZjTgqsq4=","./modules/exam/exam12-data.js?v=173":"sha256-I61nPbgQnSjle8+diObShXumPe7X/Oef2H0JgceIZtY=","./modules/exam/exam12.js?v=305":"sha256-PxyHEeAGPo+AxrY9vxMH86OdXUTbin3OKy0BCvOBkdM=","./modules/learn-life/style.css?v=3":"sha256-fCV6CRgnsIt/HsoIyAgHDGntLoMYr54zmh3fIlKRqLI=","./modules/learn-life/story.css?v=6-i18n":"sha256-+M8Ozt85ljHwm3WfOAaw64CXBF7CFTzjkr+PBFrbZwo=","./modules/learn-life/story-ui.mjs?v=305":"sha256-a6hUPZW7aTKtG2Iqm+k/TYJ4PleervjczumQYk5hyos=","./modules/learn-life/i18n.mjs?v=1":"sha256-zzeweBm6zTMFIdBdmbplu06oe6GXTOgDG82OkppYZNk=","./modules/learn-life/i18n-story.mjs?v=2":"sha256-ZiVKVhfdQYfqqe12/9TxT7OTIBmmGvTGprQUWT5n33g=","./modules/learn-life/stories/index.mjs?v=4":"sha256-Oat5euyVsOIYng3jHLoaf1OTUwe2P29tgVe2dVGYs8s=","./modules/learn-life/stories/first-day.mjs?v=3":"sha256-Q3Ggng8vMM72+VvZLeWL9tLt9sX5ALBd8LFcv5oyUVs=","./modules/learn-life/story-engine.mjs?v=263":"sha256-918wWA37zKZMLyp0BPfvweV86A4CcBzirDUgmHMZdhI=","./modules/learn-life/visuals.mjs?v=3":"sha256-gqpFl1Mlk9MlXAFHbcg+tcM6zIfSlwg1f8zf7WmY+9U=","./modules/learn-life/data.mjs?v=3":"sha256-WnMbERndBLa8tFNcnfiPIzoJDL5vxcVVj/qnyjL4CZE=","./modules/learn-life/engine.mjs":"sha256-iQ4F/nUjbXw87uZVCR5Gp2wRdySWHUekgdn9eJfQkwA=","./modules/learn-life/ui.mjs?v=3":"sha256-kstULkIErLy0qzaYa3jB8OwDN906u7XHQoQE9v0gzEk=","./reviews.css?v=309":"sha256-RORszwAq85aEnnRTXXG268KT6uSBEiK2o/5RLRhz9z4=","./reviews.js?v=310":"sha256-M+S6mHhMWMFQ1ttVl+UsO1YmD6bxdgaankVQUWrjJ9w=","./modules/clock/widget.js?v=198":"sha256-dzINxFl36dmlEmHnM9NO7icX0+YCMgWNhtPugJsMn/c=","./modules/diphthongs/widget.js?v=306":"sha256-g0YgGIzu5KEdZNNnaPh0a7jF+wGaTol+2jitfKiJp4c=","./modules/diphthongs/widget.css?v=87":"sha256-zmBmx+zOIrqDhd2ZhF7XpRRs5nWS+wpnmhsb//V1Nv4=","./modules/diphthongs/lesson-core.js?v=87":"sha256-dqoRb3VaKoBfD2SVqdrKaddcMb9WZJzut2Jd8h2nPLk=","./modules/sync/merge.js?v=306":"sha256-uO2gndTJSBsDvE5LRWioTsDuEEqLj6nhcKFbPRLkcRc=","./modules/review/srs.js?v=175":"sha256-ECvdqOVOPqDpLezj567uyTq6StGjwMHDRg0ok5CLKkk=","./modules/insights/core.js?v=176":"sha256-bAwVBbR1zD4pMt1qtl8eHV8pw44aOBZP9qcNpqGhSIo=","./modules/courses/registry.js?v=306":"sha256-KKiemLQmi7JyhnDn5y0NQvWdBJRGmn0dvLCehsxp/a4=","./modules/learning-path/core.js?v=301":"sha256-6KcitiFo75hOxdMVXRdy8Js1b6hjN9CT08DhmpPQbo8=","./modules/courses/en.js?v=3":"sha256-6Zp/7bhDIWGV45MD4iOqUq93cGPdbvOQK4SghrzrUz0=","./modules/courses/en12.js?v=2":"sha256-I5fUUdLZjr3+HyMY/XgjRUO2Zmz9r1nfW6Aa7BUMV5E=","./modules/courses/en-exam.js?v=1":"sha256-OI4dx3heCgx52FiHLMwQFjopLoi8APb4MFD3ol01pcE=","./modules/courses/en-exam12.js?v=1":"sha256-nuvrHqCuf9NEVVXAKz8VgsTchlL8AOl2p3AYwHqSsVg=","./modules/courses/fr.js?v=301":"sha256-dfAnb4Fd6/HopfLHX47jiIE4g6Wm/5hLBrbpkwYwJ9M=","./modules/course-player/exam.js?v=306":"sha256-zR3RZJdDzyKKOd6dp+DzgCflFz5U3mpIX4xGh3yeGQA=","./modules/course-player/ui.js?v=305":"sha256-EzuGDq4Em67IhKK5wMtkN5DA13va+XWGzWqmlF8O7lc=","./modules/course-player/style.css?v=5":"sha256-b6r7ZxmmLEakp7gzZ9crED7HzgnK+mDoVlhDhBJeVnI=","./modules/rewards/core.js?v=174":"sha256-Ywc/pS3O0MMw1hINouVvm4axKBIAki4336UNoF99U/A=","./modules/companion/ui.js?v=305":"sha256-OAHA0yHqTYukKueyCbsOk7NDwWjHl3RTIyc0i8DHNss=","./modules/rewards/gifts.js?v=174":"sha256-PkoIH2eq2gby+X1K+P6WvzIGbZLqb5sxRNAU/wIl7ik=","./modules/rewards/ui.js?v=305":"sha256-vZQZolUBpht8x0xeuC385OkHos2/mg/9wKlZ6Glm69U=","./modules/learning-path/invitation.js?v=301":"sha256-iFaciawrDdzTjXuK+jJj4a8YEY8NNO4PzJ0zOchkkIM=","./modules/learning-path/invitation.css?v=1":"sha256-0YK+6eTJxCCpu+GhBd/89LykVCCo6cIunq4ARVGr4j8=","./modules/guided/core.js?v=281":"sha256-Pr4/PXvGB9CE1iVBfmH/AIG00SAiwzgFqCMKLy7M+yI=","./modules/today/ui.js?v=309":"sha256-AHOhNsIzsUphmEFf0zcTIps/wOvNcGaGjPJLblokM6c=","./modules/focus-lesson/ui.js?v=306":"sha256-MkQZBgDDwZlPpr4+SNtg++zmHck5Ad/rpvJvZgPKIDY=","./modules/focus-lesson/style.css?v=2":"sha256-Xy/IRmbe1EHpBxaj+tIRmekY3/RSRlRodobf/9rwY+I=","./modules/today/style.css?v=307":"sha256-Go230bwArfNu+3+QIRranN36aV7T+vUJ9yQ5Cuov7N0=","./modules/learning-path/ui.js?v=312":"sha256-EzJl50FKB9wsgw8QaK9g2seDVvqppnS56tmt9UnELkM=","./modules/home-v2/ui.js?v=306":"sha256-OqITEz67P2DkHSwofhDVHcLS8ir9IdQ/Sl+CNh6hK50=","./modules/home-v2/style.css?v=6":"sha256-/S0SpUl9JWnFRSgEv4zF0xwnEkoBSjIpe9C+6Q0l06A=","./modules/dialogues/translations.js?v=177":"sha256-ViuGFm13BelXB/VjC1eIrlRe6WjwmqvYvEgQ+8ldRlE=","./modules/learning-path/style.css?v=305":"sha256-KvCRlSeKSwvtz+1M6VXh+/Bhnc5hjbikBA/UbgfedeE=","./modules/rewards/style.css?v=102":"sha256-J6sKgjDeK1w4YmQi8kHZUuNbsCjFaxG+ZKRmi2e/RG8=","./modules/companion/style.css?v=297":"sha256-DJ5d2iaCcV3k1GPvKwf4iJnTuHW+F7cKGRFOJr+7jsA=","./modules/focused-home/ui.js?v=305":"sha256-HxGS+oyPezLHHcIVR//sIysHSPF5RhSwU3JrDOSutoU=","./modules/desktop-home/ui.js?v=150":"sha256-xyCI3C3ypMOcZfTHWC9eQ7WSLQvS5zv6J8ZuIJHF2DM=","./modules/desktop-home/style.css?v=290":"sha256-9+18LmSdLwg7qrR0KCKEB3ekMh8YhWuSHFijwWQIwiI=","./modules/focused-home/style.css?v=263":"sha256-ou1JuVmNU/6816Nfv68/3uFcySSiEI/ryLws7spQwj0=","./modules/test-library/ui.js?v=297":"sha256-93n/XCpWkfec22jaHX5/OHSu1BjUNn/X/Dp2/KN4stg=","./modules/test-library/style.css?v=109":"sha256-NoqPf+hL0xAvNpF7gsSlC58RJYpiXd89ulOtAmPV4Zg=","./modules/game-gallery/style.css?v=301":"sha256-7iCj8NxpzTVELoMa935Taa7jlADxvqau/MKBcVqc6Ks=","./modules/lesson-conversation/content.js?v=292":"sha256-+8lW20gP5OrVNealP4hXNASc0pJbDLMLwKHKGml2lEs=","./modules/lesson-conversation/engine.js?v=292":"sha256-GWAVxbU2D+pvWHhNICV+8JwzaGyoFi1mZ1AEzXXYcXY=","./modules/lesson-conversation/lessons.js?v=292":"sha256-iiWT1Su2Q0ESMZVBDi0Y1jdTDPMdISJ7NUkQOc4jG8E=","./modules/lesson-conversation/core.js?v=292":"sha256-9Nl6y1kTopWc5SaaRXq4D3Gv19nnWA0jJbYRIxFPIks=","./modules/lesson-conversation/ui.js?v=306":"sha256-SPiBUlsV9iDffze1g9dsBaBqrbJHFpUumLwUumrD8A0=","./modules/ai-coach/core.js?v=301":"sha256-hisIGkpFGd5zfCKavZ7jzxBt8zla63xj968ePh7zF0s=","./modules/ai-coach/ui.js?v=306":"sha256-X3/YApaCXC1zsfNgCeisJygaxZNtloYBOIGUH6LStb4=","./modules/word-builder/art.js?v=150":"sha256-iJmUeEkCYO779zqgHkUxELEU31IfpW8Uvx1kVVhmzKg=","./modules/word-builder/game.js?v=314":"sha256-Xjr/sk28ZT7cK0h4Lcd7LBeAbCF8WL42PpEHbRnTofE=","./modules/word-builder/style.css?v=314":"sha256-wi356yWNh8m0A2Ho3FWEFxcWraprz9GTMSFFs+suNv0=","./modules/kamer/game.js?v=306":"sha256-3MSu8nxLORi4ls3Xvpvk+tiFJwMuyIdF32/O/aTR3GM=","./modules/kamer/style.css?v=282":"sha256-14G32t17oGx/kFtqUxRlu3ITUXeB7flkgmb0pQ53Dgw=","./modules/afval/style.css?v=314":"sha256-5ao7eqvzyVCMyStBPygHUSMuAWzuUU5ADg6cIaq2EB8=","./modules/afval/art.js?v=297":"sha256-zJv17eijnvUV28K21ecrmYYtpXzS6bGUe3wSi/7xC5k=","./modules/afval/game.js?v=314":"sha256-6emBtF4n5aWoX5PbKUsAfFGSdQPb+oMTkwKoveMlBtE=","./splash.js?v=305":"sha256-ZOQiRynDD01cuQRyvNscBDt4caetp0iYNopMwutQyHk=","./modules/learn-life/i18n-fence.mjs?v=1":"sha256-vbOV5E1+79G1XaE4pwGDha8hKlFQ5VxP4nDBKjEFELY=","./reviews-i18n.js?v=310":"sha256-10nexoY0S9nMCn1YLQ3xdC8E4aReg5k9tUsKYklotiQ=","./privacy-lang.js?v=1":"sha256-ENNreoIxNoOotikyCjCvXH0CuGPfcJSpaROOV6G1b+Q=","./modules/install/ui.js?v=305":"sha256-i2/+R0hew8CNp3/QcmYLQq6hCPLcRGSA+FThlUvvWi0=","./modules/lexi/lesson-help.js?v=301":"sha256-agFYcnCCk8L4LKM0rVw4+PB572GuS72sokT4Lnt3KQo=","./modules/lexi/chat.js?v=301":"sha256-fKS0AoPzlhDnwdbw6Ape6NPjr9hTl6wF3+TIng6KruU=","./modules/lexi/copy.js?v=301":"sha256-rBBlM/aqm0DJpyw4UbBh1UV/K4+4Zz7juIBzNKVXVUE=","./modules/lexi/mock.js?v=301":"sha256-mhPVOjOnU7D1MGp6uJC019Zd43QX0cdad5Z10hVrrn8=","./modules/lexi/chat.css?v=301":"sha256-VeX00pUUSP3f4itD+WkNFTwQDNCGAMe21LatFQ4p1eM=","./modules/home-showcase/ui.js?v=305":"sha256-Z1nQ+hQiH3jrBZv03d6XzrIArYgQofkAQ3sCEjeMOwk=","./modules/home-showcase/style.css?v=283":"sha256-GCC9bVK2HmH85LUSGA8mLzdhWruorDECuuoMVJeFuLg=","./modules/scenes/map.js?v=165":"sha256-IoA/vEtUjzid5icj9hYLTxYxOpk0z5Efkj1ALIKc41Q=","./modules/design-system/tokens.css?v=2":"sha256-zyMcZkp1B/pj0JbcDEIsB2+fxaInrcv4ZDI2h0ANh3Y=","./modules/design-system/foundation.css?v=2":"sha256-0OkMUZtAGQL4DO14LgnH5ENdzvr80206yQ7tQANmv04=","./modules/design-system/home.css?v=2":"sha256-h4A/PE22HQQgh+/BjDc7bM7y4Wi/pPWpgwSGkh8cTwA=","./modules/design-system/learning.css?v=298":"sha256-88PFnDrW8Ht+zM82biBxky033sP1B4elDgUKCmYSvIs=","./modules/book-words/data.js?v=301":"sha256-6O7IJ2k7+2UT1EefKV5xOk7iyNWxsd+g4VEUrpco5pI=","./modules/card-art/check.js?v=313":"sha256-NpWw+fC8Oik6Ytq7hJ5gvzvne/Q/uRgNeIuATi64hoo=","./modules/back/back.js?v=311":"sha256-GYL4h/8OL3FPaG5g9HNEFWmGDhh1EPfY8aRlxXViF2k=","./modules/grammar/style.css?v=307":"sha256-LKhCjNdaIDcW8XaSgEC2kqeZj2w6oJP0foUXcC46ZcM=","./modules/smart/engine.js?v=306":"sha256-v9e/gpmoH+xlHZcHYd6KklKyQ6sjnHihaeSL1ftTGlE=","./modules/grammar/core.js?v=312":"sha256-xW/0dJCoc8pGfV8Psi9R8CMgvBmukGMqrJegQ7woeig=","./modules/grammar/notes.js?v=312":"sha256-t+A00yd52rIRE9IfAFvAzrFebSb8PE9FoK0uDWXWHmE=","./modules/grammar/lessons.js?v=312":"sha256-sMqbjq8/AOK3R7evLwVHJdvgyaXMX3OM3jWaScJLj54=","./modules/grammar/verbs.js?v=306":"sha256-xQyZy7lSosFFrYz6QkEzjavantaKWtiUaK5UjvglJso=","./modules/grammar/talk.js?v=311":"sha256-h89eNYjRGPLjNC/CQJkFo7m9DW2/YjVWI+iVS4lt4SM=","./modules/grammar/jobs.js?v=311":"sha256-1okcIlhl+TVaGlm4OUoJO9VlwZKY3vFsZtaPM2nsfGo=","./modules/grammar/ui.js?v=311":"sha256-2fsUT1peBx/e+k5sEPAzxLXaYpMvFa2eOeE6yjQg64A=","./modules/design-system/engagement.css?v=311":"sha256-++sn8d0dKxIajOP0sbvTdXoVLAkVevS7DTsbqp1SVy4=","./modules/design-system/life.css?v=282":"sha256-IUJDtxCq2nrn3WfcoSXI3FA4gFEAe1v598UM9vVSCO0=","./modules/design-system/guides.css?v=305":"sha256-Jdf7XKpDlBApCzlkfts2VdvbU5UMQHadzagq6j6pOUo="};
async function fetchShell(file) {
  const integrity = SHELL_INTEGRITY[file];
  if (!integrity) throw Error("Missing release digest: " + file);
  // The production edge rewrites email links in HTML. Its byte-exact release copy
  // has a text extension so the edge serves it unchanged. Only fetch it on SRI failure.
  let response;
  try { response = await fetch(file, {cache: "reload", integrity}); }
  catch (error) {
    if (file !== "./" && file !== "./index.html") throw error;
    const copy = await fetch("./offline-shell.txt?v=" + CACHE_NAME, {cache:"reload", integrity});
    if (copy.status !== 200 || !/^text\/plain(?:;|$)/i.test(copy.headers.get("content-type") || "")) throw error;
    response = new Response(copy.body, {headers:{"Content-Type":"text/html; charset=utf-8"}});
  }
  if (!rightType(file, response)) throw Error("Invalid release response: " + file);
  return response;
}
function rightType(file, response) {
  const mime = (response.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
  const path = file.split("?")[0];
  const valid = path.endsWith(".css") ? mime === "text/css" :
    /\.m?js$/.test(path) ? /^(text|application)\/(javascript|ecmascript|x-javascript)$/.test(mime) :
    path.endsWith(".webmanifest") ? ["application/manifest+json","application/json"].includes(mime) : mime === "text/html";
  return response.status === 200 && valid;
}

// FIX-061C (TEST-061C, blocker 1): an entry that is there but damaged (cut off, empty, a login page, bytes of another release)
// used to be served for ever, because only an absent entry was downloaded again. An app file from the cache is now used only
// when its type and its SHA-256 are those of this release. A damaged entry is never deleted, only replaced by checked bytes.
async function wholeCopy(cache, file) {
  // Two handles: one is read for the check, the other goes to the page untouched (streaming, compiled-code cache).
  const [hit, probe] = await Promise.all([cache.match(file), cache.match(file)]);
  if (!hit || !probe || !rightType(file, hit)) return null;
  try {
    const sum = new Uint8Array(await crypto.subtle.digest("SHA-256", await probe.arrayBuffer()));
    return "sha256-" + btoa(String.fromCharCode(...sum)) === SHELL_INTEGRITY[file] ? hit : null;
  } catch (_) { return null; } // the stored body cannot be read
}
// One repair per file at a time, shared by all tabs. No retry and no page reload here: one try per request, the next page
// load is the next try, so a server that keeps answering with wrong bytes cannot cause a loop.
const repairs = new Map();
function repairShell(cache, file) {
  if (!repairs.has(file)) repairs.set(file, (async () => {
    let good;
    try { good = await fetchShell(file); }
    catch (error) { // offline or not this release's bytes: a checked copy under the page's other name or in a kept older cache
      for (const twin of Object.keys(SHELL_INTEGRITY)) if (!good && twin !== file && SHELL_INTEGRITY[twin] === SHELL_INTEGRITY[file]) good = await wholeCopy(cache, twin);
      for (const name of await caches.keys()) if (!good && name.startsWith("leren-be-") && name !== CACHE_NAME) good = await wholeCopy(await caches.open(name), file);
      if (!good) throw error;
    }
    await cache.put(file, good.clone()).catch(() => {}); // no room left: the page still gets the good bytes
    return good;
  })().finally(() => repairs.delete(file)));
  return repairs.get(file).then(good => good.clone());
}
async function cacheReleaseFile(cache, file) {
  if (Object.hasOwn(SHELL_INTEGRITY, file)) await cache.put(file, await fetchShell(file));
  else await cache.add(file);
}
// app files that are absent or damaged in this cache
async function shellMissing(cache) {
  const files = shellFiles(), whole = [];
  for (let i = 0; i < files.length; i += 10) whole.push(...await Promise.all(files.slice(i, i + 10).map(file => wholeCopy(cache, file))));
  return files.filter((_, i) => !whole[i]);
}

const RETRY = [1000, 3000, 8000];
self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Bound concurrent downloads to avoid overwhelming mobile connections. cache.add rejects on a network error and on
    // any status other than 2xx, so a 503 for one script fails the install.
    const SHELL = shellFiles(), failed = [];
    for (let i = 0; i < SHELL.length; i += 20) {
      const batch = SHELL.slice(i, i + 20), results = await Promise.allSettled(batch.map(file => cacheReleaseFile(cache, file)));
      results.forEach((r, j) => { if (r.status === "rejected") failed.push(batch[j]); });
    }
    // FIX-061C: one app file that is away for a moment used to fail the whole update, and nothing tried again. Only the missing
    // files are asked for again after 1, 3 and 8 s; a release that is still incomplete then is not installed (as before).
    for (const pause of RETRY) {
      if (!failed.length) break;
      await new Promise(done => setTimeout(done, pause));
      const todo = failed.splice(0);
      for (let i = 0; i < todo.length; i += 20) {
        const batch = todo.slice(i, i + 20), results = await Promise.allSettled(batch.map(file => cacheReleaseFile(cache, file)));
        results.forEach((r, j) => { if (r.status === "rejected") failed.push(batch[j]); });
      }
    }
    if (failed.length) { await caches.delete(CACHE_NAME); throw new Error("LerenBe update not installed: " + failed.length + " app files unavailable (" + failed.slice(0, 3).join(", ") + ")"); }
    const missing = await shellMissing(cache);
    if (missing.length) throw new Error("LerenBe update not installed: " + missing.length + " app files not in the cache (" + missing.slice(0, 3).join(", ") + ")");
    const optional = APP_FILES.filter(file => !SHELL.includes(file));
    for (let i = 0; i < optional.length; i += 20) {
      await Promise.allSettled(optional.slice(i, i + 20).map(file => cache.add(file)));
    }
    await self.skipWaiting();
  })());
});

async function dropOldCaches(keys) {
  keys = keys || await caches.keys();
  await Promise.all(keys.filter(key => (key.startsWith("polyglot-leren-")||key.startsWith("leren-be-")) && key !== CACHE_NAME).map(key => caches.delete(key)));
}
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    // The browser may have evicted entries between install and activation: never delete the last working cache then.
    const missing = await shellMissing(await caches.open(CACHE_NAME));
    if (missing.length) swReport("activate: shell incomplete, previous caches kept (" + missing.length + ": " + missing.slice(0, 3).join(", ") + ")");
    else {
      await dropOldCaches();
    }
    await self.clients.claim();
  })());
});

self.addEventListener("message",event=>{
  if(event.data==="leren-release-version")event.ports?.[0]?.postMessage(CACHE_NAME.replace("leren-be-v",""));
});

const MANIFEST_RE = /(\/img\/home\/home-visuals\.json|\/assets\/lerenbe-life\/visual-manifest\.json|\/audio\/[a-z-]+\/manifest\.json)$/;
const MANIFEST_TIMEOUT = 3000;
async function freshManifest(request, event) {
  // Stale-while-revalidate: a cached copy answers at once (no wait on a slow or silent server, offline as before)
  // and a fresh copy is fetched in the background for the next load. Without a cached copy: the network, 3 s timeout.
  const cache = await caches.open(CACHE_NAME), key = request.url.split("?")[0]; // one entry per file, whatever the query
  const hit = await cache.match(key, {ignoreSearch: true});
  const net = (async () => {
    try {
      const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), MANIFEST_TIMEOUT);
      const response = await fetch(request.url, {cache: "no-cache", credentials: "same-origin", signal: ctl.signal}).finally(() => clearTimeout(timer));
      if (response && response.status === 200) { await cache.put(key, response.clone()); return response }
      return null; // 404 / 5xx: keep the last good copy
    } catch (_) { return null } // offline or too slow
  })();
  if (hit) { event.waitUntil(net); return hit }
  return (await net) || Response.error();
}

// LerenBe 3.0: an update whose download was interrupted still installs (optional files must not block it), but then the
// release cache has holes and the previous cache is gone, so those files were missing offline until visited online. Once
// a page load starts a background fetch of the missing release files (never delays a response); if some still fail,
// the next page load tries again.
let healing = null;
function healCache() {
  if (!healing) healing = (async () => {
    const cache = await caches.open(CACHE_NAME), missing = [];
    for (const file of APP_FILES) if (!(await cache.match(file))) missing.push(file);
    if (await fillCache(cache, missing)) healing = null; // offline or a flaky connection: the next page load tries again
  })().catch(() => { healing = null; });
  return Promise.all([healing, checkShell()]);
}
async function fillCache(cache, files) {
  let failed = 0;
  for (let i = 0; i < files.length; i += 10) failed += (await Promise.allSettled(files.slice(i, i + 10).map(file => Object.hasOwn(SHELL_INTEGRITY, file) ? repairShell(cache, file) : cacheReleaseFile(cache, file)))).filter(r => r.status === "rejected").length;
  return failed;
}
// FIX-061C: a few seconds after a page load (the first screen goes first) the app files that this page did not ask for are
// checked too, so a damaged one is repaired while there is a network and not found offline. One check at a time for all tabs.
// Another release that is installing or waiting (also a rollback with a lower number) is left alone: this worker neither keeps
// it from taking over nor touches its cache.
const CHECK_AFTER = 5000;
const otherRelease = () => { const r = self.registration || {}; return !!(r.installing || r.waiting); };
let checking = null;
function checkShell() {
  if (!checking) checking = (async () => {
    if (otherRelease()) return;
    const cache = await caches.open(CACHE_NAME);
    await new Promise(done => setTimeout(done, CHECK_AFTER));
    // has(): if the next release took over meanwhile, this cache is gone and must not come back empty
    if (otherRelease() || !(await caches.has(CACHE_NAME))) return;
    const damaged = await shellMissing(cache);
    if (damaged.length && (await fillCache(cache, damaged) || (await shellMissing(cache)).length)) return;
    // activate keeps the previous caches when this release was incomplete; once it is whole they go, so two releases never mix.
    // The list is read before the question: a release that starts to install later is not in it.
    const keys = await caches.keys();
    if (!otherRelease()) await dropOldCaches(keys);
  })().catch(() => {}).finally(() => { checking = null; });
  return checking;
}

// TEST-053: Safari (Mac, iPhone) asks for audio in byte ranges and refuses to play a full 200 answer to a range request.
// A recording in the cache (precached pronunciation fixes, clips kept for offline) is answered with the asked part, 206.
async function rangeOf(request, response) {
  try {
    const m = /^bytes=(\d*)-(\d*)$/.exec((request.headers.get("range") || "").trim());
    if (!m || response.status !== 200 || (!m[1] && !m[2])) return response;
    const buf = await response.arrayBuffer(), size = buf.byteLength;
    let start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2])), end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
    if (start >= size || start > end) return new Response(null, {status: 416, headers: {"Content-Range": `bytes */${size}`}});
    return new Response(buf.slice(start, end + 1), {status: 206, statusText: "Partial Content", headers: {
      "Content-Type": response.headers.get("Content-Type") || "application/octet-stream", "Content-Range": `bytes ${start}-${end}/${size}`,
      "Content-Length": String(end - start + 1), "Accept-Ranges": "bytes"}});
  } catch (_) { return response; }
}

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  // Version checks must reach the server, including after an older worker cached sw.js.
  if (url.pathname.endsWith("/sw.js") || request.cache === "no-store") return;

  // Small JSON manifests that say which art and recordings exist (home-visuals.json, LIFE visual-manifest.json,
  // audio/*/manifest.json) change without a new release. Plain cache-first kept them stale until the next cache name,
  // so new pictures and recordings never appeared. For these files only: stale-while-revalidate (see freshManifest) —
  // as fast as before, offline as before, and a changed manifest is used from the next load on.
  if (MANIFEST_RE.test(url.pathname)) {
    event.respondWith(freshManifest(request, event));
    return;
  }

  // Pin the entry page and its dependencies to this controller, including runtime repairs.
  const scope = self.registration && self.registration.scope;
  const relative = scope && url.href.startsWith(scope) ? "./" + url.href.slice(scope.length) : "";
  const file = request.mode === "navigate" ? relative.split("?")[0] : relative;
  if (Object.hasOwn(SHELL_INTEGRITY, file)) {
    if (request.mode === "navigate") event.waitUntil(healCache());
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const hit = await wholeCopy(cache, file);
      if (hit) return hit;
      try { return await repairShell(cache, file); }
      catch (error) {
        // The page itself: when the server already has a newer release, its own page (never stored here) is better than none.
        if (request.mode === "navigate") return fetch(request);
        throw error;
      }
    })());
    return;
  }
  if (request.mode === "navigate") {
    event.waitUntil(healCache());
    event.respondWith((async () => {
      try {
        // no-cache: revalidate with the server, so a reload right after a deploy never gets a 10-minute-old page from the HTTP cache
        let response = await fetch(request.url, {cache: "no-cache", credentials: "same-origin"});
        if (response.redirected) response = await fetch(request);
        if (response && response.status === 200) { // not 206: audio is fetched in ranges, and a partial response cannot be cached
          const cache = await caches.open(CACHE_NAME);
          cache.put(request, response.clone()).catch(() => {});
        }
        return response;
      } catch (_) {
        // The page's own copy first, also when the link carries a query (the LIFE card opens learn-life-story.html?s=first-day,
        // precached without it); only a page we never had falls back to the home. TEST-024: offline LIFE used to open the home.
        return (await caches.match(request)) || (await caches.match(request, {ignoreSearch: true})) || (await caches.match("./index.html")) || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return request.headers && request.headers.has("range") ? rangeOf(request, cached) : cached;
    try {
      const response = await fetch(request);
      if (response && response.status === 200) { // not 206: audio is fetched in ranges, and a partial response cannot be cached
        const cache = await caches.open(CACHE_NAME);
        cache.put(request, response.clone()).catch(() => {});
      }
      return response;
    } catch (_) {
      return Response.error();
    }
  })());
});

// Daily reminder pushes (sent by .github/workflows/reminders.yml)
self.addEventListener("push", event => {
  let d = {};
  try { d = event.data ? event.data.json() : {}; } catch (_) { d = {body: event.data ? event.data.text() : ""}; }
  event.waitUntil(self.registration.showNotification(d.title || "lerenbe.com", {
    body: d.body || "",
    icon: "./icon-192.png",
    badge: "./icon-192.png",
    tag: "leren-daily",
    renotify: false,
    data: {url: d.url || "./"}
  }));
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const url = new URL((event.notification.data && event.notification.data.url) || "./", self.registration.scope).href;
  event.waitUntil((async () => {
    const all = await clients.matchAll({type: "window", includeUncontrolled: true});
    for (const c of all) { if (c.url.startsWith(self.registration.scope)) { await c.focus(); return; } }
    await clients.openWindow(url);
  })());
});
// scenes-begin
APP_FILES.push("./img/scenes/bod_14.webp");
APP_FILES.push("./img/scenes/bod_15.webp");
APP_FILES.push("./img/scenes/bod_16.webp");
APP_FILES.push("./img/scenes/bod_17.webp");
APP_FILES.push("./img/scenes/clk_1.webp");
APP_FILES.push("./img/scenes/clk_10.webp");
APP_FILES.push("./img/scenes/clk_11.webp");
APP_FILES.push("./img/scenes/clk_12.webp");
APP_FILES.push("./img/scenes/clk_13.webp");
APP_FILES.push("./img/scenes/clk_14.webp");
APP_FILES.push("./img/scenes/clk_15.webp");
APP_FILES.push("./img/scenes/clk_2.webp");
APP_FILES.push("./img/scenes/clk_3.webp");
APP_FILES.push("./img/scenes/clk_4.webp");
APP_FILES.push("./img/scenes/clk_5.webp");
APP_FILES.push("./img/scenes/clk_6.webp");
APP_FILES.push("./img/scenes/clk_7.webp");
APP_FILES.push("./img/scenes/clk_8.webp");
APP_FILES.push("./img/scenes/clk_9.webp");
APP_FILES.push("./img/scenes/col_1.webp");
APP_FILES.push("./img/scenes/col_10.webp");
APP_FILES.push("./img/scenes/col_11.webp");
APP_FILES.push("./img/scenes/col_2.webp");
APP_FILES.push("./img/scenes/col_3.webp");
APP_FILES.push("./img/scenes/col_4.webp");
APP_FILES.push("./img/scenes/col_5.webp");
APP_FILES.push("./img/scenes/col_6.webp");
APP_FILES.push("./img/scenes/col_7.webp");
APP_FILES.push("./img/scenes/col_8.webp");
APP_FILES.push("./img/scenes/col_9.webp");
APP_FILES.push("./img/scenes/course_ex10_16.webp");
APP_FILES.push("./img/scenes/course_kt_31.webp");
APP_FILES.push("./img/scenes/course_kt_32.webp");
APP_FILES.push("./img/scenes/course_kt_33.webp");
APP_FILES.push("./img/scenes/course_kt_34.webp");
APP_FILES.push("./img/scenes/course_kt_35.webp");
APP_FILES.push("./img/scenes/course_kt_36.webp");
APP_FILES.push("./img/scenes/course_kt_37.webp");
APP_FILES.push("./img/scenes/course_kt_38.webp");
APP_FILES.push("./img/scenes/course_kt_39.webp");
APP_FILES.push("./img/scenes/course_kt_40.webp");
APP_FILES.push("./img/scenes/course_kt_41.webp");
APP_FILES.push("./img/scenes/course_kt_42.webp");
APP_FILES.push("./img/scenes/course_kt_43.webp");
APP_FILES.push("./img/scenes/course_pt_klachten_1.webp");
APP_FILES.push("./img/scenes/course_pt_klachten_2.webp");
APP_FILES.push("./img/scenes/course_pt_klachten_3.webp");
APP_FILES.push("./img/scenes/course_pt_klachten_4.webp");
APP_FILES.push("./img/scenes/course_pt_klachten_5.webp");
APP_FILES.push("./img/scenes/course_pt_klachten_6.webp");
APP_FILES.push("./img/scenes/course_up_1.webp");
APP_FILES.push("./img/scenes/course_up_10.webp");
APP_FILES.push("./img/scenes/course_up_11.webp");
APP_FILES.push("./img/scenes/course_up_12.webp");
APP_FILES.push("./img/scenes/course_up_13.webp");
APP_FILES.push("./img/scenes/course_up_14.webp");
APP_FILES.push("./img/scenes/course_up_15.webp");
APP_FILES.push("./img/scenes/course_up_2.webp");
APP_FILES.push("./img/scenes/course_up_3.webp");
APP_FILES.push("./img/scenes/course_up_4.webp");
APP_FILES.push("./img/scenes/course_up_5.webp");
APP_FILES.push("./img/scenes/course_up_6.webp");
APP_FILES.push("./img/scenes/course_up_7.webp");
APP_FILES.push("./img/scenes/course_up_8.webp");
APP_FILES.push("./img/scenes/course_up_9.webp");
APP_FILES.push("./img/scenes/cvo_6.webp");
APP_FILES.push("./img/scenes/d_1.webp");
APP_FILES.push("./img/scenes/d_2.webp");
APP_FILES.push("./img/scenes/d_3.webp");
APP_FILES.push("./img/scenes/d_4.webp");
APP_FILES.push("./img/scenes/d_5.webp");
APP_FILES.push("./img/scenes/d_6.webp");
APP_FILES.push("./img/scenes/d_7.webp");
APP_FILES.push("./img/scenes/doc_14.webp");
APP_FILES.push("./img/scenes/doc_15.webp");
APP_FILES.push("./img/scenes/doc_18.webp");
APP_FILES.push("./img/scenes/doc_3.webp");
APP_FILES.push("./img/scenes/doc_5.webp");
APP_FILES.push("./img/scenes/doc_6.webp");
APP_FILES.push("./img/scenes/k1_acht.webp");
APP_FILES.push("./img/scenes/k1_bed.webp");
APP_FILES.push("./img/scenes/k1_been.webp");
APP_FILES.push("./img/scenes/k1_ben.webp");
APP_FILES.push("./img/scenes/k1_bom.webp");
APP_FILES.push("./img/scenes/k1_boom.webp");
APP_FILES.push("./img/scenes/k1_boot.webp");
APP_FILES.push("./img/scenes/k1_bus.webp");
APP_FILES.push("./img/scenes/k1_doos.webp");
APP_FILES.push("./img/scenes/k1_graag.webp");
APP_FILES.push("./img/scenes/k1_heb.webp");
APP_FILES.push("./img/scenes/k1_heet.webp");
APP_FILES.push("./img/scenes/k1_jas.webp");
APP_FILES.push("./img/scenes/k1_kaas.webp");
APP_FILES.push("./img/scenes/k1_kat.webp");
APP_FILES.push("./img/scenes/k1_kom.webp");
APP_FILES.push("./img/scenes/k1_maan.webp");
APP_FILES.push("./img/scenes/k1_mag.webp");
APP_FILES.push("./img/scenes/k1_man.webp");
APP_FILES.push("./img/scenes/k1_melk.webp");
APP_FILES.push("./img/scenes/k1_naar.webp");
APP_FILES.push("./img/scenes/k1_op.webp");
APP_FILES.push("./img/scenes/k1_pen.webp");
APP_FILES.push("./img/scenes/k1_raam.webp");
APP_FILES.push("./img/scenes/k1_school.webp");
APP_FILES.push("./img/scenes/k1_spreek.webp");
APP_FILES.push("./img/scenes/k1_taal.webp");
APP_FILES.push("./img/scenes/k1_tram.webp");
APP_FILES.push("./img/scenes/k1_twee.webp");
APP_FILES.push("./img/scenes/k1_uur.webp");
APP_FILES.push("./img/scenes/k1_vis.webp");
APP_FILES.push("./img/scenes/k1_vraag.webp");
APP_FILES.push("./img/scenes/k1_was.webp");
APP_FILES.push("./img/scenes/k1_woon.webp");
APP_FILES.push("./img/scenes/k1_zee.webp");
APP_FILES.push("./img/scenes/k1_zes.webp");
APP_FILES.push("./img/scenes/k1_zon.webp");
APP_FILES.push("./img/scenes/k1_zoon.webp");
APP_FILES.push("./img/scenes/k1_zwem.webp");
APP_FILES.push("./img/scenes/k2_appel.webp");
APP_FILES.push("./img/scenes/k2_bellen.webp");
APP_FILES.push("./img/scenes/k2_bomen.webp");
APP_FILES.push("./img/scenes/k2_bommen.webp");
APP_FILES.push("./img/scenes/k2_eten.webp");
APP_FILES.push("./img/scenes/k2_hebben.webp");
APP_FILES.push("./img/scenes/k2_katten.webp");
APP_FILES.push("./img/scenes/k2_koffie.webp");
APP_FILES.push("./img/scenes/k2_komen.webp");
APP_FILES.push("./img/scenes/k2_kopen.webp");
APP_FILES.push("./img/scenes/k2_kussen.webp");
APP_FILES.push("./img/scenes/k2_leren.webp");
APP_FILES.push("./img/scenes/k2_letter.webp");
APP_FILES.push("./img/scenes/k2_lezen.webp");
APP_FILES.push("./img/scenes/k2_liggen.webp");
APP_FILES.push("./img/scenes/k2_lopen.webp");
APP_FILES.push("./img/scenes/k2_maken.webp");
APP_FILES.push("./img/scenes/k2_mannen.webp");
APP_FILES.push("./img/scenes/k2_nemen.webp");
APP_FILES.push("./img/scenes/k2_pakken.webp");
APP_FILES.push("./img/scenes/k2_rennen.webp");
APP_FILES.push("./img/scenes/k2_samen.webp");
APP_FILES.push("./img/scenes/k2_slapen.webp");
APP_FILES.push("./img/scenes/k2_sokken.webp");
APP_FILES.push("./img/scenes/k2_spelen.webp");
APP_FILES.push("./img/scenes/k2_spreken.webp");
APP_FILES.push("./img/scenes/k2_stoppen.webp");
APP_FILES.push("./img/scenes/k2_talen.webp");
APP_FILES.push("./img/scenes/k2_vragen.webp");
APP_FILES.push("./img/scenes/k2_wassen.webp");
APP_FILES.push("./img/scenes/k2_wonen.webp");
APP_FILES.push("./img/scenes/k2_zeven.webp");
APP_FILES.push("./img/scenes/k2_zitten.webp");
APP_FILES.push("./img/scenes/k2_zonen.webp");
APP_FILES.push("./img/scenes/k2_zwemmen.webp");
APP_FILES.push("./img/scenes/k3_bellen.webp");
APP_FILES.push("./img/scenes/k3_eten.webp");
APP_FILES.push("./img/scenes/k3_halen.webp");
APP_FILES.push("./img/scenes/k3_hebben.webp");
APP_FILES.push("./img/scenes/k3_heten.webp");
APP_FILES.push("./img/scenes/k3_kopen.webp");
APP_FILES.push("./img/scenes/k3_leren.webp");
APP_FILES.push("./img/scenes/k3_liggen.webp");
APP_FILES.push("./img/scenes/k3_lopen.webp");
APP_FILES.push("./img/scenes/k3_maken.webp");
APP_FILES.push("./img/scenes/k3_nemen.webp");
APP_FILES.push("./img/scenes/k3_pakken.webp");
APP_FILES.push("./img/scenes/k3_praten.webp");
APP_FILES.push("./img/scenes/k3_rennen.webp");
APP_FILES.push("./img/scenes/k3_slapen.webp");
APP_FILES.push("./img/scenes/k3_spelen.webp");
APP_FILES.push("./img/scenes/k3_spreken.webp");
APP_FILES.push("./img/scenes/k3_stoppen.webp");
APP_FILES.push("./img/scenes/k3_vragen.webp");
APP_FILES.push("./img/scenes/k3_wassen.webp");
APP_FILES.push("./img/scenes/k3_wonen.webp");
APP_FILES.push("./img/scenes/k3_zetten.webp");
APP_FILES.push("./img/scenes/k3_zitten.webp");
APP_FILES.push("./img/scenes/k3_zwemmen.webp");
APP_FILES.push("./img/scenes/kl_10.webp");
APP_FILES.push("./img/scenes/kl_11.webp");
APP_FILES.push("./img/scenes/kl_12.webp");
APP_FILES.push("./img/scenes/kl_13.webp");
APP_FILES.push("./img/scenes/kl_14.webp");
APP_FILES.push("./img/scenes/kl_3.webp");
APP_FILES.push("./img/scenes/kl_4.webp");
APP_FILES.push("./img/scenes/kl_5.webp");
APP_FILES.push("./img/scenes/kl_6.webp");
APP_FILES.push("./img/scenes/kl_7.webp");
APP_FILES.push("./img/scenes/kl_8.webp");
APP_FILES.push("./img/scenes/kl_9.webp");
APP_FILES.push("./img/scenes/kt_1.webp");
APP_FILES.push("./img/scenes/kt_10.webp");
APP_FILES.push("./img/scenes/kt_11.webp");
APP_FILES.push("./img/scenes/kt_12.webp");
APP_FILES.push("./img/scenes/kt_13.webp");
APP_FILES.push("./img/scenes/kt_14.webp");
APP_FILES.push("./img/scenes/kt_15.webp");
APP_FILES.push("./img/scenes/kt_16.webp");
APP_FILES.push("./img/scenes/kt_17.webp");
APP_FILES.push("./img/scenes/kt_18.webp");
APP_FILES.push("./img/scenes/kt_19.webp");
APP_FILES.push("./img/scenes/kt_2.webp");
APP_FILES.push("./img/scenes/kt_20.webp");
APP_FILES.push("./img/scenes/kt_21.webp");
APP_FILES.push("./img/scenes/kt_22.webp");
APP_FILES.push("./img/scenes/kt_23.webp");
APP_FILES.push("./img/scenes/kt_24.webp");
APP_FILES.push("./img/scenes/kt_25.webp");
APP_FILES.push("./img/scenes/kt_26.webp");
APP_FILES.push("./img/scenes/kt_27.webp");
APP_FILES.push("./img/scenes/kt_28.webp");
APP_FILES.push("./img/scenes/kt_29.webp");
APP_FILES.push("./img/scenes/kt_3.webp");
APP_FILES.push("./img/scenes/kt_30.webp");
APP_FILES.push("./img/scenes/kt_4.webp");
APP_FILES.push("./img/scenes/kt_5.webp");
APP_FILES.push("./img/scenes/kt_6.webp");
APP_FILES.push("./img/scenes/kt_7.webp");
APP_FILES.push("./img/scenes/kt_8.webp");
APP_FILES.push("./img/scenes/kt_9.webp");
APP_FILES.push("./img/scenes/mon_1.webp");
APP_FILES.push("./img/scenes/mon_10.webp");
APP_FILES.push("./img/scenes/mon_11.webp");
APP_FILES.push("./img/scenes/mon_12.webp");
APP_FILES.push("./img/scenes/mon_2.webp");
APP_FILES.push("./img/scenes/mon_3.webp");
APP_FILES.push("./img/scenes/mon_4.webp");
APP_FILES.push("./img/scenes/mon_5.webp");
APP_FILES.push("./img/scenes/mon_6.webp");
APP_FILES.push("./img/scenes/mon_7.webp");
APP_FILES.push("./img/scenes/mon_8.webp");
APP_FILES.push("./img/scenes/mon_9.webp");
APP_FILES.push("./img/scenes/mv_1.webp");
APP_FILES.push("./img/scenes/mv_12.webp");
APP_FILES.push("./img/scenes/mv_6.webp");
APP_FILES.push("./img/scenes/num_11.webp");
APP_FILES.push("./img/scenes/num_12.webp");
APP_FILES.push("./img/scenes/num_13.webp");
APP_FILES.push("./img/scenes/num_14.webp");
APP_FILES.push("./img/scenes/num_15.webp");
APP_FILES.push("./img/scenes/num_16.webp");
APP_FILES.push("./img/scenes/num_17.webp");
APP_FILES.push("./img/scenes/num_18.webp");
APP_FILES.push("./modules/scenes/map.js?v=165");
// scenes-end

// TEST-020: refresh cached home fallback code and the shared LIFE entry on worker update.
// TEST-024: release 231 — app.js (request deadlines, single SDK load); LIFE precache = the files learn-life-story.html really loads
// (in production: ./modules/learn-life/, LerenBe 3.0 integration release 263); no entries for files missing from the site.
// TEST-028: release 252 brings LIFE in en / fr / ar (fence page: i18n.mjs + i18n-fence.mjs, ui.mjs, data.mjs, style.css; story page: life/ files by ?v=).
// TEST-020 Learning: release 230 refreshes home-v2 (route, benefits) and learning-path/ui.js; static guides load on demand (not precached).

// TEST-025: common design foundation, cached with the shell.
APP_FILES.push("./modules/design-system/tokens.css?v=2", "./modules/design-system/foundation.css?v=2", "./modules/design-system/home.css?v=2");

APP_FILES.push("./modules/design-system/learning.css?v=298");
APP_FILES.push("./modules/book-words/data.js?v=301");
// First installation can finish after the page fetched its voice lists, before any controlled load.
for(const lang of ['nl','nl-f','en','fr'])APP_FILES.push('./audio/'+lang+'/manifest.json');
// Repaired variant recordings stay optional, like all other media.
for(const lang of ['nl','nl-f'])for(const id of ["9cc0187b", "2c45b64c", "f1c989ac", "a503db00", "bbe38d53", "4e368975", "68a0e942", "d54c9064", "e0cc73f5", "305d0330", "7aaf2a77", "85e970b8", "da829c52", "e8ee8eee"]){
 APP_FILES.push('./audio/'+lang+'/pronunciation-v302/'+id+'.m4a');
}
// 313: lesson artwork is optional during installation.
APP_FILES.push(
  "./img/study-313/bloedonderzoek.webp",
  "./img/study-313/rode-jas.webp",
  "./img/study-313/zalf.webp",
  "./img/study-313/zak-snoepjes.webp",
  "./img/study-313/choco.webp",
  "./img/study-313/confituur.webp",
  "./img/study-313/mayonaise.webp",
  "./img/study-313/menukaart.webp",
  "./img/study-313/rotonde.webp",
  "./img/study-313/pak-melk.webp",
  "./img/study-313/tassen.webp",
  "./img/study-313/volwassenen.webp",
  "./img/study-313/verwarming.webp",
  "./img/study-313/flessen.webp",
  "./img/study-313/sinterklaas.webp",
  "./img/study-313/overschrijven.webp",
  "./img/study-313/polen.webp",
  "./img/study-313/twintig-euro.webp",
  "./img/study-313/zwembad.webp",
  "./img/study-313/klas.webp",
  "./img/study-313/tuin.webp",
  "./img/study-313/eieren-tellen.webp",
  "./img/study-313/broden.webp",
  "./img/study-313/tomaten.webp",
  "./img/study-313/appels.webp",
  "./img/study-313/fruit.webp",
  "./img/study-313/yoghurt.webp",
  "./img/study-313/zuigtablet.webp",
  "./img/study-313/schoenen.webp",
  "./img/study-313/tentoonstelling.webp",
  "./img/study-313/juf.webp",
  "./img/study-313/station.webp",
  "./img/study-313/rood-huis.webp",
  "./img/study-313/lezen.webp",
  "./img/study-313/spoed.webp",
  "./img/study-313/taalcafe.webp",
  "./img/study-313/supermarkt.webp",
  "./img/study-313/bakkerij.webp",
  "./img/study-313/ontbijt.webp",
  "./img/study-313/openingsuren.webp",
  "./img/study-313/zoet-beleg.webp",
  "./img/study-313/eieren.webp",
  "./img/study-313/hartig-beleg.webp",
  "./img/study-313/melkproducten.webp",
  "./img/study-313/buren.webp",
  "./img/study-313/gesprek.webp",
  "./img/study-313/studio.webp",
  "./img/study-313/tramhalte.webp",
  "./img/study-313/shared-vork.webp",
  "./img/study-313/shared-handtekening.webp",
  "./img/study-313/shared-bord.webp",
  "./img/study-313/shared-kom.webp"
);
// Optional study artwork, outside the critical shell.
for(const id of 'course_a2specialist_8 bw_depressief bw_pijnlijk doc_17 bw_vermoeid w_4 bw_stethoscoop vx_5 course_ex10_5 bw_huilen course_ex10_9 course_ex10_10 bw_plassen course_ex10_6 bw_opendoen vx_6 bw_slikken bw_snuiten bw_voorschrijven bw_gebit bw_snoep b_tanden doc_11 bw_gewonde bw_zieke hom_1 bw_wc hom_3 bw_bad bw_douche hom_4 hom_9 bw_openhaard bw_sofa cit_10 bw_televisietoestel bw_bureaustoel bw_papiermand b_lift b_contract bw_huisnummer bw_bouwen hom_14 hom_15 bw_buurjongen bw_buurmeisje bw_stad bw_platteland bw_dorp bw_villa art_huis bw_rijtjeshuis bw_vegen bw_bezem bw_afvalkalender bw_stinken bw_porselein bw_gevaarlijk bw_textiel bw_onderhoudsproduct bw_douchegel bw_shampoo bw_blikje bw_conservenblik bw_drankkarton bw_plasticzak bw_computerpapier bw_karton bw_kartonnendoos bw_gft bw_blad bw_bloem bw_onkruid bw_bokaal bw_kleurloosglas hom_11 bw_spaarlamp bw_telefoon bod_13 bod_1 bw_hersens bod_2 bod_6 bw_lippen bod_7 course_ex10_21 bod_5 bod_3 bod_4 bw_haar bod_12 bw_long bod_9 bod_8 bod_18 bw_duim bw_spier bw_adem bw_ondertekenen gem_4 course_a2fonds_1 bw_siskaart bw_aangifte bw_inbreken bw_verboden bw_agent bw_zijaanzicht bw_wegversperring bw_mes bw_bekeuring b_ingang bw_gemeentehuis course_a2loket_7 bw_eid course_a2loket_8 course_ex9_30 bw_echtgenoot bw_encyclopedie tr_8 bw_locomotief bw_wagon bw_bagage bw_voetbal bw_atletiek bw_kaartje bod_10 bod_11 bod_19 bw_flacon bw_politie bw_formulierinvullen bw_kleefstrookje'.split(' '))APP_FILES.push('./img/study-302/'+id+'.webp');
for(const id of 'bw_aanhangwagen bw_aanrijden bw_aardappelschil bw_ader bw_advocaat bw_afstoffen bw_afval bw_alarm bw_alcoholtest bw_aluminium bw_ambulance bw_arresteren bw_atlas bw_autoband bw_balie bw_balkon bw_batterij bw_baxter bw_bedreigen bw_begraafplaats bw_begrafenis bw_bel bw_benzine bw_berispen bw_beschadigen bw_bestrijdingsmiddel bw_beugel bw_bezet bw_bibliothecaris bw_blaar bw_blauweplek bw_blauwezak bw_bleek bw_blind bw_bloed bw_bloeddruk bw_bloeden bw_bloedgeven bw_boef bw_boekenkast bw_boete bw_borst bw_borstkas bw_borstvoeding bw_bot bw_botervloot bw_braken bw_brancard bw_brandblusapparaat bw_breuk bw_broodrooster bw_bruinglas bw_buil bw_buitenzetten bw_bureau bw_burgemeester bw_cdspeler bw_cel bw_composteren bw_conducteur bw_container bw_containerpark bw_cosmetica bw_couveuse bw_dak bw_dakgoot bw_dakpan bw_dansvoorstelling bw_darm bw_deksel bw_dief bw_dik bw_doktersbriefje bw_dood bw_doof bw_duizelig bw_dweilen bw_echografie bw_echtgenote bw_ehbo bw_eierschaal bw_elektrischeapparaten bw_elleboog bw_emmer bw_enkel bw_fietsenstalling bw_flat bw_flauwvallen bw_fles bw_flitsen bw_folder bw_folie bw_fouilleren bw_frituurketel bw_frituurvet bw_gang bw_garage bw_gebarsten bw_gebroken bw_gemaaidgras bw_gemeenteraad bw_genezen bw_gespannen bw_gftbak bw_gftzak bw_giftigafval bw_gips bw_glasbak bw_gootsteen bw_groenglas bw_hals bw_handboeien bw_handdoek bw_hartinfarct bw_hechten bw_heup bw_hik bw_hondenpoep bw_huisvuil bw_injectie bw_inschrijvingskaart bw_instappen bw_inzamelcontainer bw_jeuk bw_kaak bw_kelder bw_kettingbotsing bw_keukenrolpapier bw_kga bw_kin bw_koffiefilter bw_koffiezet bw_koortsblaar bw_kraamverzorgster bw_kramp bw_kruk bw_lade bw_leeg bw_leeggoed bw_lidkaart bw_lijnrechter bw_litteken bw_luier bw_maag bw_maagzweer bw_maaien bw_machinist bw_masseren bw_matrak bw_mazelen bw_middelvinger bw_milieubox bw_mixer bw_moedervlek bw_mosselschelp bw_muur bw_naald bw_naam bw_navel bw_obenen bw_oksel bw_ongeluk bw_opereren bw_ophaling bw_oprit bw_overlijden bw_passagier bw_patient bw_pertetotale bw_pink bw_plafond bw_plastic bw_plasticfles bw_pmd bw_podium bw_politievrouw bw_politiewagen bw_pols bw_programma bw_radiator bw_radio bw_receptie bw_recycleren bw_restafvalzak bw_rib bw_rijbewijs bw_ringvinger bw_roken bw_rokenverboden bw_rolstoel bw_roltrap bw_rommel bw_schaafwonde bw_schedel bw_scheerapparaat bw_scheiding bw_scheidsrechter bw_schoorsteen bw_schouwburg bw_schroefdop bw_schurk bw_secretaresse bw_sirene bw_sluikstorten bw_snee bw_sorteren bw_spatader bw_speeksel bw_speelgoed bw_speler bw_spiegel bw_sportwedstrijd bw_spreekkamer bw_spugen bw_spuitbus bw_stadion bw_stempel bw_stikken bw_stofzuiger bw_stopcontact bw_strijkijzer bw_supporter bw_takelen bw_takelwagen bw_tandvlees bw_teennagel bw_telefoongids bw_terras bw_textielcontainer bw_theezakje bw_tllamp bw_toeschouwer bw_trap bw_trekken bw_tribune bw_twijg bw_uitstappen bw_vaccineren bw_vallen bw_vechten bw_verontreiniging bw_verpleegster bw_verpleger bw_verschot bw_vestiaire bw_vingernagel bw_visum bw_vol bw_vooraanzicht bw_voorhoofd bw_vrij bw_vuilnisbak bw_vuilniswagen bw_vuilniszak bw_vullen bw_wang bw_wapen bw_wastafel bw_weegschaal bw_weggooien bw_wenkbrauw bw_wielklem bw_wond bw_wortelstronk bw_xbenen bw_yoghurtpotje bw_zakkenroller bw_zitplaats bw_zolder bw_zwaailicht bw_zwanger bw_zwerfvuil'.split(' '))APP_FILES.push('./img/study-302/'+id+'.webp');
for(const id of 'adj_23 adj_25 b_afwassen b_geenmeer b_kosten b_niemand b_niets b_uitgang b_voicemail b_waarborg bod_20 bw_bevallen bw_bevalling bw_bovenbeen bw_hiel bw_kuit bw_onderbeen bw_zool cit_8 course_a2bank_7 course_a2brief_1 course_a2brief_8 course_a2contract_5 course_a2contract_8 course_a2feesten_2 course_a2fonds_6 course_a2fonds_8 course_a2huur_5 course_a2klacht_4 course_a2nieuwsw_3 course_a2nieuwsw_4 course_a2nieuwsw_5 course_a2nieuwsw_7 course_a2regels_4 course_a2rekening_8 course_a2specialist_1 course_a2specialist_2 course_a2specialist_3 course_a2specialist_4 course_a2specialist_5 course_a2vrijwilliger_1 course_a2weer_2 course_a2weer_3 course_a2weer_8 course_a2zoeken_4 course_a2zoeken_8 course_apotheek_1 course_apotheek_3 course_apotheek_6 course_chores_1 course_chores_3 course_chores_6 course_ex10_2 course_ex10_20 course_ex10_4 course_ex10_8 course_ex11_18 course_ex11_19 course_ex11_20 course_ex11_25 course_ex11_35 course_ex11_39 course_ex8_4 course_ex9_1 course_ex9_13 course_gevoelens_2 course_gevoelens_4 course_gevoelens_7 course_kt_31 course_ordinal_1 course_ordinal_10 course_ordinal_11 course_ordinal_12 course_ordinal_2 course_ordinal_3 course_ordinal_4 course_ordinal_5 course_ordinal_6 course_ordinal_7 course_ordinal_8 course_ordinal_9 course_orientatie_4 course_orientatie_5 course_orientatie_6 course_orientatie_8 course_pt_healthy_14 course_pt_healthy_19 course_pt_healthy_8 course_pt_plurals_12 course_schoolwoorden_3 course_schoolwoorden_4 course_tijdwoorden_7 course_werkplek_2 course_werkplek_3 course_woning_1 course_woning_3 course_woning_6 course_woning_7 course_woning_8 doc_4 gem_11 gem_7 gem_8 gr_stofzuigen gr_strijken gr_was hom_10 hom_13 hom_2 job_4 job_5 mv_11 mv_17 mv_7 mv_9 pro_u sh_2 sh_suiker tim_11 tim_2 tr_15 wk_12 wk_19 wk_3 wk_4'.split(' '))APP_FILES.push('./img/study-302/'+id+'.webp');
APP_FILES.push("./modules/card-art/check.js?v=313", "./modules/back/back.js?v=311"); // TEST-052: semantic picture check

APP_FILES.push("./modules/grammar/style.css?v=307","./modules/smart/engine.js?v=306","./modules/grammar/core.js?v=312","./modules/grammar/notes.js?v=312","./modules/grammar/lessons.js?v=312","./modules/grammar/verbs.js?v=306","./modules/grammar/talk.js?v=311","./modules/grammar/jobs.js?v=311","./modules/grammar/ui.js?v=311"); // EDU-001: the learning centre, optional (not in the critical shell)
APP_FILES.push("./modules/design-system/engagement.css?v=311", "./modules/design-system/life.css?v=282", "./modules/design-system/guides.css?v=305");
