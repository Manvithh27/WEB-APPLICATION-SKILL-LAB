(() => {
  'use strict';

  /* ============================================================
     1. CURATED OFFLINE WORDLIST (Target: 1,024 unique words)
        1,024 = 2^10 => 10 bits of entropy per uniformly chosen word
     ============================================================ */
  const WORDLIST_RAW = [
    // Nature & Landscapes
    'acorn','alder','alpine','amber','anchor','anemone','antler','apple','apricot','arch',
    'arroyo','ash','aspen','aster','atlas','atoll','aurora','autumn','avalanche','azalea',
    'bamboo','banjo','banyan','barge','barley','barrel','basalt','basin','basket','bastion',
    'beacon','beaker','beaver','beech','beetle','bell','berry','birch','bison','blade',
    'blanket','blaze','blizzard','bloom','blossom','bluff','bobcat','boulder','bouquet','breeze',
    'briar','bridge','brisk','bronze','brook','broom','bucket','buckle','buffalo','bulb',
    'bundle','buoy','burrow','butter','button','cabin','cactus','cairn','camel','camper',
    'canal','candle','canopy','canyon','cape','caramel','carbon','cardinal','cargo','carpet',
    'carrot','carton','carve','cascade','cashew','castle','catnip','cavern','cedar','cellar',
    'cello','ceramic','chalet','chalk','chamber','channel','chapel','charcoal','charm','chasm',
    'cherry','chestnut','chime','chimney','chrome','cider','cinder','cinema','cinnamon','circle',
    'cirrus','citron','citrus','clasp','clay','clearing','cliff','clover','cluster','coach',
    'coast','cobble','cobalt','cobweb','cocoa','coconut','coffee','comet','compass','condor',
    'conifer','copper','coral','cord','cornet','cosmos','cotton','cougar','courtyard','cove',
    'cradle','crane','crater','creek','crest','cricket','crimson','crocus','croissant','crown',
    'crystal','cuckoo','cupboard','current','curtain','cushion','cypress','daffodil','dagger','dahlia',
    // Everyday Objects & Architecture
    'daisy','dandelion','lantern','delta','denim','desert','dewdrop','dial','diamond','dinghy',
    'dipper','dish','dock','domino','donkey','doorway','dove','draft','dragon','drawer',
    'dream','drift','drizzle','drum','dune','dusk','eagle','earring','easel','ebony',
    'echo','eclipse','eddy','egret','elder','elm','ember','emerald','enamel','engine',
    'envelope','equinox','ermine','estuary','fable','falcon','faucet','feather','fennel','fern',
    'ferry','fiddle','field','fig','finch','fir','firefly','fjord','flannel','flask',
    'flax','fleece','flicker','flint','flora','flute','foam','fog','foliage','forest',
    'forge','fork','fossil','fountain','foxglove','frame','frost','funnel','furrow','gable',
    'galaxy','galley','garden','garland','garnet','gate','gazelle','gecko','geyser','gibbon',
    'ginger','glacier','glade','glass','glider','globe','glove','glow','gold','gondola',
    'goose','gorge','granite','grape','gravel','green','griffin','grotto','grove','gull',
    'gust','gutter','halo','hammock','harbor','harp','harvest','hatch','haven','hawk',
    'hazel','hearth','heather','hedge','helmet','hemlock','heron','hickory','hill','hinge',
    'hollow','honey','horizon','horn','hound','hubcap','humming','husk','hyacinth','ibis',
    'icicle','igloo','iguana','indigo','inkwell','inlet','iris','iron','island','ivory',
    'jacket','jade','jaguar','jasmine','jasper','javelin','jelly','jersey','jetty','jewel',
    // Arts, Music, Science & Food
    'jigsaw','juniper','kayak','kelp','kernel','kettle','keyhole','kiln','kiosk','kite',
    'knack','knoll','knot','koala','ladder','ladle','lagoon','lake','lamp','larch',
    'lark','lasso','latch','laurel','lava','lavender','leaf','ledge','lemon','lens',
    'leopard','letter','lichen','lilac','lily','lime','linden','linen','linnet','lintel',
    'lizard','llama','locket','locust','lodge','loft','logic','logbook','loam','loop',
    'lotus','lounge','lumber','lunar','lute','lynx','lyre','magnet','magpie','mahogany',
    'mailbox','mallet','mango','mantle','maple','marble','marigold','marina','marmot','marsh',
    'martin','mason','mast','match','meadow','melody','melon','menu','mercury','mesa',
    'meteor','mica','midge','millet','mimosa','mineral','minnow','mint','mirror','mistle',
    'mitten','mocha','model','monarch','moon','moose','moraine','moss','moth','mound',
    'mouse','muffin','mulch','mural','muse','musk','mustard','myrtle','napkin','nebula',
    'nectar','needle','nest','nettle','newt','nickel','night','nimbus','noodle','north',
    'notch','notebook','nova','nutmeg','oak','oar','oasis','oatmeal','obelisk','oboe',
    'ocean','ochre','octave','olive','omega','onion','onyx','opal','orange','orbit',
    'orchard','orchid','oregano','oriole','osprey','otter','outcrop','oval','oven','owl',
    'oyster','paddle','padlock','pagoda','pail','palace','palette','palm','panda','panel',
    // Craft, Tools, Travel & Weather
    'pansy','panther','pantry','paper','papaya','parade','parchment','park','parrot','parsley',
    'pasta','pastel','patch','path','pavilion','peach','peacock','peak','peanut','pear',
    'pearl','pebble','pecan','pelican','pen','pencil','pendulum','penguin','peony','pepper',
    'perch','periwinkle','petal','pewter','pheasant','piano','picnic','pier','pigeon','pillar',
    'pillow','pilot','pine','pinwheel','piper','pistachio','pitcher','pivot','plain','planet',
    'plank','plant','plaza','plover','plum','plume','pocket','pod','poetry','pointer',
    'pollen','pond','pony','poplar','poppy','porch','portal','possum','pottery','pouch',
    'prairie','pretzel','primrose','prism','prong','puffin','pulse','pumpkin','puzzle','pyramid',
    'quail','quarry','quartz','quasar','quiche','quill','quilt','quince','quiver','rabbit',
    'raccoon','radar','radish','raft','railing','rain','rainbow','raisin','rake','rambler',
    'rampart','ranch','rapids','raspberry','rattan','raven','ravine','rayon','recess','record',
    'redwood','reed','reef','relay','relic','resin','rhythm','ribbon','ridge','ripple',
    'river','rivet','robin','rocket','roost','rosemary','rotunda','rowboat','ruby','rudder',
    'ruin','rune','russet','rye','sable','saddle','saffron','sage','sail','sailor',
    'salmon','salon','salt','sand','sandal','sapling','sapphire','satchel','satin','saucer',
    'savanna','sawmill','scarf','scone','scoop','scooter','scroll','sculpt','scythe','seal',
    // Sky, Earth, Animals & Home
    'season','seat','seed','sequoia','serene','sesame','shadow','shallot','shale','shark',
    'shawl','shell','shelter','shingle','ship','shoal','shovel','shrew','shrub','shutter',
    'shuttle','sierra','signal','silk','silo','silver','sitar','skate','sketch','skiff',
    'skillet','sky','skylark','slate','sled','sleeve','slope','sluice','smile','smock',
    'snow','soap','socket','sofa','solar','solace','song','sorrel','sound','spade',
    'sparrow','spindle','spire','splash','sponge','spool','spoon','spore','spring','spruce',
    'squash','squirrel','stable','stack','stage','stairs','stamp','star','starling','statue',
    'steam','steel','steep','stem','stencil','steppe','stilt','stitch','stone','stork',
    'storm','stove','strand','strap','straw','stream','string','stripe','studio','stump',
    'sugar','sumac','summit','sun','sundial','sunbeam','sunset','surf','swallow','swan',
    'sweater','sweet','swift','swing','switch','swirl','sycamore','symbol','table','tablet',
    'tackle','taffy','talon','tangerine','taper','tapir','tarmac','tartan','tassel','teapot',
    'teak','tease','temple','tendril','tent','terrace','terrier','thatch','thimble','thistle',
    'thorn','thrush','thumb','thyme','ticket','tide','tiger','tile','timber','tinsel',
    'toast','toffee','token','tomato','tonal','tonic','topaz','torch','torrent','tortoise',
    'toucan','tower','track','trail','train','trampoline','tray','trellis','trestle','triangle',
    // Additional Distinct Words (to reach 1,024 cleanly)
    'trinket','tripod','trivet','trolley','trombone','trophy','trout','trowel','trumpet','trunk',
    'tuba','tulip','tumble','tundra','tunnel','turban','turkey','turnip','turtle','tusk',
    'twig','twilight','twine','umbrella','umber','urchin','utensil','valley','valve','vanilla',
    'vault','vector','velvet','veranda','verge','verse','vessel','vest','vial','viaduct',
    'vibrato','villa','vine','violet','violin','visor','vista','vortex','voyage','waffle',
    'wagon','wallaby','walnut','walrus','wander','wardrobe','warbler','wash','wasp','watch',
    'water','wave','wax','weasel','weather','weave','wedge','welder','well','whale',
    'wheat','wheel','whisper','whistle','wicket','wigeon','willow','winch','wind','window',
    'wing','winter','wire','wisteria','wombat','wood','wool','wren','wrench','yacht',
    'yam','yarn','yarrow','year','yeast','yew','yodel','yoke','yucca','zebra',
    'zenith','zephyr','zero','zinc','zinnia','zipper','zone','accordion','acoustics','adobe',
    'agate','albatross','almond','alpaca','amaranth','amphora','antelope','anvil','apparel','apron',
    'aqueduct','archway','argyle','armadillo','aroma','arrow','artichoke','asteroid','avocado','awning',
    'badger','bagel','bakery','balcony','ballast','balloon','balsam','bandana','bangle','banner',
    'banquet','bantam','barium','barnacle','barometer','barrack','basil','basilisk','bayberry','bayou',
    'bazaar','bead','beagle','beanstalk','belfry','bellows','beluga','bergamot','billiard','bilberry',
    'binaural','biscuit','bittern','blackberry','blimp','bluebell','bluebird','bobbin','bobsled','bodega',
    'bolster','bonnet','bonsai','bookcase','bookend','bootlace','borax','botany','bramble','brass',
    'brazier','bread','breaker','bristle','broccoli','brooch','brush','buckeye','buckskin','bugle',
    'bulrush','bungalow','bunting','burgundy','burnish','bushel','buttercup','butternut','cabbage','caboose',
    'cadenza','calcite','calico','caliper','calyx','camellia','canary','canister','cantata','canteen',
    'capybara','caravan','caraway','cardigan','caribou','carnelian','carousel','carpentry','carriage','casaba',
    'cassava','cassowary','catalog','catamaran','cathedral','cauldron','cayenne','celadon','celery','centaur',
    'cerulean','chamois','chariot','cheddar','checkers','cheetah','cherrywood','chevrons','chickadee','chickpea',
    'chicory','chili','chinchilla','chipmunk','chisel','chocolate','chord','chorus','chrysalis','chutney',
    'cicada','cilantro','citadel','clarinet','clavier','cleaver','clementine','clinker','clipper','cloak',
    'clockwork','cloud','cobbler','cockatoo','codex','coffer','cogwheel','colander','collard','colonnade',
    'coltsfoot','column','conch','confetti','console','convent','cookware','coracle','corduroy','coriander',
    'cormorant','cornflower','corridor','cottage','cotter','couplet','courier','cowbell','cowslip','crabapple',
    'cracker','craft','cranberry','crayon','credence','crevice','croquet','crossbar','crowbar','crucible',
    'crumpet','crutch','cucumber','cufflink','culvert','cumin','cupcake','curlew','currant','custard',
    'cutlery','cyclone','cylinder','cymbal','damsel','damson','darner','dashboard','daybreak','daylily',
    'decagon','decanter','delphinium','derby','desk','diadem','diapason','diorama','dirigible','diurnal',
    'dodo','dogwood','dolmen','dolphin','dormouse','dovetail','downpour','dragonfly','drapery','dromedary',
    'droplet','drumstick','duckling','duffel','dulcimer','dumpling','dungaree','dustpan','earmuff','earwig',
    'echidna','edelweiss','eggplant','eider','elbow','elderberry','elephant','emblem','emeraldine','emu',
    'endive','enigma','epee','epoch','esker','espresso','eucalyptus','evening','evergreen','eyeglass',
    'eyepiece','fabric','facade','falsetto','fanfare','fantail','farmstead','farthing','fastener','fathom',
    'federation','feldspar','felicity','ferret','festival','festoon','fibula','fiefdom','filigree','filter',
    'firewood','fishtail','flagon','flagstone','flamingo','flatboat','flaxseed','floret','flounder','flourish',
    'flume','flurry','flywheel','footpath','foothill','footprint','footstool','foreman','foremast','forgery',
    'forsythia','fortress','foundry','foxhound','foxtrap','fragment','frangipani','freesia','fresco','frigate',
    'fritter','froglet','frontage','frosting','fruitcake','fulcrum','furlong','furnace','galleon','gallop',
    'galosh','gambrel','gannet','gardenia','gargoyle','garrison','gaslight','gateway','gauntlet','gazebo',
    'gelatin','gemstone','generator','gentian','geranium','gerbil','ginkgo','giraffe','glamour','gladiola',
    'glockenspiel','glowworm','gnarled','goblet','goldfinch','goldfish','gong','gooseberry','gopher','gossamer',
    'gourd','grain','gramophone','granary','granola','grapefruit','grassland','grater','gravy','grebe',
    'greenhouse','gridiron','griddle','grindstone','grosbeak','groundhog','grouse','guava','guillemot','guinea',
    'guitar','gumball','gumdrop','gurnard','gypsum','haberdash','haddock','hailstone','hairpin','halcyon',
    'halibut','hallway','halter','hamlet','handbell','handcart','handkerchief','handrail','hangar','harbinger',
    'hardwood','harebell','harlequin','harmonica','harpoon','harpsichord','harrier','hatchet','hatchway','hawthorn',
    'hayloft','haystack','hazelnut','headband','headlamp','headland','headrest','headwind','heartbeat','hedgehog',
    'hedgerow','helipad','heliotrope','helm','hemisphere','henna','herbarium','heritage','hibiscus','hideaway',
    'highland','highway','hillside','hilltop','hinterland','hoarfrost','hobnail','hogshead','holly','hollyhock',
    'holster','homestead','honeybee','honeycomb','honeysuckle','hoodie','hoofprint','hopscotch','hornbeam','hornet',
    'horseshoe','horsetail','hotbed','hourglass','houseboat','huckleberry','hull','humidor','hurdle','hurricane',
    'hutch','hydrangea','hydrofoil','hyssop','ibex','iceberg','icebox','icecap','ichor','icon',
    'imprint','incense','incline','index','inkblot','inkstone','inlay','insect','instep','interval',
    'ironbark','ironwood','islet','isobar','isthmus','jackal','jackdaw','jackknife','jadeite','jamboree',
    'jarful','jaunt','jellied','jerboa','jerkin','jetsam','jibsail','jingle','jockey','jonquil',
    'journal','joust','jubilee','jujube','jukebox','jumper','junction','jungle','junipery','kale',
    'kaleidoscope','kangaroo','kapok','katydid','kazoo','keepsake','kerchief','kestrel','kettlebell','keynote',
    'keycap','keypad','keystone','khakis','kickstand','killdeer','kimono','kindling','kingfisher','kinkajou',
    'kitchen','knapsack','kneecap','knife','knight','knitwear','knob','knocker','knotwork','komodo',
    'krill','kumquat','laburnum','lacewing','lacing','lacquer','ladybug','lakebed','lakeside','lambskin',
    'laminaria','lamppost','lampshade','lance','landmark','landmass','landscape','langoustine','lanyard','lapel',
    'lapwing','larder','larkspur','lathe','lattice','launchpad','laundry','laver','lawmaker','lawnmower',
    'lazuli','leafhopper','leaflet','lean','leather','ledger','leeward','lemming','lemonade','lemur',
    'lentil','leotard','letterpress','lettuce','leveret','library','lifeboat','lifeline','lightbulb','lighthouse',
    'lightning','limestone','limpet','limpid','linchpin','lineup','linoleum','lint','lioness','lipstick',
    'liquid','listener','litmus','livery','loadstone','lobster','locksmith','locomotive','lodestar','logjam',
    'logwood','loiter','lollipop','longboat','longbow','longhorn','loofah','loom','loophole','lorikeet',
    'loris','loudspeaker','loveseat','lozenge','lucerne','luggage','lullaby','luminous','lunchbox','lupine',
    'luster','lychee','lyrebird','macadamia','macaron','mackerel','madder','madras','magma','magnolia',
    'mailbag','mainsail','mainstay','maize','malachite','mallard','mallow','mamba','mandarin','mandolin',
    'manganese','mangrove','manor','mansard','mantel','manuscript','maracas','marbled','mariner','marjoram',
    'market','marlin','marmalade','marquee','marrow','marshland','marshmallow','marsupial','marzipan','mascot',
    'matchbox','matinee','matrimony','mattock','mattress','mayapple','mayfly','maypole','mazer','meadowlark',
    'meander','measure','medallion','medicine','medlar','meerkat','megaphone','melodeon','membrane','memento',
    'menagerie','meniscus','mercer','meridian','meringue','merino','merlin','mermaid','merry','mesquite',
    'metalwork','metronome','mezzanine','microcosm','microphone','midday','midnight','midsummer','milestone','millpond',
    'millstone','millwright','mime','minaret','mincemeat','mink','minstrel','mirage','mirador','mirth',
    'mischief','mist','mockingbird','modest','mohair','molasses','molehill','mollusk','monastery','mongoose',
    'monitor','monolith','monsoon','monument','moonbeam','moonlight','moonrise','moonstone','moorhen','moorland',
    'mop','morel','morn','mortar','mosaic','mosquito','motherland','motley','motto','mouflon',
    'mountain','mourning','mousepad','mouthpiece','movement','mudflat','mudstone','mugwort','mulberry','mullion',
    'muntin','muscat','mushroom','muskrat','muslin','mustang','mynah','mystic','nadir','nailhead',
    'nankeen','narcissus','narwhal','nasturtium','nautilus','navigator','necklace','necktie','needlework','neighbor',
    'nematode','nephew','neptune','neroli','nestling','network','newspaper','newtlet','nightcap','nightfall',
    'nighthawk','nightjar','nightshade','niter','nobility','nocturne','nomad','nonagon','nook','nordic',
    'northstar','nosegay','nostalgia','notation','nougat','novella','nozzle','nucleus','nugget','numeral',
    'nursery','nutcracker','nuthatch','nutshell','oaken','oarlock','oatcake','obsidian','ocelot','octagon',
    'octant','octopus','odometer','odyssey','offshore','oilcloth','oilskin','oleander','olivewood','omelet',
    'omnibus','onlooker','oolite','openwork','opera','opossum','optician','orangutan','oratorio','orchestra',
    'ore','organ','organza','origami','ornament','oropendola','orris','ostrich','otolith','ounce',
    'outpost','outrigger','overcast','overcoat','overhang','overland','overlook','overture','owlet','oxbow',
    'oxeye','oxlip','ozone','pacemaker','packet','paddock','pageant','pagan','painter','palanquin',
    'palisade','palmetto','pampas','pancake','pangolin','panorama','pantheon','pantomime','paperback','paperweight',
    'papyrus','parable','parachute','paradise','paradox','paraffin','parakeet','parapet','parasol','parcel',
    'parch','pardon','pare','paring','parkland','parlor','parmesan','parquet','parry','parsnip',
    'partridge','passage','passenger','passkey','passport','pastime','pastoral','pastry','pasture','patchwork',
    'patio','patina','patrol','pattern','pauldron','pavement','pawpaw','peaberry','peace','peachy',
    'peacoat','peaked','peanutty','pearmain','peasant','peat','pebblebed','pecten','pedal','pedestal',
    'pediment','peeler','peephole','pegasus','pegboard','pelagic','pelerine','pellet','pelmet','pelvis',
    'pendant','peninsula','pennant','penny','pensieve','pentagon','penthouse','peppermint','percolate','peregrine',
    'pergola','peridot','periscope','periwig','permafrost','perry','persimmon','peruke','pesto','petiole',
    'petrel','petrichor','petroglyph','petticoat','pewee','phalanx','phantom','pharos','phenom','phial',
    'phlox','phoenix','phonograph','phosphor','photo','piccolo','pickaxe','pickerel','pickles','pictogram',
    'pilaster','piebald','piecrust','pierhead','pigment','pike','pilgrim','pillbox','pinewood','pimpernel',
    'pinata','pincers','pincushion','pinecone','pineapple','pinfeather','pinfold','pinion','pinky','pinnace',
    'pinnacle','pioneer','pipkin','pipit','pirogue','pisces','pitch','pitchfork','pixie','placard',
    'plaid','planchet','planter','plaque','plaster','plateau','platform','platypus','playbill','playhouse',
    'playmate','playpen','playroom','pleat','plectrum','plinth','plowman','plumage','plumb','plumber',
    'plumeria','plunge','plush','plywood','pocketbook','pochard','podium','poinsettia','polar','polestar',
    'polka','polliwog','polo','polygala','pomade','pomander','pomelo','pompadour','pompon','poncho',
    'pontoon','pooch','popcorn','popover','porcelain','porcupine','porphyry','porpoise','porridge','portage',
    'portico','portrait','posset','postage','postcard','postern','postmark','potash','potato','pothole',
    'potpourri','poultry','powder','power','praline','prance','prank','precept','preen','prelude',
    'prepaid','preserve','press','presto','pretend','pretext','prickle','pride','priest','primal',
    'primer','prince','printer','printout','priority','prismoid','private','process','prodigy','profile',
    'program','project','prologue','promenade','promise','prompt','pronghorn','propeller','property','prophet',
    'proposal','prospect','protege','protocol','proverb','prow','prudent','pruner','psaltery','ptarmigan',
    'pudding','puddle','pueblo','puffball','pullover','pulpit','pulsar','pumice','punchbowl','punnet',
    'puppet','purple','purser','purslane','pursuit','putty','pygmy','pylon','pyrite','python',
    'quadrant','quadruped','quagmire','quahog','quaint','quaker','quality','quantum','quarryman','quarter',
    'quartet','quarto','quaver','quay','queen','quell','quench','query','quest','queue',
    'quicklime','quicksand','quiet','quietude','quillwork','quincunx','quinoa','quintet','quip','quirt',
    'quittance','quiz','quoin','quokka','quoll','quorum','quota','quote','quotient','rabbet',
    'raceway','rack','raconteur','radiance','radiator','radium','raffia','rafter','ragtime','railcar',
    'railroad','raincoat','raindrop','rainfall','rainforest','rainsong','raised','raker','ramble','ramekin',
    'ramie','ramp','ramshackle','random','ranger','ransom','raptor','rarebit','rascal','ratchet',
    'ration','rattle','raw','razor','reach','reader','reamer','reaper','reason','rebate',
    'rebound','rebuke','recipe','recital','recluse','recoil','recorder','redbird','redbud','redcap',
    'redcoat','redeem','redfin','redstart','reducer','redwing','refectory','referee','refill','refiner',
    'reflect','reflex','reform','refrain','refuge','regalia','regatta','regency','region','register',
    'reindeer','rejoice','relax','reliance','relish','remake','remedy','remnant','remote','render',
    'renew','rennet','renown','repair','repeater','replica','repose','reprint','republic','request',
    'requiem','reroute','rescue','research','reserve','reside','resolve','resort','respect','respite',
    'response','restful','restore','result','retail','retainer','reticle','retort','retreat','return',
    'reunion','revel','revelry','revere','reverse','revert','review','revise','revival','revolve',
    'reward','rhino','rhododendron','rhubarb','rhyme','rib','ribcage','rice','rickrack','riddle',
    'rider','ridgeline','riding','rigging','right','rigor','rill','rim','rime','rind',
    'ring','ringlet','ringtail','rinse','riot','ripcord','ripen','rise','riser','risotto',
    'ritual','rival','riverbed','riverbank','roadbed','roadrunner','roadway','roamer','roast','roasting',
    'robe','robot','rocker','rocketry','rockfish','rocky','rococo','rod','rodent','rodeo',
    'roller','romance','romper','roof','roofer','rooftop','rook','rookery','room','roommate',
    'root','rootlet','rope','ropemaker','ropeway','rosary','rose','rosebud','rosehip','rosette',
    'rosewood','rosin','roster','rotary','rotate','rotor','rotten','rotund','rough','roulette',
    'round','roundel','route','router','routine','rover','row','rowan','rowel','rower',
    'royal','royalty','rubber','rubble','rucksack','ruddy','rue','ruff','ruffian','ruffle',
    'rug','rugger','ruler','ruling','rum','rumble','rummage','rumor','run','runaway',
    'rundown','runner','runway','rural','rush','rust','rustic','rustle','rut','rutabaga'
  ];

  // Deduplicate and take exactly 1,024 clean words (10 bits/word)
  const WORDLIST = (() => {
    const seen = new Set();
    const out = [];
    for (const raw of WORDLIST_RAW) {
      const w = raw.toLowerCase().trim();
      if (/^[a-z]{3,14}$/.test(w) && !seen.has(w)) {
        seen.add(w);
        out.push(w);
        if (out.length === 1024) break;
      }
    }
    return out;
  })();

  /* ============================================================
     2. COMMON PASSWORDS, PHRASES & KEYBOARD PATTERNS (OFFLINE)
     ============================================================ */
  const COMMON_PASSWORDS = new Set([
    'password','password1','password123','passw0rd','p@ssw0rd','p@ssword','pass123','pass1234',
    '123456','1234567','12345678','123456789','1234567890','12345','1234','111111','000000',
    '654321','987654321','123123','123321','666666','7777777','88888888','112233','121212',
    'qwerty','qwerty123','qwertyuiop','qwert','qazwsx','1qaz2wsx','1q2w3e4r','asdfgh','asdfghjkl',
    'zxcvbn','zxcvbnm','zaq12wsx','letmein','welcome','welcome1','admin','administrator','root',
    'login','guest','test','testing','demo','sample','default','changeme','secret','master',
    'monkey','dragon','princess','sunshine','iloveyou','lovely','football','baseball','basketball',
    'soccer','hockey','shadow','superman','batman','starwars','matrix','killer','ninja','trustno1',
    'freedom','whatever','computer','internet','network','security','secure','access','diamond',
    'michael','jessica','ashley','charlie','daniel','joshua','andrew','matthew','hunter','buster',
    'ginger','pepper','cheese','cookie','coffee','chocolate','banana','orange','purple','yellow',
    'flower','summer','winter','spring','autumn','fall','holiday','forever','heaven','angel',
    'troubadour','tr0ub4d0ur','tr0ub4dor','abc123','abcd1234','abcdef','abcdefg','abcdefgh',
    'correcthorsebatterystaple','password!','admin123','admin1234','root123','qwerty1'
  ]);

  const FAMOUS_PHRASES = [
    'to be or not to be',
    'i love you',
    'may the force be with you',
    'live laugh love',
    'correct horse battery staple',
    'the quick brown fox',
    'all your base',
    'hello world',
    'winter is coming',
    'hakuna matata',
    'carpe diem',
    'keep calm and carry on',
    'no place like home',
    'elementary my dear watson',
    'break a leg',
    'once upon a time',
    'happily ever after'
  ];

  const COMMON_BASE_WORDS = new Set([
    'password','pass','passw0rd','admin','root','user','login','welcome','letmein','qwerty',
    'summer','winter','spring','autumn','fall','january','february','march','april','june','july',
    'august','september','october','november','december','monday','friday','sunday','weekend',
    'football','soccer','basketball','hockey','baseball','tennis','dragon','monkey','tiger','shadow',
    'sunshine','iloveyou','love','secret','secure','security','college','school','university','student',
    'company','office','family','friends','happy','cookie','coffee','pizza','music','matrix','starwars',
    'pokemon','batman','superman','ninja','hunter','princess','master','freedom','diamond','angel',
    'troubadour','testing','sample','default','guest','changeme','hello','world','forever','magic'
  ]);

  const KEYBOARD_ROWS = [
    '1234567890-=',
    '!@#$%^&*()_+',
    'qwertyuiop[]\\',
    'asdfghjkl;\'',
    'zxcvbnm,./',
    'qazwsxedcrfvtgbyhnujmikolp'
  ];

  const LEET_MAP = {
    '@': 'a', '4': 'a', '8': 'b', '3': 'e', '6': 'g', '9': 'g',
    '!': 'i', '1': 'l', '|': 'l', '0': 'o', '5': 's', '$': 's',
    '7': 't', '+': 't', '2': 'z'
  };

  function normalizeLeet(str) {
    return str.toLowerCase().split('').map((ch) => LEET_MAP[ch] || ch).join('');
  }

  /* ============================================================
     3. PATTERN-FIRST PASSWORD / PASSPHRASE ANALYSIS ENGINE
        Follows NIST SP 800-63B principles: length & unpredictability
        over mandatory uppercase/number/symbol requirements.
     ============================================================ */
  function findKeyboardWalks(lower) {
    const found = new Set();
    const minLen = 4;
    for (const row of KEYBOARD_ROWS) {
      const rev = row.split('').reverse().join('');
      for (let i = 0; i <= row.length - minLen; i++) {
        const sub = row.slice(i, i + minLen);
        const subRev = rev.slice(i, i + minLen);
        if (lower.includes(sub)) found.add(sub);
        if (lower.includes(subRev)) found.add(subRev);
      }
    }
    return Array.from(found);
  }

  function findSequentialRuns(lower) {
    const hits = [];
    let run = 1;
    let dir = 0;
    let startIdx = 0;
    for (let i = 1; i < lower.length; i++) {
      const prev = lower.charCodeAt(i - 1);
      const curr = lower.charCodeAt(i);
      const isAlphaPair = prev >= 97 && prev <= 122 && curr >= 97 && curr <= 122;
      const isDigitPair = prev >= 48 && prev <= 57 && curr >= 48 && curr <= 57;
      const diff = curr - prev;
      if ((isAlphaPair || isDigitPair) && (diff === 1 || diff === -1) && (dir === 0 || diff === dir)) {
        run += 1;
        dir = diff;
      } else {
        if (run >= 4) hits.push(lower.slice(startIdx, i));
        run = 1;
        dir = 0;
        startIdx = i;
      }
    }
    if (run >= 4) hits.push(lower.slice(startIdx));
    return hits;
  }

  function findRepeatedChunks(lower) {
    const issues = [];
    if (/(.)\1{2,}/.test(lower)) {
      issues.push('Repeated identical characters (e.g., aaa or 111)');
    }
    if (/(.{2,6})\1{2,}/.test(lower)) {
      issues.push('A short pattern repeats 3 or more times consecutively');
    } else if (/^(.{3,})\1+$/.test(lower)) {
      issues.push('The entire string is one repeated block');
    }
    return issues;
  }

  function analyzePassword(input) {
    const value = typeof input === 'string' ? input : '';
    const trimmed = value.trim();
    const len = value.length;

    if (len === 0) {
      return { empty: true };
    }

    const lower = value.toLowerCase();
    const normalized = normalizeLeet(value);
    const collapsedPhrase = lower.replace(/[-_./\\]+/g, ' ').replace(/\s+/g, ' ').trim();

    // Tokenize into words for passphrase detection
    const rawTokens = trimmed
      .split(/[\s\-_./\\,;:]+/)
      .map((t) => t.trim())
      .filter((t) => t.length >= 2);
    const lowerTokens = rawTokens.map((t) => t.toLowerCase());
    const uniqueTokens = new Set(lowerTokens);

    const hasSeparators = /[\s\-_./\\]/.test(trimmed);
    const isPassphraseCandidate = hasSeparators && rawTokens.length >= 3;
    const repeatedWordCount = lowerTokens.length - uniqueTokens.size;
    const distinctWordCount = uniqueTokens.size;
    const avgWordLen = rawTokens.length
      ? rawTokens.reduce((sum, w) => sum + w.length, 0) / rawTokens.length
      : 0;

    // Checks & signals
    const isExactCommon =
      COMMON_PASSWORDS.has(lower) ||
      COMMON_PASSWORDS.has(normalized) ||
      COMMON_PASSWORDS.has(lower.replace(/[^a-z0-9]/g, ''));

    const matchedFamousPhrase = FAMOUS_PHRASES.find((phrase) =>
      collapsedPhrase.includes(phrase) ||
      collapsedPhrase.replace(/\s+/g, '').includes(phrase.replace(/\s+/g, ''))
    );

    const hasYearPattern = /(?:19\d{2}|20\d{2})/.test(value);
    const hasDatePattern = /\b(?:\d{1,2}[-/]\d{1,2}[-/]\d{2,4}|\d{8})\b/.test(value);
    const strippedAlpha = normalized.replace(/[^a-z]/g, '');
    const usesCommonBaseWithExtras =
      !isExactCommon &&
      COMMON_BASE_WORDS.has(strippedAlpha) &&
      len <= 18;
    const hasPredictableSuffix =
      /[a-zA-Z]{3,}(?:\d{1,4}[!@#$%^&*?.]*|[!@#$%^&*?.]{1,3})$/.test(trimmed) &&
      !isPassphraseCandidate;

    const keyboardWalks = findKeyboardWalks(lower);
    const sequentialRuns = findSequentialRuns(lower);
    const repeatedChunks = findRepeatedChunks(lower);
    const uniqueCharCount = new Set(lower.split('')).size;
    const lowCharDiversity = len >= 6 && uniqueCharCount <= Math.max(2, Math.floor(len * 0.3));
    const singleWordOrVeryShortTokens = isPassphraseCandidate && avgWordLen < 3.2;

    // Base score driven primarily by LENGTH & UNPREDICTABILITY
    // (Not penalizing missing uppercase/numbers/symbols!)
    let score = 0;

    if (len < 6) {
      score = len * 2.5;
    } else if (len < 8) {
      score = 12 + (len - 5) * 4;
    } else if (len < 12) {
      score = 22 + (len - 8) * 5;
    } else if (len < 16) {
      score = 42 + (len - 12) * 5;
    } else if (len < 22) {
      score = 62 + (len - 16) * 3.5;
    } else if (len < 30) {
      score = 83 + (len - 22) * 1.6;
    } else {
      score = 96;
    }

    // Passphrase structure bonus for genuinely distinct, multi-word strings
    if (isPassphraseCandidate && distinctWordCount >= 4 && !matchedFamousPhrase) {
      score += Math.min(18, (distinctWordCount - 2) * 5);
      if (avgWordLen >= 4.2) score += 6;
    } else if (isPassphraseCandidate && distinctWordCount === 3 && !matchedFamousPhrase && avgWordLen >= 4) {
      score += 6;
    }

    // Slight natural credit for very high unique character density on long random strings
    if (!isPassphraseCandidate && len >= 14 && uniqueCharCount >= 10) {
      score += 8;
    }

    // Deductions for predictability & patterns
    const weaknesses = [];
    const strengths = [];
    const suggestions = [];
    let patternFlags = 0;

    if (len < 8) {
      weaknesses.push('Too short: under 8 characters can be guessed rapidly by modern hardware.');
      suggestions.push('Aim for at least 14–16+ characters, or use a passphrase of 4–6+ unrelated words.');
      patternFlags += 1;
    } else if (len < 12) {
      weaknesses.push('Short length: strings under 12 characters leave limited margin against fast offline guessing.');
      suggestions.push('Extend the length by adding more unrelated words or extra random characters.');
    } else if (len >= 20) {
      strengths.push(`Strong length (${len} characters) dramatically expands the potential search space.`);
    } else {
      strengths.push(`Good baseline length (${len} characters) — longer is even better for important accounts.`);
    }

    if (isExactCommon) {
      score = Math.min(score, 10);
      weaknesses.push('Matches a very common password or well-known variation (including simple symbol swaps like @ or 0).');
      suggestions.push('Avoid common words or leetspeak substitutions; pick unrelated words randomly instead.');
      patternFlags += 1;
    }

    if (matchedFamousPhrase) {
      score -= 36;
      weaknesses.push(`Contains a well-known phrase or quote ("${matchedFamousPhrase}") that attackers routinely test.`);
      suggestions.push('Replace quotes, lyrics, and sayings with randomly generated unrelated words.');
      patternFlags += 1;
    }

    if (usesCommonBaseWithExtras) {
      score -= 28;
      weaknesses.push(`Built on a common base word ("${strippedAlpha}") with predictable digits or symbols added.`);
      suggestions.push('Adding a year or "!" to a common word does not fool cracking dictionaries. Add unrelated length instead.');
      patternFlags += 1;
    }

    if (hasYearPattern || hasDatePattern) {
      score -= isPassphraseCandidate ? 8 : 14;
      weaknesses.push('Includes a year or date pattern, one of the first things guessing rules append or test.');
      suggestions.push('Remove years, birthdays, and dates — swap them for another unrelated word.');
      patternFlags += 1;
    }

    if (hasPredictableSuffix && !usesCommonBaseWithExtras) {
      score -= 10;
      weaknesses.push('Follows a common habit of ending a word with short digits or a trailing symbol (like "123" or "!").');
      suggestions.push('Length and randomness matter much more than tacking numbers or punctuation onto the end.');
      patternFlags += 1;
    }

    if (keyboardWalks.length > 0) {
      score -= Math.min(28, 16 + keyboardWalks.length * 6);
      weaknesses.push(`Contains keyboard walk pattern(s): ${keyboardWalks.slice(0, 3).map((w) => `"${w}"`).join(', ')}.`);
      suggestions.push('Avoid adjacent keyboard keys such as "qwerty", "asdf", or vertical columns like "1qaz".');
      patternFlags += 1;
    }

    if (sequentialRuns.length > 0) {
      score -= Math.min(24, 14 + sequentialRuns.length * 5);
      weaknesses.push(`Contains sequential run(s): ${sequentialRuns.slice(0, 3).map((r) => `"${r}"`).join(', ')}.`);
      suggestions.push('Avoid alphabetical or numeric sequences like "abcd", "1234", or "9876".');
      patternFlags += 1;
    }

    if (repeatedChunks.length > 0) {
      score -= 20;
      weaknesses.push(repeatedChunks[0] + '.');
      suggestions.push('Replace repeated characters or repeating chunks with fresh, distinct words or characters.');
      patternFlags += 1;
    }

    if (repeatedWordCount > 0) {
      const ratio = repeatedWordCount / lowerTokens.length;
      score -= Math.round(16 + ratio * 30);
      weaknesses.push(`Repeats ${repeatedWordCount} word(s) inside the phrase, sharply reducing real unpredictability.`);
      suggestions.push('Use completely distinct words rather than repeating the same word multiple times.');
      patternFlags += 1;
    }

    if (lowCharDiversity && !isPassphraseCandidate) {
      score -= 16;
      weaknesses.push('Very low character variety relative to length makes the structure easy to predict.');
      patternFlags += 1;
    }

    if (isPassphraseCandidate && distinctWordCount >= 4 && repeatedWordCount === 0 && !matchedFamousPhrase) {
      strengths.push(`Passphrase structure detected with ${distinctWordCount} distinct words — great readability without forced symbols.`);
    } else if (isPassphraseCandidate && singleWordOrVeryShortTokens) {
      weaknesses.push('Words are very short on average; adding slightly longer or extra words improves resilience.');
    }

    // Clamp & cap scores honestly
    if (isExactCommon) {
      score = Math.min(score, 12);
    } else if (isPassphraseCandidate && distinctWordCount <= 2 && repeatedWordCount >= 2) {
      score = Math.min(score, 24);
    } else if (len < 8) {
      score = Math.min(score, 32);
    } else if (len < 12 && patternFlags >= 2) {
      score = Math.min(score, 28);
    } else if (matchedFamousPhrase && score > 45) {
      score = 45;
    }

    score = Math.max(0, Math.min(100, Math.round(score)));

    // Category mapping
    let category, badgeClass, barColor;
    if (score < 22) {
      category = 'Very Weak';
      badgeClass = 'badge-very-weak';
      barColor = 'linear-gradient(90deg, #dc2626, #ef4444)';
    } else if (score < 42) {
      category = 'Weak';
      badgeClass = 'badge-weak';
      barColor = 'linear-gradient(90deg, #ea580c, #f97316)';
    } else if (score < 64) {
      category = 'Moderate';
      badgeClass = 'badge-moderate';
      barColor = 'linear-gradient(90deg, #d97706, #f59e0b)';
    } else if (score < 84) {
      category = 'Strong';
      badgeClass = 'badge-strong';
      barColor = 'linear-gradient(90deg, #0891b2, #22d3ee)';
    } else {
      category = 'Very Strong';
      badgeClass = 'badge-very-strong';
      barColor = 'linear-gradient(90deg, #059669, #10b981)';
    }

    // Structure label
    let structureLabel = 'Single String';
    if (isPassphraseCandidate) {
      structureLabel = repeatedWordCount > 0 ? 'Repeated Phrase' : 'Passphrase';
    } else if (hasSeparators && rawTokens.length === 2) {
      structureLabel = 'Two Words';
    } else if (len >= 16 && uniqueCharCount >= 12 && patternFlags === 0) {
      structureLabel = 'Long Mixed';
    } else if (isExactCommon || usesCommonBaseWithExtras) {
      structureLabel = 'Common Pattern';
    }

    // Educational positive & suggestion fallbacks
    if (strengths.length === 0 && patternFlags === 0 && len >= 12) {
      strengths.push('No common dictionary, keyboard walk, sequence, or repetition patterns detected.');
    }
    if (suggestions.length === 0) {
      if (score >= 84) {
        suggestions.push('This practice example looks resilient against common patterns. In real life, still make it unique per site and enable MFA.');
      } else {
        suggestions.push('Add one or two more unrelated, randomly chosen words to push predictability resistance even higher.');
      }
    }

    // Compact status signals
    const signals = [
      {
        label: len >= 16 ? 'Length: Strong' : len >= 12 ? 'Length: Good' : 'Length: Short',
        state: len >= 16 ? 'ok' : len >= 12 ? 'neutral' : 'bad'
      },
      {
        label: isExactCommon || usesCommonBaseWithExtras ? 'Common Match' : 'Not Common',
        state: isExactCommon || usesCommonBaseWithExtras ? 'bad' : 'ok'
      },
      {
        label: keyboardWalks.length > 0 ? 'Keyboard Walk' : 'No Key Walks',
        state: keyboardWalks.length > 0 ? 'bad' : 'ok'
      },
      {
        label: sequentialRuns.length > 0 ? 'Sequential Run' : 'No Sequences',
        state: sequentialRuns.length > 0 ? 'warn' : 'ok'
      },
      {
        label: repeatedChunks.length > 0 || repeatedWordCount > 0 ? 'Repetition Found' : 'No Repetition',
        state: repeatedChunks.length > 0 || repeatedWordCount > 0 ? 'warn' : 'ok'
      },
      {
        label: matchedFamousPhrase ? 'Known Phrase' : (isPassphraseCandidate ? `${distinctWordCount} Unique Words` : 'Single Block'),
        state: matchedFamousPhrase ? 'bad' : (isPassphraseCandidate && distinctWordCount >= 4 ? 'ok' : 'neutral')
      }
    ];

    return {
      empty: false,
      length: len,
      score,
      category,
      badgeClass,
      barColor,
      structureLabel,
      distinctWordCount: isPassphraseCandidate || (hasSeparators && rawTokens.length >= 2) ? distinctWordCount : (trimmed ? 1 : 0),
      patternFlags,
      signals,
      weaknesses,
      strengths,
      suggestions,
      isPassphraseCandidate,
      repeatedWordCount,
      isExactCommon
    };
  }

  /* ============================================================
     4. SECURE CSPRNG HELPER (Rejection Sampling — Zero Modulo Bias)
     ============================================================ */
  function isCryptoAvailable() {
    return typeof window !== 'undefined' &&
      window.crypto &&
      typeof window.crypto.getRandomValues === 'function';
  }

  function secureRandomInt(maxExclusive) {
    if (!isCryptoAvailable()) {
      throw new Error('Cryptographically secure randomness (Web Crypto API) is unavailable in this browser.');
    }
    const maxUint32 = 0x100000000;
    const limit = Math.floor(maxUint32 / maxExclusive) * maxExclusive;
    const buf = new Uint32Array(1);
    let value;
    do {
      window.crypto.getRandomValues(buf);
      value = buf[0];
    } while (value >= limit);
    return value % maxExclusive;
  }

  /* ============================================================
     5. QUIZ DATA (12 Educational Multiple-Choice Questions)
     ============================================================ */
  const QUIZ_QUESTIONS = [
    {
      topic: 'Password Length',
      question: 'According to modern cybersecurity guidance (like NIST SP 800-63B), what is the single strongest factor in making a human-memorable password harder to guess?',
      options: [
        'Forcing at least one uppercase letter, number, and symbol into an 8-character password',
        'Greater overall length combined with unpredictability',
        'Changing the password every 30 days even if no breach occurred',
        'Replacing vowels with numbers like "a" -> "4" and "e" -> "3"'
      ],
      correct: 1,
      explanation: 'Length multiplies the search space exponentially. Modern guidance prioritizes long, unpredictable secrets and bans known weak passwords instead of forcing arbitrary symbol rules.'
    },
    {
      topic: 'Passphrases',
      question: 'Why does a passphrase like "harbor-lantern-cobalt-maple-drift" resist guessing far better than "P@ssw0rd24!"?',
      options: [
        'Hyphens are impossible for computers to process',
        'Lowercase letters are encrypted more strongly than uppercase letters',
        'It combines multiple unrelated words for much greater length and avoids predictable substitution patterns',
        'Passphrases automatically bypass phishing websites'
      ],
      correct: 2,
      explanation: 'Attackers have massive rule lists for leetspeak and trailing years like "24!". Five randomly selected, unrelated words create far more length and unpredictability.'
    },
    {
      topic: 'Word Selection',
      question: 'Which passphrase choice is MOST resistant to dictionary and pattern-based guessing?',
      options: [
        '"to-be-or-not-to-be" (a famous quote)',
        '"coffee-coffee-coffee-coffee" (a repeated word)',
        '"my-dog-max-born-2019" (personal facts)',
        '"quartz-compass-meadow-violin-fjord" (randomly generated unrelated words)'
      ],
      correct: 3,
      explanation: 'Famous quotes, repeated words, and personal facts are all easy for attackers to predict. Unrelated words chosen by a cryptographic generator provide much stronger randomness.'
    },
    {
      topic: 'Password Reuse',
      question: 'What is "credential stuffing"?',
      options: [
        'Automatically testing leaked username/password pairs from one breach across many other websites',
        'Adding extra punctuation marks to make a password longer',
        'Storing too many passwords inside a browser bookmark bar',
        'Using two passwords together with a space between them'
      ],
      correct: 0,
      explanation: 'Because many people reuse passwords across services, attackers run automated scripts that try breached credentials on banking, email, shopping, and social accounts.'
    },
    {
      topic: 'Password Managers',
      question: 'What is the biggest security advantage of using a reputable password manager?',
      options: [
        'It makes the same password work on every website without typing',
        'It generates and stores unique, high-entropy passwords for every site and resists autofilling on fake domains',
        'It permanently prevents your device from getting malware',
        'It removes the need for multi-factor authentication on email'
      ],
      correct: 1,
      explanation: 'Password managers eliminate password reuse and help defend against lookalike phishing sites because they only autofill credentials on the exact matching domain.'
    },
    {
      topic: 'Multi-Factor Authentication',
      question: 'Which Multi-Factor Authentication (MFA) method generally offers the strongest resistance to phishing?',
      options: [
        'A 4-digit SMS text message code',
        'A secret question like "What is your favorite color?"',
        'A FIDO2 hardware security key or passkey',
        'A backup code written in an unencrypted email draft'
      ],
      correct: 2,
      explanation: 'Passkeys and FIDO2 hardware security keys cryptographically bind authentication to the real website origin, making them strongly resistant to phishing.'
    },
    {
      topic: 'Phishing',
      question: 'You receive an urgent email claiming your school account will be deleted in 15 minutes unless you sign in via a link. What should you do first?',
      options: [
        'Click the link quickly so you do not lose your assignments',
        'Reply to the email with your password so IT can fix it faster',
        'Do not click the link; inspect the sender and navigate directly using your trusted bookmark or official portal',
        'Forward the email to five classmates to see if they clicked it'
      ],
      correct: 2,
      explanation: 'Urgency and fear are classic phishing tactics. Always bypass suspicious links and access accounts through independently verified bookmarks or official apps.'
    },
    {
      topic: 'Common Mistakes',
      question: 'Why are keyboard patterns like "qwerty123" or "1qaz2wsx" considered weak even though they mix letters and numbers?',
      options: [
        'Websites cannot hash keyboard patterns',
        'Attackers include common keyboard walks and adjacent-key runs near the very top of guessing lists',
        'They contain fewer than two special characters',
        'Browsers refuse to save them securely'
      ],
      correct: 1,
      explanation: 'Human fingers naturally trace rows and columns on a keyboard. Cracking tools test these exact patterns immediately before ever trying truly random guesses.'
    },
    {
      topic: 'Randomness',
      question: 'Why should a passphrase generator use crypto.getRandomValues() instead of Math.random()?',
      options: [
        'Math.random() only generates negative numbers',
        'crypto.getRandomValues() draws from a cryptographically secure random source designed to resist prediction',
        'Math.random() requires an internet connection and paid API key',
        'crypto.getRandomValues() guarantees words rhyme for easier memory'
      ],
      correct: 1,
      explanation: 'Standard pseudorandom generators like Math.random() are intended for games and simulations, not security secrets. Cryptographic RNGs resist state prediction.'
    },
    {
      topic: 'Strength Meters',
      question: 'If an online password checker rates a practice password as "Very Strong", what does that guarantee?',
      options: [
        'Your account can never be hacked under any circumstance',
        'You no longer need MFA or unique passwords',
        'It is only a heuristic estimate against common guessing patterns — real security still requires uniqueness, phishing awareness, and MFA',
        'The website automatically checks dark-web forums securely'
      ],
      correct: 2,
      explanation: 'No strength meter can guarantee security. A strong password can still be compromised through reuse, phishing, malware, or breached services without MFA.'
    },
    {
      topic: 'Breach Response',
      question: 'You learn that a shopping site you used was breached. What is the BEST immediate response?',
      options: [
        'Ignore it unless you notice missing money next month',
        'Change the password on that site (and anywhere else it was reused), revoke active sessions, and enable MFA',
        'Add an exclamation mark to the end of your existing password',
        'Post the leaked password on social media to warn friends'
      ],
      correct: 1,
      explanation: 'Swiftly rotating credentials with a unique password, invalidating active sessions, and confirming MFA contain the blast radius of a breach.'
    },
    {
      topic: 'Privacy Hygiene',
      question: 'Why should you NEVER enter your real passwords into a demonstration password checker website?',
      options: [
        'Real passwords always crash JavaScript functions',
        'Entering real credentials on untrusted or educational tools exposes you to accidental logging, browser extensions, or network capture risks',
        'Demo checkers only accept words under 5 letters',
        'It violates copyright laws on wordlists'
      ],
      correct: 1,
      explanation: 'Even on privacy-first educational tools, good cybersecurity habit means keeping real passwords strictly inside your trusted login pages and password manager.'
    }
  ];

  /* ============================================================
     6. DOM UTILITIES
     ============================================================ */
  const $ = (id) => document.getElementById(id);

  function showToast(message) {
    const toast = $('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => {
      toast.classList.remove('show');
    }, 2600);
  }

  function escapeTextList(container, items) {
    container.textContent = '';
    for (const text of items) {
      const li = document.createElement('li');
      li.textContent = text;
      container.appendChild(li);
    }
  }

  /* ============================================================
     7. THEME TOGGLE (Saves ONLY display preference)
     ============================================================ */
  function initTheme() {
    const toggle = $('theme-toggle');
    const root = document.documentElement;
    const THEME_KEY = 'pse_theme_preference';

    function applyTheme(theme) {
      const valid = theme === 'light' ? 'light' : 'dark';
      root.setAttribute('data-theme', valid);
      if (toggle) {
        const isLight = valid === 'light';
        toggle.setAttribute('aria-pressed', String(isLight));
        toggle.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
      }
    }

    let initial = 'dark';
    try {
      const saved = window.localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') {
        initial = saved;
      } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
        initial = 'light';
      }
    } catch (_) {
      initial = 'dark';
    }
    applyTheme(initial);

    if (toggle) {
      toggle.addEventListener('click', () => {
        const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        applyTheme(next);
        try {
          window.localStorage.setItem(THEME_KEY, next);
        } catch (_) {
          // Storage blocked — theme still works in memory
        }
      });
    }
  }

  /* ============================================================
     8. NAVIGATION & MOBILE DRAWER
     ============================================================ */
  function initNavigation() {
    const menuToggle = $('mobile-menu-toggle');
    const nav = $('main-nav');
    const links = Array.from(document.querySelectorAll('.nav-link'));

    function setMenuOpen(open) {
      if (!menuToggle || !nav) return;
      nav.classList.toggle('is-open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    }

    if (menuToggle) {
      menuToggle.addEventListener('click', () => {
        setMenuOpen(!nav.classList.contains('is-open'));
      });
    }

    links.forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    });

    // Active section highlight on scroll
    const sections = links
      .map((link) => document.querySelector(link.getAttribute('href')))
      .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (!visible) return;
          const id = '#' + visible.target.id;
          links.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === id));
        },
        { rootMargin: '-28% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
      );
      sections.forEach((sec) => observer.observe(sec));
    }
  }

  /* ============================================================
     9. HERO INTERACTIVE DASHBOARD PREVIEW
     ============================================================ */
  function initHeroDashboard() {
    const tabs = Array.from(document.querySelectorAll('.dash-tab'));
    const sampleEl = $('dash-sample-value');
    const ratingEl = $('dash-rating');
    const lengthEl = $('dash-length');
    const fillEl = $('dash-fill');
    const factorEl = $('dash-factor');
    const structureEl = $('dash-structure');
    const noteEl = $('dash-note');

    const presets = {
      weak: {
        sample: 'P@ssw0rd!',
        factor: 'Known Pattern',
        structure: 'Leetspeak Word',
        note: 'Replacing letters with symbols (like @ or 0) is well known to cracking tools and adds far less protection than extra unpredictable length.'
      },
      phrase: {
        sample: 'copper-lantern-meadow-orbit-violin',
        factor: 'Length + Diversity',
        structure: '5-Word Passphrase',
        note: 'Five distinct, unrelated words easily reach 34 characters without requiring hard-to-remember punctuation rules.'
      },
      pattern: {
        sample: 'Summer2025!',
        factor: 'Word + Year',
        structure: 'Predictable Habit',
        note: 'Season names followed by a year and "!" are among the very first combinations tested in automated guessing attacks.'
      }
    };

    function renderPreset(key) {
      const data = presets[key];
      if (!data) return;
      const result = analyzePassword(data.sample);
      sampleEl.textContent = data.sample;
      ratingEl.textContent = result.category;
      ratingEl.className = 'badge ' + result.badgeClass;
      lengthEl.textContent = `${result.length} characters`;
      fillEl.style.width = `${Math.max(8, result.score)}%`;
      fillEl.style.background = result.barColor;
      factorEl.textContent = data.factor;
      structureEl.textContent = data.structure;
      noteEl.textContent = data.note;
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });
        renderPreset(tab.dataset.preview);
      });
    });

    renderPreset('weak');
  }

  /* ============================================================
     10. PASSWORD STRENGTH ANALYZER UI
     ============================================================ */
  function initAnalyzer() {
    const input = $('password-input');
    const toggleBtn = $('toggle-visibility');
    const clearBtn = $('clear-analyzer');
    const labelEl = $('strength-label');
    const badgeEl = $('strength-badge');
    const scoreEl = $('strength-score');
    const meterTrack = $('meter-segments');
    const meterFill = $('meter-fill');
    const statLen = $('stat-length');
    const statStruct = $('stat-structure');
    const statWords = $('stat-words');
    const statFlags = $('stat-flags');
    const emptyState = $('analyzer-empty-state');
    const resultsWrap = $('analyzer-results');
    const signalList = $('signal-list');
    const weaknessesGroup = $('weaknesses-group');
    const weaknessesList = $('weaknesses-list');
    const strengthsGroup = $('strengths-group');
    const strengthsList = $('strengths-list');
    const suggestionsList = $('suggestions-list');

    function updateAnalyzer() {
      const result = analyzePassword(input.value);
      if (result.empty) {
        labelEl.textContent = 'Waiting for input';
        badgeEl.textContent = 'Empty';
        badgeEl.className = 'badge badge-neutral';
        scoreEl.textContent = '—';
        meterFill.style.width = '0%';
        meterTrack.setAttribute('aria-valuenow', '0');
        statLen.textContent = '0 chars';
        statStruct.textContent = '—';
        statWords.textContent = '0';
        statFlags.textContent = '0';
        emptyState.classList.remove('hidden');
        resultsWrap.classList.add('hidden');
        return;
      }

      emptyState.classList.add('hidden');
      resultsWrap.classList.remove('hidden');

      labelEl.textContent = result.category;
      badgeEl.textContent = result.category;
      badgeEl.className = 'badge ' + result.badgeClass;
      scoreEl.textContent = `${result.score}/100`;
      meterFill.style.width = `${Math.max(6, result.score)}%`;
      meterFill.style.background = result.barColor;
      meterTrack.setAttribute('aria-valuenow', String(result.score));

      statLen.textContent = `${result.length} chars`;
      statStruct.textContent = result.structureLabel;
      statWords.textContent = String(result.distinctWordCount);
      statFlags.textContent = String(result.patternFlags);

      // Signals
      signalList.textContent = '';
      for (const sig of result.signals) {
        const li = document.createElement('li');
        li.className = `signal-item signal-${sig.state}`;
        const dot = document.createElement('span');
        dot.className = 'signal-dot';
        dot.setAttribute('aria-hidden', 'true');
        const txt = document.createElement('span');
        txt.textContent = sig.label;
        li.append(dot, txt);
        signalList.appendChild(li);
      }

      // Weaknesses
      if (result.weaknesses.length > 0) {
        weaknessesGroup.classList.remove('hidden');
        escapeTextList(weaknessesList, result.weaknesses);
      } else {
        weaknessesGroup.classList.add('hidden');
      }

      // Strengths
      if (result.strengths.length > 0) {
        strengthsGroup.classList.remove('hidden');
        escapeTextList(strengthsList, result.strengths);
      } else {
        strengthsGroup.classList.add('hidden');
      }

      // Suggestions
      escapeTextList(suggestionsList, result.suggestions);
    }

    input.addEventListener('input', updateAnalyzer);

    toggleBtn.addEventListener('click', () => {
      const showing = input.type === 'text';
      input.type = showing ? 'password' : 'text';
      toggleBtn.setAttribute('aria-pressed', String(!showing));
      toggleBtn.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
    });

    clearBtn.addEventListener('click', () => {
      input.value = '';
      input.type = 'password';
      toggleBtn.setAttribute('aria-pressed', 'false');
      toggleBtn.setAttribute('aria-label', 'Show password');
      updateAnalyzer();
      input.focus();
      showToast('Analyzer input cleared.');
    });

    // Fictional sample chips
    document.querySelectorAll('[data-sample]').forEach((btn) => {
      btn.addEventListener('click', () => {
        input.value = btn.dataset.sample || '';
        input.type = 'text';
        toggleBtn.setAttribute('aria-pressed', 'true');
        toggleBtn.setAttribute('aria-label', 'Hide password');
        updateAnalyzer();
      });
    });

    // Example cards from Learn section load into Analyzer
    document.querySelectorAll('[data-load-analyzer]').forEach((card) => {
      card.addEventListener('click', () => {
        input.value = card.dataset.loadAnalyzer || '';
        input.type = 'text';
        toggleBtn.setAttribute('aria-pressed', 'true');
        toggleBtn.setAttribute('aria-label', 'Hide password');
        updateAnalyzer();
        const section = $('analyzer');
        if (section) section.scrollIntoView({ behavior: 'smooth' });
        showToast('Fictional example loaded into Analyzer.');
      });
    });

    updateAnalyzer();
    return { clear: () => { input.value = ''; input.type = 'password'; toggleBtn.setAttribute('aria-pressed', 'false'); updateAnalyzer(); } };
  }

  /* ============================================================
     11. SECURE PASSPHRASE GENERATOR (CSPRNG, No Auto-Save)
     ============================================================ */
  function initGenerator() {
    const outputEl = $('generated-output');
    const errorEl = $('generator-error');
    const cryptoBadge = $('crypto-status-badge');
    const countRange = $('word-count-range');
    const countDisplay = $('word-count-display');
    const sepSelect = $('separator-select');
    const capToggle = $('capitalize-toggle');
    const genBtn = $('generate-btn');
    const copyBtn = $('copy-btn');
    const copyLabel = $('copy-btn-label');
    const clearBtn = $('clear-gen-btn');
    const copyFeedback = $('copy-feedback');
    const statWords = $('gen-word-count');
    const statChars = $('gen-char-length');
    const statList = $('gen-list-size');
    const statEntropy = $('gen-entropy');
    const heroWordCount = $('hero-wordlist-count');

    const formattedListSize = WORDLIST.length.toLocaleString('en-US');
    statList.textContent = `${formattedListSize} words`;
    if (heroWordCount) heroWordCount.textContent = formattedListSize;

    const bitsPerWord = Math.log2(WORDLIST.length);
    let currentWords = [];
    let currentPhrase = '';

    if (!isCryptoAvailable()) {
      cryptoBadge.textContent = 'Web Crypto Unavailable';
      cryptoBadge.classList.add('error');
      errorEl.textContent = 'Your browser does not support crypto.getRandomValues(). For security reasons, this generator refuses to fall back to Math.random().';
      errorEl.classList.remove('hidden');
      genBtn.disabled = true;
    }

    function formatAndRender() {
      if (currentWords.length === 0) {
        outputEl.textContent = 'Click "Generate Passphrase" to create a random phrase';
        outputEl.classList.add('is-placeholder');
        statWords.textContent = '0';
        statChars.textContent = '0 chars';
        statEntropy.textContent = '0 bits';
        copyBtn.disabled = true;
        clearBtn.disabled = true;
        copyFeedback.textContent = '';
        currentPhrase = '';
        return;
      }

      const sep = sepSelect.value;
      const shouldCap = capToggle.checked;
      const formatted = currentWords.map((w) =>
        shouldCap ? w.charAt(0).toUpperCase() + w.slice(1) : w
      );
      currentPhrase = formatted.join(sep);

      outputEl.textContent = currentPhrase;
      outputEl.classList.remove('is-placeholder');
      statWords.textContent = String(currentWords.length);
      statChars.textContent = `${currentPhrase.length} chars`;
      statEntropy.textContent = `~${Math.round(currentWords.length * bitsPerWord)} bits`;
      copyBtn.disabled = false;
      clearBtn.disabled = false;
    }

    function generate() {
      copyFeedback.textContent = '';
      errorEl.classList.add('hidden');
      const count = Math.max(4, Math.min(8, Number.parseInt(countRange.value, 10) || 5));

      try {
        const picked = [];
        for (let i = 0; i < count; i++) {
          const idx = secureRandomInt(WORDLIST.length);
          picked.push(WORDLIST[idx]);
        }
        currentWords = picked;
        formatAndRender();
      } catch (err) {
        errorEl.textContent = err instanceof Error ? err.message : 'Unable to generate passphrase securely.';
        errorEl.classList.remove('hidden');
      }
    }

    countRange.addEventListener('input', () => {
      countDisplay.textContent = `${countRange.value} words`;
    });

    sepSelect.addEventListener('change', formatAndRender);
    capToggle.addEventListener('change', formatAndRender);
    genBtn.addEventListener('click', generate);

    clearBtn.addEventListener('click', () => {
      currentWords = [];
      currentPhrase = '';
      formatAndRender();
      showToast('Generated passphrase cleared from memory.');
    });

    copyBtn.addEventListener('click', async () => {
      if (!currentPhrase) return;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(currentPhrase);
        } else {
          // Offline / file:// fallback
          const temp = document.createElement('textarea');
          temp.value = currentPhrase;
          temp.setAttribute('readonly', '');
          temp.style.position = 'fixed';
          temp.style.opacity = '0';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }
        copyLabel.textContent = 'Copied!';
        copyFeedback.textContent = 'Copied to clipboard. Avoid pasting into untrusted websites.';
        showToast('Passphrase copied to clipboard.');
        window.setTimeout(() => {
          copyLabel.textContent = 'Copy';
        }, 1800);
      } catch (_) {
        copyFeedback.textContent = 'Clipboard permission blocked — select the phrase manually to copy.';
      }
    });

    formatAndRender();
    return {
      clear: () => {
        currentWords = [];
        currentPhrase = '';
        formatAndRender();
      }
    };
  }

  /* ============================================================
     12. PASSWORD COMPARISON LAB
     ============================================================ */
  function initComparison() {
    const inputA = $('compare-input-a');
    const inputB = $('compare-input-b');
    const cardA = $('compare-card-a');
    const cardB = $('compare-card-b');
    const badgeA = $('compare-badge-a');
    const badgeB = $('compare-badge-b');
    const metaA = $('compare-meta-a');
    const metaB = $('compare-meta-b');
    const fillA = $('compare-fill-a');
    const fillB = $('compare-fill-b');
    const detailsA = $('compare-details-a');
    const detailsB = $('compare-details-b');
    const winnerA = $('winner-a');
    const winnerB = $('winner-b');
    const verdictTitle = $('verdict-title');
    const verdictText = $('verdict-text');
    const clearBtn = $('clear-compare');

    function renderSide(res, badgeEl, metaEl, fillEl, detailsEl) {
      if (res.empty) {
        badgeEl.textContent = 'Empty';
        badgeEl.className = 'badge badge-neutral';
        metaEl.textContent = '0 chars';
        fillEl.style.width = '0%';
        detailsEl.textContent = '';
        const p = document.createElement('p');
        p.className = 'muted-text';
        p.textContent = 'Add a fictional string or choose a preset pair above to compare.';
        detailsEl.appendChild(p);
        return;
      }

      badgeEl.textContent = `${res.category} (${res.score}/100)`;
      badgeEl.className = 'badge ' + res.badgeClass;
      metaEl.textContent = `${res.length} chars • ${res.structureLabel}`;
      fillEl.style.width = `${Math.max(6, res.score)}%`;
      fillEl.style.background = res.barColor;

      detailsEl.textContent = '';
      const heading = document.createElement('strong');
      heading.textContent = res.weaknesses.length > 0 ? 'Predictability Warnings:' : 'Assessment:';
      detailsEl.appendChild(heading);

      const ul = document.createElement('ul');
      const points = res.weaknesses.length > 0 ? res.weaknesses.slice(0, 3) : res.strengths.slice(0, 2);
      for (const pt of points) {
        const li = document.createElement('li');
        li.textContent = pt;
        ul.appendChild(li);
      }
      detailsEl.appendChild(ul);
    }

    function updateComparison() {
      const a = analyzePassword(inputA.value);
      const b = analyzePassword(inputB.value);

      renderSide(a, badgeA, metaA, fillA, detailsA);
      renderSide(b, badgeB, metaB, fillB, detailsB);

      winnerA.classList.add('hidden');
      winnerB.classList.add('hidden');
      cardA.classList.remove('is-winner');
      cardB.classList.remove('is-winner');

      if (a.empty || b.empty) {
        verdictTitle.textContent = 'Side-by-Side Explanation';
        verdictText.textContent = 'Enter two fictional samples (or click a preset pair) to inspect length difference, predictability warnings, and why one choice resists automated guessing better than the other.';
        return;
      }

      const lenDiff = Math.abs(a.length - b.length);
      const scoreDiff = Math.abs(a.score - b.score);

      if (scoreDiff <= 4) {
        verdictTitle.textContent = 'Roughly Comparable Estimate';
        verdictText.textContent = `Both samples land in a similar range (${a.score} vs. ${b.score}). There is a ${lenDiff}-character difference. Remember: neither score guarantees security — uniqueness, randomness, and MFA still matter most.`;
      } else {
        const aWins = a.score > b.score;
        const win = aWins ? a : b;
        const lose = aWins ? b : a;
        const winName = aWins ? 'Sample A' : 'Sample B';
        const loseName = aWins ? 'Sample B' : 'Sample A';

        if (aWins) {
          winnerA.classList.remove('hidden');
          cardA.classList.add('is-winner');
        } else {
          winnerB.classList.remove('hidden');
          cardB.classList.add('is-winner');
        }

        const reasons = [];
        if (win.length > lose.length) {
          reasons.push(`it is ${win.length - lose.length} characters longer`);
        }
        if (win.patternFlags < lose.patternFlags) {
          reasons.push(`it triggers fewer predictability flags (${win.patternFlags} vs. ${lose.patternFlags})`);
        }
        if (win.isPassphraseCandidate && win.distinctWordCount >= 4 && win.repeatedWordCount === 0) {
          reasons.push(`it uses ${win.distinctWordCount} distinct words in a passphrase structure`);
        }
        const why = reasons.length > 0 ? reasons.join(', and ') : 'it exhibits fewer common guessing patterns';
        verdictTitle.textContent = `${winName} Scores Higher (${win.category} vs. ${lose.category})`;
        verdictText.textContent = `${winName} (${win.score}/100) estimates stronger than ${loseName} (${lose.score}/100) primarily because ${why}. This comparison is an educational heuristic, not a guarantee.`;
      }
    }

    inputA.addEventListener('input', updateComparison);
    inputB.addEventListener('input', updateComparison);

    // Show/hide toggles for comparison fields
    document.querySelectorAll('.compare-eye').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = $(btn.dataset.target);
        if (!target) return;
        const showing = target.type === 'text';
        target.type = showing ? 'password' : 'text';
        btn.setAttribute('aria-pressed', String(!showing));
        const label = target.id === 'compare-input-a' ? 'Sample A' : 'Sample B';
        btn.setAttribute('aria-label', showing ? `Show ${label}` : `Hide ${label}`);
      });
    });

    // Preset pairs
    document.querySelectorAll('.preset-compare').forEach((btn) => {
      btn.addEventListener('click', () => {
        inputA.value = btn.dataset.a || '';
        inputB.value = btn.dataset.b || '';
        inputA.type = 'text';
        inputB.type = 'text';
        document.querySelectorAll('.compare-eye').forEach((eye) => eye.setAttribute('aria-pressed', 'true'));
        updateComparison();
      });
    });

    clearBtn.addEventListener('click', () => {
      inputA.value = '';
      inputB.value = '';
      inputA.type = 'password';
      inputB.type = 'password';
      document.querySelectorAll('.compare-eye').forEach((eye) => eye.setAttribute('aria-pressed', 'false'));
      updateComparison();
      showToast('Comparison inputs cleared.');
    });

    return {
      clear: () => {
        inputA.value = '';
        inputB.value = '';
        inputA.type = 'password';
        inputB.type = 'password';
        document.querySelectorAll('.compare-eye').forEach((eye) => eye.setAttribute('aria-pressed', 'false'));
        updateComparison();
      }
    };
  }

  /* ============================================================
     13. EXPANDABLE CYBERSECURITY EDUCATION CARDS
     ============================================================ */
  function initEducationCards() {
    const toggles = document.querySelectorAll('.topic-toggle');
    toggles.forEach((btn) => {
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        const panelId = btn.getAttribute('aria-controls');
        const panel = $(panelId);
        btn.setAttribute('aria-expanded', String(!expanded));
        if (panel) panel.hidden = expanded;
      });
    });
  }

  /* ============================================================
     14. INTERACTIVE 12-QUESTION SECURITY QUIZ
     ============================================================ */
  function initQuiz() {
    const total = QUIZ_QUESTIONS.length;
    const quizTop = $('quiz-top');
    const stage = $('quiz-stage');
    const results = $('quiz-results');
    const counterEl = $('quiz-counter');
    const liveScoreEl = $('quiz-live-score');
    const progressFill = $('quiz-progress-fill');
    const topicEl = $('quiz-topic');
    const questionEl = $('quiz-question');
    const optionsEl = $('quiz-options');
    const feedbackEl = $('quiz-feedback');
    const feedbackTitle = $('quiz-feedback-title');
    const feedbackExp = $('quiz-feedback-explanation');
    const nextBtn = $('quiz-next-btn');
    const ringFg = $('score-ring-fg');
    const finalScoreVal = $('final-score-value');
    const finalScorePct = $('final-score-pct');
    const tierTitle = $('result-tier-title');
    const tierMsg = $('result-tier-message');
    const reviewEl = $('quiz-review');
    const restartBtn = $('restart-quiz-btn');

    const LETTERS = ['A', 'B', 'C', 'D'];
    const RING_CIRCUMFERENCE = 2 * Math.PI * 52; // ~326.73

    let currentIndex = 0;
    let score = 0;
    let answered = false;
    let history = [];

    function renderQuestion() {
      const q = QUIZ_QUESTIONS[currentIndex];
      answered = false;
      nextBtn.disabled = true;
      nextBtn.textContent = currentIndex === total - 1 ? 'View Results' : 'Next Question';
      feedbackEl.classList.add('hidden');
      feedbackEl.classList.remove('correct', 'incorrect');

      counterEl.textContent = `Question ${currentIndex + 1} of ${total}`;
      liveScoreEl.textContent = `Score: ${score}`;
      progressFill.style.width = `${((currentIndex + 1) / total) * 100}%`;
      topicEl.textContent = q.topic;
      questionEl.textContent = q.question;

      optionsEl.textContent = '';
      q.options.forEach((optText, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quiz-option';
        btn.setAttribute('role', 'radio');
        btn.setAttribute('aria-checked', 'false');

        const letter = document.createElement('span');
        letter.className = 'option-letter';
        letter.setAttribute('aria-hidden', 'true');
        letter.textContent = LETTERS[idx];

        const label = document.createElement('span');
        label.textContent = optText;

        btn.append(letter, label);
        btn.addEventListener('click', () => handleSelect(idx));
        optionsEl.appendChild(btn);
      });
    }

    function handleSelect(selectedIndex) {
      if (answered) return;
      answered = true;
      const q = QUIZ_QUESTIONS[currentIndex];
      const isCorrect = selectedIndex === q.correct;

      if (isCorrect) score += 1;
      history.push({ topic: q.topic, question: q.question, correct: isCorrect, explanation: q.explanation });

      const buttons = Array.from(optionsEl.querySelectorAll('.quiz-option'));
      buttons.forEach((btn, idx) => {
        btn.disabled = true;
        btn.setAttribute('aria-checked', String(idx === selectedIndex));
        if (idx === q.correct) btn.classList.add('is-correct');
        else if (idx === selectedIndex) btn.classList.add('is-incorrect');
      });

      liveScoreEl.textContent = `Score: ${score}`;
      feedbackEl.classList.remove('hidden');
      feedbackEl.classList.add(isCorrect ? 'correct' : 'incorrect');
      feedbackTitle.textContent = isCorrect ? 'Correct!' : 'Not quite — here is why:';
      feedbackExp.textContent = q.explanation;
      nextBtn.disabled = false;
    }

    function showResults() {
      stage.classList.add('hidden');
      quizTop.classList.add('hidden');
      results.classList.remove('hidden');

      const pct = Math.round((score / total) * 100);
      finalScoreVal.textContent = `${score}/${total}`;
      finalScorePct.textContent = `${pct}%`;

      ringFg.style.strokeDasharray = String(RING_CIRCUMFERENCE);
      const offset = RING_CIRCUMFERENCE * (1 - score / total);
      requestAnimationFrame(() => {
        ringFg.style.strokeDashoffset = String(offset);
      });

      if (pct >= 90) {
        tierTitle.textContent = 'Cybersecurity Defender!';
        tierMsg.textContent = 'Outstanding score. You clearly understand length-first security, passphrases, MFA, phishing defense, and privacy-safe habits.';
      } else if (pct >= 70) {
        tierTitle.textContent = 'Solid Security Instincts!';
        tierMsg.textContent = 'Great job! Review the few missed explanations below to sharpen your understanding even further.';
      } else if (pct >= 50) {
        tierTitle.textContent = 'Good Progress!';
        tierMsg.textContent = 'You have the fundamentals down. Explore the Learn section and try again to lock in every concept.';
      } else {
        tierTitle.textContent = 'Great First Run!';
        tierMsg.textContent = 'Cybersecurity habits take practice. Check out the explanations below and test out the Analyzer and Passphrase Educator.';
      }

      reviewEl.textContent = '';
      history.forEach((entry, i) => {
        const div = document.createElement('div');
        div.className = `review-item ${entry.correct ? 'ok' : 'miss'}`;
        const title = document.createElement('strong');
        title.textContent = `${entry.correct ? '✓' : '✕'} Q${i + 1} (${entry.topic}): ${entry.question}`;
        const exp = document.createElement('span');
        exp.textContent = entry.explanation;
        div.append(title, exp);
        reviewEl.appendChild(div);
      });
    }

    nextBtn.addEventListener('click', () => {
      if (currentIndex < total - 1) {
        currentIndex += 1;
        renderQuestion();
      } else {
        showResults();
      }
    });

    restartBtn.addEventListener('click', () => {
      currentIndex = 0;
      score = 0;
      history = [];
      ringFg.style.strokeDashoffset = String(RING_CIRCUMFERENCE);
      results.classList.add('hidden');
      quizTop.classList.remove('hidden');
      stage.classList.remove('hidden');
      renderQuestion();
    });

    renderQuestion();
  }

  /* ============================================================
     15. BOOTSTRAP APP
     ============================================================ */
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initNavigation();
    initHeroDashboard();
    const analyzerCtrl = initAnalyzer();
    const generatorCtrl = initGenerator();
    const compareCtrl = initComparison();
    initEducationCards();
    initQuiz();

    const clearAllBtn = $('clear-all-inputs-btn');
    if (clearAllBtn) {
      clearAllBtn.addEventListener('click', () => {
        analyzerCtrl.clear();
        generatorCtrl.clear();
        compareCtrl.clear();
        showToast('All practice inputs cleared from memory.');
      });
    }
  });
})();
