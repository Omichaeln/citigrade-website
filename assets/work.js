// Citigrade portfolio. Each entry is one photo or video in the "Our work" section.
// The order here is the order on the page, so the strongest work goes first.
//
// To add a photo:
//   1. Put the original in source-media/<name>.jpg (add a crop to tools/crops.json if needed)
//   2. Run: python3 tools/build_media.py
//   3. Add an entry below with id "<name>".
//
// To add a video:
//   Put a compressed MP4 (720p or smaller) in site/media/<name>.mp4 and a still
//   frame in source-media/<name>.jpg (run the build script for the still), then add an
//   entry with type: "video" and video: "media/<name>.mp4".
//
// Categories (each matches a filter button in index.html):
//   "signs"        school signwriting: block names, boards, welcome signs, crests
//   "learning"     THRASS phonics walls and ECD lettering
//   "murals"       painted pictures and cartoon panels
//   "world-vision" World Vision Zimbabwe work
//   "shops"        shopfronts and brand walls
//   "roads"        road, direction and gate signs
// "place" is optional. Leave it as "" when we don't know which school or town it is.
// Murals of well-known cartoon characters are kept after the original work on purpose.

window.CITYGRADE_WORK = [
  // Lead work: signwriting, THRASS walls, original pictures
  { id: "block2-speak-up-finished", title: "“Block 2: speak up, stand up! Stop child abuse”", place: "", categories: ["signs"] },
  { id: "thrass-better-building-children", title: "THRASS wall, “Better building children than repair men”", place: "", categories: ["learning"] },
  { id: "ministry-mission-vision-boards", title: "Ministry mission, ministry vision and school vision boards", place: "", categories: ["signs"] },
  { id: "elephant-mural", title: "Elephant mural", place: "", categories: ["murals"] },
  { id: "thrass-wall-finished", title: "THRASS phonics wall, alphabet side", place: "", categories: ["learning"] },
  { id: "admin-block", title: "Administration block lettering", place: "", categories: ["signs"] },
  { id: "nerwande-road-sign", title: "Road sign for Nerwande Primary School", place: "Nerwande Primary School", categories: ["roads", "signs"] },
  { id: "muscle-chicken-mural", title: "Chicken mural", place: "", categories: ["murals"] },
  { id: "thrass-wall-brick", title: "THRASS wall with painted brick pillars", place: "", categories: ["learning"] },
  { id: "holy-name-matsika-sign", title: "School sign for Holy Name Matsika Primary", place: "Holy Name Matsika Primary School", categories: ["signs"] },
  { id: "wv-it-takes-you-and-me", title: "World Vision “It takes you and me” campaign wall", place: "", categories: ["world-vision", "signs"] },
  { id: "thrass-wall-in-progress", title: "A THRASS wall being painted", place: "", categories: ["learning"] },
  { id: "lab2-prevent-abuse-wall", title: "“Lab 2: how to prevent abuse” gable wall", place: "", categories: ["signs"] },
  { id: "ministry-gate-crest", title: "Ministry of Primary and Secondary Education crest on a gate wall", place: "", categories: ["signs", "roads"] },
  { id: "thrass-wall-blue", title: "THRASS wall, “Teaching, handwriting, reading and spelling skills”", place: "", categories: ["learning"] },
  { id: "nerwande-welcome-wall", title: "“Welcome to Nerwande Primary School” on the boundary wall", place: "Nerwande Primary School", categories: ["signs", "roads"] },
  { id: "school-hall", title: "School hall lettering", place: "", categories: ["signs"] },
  { id: "learning-through-play-block", title: "“Learning through play” ECD block", place: "", categories: ["learning", "murals"] },
  { id: "block5-say-no-wall", title: "“Block 5: say no to” gable wall", place: "", categories: ["signs"] },
  { id: "child-protection-wall", title: "“Child protection is everyone’s business”", place: "", categories: ["signs"] },
  { id: "thrass-wall-3", title: "THRASS phonics wall, two panels", place: "", categories: ["learning"] },
  { id: "school-vision-board", title: "School vision board with school crest", place: "", categories: ["signs"] },
  { id: "ministry-mission-board", title: "Ministry mission board with the national flag", place: "", categories: ["signs"] },
  { id: "ministry-vision-board", title: "Ministry vision board with the national arms", place: "", categories: ["signs"] },
  { id: "computer-lab-sign", title: "Computer lab lettering", place: "", categories: ["signs"] },
  { id: "admin-block-2", title: "Admin block lettering", place: "", categories: ["signs"] },
  { id: "computer-lab-school-hall", title: "Computer lab and school hall block", place: "", categories: ["signs"] },
  { id: "thrass-wall-2", title: "THRASS phonics wall between brick pillars", place: "", categories: ["learning"] },
  { id: "thrass-wall-finished-2", title: "THRASS phonics wall, sounds side", place: "", categories: ["learning"] },
  { id: "thrass-wall-4", title: "THRASS phonics wall on a blue ground", place: "", categories: ["learning"] },
  { id: "thrass-wall-brick-detail", title: "THRASS panel, “Reading and spelling skills”", place: "", categories: ["learning"] },
  { id: "thrass-wall", title: "THRASS wall in a school yard", place: "", categories: ["learning"] },
  { id: "block2-speak-up-ladder", title: "Block 2 lettering being painted", place: "", categories: ["signs"] },
  { id: "block3-child-protection-wall", title: "“Block 3: forms of abuse” gable wall", place: "", categories: ["signs"] },
  { id: "charamba-welcome-sign", title: "Welcome sign at Charamba", place: "Charamba", categories: ["signs", "roads"] },
  { id: "chiwetu-st-lawrence-sign", title: "School sign at Chiwetu St Lawrence", place: "Chiwetu", categories: ["signs"] },
  { id: "nyakuipa-gate-crest", title: "Nyakuipa High School crest on the gate wall", place: "Nyakuipa High School", categories: ["signs", "roads"] },
  { id: "school-vision-wall", title: "“Our vision” on a stone wall", place: "", categories: ["signs"] },
  { id: "gate-wall-thank-you", title: "“Thank you for visiting” gate wall", place: "", categories: ["roads", "signs"] },
  { id: "gate-wall-we-cherish", title: "“We cherish your visit” gate wall", place: "", categories: ["roads", "signs"] },
  { id: "matsika-clinic-sign", title: "Clinic sign at Matsika", place: "Matsika", categories: ["signs"] },
  { id: "guidance-counselling-room", title: "Guidance and counselling room label", place: "", categories: ["signs"] },
  { id: "school-admin-office", title: "Admin office lettering", place: "", categories: ["signs"] },
  { id: "school-computer-lab-admin", title: "Room labels and Africa map on a school block", place: "", categories: ["signs"] },
  { id: "school-computer-lab-block", title: "Computer lab block lettering", place: "", categories: ["signs"] },
  { id: "school-tuckshop", title: "School tuckshop lettering", place: "", categories: ["signs", "shops"] },
  { id: "staff-toilets-block", title: "Staff toilets sign", place: "", categories: ["signs"] },
  { id: "school-staff-toilet", title: "Staff toilet sign", place: "", categories: ["signs"] },
  { id: "school-staff-toilet-gents", title: "Staff toilet sign, gents", place: "", categories: ["signs"] },
  { id: "hwedza-rdc-crest", title: "Hwedza Rural District Council crest", place: "Hwedza", categories: ["signs"] },

  // ECD blocks
  { id: "ecd-block-front", title: "Early Childhood Development block lettering", place: "", categories: ["learning", "signs"] },
  { id: "ecd-catch-them-young", title: "ECD block lettering and pictures", place: "", categories: ["learning"] },
  { id: "ecd-block-murals", title: "ECD block with a World Vision panel and pictures", place: "", categories: ["learning", "world-vision", "murals"] },

  // World Vision Zimbabwe
  { id: "wv-it-takes-a-world", title: "World Vision “It takes a world” wall with mural", place: "", categories: ["world-vision"] },
  { id: "wv-it-takes-a-world-gable", title: "World Vision “It takes a world” gable wall", place: "", categories: ["world-vision"] },
  { id: "wv-zvinoda-ini-newe", title: "World Vision campaign wall in Shona, “Zvinoda ini newe”", place: "", categories: ["world-vision"] },
  { id: "wv-kuyafunekha-mina-lawe", title: "World Vision campaign wall in Ndebele, “Kuyafuneka mina lawe”", place: "", categories: ["world-vision"] },
  { id: "wv-school-block-panel", title: "School block with a World Vision panel", place: "", categories: ["world-vision"] },
  { id: "wv-block-lettering-1", title: "World Vision lettering along a school block", place: "", categories: ["world-vision"] },
  { id: "wv-block-lettering-2", title: "World Vision lettering on a classroom block", place: "", categories: ["world-vision"] },
  { id: "wv-no-child-hunger-2", title: "World Vision lettering along a school block", place: "", categories: ["world-vision"] },
  { id: "wv-no-child-hunger-1", title: "“No child should die of hunger and malnutrition”, World Vision", place: "", categories: ["world-vision"] },
  { id: "wv-classroom-block-cartoons", title: "Classroom block with a World Vision panel and pictures", place: "", categories: ["world-vision", "murals"] },
  { id: "wv-it-takes-a-world-cartoons", title: "World Vision panel with pictures", place: "", categories: ["world-vision", "murals"] },
  { id: "enough-campaign-wall-2", title: "World Vision “Enough” campaign wall", place: "", categories: ["world-vision"] },

  // Shops and brands
  { id: "promarc-enterprise", title: "Promarc Enterprise shopfront, hardware and grocery", place: "", categories: ["shops"] },
  { id: "meat-hub-butchery", title: "Meat Hub Butchery fascia", place: "", categories: ["shops"] },
  { id: "mhofu-investments", title: "Mhofu Investments lettering", place: "", categories: ["shops"] },
  { id: "tuckshop-brand-wall-side", title: "Brand walls on a tuckshop", place: "", categories: ["shops"] },
  { id: "tuckshop-brand-wall-front", title: "Brand panels on a tuckshop front", place: "", categories: ["shops"] },
  { id: "tuckshop-pepsi-lobels", title: "Lobels and Pepsi panels, close up", place: "", categories: ["shops"] },

  // Road and direction signs
  { id: "nyakuipa-direction-sign", title: "Direction sign for Nyakuipa High School", place: "Makoni West, Rusape", categories: ["roads"] },
  { id: "nyahonye-direction-sign", title: "Direction sign for Nyahonye", place: "", categories: ["roads"] },

  // Cartoon panels on ECD blocks
  { id: "ecd-welcome-block-wall", title: "“Welcome to ECD block” gable wall", place: "", categories: ["murals", "learning"] },
  { id: "ecd-welcome-cartoons", title: "“Welcome to ECD” pictures", place: "", categories: ["murals"] },
  { id: "ecd-mickey-books", title: "Cartoon panel on an ECD block", place: "", categories: ["murals"] },
  { id: "ecd-block-mickey-watering", title: "Block lettering with a cartoon panel", place: "", categories: ["murals"] },
  { id: "ecd-football-mural", title: "Cartoon football panel", place: "", categories: ["murals"] },
  { id: "ecd-football-mural-2", title: "Cartoon football panel", place: "", categories: ["murals"] },
  { id: "ecd-mickey-jerry", title: "Cartoon panel on an ECD block", place: "", categories: ["murals"] },
  { id: "ecd-block-jerry", title: "Block lettering with a cartoon panel", place: "", categories: ["murals"] },
  { id: "ecd-cartoon-cat", title: "Cartoon panel between classroom windows", place: "", categories: ["murals"] },
  { id: "ecd-kitten-mural", title: "Cartoon panel beside a classroom door", place: "", categories: ["murals"] },
  { id: "ecd-daisy-panel", title: "Cartoon panel beside a classroom door", place: "", categories: ["murals"] },
  { id: "ecd-puppy-panel", title: "Cartoon panel between classroom windows", place: "", categories: ["murals"] },
  { id: "ecd-ben10-panel", title: "Cartoon panel on an ECD block", place: "", categories: ["murals"] },
  { id: "ecd-mickey-sailor", title: "Cartoon panel beside a classroom door", place: "", categories: ["murals"] },
  { id: "ecd-pig-panel", title: "Cartoon panel between classroom windows", place: "", categories: ["murals"] },
  { id: "ecd-dancer-panel", title: "Cartoon panel between classroom windows", place: "", categories: ["murals"] },
  { id: "ecd-tom-green-panel", title: "Cartoon panel between classroom windows", place: "", categories: ["murals"] }
];
