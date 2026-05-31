export const regions = ['Asian','European','American','Middle Eastern & African']

export const dishes = [
  // ── ASIAN (10) ──────────────────────────────────────────────────────────
  { id:1, name:'Tonkotsu Ramen', region:'Asian', emoji:'🍜', time:'4 hrs', serves:4, difficulty:'Hard',
    desc:'Rich pork bone broth simmered 12 hours, topped with chashu, soft egg, nori and scallions.',
    ingredients:['2kg pork bones','4 eggs','200g ramen noodles','100g chashu pork','2 tbsp soy sauce','1 tbsp mirin','4 sheets nori','4 spring onions','2 tsp sesame oil','4 cloves garlic'],
    steps:['Blanch pork bones 5 min, discard water, rinse well','Simmer bones in 3L water for 12 hours on low heat','Strain broth, season with soy, mirin, sesame oil','Cook noodles per pack, soft boil eggs 6.5 min','Assemble: noodles, pour hot broth, top with all garnishes'],
    tip:'The longer the simmer the richer the broth — worth the wait.', pairing:'Cold Sapporo beer or hot green tea' },

  { id:2, name:'Pad Thai', region:'Asian', emoji:'🥡', time:'25 min', serves:4, difficulty:'Medium',
    desc:'Wok-fried rice noodles with tamarind sauce, shrimp, tofu, peanuts and lime.',
    ingredients:['300g rice noodles','200g shrimp','150g firm tofu','3 tbsp tamarind paste','2 tbsp fish sauce','1 tbsp palm sugar','2 eggs','100g bean sprouts','50g peanuts','2 limes','chilli flakes'],
    steps:['Soak noodles 30 min in cold water','Mix tamarind, fish sauce, sugar into sauce','High heat wok: fry tofu golden, push aside, scramble eggs','Add shrimp, noodles, sauce — toss 3 min','Off heat: fold in sprouts, serve with peanuts and lime'],
    tip:'Use a very hot wok — "wok hei" (breath of the wok) is everything.', pairing:'Thai iced tea' },

  { id:3, name:'Chicken Biryani', region:'Asian', emoji:'🍛', time:'1.5 hrs', serves:6, difficulty:'Hard',
    desc:'Fragrant basmati layered with saffron-marinated chicken, caramelized onions and whole spices.',
    ingredients:['500g basmati rice','800g chicken','200ml yoghurt','2 onions','1g saffron','50ml warm milk','2 tbsp ghee','whole spices: cardamom, cloves, bay leaf','1 tsp garam masala','fresh coriander & mint'],
    steps:['Marinate chicken in yoghurt + spices 2 hours','Fry onions until golden-brown, reserve half','Par-cook rice 70% — strain','Layer: chicken, rice, saffron milk, fried onions, ghee','Seal pot with dough, dum cook 35 min on low heat'],
    tip:'The crispy burnt bits at the bottom (socarrat) are the prize.', pairing:'Raita and cold mango lassi' },

  { id:4, name:'Peking Duck', region:'Asian', emoji:'🦆', time:'2 days', serves:6, difficulty:'Hard',
    desc:'Lacquered whole duck air-dried 24 hours, roasted until skin crackles like glass.',
    ingredients:['1 whole duck','3 tbsp maltose','2 tbsp soy sauce','1 tbsp rice vinegar','5-spice powder','Mandarin pancakes','hoisin sauce','spring onions','cucumber'],
    steps:['Clean duck, blanch with boiling water to tighten skin','Mix maltose glaze, coat duck thoroughly','Air-dry uncovered in fridge 24 hours','Roast at 200°C for 70 min, glazing twice','Carve tableside, serve in pancakes with hoisin'],
    tip:'The air-drying step is non-negotiable for crackling skin.', pairing:'Plum wine or jasmine tea' },

  { id:5, name:'Sushi Omakase Set', region:'Asian', emoji:'🍣', time:'1.5 hrs', serves:4, difficulty:'Hard',
    desc:'Chef-selected 8-piece nigiri using vinegared sushi rice and market-fresh fish.',
    ingredients:['400g sushi rice','60ml rice vinegar','200g salmon','200g tuna','100g yellowtail','wasabi paste','pickled ginger','nori sheets','soy sauce','sesame seeds'],
    steps:['Cook rice, season with vinegar, sugar, salt while hot','Fan rice to room temperature — never refrigerate','Slice fish at 45° against the grain, 7mm thick','Wet hands, form 20g rice oblongs','Press fish on top with slight curve — serve immediately'],
    tip:'Sushi rice temperature = body temperature for perfect texture.', pairing:'Cold sake or green tea' },

  { id:6, name:'Dim Sum Basket', region:'Asian', emoji:'🥟', time:'2 hrs', serves:5, difficulty:'Medium',
    desc:'Steamed har gow, siu mai and char siu bao — the classic Hong Kong trio.',
    ingredients:['200g wheat starch (har gow dough)','300g ground pork','200g shrimp','2 tbsp oyster sauce','1 tsp sesame oil','wonton wrappers','char siu pork','active dry yeast','300g bao flour'],
    steps:['Make har gow dough with boiling water, knead 5 min','Wrap shrimp filling, pleat 7 times, steam 8 min','Mix pork + shrimp + oyster sauce for siu mai filling','Fill wonton wrappers, steam 10 min','Prove bao dough 1 hour, stuff, steam 12 min'],
    tip:'Steam on high from cold start — consistent heat gives translucent skins.', pairing:'Pu-erh tea' },

  { id:7, name:'Tom Yum Goong', region:'Asian', emoji:'🍲', time:'30 min', serves:4, difficulty:'Easy',
    desc:'Fiery-sour Thai prawn soup with lemongrass, galangal and kaffir lime leaves.',
    ingredients:['600g tiger prawns','3 stalks lemongrass','5 slices galangal','6 kaffir lime leaves','200g mushrooms','3 tbsp fish sauce','3 tbsp lime juice','4 bird eye chillies','1 tbsp chilli paste','fresh coriander'],
    steps:['Simmer lemongrass, galangal, lime leaves in 1.5L water 10 min','Add chilli paste, mushrooms — simmer 5 min','Add prawns, cook 3 min until pink','Season: fish sauce, lime juice, chillies to taste','Serve hot, garnish with coriander'],
    tip:'Never boil after adding lime juice — it turns bitter.', pairing:'Thai beer Chang or young coconut water' },

  { id:8, name:'Korean BBQ Bulgogi', region:'Asian', emoji:'🥩', time:'45 min', serves:4, difficulty:'Easy',
    desc:'Paper-thin beef marinated in soy, pear and sesame, grilled tableside over charcoal.',
    ingredients:['600g ribeye thinly sliced','1 Asian pear','4 tbsp soy sauce','2 tbsp sesame oil','1 tbsp sugar','4 cloves garlic','1 tsp black pepper','4 spring onions','sesame seeds','ssam lettuce'],
    steps:['Blend pear, soy, sesame oil, sugar, garlic into marinade','Slice beef paper-thin — partially freeze for easy slicing','Marinate 2 hours minimum (overnight ideal)','Grill on very high heat 1 min each side','Wrap in lettuce with rice and kimchi'],
    tip:'Asian pear enzymes tenderize beef naturally — do not skip.', pairing:'Soju or cold Hite beer' },

  { id:9, name:'Mapo Tofu', region:'Asian', emoji:'🌶️', time:'25 min', serves:4, difficulty:'Easy',
    desc:'Silken tofu in fiery Sichuan chilli-bean sauce with ground pork and numbing peppercorns.',
    ingredients:['400g silken tofu','200g ground pork','3 tbsp doubanjiang','1 tbsp black bean paste','1 tsp Sichuan peppercorns','4 cloves garlic','1 tbsp ginger','2 spring onions','sesame oil','cornstarch'],
    steps:['Toast Sichuan peppercorns, grind coarsely','Fry garlic, ginger, doubanjiang in oil until fragrant','Add pork, cook through. Add stock 200ml.','Gently add tofu cubes — simmer 5 min','Thicken with cornstarch slurry, finish with peppercorns'],
    tip:'Sichuan peppercorns create "mala" — numbing heat, not just spice.', pairing:'Oolong tea or cold barley water' },

  { id:10, name:'Vietnamese Pho Bo', region:'Asian', emoji:'🫕', time:'5 hrs', serves:6, difficulty:'Medium',
    desc:'Crystal-clear beef broth perfumed with star anise and charred ginger, ladled over flat rice noodles.',
    ingredients:['2kg beef bones','500g beef brisket','200g rice noodles','4 star anise','1 cinnamon stick','5 cloves','2 onions','100g ginger','fish sauce','fresh herbs: basil, mint, coriander'],
    steps:['Char onion and ginger directly over flame 10 min','Blanch bones, rinse, simmer with charred aromatics 4 hours','Strain broth, season generously with fish sauce','Cook noodles per pack, slice brisket thin','Bowl: noodles, pour boiling broth, brisket, herbs tableside'],
    tip:'The broth must be crystal clear — skim constantly in the first hour.', pairing:'Vietnamese iced coffee (Ca phe trung)' },

  // ── EUROPEAN (10) ────────────────────────────────────────────────────────
  { id:11, name:'Spaghetti Carbonara', region:'European', emoji:'🍝', time:'20 min', serves:4, difficulty:'Medium',
    desc:'Roman pasta with guanciale, Pecorino, eggs and black pepper — no cream, ever.',
    ingredients:['400g spaghetti','200g guanciale','4 egg yolks','1 whole egg','100g Pecorino Romano','100g Parmigiano Reggiano','2 tsp black pepper','salt for pasta water'],
    steps:['Render guanciale in cold pan until crispy — reserve fat','Whisk yolks, whole egg, both cheeses, pepper into cream','Cook pasta al dente — reserve 200ml pasta water','Off heat: toss pasta + guanciale + fat','Add egg mixture, splash water — stir vigorously into silk'],
    tip:'Remove from heat before adding eggs — residual heat sets the sauce.', pairing:'Frascati white wine or Peroni' },

  { id:12, name:'Coq au Vin', region:'European', emoji:'🫕', time:'2.5 hrs', serves:6, difficulty:'Medium',
    desc:'Burgundian braised chicken in red wine with lardons, pearl onions and mushrooms.',
    ingredients:['1.5kg chicken pieces','750ml Burgundy red wine','200g lardons','250g mushrooms','200g pearl onions','4 cloves garlic','2 tbsp tomato paste','bouquet garni','butter','flour'],
    steps:['Marinate chicken in wine + aromatics overnight','Brown chicken in butter, remove. Fry lardons.','Add onions, mushrooms, garlic — deglaze with marinade','Stir in tomato paste, return chicken, braise 1.5 hours','Reduce sauce, adjust seasoning, serve with crusty bread'],
    tip:'Use wine you would actually drink — it defines the dish.', pairing:'Same Burgundy used in cooking' },

  { id:13, name:'Paella Valenciana', region:'European', emoji:'🥘', time:'1 hr', serves:6, difficulty:'Hard',
    desc:'Saffron-gold rice cooked in a wide pan with rabbit, chicken and green beans over open flame.',
    ingredients:['500g Bomba rice','400g chicken','300g rabbit','200g green beans','100g butter beans','1g saffron','4 tomatoes','4 cloves garlic','sweet paprika','rosemary','olive oil'],
    steps:['Heat olive oil in paella pan, brown meats — remove','Fry garlic, tomato, paprika — soften 10 min (sofrito)','Return meat, add warm saffron stock 1.5L','Add rice in cross pattern — do not stir after this','Cook 18 min over decreasing heat for socarrat crust'],
    tip:'The socarrat — crispy rice bottom — is the mark of a true paella.', pairing:'Horchata or Cava' },

  { id:14, name:'Beef Wellington', region:'European', emoji:'🥩', time:'2 hrs', serves:6, difficulty:'Hard',
    desc:'Fillet beef coated in mushroom duxelles and prosciutto, wrapped in golden puff pastry.',
    ingredients:['800g beef tenderloin','500g mushrooms','200g prosciutto','2 sheets puff pastry','English mustard','2 egg yolks','thyme','garlic','shallots','butter'],
    steps:['Sear beef all sides, coat in mustard — rest 20 min','Blitz mushrooms, cook duxelles until bone-dry','Lay prosciutto on cling film, spread duxelles, roll beef','Wrap in pastry, egg wash, refrigerate 30 min','Roast 200°C: 25 min for medium-rare (52°C core)'],
    tip:'The duxelles must be completely dry — moisture = soggy pastry.', pairing:'Bordeaux Cabernet Sauvignon' },

  { id:15, name:'Moules Marinières', region:'European', emoji:'🦪', time:'20 min', serves:4, difficulty:'Easy',
    desc:'Plump mussels steamed open in white wine, shallots, butter and flat-leaf parsley.',
    ingredients:['2kg fresh mussels','250ml dry white wine','4 shallots','4 cloves garlic','100g butter','flat-leaf parsley','bay leaf','black pepper','crusty baguette'],
    steps:['Scrub and debeard mussels — discard any open ones','Soften shallots and garlic in butter 3 min','Add wine, bay leaf, bring to rolling boil','Tip in mussels, cover, steam 4-5 min until open','Scatter parsley, pour cooking liquor over — serve immediately'],
    tip:'Discard any mussels that do not open after cooking.', pairing:'Muscadet sur Lie or cold Belgian witbier' },

  { id:16, name:'Greek Moussaka', region:'European', emoji:'🍆', time:'1.5 hrs', serves:8, difficulty:'Medium',
    desc:'Layers of spiced lamb mince, roasted aubergine and velvety béchamel, baked until golden.',
    ingredients:['500g minced lamb','3 aubergines','1 onion','4 tomatoes','cinnamon','allspice','50g butter','50g flour','500ml milk','3 eggs','nutmeg','Kefalotyri cheese'],
    steps:['Salt and roast aubergine slices at 190°C for 20 min','Brown lamb with onion, tomatoes, cinnamon, allspice','Make thick béchamel, cool slightly, beat in eggs','Layer: aubergine, lamb, aubergine, béchamel','Bake 180°C for 45 min until top is deep golden'],
    tip:'Let moussaka rest 30 min before serving — it sets and cuts cleanly.', pairing:'Assyrtiko white wine' },

  { id:17, name:'French Onion Soup', region:'European', emoji:'🫕', time:'1.5 hrs', serves:6, difficulty:'Easy',
    desc:'Deeply caramelized onions in beef consommé, topped with Gruyère croûton and grilled.',
    ingredients:['1.5kg onions','1.5L beef stock','200ml dry white wine','2 tbsp butter','1 tbsp olive oil','1 tsp sugar','baguette slices','200g Gruyère','thyme','bay leaf'],
    steps:['Slice onions thinly, sweat in butter 45 min until caramel','Deglaze with wine, reduce by half','Add stock, thyme, bay — simmer 30 min, season','Toast baguette, ladle soup into oven-safe bowls','Top with bread, pile Gruyère, grill until bubbling'],
    tip:'Patience with the onions is mandatory — 45 min of slow heat is the recipe.', pairing:'Chablis or light Beaujolais' },

  { id:18, name:'Risotto ai Funghi', region:'European', emoji:'🍄', time:'40 min', serves:4, difficulty:'Medium',
    desc:'Carnaroli rice cooked to creamy perfection with porcini, Parmigiano and a knob of cold butter.',
    ingredients:['320g Carnaroli rice','30g dried porcini','200g mixed mushrooms','1L chicken stock','1 shallot','100ml white wine','80g Parmigiano','40g cold butter','thyme','olive oil'],
    steps:['Soak porcini 20 min in warm water — reserve liquid','Fry shallot in olive oil until soft, add rice — toast 2 min','Add wine, stir until absorbed. Begin adding hot stock ladle by ladle.','After 16 min, fold in all mushrooms and porcini water','Off heat: beat in cold butter and Parmigiano — rest 2 min'],
    tip:'"Mantecatura" — the butter/cheese beat off-heat — creates the wave.', pairing:'Barbera d\'Asti or mineral water' },

  { id:19, name:'Spanish Gazpacho', region:'European', emoji:'🍅', time:'15 min', serves:6, difficulty:'Easy',
    desc:'Ice-cold Andalusian tomato soup blended with pepper, cucumber and sherry vinegar.',
    ingredients:['1kg ripe tomatoes','1 red pepper','1 cucumber','2 cloves garlic','50ml sherry vinegar','100ml olive oil','50g day-old bread','salt','ice cubes'],
    steps:['Roughly chop all vegetables, soak bread in water','Blend tomatoes, pepper, cucumber, garlic until smooth','Add soaked bread, vinegar, olive oil — blend again','Season, pass through sieve for velvet texture','Chill 2 hours. Serve with olive oil drizzle and croutons'],
    tip:'The better the tomatoes, the better the gazpacho — peak summer only.', pairing:'Fino sherry or sparkling water' },

  { id:20, name:'Bouillabaisse', region:'European', emoji:'🦞', time:'2 hrs', serves:8, difficulty:'Hard',
    desc:'Marseille fisherman\'s saffron broth with five types of fish, served with rouille and grilled bread.',
    ingredients:['2kg mixed fish','500g mussels','1g saffron','4 tomatoes','2 onions','4 cloves garlic','fennel bulb','orange zest','Pernod','rouille (egg yolk,garlic,saffron,olive oil)','baguette'],
    steps:['Simmer fish bones + aromatics + saffron for stock 1 hour','Strain stock, bring to boil with tomatoes and fennel','Add firm fish first, then delicate fish — cook 10 min','Add mussels last, cook until open, splash Pernod','Make rouille, toast bread, serve separately'],
    tip:'Bouillabaisse must boil vigorously — it emulsifies the oil into the broth.', pairing:'Provençal rosé' },

  // ── AMERICAN (10) ────────────────────────────────────────────────────────
  { id:21, name:'Texas BBQ Brisket', region:'American', emoji:'🍖', time:'14 hrs', serves:10, difficulty:'Hard',
    desc:'Whole packer brisket smoked over post oak until black bark and melt-in-mouth fat.',
    ingredients:['5kg whole brisket','50g coarse salt','50g coarse black pepper','post oak wood chunks','butcher paper'],
    steps:['Trim fat cap to 6mm — no more, no less','Season generously with salt and pepper only — no rubs','Smoke at 107°C until bark is set and mahogany (6 hrs)','Wrap in butcher paper, continue to 95°C internal','Rest 2 hours minimum in cooler before slicing'],
    tip:'Brisket is done when a probe slides in like butter — not by temperature alone.', pairing:'Lone Star beer or sweet iced tea' },

  { id:22, name:'New England Clam Chowder', region:'American', emoji:'🥣', time:'45 min', serves:6, difficulty:'Easy',
    desc:'Creamy white chowder with clams, potato, celery and smoked bacon in a sourdough bowl.',
    ingredients:['600g clams','200g smoked bacon','3 potatoes','2 stalks celery','1 onion','500ml cream','250ml clam juice','2 tbsp butter','flour','thyme','sourdough bowls'],
    steps:['Steam clams open, reserve all liquor, chop meat','Render bacon, add onion and celery — soften 5 min','Add flour, cook 2 min. Deglaze with clam juice.','Add potatoes, cream — simmer until potato is tender','Add clams, season, serve in sourdough bowls'],
    tip:'Never boil after adding cream — reduce to a gentle simmer.', pairing:'Cold Sam Adams Boston Lager' },

  { id:23, name:'Southern Fried Chicken', region:'American', emoji:'🍗', time:'1 hr', serves:4, difficulty:'Medium',
    desc:'Buttermilk-brined chicken fried in cast iron until shattering-crisp, seasoned crust.',
    ingredients:['1 whole chicken cut up','500ml buttermilk','200g flour','1 tbsp paprika','1 tsp cayenne','1 tsp garlic powder','1 tsp onion powder','salt','black pepper','lard or vegetable shortening'],
    steps:['Brine chicken in buttermilk + salt overnight','Mix flour with all spices in shallow bowl','Double-dredge: flour → buttermilk → flour','Fry in 175°C oil: dark meat 15 min, white meat 12 min','Drain on wire rack — never paper towel'],
    tip:'Wire rack prevents steam from softening the crust.', pairing:'Sweet tea or cold lemonade' },

  { id:24, name:'Lobster Roll', region:'American', emoji:'🦞', time:'30 min', serves:4, difficulty:'Easy',
    desc:'Connecticut-style warm buttered lobster on a split-top roll — or Maine cold with mayo.',
    ingredients:['4 lobster tails','4 split-top hot dog buns','80g butter','1 tbsp lemon juice','chives','salt','white pepper','optional: mayo for Maine-style'],
    steps:['Boil lobster 8 min in salted water, cool in ice bath','Shell and chop meat into generous chunks','Melt butter in pan, warm lobster gently 2 min','Toast buns in butter until golden on cut sides','Fill generously, finish with lemon and chives'],
    tip:'Do not overthink it. Quality lobster + good butter = perfection.', pairing:'Chardonnay or cold Corona with lime' },

  { id:25, name:'Breakfast Burritos', region:'American', emoji:'🌯', time:'20 min', serves:4, difficulty:'Easy',
    desc:'XL flour tortillas loaded with scrambled eggs, chorizo, cheddar, salsa and guacamole.',
    ingredients:['4 XL flour tortillas','8 eggs','200g Mexican chorizo','150g cheddar','4 tbsp salsa','2 avocados','lime juice','sour cream','jalapeños','cilantro'],
    steps:['Fry chorizo until crispy, crumble — set aside','Scramble eggs gently in residual fat — still glossy','Mash avocado with lime, salt, cilantro','Warm tortilla, layer everything generously off-centre','Roll tightly, cut diagonally — serve with extra salsa'],
    tip:'Glossy scrambled eggs = medium-low heat + constant stirring.', pairing:'Strong black coffee or agua fresca' },

  { id:26, name:'Memphis Dry-Rub Ribs', region:'American', emoji:'🫁', time:'5 hrs', serves:4, difficulty:'Medium',
    desc:'St. Louis spare ribs rubbed in 12-spice mix, smoked low and slow — no sauce needed.',
    ingredients:['2 racks St. Louis ribs','30g paprika','15g brown sugar','10g salt','8g black pepper','5g garlic powder','5g onion powder','5g cumin','3g cayenne','3g dry mustard','apple wood chips'],
    steps:['Remove membrane from bone side','Mix all spices, rub aggressively on all surfaces','Rest 1 hour or overnight in fridge','Smoke at 120°C for 4 hours — apple wood smoke','Wrap in foil, rest 30 min. Crust should crack when bent.'],
    tip:'The "bend test" — ribs crack and meat pulls back 6mm from bone.', pairing:'Bourbon on the rocks or craft root beer' },

  { id:27, name:'New York Cheesecake', region:'American', emoji:'🍰', time:'1.5 hrs', serves:12, difficulty:'Medium',
    desc:'Dense, rich cream cheese filling on a graham cracker base — baked in water bath.',
    ingredients:['900g cream cheese','200g sugar','4 eggs','200ml sour cream','1 tsp vanilla extract','200g graham crackers','80g butter','pinch salt'],
    steps:['Crush crackers, mix with melted butter — press into tin','Beat cream cheese + sugar until smooth, add eggs one by one','Fold in sour cream, vanilla — pour over base','Bake in water bath at 160°C for 60 min (slight wobble OK)','Cool in oven with door ajar, refrigerate overnight'],
    tip:'Water bath prevents cracks — do not skip wrapping the tin in foil.', pairing:'Fresh strawberries and espresso' },

  { id:28, name:'Shrimp Po\'boy', region:'American', emoji:'🥖', time:'25 min', serves:4, difficulty:'Easy',
    desc:'New Orleans baguette piled with crispy fried shrimp, remoulade, lettuce and tomato.',
    ingredients:['600g large shrimp','4 French rolls','100g cornmeal','1 tsp cayenne','remoulade: mayo+mustard+hot sauce+lemon','iceberg lettuce','tomato','pickles'],
    steps:['Toss shrimp in seasoned cornmeal mixture','Fry in 180°C oil for 2-3 min until golden and curled','Mix remoulade ingredients, taste and adjust','Toast rolls lightly, spread remoulade generously','Layer lettuce, tomato, fried shrimp — serve immediately'],
    tip:'Fresh shrimp are non-negotiable — frozen ruins the texture.', pairing:'Abita Amber beer or sweet tea' },

  { id:29, name:'Chicago Deep Dish', region:'American', emoji:'🍕', time:'1.5 hrs', serves:6, difficulty:'Medium',
    desc:'Buttery cornmeal crust, Italian sausage, mozzarella, chunky tomato sauce — baked in a deep pan.',
    ingredients:['300g flour','50g cornmeal','7g yeast','200ml warm water','3 tbsp butter','300g Italian sausage','400g mozzarella','400g crushed San Marzano tomatoes','garlic','oregano'],
    steps:['Make cornmeal dough, rise 1 hour','Press dough into oiled deep pan, up the sides','Layer: mozzarella first (prevents soggy bottom), then sausage','Top with chunky tomato sauce — sauce goes on top','Bake 200°C for 35-40 min until edges are golden'],
    tip:'Cheese goes in before the sauce — it is the secret to the crust.', pairing:'Old Style Chicago beer' },

  { id:30, name:'Chicken Tacos al Pastor', region:'American', emoji:'🌮', time:'1 hr', serves:6, difficulty:'Medium',
    desc:'Spit-style marinated chicken with pineapple, achiote and chipotle on handmade corn tortillas.',
    ingredients:['800g chicken thighs','achiote paste','3 chipotles','200g pineapple','corn tortillas','cilantro','white onion','lime','salsa verde','radishes'],
    steps:['Blend achiote, chipotles, pineapple, garlic into marinade','Marinate chicken minimum 4 hours','Grill on high heat, char slightly on edges, rest','Warm corn tortillas directly on flame until charred spots appear','Assemble: sliced chicken, raw onion, cilantro, lime, salsa'],
    tip:'Charring the tortilla on an open flame changes the flavour entirely.', pairing:'Michelada or agua de Jamaica' },

  // ── MIDDLE EASTERN & AFRICAN (10) ────────────────────────────────────────
  { id:31, name:'Moroccan Lamb Tagine', region:'Middle Eastern & African', emoji:'🫕', time:'2.5 hrs', serves:6, difficulty:'Medium',
    desc:'Slow-braised lamb shoulder with preserved lemon, olives, saffron and aromatic ras el hanout.',
    ingredients:['1.2kg lamb shoulder','2 preserved lemons','200g green olives','1g saffron','ras el hanout','2 onions','4 cloves garlic','tomatoes','honey','coriander','flat bread'],
    steps:['Brown lamb pieces in olive oil, set aside','Cook onions, garlic, ras el hanout until fragrant','Add tomatoes, saffron, stock — return lamb','Braise covered 1.5 hours on low heat or in tagine vessel','Add preserved lemon and olives — cook 20 more min'],
    tip:'A real tagine cone creates circular condensation — moisture stays in.', pairing:'Mint tea or Moroccan rosé' },

  { id:32, name:'Lebanese Mezze Platter', region:'Middle Eastern & African', emoji:'🫙', time:'1 hr', serves:8, difficulty:'Easy',
    desc:'Hummus, baba ganoush, tabbouleh, falafel, fattoush and warm pita — the full spread.',
    ingredients:['400g chickpeas','4 aubergines','3 bunches parsley','bulgur wheat','tahini','lemons','pita bread','olive oil','za\'atar','sumac','pomegranate'],
    steps:['Blend chickpeas + tahini + lemon + garlic for hummus','Char aubergines over flame, blend with tahini for baba ganoush','Mix bulgur, fine-cut parsley, tomato, lemon for tabbouleh','Fry falafel balls until dark golden crust forms','Arrange everything on large platter with olive oil and za\'atar'],
    tip:'Char the aubergine directly on the gas flame for true smokiness.', pairing:'Arak on ice or pomegranate juice' },

  { id:33, name:'Ethiopian Injera with Doro Wat', region:'Middle Eastern & African', emoji:'🥚', time:'2 days', serves:6, difficulty:'Hard',
    desc:'Sourdough teff flatbread fermented 2 days, topped with spiced berbere chicken stew.',
    ingredients:['500g teff flour','800g chicken legs','3 onions','4 tbsp berbere spice','niter kibbeh (spiced butter)','6 eggs','garlic','ginger','honey','tej (honey wine)'],
    steps:['Mix teff with water, ferment 2-3 days until sour','Cook injera in dry pan — bubbles form on surface, steam-finish','Caramelize onions 1 hour until deep brown','Add berbere, niter kibbeh, chicken — braise 45 min','Add whole boiled eggs, simmer 10 min — serve communally'],
    tip:'The injera fermentation is the backbone — do not rush it.', pairing:'Ethiopian tej (honey wine) or cold water' },

  { id:34, name:'Persian Fesenjan', region:'Middle Eastern & African', emoji:'🍗', time:'1.5 hrs', serves:6, difficulty:'Medium',
    desc:'Braised chicken in a rich walnut and pomegranate molasses stew — ancient Persian khoresh.',
    ingredients:['800g chicken thighs','300g walnuts','150ml pomegranate molasses','2 onions','1 tsp turmeric','1 tsp cinnamon','1 tbsp sugar','saffron','saffron rice to serve'],
    steps:['Toast and finely grind walnuts in food processor','Brown chicken in oil, remove. Fry onions with turmeric.','Add ground walnuts, pomegranate molasses, 300ml water','Return chicken, simmer 1 hour — sauce thickens considerably','Balance sweet/sour with sugar — serve on saffron rice'],
    tip:'The sauce should be the consistency of thick gravy — deep mahogany colour.', pairing:'Pomegranate juice or doogh (yoghurt drink)' },

  { id:35, name:'South African Braai Boerewors', region:'Middle Eastern & African', emoji:'🌀', time:'45 min', serves:6, difficulty:'Easy',
    desc:'Handmade coiled beef and pork sausage with coriander and nutmeg, grilled over wood coals.',
    ingredients:['800g beef mince','200g pork fat','2 tbsp coriander seeds','1 tsp nutmeg','1 tsp allspice','2 tsp salt','1 tsp pepper','50ml red wine vinegar','sausage casings'],
    steps:['Toast and grind coriander seeds coarsely','Mix beef, fat, spices, vinegar until well combined','Stuff into natural casings — do not overfill','Coil into signature spiral, skewer to hold shape','Grill over wood coals medium heat 20 min, turning regularly'],
    tip:'Wood coals only — gas is not braai. Medium heat prevents splitting.', pairing:'Castle Lager or Pinotage red wine' },

  { id:36, name:'Egyptian Koshary', region:'Middle Eastern & African', emoji:'🍚', time:'1 hr', serves:6, difficulty:'Easy',
    desc:'Cairo street food: lentils, rice, pasta and chickpeas crowned with crispy onions and spiced tomato.',
    ingredients:['200g brown lentils','200g short-grain rice','200g small pasta','400g chickpeas','4 onions','400g crushed tomatoes','4 cloves garlic','cumin','coriander','white vinegar','chilli sauce'],
    steps:['Cook lentils, rice, pasta separately and season each','Deep-fry onion slices until dark and crispy','Make dakka sauce: tomatoes + garlic + cumin + vinegar','Layer lentils, rice, pasta, chickpeas in bowl','Crown with crispy onions, drizzle sauce generously'],
    tip:'Each layer must be seasoned individually before assembly.', pairing:'Sugarcane juice or cold water with lemon' },

  { id:37, name:'Turkish Iskender Kebab', region:'Middle Eastern & African', emoji:'🥙', time:'45 min', serves:4, difficulty:'Medium',
    desc:'Döner lamb over torn flatbread, drenched in tomato sauce and brown butter, with yoghurt.',
    ingredients:['600g minced lamb','pide flatbread','300g tomatoes','4 tbsp butter','400g full-fat yoghurt','garlic','sumac','dried oregano','olive oil'],
    steps:['Season and form lamb into döner patties, grill until charred','Make tomato sauce: tomatoes + butter + garlic reduced 15 min','Brown butter in separate pan until nutty','Tear warm flatbread into bowl, top with lamb slices','Pour tomato sauce, drizzle brown butter, dollop cold yoghurt'],
    tip:'The contrast of hot butter and cold yoghurt is essential — serve instantly.', pairing:'Turkish Ayran (yoghurt drink) or black tea' },

  { id:38, name:'West African Jollof Rice', region:'Middle Eastern & African', emoji:'🍅', time:'1 hr', serves:8, difficulty:'Medium',
    desc:'Nigerian party rice cooked in a rich tomato-pepper base until smoky at the bottom.',
    ingredients:['500g long grain rice','600g tomatoes','4 red peppers','2 scotch bonnets','2 onions','chicken stock','tomato paste','bay leaf','thyme','curry powder','palm oil'],
    steps:['Blend tomatoes, peppers, scotch bonnets until smooth','Fry onions in palm oil, add blended sauce — cook 30 min','Add stock, seasonings, bring to boil','Add washed rice, stir once, cover tight on medium heat','Lower to minimum after 10 min — steam 25 min for smoky bottom'],
    tip:'The smoky bottom layer (Party Jollof) is the most prized portion.', pairing:'Chapman cocktail or cold Fanta' },

  { id:39, name:'Israeli Shakshuka', region:'Middle Eastern & African', emoji:'🍳', time:'25 min', serves:4, difficulty:'Easy',
    desc:'Eggs poached in a spiced tomato and pepper sauce with feta, za\'atar and warm laffa bread.',
    ingredients:['8 eggs','800g canned tomatoes','2 red peppers','1 onion','4 cloves garlic','1 tsp cumin','1 tsp paprika','100g feta','za\'atar','flat-leaf parsley','chilli flakes','laffa bread'],
    steps:['Soften onion and pepper in olive oil 8 min','Add garlic, cumin, paprika, chilli — fry 2 min','Add tomatoes, simmer 10 min until thickened','Make 8 wells, crack eggs into each — cover','Cook 4-5 min until whites set but yolks run. Finish with feta and za\'atar.'],
    tip:'Serve straight from the pan — it cools quickly.', pairing:'Strong black coffee or fresh orange juice' },

  { id:40, name:'Yemeni Mandi Lamb', region:'Middle Eastern & African', emoji:'🍚', time:'4 hrs', serves:8, difficulty:'Hard',
    desc:'Whole lamb leg slow-cooked in an underground tandoor over basmati rice infused with smoke.',
    ingredients:['2kg bone-in lamb leg','500g basmati rice','hawayej spice mix','4 tomatoes','2 onions','saffron','smoked butter','dried limes (loomi)','raisins','almonds'],
    steps:['Marinate lamb in hawayej, salt, oil — overnight','Make rice with stock, saffron, dried limes','Place lamb above rice in sealed heavy pot (mimicking tandoor)','Cook at 160°C for 3 hours — lamb should fall apart','Place charcoal ember in foil on rice, drizzle ghee — 5 min smoke'],
    tip:'The smoking step at the end creates the signature mandi flavour.', pairing:'Yemeni chai (cardamom tea)' },

  // ── DESSERTS (5) ─────────────────────────────────────────────────────────
  { id:41, name:'Classic Tiramisu', region:'Desserts', emoji:'🍮', time:'30 min + 6 hrs', serves:10, difficulty:'Medium',
    desc:'Italian mascarpone cream layered with espresso-soaked savoiardi and dusted with dark cocoa.',
    ingredients:['500g mascarpone','6 egg yolks','150g sugar','400ml strong espresso','300g savoiardi biscuits','4 tbsp dark rum','50g dark cocoa powder','200ml whipping cream'],
    steps:['Whisk yolks + sugar in bain marie until thick and pale (zabaione)','Fold mascarpone into zabaione until smooth','Whip cream to soft peaks, fold into mixture gently','Dip savoiardi briefly in espresso+rum — do not soak','Layer biscuits, cream, biscuits, cream — refrigerate 6 hours. Dust cocoa before serving.'],
    tip:'Brief dip only — soggy savoiardi will collapse the structure.', pairing:'Vin Santo or espresso' },

  { id:42, name:'French Crème Brûlée', region:'Desserts', emoji:'🔥', time:'1 hr + chill', serves:6, difficulty:'Medium',
    desc:'Silken vanilla custard beneath a caramelized sugar crust shattered at the table.',
    ingredients:['500ml double cream','6 egg yolks','100g caster sugar','1 vanilla pod','pinch salt','extra sugar for brûlée'],
    steps:['Infuse cream with split vanilla pod — heat until steaming','Whisk yolks + sugar until pale. Slowly pour hot cream in.','Strain into ramekins, place in water bath','Bake 150°C for 35 min — still wobbly in centre','Chill 4 hours. Sprinkle thin sugar layer, brûlée to dark amber.'],
    tip:'Two thin layers of sugar brûléed separately gives a thicker crackle.', pairing:'Sauternes or Champagne' },

  { id:43, name:'Turkish Baklava', region:'Desserts', emoji:'🍯', time:'1.5 hrs', serves:20, difficulty:'Hard',
    desc:'Forty layers of paper-thin filo, Antep pistachios and clarified butter, soaked in rose water syrup.',
    ingredients:['500g filo pastry','300g Antep pistachios','200g clarified butter','400g sugar','200ml water','2 tbsp rose water','1 tbsp lemon juice','1 tsp cinnamon'],
    steps:['Make syrup: sugar + water + lemon, simmer 10 min, add rose water — cool','Layer 20 filo sheets brushing each with clarified butter','Spread pistachio filling, layer remaining 20 sheets','Cut into diamonds before baking at 180°C for 35 min','Pour cold syrup over hot baklava — absorb 4 hours'],
    tip:'Cold syrup on hot baklava (or vice versa) — never both warm.', pairing:'Turkish black tea or strong coffee' },

  { id:44, name:'Mochi Ice Cream', region:'Desserts', emoji:'🍡', time:'1 hr', serves:12, difficulty:'Medium',
    desc:'Hand-rolled Japanese rice cake shells filled with matcha, mango and black sesame ice cream.',
    ingredients:['200g mochiko rice flour','200g sugar','300ml water','cornstarch for dusting','matcha ice cream','mango ice cream','black sesame ice cream'],
    steps:['Mix mochiko, sugar, water in microwave-safe bowl','Microwave 2 min, stir, microwave 1 min more — glossy and sticky','Turn onto cornstarch-dusted surface, knead gently','Roll thin, cut circles — work quickly before cooling','Place ice cream ball, wrap dough, pinch to seal — freeze 1 hour'],
    tip:'Work fast — mochi becomes brittle when it cools. Gloves help.', pairing:'Hojicha tea or cold milk' },

  { id:45, name:'Indian Gulab Jamun', region:'Desserts', emoji:'🟤', time:'45 min', serves:20, difficulty:'Easy',
    desc:'Milk-solid dumplings fried to mahogany, soaked overnight in cardamom rose water syrup.',
    ingredients:['200g khoya (milk solids)','50g flour','1/4 tsp baking soda','2 tbsp milk','ghee for frying','400g sugar','300ml water','cardamom pods','rose water','saffron'],
    steps:['Make syrup: sugar, water, cardamom, rose water — simmer 10 min','Mix khoya, flour, soda, milk into soft dough — rest 10 min','Roll into smooth balls, no cracks allowed','Fry in warm ghee on low heat 8-10 min — slow and even','Soak in warm syrup 30 min. Better the next day.'],
    tip:'Low frying temperature ensures the balls cook through — do not rush.', pairing:'Cardamom chai' },

  // ── BEVERAGES (5) ────────────────────────────────────────────────────────
  { id:46, name:'Japanese Matcha Latte', region:'Beverages', emoji:'🍵', time:'5 min', serves:1, difficulty:'Easy',
    desc:'Ceremonial grade matcha whisked with hot water and steamed oat milk into a smooth vivid green latte.',
    ingredients:['2 tsp ceremonial matcha','30ml hot water (75°C)','200ml oat milk','1 tsp honey or syrup','bamboo chasen whisk'],
    steps:['Sift matcha into bowl to remove lumps','Add 75°C water — too hot destroys flavour','Whisk in W-M motion until frothy','Steam oat milk to 65°C — swirl to microfoam','Pour milk over matcha, create latte art if desired'],
    tip:'75°C water is essential — boiling water makes matcha bitter.', pairing:'Wagashi (Japanese sweet' },

  { id:47, name:'Indian Mango Lassi', region:'Beverages', emoji:'🥭', time:'5 min', serves:4, difficulty:'Easy',
    desc:'Thick chilled drink blending ripe Alphonso mango pulp with whole milk yoghurt, cardamom and rose water.',
    ingredients:['400g ripe mango pulp (Alphonso)','400g full-fat yoghurt','200ml cold milk','2 tbsp sugar','1/2 tsp cardamom','1 tbsp rose water','ice cubes','pistachios to garnish'],
    steps:['Blend mango pulp until perfectly smooth','Add yoghurt, milk, sugar, cardamom — blend 1 min','Taste — adjust sugar and cardamom','Add rose water, blend 10 seconds','Serve over ice, garnish with crushed pistachios'],
    tip:'Alphonso mango is non-negotiable — it is the most aromatic variety.', pairing:'Samosas or pakoras' },

  { id:48, name:'Cold Brew Coffee', region:'Beverages', emoji:'☕', time:'16 hrs steep', serves:6, difficulty:'Easy',
    desc:'Coarsely ground single-origin beans steeped cold for 16 hours — naturally sweet, zero bitterness.',
    ingredients:['150g coarse-ground single origin coffee','1L cold filtered water','ice','optional: oat milk, simple syrup'],
    steps:['Combine coffee and cold water in jar — stir to saturate','Cover loosely, refrigerate 14-16 hours','Pour through fine mesh strainer + paper filter','Dilute concentrate 1:1 with water or milk','Serve over ice — keeps 2 weeks refrigerated'],
    tip:'Grind size matters enormously — coarse only. Fine grind = sludge.', pairing:'Dark chocolate or cardamom biscuit' },

  { id:49, name:'Mexican Horchata', region:'Beverages', emoji:'🤍', time:'20 min + 4 hrs', serves:8, difficulty:'Easy',
    desc:'Creamy agua fresca of soaked white rice and cinnamon blended until smooth and strained ice cold.',
    ingredients:['200g long grain white rice','1.5L water','1 cinnamon stick','100g sugar','1 tsp vanilla extract','1/2 tsp cinnamon powder','ice'],
    steps:['Soak rice and cinnamon stick in 500ml water — 4 hours','Blend soaked rice with soaking water until very smooth','Add remaining water, sugar, vanilla — blend again','Strain through fine cloth twice until silky smooth','Chill. Stir before serving. Serve over ice with cinnamon dust.'],
    tip:'Double straining through muslin gives the silkiest texture.', pairing:'Tacos, tamales or churros' },

  { id:50, name:'Persian Rose Sharbat', region:'Beverages', emoji:'🌹', time:'10 min', serves:6, difficulty:'Easy',
    desc:'Ancient chilled Persian drink of rose water syrup, basil seeds and lime — delicately floral.',
    ingredients:['60ml rose water','120ml rose syrup','1 tbsp basil seeds (tukmaria) soaked','1L cold water','3 tbsp lime juice','ice','dried rose petals','mint sprigs'],
    steps:['Soak basil seeds in cold water 15 min until they swell (gelatinous)','Mix rose syrup and rose water in pitcher','Add cold water and lime juice — stir well','Taste — adjust sweetness and acidity','Add swollen basil seeds, ice, rose petals and mint — serve immediately'],
    tip:'Soaked basil seeds have a satisfying texture — allow full 15 min swell.', pairing:'Persian sweets like nan-e berenji' },
]

export const getDishById = (id) => dishes.find(d => d.id === Number(id))
export const getByRegion = (region) => dishes.filter(d => d.region === region)
export const allRegions = [...new Set(dishes.map(d => d.region))]
