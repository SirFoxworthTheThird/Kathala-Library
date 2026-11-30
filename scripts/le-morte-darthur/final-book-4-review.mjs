// Explicit source review. The five invading rulers have known titles but the
// source never maps their individual titles to the five fatal courses.
const p=(id,state,quote,place=null)=>[id,'person',state,place,quote]
const g=(id,state,quote,place=null)=>[id,'collective',state,place,quote]
const five=['denmark-invading-king','ireland-denmark-brother-king','vale-invading-king','soleise-invading-king','longtains-invading-king']
const rulers=(state,quote,place)=>five.map((id,i)=>p(id,`${state} (${i+1} of five titled rulers).`,quote,place))
const royal=(state,quote,place)=>['arthur','guenever','kay','gawaine','griflet'].map((id,i)=>p(id,`${state} (${i+1} of the escaping royal party).`,quote,place))
export const finalBook4Reviews=[{book:4,chapter:1,scenes:[
  ['Merlin and Nimue at court','summary',[
    p('merlin','Constantly pursues Nimue and teaches her the things she seeks.','Merlin would let her have no rest','arthur-postwedding-court'),
    p('nimue','Learns from Merlin while enduring his persistent attention.','that hight Nimue','arthur-postwedding-court'),
  ],'The text explicitly identifies her as Pellinore’s rescued maiden, so the earlier unnamed wedding claimant must map to Nimue. She is one of the lake maidens, not the first sword Lady whom Balin killed. The heading announces death, while the action here remains living.'],
  ['Merlin’s warning to Arthur','direct',[
    p('merlin','Predicts living burial and warns of a trusted woman stealing sword and scabbard.','he told King Arthur'),
    p('arthur','Urges Merlin to avert his own predicted fate.','said the king'),
  ],'Merlin refuses the proposed escape. Neither burial nor theft is enacted in this speech; the woman is not named here.'],
  ['Merlin takes leave','direct',[
    p('merlin','Departs after telling Arthur he cannot avert the fate.','he departed from the king'),
    p('arthur','Receives Merlin’s farewell.','from the king'),
  ],'The king remains at the departure setting, whose exact location is unstated. No destination is supplied yet.'],
  ['Nimue and Merlin depart','summary',[
    p('nimue','Leaves the court and is followed wherever she goes.','the damosel of the lake departed'),
    p('merlin','Travels with Nimue continually.','Merlin went with her evermore'),
  ],'The repeated following is summarized rather than simultaneous presence at every future place. No ship passage has yet been narrated.'],
  ['Nimue requires an oath','direct',[
    p('nimue','Requires Merlin to swear not to use enchantment on her.','she made him to swear'),
    p('merlin','Swears the requested limitation after attempts to obtain her privately by craft.','And so he sware'),
  ],'Her condition and his oath are explicit; this does not imply consent to sex or that his pursuit has been welcomed. No sexual act is narrated here.'],
  ['The passage to Benwick','summary',[
    p('nimue','Crosses the sea with Merlin to Benwick.','she and Merlin went over the sea','benwick-country'),
    p('merlin','Reaches Ban’s country with Nimue.','unto the land of Benwick','benwick-country'),
  ],'Ban and Claudas’s war is contextual and offstage. The text does not place the travellers in a battle between those kings.'],
  ['Elaine and the child Launcelot','direct',[
    p('merlin','Speaks to Ban’s wife and sees the young Launcelot.','Merlin spake with King Ban’s wife','benwick-elaine-court'),
    p('elaine-ban-wife','Mourns Claudas’s war on her husband and lands.','her name was Elaine','benwick-elaine-court'),
    p('launcelot','Is seen as a child by Merlin.','he saw young Launcelot','benwick-elaine-court'),
  ],'Elaine is Ban’s wife and Launcelot’s mother, distinct from later Elaines. Nimue’s earlier travel does not alone prove attendance in this focused maternal audience; Ban and Claudas are absent subjects.'],
  ['Merlin’s prediction for the child','direct',[
    p('merlin','Predicts Launcelot’s revenge and identifies his original name as Galahad.','said Merlin','benwick-elaine-court'),
    p('elaine-ban-wife','Confirms her son’s first name and asks if she will live to see his prowess.','said the queen','benwick-elaine-court'),
    p('launcelot','Remains the child present during the forecast of his future.','this same child','benwick-elaine-court'),
  ],'Galahad here is Launcelot’s earlier name, not his later son physically present. The mother’s predicted many winters and the twenty-year revenge horizon are future claims.'],
  ['The journey to Cornwall','summary',[
    p('nimue','Travels to Cornwall, weary of Merlin’s pressure and afraid of his craft.','came into Cornwall','cornwall-country'),
    p('merlin','Accompanies Nimue, shows wonders and persistently seeks her virginity.','Merlin lay about the lady','cornwall-country'),
  ],'The departing lady is the ongoing traveller Nimue, not Ban’s queen who just spoke. Her fear and wish to be rid of him are explicit; the devil’s-son explanation is the narrated belief, not a new physical parent.'],
  ['The wonder beneath the stone','direct',[
    p('merlin','Shows Nimue an enchanted wonder under a great stone.','Merlin showed to her','merlin-cornwall-stone'),
    p('nimue','Is shown the underground marvel.','showed to her in a rock','merlin-cornwall-stone'),
  ],'No entombment has yet been completed. The stone’s exact site and interior geometry remain unnamed.'],
  ['Merlin beneath the stone','direct',[
    p('nimue','Induces Merlin to enter and works so he cannot get out.','she made Merlin to go under that stone','merlin-cornwall-stone-outside'),
    p('merlin','Is confined beneath the stone despite his craft.','he came never out','merlin-cornwall-stone-underneath'),
  ],'The action is confinement, not an observed death. The heading’s there died must be retained alongside the later living voice in IV.5, as recorded in the continuity register.'],
  ['Nimue leaves the rock','direct',[
    p('nimue','Leaves Merlin confined beneath the stone.','she departed and left Merlin',null),
    p('merlin','Remains left behind in the stone prison.','left Merlin','merlin-cornwall-stone-underneath'),
  ],'Departure separates her unknown endpoint from his confinement. Do not merge either with an unrelated tower or assign the departure a witnessed death.'],
]},{book:4,chapter:2,scenes:[
  ['Arthur at Camelot','summary',[
    p('arthur','Returns to Camelot and holds a joyful feast.','rode to Camelot','camelot-royal-court'),
    g('arthur-camelot-feast-company','Participates in the king’s feast.','held there a great feast','camelot-royal-court'),
  ],'No named guest is specified. The feast precedes his return to Cardoile in the next cut.'],
  ['The five kings’ invasion reported','direct',[
    p('arthur','Receives news at Cardoile and vows to meet the invading kings.','returned unto Cardoile','cardoile-royal-court'),
  ],'Denmark, his brother Ireland, Vale, Soleise and Longtains are five reported invaders, not attending Arthur’s court. Keep this Ireland king distinct from earlier differently named Irish rulers pending explicit identity evidence. The informant is unspecified.'],
  ['The summons to Pellinore','direct',[
    p('arthur','Orders a written request that Pellinore raise men and follow urgently.','the king let write unto King Pellinore','cardoile-royal-court'),
  ],'Pellinore is an absent recipient. Neither a named scribe nor completed receipt and arrival is described.'],
  ['The hurried departure ordered','direct',[
    p('arthur','Refuses delay and sends orders for absent followers to catch up.','the king by no mean would abide','cardoile-royal-court'),
    g('cardoile-present-angry-barons','Privately resents the king’s sudden departure.','All the barons were privily wroth','cardoile-royal-court'),
  ],'Those not at court receive messages and are not physically included among the present angry barons. Private resentment is not an openly declared revolt.'],
  ['Arthur asks Guenever to come','direct',[
    p('arthur','Asks Guenever to accompany him and says he will protect her.','the king came to Queen Guenever','cardoile-royal-court'),
    p('guenever','Agrees to be ready at his command.','said she','cardoile-royal-court'),
  ],'The consent is to this journey, not a guarantee of future safety. The next cut enacts departure.'],
  ['The camp beside Humber','summary',[
    p('arthur','Leaves next morning and camps in a forest beside Humber.','the king and the queen departed','arthur-humber-forest-camp'),
    p('guenever','Travels north with Arthur to the forest camp.','the queen departed','arthur-humber-forest-camp'),
    g('arthur-initial-humber-fellowship','Accompanies the royal party and lodges beside Humber.','such fellowship as they had','arthur-humber-forest-camp'),
  ],'The force is limited to those already available, not Pellinore’s still-unarrived reinforcement by assumption. The forest and river are named relatively.'],
  ['The invaders’ council','direct',[
    ...rulers('Hears the proposal for an immediate night attack','unto the five kings above said',null),
    p('five-kings-unnamed-royal-brother-adviser','Urges attacking before Arthur’s reinforcements arrive.','brother unto one of the five kings',null),
  ],'The adviser’s exact royal brother is not specified. Arthur is the absent target. The prediction that none will escape is an intended outcome, not a casualty state.'],
]},{book:4,chapter:3,scenes:[
  ['The invaders come by night','summary',[
    ...rulers('Approaches by North Wales and attacks Arthur’s camp at night','these five kings assented','arthur-humber-forest-camp'),
    g('five-kings-invading-host','Falls on the pavilion camp by night.','set upon his host','arthur-humber-forest-camp'),
    g('arthur-initial-humber-fellowship','Is attacked while lodging in pavilions.','the king and his knights were in their pavilions','arthur-humber-forest-camp'),
  ],'The North Wales route is retained even where modern geography seems indirect. The king’s individual sleeping arrangement is given next.'],
  ['The royal pavilion','direct',[
    p('arthur','Rests unarmed beside Guenever.','King Arthur was unarmed','humber-royal-pavilion'),
    p('guenever','Rests with Arthur when the attack begins.','with his Queen Guenever','humber-royal-pavilion'),
  ],'The text does not describe a sexual act. Both are in the royal tent, separate from the three knights’ nearby little pavilion.'],
  ['The little pavilion nearby','direct',[
    p('kay','Warns that remaining unarmed is unwise.','said Sir Kay','humber-three-knights-pavilion'),
    p('gawaine','Dismisses the need for armour with Griflet.','said Sir Gawaine','humber-three-knights-pavilion'),
    p('griflet','Shares Gawaine’s confidence while resting nearby.','Sir Griflet','humber-three-knights-pavilion'),
  ],'The exchange belongs to the three-knight tent. It must not place the unarmed queen in their sleeping pavilion.'],
  ['The alarm and arming','direct',[
    p('arthur','Hears the alarm, calls his fellows to arms and equips himself.','said King Arthur','arthur-humber-forest-camp'),
    ...['kay','gawaine','griflet'].map((id,i)=>p(id,`Arms after the alarm in the nearby camp (${i+1} of three knights).`,'they were armed anon at all points','arthur-humber-forest-camp')),
    g('humber-camp-alarm-criers','Cries treason as the attack is heard.','many cried, Treason','arthur-humber-forest-camp'),
  ],'The fighters arm; there is no evidence Guenever puts on a knight’s armour. Treason is the alarm’s interpretation, not an identified insider’s proven betrayal.'],
  ['The wounded rider’s warning','direct',[
    p('humber-wounded-warning-knight','Reports the host destroyed and urges saving king and queen.','a wounded knight unto the king','arthur-humber-forest-camp'),
    p('arthur','Receives the urgent warning of casualties.','unto the king','arthur-humber-forest-camp'),
  ],'The report overstates total destruction compared with the later discovery of most survivors. Retain the warning as reported belief, not a complete death ledger.'],
  ['The rough water of Humber','direct',[
    ...royal('Reaches rough Humber water and hesitates to cross','the king and the queen and the three knights','humber-royal-escape-bank'),
  ],'The three are Kay, Gawaine and Griflet just staged. Guenever prefers risk of drowning to capture, but no crossing or drowning occurs here.'],
  ['The five kings approach','direct',[
    ...royal('Faces the approaching five rulers during the escape','as they stood so talking','humber-royal-escape-bank'),
    ...rulers('Approaches alone on horseback with spear ready','the five kings coming on horseback by themself alone','humber-five-kings-approach'),
  ],'Kay offers to face two and tells the other three fighters to face one each; the three-count objection omits Arthur before the four-man plan. Preserve the dialogue without deleting Arthur. The titles cannot be assigned to individual upcoming courses.'],
  ['Kay’s first course','direct',[
    p('kay','Kills one king with a spear thrust through shield and body.','Sir Kay let his horse run','humber-five-kings-encounter'),
    ['five-kings-kay-first-victim','body','Is the first ruler killed, with title unassigned.','humber-five-kings-encounter','the king fell to the earth stark dead'],
  ],'One of the five dies, but the source does not say which titled ruler. Do not automatically make him Denmark or Ireland by roster order.'],
  ['Gawaine’s course','direct',[
    p('gawaine','Pierces a second king through the body.','Sir Gawaine','humber-five-kings-encounter'),
    p('five-kings-gawaine-victim','Receives the fatal course, with title not specified.','smote him through the body','humber-five-kings-encounter'),
  ],'The later collective confirms all five dead; this immediate clause names no exact title or separate fall. Preserve victim-role uncertainty.'],
  ['Arthur’s course','direct',[
    p('arthur','Spears another ruler dead through the body.','King Arthur ran to another','humber-five-kings-encounter'),
    ['five-kings-arthur-victim','body','Dies in Arthur’s course, title unknown.','humber-five-kings-encounter','fell to the earth dead'],
  ],'This is the third course, not a new sixth invading king. The victim role must map to the five-title set without invented certainty.'],
  ['Griflet’s course','direct',[
    p('griflet','Unhorses the fourth ruler with a neck-breaking fall.','Sir Griflet ran unto the fourth king','humber-five-kings-encounter'),
    ['five-kings-griflet-victim','body','Dies from the broken neck in the fall.','humber-five-kings-encounter','his neck brake'],
  ],'The fatal neck injury is explicit and later collective death confirms it. His title remains unstated.'],
  ['Kay’s second encounter','direct',[
    p('kay','Kills the fifth king with a blow cleaving helm and head.','Sir Kay ran unto the fifth king','humber-five-kings-encounter'),
    ['five-kings-kay-second-victim','body','Is killed in Kay’s second fatal encounter.','humber-five-kings-encounter','clave the helm and the head'],
  ],'Kay fulfils the two-opponent undertaking. This fifth victim is a different man from his first, with no title mapping supplied.'],
  ['The queen’s barge','direct',[
    p('arthur','Praises Kay and helps place Guenever in a Humber barge.','said King Arthur','humber-royal-escape-bank'),
    p('kay','Receives praise for fulfilling his promise.','Sir Kay for his deeds','humber-royal-escape-bank'),
    p('gawaine','Helps the royal party put Guenever aboard.','they set the queen in a barge','humber-royal-escape-bank'),
    p('griflet','Shares the party’s embarkation of the queen.','they set the queen','humber-royal-escape-bank'),
    p('guenever','Boards the barge and promises to spread Kay’s fame.','said the queen','humber-queen-barge'),
  ],'The four fighters remain ashore while the queen is put aboard. No boat crew or safe destination is named. Her conditional praise of a beloved does not establish a relationship for Kay.'],
  ['Guenever leaves by water','summary',[
    p('guenever','Departs in the barge after praising Kay.','the queen departed',null),
  ],'The destination is unknown; she does not remain physically with the four returning fighters. No shipwreck is reported.'],
  ['The surviving host found','direct',[
    ...['arthur','kay','gawaine','griflet'].map((id,i)=>p(id,`Returns to the forest and joins the surviving force (${i+1} of four fighters).`,'the king and the three knights rode into the forest','humber-surviving-royal-host')),
    g('humber-surviving-royal-followers','Is found largely alive despite the earlier panicked report.','the most part of his people','humber-surviving-royal-host'),
  ],'Arthur reports all five kings dead and orders cohesion until daylight. This direct survivor discovery corrects the warning’s total-destruction impression; it does not resurrect people actually killed.'],
  ['The invaders find their rulers','direct',[
    g('five-kings-bereaved-invading-followers','Finds the dead rulers and collapses in grief.','they made such dole','humber-five-kings-encounter'),
    ['five-invading-royal-bodies','body','Lies dead where the followers discover the rulers.','humber-five-kings-encounter','the five kings dead'],
  ],'All five titled rulers are now collectively confirmed dead, while the mapping to individual victim roles remains unresolved. The group body row overlaps the five prior victims and must not add five more deaths.'],
  ['The counterattack','direct',[
    p('arthur','Attacks the dismayed host with a small force.','came King Arthur','humber-counterattack-field'),
    g('arthur-humber-counterattack-force','Supports the king’s assault on both flanks.','but with a few people','humber-counterattack-field'),
    ['humber-thirty-thousand-invader-dead','body','Is stated to number thirty thousand after the rout.','humber-counterattack-field','slain to the number thirty thousand'],
  ],'Well-nigh no escape and all slain are preserved source formulations, not proof every last individual of an independently counted army died. The three knights are not all separately described delivering blows here.'],
  ['Arthur gives thanks','direct',[
    p('arthur','Kneels and gives thanks after the battle ends.','the king kneeled down','humber-counterattack-field'),
  ],'A religious response to victory, not proof of a new apparition or resurrection of casualties.'],
  ['Guenever returns','direct',[
    p('arthur','Sends for Guenever after the victory.','he sent for the queen','humber-counterattack-field'),
    p('guenever','Returns and rejoices at the victory.','soon she was come','humber-counterattack-field'),
  ],'The actual return is explicit but her intermediate barge destination and return transport are omitted. Do not invent a new crossing route or named courier.'],
]},{book:4,chapter:4,scenes:[
  ['News of Pellinore’s approach','direct',[
    p('arthur','Learns Pellinore is three miles away and orders a victory report sent to him.','came one to King Arthur','humber-counterattack-field'),
    p('pellinore-approach-messenger','Reports the approaching reinforcement and is sent to inform it of the outcome.','told him that King Pellinore was within three mile','humber-counterattack-field'),
  ],'Pellinore and his host remain three miles away until the next arrival. Sending the reporter onward does not merge the two forces at this boundary.'],
  ['Pellinore arrives after the battle','direct',[
    p('pellinore','Arrives with his host and greets Arthur and the people.','King Pellinore came with a great host','humber-counterattack-field'),
    p('arthur','Receives Pellinore after victory.','the people and the king','humber-counterattack-field'),
    g('pellinore-late-humber-reinforcements','Joins the survivors after the fighting.','with a great host','humber-counterattack-field'),
    g('humber-surviving-royal-followers','Welcomes the arriving reinforcement with joy.','great joy made on every side','humber-counterattack-field'),
  ],'The reinforcement does not receive credit for the earlier slaughter merely because its arrival follows it.'],
  ['The losses counted','summary',[
    p('arthur','Orders a search and count of his own side’s losses.','the king let search','arthur-humber-forest-camp'),
    ['humber-royal-two-hundred-plus-dead','body','Is counted as a little over two hundred men killed.','arthur-humber-forest-camp','little past two hundred men slain'],
    ['humber-eight-round-table-dead','body','Is found slain in the pavilions as eight Round Table knights.','arthur-humber-forest-camp','eight knights of the Table Round'],
  ],'Eight is a knightly subset whose inclusion within or addition to the larger count is not explicitly resolved. No eight individual names are supplied; do not kill existing named knights arbitrarily.'],
  ['The abbey of La Beale Adventure','summary',[
    p('arthur','Founds and endows La Beale Adventure at the battlefield.','let it call the Abbey of La Beale Adventure','la-beale-adventure-abbey-site'),
  ],'The foundation is actual but construction duration and exact floor plan are absent. Do not equate it with an unrelated abbey or claim the full buildings appeared in one instant.'],
  ['News carried to the five kingdoms','summary',[
    g('five-kingdoms-returning-news-bearers','Returns home with news of the kings’ deaths.','some of them came into their countries',null),
    g('five-kingdoms-bereaved-households','Mourns the reported deaths in the five rulers’ lands.','there was made great dole',null),
    g('arthur-northern-enemies-hearing-defeat','Is distressed at the news of Arthur’s victory.','the kings of the North',null),
    p('unqualified-north-wales-king-news','Hears of the battle with sorrow under an unspecified North Wales title.','the King of North Wales',null),
  ],'The generic North Wales king is not automatically Rience or Cradelment. The dispersed reactions have no single physical council endpoint. This report confirms some survivors carried news, despite the prior near-total destruction language.'],
  ['Arthur returns to Camelot','summary',[
    p('arthur','Returns quickly to Camelot after the victory and foundation.','the king returned unto Camelot','camelot-royal-court'),
  ],'The short return names no complete entourage. Pellinore is explicitly summoned at the next cut rather than inferred in every step of this journey.'],
  ['The eight empty places','direct',[
    p('arthur','Calls Pellinore to choose replacements for eight dead table knights.','he called King Pellinore','camelot-royal-court'),
    p('pellinore','Recommends four older and four younger knights.','said Pellinore','camelot-royal-court'),
  ],'The eight vacancies arise from actual unnamed casualties; this does not make every earlier empty-seat count a full current inventory. Selection is not yet seating.'],
  ['The four older nominees','direct',[
    p('arthur','Asks for the older nominees and approves Pellinore’s list.','said King Arthur','camelot-royal-court'),
    p('pellinore','Nominates Uriens, the King of the Lake, Hervise and Galagars.','said King Pellinore','camelot-royal-court'),
  ],'The named candidates are proposed, not necessarily standing in the conversation. Hervise de Revel is a spelling variant requiring canonical mapping to the earlier Hervis; King of the Lake is a male ruler, not a lake maiden.'],
  ['The younger nominees','direct',[
    p('arthur','Asks for the younger names and especially endorses Kay’s prowess.','said Arthur','camelot-royal-court'),
    p('pellinore','Proposes Gawaine, Griflet and Kay before the fourth choice follows.','said Pellinore','camelot-royal-court'),
  ],'Three of the four young candidates are named here, with the final choice in IV.5. Their earlier table-associated appearances remain source chronology tensions rather than grounds to omit this explicit replacement ceremony.'],
]},{book:4,chapter:5,scenes:[
  ['The final two nominees','direct',[
    p('pellinore','Offers Bagdemagus or Tor for the final place while acknowledging paternal partiality.','said King Pellinore','camelot-royal-court'),
    p('arthur','Receives the two-candidate recommendation for the remaining place.','I shall put to you two knights','camelot-royal-court'),
  ],'The candidates are discussed before selection. Pellinore’s claims about Tor’s aversion to wrong are attributed praise, not an instruction to erase his recent refusal of mercy.'],
  ['Arthur chooses Tor','direct',[
    p('arthur','Chooses Tor and postpones Bagdemagus, while disparaging Tor’s maternal birth.','said Arthur','camelot-royal-court'),
    p('pellinore','Hears Arthur’s preference for his son.','as he is on your side','camelot-royal-court'),
  ],'The hierarchy of birth is Arthur’s expressed prejudice. It does not establish a moral defect in Tor’s mother or a second choice of knighthood; this concerns the table place.'],
  ['The eight take their seats','direct',[
    ...['uriens','king-of-lake','hervis-revel','galagars','gawaine','griflet','kay','tor'].map((id,i)=>p(id,`Takes a named replacement seat by the agreed eight-knight selection (${i+1} of eight).`,'they set in their sieges','camelot-round-table')),
    g('camelot-eight-selection-assenting-barons','Approves the chosen eight.','assent of all the barons','camelot-round-table'),
  ],'The eight are exactly the four older nominees plus Gawaine, Griflet, Kay and the selected Tor. This is actual admission/seating; do not count the barons as extra copies of the eight where membership overlaps.'],
  ['Bagdemagus departs with his squire','summary',[
    p('bagdemagus','Leaves angrily after Tor is advanced ahead of him.','Sir Bagdemagus was wonderly wroth',null),
    p('bagdemagus-squire','Accompanies his lord’s sudden departure.','took his squire with him',null),
  ],'Bagdemagus is an actual disappointed court observer here. He is not yet admitted and his anger is not an actual attack on Tor.'],
  ['The cross in the forest','direct',[
    p('bagdemagus','Rides long, reaches a forest cross, dismounts and prays.','came to a cross','bagdemagus-forest-cross'),
    p('bagdemagus-squire','Travels with him to the forest cross.','they came to a cross','bagdemagus-forest-cross'),
  ],'The unnamed cross is not automatically Balin’s earlier warning cross. His prayer does not narrate a new priest or religious community.'],
  ['The squire reads the inscription','direct',[
    p('bagdemagus-squire','Reads the condition for his lord’s return and advises going back.','his squire found written','bagdemagus-forest-cross'),
    p('bagdemagus','Refuses return until he earns great renown and table-worthiness.','said Bagdemagus','bagdemagus-forest-cross'),
  ],'The written condition of winning a table knight body for body is not an actual killing now. The squire’s return advice and his lord’s contrary vow both remain as stated.'],
  ['The holy herb beside the way','direct',[
    p('bagdemagus','Finds a branch described as a Grail sign while travelling.','he found a branch of an holy herb',null),
  ],'The narrator associates such tokens with good living. It is a found object and symbolic claim, not actual achievement of the Grail or evidence a Grail apparition appears. The squire’s current location is not reiterated.'],
  ['The voice beneath the stone','direct',[
    p('bagdemagus','Hears Merlin’s distress and attempts to help at the great stone.','Sir Bagdemagus would have holpen him','merlin-cornwall-stone-outside'),
    p('merlin','Is audibly alive in confinement beneath the stone.','he heard him make great dole','merlin-cornwall-stone-underneath'),
  ],'This living voice is the explicit tension with IV.1’s death heading. The hundred-men weight comparison does not stage a hundred failed rescuers. Nimue is absent.'],
  ['Merlin answers Bagdemagus','direct',[
    p('merlin','Tells Bagdemagus rescue is impossible except through the woman who confined him.','he bad leave his labour','merlin-cornwall-stone-underneath'),
    p('bagdemagus','Hears the confined Merlin tell him to stop trying.','Merlin wist he was there','merlin-cornwall-stone-outside'),
  ],'There is a real communication across the barrier, not an unacknowledged resurrection. No extraction occurs. The woman is the absent imprisoner, not a new arrival.'],
  ['Bagdemagus’s later return summarized','summary',[
    p('bagdemagus','Leaves, gains renown in many adventures and eventually returns for table admission.','was made knight of the Round Table',null),
  ],'A long compressed career and later ceremony are summarized without individual episodes or dates. The final new-tidings transition must not flatten that whole span into a single next morning in every storyline.'],
]},{book:4,chapter:6,scenes:[
  ['The three hunters draw ahead','summary',[
    ...['arthur','uriens','accolon'].map((id,i)=>p(id,`Outrides the hunting fellowship by ten miles in pursuit of a hart (${i+1} of three).`,'they three were then ten mile from their fellowship','three-kings-enchanted-hunt-forest')),
    ['enchanted-hunt-great-hart','animal','Leads the three best-mounted hunters far ahead.','three-kings-enchanted-hunt-forest','followed a great hart'],
  ],'The wider knights are behind, not co-located after the ten-mile chase. This hart is not the white wedding hart already killed in Gawaine’s quest. Accolon’s Gaul title does not change him into either continental king.'],
  ['The horses exhausted','direct',[
    p('arthur','Is left on foot and asks what to do.','said King Arthur','three-kings-enchanted-hunt-forest'),
    p('uriens','Suggests seeking lodging on foot after the mounts die.','said King Uriens','three-kings-enchanted-hunt-forest'),
    p('accolon','Is stranded on foot with the two kings.','all three on foot','three-kings-enchanted-hunt-forest'),
    ['enchanted-hunt-three-dead-mounts','body','Dies under the three hunters from the hard chase.','three-kings-enchanted-hunt-forest','slew their horses underneath them'],
    ['enchanted-hunt-great-hart','animal','Is still seen ahead, exhausted and concealed.','three-kings-enchanted-hunt-forest','saw the hart afore them passing weary'],
  ],'The three horse deaths are explicit, with no automatic identity to earlier reused mounts. The hart is not yet confirmed dead.'],
  ['The hart by the water bank','direct',[
    ...['arthur','uriens','accolon'].map((id,i)=>p(id,`Sees the exhausted hart at the water bank (${i+1} of three hunters).`,'they ware of the hart','enchanted-hunt-water-bank')),
    ['enchanted-hunt-great-hart','animal','Lies at the bank with a dog biting its throat.','enchanted-hunt-water-bank','hart that lay on a great water bank'],
    ['enchanted-hunt-throat-biting-brachet','animal','Bites the hart’s throat at the bank.','enchanted-hunt-water-bank','a brachet biting on his throat'],
    ['enchanted-hunt-other-hounds','animal','Arrives behind the throat-biting dog.','enchanted-hunt-water-bank','more other hounds came after'],
  ],'The brachet is not assigned Tor’s recovered white dog without evidence. The following dressing confirms the hart’s death, not a fully described separate human spear kill.'],
  ['Arthur dresses the hart','direct',[
    p('arthur','Sounds the hunting prize and dresses the dead hart.','King Arthur blew the prise','enchanted-hunt-water-bank'),
    ['enchanted-hunt-great-hart','body','Is prepared after the hunt.','enchanted-hunt-water-bank','dight the hart'],
  ],'The carcass treatment is actual. The other two hunters are not individually restaged by the short single-actor clause.'],
  ['The silk-hung ship','direct',[
    p('arthur','Sees the silk-hung vessel approach and land on the sands.','the king looked about','enchanted-ship-landing'),
    p('uriens','Is among the three approached by the ship.','came right unto them','enchanted-ship-landing'),
    p('accolon','Waits with the kings as the vessel lands.','unto them and landed','enchanted-ship-landing'),
  ],'The ship moves without a visible crew, but no named navigator or controller is yet physically revealed. The water has no explicit name.'],
  ['The empty ship examined','direct',[
    p('arthur','Looks aboard, sees no earthly creature and invites the others to inspect it.','Arthur went to the bank','enchanted-ship-landing'),
    p('uriens','Hears Arthur’s invitation to board.','Sirs, said the king','enchanted-ship-landing'),
    p('accolon','Is included in the invitation with Uriens.','let us see what is in this ship','enchanted-ship-landing'),
  ],'No earthly creature seen is a viewpoint observation, not proof the later maidens are absent from every hidden room or are dead spirits.'],
  ['The three aboard','direct',[
    ...['arthur','uriens','accolon'].map((id,i)=>p(id,`Boards and observes the rich silk hangings (${i+1} of three).`,'they went in all three','enchanted-ship-deck')),
  ],'Actual boarding follows the inspection. The dead hunting horses remain ashore and are not placed in the ship.'],
  ['The torches and twelve maidens','direct',[
    p('arthur','Is greeted by name and thanks the kneeling women.','The king thanked them fair','enchanted-ship-deck'),
    p('uriens','Sees the sudden lights and maidens with his fellow guests.','there suddenly were about them','enchanted-ship-deck'),
    p('accolon','Remains among the three surrounded by the hundred torches.','about them an hundred torches','enchanted-ship-deck'),
    g('enchanted-ship-twelve-maidens','Emerges, kneels and welcomes Arthur by name.','twelve fair damosels','enchanted-ship-deck'),
  ],'The women are physically described guests’ hosts, without an identity reveal as Morgan or Nimue. Their knowledge of Arthur is explicit even though he has not identified them.'],
  ['The supper chamber','direct',[
    ...['arthur','uriens','accolon'].map((id,i)=>p(id,`Is led to the rich chamber and served a lavish supper (${i+1} of three).`,'the king and his two fellows','enchanted-ship-supper-chamber')),
    g('enchanted-ship-twelve-maidens','Leads the guests into the supper chamber.','they led the king','enchanted-ship-supper-chamber'),
  ],'All wines and meats is the narrative abundance description, not an exact food inventory. The same emerging maidens supply the escort antecedent; no separate named cooks are supplied.'],
  ['The three sleeping chambers','direct',[
    p('arthur','Is put to bed in the first rich chamber and sleeps deeply.','King Arthur was led into a chamber','enchanted-ship-arthur-bedchamber'),
    p('uriens','Sleeps in a separate rich chamber.','King Uriens served, and led into such another chamber','enchanted-ship-uriens-bedchamber'),
    p('accolon','Is led into the third bedroom and falls asleep.','Sir Accolon was led into the third chamber','enchanted-ship-accolon-bedchamber'),
  ],'Three separate rooms and endpoints matter for the later split awakening. Deep sleep is not death, and no method of transporting the sleepers is yet witnessed.'],
  ['Uriens wakes at Camelot','direct',[
    p('uriens','Wakes in Morgan’s arms at Camelot and wonders how he travelled two days’ distance.','King Uriens was in Camelot','camelot-uriens-morgan-bedchamber'),
    p('morgan','Is in bed holding her husband when he wakes.','in his wife’s arms, Morgan le Fay','camelot-uriens-morgan-bedchamber'),
  ],'The transport is unreported. Morgan’s physical presence at awakening is explicit but does not prove she personally sailed as one of the twelve women.'],
  ['Arthur wakes in prison','direct',[
    p('arthur','Awakes in a dark prison hearing distressed knights.','King Arthur awoke','damas-dark-prison'),
    g('damas-imprisoned-complaining-knights','Is heard lamenting around the newly awakened king.','many complaints of woful knights','damas-dark-prison'),
  ],'Uriens and Accolon are not in this prison. The jail’s lord and location are learned next; the shift is not a voluntary journey or a proven waking death.'],
]},{book:4,chapter:7,scenes:[
  ['The prisoners’ account','direct',[
    p('arthur','Questions the starving prisoners about their captivity.','said King Arthur','damas-dark-prison'),
    g('damas-twenty-surviving-prisoners','Explains Damas’s coercive captures, the land dispute and eighteen earlier starvation deaths.','We be here twenty knights','damas-dark-prison'),
  ],'Arthur is additional to the twenty, not one of the long-held captives. Damas, Ontzlake and the eighteen dead are reported subjects, not current occupants newly staged by this account. Ontzlake is not the recently killed Hontzlake.'],
  ['The visitor to the prison','direct',[
    p('morgan-damas-prison-agent','Offers release only if Arthur fights for her lord.','there came a damosel unto Arthur','damas-dark-prison'),
    p('arthur','Responds without knowing her true allegiance.','I cannot say, said he','damas-dark-prison'),
  ],'Her Morgan connection is disclosed to the reader later. Threatened permanent captivity is not a current death.'],
  ['Arthur’s condition for fighting','direct',[
    p('arthur','Agrees to fight only if all prisoners are released with him.','all these prisoners, I will do the battle','damas-dark-prison'),
    p('morgan-damas-prison-agent','Accepts the condition and promises horse and armour.','Yes, said the damosel','damas-dark-prison'),
    g('damas-twenty-surviving-prisoners','Remains the explicitly present group included in Arthur’s condition.','all these prisoners','damas-dark-prison'),
  ],'The promised equipment and release are not yet delivered. Arthur accepts a coerced champion role to save lives, not an informed endorsement of Damas’s entire claim.'],
  ['The maiden’s false identity','direct',[
    p('arthur','Thinks he recognizes the visitor from his own court.','Meseemeth, damosel','damas-dark-prison'),
    p('morgan-damas-prison-agent','Falsely denies visiting Arthur’s court and claims to be the lord’s daughter.','I am the lord’s daughter of this castle','damas-dark-prison'),
  ],'Her cover story is not actual genealogy. Arthur’s suspicion does not yet amount to verified knowledge that she serves Morgan.'],
  ['The narrator identifies the agent','commentary',[],
    'Narrator reveals that the visitor is one of Morgan’s maidens. This corrects the false daughter claim for the reader without moving Morgan into the prison or automatically revealing the truth to Arthur.'],
  ['The message to Damas','direct',[
    p('morgan-damas-prison-agent','Reports Arthur’s willingness to fight to Damas.','she went unto Sir Damas','damas-castle-lord-chamber'),
    p('damas','Receives the report and summons the prospective champion.','he sent for Arthur','damas-castle-lord-chamber'),
  ],'Arthur remains the absent summoned prisoner until the next appearance. No named messenger beyond the reporting agent is introduced.'],
  ['Arthur before Damas','direct',[
    p('arthur','Appears in good bodily form before the castle knights.','when he came he was well coloured','damas-castle-audience'),
    g('damas-knights-seeing-arthur','Remarks that such a well-made knight should not die in prison.','all knights that saw him','damas-castle-audience'),
  ],'Their assessment contrasts with the starving older captives; it does not heal the captives or identify Arthur publicly as king. Damas is explicitly party to the following covenant.'],
  ['The covenant sworn','direct',[
    p('arthur','Agrees to fight Damas’s cause to the uttermost on release of all other knights.','Sir Damas and he were agreed','damas-castle-audience'),
    p('damas','Swears to Arthur that the other captives will be freed.','Sir Damas sworn unto Arthur','damas-castle-audience'),
  ],'This is the actual agreement after the agent’s preliminary promise. The later duel must not erase its hostage-release condition.'],
  ['The prisoners brought into the hall','direct',[
    g('damas-twenty-surviving-prisoners','Is brought into the hall, released and stays to watch the coming battle.','all the twenty knights were brought out','damas-castle-hall'),
  ],'Their freedom is now actually delivered. The twenty remain weakened from hunger; release is not an explicit medical recovery. Eighteen earlier dead captives do not return among them.'],
]},{book:4,chapter:8,scenes:[
  ['Accolon wakes beside the fountain','direct',[
    p('accolon','Wakes dangerously close to the deep well and denounces the ship’s women as betrayers.','he found himself by a deep well-side','accolon-deep-well'),
  ],'He is alive within half a foot of peril, not already drowned. Calling the women devils is his angry interpretation, not a confirmed species change. Arthur and Uriens are absent objects of his prayer.'],
  ['The dwarf from Morgan','direct',[
    p('morgan-excalibur-delivery-dwarf','Brings Excalibur and its scabbard with Morgan’s order for merciless combat.','there came a dwarf','accolon-deep-well'),
    p('accolon','Receives the true weapons and reminder of his private promise.','she hath sent you here Excalibur','accolon-deep-well'),
  ],'This is actual weapon delivery. The dwarf is distinct from Tor’s guide and Balin’s mourner. Morgan’s promised queenship for a head-bearing maiden is conditional; no head has yet been taken. The opponent is not named to Accolon in this message.'],
  ['Accolon accepts Morgan’s charge','direct',[
    p('accolon','Affirms his promise and infers Morgan arranged the enchantments for the duel.','said Accolon','accolon-deep-well'),
    p('morgan-excalibur-delivery-dwarf','Confirms recent contact and endorses the inference.','said the dwarf','accolon-deep-well'),
  ],'Accolon has the sword now. His later claim of most-of-a-year custody remains a separate recorded source tension. The dwarf’s confirmation does not physically introduce Morgan at the well.'],
  ['The invitation to the manor','direct',[
    p('accolon','Is invited to rest at a nearby manor.','saluted Accolon','accolon-deep-well'),
    p('accolon-manor-inviting-knight','Arrives and invites the awakened man to his manor.','there came a knight','accolon-deep-well'),
    p('accolon-manor-inviting-lady','Accompanies the inviting knight and party.','and a lady with six squires','accolon-deep-well'),
    g('accolon-manor-six-inviting-squires','Accompanies the knight and lady to the well.','six squires','accolon-deep-well'),
  ],'The invitation scene names neither knight nor lady. Ontzlake’s manor is identified by the ensuing lodging explanation, but the specific inviter should not be merged automatically with the thigh-wounded lord.'],
  ['The manor by the priory','summary',[
    p('accolon','Mounts an available horse and reaches the manor by the priory.','Accolon mounted upon a void horse','ontzlake-priory-manor'),
    p('accolon-manor-inviting-knight','Conducts Accolon to the fair manor.','went with the knight','ontzlake-priory-manor'),
    ['accolon-manor-available-horse','animal','Is provided as the living mount for the short journey.','ontzlake-priory-manor','a void horse'],
  ],'The manor is later explicitly Ontzlake’s lodging. This new available mount is not the exhausted hunting horse restored to life. The lady and six squires are not separately described in the arrival clause.'],
  ['The challenge sent to Ontzlake','summary',[
    p('damas','Sends his brother the challenge for prime tomorrow.','Sir Damas sent unto his brother','damas-castle'),
  ],'Ontzlake is the absent recipient until the next receipt scene. The unnamed messenger is not automatically Morgan’s dwarf. Arthur is described as the found champion without his royal identity being disclosed to the brother.'],
  ['Ontzlake’s wounds','direct',[
    p('ontzlake','Receives the challenge while wounded through both thighs and is willing to fight despite it.','word came unto Sir Ontzlake','ontzlake-priory-manor'),
  ],'The spear wounding happened shortly before but its attacker is unnamed. Both thighs, not one, are explicit. Readiness is not recovery or actual entry into the duel.'],
  ['Accolon undertakes the cause','direct',[
    p('accolon','Offers to fight for the wounded host after hearing the challenge.','he said that he would fight for him','ontzlake-priory-manor'),
    p('ontzlake','Is present as Accolon’s wounded host in the substitution.','Accolon was with Sir Ontzlake lodged','ontzlake-priory-manor'),
  ],'Morgan’s means explains the lodging scheme but she is not physically attending this agreement. Accolon connects the commission to the sword delivery; it does not prove he knows Arthur is the opponent.'],
  ['Ontzlake sends his answer','direct',[
    p('ontzlake','Thanks Accolon and sends acceptance of the appointed field encounter.','Sir Ontzlake sent word','ontzlake-priory-manor'),
    p('accolon','Receives gratitude for replacing the injured lord in combat.','thanked Sir Accolon','ontzlake-priory-manor'),
  ],'Damas is an absent recipient. Sending word does not transport the wounded host to Damas’s room or complete the fight.'],
  ['Arthur prepares in the morning','direct',[
    p('arthur','Is armed and mounted and asks when they go to the field.','Sir Arthur was armed and well horsed','damas-castle'),
    p('damas','Directs Arthur to hear mass first.','said Sir Damas','damas-castle'),
  ],'The promised equipment is actually supplied by now, though no named armorer is given. Arthur’s current mount is a new provision after the hunt deaths.'],
  ['The mass and the messenger','direct',[
    p('arthur','Hears mass before the readiness messenger arrives.','Arthur heard a mass','damas-castle-chapel'),
    p('ontzlake-duel-readiness-squire','Comes on horseback and reports the opposing champion ready.','there came a squire on a great horse','damas-castle-chapel'),
    p('damas','Is asked whether his knight is ready.','asked Sir Damas','damas-castle-chapel'),
  ],'The squire is a new explicitly mounted messenger, not one of the six inviters by assumption. The opponent remains an absent ready champion.'],
  ['The twelve appointed keepers','direct',[
    p('arthur','Mounts before the gathered country spectators.','Sir Arthur mounted upon horseback','damas-ontzlake-duel-field'),
    g('damas-ontzlake-country-spectators','Assembles and participates in selecting the keepers.','all the knights and commons of that country','damas-ontzlake-duel-field'),
    g('damas-ontzlake-twelve-field-keepers','Is chosen to attend the two combatants.','twelve good men of the country','damas-ontzlake-duel-field'),
  ],'The twelve keepers are a subset of the assembled people, not twelve extra combatants or later dead kings. The twenty freed prisoners may be among spectators but are not named by this general count.'],
  ['The sword offered as Morgan’s gift','direct',[
    p('morgan-counterfeit-sword-maiden','Brings a sword and scabbard claiming they are Arthur’s returned weapons.','a damosel from Morgan le Fay','damas-ontzlake-duel-field'),
    p('arthur','Is offered weapons presented as Morgan’s loving gift.','brought unto Sir Arthur','damas-ontzlake-duel-field'),
  ],'The sword likeness is explicit; the true sword and scabbard are with Accolon. This messenger is not automatically the earlier prison agent or one of the ship’s women.'],
  ['Arthur accepts the returned weapons','direct',[
    p('arthur','Thanks the maiden and believes the weapons are his own.','he thanked her, and weened it had been so','damas-ontzlake-duel-field'),
    p('morgan-counterfeit-sword-maiden','Receives Arthur’s thanks for the fraudulent delivery.','thanked her','damas-ontzlake-duel-field'),
  ],'Actual acceptance and mistaken belief are distinct from the reader’s knowledge. Possession of a false scabbard does not confer the true one’s protection.'],
  ['The counterfeits disclosed to the reader','commentary',[],
    'Narrator reveals the sword and scabbard are brittle counterfeits. This is knowledge for the reader, not a speech informing Arthur or an additional physical weapon handoff.'],
]},{book:4,chapter:9,scenes:[
  ['The mounted encounter in the field','direct',[
    p('arthur','Meets Accolon in the spear charge and falls with his horse.','both horse and man went to the earth','damas-ontzlake-duel-field'),
    p('accolon','Charges the opposing champion and also falls.','either smote other','damas-ontzlake-duel-field'),
  ],'The paired champions are explicit from the preceding arrangement, but neither has identified the other in dialogue yet. No horse death is stated.'],
  ['The swords drawn','direct',[
    p('arthur','Rises and draws the accepted counterfeit blade.','they started up both','damas-ontzlake-duel-field'),
    p('accolon','Rises and draws the true Excalibur.','pulled out their swords','damas-ontzlake-duel-field'),
  ],'The weapons’ identities follow the verified deliveries. Getting up does not prove an unharmed fall, but no specific fall wound is supplied.'],
  ['Nimue comes to the field','direct',[
    p('nimue','Arrives to save Arthur, knowing Morgan’s intended killing.','the damosel of the lake into the field','damas-ontzlake-duel-field'),
    p('arthur','Continues the ongoing combat as Nimue arrives.','they were thus at the battle','damas-ontzlake-duel-field'),
    p('accolon','Fights Arthur while Nimue comes to intervene.','they were thus at the battle','damas-ontzlake-duel-field'),
  ],'The imprisoning of Merlin identifies this lake woman as Nimue, not Balin’s dead benefactor. For love of Arthur is her rescue motive; it does not by itself establish a sexual relationship.'],
  ['The unequal blades','direct',[
    p('arthur','Bleeds heavily while his false blade fails to bite effectively.','Arthur’s sword bit not like Accolon’s sword','damas-ontzlake-duel-field'),
    p('accolon','Inflicts repeated severe wounds with the true sword.','every stroke that Accolon gave','damas-ontzlake-duel-field'),
  ],'The asymmetry follows the actual weapon substitution and protective scabbard custody. No exact number or location of Arthur’s wounds is given.'],
  ['Arthur suspects the substitution','direct',[
    p('arthur','Suspects treason and recognizes the apparent Excalibur in his opponent’s hand.','he deemed treason that his sword was changed','damas-ontzlake-duel-field'),
    p('accolon','Continues drawing blood with the sword Arthur now suspects is his.','Accolon struck he drew blood','damas-ontzlake-duel-field'),
  ],'Arthur’s suspicion develops here after the earlier mistaken acceptance; it is not full knowledge of Morgan and Accolon’s arrangement yet.'],
  ['Arthur’s stroke on the helm','direct',[
    p('accolon','Warns Arthur to guard himself.','said Accolon unto Arthur','damas-ontzlake-duel-field'),
    p('arthur','Answers with a helm blow that nearly knocks Accolon down.','such a buffet on the helm','damas-ontzlake-duel-field'),
  ],'Nearly falling is not an actual fall or death. Arthur’s blow can stagger through the brittle weapon without proving it is the true blade.'],
  ['Accolon returns with Excalibur','direct',[
    p('accolon','Draws back then strikes with Excalibur raised high.','came on with Excalibur on high','damas-ontzlake-duel-field'),
    p('arthur','Nearly falls under Accolon’s returning blow.','he fell nigh to the earth','damas-ontzlake-duel-field'),
  ],'Neither the retreat nor the near fall ends the duel. The source names the true sword in Accolon’s hand explicitly.'],
  ['Arthur’s failing strength','direct',[
    p('arthur','Weakens from blood loss while concealing his expectation of death.','Sir Arthur was passing feeble','damas-ontzlake-duel-field'),
    p('accolon','Loses no blood and grows confident with Excalibur.','Accolon lost not a dele of blood','damas-ontzlake-duel-field'),
    g('damas-ontzlake-admiring-duel-onlookers','Marvels at Arthur’s endurance despite visible bleeding.','all men that beheld him','damas-ontzlake-duel-field'),
  ],'Accolon’s lack of blood loss does not prove no impact or pain, while Arthur’s fear is not an actual death. The true scabbard’s known effect explains the observed difference without a new healing event.'],
  ['The onlookers and the brothers','direct',[
    g('damas-ontzlake-sorrowful-duel-onlookers','Pities the bleeding champion.','all the people sorry for him','damas-ontzlake-duel-field'),
    p('damas','Refuses reconciliation with his brother during the duel.','the two brethren would not accord','damas-ontzlake-duel-field'),
    p('ontzlake','Also persists in the dispute despite the spectators’ sorrow.','the two brethren would not accord','damas-ontzlake-duel-field'),
    p('arthur','Continues fighting in the brothers’ unresolved cause.','they fought together as fierce knights','damas-ontzlake-duel-field'),
    p('accolon','Maintains the champion combat while the principals refuse agreement.','they fought together','damas-ontzlake-duel-field'),
  ],'The two brethren are the disputing Damas and Ontzlake, not Arthur and Accolon. Ontzlake can attend wounded without being the actual combatant.'],
  ['The refused rest','direct',[
    p('arthur','Tries to rest, then hits Accolon hard after the refusal.','Sir Arthur withdrew him a little','damas-ontzlake-duel-field'),
    p('accolon','Denies his opponent a pause and renews the attack.','It is no time for me to suffer thee to rest','damas-ontzlake-duel-field'),
  ],'The renewed near fall does not kill Accolon or erase Arthur’s blood loss. No healing interval is granted.'],
  ['The counterfeit blade breaks','direct',[
    p('arthur','Has the false blade break at the cross, retaining only pommel and grip.','Arthur’s sword brast at the cross','damas-ontzlake-duel-field'),
  ],'The fragment falls into bloodied grass; the true Excalibur remains with Accolon. This is not a second break of Arthur’s original Pellinore-duel sword.'],
  ['Arthur holds his shield and hilt','direct',[
    p('arthur','Keeps his shield up and stands firm despite fearing death.','he held up his shield and lost no ground','damas-ontzlake-duel-field'),
  ],'He has a hilt and shield but no usable sword blade. Fear and lost blood do not yet mark him dead or defeated by a completed surrender.'],
]},{book:4,chapter:10,scenes:[
  ['Accolon calls for surrender','direct',[
    p('accolon','Demands surrender from the bleeding weaponless opponent and threatens to kill him.','Sir Accolon began','damas-ontzlake-duel-field'),
    p('arthur','Refuses to yield, citing his promise to fight to the uttermost.','said Sir Arthur','damas-ontzlake-duel-field'),
  ],'Dead man is Accolon’s threat, not an actual Arthur death. His claim to be reluctant to kill coexists with the stated no-mercy mission; keep both speeches attributed.'],
  ['Arthur answers with shield and pommel','direct',[
    p('accolon','Strikes Arthur nearly down and presses for a plea of mercy.','Accolon gave him such a stroke','damas-ontzlake-duel-field'),
    p('arthur','Uses shield and retained pommel to drive Accolon three strides back.','with the pommel in his hand','damas-ontzlake-duel-field'),
  ],'The hilt is still usable as a striking object despite the false blade’s break. Neither near fall nor three backward steps is a new fatality.'],
  ['Nimue takes pity','direct',[
    p('nimue','Pities Arthur’s prowess and the treacherous danger he faces.','the damosel of the lake beheld Arthur','damas-ontzlake-duel-field'),
    p('arthur','Is visibly endangered under Nimue’s observation.','beheld Arthur','damas-ontzlake-duel-field'),
  ],'Her intent was already to save him; this cut emphasizes the reaction before the spell. No new weapon transfer has occurred yet.'],
  ['Excalibur falls from Accolon’s hand','direct',[
    p('accolon','Loses Excalibur to the ground while delivering another stroke.','fell out of Accolon’s hand','damas-ontzlake-duel-field'),
    p('arthur','Receives the attack during which the true blade is dislodged.','Sir Accolon struck him','damas-ontzlake-duel-field'),
    p('nimue','Enchants the stroke so the sword drops.','by the damosel’s enchantment','damas-ontzlake-duel-field'),
  ],'Excalibur passes from Accolon to the ground, not straight into Nimue’s hand. This is active intervention rather than merely her earlier sympathy.'],
  ['Arthur regains Excalibur','direct',[
    p('arthur','Seizes the fallen sword and verifies it is his own Excalibur.','gat it in his hand','damas-ontzlake-duel-field'),
  ],'Actual recovery advances suspicion into confirmed recognition of the weapon. Accolon’s personal identity and Morgan’s full plot are still to be confessed.'],
  ['The scabbard pulled away and thrown','direct',[
    p('arthur','Snatches the true scabbard from Accolon and throws it far away.','pulled the scabbard from him','damas-ontzlake-duel-field'),
    p('accolon','Loses the scabbard’s protection when Arthur tears it away.','the scabbard hanging by his side','damas-ontzlake-duel-field'),
  ],'The scabbard ends away on the field, not in Arthur’s inventory. His later claim to have it requires the existing unreported-retrieval continuity finding. This is not Morgan’s later sinking of it.'],
  ['Arthur confronts Accolon with Excalibur','direct',[
    p('arthur','Threatens repayment for the wounds now that he holds the true sword.','said Arthur','damas-ontzlake-duel-field'),
    p('accolon','Is confronted by his previously weaponless opponent.','this day hast thou done me great damage','damas-ontzlake-duel-field'),
  ],'Arthur announces intended retaliation rather than an actual death stroke in this speech. The scabbard remains thrown away.'],
  ['Accolon brought to the ground','direct',[
    p('arthur','Pulls Accolon down, removes his helm and deals a heavy head blow.','pulled him to the earth','damas-ontzlake-duel-field'),
    p('accolon','Bleeds from ears, nose and mouth after losing the scabbard.','the blood came out at his ears','damas-ontzlake-duel-field'),
  ],'Blood loss is now explicit after the protective scabbard was removed. He remains alive to speak and die later at the abbey, not at this blow.'],
  ['Accolon’s answer on the ground','direct',[
    p('arthur','Threatens to kill the fallen man.','said Arthur','damas-ontzlake-duel-field'),
    p('accolon','Acknowledges defeat in prowess but refuses verbal recreancy because of his vow.','said Accolon','damas-ontzlake-duel-field'),
  ],'A refusal to yield persists before the later mercy plea after Arthur reveals himself. God with you is Accolon’s judgment, not an apparition.'],
  ['Arthur asks his opponent’s identity','direct',[
    p('arthur','Recognizes a possible acquaintance and demands the man’s court and country.','Now tell me, said Arthur','damas-ontzlake-duel-field'),
    p('accolon','Names himself and says he belongs to Arthur’s court.','my name is Accolon of Gaul','damas-ontzlake-duel-field'),
  ],'Arthur learns the opponent’s name now. Accolon still does not know the questioner is Arthur, as his later request confirms.'],
  ['Arthur asks about the sword','direct',[
    p('arthur','Connects Accolon with Morgan and the ship enchantment and asks who supplied the blade.','he remembered him of his sister Morgan','damas-ontzlake-duel-field'),
    p('accolon','Is asked to account for obtaining the sword.','who gave you this sword','damas-ontzlake-duel-field'),
  ],'Morgan is recalled and suspected offstage, not physically present on the field. The question precedes Accolon’s actual disclosure.'],
]},{book:4,chapter:11,scenes:[
  ['Accolon’s account of the sword','direct',[
    p('accolon','Claims long custody yet also says Morgan sent the sword yesterday for Arthur’s killing.','this sword hath been in my keeping','damas-ontzlake-duel-field'),
    p('arthur','Hears the account while still withholding his identity.','said the king','damas-ontzlake-duel-field'),
  ],'Most of this twelvemonth and yesterday’s dwarf delivery are conflicting custody descriptions retained in the continuity register. Accolon’s certainty of death is anticipation, not his actual death.'],
  ['Morgan’s purpose confessed','direct',[
    p('accolon','Describes the lovers’ plan to kill Arthur and Uriens and rule together.','said Accolon','damas-ontzlake-duel-field'),
    p('arthur','Hears the motive and planned succession while unnamed to the confessor.','ye shall understand','damas-ontzlake-duel-field'),
  ],'Morgan and Uriens are absent subjects, and the planned deaths and kingship have not occurred. Accolon now explicitly acknowledges the intended killing of Arthur as such, despite not recognizing his current opponent.'],
  ['Arthur answers the confession','direct',[
    p('arthur','Condemns the intended destruction of Accolon’s own lord.','said Sir Arthur','damas-ontzlake-duel-field'),
    p('accolon','Admits the truth and asks the victor’s court and origin.','said Accolon','damas-ontzlake-duel-field'),
  ],'The question shows Accolon has not yet identified Arthur personally. Confessed intended treason and mistaken opponent recognition are distinct facts.'],
  ['Arthur identifies himself','direct',[
    p('arthur','Reveals to Accolon that his opponent is King Arthur.','I am King Arthur','damas-ontzlake-duel-field'),
    p('accolon','Learns he has fought and wounded his own king.','O Accolon','damas-ontzlake-duel-field'),
  ],'The royal identity is explicitly disclosed here, not retroactively known throughout the duel. Public disclosure follows separately.'],
  ['Accolon asks his lord’s mercy','direct',[
    p('accolon','Now asks mercy on recognizing Arthur.','have mercy on me','damas-ontzlake-duel-field'),
    p('arthur','Receives the plea from the wounded court knight.','Fair, sweet lord','damas-ontzlake-duel-field'),
  ],'This is a new plea after his earlier refusal to yield as recreant. It does not erase his admitted prior consent to the assassination plan.'],
  ['Arthur grants mercy','direct',[
    p('arthur','Spares Accolon while calling him a traitor and promising vengeance against Morgan.','mercy shalt thou have','damas-ontzlake-duel-field'),
    p('accolon','Receives mercy because he did not recognize Arthur in the combat.','thou knewest not my person','damas-ontzlake-duel-field'),
  ],'Arthur distinguishes personal ignorance from consenting to his king’s death. His attribution of lesser blame to Morgan’s craft is his judgment; mercy is not a cure of Accolon’s head wounds.'],
  ['The keepers called forward','direct',[
    p('arthur','Calls the field keepers and explains the mutually unrecognized duel.','called the keepers of the field','damas-ontzlake-duel-field'),
    g('damas-ontzlake-twelve-field-keepers','Comes forward at the victor’s call.','Sirs, come hither','damas-ontzlake-duel-field'),
    p('accolon','Remains the second injured knight presented to the keepers.','here are we two knights','damas-ontzlake-duel-field'),
  ],'Arthur’s claim that mutual recognition would have prevented any blow is a counterfactual, not a revised account of what actually happened.'],
  ['The royal identity proclaimed','direct',[
    p('accolon','Publicly announces that his opponent is their liege Arthur.','all aloud cried Accolon','damas-ontzlake-duel-field'),
    p('arthur','Is publicly identified to the assembled field company.','it is himself King Arthur','damas-ontzlake-duel-field'),
    g('damas-ontzlake-country-spectators','Hears Accolon identify the wounded champion as king.','all the knights and men','damas-ontzlake-duel-field'),
  ],'The assembled people learn the identity now. Accolon’s public remorse does not make the earlier plots public knowledge in every remote court.'],
]},{book:4,chapter:12,scenes:[
  ['The people ask Arthur’s mercy','direct',[
    g('damas-ontzlake-country-spectators','Kneels and asks the revealed king for mercy.','all the people fell down on their knees','damas-ontzlake-duel-field'),
    p('arthur','Grants mercy and describes the misadventure.','said Arthur','damas-ontzlake-duel-field'),
  ],'The crowd is pardoned rather than executed for observing or participating in the local dispute. Arthur remains severely hurt, not immediately healed by the acknowledgment.'],
  ['The brothers’ settlement','direct',[
    p('arthur','Awards Ontzlake the whole manor held under Damas for an annual palfrey.','I will that ye give unto your brother','damas-ontzlake-duel-field'),
    p('damas','Receives the king’s binding judgment despite his champion’s victory.','As to thee, Sir Damas','damas-ontzlake-duel-field'),
    p('ontzlake','Is granted the disputed manor under the specified tenure.','Sir Ontzlake hold the manor','damas-ontzlake-duel-field'),
  ],'The yearly palfrey is a future recurring obligation, not an animal delivered now. Damas does not receive the whole manor merely because Arthur won for him.'],
  ['The prisoners’ restitution ordered','direct',[
    p('arthur','Forbids further coercive captures and orders restoration of the twenty knights’ equipment.','I charge thee, Sir Damas','damas-ontzlake-duel-field'),
    p('damas','Is ordered to restore the captives’ harness under threat of death for future complaint.','restore these twenty knights','damas-ontzlake-duel-field'),
    g('damas-twenty-surviving-prisoners','Is explicitly present as the group due equipment restitution.','these twenty knights','damas-ontzlake-duel-field'),
  ],'Their earlier physical release already occurred; this adds restitution, not a second escape. The equipment’s completed delivery is not individually narrated. Future death sanctions are not a current Damas death.'],
  ['Arthur’s charge to Ontzlake','direct',[
    p('arthur','Summons Ontzlake to his court and promises service and advancement if his deeds warrant it.','Also, Sir Ontzlake, as to you','damas-ontzlake-duel-field'),
    p('ontzlake','Receives the future court-service charge.','come unto me and my court','damas-ontzlake-duel-field'),
  ],'This promises becoming Arthur’s knight, not immediate Round Table admission or an accomplished journey to Camelot.'],
  ['Ontzlake explains his wounds','direct',[
    p('ontzlake','Accepts Arthur’s command and describes both-thigh spear wounds that kept him from the duel.','said Sir Ontzlake','damas-ontzlake-duel-field'),
    p('arthur','Explains the stolen sword and prior plot caused his exceptional injuries.','said Arthur','damas-ontzlake-duel-field'),
  ],'The earlier adventurous wound-giver is unnamed and absent. Arthur’s alternative that he would be less hurt fighting Ontzlake is counterfactual, not a different completed duel.'],
  ['The abbey proposed for rest','direct',[
    p('arthur','Asks the distance to Camelot and seeks a religious place to recover.','said Arthur','damas-ontzlake-duel-field'),
    p('ontzlake','Recommends a nuns’ abbey three miles away, two days from Camelot.','said Sir Ontzlake','damas-ontzlake-duel-field'),
  ],'The abbey is proposed before actual departure. It is not automatically La Beale Adventure, founded in the earlier north-country battle.'],
  ['The ride to the nuns’ abbey','summary',[
    p('arthur','Takes leave and rides toward the recommended abbey.','the king took his leave',null),
    p('accolon','Accompanies Arthur despite his severe injuries.','Sir Accolon with him',null),
  ],'The ride is actual, while arrival follows next. Damas, Ontzlake and the crowd stay behind rather than travelling with every outgoing knight.'],
  ['The leeches examine both knights','direct',[
    p('arthur','Arrives and summons medical examination of both combatants.','come to the abbey','arthur-accolon-nuns-abbey'),
    p('accolon','Has his wounds examined alongside Arthur’s.','Accolon’s both','arthur-accolon-nuns-abbey'),
    g('arthur-accolon-abbey-leeches','Examines the two wounded men.','fetch leeches and search his wounds','arthur-accolon-nuns-abbey'),
  ],'Treatment is actual, with different outcomes next. No named healer is given and Accolon is not an uninjured possessor of the scabbard now.'],
  ['Accolon’s death at the abbey','summary',[
    ['accolon','body','Dies within four days from the blood loss following the duel.','arthur-accolon-nuns-abbey','Sir Accolon died within four days'],
    p('arthur','Recovers well while Accolon dies.','King Arthur was well recovered','arthur-accolon-nuns-abbey'),
  ],'Both outcomes are explicit. Accolon’s earlier no-blood-loss state ended when the true scabbard was torn away; no resurrection or separate unseen killer is required.'],
  ['The horse-bier entrusted to six knights','direct',[
    p('arthur','Orders Accolon’s body sent as a grim present to Morgan and reports possession of sword and scabbard.','I have my sword Excalibur and the scabbard','arthur-accolon-nuns-abbey'),
    g('accolon-body-six-knight-escort','Receives the body and message for Morgan at Camelot.','with six knights','arthur-accolon-nuns-abbey'),
    ['accolon','body','Is placed on a horse-bier for the journey to Morgan.','arthur-accolon-nuns-abbey','on an horse-bier'],
  ],'The true scabbard was thrown away on the battlefield; this new possession report supplies no retrieval actor or scene. Preserve that custody gap. Morgan is the absent recipient, not at this abbey.'],
  ['The escort leaves for Camelot','summary',[
    g('accolon-body-six-knight-escort','Departs with the corpse and Arthur’s message.','they departed with the body',null),
    ['accolon','body','Travels in the six knights’ custody toward Camelot.',null,'with the body'],
  ],'The onward destination is intended; reception by Morgan is not yet narrated. Arthur stays at the abbey rather than riding with the corpse.'],
]},{book:4,chapter:13,scenes:[
  ['Morgan’s mistaken belief','direct',[
    p('morgan','Mistakenly believes Arthur has died.','Morgan le Fay had weened King Arthur had been dead','camelot-morgan-household'),
  ],'Her belief is explicitly false against Arthur’s recovery. No actual Arthur death or new message confirming it is narrated.'],
  ['Uriens asleep','direct',[
    p('morgan','Sees Uriens asleep and recognizes an opportunity.','she espied King Uriens','camelot-uriens-morgan-bedchamber'),
    p('uriens','Lies asleep in bed, still alive.','lay in his bed sleeping','camelot-uriens-morgan-bedchamber'),
  ],'Sleeping is not poison, enchanted imprisonment or death. Morgan’s murderous intention follows as an explicit order.'],
  ['Morgan orders the sword fetched','direct',[
    p('morgan','Commands a trusted maiden to fetch Uriens’s sword so she can kill him.','fetch me my lord’s sword','camelot-uriens-morgan-bedchamber'),
    p('morgan-uriens-warning-maiden','Warns Morgan she cannot escape if she kills her lord.','said the damosel','camelot-uriens-morgan-bedchamber'),
  ],'The weapon is Uriens’s own sword, not Excalibur currently with Arthur. The maiden initially receives an order, not custody of the blade already in this cut.'],
  ['The maiden wakes Uwaine','direct',[
    p('morgan-uriens-warning-maiden','Warns the sleeping son before fetching the sword.','awaked him','camelot-uwaine-bedchamber'),
    p('uwaine-morgan-son','Wakes, hears the threat to his father and tells the maiden to proceed.','said Sir Uwaine','camelot-uwaine-bedchamber'),
  ],'This is Morgan’s son Uwaine, distinct from Uwaine les Avoutres. He is in another chamber, not asleep beside his father. The exact room-to-room route is unspecified.'],
  ['Uriens’s sword delivered to Morgan','direct',[
    p('morgan-uriens-warning-maiden','Returns trembling and delivers Uriens’s sword.','brought Morgan the sword','camelot-uriens-morgan-bedchamber'),
    p('morgan','Draws the delivered sword and positions herself to kill Uriens.','went boldly unto the bed’s side','camelot-uriens-morgan-bedchamber'),
    p('uriens','Remains asleep as Morgan stands beside his bed.','where she might slay him best','camelot-uriens-morgan-bedchamber'),
  ],'The weapon handoff is actual. No killing stroke has yet fallen and the sleeping husband does not know the plot.'],
  ['Uwaine catches his mother’s hand','direct',[
    p('uwaine-morgan-son','Intercepts Morgan’s raised sword hand and threatens conditional retaliation.','caught her by the hand','camelot-uriens-morgan-bedchamber'),
    p('morgan','Has her attempted killing physically stopped.','she lifted up the sword to smite','camelot-uriens-morgan-bedchamber'),
    p('uriens','Remains the sleeping target protected by his son.','what wilt thou do','camelot-uriens-morgan-bedchamber'),
  ],'The immediate interrupted target is the established sleeping husband. Uwaine’s devil language is an angry characterization, not proof Morgan changes species or is literally his demonic parent.'],
  ['Morgan asks Uwaine for secrecy','direct',[
    p('morgan','Pleads for mercy and secrecy, promising not to repeat the act.','have mercy upon me','camelot-uriens-morgan-bedchamber'),
    p('uwaine-morgan-son','Hears his mother’s plea after stopping the attempt.','O fair son, Uwaine','camelot-uriens-morgan-bedchamber'),
  ],'Her assertion of devil temptation is her explanation, not an independent possession event. Uriens is not shown waking or learning what happened.'],
  ['Uwaine’s condition','direct',[
    p('uwaine-morgan-son','Forgives on condition that Morgan never attempts such deeds again.','said Sir Uwaine','camelot-uriens-morgan-bedchamber'),
    p('morgan','Gives the requested assurance.','I make you assurance','camelot-uriens-morgan-bedchamber'),
  ],'The promise concerns the attempted family murder. It does not automatically pardon every later act or constitute a legal acquittal by Arthur.'],
]},{book:4,chapter:14,scenes:[
  ['Tidings of Accolon at Camelot','direct',[
    p('morgan','Learns Accolon is dead and Arthur has his sword, concealing her intense grief.','Queen Morgan wist that Accolon was dead','camelot-morgan-household'),
  ],'The body has reached a church according to the news, but Morgan is not stated to stand beside it. No named informant or specific church is supplied. Arthur’s survival corrects her mistaken belief.'],
  ['Morgan asks leave to travel','direct',[
    p('morgan','Requests departure and insists she cannot wait for Arthur.','said Morgan le Fay','camelot-royal-court'),
    p('guenever','Suggests waiting, then permits Morgan to leave when she wishes.','said Queen Guenever','camelot-royal-court'),
  ],'Guenever’s permission to travel is not approval of the concealed theft plan. Arthur remains away at the abbey.'],
  ['The ride to the abbey','summary',[
    p('morgan','Rides from before dawn through the day and much of the night.','she took her horse and rode',null),
  ],'The destination is reached next noon. The later forty-horse retinue is not individually enumerated by this single-rider travel clause.'],
  ['Morgan asks after Arthur','direct',[
    p('morgan','Reaches the nuns’ abbey at noon and asks where Arthur is.','came to the same abbey of nuns','arthur-accolon-nuns-abbey'),
    g('arthur-abbey-informing-attendants','Tells Morgan the king is sleeping after three restless nights.','they answered how he had laid him','arthur-accolon-nuns-abbey'),
  ],'The attendants are not named as the same leeches or escort knights. Arthur is reported in bed, not standing in this arrival exchange.'],
  ['The order not to wake Arthur','direct',[
    p('morgan','Orders the attendants not to wake Arthur and dismounts intending sword theft.','none of you awake him','arthur-accolon-nuns-abbey'),
    g('arthur-abbey-informing-attendants','Receives Morgan’s prohibition on disturbing the king.','I charge you','arthur-accolon-nuns-abbey'),
  ],'The command secures access; it is not yet an actual taking of either weapon. Her intent does not establish that the attendants knowingly consent to theft.'],
  ['Arthur asleep with Excalibur','direct',[
    p('morgan','Finds the sword too closely held to steal without waking Arthur.','she might not come by the sword','arthur-nuns-abbey-bedchamber'),
    p('arthur','Sleeps holding naked Excalibur in his right hand.','Excalibur in his right hand naked','arthur-nuns-abbey-bedchamber'),
  ],'The right hand is explicit. Morgan’s belief he would kill her if awakened is fear, not an actual waking or attempted execution now.'],
  ['The scabbard carried away','direct',[
    p('morgan','Takes the true scabbard and rides away.','she took the scabbard',null),
  ],'The sword remains with Arthur while scabbard custody actually changes to Morgan. No second counterfeit is supplied by this sentence.'],
  ['Arthur hears who visited','direct',[
    p('arthur','Wakes, discovers the loss and rebukes the watchers.','the king awoke and missed his scabbard','arthur-nuns-abbey-bedchamber'),
    g('arthur-abbey-informing-attendants','Reports Morgan hid the scabbard under her mantle and left.','we durst not disobey your sister’s commandment','arthur-nuns-abbey-bedchamber'),
  ],'Arthur learns the thief’s identity from the attendants after the theft, not before it. Their fear is reported; Morgan has departed and is not present for the rebuke.'],
  ['The pursuit prepared','direct',[
    p('arthur','Orders the best available horse and calls Ontzlake to arm and accompany pursuit.','bid Sir Ontzlake arm him','arthur-accolon-nuns-abbey'),
  ],'Ontzlake is summoned, not physically described at the order. His travel to the abbey since the settlement is compressed; no named messenger or complete recovery from thigh wounds is given.'],
  ['The cowherd at the cross','direct',[
    p('arthur','Rides with Ontzlake and questions a cowherd at a cross.','the king and Ontzlake were well armed','morgan-pursuit-road-cross'),
    p('ontzlake','Joins the pursuit and inquiry.','they asked the poor man','morgan-pursuit-road-cross'),
    p('morgan-pursuit-informing-cowherd','Reports a woman with forty horses heading for the forest.','said this poor man','morgan-pursuit-road-cross'),
  ],'This unnamed cowherd is not automatically Tor’s foster father Aries. Forty horses is the reported retinue scale, not proof of forty named knights or forty extra Morgans.'],
  ['Morgan sighted in the forest','direct',[
    p('arthur','Sees Morgan and accelerates the chase.','Arthur had a sight of Morgan le Fay','morgan-pursuit-forest'),
    p('ontzlake','Keeps up the fast pursuit beside Arthur.','they spurred their horses','morgan-pursuit-forest'),
    p('morgan','Is seen ahead of the pursuing king.','a sight of Morgan le Fay','morgan-pursuit-forest'),
  ],'The sightline is a relative pursuit, not a conversation or proof all riders occupy one exact point.'],
  ['The chase toward the plain','summary',[
    p('morgan','Sees Arthur following and speeds through the forest onto a plain.','she came to a plain','morgan-scabbard-escape-plain'),
    p('arthur','Is perceived behind her as the pursuit continues.','she espied him following her','morgan-pursuit-forest'),
  ],'Only Morgan is explicitly said to reach the plain in this clause. Ontzlake’s exact relative position is not separately specified.'],
  ['The lake beside the plain','direct',[
    p('morgan','Rides to a nearby lake and vows Arthur will not regain the scabbard.','rode unto a lake thereby','morgan-scabbard-sinking-lake-shore'),
  ],'This is an unnamed lake by the escape plain, not automatically the first sword-gift lake. Her vow precedes actual disposal.'],
  ['The scabbard sinks','direct',[
    p('morgan','Has the gold-and-jewel scabbard thrown into the deepest water, where it sinks.','she let throw the scabbard','morgan-scabbard-sinking-lake-shore'),
  ],'The actual scabbard endpoint is underwater, beyond either character’s present inventory. The individual thrower is not named; do not fabricate a squire or say Arthur himself threw it here.'],
  ['The valley of stones','summary',[
    p('morgan','Leaves the lake for a valley of large stones.','she rode into a valley','morgan-marble-disguise-valley'),
  ],'The lost scabbard stays in the lake. No retrieval occurs during the escape to the valley.'],
  ['The party’s stone forms','direct',[
    p('morgan','Transforms herself and her party into marble-like stone forms to avoid capture.','she shaped herself, horse and man','morgan-marble-disguise-valley'),
    g('morgan-marble-disguised-retinue','Is immobilized in the enchanted stone likeness.','horse and man, by enchantment','morgan-marble-disguise-valley'),
  ],'The change includes mounts and people but supplies no precise participant count. Enchantment is not an actual death or permanent petrification; restoration follows after Arthur leaves.'],
  ['Arthur sees the stone figures','direct',[
    p('arthur','Recognizes Morgan and her men in the figures and mistakes the sight for divine vengeance.','said the king','morgan-marble-disguise-valley'),
    p('ontzlake','Arrives with Arthur at the apparent stone figures.','Sir Arthur and Sir Ontzlake','morgan-marble-disguise-valley'),
    p('morgan','Remains in the recognizable stone likeness while Arthur looks on.','might know his sister','morgan-marble-disguise-valley'),
    g('morgan-marble-disguised-retinue','Is seen as distinct stone figures, one knight from another.','and one knight from another','morgan-marble-disguise-valley'),
  ],'Arthur’s theological interpretation is mistaken about the agency: the preceding narrator explicitly calls it Morgan’s enchantment. Recognition does not mean he knows the party can reverse it.'],
  ['The fruitless search and return','summary',[
    p('arthur','Fails to find the scabbard and returns to the abbey.','he returned to the abbey','arthur-accolon-nuns-abbey'),
  ],'The scabbard remains sunk. Ontzlake’s exact onward route is omitted, so do not force him into every later abbey scene.'],
  ['Morgan restores the party’s forms','direct',[
    p('morgan','Reverses the enchantment once Arthur has gone and announces freedom to travel.','she turned all into the likeliness','morgan-marble-disguise-valley'),
    g('morgan-marble-disguised-retinue','Regains its prior living appearance.','as she and they were before','morgan-marble-disguise-valley'),
  ],'This is restoration of a disguise/form, not resurrection of dead knights. Arthur has left and does not witness it.'],
]},{book:4,chapter:15,scenes:[
  ['The companions discuss Arthur’s passing','direct',[
    p('morgan','Asks if her companions saw Arthur and accepts their account.','said Morgan','morgan-marble-disguise-valley'),
    g('morgan-marble-disguised-retinue','Reports being unable to move despite fear of the king’s martial expression.','said her knights','morgan-marble-disguise-valley'),
  ],'The retinue’s inability to move was part of the ended stone enchantment. Arthur is the departed subject of discussion, not present to hear it.'],
  ['The bound knight on the horse','direct',[
    p('morgan','Meets a knight carrying a bound blindfolded prisoner and asks his intent.','she asked him','morgan-manassen-fountain-road'),
    p('manassen-captor','Leads the captive toward a planned drowning.','a knight leading another knight','morgan-manassen-fountain-road'),
    p('manassen','Is bound hand and foot and blindfolded on the other knight’s horse.','bound hand and foot, blindfold','morgan-manassen-fountain-road'),
  ],'The later name identifies Manassen. Drowning is intended but not yet enacted; the captive has no ability to ride freely or see his captor’s movements.'],
  ['The captor’s accusation','direct',[
    p('manassen-captor','Accuses the prisoner of being with his wife and threatens her with the same death.','I found him with my wife','morgan-manassen-fountain-road'),
    p('morgan','Calls the planned drowning a pity.','said Morgan le Fay','morgan-manassen-fountain-road'),
  ],'The wife is absent and her death only threatened. The accusation is disputed next and must not be recorded as proven adultery.'],
  ['The captive denies the charge','direct',[
    p('morgan','Asks the bound prisoner whether the accusation is true.','what say ye, knight','morgan-manassen-fountain-road'),
    p('manassen','Denies the captor’s account.','he saith not right on me','morgan-manassen-fountain-road'),
  ],'The denial and accusation remain competing claims. No independent adjudication or admission is supplied.'],
  ['Manassen names himself','direct',[
    p('morgan','Learns the captive is Accolon’s cousin and promises rescue and reversal.','said Morgan le Fay','morgan-manassen-fountain-road'),
    p('manassen','Identifies himself as Manassen of Arthur’s court and Accolon’s cousin.','my name is Manassen','morgan-manassen-fountain-road'),
  ],'Kinship to the dead Accolon motivates the rescue. This is not a revival of Accolon or proof Morgan has forgiven Arthur. The promised reversal is performed next.'],
  ['The bindings exchanged','direct',[
    p('manassen','Is unbound after Morgan’s intervention.','Manassen was loosed','morgan-manassen-fountain-road'),
    p('manassen-captor','Is bound in the former prisoner’s place.','the other knight bound','morgan-manassen-fountain-road'),
  ],'The individual hands performing the exchange are not specified. Do not fabricate a named rescuer or assume a duel took place.'],
  ['The harness and horse taken','direct',[
    p('manassen','Strips the bound opponent, dons his armour and mounts with him as prisoner.','Manassen unarmed him','morgan-manassen-fountain-road'),
    p('manassen-captor','Loses armour and is carried captive on his own former mount.','the knight afore him','morgan-manassen-fountain-road'),
  ],'Both equipment and transport custody reverse. There is no evidence the captive regains his own old horse rather than taking this one.'],
  ['The captor drowned','direct',[
    p('manassen','Throws the bound opponent into the fountain and drowns him.','threw him into the fountain','manassen-retaliation-fountain'),
    ['manassen-captor','body','Dies by drowning at the hands of his former prisoner.','manassen-retaliation-fountain','drowned him'],
  ],'Actual retaliatory killing occurs without resolution of the contested adultery claim. The threatened wife’s fate remains unreported.'],
  ['Morgan’s message entrusted','direct',[
    p('manassen','Returns to Morgan and offers to carry a message to Arthur.','he rode unto Morgan again','morgan-manassen-fountain-road'),
    p('morgan','Credits Accolon for her rescue motive and sends Arthur a defiant warning.','Tell him that I rescued thee','morgan-manassen-fountain-road'),
  ],'The message explains she helped for Accolon, not Arthur. Her claim of fearlessness coexists with the narrator’s later account of fearing Arthur and fortifying Gore. No courier has yet reached court.'],
  ['Morgan in Gore','summary',[
    p('morgan','Reaches Gore and strengthens castles and towns out of fear of Arthur.','departed into the country of Gore','gore-country'),
    g('gore-receiving-household','Welcomes Morgan richly into the country.','there was she richly received','gore-country'),
  ],'The exact fortresses, construction duration and geographic boundaries are not named. Her prior defiant speech does not erase the explicit fear motivating fortification.'],
  ['Arthur returns to Camelot','summary',[
    p('arthur','Returns after resting and recounts the strange adventures.','he rode unto Camelot','camelot-royal-court'),
    p('guenever','Welcomes the returned king and hears what happened.','found his queen','camelot-royal-court'),
    g('camelot-arthur-return-barons','Rejoices at Arthur’s return and hears of Morgan’s acts.','his barons right glad','camelot-royal-court'),
    g('camelot-morgan-burning-advocates','Wishes Morgan burned after hearing the account.','many knights wished her burnt','camelot-royal-court'),
  ],'The burning is an expressed wish, not Morgan’s execution. The opinion subset may overlap the barons; do not add counts or identify every knight who shared it.'],
  ['Manassen’s report to Arthur','direct',[
    p('manassen','Arrives at court and reports the rescue and Morgan’s message.','came Manassen to court','camelot-royal-court'),
    p('arthur','Responds bitterly about his sister and promises vengeance if he lives.','said the king','camelot-royal-court'),
  ],'Arthur’s kind sister comment is contextual irony, not forgiveness or evidence Morgan now submits. The report supplies court knowledge after the rescue, not in advance.'],
  ['The jewel-set mantle offered','direct',[
    p('morgan-mantle-delivery-maiden','Arrives next morning with a jeweled mantle and an offer of amends.','a damosel from Morgan to the king','camelot-royal-court'),
    p('arthur','Receives the apparent conciliatory gift.','the damosel said','camelot-royal-court'),
  ],'This messenger is not automatically the prison or counterfeit-sword agent. The claim of Morgan’s willing amends is her message, not independently established reconciliation.'],
  ['Arthur considers the gift','direct',[
    p('arthur','Admires the mantle but says little.','the king beheld this mantle','camelot-royal-court'),
  ],'The garment is only considered; Arthur has not worn it and its hidden effect has not yet been revealed.'],
]},{book:4,chapter:16,scenes:[
  ['Nimue’s private warning','direct',[
    p('nimue','Privately warns Arthur not to wear the mantle and to test it on the bearer.','the Damosel of the Lake unto the king','camelot-royal-court'),
    p('arthur','Accepts the proposed precaution.','said King Arthur','camelot-royal-court'),
  ],'The continued protecting lake maiden is Nimue. Private counsel does not inform every onlooker of the garment’s danger in advance. No one has yet worn it.'],
  ['Arthur orders the mantle tried','direct',[
    p('arthur','Insists the delivering maiden wear the mantle before anyone else.','ye shall wear it','camelot-royal-court'),
    p('morgan-mantle-delivery-maiden','Objects that a king’s garment is unsuitable for her.','Sir, she said','camelot-royal-court'),
  ],'Her objection does not explicitly admit knowledge of the enchantment. The order is coercive and precedes the actual fatal wearing.'],
  ['The mantle’s fatal effect','direct',[
    p('arthur','Has the mantle put on its bearer, causing the fatal revelation.','the king made it to be put upon her','camelot-royal-court'),
    ['morgan-mantle-delivery-maiden','body','Dies immediately and burns to coals in the mantle.','camelot-royal-court','she fell down dead'],
  ],'The bearer actually dies. The source never establishes she knowingly accepted a suicide mission; do not supply that motive. Arthur and his other knights remain unburned.'],
  ['Arthur addresses Uriens','direct',[
    p('arthur','Accuses Morgan of repeated betrayal but excuses Uriens because she also plotted his death.','said unto King Uriens','camelot-royal-court'),
    p('uriens','Hears the accusation and Arthur’s explicit exemption from suspicion.','I hold you excused','camelot-royal-court'),
  ],'Arthur reports Accolon’s confession. This does not mean he knows the separate bedroom attempt Uwaine stopped, which remained secret. Morgan is absent in Gore.'],
  ['The suspicion of Uwaine','direct',[
    p('arthur','Orders Uwaine removed because he suspects him of sharing Morgan’s plot.','Sir Uwaine, I hold him suspect','camelot-royal-court'),
    p('uriens','Is instructed concerning the expulsion of his son.','your son','camelot-royal-court'),
  ],'Suspicion is Arthur’s belief, not proof: the reader has seen Uwaine stop Morgan’s attack on Uriens. Uwaine is an ordered-about absent subject until the next actual discharge.'],
  ['Uwaine expelled from court','summary',[
    p('uwaine-morgan-son','Is discharged from Arthur’s court under suspicion.','Sir Uwaine was discharged',null),
  ],'The expulsion is actual but no destination is specified. It is not a death or removal from the source manuscript.'],
  ['Gawaine chooses to accompany Uwaine','direct',[
    p('gawaine','Prepares to leave in solidarity with his expelled cousin.','Whoso banisheth my cousin-germain','camelot-royal-court'),
  ],'Gawaine chooses to go; Arthur has not separately sentenced him to exile. Uwaine’s location is not newly staged by the quoted cousin reference.'],
  ['The two cousins at the abbey','summary',[
    p('gawaine','Rides into the forest with Uwaine and lodges at a monks’ abbey.','they two departed','gawaine-uwaine-monks-abbey'),
    p('uwaine-morgan-son','Shares the journey and hospitable abbey lodging.','came to an abbey of monks','gawaine-uwaine-monks-abbey'),
  ],'This monks’ abbey is not automatically the nuns’ abbey of Arthur’s recovery or La Beale Adventure. No abbot is named.'],
  ['The court hears of Gawaine’s departure','direct',[
    p('arthur','Learns Gawaine has left and shares the court’s sorrow.','the king wist that Sir Gawaine was departed','camelot-royal-court'),
    p('gaheris','Says two good knights have been lost for the love of one.','said Gaheris','camelot-royal-court'),
    g('camelot-estates-mourning-cousins-departure','Grieves the loss of the two knights’ service.','all the estates','camelot-royal-court'),
  ],'Lost refers to absence from court, not a report that either cousin has died. Gaheris stays at court in this reaction, not as Gawaine’s continuing squire on the new quest.'],
  ['The morning ride from the abbey','summary',[
    p('gawaine','Hears mass and rides on into the forest.','they heard their masses','gawaine-uwaine-forest-road'),
    p('uwaine-morgan-son','Continues with Gawaine after the abbey stop.','they rode forth','gawaine-uwaine-forest-road'),
  ],'The two travellers, not Arthur’s whole court, supply the plural. The abbey hosts do not necessarily accompany them.'],
  ['The turret and the white shield','direct',[
    p('gawaine','Sees women defacing a white shield near a valley turret.','Sir Gawaine ware in a valley','marhaus-shield-turret'),
    p('uwaine-morgan-son','Arrives with Gawaine at the turret sighting.',{from:'The morning ride from the abbey',text:'they rode forth',reason:'The two cousins continue the same uninterrupted forest ride and both greet this party in the following chapter.'},'marhaus-shield-turret'),
    g('marhaus-twelve-shield-defacing-maidens','Spits and throws mire on the hanging shield.','twelve fair damosels','marhaus-shield-turret'),
    g('marhaus-two-tower-knights','Waits armed on horseback near the women.','two knights armed on great horses','marhaus-shield-turret'),
  ],'Marhaus is the shield’s absent owner, not yet physically introduced. The twelve women are not automatically Morgan’s ship maidens despite the matching count.'],
]},{book:4,chapter:17,scenes:[
  ['The shield’s defacement questioned','direct',[
    p('gawaine','Questions the insult and challenges the blanket accusation about the owner.','said Sir Gawaine','marhaus-shield-turret'),
    p('uwaine-morgan-son','Joins his cousin in greeting the group and asking why they deface the shield.','Sir Uwaine went and saluted them','marhaus-shield-turret'),
    g('marhaus-twelve-shield-defacing-maidens','Claims the knight despises all women.','said the damosels','marhaus-shield-turret'),
  ],'The women’s generalization is disputed by Gawaine and later by Marhaus. It is not an established universal relationship state for him.'],
  ['The owner named as Marhaus','direct',[
    g('marhaus-twelve-shield-defacing-maidens','Names the shield’s owner as Marhaus, Irish king’s son.','his name is Marhaus','marhaus-shield-turret'),
    p('uwaine-morgan-son','Recognizes the reputation from a prior joust he witnessed.','said Sir Uwaine','marhaus-shield-turret'),
    p('gawaine','Urges a mounted challenge instead of insulting an absent man’s arms.','said Sir Gawaine','marhaus-shield-turret'),
  ],'The prior tournament is Uwaine’s report. Marhaus is still absent in this naming, while the two tower knights are referenced as potential challengers rather than delivering a blow here.'],
  ['The cousins stand apart','direct',[
    p('gawaine','Moves a little away from the shield-defacing party with Uwaine.','Gawaine departed a little','marhaus-turret-cousins-position'),
    p('uwaine-morgan-son','Stands aside with Gawaine.','Sir Uwaine and Gawaine departed','marhaus-turret-cousins-position'),
  ],'Their position is nearby, not a departure from the entire country. This separation matters for the ensuing tower-knight fights.'],
  ['Marhaus approaches','direct',[
    p('marhaus','Rides toward the observers on a great horse.','Sir Marhaus came riding','marhaus-shield-turret'),
    p('gawaine','Sees the shield’s owner approach.','they ware where','marhaus-turret-cousins-position'),
    p('uwaine-morgan-son','Observes Marhaus riding toward the group.','then were they ware','marhaus-turret-cousins-position'),
  ],'The man is now actually present, distinct from earlier talk about his reputation.'],
  ['The women retreat to the turret','direct',[
    g('marhaus-twelve-shield-defacing-maidens','Flees toward the turret at Marhaus’s approach, some falling.','they fled into the turret','marhaus-turret-interior'),
    p('marhaus','Is seen by the women as they flee.','saw Sir Marhaus','marhaus-shield-turret'),
  ],'Falls are not confirmed deaths or specific injuries. Their fear does not independently prove either their accusation or Marhaus’s later sorcery accusation.'],
  ['The first tower knight','direct',[
    p('marhaus','Kills the first challenger and breaks its horse’s back in the encounter.','Marhaus smote him so hard','marhaus-shield-turret'),
    ['marhaus-first-tower-opponent','body','Dies with his neck broken by Marhaus’s charge.','marhaus-shield-turret','brake his neck'],
    ['marhaus-first-tower-opponent-horse','animal','Has its back broken in the same blow.','marhaus-shield-turret','the horse’s back'],
  ],'The knight’s neck-breaking is fatal. The horse is catastrophically injured; the wording here does not separately pronounce its death. The unnamed first and second challengers remain distinct.'],
  ['The second tower knight','direct',[
    p('marhaus','Meets and kills the second tower challenger.','toward Marhaus','marhaus-shield-turret'),
    ['marhaus-second-tower-opponent','body','Is struck down stark dead in the second encounter.','marhaus-shield-turret','horse and man, stark dead'],
    ['marhaus-second-tower-opponent-horse','body','Falls with its rider in the explicitly stark-dead pair.','marhaus-shield-turret','horse and man, stark dead'],
  ],'This is a second actual fatal encounter, not a remount for the first dead knight. The two cousins are not the victims and remain available for the following challenges.'],
]},{book:4,chapter:18,scenes:[
  ['The white shield taken from the tree','direct',[
    p('marhaus','Takes and wears the defaced white gift-shield, hanging his other shield in its place.','he hanged it about his neck','marhaus-shield-turret'),
  ],'The beloved giver is an absent unnamed woman. Two distinct shield objects exchange positions; the defacement does not magically make a third shield.'],
  ['Marhaus offers an encounter','direct',[
    p('marhaus','Rides to the cousins, offers a challenge and draws back for a course.','said Sir Marhaus','marhaus-cousins-joust-field'),
    p('gawaine','Explains the cousins came from Arthur’s court seeking adventures.','They answered him','marhaus-cousins-joust-field'),
    p('uwaine-morgan-son','Shares the response to Marhaus about their origin.','came from King Arthur’s court','marhaus-cousins-joust-field'),
  ],'Arthur is their absent former host, not part of this joust. Drawing back supplies a jousting range rather than ending all contact.'],
  ['The cousins consider the challenge','direct',[
    p('uwaine-morgan-son','Counsels avoiding the fight, then offers to try first as the weaker cousin.','said Sir Uwaine','marhaus-cousins-joust-field'),
    p('gawaine','Insists it would be shameful not to test the renowned knight.','said Sir Gawaine','marhaus-cousins-joust-field'),
  ],'Marhaus is at the course’s range, not an addressed counsellor in this private exchange. The proposed revenge is conditional on Uwaine losing.'],
  ['Uwaine’s course','direct',[
    p('uwaine-morgan-son','Breaks his spear and is unhorsed with a left-side wound.','hurt Sir Uwaine on the left side','marhaus-cousins-joust-field'),
    p('marhaus','Unhorses and wounds Uwaine while his own spear holds.','Marhaus smote him so sore','marhaus-cousins-joust-field'),
  ],'The left side is explicit. The horse falls without an explicit death; Uwaine survives and later travels with the others.'],
  ['Gawaine’s course','direct',[
    p('gawaine','Shatters his spear and falls with his mount.','Sir Gawaine and his horse rushed down','marhaus-cousins-joust-field'),
    p('marhaus','Keeps his spear whole in the course against Gawaine.','Marhaus’s spear held','marhaus-cousins-joust-field'),
  ],'Neither fall nor broken spear is a death. This is the cousin’s separate course after Uwaine’s defeat, not a replay.'],
  ['Gawaine challenges on foot','direct',[
    p('gawaine','Rises and demands Marhaus dismount, threatening the horse otherwise.','Sir Gawaine rose on his feet','marhaus-cousins-joust-field'),
    p('marhaus','Begins to approach mounted, then acknowledges the fairness of dismounting.','said Sir Marhaus','marhaus-cousins-joust-field'),
  ],'The threatened horse killing is averted; no new horse death should be applied.'],
  ['Marhaus dismounts at the tree','direct',[
    p('marhaus','Sets aside his spear, ties his horse and joins the sword fight on foot.','tied his horse to a tree','marhaus-cousins-joust-field'),
    p('gawaine','Trades sword blows and wounds with Marhaus.','wounded either other','marhaus-cousins-joust-field'),
  ],'Their shields, helms and mail are damaged and both are hurt. Uwaine is not a third sword combatant.'],
  ['Gawaine’s morning strength','direct',[
    p('gawaine','Grows to threefold strength between nine and noon while fighting.','thrice his might was increased','marhaus-cousins-joust-field'),
    p('marhaus','Notices the extraordinary increase and continues exchanging wounds.','espied Sir Marhaus','marhaus-cousins-joust-field'),
  ],'The source supplies the clock-time progression and increase; no modern scientific mechanism or instant wound healing is supplied.'],
  ['The strength ebbs toward evensong','direct',[
    p('gawaine','Weakens after noon until near exhaustion by evensong.','Gawaine’s strength feebled','marhaus-cousins-joust-field'),
    p('marhaus','Gains the relative advantage as Gawaine fades.','Marhaus was then bigger and bigger','marhaus-cousins-joust-field'),
  ],'Bigger describes comparative fighting advantage here, not a literal change in body size. Both still live after the long duel.'],
  ['Marhaus offers peace','direct',[
    p('marhaus','Acknowledges Gawaine’s prowess and proposes ending their slight quarrel.','said Sir Marhaus','marhaus-cousins-joust-field'),
    p('gawaine','Welcomes the peace offer he feels he should have made himself.','said Sir Gawaine','marhaus-cousins-joust-field'),
  ],'Mutual respect leads to actual reconciliation next, not surrender followed by execution.'],
  ['The knights’ reconciliation','direct',[
    p('gawaine','Removes his helm, kisses Marhaus and swears brotherly friendship.','either kissed other','marhaus-cousins-joust-field'),
    p('marhaus','Swears mutual love and invites Gawaine to lodge with him.','Sir Marhaus prayed Sir Gawaine','marhaus-cousins-joust-field'),
  ],'Sworn brotherhood is a relationship covenant, not biological kinship. Uwaine is not expressly part of the kiss-and-oath exchange.'],
  ['The ride to Marhaus’s house','direct',[
    p('gawaine','Asks why Marhaus is reputed to hate women while riding to his house.','said Sir Gawaine',null),
    p('marhaus','Denies hating good women and accuses the tower women of enchantments that undo knights’ courage.','said Sir Marhaus',null),
  ],'The sorcery explanation is Marhaus’s account, not an independently witnessed spell by the twelve. The later arrival includes Uwaine, but this dialogue explicitly names only the two speakers.'],
  ['The narrator’s comparison','commentary',[],
    'Narrator lists six men said to have bettered Gawaine despite his strength. Launcelot, Tristram, Bors, Percivale and Pelleas are not newly present in Marhaus’s travelling party.'],
  ['The little priory','direct',[
    ...['gawaine','uwaine-morgan-son','marhaus'].map((id,i)=>p(id,`Arrives at Marhaus’s little-priory lodging and receives care for wounds (${i+1} of three).`,'they were all three hurt','marhaus-little-priory')),
    g('marhaus-priory-nursing-ladies','Unarms and tends the three wounded knights.','ladies and damosels unarmed them','marhaus-little-priory'),
  ],'Uwaine explicitly rejoins the physical group at arrival despite the preceding two-speaker road exchange. Marhaus learns their maternal kinship to Arthur and gives generous hospitality.'],
  ['The week of recovery','summary',[
    ...['gawaine','uwaine-morgan-son','marhaus'].map((id,i)=>p(id,`Spends a week recovering and then departs (${i+1} of three wounded companions).`,'well eased of their wounds',null)),
  ],'A se’nnight is a week. Well eased is improvement, not an exact declaration every wound is fully healed. Their next journey starts after the stay.'],
  ['Seven days through the forest','summary',[
    p('marhaus','Insists on escorting his new companions through the forest.','said Sir Marhaus',null),
    p('gawaine','Rides with the group seven days without an adventure.','rode day by day well a seven days',null),
    p('uwaine-morgan-son','Shares the extended forest ride after recovery.','they found any adventure',null),
  ],'The group remains three with the named escort. No daily invented quest incidents are added to the explicit uneventful interval.'],
  ['The forest of Arroy','direct',[
    p('marhaus','Introduces Arroy as a country of inevitable strange adventures.','said Sir Marhaus','arroy-country-forest'),
    p('gawaine','Enters Arroy with the escorting party.','they came into a great forest','arroy-country-forest'),
    p('uwaine-morgan-son','Reaches Arroy beside his companions.','country and forest of Arroy','arroy-country-forest'),
  ],'The universal adventure claim is Marhaus’s description, not proof of a newly encountered monster. Arroy is preserved as a story region without invented modern borders.'],
  ['The three guides at the fountain','direct',[
    ...['gawaine','uwaine-morgan-son','marhaus'].map((id,i)=>p(id,`Reaches the fountain and greets the three waiting guides (${i+1} of three knights).`,'they rode to them','arroy-three-guides-fountain')),
    p('arroy-guide-sixty','Waits with white hair and a gold garland, aged sixty or more.','three score winter of age or more','arroy-three-guides-fountain'),
    p('arroy-guide-thirty','Waits wearing a gold circlet, about thirty years old.','thirty winter of age','arroy-three-guides-fountain'),
    p('arroy-guide-fifteen','Waits wearing a flower garland, aged fifteen.','fifteen year of age','arroy-three-guides-fountain'),
  ],'Three distinct unnamed women have explicit ages and adornments. Damosel is the source’s label for all three, not evidence that the eldest is a child. No romantic relation is established.'],
  ['The guides’ proposal','direct',[
    ...['arroy-guide-sixty','arroy-guide-thirty','arroy-guide-fifteen'].map((id,i)=>p(id,`Offers guidance toward a separate adventure and a reunion in one year (${i+1} of three guides).`,'said the damosels','arroy-three-guides-fountain')),
    ...['gawaine','uwaine-morgan-son','marhaus'].map((id,i)=>p(id,`Hears the three-way guiding proposal (${i+1} of three knights).`,'these knights had so beheld them','arroy-three-guides-fountain')),
  ],'The companions have not chosen guides or roads yet. This day twelvemonth is a future rendezvous condition and not a jump of one year already completed. Marhaus explicitly approves the proposal.'],
]},{book:4,chapter:19,scenes:[
  ['The guides chosen','direct',[
    p('uwaine-morgan-son','Chooses the eldest guide because he expects to need her experience.','said Sir Uwaine','arroy-three-guides-fountain'),
    p('marhaus','Chooses the thirty-year-old guide.','said Sir Marhaus','arroy-three-guides-fountain'),
    p('gawaine','Accepts the fifteen-year-old guide left to him.','said Sir Gawaine','arroy-three-guides-fountain'),
    p('arroy-guide-sixty','Is chosen by Uwaine for her experience.','I will have the eldest damosel','arroy-three-guides-fountain'),
    p('arroy-guide-thirty','Is chosen to accompany Marhaus.','damosel of thirty winter age','arroy-three-guides-fountain'),
    p('arroy-guide-fifteen','Is chosen to accompany Gawaine.','the youngest and the fairest','arroy-three-guides-fountain'),
  ],'The choice concerns guiding companions. Gawaine’s stated attraction does not establish intercourse, marriage or consent to a sexual relationship.'],
  ['The three highways','direct',[
    ...['gawaine','uwaine-morgan-son','marhaus'].map((id,i)=>p(id,`Is led by his chosen guide to the crossroads and swears the one-year rendezvous (${i+1} of three knights).`,'their oath made to meet','arroy-three-highways')),
    ...['arroy-guide-sixty','arroy-guide-thirty','arroy-guide-fifteen'].map((id,i)=>p(id,`Takes her knight’s reins and leads him to the three ways (${i+1} of three guides).`,'every damosel took her knight','arroy-three-highways')),
  ],'The oath is conditional on survival and fixes a future meeting at the fountain, not the crossroads. No year has yet elapsed.'],
  ['The three parties separate','summary',[
    p('uwaine-morgan-son','Rides west with the eldest guide behind him.','Sir Uwaine took the way that lay west','arroy-west-road'),
    p('arroy-guide-sixty','Travels behind Uwaine on his westward mount.','every each knight set his lady behind him','arroy-west-road'),
    p('marhaus','Rides south with the thirty-year-old guide.','Sir Marhaus took the way that lay south','arroy-south-road'),
    p('arroy-guide-thirty','Accompanies Marhaus on the southern way.','every each knight set his lady behind him','arroy-south-road'),
    p('gawaine','Rides north with the youngest guide.','Sir Gawaine took the way that lay north','arroy-north-road'),
    p('arroy-guide-fifteen','Travels behind Gawaine on the northward horse.','every each knight set his lady behind him','arroy-north-road'),
  ],'The three directional routes separate. The departure kisses are narrated without specifying every pair and must not manufacture romantic couples from all six.'],
  ['Gawaine’s northern way','direct',[
    p('gawaine','Reaches a manor and asks its old host about adventures.','Sir Gawaine asked the knight','gawaine-arroy-old-host-manor'),
    p('gawaine-arroy-old-host','Offers to show a marvellous adventure tomorrow.','said the old knight','gawaine-arroy-old-host-manor'),
  ],'The unnamed old householder is distinct from the later duelling host Carados unless further evidence supports merging. Gawaine’s guide remains his travelling companion but has no independent action in this short exchange.'],
  ['The cross in the launde','summary',[
    p('gawaine','Rides with the manor party to a forest clearing and cross the next morning.','they rode into the forest of adventures','pelleas-arroy-launde-cross'),
    p('gawaine-arroy-old-host','Conducts the promised outing to the clearing.','on the morn they rode','pelleas-arroy-launde-cross'),
    p('arroy-guide-fifteen','Accompanies Gawaine to the clearing where she soon speaks.','they found a cross','pelleas-arroy-launde-cross'),
  ],'The next observations confirm both host and young guide in this party. The cross is not automatically Bagdemagus’s Grail-sign cross.'],
  ['The sorrowful knight passes','direct',[
    p('pelleas','Passes mourning, greets Gawaine and says shame follows his honour.','said the knight','pelleas-arroy-launde'),
    p('gawaine','Returns the greeting and wish for worship.','said Sir Gawaine','pelleas-arroy-launde-cross'),
    p('gawaine-arroy-old-host','Sees the sorrowful rider with his visitors.','came by them','pelleas-arroy-launde-cross'),
    p('arroy-guide-fifteen','Observes the passing rider beside Gawaine.','as they stood and hoved','pelleas-arroy-launde-cross'),
  ],'Pelleas’s name is supplied by the later account. He is a living distressed rider, not a ghost or one of the dead brothers. The host and guide remain at the viewing cross as he passes.'],
]},{book:4,chapter:20,scenes:[
  ['The ten knights across the launde','direct',[
    p('pelleas','Rides to one side of the clearing toward the ten challengers.','he passed unto the one side','pelleas-arroy-launde'),
    p('gawaine','Sees ten knights ready to confront the lone rider.','saw Sir Gawaine ten knights','pelleas-arroy-launde-cross'),
    g('ettard-ten-capturing-knights','Readies shields and spears against Pelleas.','ten knights that hoved still','pelleas-arroy-launde'),
  ],'Ten is the opposing group, not ten fresh kings or the princes of an earlier battle. No individual name is given.'],
  ['The solitary knight’s encounters','direct',[
    p('pelleas','Unhorses all ten challengers with the same spear.','all he did with one spear','pelleas-arroy-launde'),
    g('ettard-ten-capturing-knights','Is unhorsed successively by the solitary knight.','So this same dolorous knight served them all','pelleas-arroy-launde'),
  ],'The collective covers ten successive encounters, not a single simultaneous ten-person spear thrust. Falls do not confirm deaths or broken necks.'],
  ['The willing captive','direct',[
    p('pelleas','Allows the defeated ten to bind him under a horse’s belly and lead him away without resisting.','suffered them to pull him down',null),
    g('ettard-ten-capturing-knights','Binds the willing captive and leads him away.','bound him hand and foot',null),
    p('gawaine','Pities the treatment and notices the lack of resistance.','said Sir Gawaine','pelleas-arroy-launde-cross'),
    p('gawaine-arroy-old-host','Confirms the captive could have resisted successfully.','said his host','pelleas-arroy-launde-cross'),
  ],'Pelleas is led away to an unstated endpoint after the binding; the destination is learned later. His willingness is actual but does not make the captors physically stronger than his prior victories.'],
  ['The guide asks Gawaine to help','direct',[
    p('arroy-guide-fifteen','Urges intervention and doubts Gawaine’s willingness to help.','said the damosel unto Sir Gawaine','pelleas-arroy-launde-cross'),
    p('gawaine','Declines because the captive seems not to want rescue.','said Sir Gawaine','pelleas-arroy-launde-cross'),
  ],'The captive has been led away; he is the subject of the argument, not a speaker approving Gawaine’s choice. The guide’s dissatisfaction motivates her later departure.'],
  ['The knight and dwarf','direct',[
    p('gawaine','Observes the new armed knight and dwarf during the conversation.','they saw a knight','pelleas-arroy-launde-cross'),
    p('arroy-guide-fifteen','Sees the dispute approach with Gawaine.','Thus as they talked','pelleas-arroy-launde-cross'),
    p('arroy-lady-choice-knight','Waits armed except for his head on one side.','a knight on the other side','arroy-lady-choice-launde'),
    p('arroy-lady-choice-dwarf','Arrives armed on horseback and asks for the promised lady.','there came a dwarf on horseback','arroy-lady-choice-launde'),
  ],'This dwarf is not Tor’s serving guide: a separate route and role with no shared identity evidence. Armed save the head means bareheaded, not headless.'],
  ['The woman joins the dispute','direct',[
    p('arroy-lady-choice-woman','Comes out of the wood as the two men contend for her company.','she came forth out of the wood','arroy-lady-choice-launde'),
    p('arroy-lady-choice-knight','Claims he should have the woman.','the knight said he would have her','arroy-lady-choice-launde'),
    p('arroy-lady-choice-dwarf','Also claims her company.','the dwarf said he would have her','arroy-lady-choice-launde'),
  ],'Their claims do not establish ownership of the woman or her choice. Her independent response is allowed in the subsequent decision.'],
  ['The appeal to Gawaine','direct',[
    p('arroy-lady-choice-dwarf','Proposes letting Gawaine decide and brings the matter to him.','said the dwarf','pelleas-arroy-launde-cross'),
    p('arroy-lady-choice-knight','Agrees to the arbitration.','said the knight','pelleas-arroy-launde-cross'),
    p('arroy-lady-choice-woman','Accompanies the two men to the arbiter.','they went all three','pelleas-arroy-launde-cross'),
    p('gawaine','Asks both men to accept his judgment.','said he, will ye put the matter in my hand','pelleas-arroy-launde-cross'),
  ],'They all three explicitly includes the disputed woman. It is not a decision already reached or a challenge to combat.'],
  ['The woman’s choice','direct',[
    p('gawaine','Directs the woman to choose which man she prefers.','said Sir Gawaine','pelleas-arroy-launde-cross'),
    p('arroy-lady-choice-woman','Leaves the knight and chooses the dwarf.','went to the dwarf',null),
    p('arroy-lady-choice-dwarf','Departs singing with the woman who chose him.','went his way singing',null),
    p('arroy-lady-choice-knight','Leaves mourning after not being chosen.','went his way with great mourning',null),
  ],'The outcome is her expressed choice, not a forced marriage or proof the dwarf won a joust. All three depart to unstated endpoints.'],
  ['The two further knights','direct',[
    p('carados-gawaine-host','Arrives as the challenger who will duel and later host Gawaine.','two knights all armed','pelleas-arroy-launde-cross'),
    p('gawaine-guide-new-escort','Arrives with the challenger before approaching the young guide.','two knights all armed','pelleas-arroy-launde-cross'),
    p('gawaine','Is called by name and challenged to an immediate joust.','Sir Gawaine! knight of King Arthur’s','pelleas-arroy-launde-cross'),
  ],'The later host name Sir Carados identifies the duelling companion. He is not automatically a king, Carados of the Dolorous Tower or any earlier similarly named ruler. The two new men are distinct from the departed lady-choice pair.'],
  ['Gawaine’s mounted encounter','direct',[
    p('gawaine','Falls in the mounted encounter and rises to sword combat.','either fell down','pelleas-arroy-launde'),
    p('carados-gawaine-host','Is unhorsed with Gawaine and fights him on foot.','on foot they drew their swords','pelleas-arroy-launde'),
  ],'Neither fall is declared fatal. The other arriving knight is free to approach the guide while the duel proceeds.'],
  ['The young guide chooses another escort','direct',[
    p('gawaine-guide-new-escort','Offers fidelity to Gawaine’s dissatisfied guide.','the other knight went to the damosel','pelleas-arroy-launde-cross'),
    p('arroy-guide-fifteen','Agrees to leave with the other knight while Gawaine fights.','let us two go whilst they fight',null),
  ],'Her decision is explicit and not an abduction. Her criticism concerns Gawaine’s failure to help Pelleas; she is not carried forward as his guide after this departure. The later anniversary reappearance remains a separate continuity gap.'],
  ['The duel ends in accord','direct',[
    p('gawaine','Ends the long fight by agreement and accepts a lodging invitation.','Sir Gawaine fought with that other knight','pelleas-arroy-launde'),
    p('carados-gawaine-host','Reconciles with Gawaine and invites him to stay overnight.','prayed Sir Gawaine to lodge with him','pelleas-arroy-launde'),
  ],'No surrender execution or death follows the accord. The departed guide does not rejoin merely because Gawaine starts another conversation.'],
  ['The account of Pelleas and Ettard','direct',[
    p('gawaine','Asks his new host who the willing captive was.','Sir Gawaine went with this knight','carados-gawaine-lodging-road'),
    p('carados-gawaine-host','Names Pelleas and Ettard and recounts the tournament and golden circlet.','said the knight','carados-gawaine-lodging-road'),
  ],'The three-day tournament, five hundred competitors, sixty unhorsings and circlet gift are reported history. Pelleas and Ettard are absent subjects, not physical guests in this road conversation.'],
]},{book:4,chapter:21,scenes:[
  ['Ettard’s rejection recounted','direct',[
    p('carados-gawaine-host','Continues explaining Ettard’s rejection and Pelleas’s repeated voluntary captivity.','every week she sendeth knights to fight with him',null),
    p('gawaine','Hears the account behind the scene he witnessed.',{section:'book-4-chapter-20',from:'The account of Pelleas and Ettard',text:'Sir Gawaine went with this knight',reason:'The new chapter continues the host’s unfinished account before Gawaine replies about seeking Pelleas tomorrow.'},null),
  ],'The opening is the host’s continuing report, not a new physical audience of Pelleas and Ettard. His praise and blame remain attributed; Ettard’s refusal is explicit and does not create an obligation for her to reciprocate.'],
  ['Gawaine resolves to seek the knight','direct',[
    p('gawaine','Plans to find Pelleas the next morning and offer help.','said Sir Gawaine','carados-gawaine-lodging'),
    p('carados-gawaine-host','Hears his guest’s decision after explaining the situation.',{from:'Ettard’s rejection recounted',text:'all she doth it for to cause him to leave this country',reason:'Gawaine immediately replies to the host’s completed explanation within the same evening conversation.'},'carados-gawaine-lodging'),
  ],'The search is planned for tomorrow, not completed in this promise. The young guide remains absent.'],
  ['Gawaine leaves Carados','summary',[
    p('gawaine','Takes leave next morning and rides into the forest.','Sir Gawaine took his leave',null),
    p('carados-gawaine-host','Receives the departure farewell, now explicitly named Sir Carados.','his host Sir Carados','carados-gawaine-lodging'),
  ],'The name fixes the prior duelling host’s identity without merging him with every Carados elsewhere in the book. Gawaine travels alone after losing his guide.'],
  ['The meeting with Pelleas','direct',[
    p('gawaine','Meets the grieving Pelleas and asks his trouble.','Sir Pelleas told Sir Gawaine','pelleas-gawaine-forest-meeting'),
    p('pelleas','Explains the humiliating captures are his means of seeing Ettard.','he met with Sir Pelleas','pelleas-gawaine-forest-meeting'),
  ],'The repeated mistreatment is narrated as Pelleas’s report, not a new binding at this meeting. His inability to bear rejection does not establish Ettard’s consent to courtship.'],
  ['Gawaine pledges help','direct',[
    p('gawaine','Pledges on his bodily faith to do all he can to obtain Ettard’s love for Pelleas.','said Sir Gawaine','pelleas-gawaine-forest-meeting'),
    p('pelleas','Receives the promise of assistance.','get you the love of your lady','pelleas-gawaine-forest-meeting'),
  ],'A pledge is made; a third person’s future love is not thereby guaranteed or already a relationship state.'],
  ['The knights identify themselves','direct',[
    p('gawaine','Names himself and his parents and relationship to Arthur.','my name is Sir Gawaine','pelleas-gawaine-forest-meeting'),
    p('pelleas','Identifies himself as an island lord and asks Gawaine not to betray him.','My name is Sir Pelleas','pelleas-gawaine-forest-meeting'),
  ],'Ettard’s castle four miles away and her repeated rejection are reported. The island lordship is not a mapped modern archipelago or current marriage claim. Mutual identity becomes known here.'],
  ['The proposed exchange and story','direct',[
    p('gawaine','Proposes using Pelleas’s horse and armour and falsely claiming to have killed him.','I will have your horse and your armour','pelleas-gawaine-forest-meeting'),
    p('pelleas','Hears the disguise-and-false-death plan offered as aid.','an ye will do as I shall devise','pelleas-gawaine-forest-meeting'),
  ],'No exchange is yet performed in this future-tense proposal. Pelleas is alive; the intended death story must later be gated as deception rather than an actual killing.'],
]},{book:4,chapter:22,scenes:[
  ['The oath and exchange of horse and harness','direct',[
    p('gawaine','Swears fidelity and actually exchanges horse and armour with Pelleas.','they changed horses and harness','pelleas-gawaine-forest-meeting'),
    p('pelleas','Entrusts his recognizable equipment to Gawaine under their mutual oath.','each one plight their troth','pelleas-gawaine-forest-meeting'),
  ],'The exchange is now enacted after the proposal. It changes visible arms and mount custody, not the underlying identities. No sword exchange is explicitly stated separately.'],
  ['Gawaine approaches Ettard’s pavilions','summary',[
    p('gawaine','Reaches Ettard’s pavilions outside the castle gate in borrowed gear.','came to the castle','ettard-outside-pavilions'),
  ],'Pelleas stays behind, alive. The young guide already left and is not accompanying this disguised approach.'],
  ['Ettard mistakes the borrowed armour','direct',[
    p('ettard','Flees toward the castle on mistaking the rider for Pelleas.','she fled in toward the castle','ettard-castle-gate'),
    p('gawaine','Calls her back and falsely claims he has slain Pelleas.','another knight that have slain Sir Pelleas','ettard-outside-pavilions'),
  ],'The death claim is deliberate deception, not a death report approved as fact. Her initial recognition is of the borrowed armour and is corrected when she sees Gawaine’s face.'],
  ['Gawaine unhelms','direct',[
    p('ettard','Orders the stranger to remove his helm for identification.','Do off your helm','ettard-castle-gate'),
    p('gawaine','Receives the request to reveal his face.','that I may see your visage','ettard-castle-gate'),
  ],'The next cut confirms she sees his face; this request precedes that verification.'],
  ['Gawaine admitted to the castle','direct',[
    p('ettard','Admits the recognized stranger and offers herself in gratitude for the supposed killing.','she bade him alight','ettard-castle'),
    p('gawaine','Repeats the false death claim and gives his name and royal kinship.','his name was Sir Gawaine','ettard-castle'),
  ],'She learns his true identity but acts on his false account of Pelleas’s death. Her stated hatred and wish to be free of Pelleas are explicit, not a hidden mutual romance with him.'],
  ['Gawaine’s request to Ettard','direct',[
    p('gawaine','Says he loves a supposedly unnamed woman and obtains a promise of Ettard’s help.','said Sir Gawaine','ettard-castle'),
    p('ettard','Promises to secure that woman’s love, not yet knowing he means her.','said Ettard','ettard-castle'),
  ],'The indirect request mirrors Gawaine’s promise to Pelleas while he conceals its target. His pedigree does not create a duty for another woman to love him.'],
  ['Gawaine claims her promise','direct',[
    p('gawaine','Reveals he means Ettard and invokes the promise to obtain her compliance.','it is yourself that I love','ettard-castle'),
    p('ettard','Feels bound against perjury and grants his desire.','I may not choose','ettard-castle'),
  ],'Her compliance is framed by a manipulated promise and the false death story; do not describe it as informed consent unaffected by deception. No physical force is narrated.'],
  ['The supper outside the castle','direct',[
    p('gawaine','Suppers with Ettard in May and goes to bed with her.','Sir Gawaine and the Lady Ettard went to bed together','ettard-lovers-pavilion'),
    p('ettard','Lies with Gawaine, believing Pelleas dead and no longer a threat.','she had no dread of Sir Pelleas','ettard-lovers-pavilion'),
    g('ettard-pavilion-attendant-maidens','Is lodged in a separate pavilion.','in another pavilion she laid her damosels','ettard-women-pavilion'),
    g('ettard-pavilion-knights','Is placed in the third pavilion apart from the lovers.','in the third pavilion she laid part of her knights','ettard-knights-pavilion'),
  ],'Three separate sleeping locations prevent putting all attendants into the lovers’ bed. The pavilion numbering here differs from Pelleas’s visit order below; place functions remain distinct.'],
  ['Two days and two nights','summary',[
    p('gawaine','Stays with Ettard for two days and nights instead of returning as promised.','two days and two nights','ettard-lovers-pavilion'),
    p('ettard','Shares the pavilion stay with Gawaine.','lay with her in that pavilion','ettard-lovers-pavilion'),
  ],'The duration breaches the shorter promised return recalled next. It is not a second marriage or a guarantee Pelleas knows what happened during those days.'],
  ['Pelleas leaves the priory lodging','direct',[
    p('pelleas','Arms on the third morning after waiting sleeplessly beyond Gawaine’s promised day and night.','Sir Pelleas armed him','pelleas-priory-pavilions'),
  ],'The deadline is retrospective explanatory evidence, not a new promise being made now. Pelleas is alive despite Gawaine’s false report.'],
  ['The first pavilion visit','direct',[
    p('pelleas','Reaches the tents outside Ettard’s castle and inspects the knights’ sleeping pavilion.','found in the first pavilion','ettard-knights-pavilion'),
    g('ettard-three-sleeping-knights','Sleeps in three beds at the first visited tent.','three knights in three beds','ettard-knights-pavilion'),
    g('ettard-three-sleeping-squires','Sleeps at the knights’ feet.','three squires lying at their feet','ettard-knights-pavilion'),
  ],'The visit’s first means the order Pelleas enters, not the earlier setup’s first tent. The counts are actual present sleepers, not three future challengers.'],
  ['The four sleeping gentlewomen','direct',[
    p('pelleas','Inspects the second visited tent.','Then went he to the second pavilion','ettard-women-pavilion'),
    g('ettard-four-sleeping-gentlewomen','Sleeps in four beds.','four gentlewomen lying in four beds','ettard-women-pavilion'),
  ],'The four specify the earlier attendant group without giving names. No waking or participation in his later decision is stated.'],
  ['Pelleas sees the two sleepers','direct',[
    p('pelleas','Finds the embracing sleepers and rides away in grief.','he took his horse',null),
    p('gawaine','Sleeps holding Ettard in his arms.','Sir Gawaine lying in bed','ettard-lovers-pavilion'),
    p('ettard','Lies asleep in Gawaine’s embrace.','either clipping other in arms','ettard-lovers-pavilion'),
  ],'Pelleas sees betrayal of Gawaine’s oath; he does not yet wake or confront the pair. His sorrow is severe but not a fatal heart rupture.'],
  ['The first half-mile retreat and return','direct',[
    p('pelleas','Returns after nearly half a mile but refuses to kill a sleeping knight.','I will never slay him sleeping','ettard-lovers-pavilion'),
    p('gawaine','Still sleeps during Pelleas’s first return.','them both so lie sleeping fast','ettard-lovers-pavilion'),
    p('ettard','Remains asleep as Pelleas abandons the intended killing.','them both so lie sleeping fast','ettard-lovers-pavilion'),
  ],'Both contemplated victims live. The conditional intention is not a completed murder or an attack secretly healed before waking.'],
  ['Pelleas departs a second time','summary',[
    p('pelleas','Leaves the sleeping pair again without striking them.','he departed again',null),
  ],'A second distinct departure, not the final return to his own lodging. The sword is not left until his next return.'],
  ['The second return','direct',[
    p('pelleas','Turns back before travelling half a mile, again intending to kill both.','he returned again','ettard-outside-pavilions'),
  ],'Renewed intent does not mean the pair are actually slain. The next cut records another refusal.'],
  ['The naked sword across the sleepers','direct',[
    p('pelleas','Ties his horse, lays his drawn sword across both throats and leaves without killing.','laid the naked sword overthwart both their throats',null),
    p('gawaine','Remains asleep beneath the laid sword.','thereas they lay','ettard-lovers-pavilion'),
    p('ettard','Is left asleep with Pelleas’s sword across her throat.','both their throats','ettard-lovers-pavilion'),
  ],'The sword is deliberately left with the sleepers and becomes recognition evidence. No slit throat or beheading occurs, despite the dangerous placement. Pelleas departs without that sword in hand.'],
  ['Pelleas’s charge to his household','direct',[
    p('pelleas','Returns, recounts the betrayal and promises goods while ordering a heart delivery after his intended death.','Sir Pelleas came to his pavilions','pelleas-priory-pavilions'),
    g('pelleas-retaining-knights','Hears the despairing instructions and report.','told his knights','pelleas-priory-pavilions'),
    g('pelleas-retaining-squires','Receives the command concerning a future heart and silver dishes.','and his squires','pelleas-priory-pavilions'),
  ],'His future death, heart extraction and delivery are proposed and never enacted here. The goods are promised rather than individually distributed. Ettard and Gawaine are absent subjects.'],
  ['Pelleas takes to his bed','direct',[
    p('pelleas','Unarms and lies in bed grieving, intending not to rise.','went unto his bed','pelleas-priory-pavilions'),
  ],'He is alive in despair, not dead and not yet under Nimue’s sleep spell. His household’s concern follows that living state.'],
  ['Ettard recognizes the sword','direct',[
    p('ettard','Wakes, recognizes Pelleas’s sword and exposes Gawaine’s false death claim.','then she knew well it was Sir Pelleas’ sword','ettard-lovers-pavilion'),
    p('gawaine','Wakes and is accused of betraying both Ettard and Pelleas.','Sir Gawaine and Ettard awoke','ettard-lovers-pavilion'),
  ],'She correctly concludes Pelleas is alive. This is her discovery now, not knowledge she held when accepting Gawaine’s earlier account. The sword’s subsequent removal is unreported.'],
  ['Gawaine leaves for the forest','summary',[
    p('gawaine','Makes ready and leaves Ettard for the forest.','went into the forest',null),
  ],'No reconciliation, return to Pelleas or reunion with his departed guide is narrated. The horse-and-armour loan’s eventual return is also unstated.'],
  ['Nimue meets the sorrowful retainer','direct',[
    p('nimue','Meets a distressed servant of Pelleas and promises to save his lord.','the damosel of the lake Nimue','pelleas-nimue-forest-meeting'),
    p('pelleas-sorrowful-foot-retainer','Reports Pelleas’s betrayal and intention to remain in bed until dead.','a knight of Sir Pelleas','pelleas-nimue-forest-meeting'),
  ],'The retainer is on foot and unnamed, not Pelleas himself or a new identity for Gawaine. Nimue’s plan to reverse Ettard’s emotional state is a proposed enchantment, not a naturally mutual romance.'],
  ['Nimue at Pelleas’s bedside','direct',[
    p('nimue','Is conducted to the bedside and admires the grieving knight.','she saw him lie in his bed','pelleas-priory-pavilions'),
    p('pelleas-sorrowful-foot-retainer','Brings Nimue to his lord.','that knight brought her','pelleas-priory-pavilions'),
    p('pelleas','Lies living in his bed when Nimue arrives.','him lie in his bed','pelleas-priory-pavilions'),
  ],'Nimue’s attraction is her reaction, not proof Pelleas is already her willing partner. No death has occurred.'],
  ['The enchanted sleep','direct',[
    p('nimue','Enchants Pelleas into sleep.','she threw an enchantment upon him','pelleas-priory-pavilions'),
    p('pelleas','Falls asleep under the spell.','he fell on sleep','pelleas-priory-pavilions'),
  ],'Spell-induced sleep replaces his earlier wakeful grief, not actual death. His later awakening is not resurrection.'],
  ['Nimue goes for Ettard','summary',[
    p('nimue','Rides to Ettard after ordering no one to wake Pelleas.','she rode unto the Lady Ettard','ettard-castle'),
    g('pelleas-retainers-guarding-sleep','Is instructed to leave the enchanted sleeper undisturbed.','charged no man to awake him','pelleas-priory-pavilions'),
  ],'The departure separates Nimue’s destination from Pelleas’s sleeping endpoint. Ettard is not yet described as arriving beside him.'],
  ['Ettard brought to the sleeping knight','direct',[
    p('nimue','Returns within two hours with Ettard and accuses her of murdering such a knight.','both ladies found him on sleep','pelleas-priory-pavilions'),
    p('ettard','Is brought to the sleeping Pelleas.','brought the Lady Ettard thither','pelleas-priory-pavilions'),
    p('pelleas','Still sleeps when the women arrive.','him on sleep','pelleas-priory-pavilions'),
  ],'Nimue’s murder accusation is figurative blame: Pelleas is explicitly alive asleep. No escort force or consent details for Ettard’s short journey are supplied.'],
  ['The enchantment on Ettard','direct',[
    p('nimue','Magically makes Ettard love Pelleas and calls the result divine judgment.','she threw such an enchantment upon her','pelleas-priory-pavilions'),
    p('ettard','Experiences compelled love and wonders at the reversal of her hatred.','I love now him that I have most hated','pelleas-priory-pavilions'),
  ],'The emotional change is explicitly caused by enchantment, not a freely chosen reversal. Righteous judgment is Nimue’s justification, not an independent divine pronouncement. Pelleas remains asleep until the next cut.'],
  ['Pelleas wakes and rejects Ettard','direct',[
    p('pelleas','Wakes, recognizes Ettard and rejects her with intense hatred.','Sir Pelleas awaked','pelleas-priory-pavilions'),
    p('ettard','Weeps at his rejection while under the imposed love.','she wept and made great sorrow','pelleas-priory-pavilions'),
  ],'The current hate replaces Pelleas’s earlier love in the source sequence; the heading and next acknowledgment credit Nimue’s working. Do not record a consensual reconciliation or remove the coercive spell on Ettard.'],
]},{book:4,chapter:23,scenes:[
  ['Nimue proposes departure','direct',[
    p('nimue','Invites Pelleas to leave the country and promises a woman who will love him.','said the damosel of the lake','pelleas-priory-pavilions'),
    p('pelleas','Agrees and thanks God for his release from love of Ettard.','said Sir Pelleas','pelleas-priory-pavilions'),
  ],'His gratitude reflects his understanding, while Nimue claims the agency next. A promised new love is not a completed marriage ceremony.'],
  ['Nimue acknowledges her working','direct',[
    p('nimue','Claims credit for the changed emotional state.','Thank me','pelleas-priory-pavilions'),
    p('pelleas','Hears Nimue correct his attribution of the change.',{from:'Nimue proposes departure',text:'thanked be our Lord Jesus',reason:'Nimue’s immediate answer Thank me addresses Pelleas’s just-spoken gratitude in the continuing conversation.'},'pelleas-priory-pavilions'),
  ],'The exchange identifies magical intervention rather than an unexplained natural change. No separate new spell is narrated in these two words.'],
  ['Pelleas orders the household to follow','direct',[
    p('pelleas','Arms, mounts and orders his equipment moved after Nimue’s directions.','Sir Pelleas armed him','pelleas-priory-pavilions'),
    g('pelleas-moving-household','Is commanded to bring tents and goods to the place Nimue assigns.','commanded his men','pelleas-priory-pavilions'),
  ],'Arming requires equipment but the prior loan to Gawaine is not shown returned; do not fabricate a reunion or new armor delivery. The promised deathbed goods and heart extraction are abandoned, not carried out.'],
  ['Ettard’s death and the later union reported','summary',[
    ['ettard','body','Dies in sorrow after the compelled love and rejection.',null,'the Lady Ettard died for sorrow'],
    p('nimue','Forms the lasting love relationship with Pelleas reported by the narrator.','the damosel of the lake rejoiced Sir Pelleas',null),
    p('pelleas','Is reported to love Nimue through their remaining lives.','loved together during their life days',null),
  ],'Ettard’s actual death is reported without a precise time or site. The life-long relationship is a compressed future summary, not the present death of Pelleas or Nimue, nor a narrated wedding.'],
]},{book:4,chapter:24,scenes:[
  ['The southern quest resumed','summary',[
    p('marhaus','Rides south with the thirty-year-old guide until night in a deep forest.','Sir Marhaus, that rode','marhaus-southern-forest-road'),
    p('arroy-guide-thirty','Accompanies Marhaus on the southern route.','damosel of thirty winter of age','marhaus-southern-forest-road'),
  ],'The narrative resumes a parallel route after the northern story, not an assumption that all of Gawaine’s days elapsed before Marhaus left the crossroads.'],
  ['The householder refuses lodging','direct',[
    p('marhaus','Asks for lodging and accepts an unknown adventure when refused.','said Sir Marhaus','south-marches-refusing-courtelage'),
    p('arroy-guide-thirty','Is with Marhaus in the unsuccessful lodging request.','they asked harbour','south-marches-refusing-courtelage'),
    p('south-marches-guiding-householder','Refuses to host but offers to lead them to risky lodging.','the man of the courtelage','south-marches-refusing-courtelage'),
  ],'The host-to-be is elsewhere. Marhaus’s and his horse’s weariness are explicit; this is no pledge that his guide must fight.'],
  ['The householder leads them to the castle','summary',[
    p('south-marches-guiding-householder','Leads the pair to a castle within an hour and calls its porter.','the poor man called the porter','south-marches-duke-castle-gate'),
    p('marhaus','Is brought to the castle by the householder.','brought him unto a fair castle','south-marches-duke-castle-gate'),
    p('arroy-guide-thirty','Accompanies the escorted knight to the castle entrance.','the good man went', 'south-marches-duke-castle-gate'),
    p('south-marches-castle-porter','Admits the reporting householder at the gate.','anon he was let into the castle','south-marches-duke-castle-gate'),
  ],'The first admission is the householder’s report, before Marhaus is expressly let in by torchlight. The guide follows the established two-person lodging request, not a new arrival.'],
  ['The request to the castle’s lord','direct',[
    p('south-marches-guiding-householder','Tells the lord of the errant knight and lady seeking lodging.','he told the lord','south-marches-duke-castle-hall'),
    p('duke-south-marches','Permits entry while hinting the visitor may regret it.','said the lord','south-marches-duke-castle-hall'),
  ],'Marhaus and his guide are absent subjects while entry is authorized. The lord’s later title identifies the same host, not another duke.'],
  ['The torchlit arrival','direct',[
    p('marhaus','Is admitted by torchlight and welcomed by young men.','Sir Marhaus was let in with torchlight','south-marches-duke-castle-entry'),
    g('south-marches-welcoming-young-men','Welcomes the arriving knight.','young men that welcomed him','south-marches-duke-castle-entry'),
    ['marhaus-southern-quest-horse','animal','Is taken to the castle stable.','south-marches-duke-castle-stable','his horse was led into the stable'],
  ],'Horse and knight separate at entry. The stable is actual but no numbered stall or keeper is named. The guide’s hall entry is explicit next.'],
  ['Marhaus before the duke','direct',[
    p('marhaus','Identifies himself as Irish-born and an Arthurian Round Table knight.','my name is Sir Marhaus','south-marches-duke-castle-hall'),
    p('arroy-guide-thirty','Is brought into the hall with Marhaus.','he and the damosel','south-marches-duke-castle-hall'),
    p('duke-south-marches','Questions the guest’s name, origin and allegiance.','this lord asked him','south-marches-duke-castle-hall'),
    g('south-marches-duke-hall-company','Stands around the duke during the introduction.','many goodly men about him','south-marches-duke-castle-hall'),
  ],'Marhaus calls himself a table knight before the later formal admission in IV.28. Retain the already registered chronology conflict rather than silently moving that ceremony.'],
  ['The duke’s challenge','direct',[
    p('duke-south-marches','Declares hostility to Arthur and demands a seven-against-one contest tomorrow.','I and my six sons shall match with you','south-marches-duke-castle-hall'),
    p('marhaus','Asks whether he must indeed fight the duke and all six sons at once.','said Sir Marhaus','south-marches-duke-castle-hall'),
  ],'The six sons are future challengers named collectively in the plan, not necessarily a separately staged current hall cohort. The guest is not yet struck.'],
  ['The duke’s seven sons recalled','direct',[
    p('duke-south-marches','Reports Gawaine killed seven other sons and explains his revenge vow.','Sir Gawaine slew my seven sons','south-marches-duke-castle-hall'),
    p('marhaus','Hears why the host targets Arthur’s knights.',{from:'The duke’s challenge',text:'said Sir Marhaus',reason:'The duke immediately answers Marhaus’s question about the imposed fight in the same hall exchange.'},'south-marches-duke-castle-hall'),
  ],'Seven dead sons and six living challengers are distinct groups. The prior encounter is reported, not a current Gawaine attack or evidence the six are resurrected.'],
  ['The Duke of South Marches named','direct',[
    p('marhaus','Asks the host’s title and acknowledges his longstanding hostility.','said Sir Marhaus','south-marches-duke-castle-hall'),
    p('duke-south-marches','Names his title and insists the challenge cannot be refused.','I am the Duke of South Marches','south-marches-duke-castle-hall'),
  ],'The regional title is not a specific modern border or proof of a personal name. Lodging is supplied under the threat of combat.'],
  ['The separate night chambers','direct',[
    p('marhaus','Is led to his own chamber for the night.','led to a chamber','south-marches-marhaus-guest-chamber'),
    p('arroy-guide-thirty','Is lodged separately in her own chamber.','his damosel was led unto her chamber','south-marches-guide-guest-chamber'),
  ],'Separate rooms are explicit; no sexual relationship or shared bed is implied by their joint travel.'],
  ['The morning summons','summary',[
    p('marhaus','Arms, hears mass, breakfasts and mounts in the castle court.','mounted on horseback in the court','south-marches-duke-castle-court'),
    p('duke-south-marches','Sends the morning order to prepare for combat.','the duke sent unto Sir Marhaus',null),
  ],'The sender’s precise room is unstated before he appears mounted next. No named priest or messenger is supplied in this compressed preparation.'],
  ['The duke and two sons make their course','direct',[
    p('duke-south-marches','Charges with two sons and breaks his spear on Marhaus.','the duke and his two sons brake their spears','south-marches-duke-castle-court'),
    g('south-marches-six-living-sons','Stands armed beside the duke, with two joining his first course.','his six sons by him','south-marches-duke-castle-court'),
    p('marhaus','Holds his spear up and strikes none of the first three attackers.','touched none of them','south-marches-duke-castle-court'),
  ],'The two charging sons are an unnamed subset of the six, not additional sons. No deaths, injuries or falls are stated from this initial deliberately unanswered course.'],
]},{book:4,chapter:25,scenes:[
  ['The other four sons make their courses','direct',[
    g('south-marches-four-later-charging-sons','Charges in two pairs and breaks all four spears without being struck.','the four sons by couple','south-marches-duke-castle-court'),
    p('marhaus','Still refrains from touching the remaining challengers.','Sir Marhaus touched them not','south-marches-duke-castle-court'),
  ],'These four are the rest of the six living sons, not four additional children. All seven attackers have now had their unanswered courses.'],
  ['Marhaus’s answer to the seven','direct',[
    p('marhaus','Unhorses the duke and then all his sons.','so he served his sons','south-marches-duke-castle-court'),
    p('duke-south-marches','Falls with his horse under Marhaus’s answering spear.','horse and man fell to the earth','south-marches-duke-castle-court'),
    g('south-marches-six-living-sons','Is unhorsed in turn after the duke.','served his sons','south-marches-duke-castle-court'),
  ],'No deaths are stated from these falls. The six are the same surviving sons who challenged, not the seven already dead in the duke’s report.'],
  ['The duke called to yield','direct',[
    p('marhaus','Dismounts and demands the duke’s surrender under threat of death.','bad the duke yield him','south-marches-duke-castle-court'),
    p('duke-south-marches','Faces the demand while fallen after the joust.','or else he would slay him','south-marches-duke-castle-court'),
  ],'The threat has not killed the duke. His sons are capable of recovering next.'],
  ['The sons checked by their father','direct',[
    p('marhaus','Warns that renewed attacks will force him to fight to the uttermost.','Cease thy sons','south-marches-duke-castle-court'),
    p('duke-south-marches','Orders his recovering sons to submit to avoid death.','charged them to yield','south-marches-duke-castle-court'),
    g('south-marches-six-living-sons','Begins to attack again, then hears the father’s command.','some of his sons recovered','south-marches-duke-castle-court'),
  ],'Only some sons resume action; the group row does not claim all six deliver a new blow. No massacre follows because surrender is accepted.'],
  ['The seven submit their swords','direct',[
    p('marhaus','Receives the defeated group’s swords by their pommels.','he received them','south-marches-duke-castle-court'),
    p('duke-south-marches','Kneels in the collective surrender.','they kneeled all down','south-marches-duke-castle-court'),
    g('south-marches-six-living-sons','Kneels and surrenders the swords with the duke.','put the pommels of their swords','south-marches-duke-castle-court'),
  ],'An actual submission, not an execution. The pommel-first offering distinguishes surrender from a new attempted stab.'],
  ['The pledge toward Arthur','direct',[
    p('duke-south-marches','Is helped up and promises to abandon enmity and submit at Whitsuntide.','helped up their father','south-marches-duke-castle-court'),
    g('south-marches-six-living-sons','Helps the father and joins the future submission pledge.','by their comynal assent','south-marches-duke-castle-court'),
    p('marhaus','Receives the family’s oath concerning Arthur.','promised to Sir Marhaus','south-marches-duke-castle-court'),
  ],'Arthur is an absent future recipient. The coming Whitsuntide attendance is promised rather than an already observed royal pardon.'],
  ['The tournament of Lady de Vawse','summary',[
    p('marhaus','Leaves and reaches Lady de Vawse’s tournament within two days.','within two days','lady-de-vawse-tournament'),
    p('arroy-guide-thirty','Leads Marhaus to the tournament.','his damosel brought him','lady-de-vawse-tournament'),
  ],'The lady is named as organizer but not individually shown greeting them. Her name is not automatically the de Vance of Rience’s earlier intended visit. The thousand-besant circlet is an announced prize.'],
  ['The golden circlet awarded','direct',[
    p('marhaus','Unhorses forty knights and wins the rich gold circlet.','the circlet of gold was rewarded him','lady-de-vawse-tournament'),
    g('marhaus-forty-tournament-opponents','Is knocked down in the prize-winning performance.','down forty knights','lady-de-vawse-tournament'),
  ],'The forty are defeated, not stated dead. The circlet is an actual reward but no named giver or transfer to the guide is supplied.'],
  ['The journey to Earl Fergus','summary',[
    p('marhaus','Travels within seven nights to the young Earl Fergus’s place.','his damosel brought him to an earl’s place','fergus-earl-household'),
    p('arroy-guide-thirty','Conducts the knight to the earl’s lodging.','his damosel brought him','fergus-earl-household'),
  ],'Fergus’s future service to Tristram and Taulas’s future death are anticipations. The local giant Taulurd is introduced as a reported threat, not physically sitting at the earl’s table.'],
  ['Fergus explains the giant’s threat','direct',[
    p('fergus','Complains of Taulurd’s destruction and says no horse can carry the giant.','said the earl','fergus-earl-household'),
    p('marhaus','Asks whether the opponent fights mounted or on foot.','said the knight','fergus-earl-household'),
  ],'The complaint establishes the host’s need. Taulurd and the damaged lands are offstage during this consultation; his brother Taulas remains a separate giant.'],
  ['The next morning’s guide','direct',[
    p('marhaus','Agrees to fight on foot and asks for one of Fergus’s men to lead him.','said Sir Marhaus','fergus-giant-approach'),
    p('fergus-giant-guiding-man','Conducts Marhaus to the giant after the request.','one of his men might bring him','fergus-giant-approach'),
  ],'The request is enacted by and so he was. The elderly or thirty-year guide is not substituted for this explicitly male local helper. Fergus’s exact location at departure is not given.'],
  ['Taulurd under the holly tree','direct',[
    p('marhaus','Sees the giant sitting under holly among iron weapons.','he saw him sit','taulurd-holly-place'),
    p('taulurd','Sits under the holly with iron clubs and gisarmes around him.','under a tree of holly','taulurd-holly-place'),
  ],'Taulurd is the actual opponent, a person described as a giant. Taulas remains elsewhere. Weapons on the ground are not extra fighters.'],
  ['The iron club and broken shield','direct',[
    p('marhaus','Advances behind his shield and is endangered when it is split in two.','clave Sir Marhaus’ shield in two pieces','taulurd-holly-place'),
    p('taulurd','Takes an iron club and breaks the knight’s shield on the first stroke.','the giant took an iron club','taulurd-holly-place'),
  ],'The shield is actually destroyed as a useful defence. It may be the recently recovered white shield, but the text does not explicitly repeat its identifying colour here.'],
  ['Taulurd loses his arm','direct',[
    p('marhaus','Severs the giant’s right arm above the elbow.','Sir Marhaus smote off his right arm','taulurd-holly-place'),
    p('taulurd','Loses the right arm above the elbow but remains alive to flee.','above the elbow','taulurd-holly-place'),
  ],'Right side and amputation level are explicit. No regrowth or left-arm substitution should be supplied later.'],
  ['The giant in the deep water','direct',[
    p('taulurd','Flees into water too deep for the knight to follow on foot.','the giant fled','taulurd-deep-water'),
    p('marhaus','Pursues to the water but cannot wade as far as the taller giant.','he might not wade after him','taulurd-water-bank'),
  ],'The water separates their endpoints. Taulurd is still alive after the amputation; no immediate death is assumed before the stone attack.'],
  ['Stones brought to Marhaus','direct',[
    p('marhaus','Has stones fetched and knocks the giant down dead in the water.','gave the giant many sore knocks','taulurd-water-bank'),
    p('fergus-giant-guiding-man','Fetches stones at Marhaus’s command.','Earl Fergus’ man to fetch him stones','taulurd-water-bank'),
    ['taulurd','body','Dies after being knocked into the water by stones.','taulurd-deep-water','so was he there dead'],
  ],'The local helper is physically explicit again. Death is confirmed here, not back at the arm loss. The precise contribution of impact versus drowning is not separately stated.'],
  ['The captives delivered','direct',[
    p('marhaus','Reaches the dead giant’s castle, frees thirty-six captives and takes great riches.','Sir Marhaus went unto the giant’s castle','taulurd-castle'),
    g('taulurd-twenty-four-freed-ladies','Is delivered from the giant’s prison.','twenty-four ladies','taulurd-castle'),
    g('taulurd-twelve-freed-knights','Is freed alongside the imprisoned women.','twelve knights out of the giant’s prison','taulurd-castle'),
  ],'Twenty-four plus twelve is the freed count, not bodies found dead. Lifetime relief from poverty is a future financial summary, not an exact inventory value.'],
  ['Fergus’s declined offer','direct',[
    p('marhaus','Returns to Fergus and refuses half the earl’s lands.','he would none take','fergus-earl-household'),
    p('fergus','Thanks his champion and offers half his lands.','the Earl Fergus','fergus-earl-household'),
  ],'The proposed land reward is explicitly declined. Do not add half an earldom to Marhaus’s actual acquired giant-treasure inventory.'],
  ['The long recovery with Fergus','summary',[
    p('marhaus','Stays nearly half a year because of the giant’s bruising, then takes leave.','nigh half a year','fergus-earl-household'),
    p('fergus','Hosts the long recovery.','dwelled with the earl','fergus-earl-household'),
  ],'The bruises are an actual enduring cost of victory. The interval is approximate and does not precisely date his eventual full recovery.'],
  ['The road meeting with the two cousins','direct',[
    p('marhaus','Meets Gawaine and Uwaine while travelling after the long stay.','as he rode by the way',null),
    p('gawaine','Is encountered on the road by Marhaus.','Sir Gawaine and Sir Uwaine',null),
    p('uwaine-morgan-son','Appears in the same brief road meeting.','Sir Uwaine',null),
  ],'This early compressed reunion precedes the narrated anniversary and Uwaine’s separately recounted westward quest. Preserve the source order without forcing a second year or invented uninterrupted three-person travel.'],
  ['The four knights of Arthur’s court','direct',[
    p('marhaus','Unhorses and seriously hurts four Arthurian knights with one spear.','Sir Marhaus with one spear','marhaus-four-court-knights-road'),
    ...[['sagramore','Sir Sagramore le Desirous'],['osanna','Sir Osanna'],['dodinas','Sir Dodinas le Savage'],['felot-listinoise','Sir Felot of Listinoise']].map(([id,name],i)=>p(id,`Is unhorsed and badly hurt by Marhaus (${i+1} of four).`,name,'marhaus-four-court-knights-road')),
  ],'None is explicitly killed. Felot of Listinoise is not automatically Felot of Langduk from Tor’s quest. The source does not explicitly involve Gawaine or Uwaine in these four contests.'],
  ['The journey toward the rendezvous','summary',[
    p('marhaus','Continues toward the appointed meeting date.','departed to meet at his day aforeset',null),
  ],'Direction and date obligation are supplied, not a completed reunion. His thirty-year-old guide is explicitly present again in the later rendezvous approach.'],
]},{book:4,chapter:26,scenes:[
  ['The western quest resumed','summary',[
    p('uwaine-morgan-son','Rides west to a tournament near the Welsh march.','Sir Uwaine, that rode westward','uwaine-welsh-march-tournament'),
    p('arroy-guide-sixty','Conducts Uwaine to the tournament.','his damosel of three score winter','uwaine-welsh-march-tournament'),
  ],'A return to the parallel route after the guide choice, not a new departure after Marhaus’s entire half-year convalescence. The guide is sixty or older, not thirty.'],
  ['The gerfalcon and white steed','direct',[
    p('uwaine-morgan-son','Unhorses thirty knights and wins the bird and caparisoned white horse.','Sir Uwaine smote down thirty knights','uwaine-welsh-march-tournament'),
    g('uwaine-thirty-tournament-opponents','Is defeated in the prize-winning performance.','thirty knights','uwaine-welsh-march-tournament'),
    ['uwaine-prize-gerfalcon','animal','Is awarded to Uwaine as part of the prize.','uwaine-welsh-march-tournament','a gerfalcon'],
    ['uwaine-prize-white-steed','animal','Is awarded with cloth-of-gold trappings.','uwaine-welsh-march-tournament','a white steed trapped with cloth of gold'],
  ],'The thirty are unhorsed, not declared dead. The white steed is an actual new acquisition; no explicit replacement or release of Uwaine’s former mount is narrated.'],
  ['The journey to the Lady of the Rock','summary',[
    p('uwaine-morgan-son','Completes intervening adventures and reaches the Lady of the Rock.','she brought him to a lady','lady-of-rock-household'),
    p('arroy-guide-sixty','Brings Uwaine to the courteous dispossessed lady.','by the means of the old damosel','lady-of-rock-household'),
    p('lady-of-rock','Receives the guided knight in the country where brothers took her barony.','Lady of the Rock','lady-of-rock-household'),
  ],'Edward and Hue’s extortion is reported introduction, not a currently witnessed seizure. The intervening adventures are unenumerated and must not be invented as extra scenes.'],
  ['The lady’s complaint','direct',[
    p('lady-of-rock','Explains the loss and thanks Uwaine for offering help.','said the lady','lady-of-rock-household'),
    p('uwaine-morgan-son','Offers negotiation first and combat if the brothers will not restore her right.','said Sir Uwaine','lady-of-rock-household'),
  ],'The offer is not yet a victory or a completed property transfer. The oath criticism is Uwaine’s assessment of their conduct.'],
  ['The two brothers summoned','direct',[
    p('edward-red-castle','Comes at the next-day summons with his brother and a large mounted force.','the two knights were sent for','lady-of-rock-castle-outside'),
    p('hue-red-castle','Arrives with Edward in the hundred-horse company.','they came with an hundred horse','lady-of-rock-castle-outside'),
    g('red-castle-hundred-horse-retinue','Accompanies the brothers to the parley.','an hundred horse','lady-of-rock-castle-outside'),
  ],'The mounted scale includes or overlaps the principals; do not add an invented hundred named men beyond them. The lady remains protected inside.'],
  ['The parley from the tower','direct',[
    p('lady-of-rock','Insists Uwaine negotiate from the tower rather than risk going outside.','she would not suffer Sir Uwaine to go out','lady-of-rock-tower'),
    p('uwaine-morgan-son','Speaks down to the brothers from the tower.','speak with them over a tower','lady-of-rock-tower'),
    p('edward-red-castle','Refuses to return what the brothers hold.','these two brethren would not be entreated','lady-of-rock-castle-outside'),
    p('hue-red-castle','Joins the refusal of settlement.','they would keep that they had','lady-of-rock-castle-outside'),
  ],'The safety barrier and separate endpoints are explicit. Neither a safe-conduct assurance nor fair words causes the lady to allow an unprotected face-to-face meeting.'],
  ['The terms of the combat','direct',[
    p('uwaine-morgan-son','Accepts a two-against-one contest tomorrow for the lady’s land.','said Sir Uwaine','lady-of-rock-tower'),
    p('edward-red-castle','Insists the brothers fight together and agrees the land follows defeat.','we two will fight with one knight','lady-of-rock-castle-outside'),
    p('hue-red-castle','Shares the terms and next-day readiness.','said they','lady-of-rock-castle-outside'),
  ],'An agreed future contest, not a present land restoration. The brothers decline a single opponent for the initial one-on-one offer.'],
]},{book:4,chapter:27,scenes:[
  ['The assurances before the battle','summary',[
    p('uwaine-morgan-son','Accepts the anti-treachery assurances and rests with good cheer.','Sir Uwaine had great cheer','lady-of-rock-household'),
    p('edward-red-castle','Departs to prepare after the mutual security agreement.','the knights departed',null),
    p('hue-red-castle','Leaves with Edward to ready for the arranged fight.','made them ready',null),
  ],'The assurance concerns the upcoming field and does not undo the prior dispossession. The exact brothers’ preparation location is unstated.'],
  ['The morning ride to the plain','direct',[
    p('uwaine-morgan-son','Hears mass, breakfasts and rides out to the waiting brothers.','he rode unto the plain','lady-of-rock-battle-plain'),
    p('edward-red-castle','Waits outside the gates for the agreed contest.','the two brethren abiding him','lady-of-rock-battle-plain'),
    p('hue-red-castle','Is ready beside Edward on the plain.','two brethren abiding him','lady-of-rock-battle-plain'),
  ],'No priest or meal server is individually named. The plain is outside the castle, not the tower parley’s interior.'],
  ['The two brothers’ courses','direct',[
    p('uwaine-morgan-son','Keeps his spear intact and unhorses Edward while receiving both attacks.','Sir Uwaine smote Sir Edward','lady-of-rock-battle-plain'),
    p('edward-red-castle','Breaks his spear and falls over his horse.','he fell over his horse','lady-of-rock-battle-plain'),
    p('hue-red-castle','Breaks his spear on Uwaine in the paired charge.','Sir Edward and Sir Hue brake their spears','lady-of-rock-battle-plain'),
  ],'Edward’s fall is not yet his death. Hue’s unhorsing happens in the next distinct course.'],
  ['Uwaine turns upon Hue','direct',[
    p('uwaine-morgan-son','Spurs at Hue and unhorses him as well.','came upon Sir Hue and overthrew him','lady-of-rock-battle-plain'),
    p('hue-red-castle','Falls under Uwaine’s returning attack.','overthrew him','lady-of-rock-battle-plain'),
  ],'Hue is alive to rise and fight. No new spear is supplied; Uwaine’s earlier remained intact.'],
  ['The brothers challenge on foot','direct',[
    p('edward-red-castle','Recovers, readies shield and sword and demands foot combat.','they soon recovered','lady-of-rock-battle-plain'),
    p('hue-red-castle','Joins the renewed sword challenge after his fall.','drew their swords','lady-of-rock-battle-plain'),
    p('uwaine-morgan-son','Is called to dismount and complete the combat.','bade Sir Uwaine alight','lady-of-rock-battle-plain'),
  ],'Both recovered from their falls, not from death. The fight remains two against one by the agreed terms.'],
  ['The five-hour fight','direct',[
    p('uwaine-morgan-son','Dismounts and is grievously wounded during five hours of sword combat.','wounded Sir Uwaine passing grievously','lady-of-rock-battle-plain'),
    p('edward-red-castle','Fights with his brother through the prolonged encounter.','these two brethren','lady-of-rock-battle-plain'),
    p('hue-red-castle','Shares the two-man assault and long exchange of wounds.','fought together five hours','lady-of-rock-battle-plain'),
    p('lady-of-rock','Watches and fears her champion will die.','the Lady of the Rock weened he should have died','lady-of-rock-castle-observation'),
  ],'Her fear is not an actual Uwaine death. The exact wound sites in this later duel are not specified and must not simply copy the earlier left-side injury from Marhaus.'],
  ['The stroke at Edward','direct',[
    p('uwaine-morgan-son','Cuts Edward through helm to collarbone and presses toward Hue.','sword carved unto his canel bone','lady-of-rock-battle-plain'),
    ['edward-red-castle','body','Receives the fatal head-to-collarbone blow confirmed by the later mourning.','lady-of-rock-battle-plain','smote Sir Edward upon the helm'],
    p('hue-red-castle','Loses courage when his brother falls and faces Uwaine’s pressure.','Sir Hue abated his courage','lady-of-rock-battle-plain'),
  ],'Edward’s death is explicit in the subsequent return. Hue has not yet been struck dead and is allowed to yield next.'],
  ['Hue yields','direct',[
    p('hue-red-castle','Kneels and surrenders to Uwaine.','yielded him to Sir Uwaine','lady-of-rock-battle-plain'),
    p('uwaine-morgan-son','Receives the kneeling opponent’s submission.','Sir Uwaine','lady-of-rock-battle-plain'),
  ],'This is an actual mercy request, followed by acceptance rather than the feared execution.'],
  ['Hue’s sword accepted','direct',[
    p('uwaine-morgan-son','Accepts Hue’s sword, takes his hand and escorts him inside.','received his sword','lady-of-rock-castle-entry'),
    p('hue-red-castle','Goes into the castle under Uwaine’s granted mercy.','went into the castle together','lady-of-rock-castle-entry'),
  ],'Surrendered weapon custody and bodily escort are explicit. Hue remains living and no ceremonial knighting is performed by the hand-taking.'],
  ['Return into the castle','direct',[
    p('lady-of-rock','Welcomes the outcome with joy.','Lady of the Rock was passing glad','lady-of-rock-household'),
    p('hue-red-castle','Mourns his brother Edward’s actual death.','the other brother made great sorrow','lady-of-rock-household'),
    p('uwaine-morgan-son','Remains the escort completing the return with Hue.',{from:'Hue’s sword accepted',text:'went into the castle together',reason:'The lady’s greeting and Hue’s mourning immediately follow their shared entry; Uwaine has not left.'},'lady-of-rock-household'),
  ],'Edward is an absent dead subject; his body is not expressly transported with the living pair.'],
  ['The land restored and Hue’s charge','summary',[
    p('lady-of-rock','Regains all her lands after the victory.','the lady was restored of all her lands','lady-of-rock-household'),
    p('hue-red-castle','Is commanded to report at Arthur’s next Pentecost feast.','Sir Hue was commanded','lady-of-rock-household'),
  ],'Restitution is now actual, unlike the earlier offered terms. Court attendance is future and no completed personal homage to Arthur is narrated here.'],
  ['The long recovery','summary',[
    p('uwaine-morgan-son','Stays nearly half a year because his severe wounds take long to heal.','long or he might be whole of his great hurts','lady-of-rock-household'),
    p('lady-of-rock','Hosts the wounded champion’s extended recovery.','Sir Uwaine dwelt with the lady','lady-of-rock-household'),
  ],'The duration is approximate. Recovery requires the stay rather than an instant healing on receipt of a prize or land restoration.'],
  ['The roads toward the appointed meeting','summary',[
    p('gawaine','Heads for the promised meeting without the guide he lost.','Sir Gawaine had lost his damosel',null),
    p('marhaus','Travels toward the rendezvous with his guide.','Sir Marhaus and Sir Uwaine brought their damosels',null),
    p('arroy-guide-thirty','Accompanies Marhaus on the return toward the meeting.','brought their damosels with them',null),
    p('uwaine-morgan-son','Returns toward the appointed term after his convalescence.','every knight drew him thither',null),
    p('arroy-guide-sixty','Travels with Uwaine toward the rendezvous.','Sir Uwaine brought their damosels with them',null),
  ],'Separate routes are summarized, not a single meeting already completed. The next chapter’s account of Gawaine’s guide speaking is a registered unreported-return tension; do not silently repair this explicit absence.'],
]},{book:4,chapter:28,scenes:[
  ['The anniversary at the fountain','direct',[
    ...['gawaine','uwaine-morgan-son','marhaus'].map((id,i)=>p(id,`Meets the other knights at the fountain at the twelvemonth (${i+1} of three).`,'they met all three knights','arroy-three-guides-fountain')),
    p('arroy-guide-sixty','Returns to the fountain with the anniversary company.','and their damosels','arroy-three-guides-fountain'),
    p('arroy-guide-thirty','Is present in the reunion of guides and knights.','their damosels','arroy-three-guides-fountain'),
    p('arroy-guide-fifteen','Speaks little praise of Gawaine despite her earlier departure.','the damosel that Sir Gawaine had','arroy-three-guides-fountain'),
  ],'The text explicitly includes the young guide again without narrating how she returned. Preserve her earlier departure and this present testimony without inventing a reunion route.'],
  ['The guides left at the fountain','summary',[
    ...['gawaine','uwaine-morgan-son','marhaus'].map((id,i)=>p(id,`Leaves the guides and rides through the forest (${i+1} of three knights).`,'they departed from the damosels',null)),
  ],'The guides’ onward destinations are not stated. They do not automatically ride with the returning knights after this explicit separation.'],
  ['Arthur’s messenger in the forest','direct',[
    p('arthur-cousins-return-search-messenger','Finds the companions after nearly a year seeking Gawaine and Uwaine.','a messenger that came from King Arthur','arroy-return-forest-road'),
    p('gawaine','Receives the recall and invites Marhaus to come too.','they all glad','arroy-return-forest-road'),
    p('uwaine-morgan-son','Learns he is wanted back at court after expulsion.','find Sir Gawaine and Sir Uwaine','arroy-return-forest-road'),
    p('marhaus','Is invited to join the cousins’ return to Arthur.','prayed they Sir Marhaus','arroy-return-forest-road'),
  ],'The messenger’s search across England, Wales and Scotland is past travel, not every country’s presence in this forest. Arthur is an absent sender.'],
  ['The three knights return to court','summary',[
    ...['gawaine','uwaine-morgan-son','marhaus'].map((id,i)=>p(id,`Reaches Camelot within twelve days (${i+1} of three returning knights).`,'within twelve days they came to Camelot','camelot-royal-court')),
    p('arthur','Welcomes the three knights with great joy.','the king was passing glad','camelot-royal-court'),
    g('camelot-reunion-court','Celebrates the returning company.','all the court','camelot-royal-court'),
  ],'The trio arrives; no final endpoint for the accompanying messenger is independently specified. The earlier banishment is practically ended by the recall and welcome.'],
  ['The year’s adventures recounted','direct',[
    p('arthur','Requires sworn accounts of the year’s adventures.','the king made them to swear','camelot-royal-court'),
    ...['gawaine','uwaine-morgan-son','marhaus'].map((id,i)=>p(id,`Swears on a book and recounts the year’s adventures (${i+1} of three).`,'so they did','camelot-royal-court')),
    g('marhaus-recognizing-former-opponents','Recognizes the returned Marhaus from prior encounters.','knights that he had matched aforetime','camelot-royal-court'),
  ],'The reported adventures are not physically reenacted in court. Recognizing witnesses may include previously named opponents, but no exact roster is supplied.'],
  ['Nimue and Pelleas arrive','direct',[
    p('nimue','Comes to the Pentecost gathering with Pelleas.','the damosel of the Lake','camelot-royal-court'),
    p('pelleas','Is brought to Arthur’s court by Nimue.','brought with her Sir Pelleas','camelot-royal-court'),
  ],'Both are living arrivals, not Ettard resurrected or the dead first Lake Lady. The narrative’s earlier lasting-love summary does not replace this actual new court encounter.'],
  ['The Pentecost jousts','direct',[
    p('pelleas','Wins the prize at the Pentecost jousts.','Sir Pelleas had the prize','camelot-pentecost-joust-field'),
    p('marhaus','Is ranked next after Pelleas.','Sir Marhaus was named the next','camelot-pentecost-joust-field'),
    g('camelot-pentecost-competing-knights','Competes in the feast’s great jousting.','all knights that were at that jousts','camelot-pentecost-joust-field'),
  ],'Few can withstand Pelleas’s spear blow, but no named death or exact casualty count is given. Nimue’s prior arrival is not a separate explicit action in this tournament cut.'],
  ['The two vacant seats filled','direct',[
    p('pelleas','Is formally made a Round Table knight for one vacant seat.','Sir Pelleas and Sir Marhaus were made knights','camelot-round-table'),
    p('marhaus','Receives the other vacant Round Table place.','Sir Marhaus were made knights of the Table Round','camelot-round-table'),
    p('arthur','Rejoices at the two admissions.','great joy had King Arthur','camelot-round-table'),
  ],'Two unnamed table knights died during the year; they are reported losses, not two bodies in the ceremony. Marhaus’s earlier claim to membership remains a registered source chronology conflict.'],
  ['The continuing rivalry summarized','summary',[
    p('pelleas','Continues to dislike Gawaine, sparing him for Arthur but often repaying him in tournaments.','Pelleas loved never after Sir Gawaine',null),
    p('gawaine','Is the opponent in the summarized later tournament rivalry.','Sir Pelleas quyte Sir Gawaine',null),
  ],'A repeated future relationship summary without dates or locations, not an immediate attempted murder at the admission ceremony. No current guide reunion is implied.'],
  ['Marhaus’s later adventure anticipated','prolepsis',[],
    'Narrator anticipates Tristram killing Marhaus in an island fight and Tristram’s long wounded recovery. Neither the death nor Tristram’s injury occurs at this current Pentecost feast.'],
  ['The later Grail history summarized','prolepsis',[],
    'Pelleas is claimed here as one of four Grail achievers, differing from the later quest’s named four; preserve the registered tradition conflict. Nimue’s later arrangements to keep him from opposing Launcelot summarize future tournament practice, not current encounters. The closing book colophons remain retained.'],
]}]
