// Explicit Gareth/Beaumains review. Internal identity keys do not authorize
// reader-facing disclosure before the source supplies a name or lineage.
const p=(id,state,quote,place=null)=>[id,'person',state,place,quote]
const g=(id,state,quote,place=null)=>[id,'collective',state,place,quote]
export const finalBook7Reviews=[{book:7,chapter:1,scenes:[
  ['Pentecost at Kynke Kenadonne','summary',[
    p('arthur','Orders the Pentecost feast at Kynke Kenadonne near the Welsh sands.','the high feast of Pentecost should be holden','kynke-kenadonne-pentecost-court'),
  ],'The feast is explicitly at Kynke Kenadonne, not automatically Camelot. The king’s general custom of waiting for a marvel is explanatory background rather than a new marvel or an unnamed summoned messenger.'],
  ['The three riders and the dwarf','direct',[
    p('gawaine','Sees the arriving party from a window and tells Arthur to begin the meal.','Sir Gawaine, a little tofore noon','kynke-kenadonne-pentecost-court'),
    p('arthur','Begins the meal after Gawaine’s announcement.','Arthur went unto his meat','kynke-kenadonne-pentecost-court'),
    p('gareth','Arrives as the unusually tall third rider.','one of the three men was higher','kynke-kenadonne-arrival'),
    g('gareth-two-introducing-attendants','Dismounts with the taller youth.','the three men alit','kynke-kenadonne-arrival'),
    p('gareth-dwarf','Arrives on foot and keeps the three horses.','a dwarf on foot','kynke-kenadonne-arrival'),
    g('kynke-kenadonne-feasting-kings-knights','Attends the high feast and table gathering.','with many other kings','kynke-kenadonne-pentecost-court'),
  ],'The complete table of 150 is a general feast custom with exceptions and replacements, not 150 new named witnesses beyond the present company. The three arrivals include the youth, not three attendants plus him. His true name is not disclosed here.'],
  ['The youth brought before Arthur','direct',[
    p('gareth','Enters supported on two shoulders and is brought to the dais.','there leaned the goodliest young man','kynke-kenadonne-high-dais'),
    g('gareth-two-introducing-attendants','Supports and conducts the young man into the hall.','two men well bisene','kynke-kenadonne-high-dais'),
    p('arthur','Sees the unusual arrival and has room made.','as Arthur saw him','kynke-kenadonne-high-dais'),
  ],'He appears unable to walk unsupported, but the next standing action prevents inferring a permanent physical disability from the performance. The dwarf remains with the horses, not under the youth’s other arm.'],
  ['The three gifts requested','direct',[
    p('gareth','Stands straight, requests a year’s food and drink and reserves two gifts for next Pentecost.','easily stretched up straight','kynke-kenadonne-high-dais'),
    p('arthur','Grants sufficient sustenance, suspects noble origin and asks the youth’s name.','said Arthur','kynke-kenadonne-high-dais'),
  ],'The youth says he cannot tell the name, not an established diagnosis of amnesia. Only the first gift is specified now. The two remaining requests and the year’s service are future, not already fulfilled.'],
  ['Kay names the youth Beaumains','direct',[
    p('arthur','Places the youth in Kay’s care with orders for generous provision.','the king betook him to Sir Kay','kynke-kenadonne-pentecost-court'),
    p('kay','Scorns the request, asserts low birth and imposes the nickname Beaumains.','a name that shall be Beaumains','kynke-kenadonne-pentecost-court'),
    p('gareth','Receives the outward Fair-hands name while his own identity remains withheld.','that is Fair-hands','kynke-kenadonne-pentecost-court'),
  ],'Kay’s low-birth judgment and pork-hog forecast are insults, not genealogical fact or an actual bodily transformation. Kitchen placement is an imposed service arrangement, not proof the youth arrived as an established kitchen servant.'],
  ['The attendants depart','direct',[
    g('gareth-two-introducing-attendants','Leaves the youth entrusted to Kay.','the two men departed',null),
    p('gareth','Stays with the mocking steward after his introducers leave.','beleft him to Sir Kay','kynke-kenadonne-pentecost-court'),
    p('kay','Mocks the young man placed in his charge.','scorned him and mocked him','kynke-kenadonne-pentecost-court'),
  ],'The two attendants have an unknown departure destination. The dwarf’s location through the coming year is not specified, so do not invent a permanent kitchen post for him.'],
]},{book:7,chapter:2,scenes:[
  ['Launcelot challenges Kay’s mockery','direct',[
    p('gawaine','Is angry at Kay’s treatment of the unnamed youth.','Sir Gawaine wroth','kynke-kenadonne-pentecost-court'),
    p('launcelot','Defends the youth and recalls Kay’s earlier disparaging name for Brewnor.','Sir Launcelot bade Sir Kay','kynke-kenadonne-pentecost-court'),
    p('kay','Doubles down and speculates that the boy came from a poorly supplied abbey.','said Sir Kay','kynke-kenadonne-pentecost-court'),
  ],'Brewnor/La Cote Male Taile and Dinadan are recalled, not present. The abbey story is unsupported speculation. Gawaine does not yet know the kinship that makes his sympathy especially significant.'],
  ['Beaumains at the hall door','direct',[
    p('gareth','Eats among lads at the hall door and refuses alternative lodging from the two protectors.','set him down among boys and lads','kynke-kenadonne-hall-door'),
    p('kay','Directs where the youth will sit and eat.','Sir Kay bad get him a place','kynke-kenadonne-pentecost-court'),
    p('launcelot','Offers lodging and plentiful food in his chamber.','Sir Launcelot after meat','kynke-kenadonne-pentecost-court'),
    p('gawaine','Makes a similar offer without recognizing his close blood relation.','so did Sir Gawaine','kynke-kenadonne-pentecost-court'),
    g('kynke-hall-door-boys-lads','Shares the low-status meal position with Beaumains.','among boys and lads','kynke-kenadonne-hall-door'),
  ],'The narrator hints at blood kinship without revealing it to Gawaine. The offers are refused, so no new chamber move or formal adoption occurs.'],
  ['The year in the kitchen','summary',[
    p('gareth','Endures the kitchen year, remains courteous and excels at throwing contests.','endured all that twelvemonth',null),
    p('kay','Continues to mock his kitchen charge during the year.','How liketh you my boy of the kitchen',null),
    p('launcelot','Gives the youth spending gold and clothes during the stay.','Sir Launcelot would give him gold',null),
    p('gawaine','Also supports the youth with gifts over the year.','so did Sir Gawaine',null),
    g('gareth-kitchen-lodging-boys','Provides the shared nightly lodging pattern for the youth.','as the boys of the kitchen did',null),
  ],'A many-month summary, not all five parties physically in one kitchen every night. Gold and clothing are actually recurring gifts, while exact sums, dates and object inventories are not supplied. His skill does not itself confer knighthood.'],
  ['The next Pentecost at Carlion','direct',[
    p('arthur','Waits for an adventure at the next Pentecost feast in Carlion.','the king held it at Carlion','carlion-gareth-next-pentecost-court'),
    p('gareth-feast-adventure-announcing-squire','Reports that a woman with an adventure is approaching.','a squire to the king','carlion-gareth-next-pentecost-court'),
  ],'The whole year has now passed and the feast city changes explicitly. The woman is approaching rather than already delivering her plea in this short announcement.'],
  ['The unnamed lady’s plea','direct',[
    p('linet','Arrives and seeks aid for a besieged lady while withholding her name and location.','there came a damosel into the hall','carlion-gareth-next-pentecost-court'),
    p('arthur','Asks the beneficiary’s identity, place and besieger’s name.','said the king','carlion-gareth-next-pentecost-court'),
  ],'The messenger is later named Linet; the lady is Liones, but neither name is reader-authorized by this arrival. The Red Knight of the Red Laundes is reported offstage, not the different later Red Knight of the White Tower.'],
  ['The Red Knight’s reputation','direct',[
    p('arthur','Does not know the besieger and refuses to send his present knights without identifying information.','said the king','carlion-gareth-next-pentecost-court'),
    p('gawaine','Reports the feared knight’s reputation and his own narrow escape.','said Sir Gawaine','carlion-gareth-next-pentecost-court'),
    p('linet','Hears the refusal and says she must continue her appeal.','said the damosel','carlion-gareth-next-pentecost-court'),
  ],'Seven-men strength is rumour explicitly introduced by men say. Arthur’s refusal is conditional on her secrecy, not a vow never to aid the besieged lady. The past escape does not currently wound Gawaine.'],
]},{book:7,chapter:3,scenes:[
  ['Beaumains asks the two remaining gifts','direct',[
    p('gareth','Claims the adventure and requests knighting specifically by Launcelot after departure.','my two gifts that be behind','carlion-gareth-next-pentecost-court'),
    p('arthur','Grants both requests and agrees to send Launcelot after him.','said the king','carlion-gareth-next-pentecost-court'),
    p('linet','Is present when the kitchen youth receives her mission.','while the damosel was there','carlion-gareth-next-pentecost-court'),
  ],'Actual mission assignment is distinct from future dubbing. Launcelot is an intended knight-maker rather than a separately described participant delivering the ceremony now.'],
  ['The messenger rides away','direct',[
    p('linet','Rejects the assigned kitchen page in anger and rides away.','took her horse and departed',null),
    p('arthur','Hears her complaint about the offered escort.','one that is your kitchen page','carlion-gareth-next-pentecost-court'),
  ],'She leaves before Gareth is equipped and rides after her. This is not an accepted formal partnership at court or the recipient lady rejecting him personally.'],
  ['The dwarf brings horse and armour','direct',[
    p('gareth','Learns that rich equipment and a horse have arrived for him.','came one to Beaumains','carlion-gareth-next-pentecost-court'),
    p('gareth-dwarf','Brings all the required rich gear.','the dwarf come with all thing','carlion-gareth-next-pentecost-court'),
    p('gareth-equipment-arrival-informant','Tells the youth the horse and armour are ready.','one to Beaumains and told him','carlion-gareth-next-pentecost-court'),
    g('gareth-equipment-marvelling-court','Wonders where the costly equipment came from.','all the court had much marvel','carlion-gareth-next-pentecost-court'),
  ],'The unnamed informant may overlap another attendant but is not securely the dwarf himself. The sender and source of wealth are not revealed, so do not invent a parental commission or hidden estate at this point.'],
  ['Beaumains takes leave','direct',[
    p('gareth','Arms, takes leave and rides after the angry messenger.','departed and rode after the damosel',null),
    p('arthur','Receives the young man’s farewell.','King Arthur','carlion-gareth-next-pentecost-court'),
    p('gawaine','Is present for his still-unrecognized brother’s departure.','Sir Gawaine','carlion-gareth-next-pentecost-court'),
    p('launcelot','Is asked to follow promptly for the promised knighting.','Sir Launcelot','carlion-gareth-next-pentecost-court'),
  ],'His knightly appearance does not make him already dubbed. Departure separates the youth from the three named court witnesses; the dwarf’s next travel is explicit in the ensuing adventure.'],
]},{book:7,chapter:4,scenes:[
  ['Kay follows the unknighted challenger','direct',[
    p('gareth','Rides out richly mounted but without shield or spear.','he had neither shield nor spear',null),
    p('kay','Announces a challenge to the kitchen youth and follows with spear and horse.','Sir Kay made him ready',null),
    p('launcelot','Advises Kay to remain home.','Sir Launcelot and Sir Gawaine','carlion-gareth-next-pentecost-court'),
    p('gawaine','Joins the advice against Kay’s pursuit.','Sir Gawaine','carlion-gareth-next-pentecost-court'),
    g('gareth-curious-departure-followers','Goes after the richly equipped youth to watch.','there went many after',null),
  ],'The equipment’s lack of shield and spear is explicit despite the rich delivery. Gawaine has no stated departure here; Launcelot is physically at the later roadside encounter but his exact intervening ride is compressed.'],
  ['Kay challenges Beaumains','direct',[
    p('gareth','Catches Linet, recognizes Kay and rebukes his ungentle conduct.','said Beaumains','gareth-kay-roadside-encounter'),
    p('kay','Catches up and challenges the youth to recognize his superior.','know ye not me?', 'gareth-kay-roadside-encounter'),
    p('linet','Is overtaken immediately before Kay arrives.','Beaumains overtook the damosel','gareth-kay-roadside-encounter'),
  ],'Kay’s utterance begins with the name Beaumains; it is not the youth speaking twice. The familiar steward is identified, but the youth’s own true name remains secret.'],
  ['Kay wounded and unhorsed','direct',[
    p('kay','Charges and suffers a penetrating side wound, falling as if dead.','Sir Kay fell down as he had been dead','gareth-kay-roadside-encounter'),
    p('gareth','Parries the spear with his sword, wounds Kay and takes his shield and spear before riding on.','took Sir Kay’s shield and his spear',null),
  ],'Kay is alive and later heals. The youth keeps his own mount; he acquires Kay’s shield and spear, not the horse in this action. Side is unspecified.'],
  ['The dwarf takes Kay’s horse','direct',[
    p('launcelot','Witnesses the encounter and gear-taking.','All that saw Sir Launcelot','gareth-kay-roadside-encounter'),
    p('linet','Also sees what happened despite her later contrary account.','so did the damosel','gareth-kay-roadside-encounter'),
    p('gareth','Orders the dwarf onto Kay’s fallen riderless mount.','he bad his dwarf start','gareth-kay-roadside-encounter'),
    p('gareth-dwarf','Mounts Kay’s horse as instructed.','so he did','gareth-kay-roadside-encounter'),
  ],'The pronoun he is Beaumains directing his own dwarf, not Launcelot acquiring a new dwarf servant. The saved horse’s custody changes to the dwarf without its owner’s consent being narrated.'],
  ['The joust with Launcelot','direct',[
    p('gareth','Challenges Launcelot and is badly bruised in the mutual fall.','sore were they bruised','gareth-launcelot-trial-place'),
    p('launcelot','Falls in the joust, then rises and helps the youth free of his mount.','helped him from his horse','gareth-launcelot-trial-place'),
  ],'Both survive. No horse deaths are stated and the encounter is not itself the requested knighting.'],
  ['The trial on foot','direct',[
    p('gareth','Throws aside the captured shield and tests Launcelot by an hour’s hard sword fighting.','Beaumains threw his shield from him','gareth-launcelot-trial-place'),
    p('launcelot','Marvels at the unknighted fighter’s strength and proposes stopping their slight quarrel.','said, Beaumains, fight not so sore','gareth-launcelot-trial-place'),
  ],'The boar and giant comparisons are figurative. The discarded shield is not stated broken; its later use to carry Kay needs an unreported retrieval rather than an invented duplicate.'],
]},{book:7,chapter:5,scenes:[
  ['Launcelot commends the young fighter','direct',[
    p('launcelot','Affirms the youth can stand against earthly knights based on the trial.','said Sir Launcelot','gareth-launcelot-trial-place'),
    p('gareth','Asks reassurance that he can become a proven knight.','said Beaumains','gareth-launcelot-trial-place'),
  ],'This is encouragement before dubbing, not a ceremony or an absolute invulnerability rule. The private conversation follows the halted trial.'],
  ['The private disclosure of Gareth’s name','direct',[
    p('gareth','Reveals he is Gareth, Gawaine’s full brother, only after securing secrecy.','my name is Gareth','gareth-launcelot-private-disclosure'),
    p('launcelot','Promises not to disclose the lineage until publicly known and hears the truth.','until it be openly known','gareth-launcelot-private-disclosure'),
  ],'This is the first authorized true-name disclosure in this story. Gawaine, Kay, Linet and the whole court do not automatically learn it. The youth remains outwardly Beaumains to them.'],
  ['Gareth made knight','direct',[
    p('launcelot','Actually gives Gareth the order of knighthood.','Sir Launcelot gave him the order','gareth-launcelot-trial-place'),
    p('gareth','Receives knighthood and asks leave to continue alone.','Sir Gareth prayed him','gareth-launcelot-trial-place'),
  ],'The state changes now, after the year’s service and mounted/foot trial. No Round Table admission is stated at this dubbing.'],
  ['Kay carried home and healed','summary',[
    p('launcelot','Returns to wounded Kay and has him carried home on his shield.','came to Sir Kay','carlion-gareth-next-pentecost-court'),
    p('kay','Is carried back and survives difficult healing from the side wound.','he was healed hard with the life','carlion-gareth-next-pentecost-court'),
    p('gawaine','Criticizes Kay’s treatment of the unknown youth without knowing the withheld birth.','Sir Gawaine and Sir Launcelot','carlion-gareth-next-pentecost-court'),
    g('kay-returned-court-mockers','Scorns the steward after his failed challenge.','all men scorned Sir Kay','carlion-gareth-next-pentecost-court'),
  ],'The recovery is explicit and compressed, not an instant roadside cure. The shield had been taken then dropped; its return to Kay’s conveyance is unreported. Launcelot keeps the private identity promise despite the general criticism.'],
  ['The messenger rebukes Beaumains','direct',[
    p('gareth','Catches the messenger and insists on completing the assigned adventure.','said Beaumains','gareth-linet-forest-road'),
    p('linet','Insults the youth and falsely says he killed Kay by cowardice.','thou killest','gareth-linet-forest-road'),
  ],'Her contrary account does not override the witnessed fight or Kay’s actual survival. She knows the nickname and kitchen role, not Gareth’s full lineage or necessarily the private dubbing yet.'],
  ['The fleeing servant’s appeal','direct',[
    p('gareth','Asks the fleeing man what is wrong.','said Beaumains','gareth-six-thieves-forest-road'),
    p('gareth-thieves-victim-servant','Reports six thieves holding his lord and fears a killing.','there came a man flying','gareth-six-thieves-forest-road'),
    p('linet','Travels with Gareth when the servant arrives.','as they rode in the wood','gareth-six-thieves-forest-road'),
  ],'The knight is an offstage living captive in the report, not already dead. The six thieves are not six of the later coloured-armour brothers.'],
  ['Three thieves slain at the captive','direct',[
    p('gareth','Follows the servant and kills the first three thieves with three strokes.','at the third stroke he slew the third thief','gareth-six-thieves-captive-place'),
    p('gareth-thieves-victim-servant','Leads the champion to his bound master.','they rode together','gareth-six-thieves-captive-place'),
    p('gareth-six-thieves-rescued-host','Remains bound while the rescue fight begins.','the knight bounden','gareth-six-thieves-captive-place'),
    ['gareth-thieves-first-three-dead','body','Is slain in the initial attack at the captive.','gareth-six-thieves-captive-place','struck one unto the death'],
    g('gareth-thieves-second-three','Flees after the first three comrades are killed.','the other three fled',null),
  ],'The six split into three dead and three fleeing. The bound knight lives; no ransom or injury to him is stated. The two groups must remain halves of one six-man set.'],
  ['The fleeing thieves overtaken','direct',[
    p('gareth','Pursues, kills the remaining three, then returns to untie the knight.','returned and unbound the knight','gareth-six-thieves-captive-place'),
    ['gareth-thieves-second-three','body','Is overtaken and slain after turning to attack.','gareth-thieves-pursuit-place','at the last he slew them'],
    p('gareth-six-thieves-rescued-host','Is actually freed after the pursuer returns.','unbound the knight','gareth-six-thieves-captive-place'),
  ],'All six thieves are now dead through two distinct encounters. The temporary pursuit endpoint differs from the released knight’s place; no seventh thief is introduced.'],
  ['The rescued knight offers a reward','direct',[
    p('gareth-six-thieves-rescued-host','Thanks the rescuer and offers a reward at his nearby castle.','the knight thanked him','gareth-six-thieves-captive-place'),
    p('gareth','Declines reward, mentions the day’s knighting and says he must follow the woman.','I was this day made knight','gareth-six-thieves-captive-place'),
  ],'The offered material reward is not accepted. The host learns who performed the dubbing, but no true-name disclosure is narrated.'],
  ['The messenger rejects his service','direct',[
    p('gareth','Returns to Linet after the rescue.','he came nigh her','gareth-linet-forest-road'),
    p('linet','Dismisses the witnessed success as luck and demands he leave.','all this deed that thou hast done is but mishapped thee','gareth-linet-forest-road'),
  ],'Her insults are not objective proof he remains an unknighted kitchen page or that the thieves survive. He continues despite her expressed wish for another escort.'],
  ['Lodging at the rescued knight’s castle','direct',[
    p('gareth-six-thieves-rescued-host','Invites the travellers to stay and seats Beaumains above Linet.','the same knight which was rescued','gareth-rescued-host-castle-hall'),
    p('linet','Accepts lodging as night approaches.','the damosel rode with him','gareth-rescued-host-castle-hall'),
    p('gareth','Receives honourable supper seating at his rescued host’s castle.','the knight sat Sir Beaumains afore the damosel','gareth-rescued-host-castle-hall'),
  ],'The house is an unnamed new host castle, not the duke’s court or a later coloured knight’s manor. The servant’s next role is not specified.'],
  ['The dispute over the supper seat','direct',[
    p('linet','Objects to being placed below the supposed kitchen servant.','said she, Sir knight, ye are uncourteous','gareth-rescued-host-castle-hall'),
    p('gareth-six-thieves-rescued-host','Moves Gareth to a sideboard and sits before him under pressure.','set him at a sideboard','gareth-rescued-host-castle-hall'),
    p('gareth','Accepts the changed seat and remains for the night’s rest.','all that night they had good cheer','gareth-rescued-host-castle-hall'),
  ],'Ranked seating changes within one hall, not a move to a new building or proof of actual low birth. The overnight hospitality remains despite the insult.'],
]},{book:7,chapter:6,scenes:[
  ['Departure for the forest passage','direct',[
    p('gareth','Leaves the host and refuses to turn back from the two passage guardians.','said Sir Beaumains','gareth-guarded-river-near-bank'),
    p('linet','Travels to the river and asks whether he will face the knights.','said the damosel','gareth-guarded-river-near-bank'),
    g('gareth-two-river-passage-guardians','Blocks the sole passage from the far side.','two knights on the farther side','gareth-guarded-river-far-bank'),
  ],'The morning departure precedes the river arrival. The two guardians are a new unnamed pair, not the six dead thieves or later named brothers.'],
  ['The river combat','direct',[
    p('gareth','Charges into the river, trades shattered spears and sword blows, then stuns the first guardian into the water.','he fell down in the water','gareth-guarded-river-water'),
    ['gareth-first-river-guardian','body','Drowns after the helm blow stuns him from the saddle.','gareth-guarded-river-water','there was he drowned'],
  ],'The death is specifically drowning after a combat blow, not the messenger’s later claim of a simple horse stumble. No horse drowning is separately stated.'],
  ['The second guardian on the bank','direct',[
    p('gareth','Reaches land, kills the second attacker and returns to urge Linet onward.','rode unto the damosel','gareth-guarded-river-linet-position'),
    ['gareth-second-river-guardian','body','Is slain by a helm-and-head cut down to the shoulders.','gareth-guarded-river-far-bank','clave his helm and his head down to the shoulders'],
    p('linet','Is rejoined by Gareth after the second encounter.','bad her ride forth','gareth-guarded-river-linet-position'),
  ],'The second attacks after the champion lands and breaks his spear. The narrative does not show a cowardly rear ambush; the messenger alleges that afterward. Her own crossing route is omitted.'],
  ['The messenger disputes his victories','direct',[
    p('linet','Recasts both killings as accidents or attacks from behind and again urges turning back.','the first knight his horse stumbled','gareth-post-river-road'),
    p('gareth','Rejects the insults as irrelevant to his undertaking and continues.','said Beaumains','gareth-post-river-road'),
  ],'Her claims conflict with the direct narration and must remain attributed. Two actual deaths are not reversed. Winning the lady is his stated aim, not an existing relationship with the besieged woman.'],
  ['The black clearing at evensong','direct',[
    p('gareth','Reaches the black clearing with Linet by evensong.','this Beaumains rode with that lady','gareth-black-knight-clearing'),
    p('linet','Continues scolding during the journey to the black gear display.','ever she chid him','gareth-black-knight-clearing'),
    ['black-knight-display-horse','animal','Waits covered in silk beside the black banner and arms.','gareth-black-knight-clearing','a great black horse covered with silk'],
  ],'The banner, shield, spear, hawthorn and stone are actual displayed objects. The Black Knight has not yet appeared and no name is revealed in this cut.'],
]},{book:7,chapter:7,scenes:[
  ['The knight in black harness','direct',[
    p('percard','Waits armed in black in the clearing.','the knight of the black land','gareth-black-knight-clearing'),
    p('linet','Urges flight while the black horse is unsaddled.','his horse was not saddled','gareth-black-knight-clearing'),
    p('gareth','Rejects the advice as an attempt to make him cowardly.','said Beaumains','gareth-black-knight-clearing'),
  ],'The name Percard is disclosed only by his brother in the next chapter. The initial horse-preparation detail is Linet’s observation; the later mounted course compresses saddling rather than requiring a magically different horse.'],
  ['The messenger disowns her champion','direct',[
    p('percard','Questions Linet and threatens to take the youth’s mount and gear after unhorsing him.','said the black knight','gareth-black-knight-clearing'),
    p('linet','Disowns the kitchen youth and asks the guardian to remove or kill him.','said the damosel','gareth-black-knight-clearing'),
    p('gareth','Is the present escort denigrated while the knight considers the challenge.','Why cometh he','gareth-black-knight-clearing'),
  ],'The threat is not confiscation already performed. Linet’s account of lucky victories is contested by the witnessed narration. Her wish to escape his escort does not disclose his private name or birth.'],
  ['The quarrel over horse and harness','direct',[
    p('gareth','Defends his equipment and asserts higher birth without giving his real name.','I am a gentleman born','gareth-black-knight-clearing'),
    p('percard','Demands the lady be yielded because he believes the youth lowborn.','said the Black Knight','gareth-black-knight-clearing'),
  ],'No actual transfer of woman or property occurs. The lineage assertion remains general to this audience and does not reveal Gareth as Gawaine’s brother.'],
  ['The Black Knight pierced by the spear','direct',[
    p('gareth','Pierces the knight through both sides, breaking his spear and leaving its fragment in the wound.','the truncheon left still in his side','gareth-black-knight-duel'),
    p('percard','Has his own spear shatter and suffers the penetrating wound.','through both his sides','gareth-black-knight-duel'),
  ],'The source does not assign a left/right side. He remains alive for the ensuing long sword fight, so the spear blow is not his instant death event.'],
  ['The Black Knight’s last combat','direct',[
    p('gareth','Receives serious wounds in another hour and a half of sword combat.','hurt Beaumains full sore','gareth-black-knight-duel'),
    ['percard','body','Falls from his horse in a swoon and dies after the prolonged fight.','gareth-black-knight-duel','and there he died'],
  ],'The swoon culminates in an explicit death, unlike Kay’s earlier apparently dead fall. Gareth’s surviving wounds do not disappear because he wins.'],
  ['The black horse and armour taken','direct',[
    p('gareth','Puts on the dead knight’s armour, takes his horse and rides after Linet.','armed him in his armour',null),
    ['black-knight-display-horse','animal','Passes into Gareth’s riding custody after its owner’s death.',null,'took his horse and rode'],
  ],'Actual equipment and mount substitution changes his visible identity. The former rich horse and armour’s final placement is not narrated; do not invent a servant returning them or assume both horses remain mounted under him.'],
  ['The messenger urges flight again','direct',[
    p('linet','Calls the killing luck and warns of a still stronger opponent.','When she saw him come nigh','gareth-after-black-knight-road'),
    p('gareth','Refuses to flee or abandon the undertaking despite acknowledging risk of death.','said Beaumains','gareth-after-black-knight-road'),
  ],'Her continuing kitchen insults are not objective descriptions of his current black gear. The threatened future killing is not a prophecy applied to his present state.'],
]},{book:7,chapter:8,scenes:[
  ['The Green Knight mistakes his brother’s armour','direct',[
    p('green-knight-gareth','Initially mistakes the black-clad rider for his brother, then names the dead Percard and threatens revenge.','his name was Sir Percard','gareth-green-knight-meeting'),
    p('linet','Explains that the youth killed the black knight, again calling it mischance.','this unhappy kitchen knave hath slain your brother','gareth-green-knight-meeting'),
    p('gareth','Asserts the killing was in knightly combat.','said Beaumains','gareth-green-knight-meeting'),
  ],'The dead black knight’s true name is revealed here; the current rider is Gareth in borrowed gear, not Percard returned alive. The Green Knight’s own personal name is not yet supplied.'],
  ['The horn and the two arming maidens','direct',[
    p('green-knight-gareth','Blows three horn notes, is armed by two maidens and takes a great horse and green gear.','the green knight rode unto an horn','green-knight-arming-thorn'),
    g('green-knight-two-arming-maidens','Comes at the signal and arms the knight.','two damosels and armed him','green-knight-arming-thorn'),
    ['green-knight-great-duel-horse','animal','Is taken as the mount for the coming encounter.','green-knight-arming-thorn','he took a great horse'],
  ],'The first approach horse and this explicitly taken great horse are not automatically identical. Three horn notes summon two women, not three challengers. No feast or knighting ceremony occurs.'],
  ['The green encounter on horseback','direct',[
    p('gareth','Breaks his spear and suffers further wounds in the mounted sword exchange.','either of them wounded other full ill','gareth-green-knight-duel'),
    p('green-knight-gareth','Shatters his spear and trades damaging sword blows.','brake their spears unto their hands','gareth-green-knight-duel'),
  ],'Both remain living. No explicit horse death is stated in this first exchange. Gareth’s earlier black-knight wounds remain part of his condition.'],
  ['The two knights fight on foot','direct',[
    p('gareth','Knocks the green horse sideways, then dismounts to continue on foot.','therewithal he alit','gareth-green-knight-duel'),
    p('green-knight-gareth','Comes off his fallen mount and fights on foot, bleeding heavily.','avoided his horse lightly','gareth-green-knight-duel'),
    p('linet','Approaches during the fight and shames the green knight for struggling with a supposed servant.','With that came the damosel','gareth-green-knight-duel'),
  ],'The horse falls but is not explicitly dead. Linet is physically present and her provocation motivates the next stronger blow; it is not a claim the combatants become literal champions of a different species.'],
  ['The black shield cleft','direct',[
    p('green-knight-gareth','Splits Gareth’s shield after being shamed.','clave his shield through','gareth-green-knight-duel'),
    p('gareth','Is dismayed at the broken shield, then knocks the opponent to his knees and pulls him prone.','his shield cloven asunder','gareth-green-knight-duel'),
  ],'The shield is actually broken and must not remain intact afterward without a supplied replacement. The Green Knight is felled, not killed.'],
  ['The Green Knight asks for mercy','direct',[
    p('green-knight-gareth','Yields and begs to be spared.','cried him mercy','gareth-green-knight-duel'),
    p('gareth','Unlaces the defeated man’s helm and conditions mercy on Linet’s request.','but if this damosel that came with me pray me','gareth-green-knight-duel'),
    p('linet','Refuses to beg on the knight’s behalf.','I will never pray thee','gareth-green-knight-duel'),
  ],'No actual beheading follows. The conditional threat matters: the knight’s own submission does not immediately bring unconditional release.'],
  ['The appeal to the messenger','direct',[
    p('green-knight-gareth','Offers forgiveness of his brother’s death and service of thirty retainers for his life.','thirty knights that hold of me','gareth-green-knight-duel'),
    p('linet','Forbids killing while scorning the proposed service to a kitchen youth.','Not so hardy','gareth-green-knight-duel'),
    p('gareth','Still insists the woman speak directly for the captive.','but if my damosel speak with me for thy life','gareth-green-knight-duel'),
  ],'Thirty retainers are promised, not yet physically arrayed here. Linet’s prohibition and refusal to plead are distinct, not a falsely described humble petition.'],
  ['The messenger’s command saves the knight','direct',[
    p('linet','Commands Gareth not to kill the yielded man.','slay him not','gareth-green-knight-duel'),
    p('gareth','Accepts the command as her saving request and releases the Green Knight.','I release thee quit','gareth-green-knight-duel'),
    p('green-knight-gareth','Is actually spared under the woman’s intervention.','his life shall be saved','gareth-green-knight-duel'),
  ],'The promised condition is fulfilled by Gareth’s interpretation of her command. The saved knight’s injuries remain; release is not a complete healing.'],
  ['Homage and the invitation to lodge','direct',[
    p('green-knight-gareth','Does homage with his sword and brings the travellers to his nearby manor.','did him homage with his sword','green-knight-gareth-manor'),
    p('gareth','Receives the homage and travels to the offered lodging.','they took their horses and rode','green-knight-gareth-manor'),
    p('linet','Accepts overnight help after admitting fear of the forest.','ye shall lodge with me this night','green-knight-gareth-manor'),
  ],'The manor arrival is actual. The Green Knight becomes Gareth’s man, not yet an enrolled Round Table knight or immediate subject personally yielding to Arthur. His resumed horse is not stated healed from a fatal injury.'],
]},{book:7,chapter:9,scenes:[
  ['Supper at a separate table','direct',[
    p('linet','Refuses the youth a place at her table and continues the insults.','would not suffer him to sit at her table','green-knight-gareth-manor-hall'),
    p('green-knight-gareth','Seats Gareth separately and defends his evident nobility and prowess.','said the green knight','green-knight-gareth-manor-hall'),
    p('gareth','Eats at the side table while the host defends him.','sat him at a side table','green-knight-gareth-manor-hall'),
  ],'The host infers royal birth from prowess but does not yet learn the true name or genealogy. His certainty is not a public disclosure satisfying Launcelot’s secrecy promise.'],
  ['Thirty knights keep watch','direct',[
    p('green-knight-gareth','Orders thirty knights secretly to guard the guest against treachery.','commanded thirty knights privily','green-knight-gareth-manor'),
    g('green-knight-thirty-retainers','Keeps protective watch through the night.','to keep him from all treason','green-knight-gareth-manor'),
    p('gareth','Rests under the protective watch.','to watch Beaumains','green-knight-gareth-manor'),
  ],'The watch protects the honoured guest, not imprisonment or preparation to betray him. The thirty are now physically present, unlike the earlier promise of their service.'],
  ['Mass and the forest escort','direct',[
    p('green-knight-gareth','Escorts the travellers after morning observance and repeats the service pledge.','the green knight conveyed them','green-knight-gareth-forest-escort'),
    p('gareth','Hears the host’s offer of ready service.','My lord Beaumains','green-knight-gareth-forest-escort'),
    p('linet','Travels with the escorted pair after breakfast.','they took their horses and rode','green-knight-gareth-forest-escort'),
    g('green-knight-thirty-retainers','Is explicitly offered as the present thirty ready for summons.','I and these thirty knights','green-knight-gareth-forest-escort'),
  ],'These confirms the service group’s presence. No campaign under Gareth has yet been ordered, and morning mass supplies no named officiant.'],
  ['The promise to yield to Arthur','direct',[
    p('gareth','Requires eventual surrender to Arthur when he calls on them.','when that I call upon you','green-knight-gareth-forest-escort'),
    p('green-knight-gareth','Promises readiness to comply when summoned.','said the green knight','green-knight-gareth-forest-escort'),
    p('linet','Mocks the idea of knights obeying the supposed kitchen youth.','said the damosel','green-knight-gareth-forest-escort'),
    g('green-knight-thirty-retainers','Is included in the conditional future court obligation.','and all your knights','green-knight-gareth-forest-escort'),
  ],'No present arrival at Arthur’s court or actual Round Table admission follows from this conditional oath. The entire group’s overlapping membership must not be counted twice as watch and retainers.'],
  ['The warning of the Pass Perilous','direct',[
    p('green-knight-gareth','Parts from the travelling pair after the escort.','departed the green knight',null),
    p('linet','Continues with Gareth, ordering him to abandon arms and flee the Pass Perilous.','Why followest thou me','gareth-pass-perilous-approach'),
    p('gareth','Refuses retreat and continues the undertaking.','said Beaumains','gareth-pass-perilous-approach'),
  ],'The compressed departed the green knight and the damosel wording is clarified by Linet immediately speaking to Gareth as they go on; no permanent abandonment of him is enacted. Wade, Launcelot, Tristram and Lamorak are comparison figures, not present companions. Her command to discard spear and shield is not obeyed in the text; the already cloven shield’s replacement remains unresolved.'],
]},{book:7,chapter:10,scenes:[
  ['The white tower and the tournament meadow','direct',[
    p('gareth','Reaches the white tower’s tournament meadow.','a knight armed at all points','white-tower-gareth-approach'),
    p('linet','Travels into view of the tower’s lord.','a damosel, a dwarf, and a knight','white-tower-gareth-approach'),
    p('gareth-dwarf','Is explicitly with the travelling pair again.','a dwarf','white-tower-gareth-approach'),
    p('red-white-tower-knight','Looks from his castle window at the arrivals.','the lord of the tower','white-tower-lord-window'),
    g('white-tower-pre-tournament-company','Gathers with scaffolds and tents for tomorrow’s contest.','many knights and squires','white-tower-tournament-meadow'),
  ],'The fifty shields are displayed objects, not fifty identified current people. The tournament is planned for tomorrow, not already the duel Gareth will fight now. The dwarf’s route since mounting Kay’s horse is unreported but his current presence is explicit.'],
  ['The tower’s lord arms in red','direct',[
    p('red-white-tower-knight','Arms and mounts in red equipment to joust with the passing errant.','all red, both his horse and his harness','white-tower-castle-court'),
  ],'This is the Red Knight of the White Tower, distinct from the Red Laundes besieger. Red trappings do not make Gareth change out of the black equipment he took from Percard.'],
  ['The third brother learns of Percard’s death','direct',[
    p('red-white-tower-knight','Mistakes the black rider for his brother and learns the truth.','he weened it had been his brother','white-tower-gareth-approach'),
    p('linet','Explains the black equipment’s origin and Green Knight’s defeat.','this horse and this harness was thy brother’s','white-tower-gareth-approach'),
    p('gareth','Is the armed youth identified only by Kay’s nickname.','Sir Kay named him Beaumains','white-tower-gareth-approach'),
  ],'Linet’s account correctly identifies the borrowed gear while still disparaging the champion’s birth. Percard remains dead and the Green Knight alive in submission. The current red lord’s own name comes later.'],
  ['The red encounter and the fall of both horses','direct',[
    p('gareth','Falls with his horse, then fights on foot for two hours.','the space of two hours','gareth-red-white-tower-duel'),
    p('red-white-tower-knight','Is also unhorsed and joins the sword exchange.','either of their horses fell','gareth-red-white-tower-duel'),
  ],'Horse falls are not stated deaths. The two-boar simile is imagery and no literal animals join the fight. The previously cloven shield is again used without a narrated replacement; retain the equipment gap.'],
  ['The messenger urges the Red Knight on','direct',[
    p('linet','Shames the host for being held by the kitchen youth.','she cried on high','gareth-red-white-tower-duel'),
    p('red-white-tower-knight','Doubles his strokes under the provocation.','the red knight waxed wroth','gareth-red-white-tower-duel'),
    p('gareth','Bleeds from serious wounds under the intensified attack.','hurt Beaumains wonderly sore','gareth-red-white-tower-duel'),
  ],'The new bleeding is actual and supplements the prior encounters’ wounds. It is not automatically resolved by taking a new shield or receiving mercy.'],
  ['The Red Knight yields','direct',[
    p('gareth','Fells the opponent and threatens to kill unless Linet requests mercy.','but if my damosel pray me','gareth-red-white-tower-duel'),
    p('red-white-tower-knight','Yields, forgives Percard’s death and offers fifty knights’ service.','with fifty knights with me','gareth-red-white-tower-duel'),
  ],'Fifty is the stated offer, not the later sixty guards normalized backward. The surrendered knight has not yet been killed and the retainers are not physically arrayed by the promise.'],
  ['The messenger commands mercy','direct',[
    p('linet','Commands that the surrendered knight be spared.','slay him not','gareth-red-white-tower-duel'),
    p('gareth','Spares him and tells him to thank the woman.','Stand up, and thank the damosel','gareth-red-white-tower-duel'),
    p('red-white-tower-knight','Is released from the threatened killing.','now of thy life','gareth-red-white-tower-duel'),
  ],'The command effects mercy without a falsely described begging speech from Linet. The new service relationship follows a living defeated opponent.'],
  ['The night in the white tower','direct',[
    p('red-white-tower-knight','Hosts the pair and orders sixty knights to protect Gareth overnight.','three score knights to watch Beaumains','white-tower-castle'),
    p('gareth','Receives lodging and protective watch while recovering from the fight.','there they had merry cheer','white-tower-castle'),
    p('linet','Continues the insults despite accepting the host’s hospitality.','the damosel spake many foul words','white-tower-castle'),
    g('red-white-tower-sixty-retainers','Keeps the guest safe from dishonour or treachery through the night.','that he should have no shame nor villainy','white-tower-castle'),
  ],'The guard is protection, not renewed captivity. The sixty differs from the fifty earlier offered; preserve both counts. No complete healing is declared during the night.'],
  ['The Red Knight’s pledge of service','direct',[
    p('red-white-tower-knight','Offers homage with sixty knights after morning mass and meal.','the red knight came before Beaumains','white-tower-castle'),
    p('gareth','Requires eventual surrender to Arthur at his summons.','when I call upon you','white-tower-castle'),
    g('red-white-tower-sixty-retainers','Appears with its lord for the fealty offer.','with his three score knights','white-tower-castle'),
  ],'The lord promises conditional readiness, not completed Arthurian knighthood or a journey to court now. The living group overlaps the sixty overnight guards rather than adding a second sixty.'],
  ['Beaumains and the messenger depart','summary',[
    p('gareth','Leaves the tower to continue the besieged lady’s rescue.','Sir Beaumains departed',null),
    p('linet','Departs with him while continuing to scold.','ever she rode chiding him',null),
  ],'Neither stays for the originally advertised next-day tournament. No new red horse or armour is given to Gareth; the red lord’s equipment remains his own.'],
]},{book:7,chapter:11,scenes:[
  ['Beaumains asks an end to the rebukes','direct',[
    p('gareth','Asks Linet to judge him only after a real defeat and welcomes a stronger challenge.','said Beaumains',null),
    p('linet','Warns a renowned knight will soon answer his confidence.','Well, said she',null),
  ],'The stronger opponent is anticipated, not physically present in this roadside exchange. The youth remains Beaumains to her, despite his private disclosure to Launcelot.'],
  ['The meadow before Persant’s city','direct',[
    p('gareth','Sees the rich city and meadow and asks to meet its lord.','said Beaumains','persant-city-tournament-meadow'),
    p('linet','Explains the lord’s five-hundred-armed-follower tournament custom.','said the damosel','persant-city-tournament-meadow'),
  ],'The meadow is a mile and a half before the city in the source. Five hundred is her description of the customary company, not a separately counted live roster in every tent.'],
  ['The pavilion of the colour of Inde','direct',[
    p('linet','Names Persant and points out the Inde-coloured pavilion and gear.','his name is Sir Persant of Inde','persant-city-tournament-meadow'),
    p('gareth','Resolves to face one opponent at a time rather than flee a large following.','said Beaumains','persant-city-tournament-meadow'),
    g('persant-inde-coloured-meadow-company','Is visible around the distinctive pavilion.','men and women, and horses trapped','persant-inde-pavilion-surroundings'),
  ],'Inde is the source’s colour and title wording; do not infer a modern nationality or ethnicity from the colour scheme. Persant is named but not yet personally riding into the field.'],
  ['The messenger counsels caution','direct',[
    p('linet','Acknowledges the youth’s bravery and worries about fatigue, injury and delay seven miles from the siege.','thy horse and thou have had great travail','persant-city-tournament-meadow'),
    p('gareth','Promises to finish the encounter by two hours after noon and reach the siege by daylight.','within two hours after noon','persant-city-tournament-meadow'),
  ],'These are plans and estimates, not a calendar that overrides the subsequent rest and overnight stay. Her comparison places the besieger above Persant in strength by reputation, not a verified multiplier.'],
  ['The messenger acknowledges his patience','direct',[
    p('linet','Recognizes the patience with her insults and infers noble birth.','O Jesu, marvel have I','persant-city-tournament-meadow'),
    p('gareth','Receives her first direct acknowledgment of his restraint.','ye be come of a noble blood','persant-city-tournament-meadow'),
  ],'She still lacks his name and family. Her belief that courtesy proves blood is her social inference, not an authorizing genealogy disclosure.'],
  ['Beaumains explains his trial','direct',[
    p('gareth','Says he used the insults to spur prowess and the kitchen year to test his friends.','all that I did it for to prove and assay my friends','persant-city-tournament-meadow'),
    p('linet','Hears that he had other means of sustenance and a purpose beyond hunger.','I let you wit, fair damosel','persant-city-tournament-meadow'),
  ],'He partly explains the strategy but still withholds the actual parentage. His claim of discharging anger on opponents is self-description, not an independently measured state for each earlier blow.'],
  ['The reconciliation','direct',[
    p('linet','Asks forgiveness for her previous words and conduct.','forgive me all that I have missaid','persant-city-tournament-meadow'),
    p('gareth','Forgives freely and is gladdened by her kind words.','With all my heart','persant-city-tournament-meadow'),
  ],'A real change from hostility to cooperative travel is explicit. It is not a new marriage or an admission that every earlier accusation was true.'],
]},{book:7,chapter:12,scenes:[
  ['Persant sends his challenge','direct',[
    p('persant-inde','Sends a war-or-peace enquiry, hears the answer and rides out prepared to fight.','Sir Persant of Inde had espied them','persant-gareth-duel-field'),
    p('persant-challenge-messenger','Carries the question and returns the ambiguous answer.','the messenger went again','persant-inde-pavilion'),
    p('gareth','Leaves the choice of peace or battle to the challenging lord.','said Beaumains','persant-gareth-duel-field'),
  ],'The messenger’s return, not just the initial proposal, is narrated. Linet travels with Gareth but does not deliver this exchange herself. The field and returned messenger’s pavilion remain separate.'],
  ['The charge and the death of both horses','direct',[
    p('gareth','Meets the charge, loses his horse and begins the sword fight.','lightly they avoided their horses','persant-gareth-duel-field'),
    p('persant-inde','Has his mount killed in the collision and fights on foot.','drew their swords','persant-gareth-duel-field'),
    ['black-knight-display-horse','body','Dies beneath Gareth in the collision after its capture from Percard.','persant-gareth-duel-field','both their horses fell dead'],
    ['persant-duel-horse','body','Dies alongside the black mount in the charge.','persant-gareth-duel-field','both their horses fell dead to the earth'],
  ],'Both horse deaths are explicit here, unlike the earlier falls. Each spear breaks in three pieces, not three spears or three additional horses. The next mount must be a genuine replacement rather than this animal healed.'],
  ['The long battle on foot','direct',[
    p('gareth','Trades wounds for more than two hours, pierces Persant’s side and finally unhelms him on the ground.','unlaced his helm to have slain him','persant-gareth-duel-field'),
    p('persant-inde','Suffers a side wound and is overthrown under the threatened killing.','smote him through the cost of the body','persant-gareth-duel-field'),
  ],'Cost means side, with no left/right specified. Both shields and hauberks are heavily damaged; the source has not explained replacement of Gareth’s previously cloven shield. Persant still lives to yield.'],
  ['Persant asks for mercy','direct',[
    p('persant-inde','Yields and thanks the intervening maiden and knight for mercy.','Sir Persant yielded him','persant-gareth-duel-field'),
    p('linet','Now willingly asks that the defeated noble knight be spared.','the damosel and prayed to save his life','persant-gareth-duel-field'),
    p('gareth','Accepts the plea and spares Persant.','it were pity this noble knight should die','persant-gareth-duel-field'),
  ],'Unlike her earlier reluctant commands, Linet now directly prays for mercy. No execution follows the unhelming, and the wounds are not declared healed.'],
  ['The names of the four brothers','direct',[
    p('persant-inde','Names Percard, Pertolepe and Perimones as his brothers and offers a hundred retainers’ service.','my brother the red knight, Sir Perimones','persant-gareth-duel-field'),
    p('gareth','Hears the family names and accepts the offered fealty context.','ye shall have homage and fealty of me','persant-gareth-duel-field'),
  ],'The Green Knight is explicitly Pertolepe, and the White Tower Red Knight Perimones. These role-to-name aliases need canonical mapping without creating new brothers. Percard is dead; the other three are alive. The hundred followers are an offered service group, not physically enumerated in this conversation.'],
  ['Rest and supper in the pavilion','direct',[
    p('gareth','Drinks, eats spices, rests until supper and returns to bed after the meal.','rest upon a bed until supper time','persant-inde-pavilion'),
    p('persant-inde','Hosts the wounded victor with food, wine and rest.','Sir Persant made him to rest','persant-inde-pavilion'),
    p('linet','Shares the party’s movement into the host’s pavilion.','they went unto Sir Persant’s pavilion','persant-inde-pavilion'),
  ],'The overnight stay supersedes the earlier proposed same-day arrival at the siege. Hospitality is actual but neither full healing nor a new mount delivery is yet stated.'],
  ['Persant commands his daughter','direct',[
    p('persant-inde','Orders his eighteen-year-old daughter to enter the guest’s bed and offer affection as a condition of paternal approval.','charged her and commanded her','persant-daughter-instruction-place'),
    p('persant-daughter','Receives the coercive paternal command concerning the sleeping guest.','eighteen year of age','persant-daughter-instruction-place'),
  ],'Her age is explicit. The order is not her freely initiated desire and not Gareth’s request for a sexual reward. The command is not yet performance of a sexual act.'],
  ['The daughter enters Beaumains’ bed','direct',[
    p('persant-daughter','Undresses and lies beside the knight because her father commanded it.','by the commandment of my father','persant-gareth-bedchamber'),
    p('gareth','Wakes and asks the woman’s identity and whether she is married.','then he awoke and saw her','persant-gareth-bedchamber'),
  ],'She identifies herself as Persant’s unmarried daughter. Neither her father’s order nor bed entry establishes informed mutual consent to sex; Gareth has not accepted the offer.'],
  ['Beaumains refuses the encounter','direct',[
    p('gareth','Refuses intercourse, asks her to leave and gives a kiss before parting.','and so he kissed her','persant-gareth-bedchamber'),
    p('persant-daughter','Explains she did not come of her own will.','I came not to you by mine own will','persant-gareth-bedchamber'),
  ],'The refusal and her lack of free initiative are explicit. A kiss occurs, but no intercourse, marriage or ongoing romantic relationship is narrated. His concern for Persant’s honour is his stated reasoning.'],
  ['The daughter reports to her father','direct',[
    p('persant-daughter','Leaves the bed and reports the outcome to her father.','came unto Sir Persant her father','persant-inde-pavilion'),
    p('persant-inde','Interprets the refusal as further evidence of noble blood.','said Sir Persant','persant-inde-pavilion'),
  ],'The daughter has actually left the guest. Persant still does not learn Gareth’s name or genealogy here; noble blood is his conclusion rather than a formal identity disclosure.'],
]},{book:7,chapter:13,scenes:[
  ['Mass and breakfast before departure','direct',[
    p('gareth','Hears mass, breakfasts and takes leave after the overnight stay.','Sir Beaumains heard mass','persant-inde-pavilion'),
    p('linet','Tells Persant she is guiding the knight to her sister’s siege at Castle Dangerous.','besiegeth my sister in the Castle Dangerous','persant-inde-pavilion'),
    p('persant-inde','Asks where the travellers are headed.','said Persant','persant-inde-pavilion'),
  ],'The sister relationship and Castle Dangerous destination are disclosed now, not known to Arthur at the original secretive appeal. Leave-taking is interrupted by this further conversation before the actual departure in VII.14.'],
  ['The siege and the sisters’ names','direct',[
    p('persant-inde','Recognizes the besieger and asks if the guide is Linet.','is not your name Linet','persant-inde-pavilion'),
    p('linet','Confirms her name and identifies her sister as Lionesse.','my sister’s name is Dame Lionesse','persant-inde-pavilion'),
    p('gareth','Is warned by the host about the merciless knight.','said he to Beaumains','persant-inde-pavilion'),
  ],'These are actual identity revelations in the group. Lionesse/Liones/Lionesse is one named besieged sister subject, not three women. Seven-men strength remains introduced as report, not a measured spell observed here.'],
  ['The reason for the long siege','direct',[
    p('persant-inde','Explains that the besieger delays nearly two years hoping for a renowned opponent.','said Sir Persant','persant-inde-pavilion'),
    p('gareth','Hears the rationale for the continued siege.','Now shall I tell you','persant-inde-pavilion'),
    p('linet','Hears the host’s explanation of her sister’s situation.','Now shall I tell you','persant-inde-pavilion'),
  ],'Launcelot, Tristram, Lamorak and Gawaine are possible desired opponents in the report, not current visitors. The besieger’s supposed ability to take the castle sooner is an attributed strategic account, not a separate actual capture.'],
  ['Linet requests a knighting','direct',[
    p('linet','Asks Persant to knight the champion before the siege duel.','the damosel Linet','persant-inde-pavilion'),
    p('persant-inde','Offers the order if the young man will accept it.','said Sir Persant','persant-inde-pavilion'),
    p('gareth','Explains that Launcelot has already made him knight.','Sir Launcelot made me knight','persant-inde-pavilion'),
  ],'Linet learns the completed dubbing now if she did not before. There is no second knighting by Persant, and no physical Launcelot arrival.'],
  ['The knights of greatest renown','direct',[
    p('persant-inde','Praises Launcelot and lists leading knights before predicting Gareth could rank fourth.','said Sir Persant','persant-inde-pavilion'),
    p('gareth','Receives the encouragement about matching the Red Laundes knight.','God speed you well','persant-inde-pavilion'),
  ],'Every named great knight in the list is absent. The three/four ranking language remains the source’s rhetoric, not an invented missing present champion. Sasere/Safere and other variants require later canonical mapping.'],
  ['Gareth entrusts his lineage to Persant and Linet','direct',[
    p('gareth','Discloses his name, Lot and Margawse parentage and full brothers under a new secrecy condition.','my name is Gareth of Orkney','persant-inde-pavilion'),
    p('persant-inde','Promises not to reveal Gareth until permitted.','said they both','persant-inde-pavilion'),
    p('linet','Also vows to keep the real identity private.','We will not discover you','persant-inde-pavilion'),
  ],'Arthur and Gawaine explicitly still do not know. The youngest claim concerns the named full brothers and does not erase the separately conceived half-brother Mordred. The new disclosure is to these two listeners, not automatically to all five hundred followers.'],
]},{book:7,chapter:14,scenes:[
  ['The dwarf reports to Liones','direct',[
    p('gareth-dwarf','Reaches the besieged lady and reports her sister’s approach with an Orkney king’s son.','by the dwarf','castle-dangerous-liones-chamber'),
    p('liones','Asks about the rescuer’s appearance, parentage and knighting.','said the lady','castle-dangerous-liones-chamber'),
  ],'The dwarf discloses royal origin and Launcelot’s dubbing but expressly withholds the name. His journey through the siege and exact entry means are omitted; do not invent an escort battle. Liones is the sister named Lionesse in the prior conversation.'],
  ['The battles recounted and the passage knights named','direct',[
    p('gareth-dwarf','Recounts the victories, Kay’s near-death fall and the equal Launcelot trial.','the dwarf said','castle-dangerous-liones-chamber'),
    p('liones','Names the dead passage brothers Gherard de Breuse and Arnold de Breuse.','Sir Arnold de Breuse','castle-dangerous-liones-chamber'),
  ],'The names identify the earlier two river victims, but the source does not map which drowned versus which died on the bank. Gherard is not automatically the Welsh knight killed in the Roman foraging battle. Kay is described near dead here, agreeing with his actual survival, unlike Linet’s earlier assertion that he was killed. All combatants are reported offstage.'],
  ['Provision for the hermitage','direct',[
    p('liones','Entrusts food, wine and vessels to the dwarf for the nearby hermitage and sends encouragement.','a cup of gold here I deliver thee','castle-dangerous-liones-chamber'),
    p('gareth-dwarf','Receives the gold cup and commission to deliver provisions through the hermit.','put it in the hermit’s hands','castle-dangerous-liones-chamber'),
  ],'Two silver flagons with the source’s two-gallon capacity wording and a gold cup are actual dispatch objects, not a permanent personal gift of all the vessels to Gareth. Delivery to the hermit is ordered here; the route and transfer are compressed before the meal. The besieger is rejected for violence, not because she secretly welcomes his siege.'],
  ['The dwarf brings Liones’ message','direct',[
    p('gareth-dwarf','Returns to Persant and delivers the message to the travellers.','came to Sir Persant','persant-inde-pavilion'),
    p('gareth','Receives the news and leaves with the offered escort.','found the damosel Linet and Sir Beaumains',null),
    p('linet','Hears her sister’s message and departs with Gareth.','the damosel Linet',null),
    p('persant-inde','Takes an ambling hackney to escort them partway, then parts.','took an ambling hackney',null),
  ],'The new hackney is distinct from Persant’s dead duel horse. Gareth’s later actual riding also requires a replacement mount, but no specific giver or handoff is stated. The original black horse must remain dead. This message sequence overlaps the preceding farewell conversation rather than demanding a second identical day.'],
  ['The meal at the hermitage','direct',[
    p('gareth','Reaches the supplied hermitage and eats the provisioned meal.','they came to that hermitage','liones-provisioning-hermitage'),
    p('linet','Shares the venison, birds and wine.','ate the venison and the fowls baken','liones-provisioning-hermitage'),
    p('gareth-dwarf','Is with the travellers for the meal before taking the vessels back.','they drank the wine','liones-provisioning-hermitage'),
  ],'The following explicit return confirms the dwarf’s presence with the provisioned party. The hermit was the intended custodian, but the short meal clause supplies no personal speech or new named healer. Food and rest are not a statement that every wound is fully healed.'],
  ['The dwarf meets the besieger','direct',[
    p('gareth-dwarf','Returns with the vessels and meets the Red Laundes knight outside the castle.','the dwarf returned again with his vessel','castle-dangerous-red-siege-lines'),
    p('red-laundes-knight','Questions the dwarf and boasts he could face the four most renowned candidates.','the red knight of the red laundes','castle-dangerous-red-siege-lines'),
  ],'The dwarf reports the challenger is none of Launcelot, Tristram, Lamorak or Gawaine but a king’s son. Those four are absent comparison figures. The vessels travel back rather than permanently staying as Gareth’s possessions.'],
  ['The dwarf refuses to disclose the name','direct',[
    p('red-laundes-knight','Demands the name and threatens a shameful death for the challenger.','said the red knight of the red laundes','castle-dangerous-red-siege-lines'),
    p('gareth-dwarf','Withholds the true name, giving only Kay’s nickname and protesting the cruelty.','Sir Kay upon scorn named him Beaumains','castle-dangerous-red-siege-lines'),
  ],'Gareth’s name remains secret from this enemy. The predicted execution is a threat, not a future fact already fixed by narration. The besieger is distinct from the now-submitted Perimones.'],
]},{book:7,chapter:15,scenes:[
  ['The morning departure from the hermitage','summary',[
    p('gareth','Rests the night, hears mass, breakfasts and rides on toward the siege.','all night lay in the hermitage',null),
    p('linet','Leaves the hermitage with Gareth after the morning observance.','the damosel Linet heard their mass',null),
  ],'The dwarf remains in the separate siege-side storyline at this transition. Their current horses are actual supplied mounts, but Gareth’s replacement after Persant’s collision still has no narrated source or gift ceremony.'],
  ['The besieged castle and the hanged knights','direct',[
    p('gareth','Approaches the noisy coastal siege and sees near forty armoured knights hanged by the neck.','Sir Beaumains espied','castle-dangerous-hanged-knight-trees'),
    p('linet','Accompanies the approach past the displayed bodies.','when they came near the siege','castle-dangerous-hanged-knight-trees'),
    ['red-laundes-nearly-forty-executed-knights','body','Hangs with shields, swords and gilded spurs displayed.','castle-dangerous-hanged-knight-trees','nigh a forty knights'],
  ],'The bodies are actual witnessed victims, not merely warning images or living captives. Near forty is approximate; do not assign existing named knights to the corpses or change every figure into a different execution scene.'],
  ['Linet explains the executions','direct',[
    p('linet','Explains that defeated rescuers of her sister were executed without mercy.','said the damosel','castle-dangerous-hanged-knight-trees'),
    p('gareth','Rejects such a death and condemns the besieger’s custom.','said Beaumains','castle-dangerous-hanged-knight-trees'),
  ],'Her account supplies the bodies’ history after their physical discovery. Future similar death for Gareth remains a warning, not an actual injury or corpse state.'],
  ['The coastal walls and the sycamore horn','direct',[
    p('gareth','Rides to the double dykes, coastal walls and great challenge horn.','they rode to the dykes','castle-dangerous-sycamore-horn'),
    p('linet','Reaches the sycamore challenge place with the knight.','they rode','castle-dangerous-sycamore-horn'),
    g('castle-dangerous-siege-lords','Lodges near the walls amid the siege’s noise.','many great lords nigh the walls','castle-dangerous-siege-lines'),
    g('castle-dangerous-coastal-mariners','Works or calls among ships beating the coastal side.','mariners’ noise','castle-dangerous-sea-side-ships'),
  ],'Sea on one side, double dykes and the nearby sycamore are explicit spatial relationships for later mapping. The elephant-bone horn is an object, not a present elephant. The explanation of its challenge custom does not sound it yet.'],
  ['The warning against the morning challenge','direct',[
    p('linet','Urges delaying until noon because the besieger’s strength is rising around prime.','now it is about prime','castle-dangerous-sycamore-horn'),
    p('gareth','Insists on meeting the enemy at full strength rather than waiting.','I shall never fail him in his most might','castle-dangerous-sycamore-horn'),
  ],'Seven-men strength is again as men say, with actual morning timing stated. Gareth’s refusal is a choice before the horn, not a demonstrated immunity to the coming blows.'],
  ['The challenge sounds through the siege','direct',[
    p('gareth','Rides to the tree and blows the challenge loudly.','blew so the horn eagerly','castle-dangerous-sycamore-horn'),
    g('castle-dangerous-alerted-besieging-knights','Leaps from the tents at the sound.','knights out of their tents','castle-dangerous-siege-lines'),
    g('castle-dangerous-wall-window-watchers','Looks out from the castle at the sounded challenge.','looked over the walls and out at windows','castle-dangerous-walls-windows'),
  ],'Both siege and defenders hear the real horn. No second enemy ambush or exact spectator count is supplied. Linet’s current proximity is known from the preceding exchange but no new act is described for her here.'],
  ['The besieger rides into the vale','direct',[
    p('red-laundes-knight','Arms in blood-red gear and rides into the visible valley under the castle.','rode into a little vale under the castle','castle-dangerous-duel-vale'),
    g('red-laundes-two-arming-barons','Fastens the besieger’s spurs.','two barons set on his spurs','red-laundes-arming-pavilion'),
    p('red-laundes-helm-arming-earl','Buckles on the knight’s helmet.','an earl buckled his helm','red-laundes-arming-pavilion'),
    ['red-laundes-red-duel-steed','animal','Carries the knight out from the arming place.','castle-dangerous-duel-vale','a red steed'],
  ],'The two barons and earl remain at the arming place rather than riding as three extra combatants by assumption. The broad visibility from castle and siege matters; no named defender has been singled out yet.'],
]},{book:7,chapter:16,scenes:[
  ['Liones at the window','direct',[
    p('linet','Points out the besieger and her sister at the window.','said the damosel Linet','castle-dangerous-duel-vale'),
    p('gareth','Sees Liones for the first time and declares his desire to fight for her.','at yonder window','castle-dangerous-duel-vale'),
    p('liones','Returns the challenger’s visible attention with a formal curtsey and raised hands.','the Lady Liones made curtsey','castle-dangerous-liones-window'),
  ],'The distant exchange is actual, but declaring she shall be his lady expresses Gareth’s intention rather than a completed betrothal. The source’s bracketed their in the hands phrase remains retained, not silently emended. Window and field are different endpoints.'],
  ['The dispute over Liones’ favour','direct',[
    p('red-laundes-knight','Claims Liones as his lady and demands attention from the challenger.','Leave, sir knight, thy looking','castle-dangerous-duel-vale'),
    p('gareth','Rejects loving an unwilling woman and says he understands the siege is unwelcome.','she loveth none of thy fellowship','castle-dangerous-duel-vale'),
  ],'The rival’s claim is not a mutual relationship. Gareth’s reading of Liones’s welcome is his inference, while the narrator has already shown her rejection of the besieger. Neither speech physically transfers her to either man.'],
  ['The warning of the hanged knights','direct',[
    p('red-laundes-knight','Invokes the executed knights as a warning.','be ware by yonder knights','castle-dangerous-duel-vale'),
    p('gareth','Says the cruel spectacle strengthens rather than frightens him.','that shameful sight causeth me to have courage','castle-dangerous-duel-vale'),
  ],'The displayed dead already exist; the warning does not hang new victims. Their deaths remain the besieger’s admitted custom, not ordinary battlefield casualties.'],
  ['The two knights charge','direct',[
    p('gareth','Sends Linet aside, charges and falls stunned as tack breaks.','Sir Beaumains bade the damosel go from him','castle-dangerous-duel-vale'),
    p('red-laundes-knight','Meets the charge and also lies stunned after the violent fall.','they lay a great while sore astonied','castle-dangerous-duel-vale'),
    p('linet','Moves out of the immediate fighting line at Gareth’s request.','go from him','castle-dangerous-duel-spectator-edge'),
    g('castle-dangerous-duel-initial-onlookers','Mistakes the prolonged stunning for possible broken necks.','weened their necks had been broken','castle-dangerous-duel-viewing-positions'),
  ],'The broken necks are spectators’ fears, contradicted by both men rising. The source explicitly breaks breastpieces, girths and cruppers, not both horses’ backs or lives. Equipment damage must not be replaced by a fabricated horse death.'],
  ['The sword battle beneath the castle','direct',[
    p('gareth','Leaves his fallen mount and trades sword blows, reeling and losing armour pieces.','drew their swords and ran together','castle-dangerous-duel-vale'),
    p('red-laundes-knight','Recovers to the foot fight and damages the opponent’s gear.','hewed great pieces off their harness','castle-dangerous-duel-vale'),
  ],'Both are alive after the collision. The lion simile is figurative; shields and armour are now visibly cut apart rather than restored by the transition to foot combat.'],
]},{book:7,chapter:17,scenes:[
  ['The battle continues past noon','direct',[
    p('gareth','Fights beyond noon, rests breathless and bleeding, then resumes.','fought till it was past noon','castle-dangerous-duel-vale'),
    p('red-laundes-knight','Shares the exhausting repeated bouts and occasional falls.','lacked wind both','castle-dangerous-duel-vale'),
    g('castle-dangerous-pitying-duel-onlookers','Weeps for the exhausted combatants.','for the most part wept for pity','castle-dangerous-duel-viewing-positions'),
  ],'The accidental handling of each other’s swords is explicitly narrated during confusion; do not make a permanent sword ownership swap from these transient exchanges. No boars or rams physically enter the field.'],
  ['The armour hewn away','direct',[
    p('gareth','Endures until evensong with exposed areas where armour has been cut away.','men might see their naked sides','castle-dangerous-duel-vale'),
    p('red-laundes-knight','Uses experienced tactics while also protecting exposed places.','the red knight was a wily knight of war','castle-dangerous-duel-vale'),
  ],'The naked places are gaps in damaged combat gear, not a sexual or voluntary disrobing scene. Neither man is yet clearly victorious to the spectators.'],
  ['The rest upon the molehills','direct',[
    p('gareth','Agrees to rest on a molehill and unlaces his helm for air.','set them down upon two mole-hills','castle-dangerous-duel-rest-molehills'),
    p('red-laundes-knight','Also pauses and takes off the helmet’s fastenings.','either of them unlaced his helm','castle-dangerous-duel-rest-molehills'),
    p('gareth-siege-duel-page-role','Waits near Gareth to assist with armour when called.','either of their pages was fast by them','castle-dangerous-duel-rest-molehills'),
    p('red-laundes-siege-duel-page','Is available to help the besieger with harness.','to come when they called','castle-dangerous-duel-rest-molehills'),
  ],'Two attendant roles are explicit, one for each combatant. Gareth’s page could overlap his already known dwarf, but no identity is specified here; do not assert two separate servants as canonical fact. They stand by rather than fighting.'],
  ['Liones renews Gareth’s courage','direct',[
    p('gareth','Looks up unhelmed and regains heart from Liones’s encouraging countenance.','his heart waxed light and jolly','castle-dangerous-duel-rest-molehills'),
    p('liones','Shows encouragement from her window.','she made him such countenance','castle-dangerous-liones-window'),
    p('red-laundes-knight','Is called to resume the fight to the uttermost.','bad the red knight of the red laundes','castle-dangerous-duel-rest-molehills'),
  ],'Renewed spirits are not healed wounds or a magically repaired shield. The lady does not physically descend to the field.'],
  ['Gareth disarmed and struck down','direct',[
    p('red-laundes-knight','Strikes Gareth’s sword hand, knocks him down and pins him.','his sword fell out of his hand','castle-dangerous-duel-vale'),
    p('gareth','Loses his sword and falls beneath the enemy’s hold.','he fell grovelling to the earth','castle-dangerous-duel-vale'),
    g('gareth-red-laundes-withdrawing-pages','Withdraws from the line after the helmets are fastened.','their pages avoided','castle-dangerous-duel-spectator-edge'),
  ],'The hand blow disarms him but no severed finger or lost hand is stated. The pages’ paired group overlaps the two individual attendant roles, not two extra servants. Gareth remains alive beneath the opponent.'],
  ['Linet calls Gareth back to his feet','direct',[
    p('linet','Calls out that Liones is watching and weeping.','cried the maiden Linet','castle-dangerous-duel-spectator-edge'),
    p('gareth','Breaks free, rises, recovers his own sword and renews the attack.','leapt to his sword and gripped it','castle-dangerous-duel-vale'),
    p('red-laundes-knight','Faces the recovered opponent in the renewed bout.','unto the red knight','castle-dangerous-duel-vale'),
  ],'Liones’s tears are Linet’s current report rather than a new omniscient bedside scene. Gareth’s recovery is from the pin, not resurrection or complete medical healing.'],
  ['The Red Knight yields','direct',[
    p('gareth','Strikes away the opposing sword, fells the knight and unlaces his helm.','unlaced his helm to have slain him','castle-dangerous-duel-vale'),
    p('red-laundes-knight','Is disarmed and yields aloud for mercy.','I yield me to thy mercy','castle-dangerous-duel-vale'),
  ],'The red knight’s sword ends on the field. Actual surrender precedes Gareth’s deliberation about whether the executions permit mercy; no immediate beheading occurs.'],
  ['Gareth recalls the executions','direct',[
    p('gareth','Says he cannot honourably spare the man responsible for the hangings.','I may not with my worship save thy life','castle-dangerous-duel-vale'),
    p('red-laundes-knight','Hears the threatened refusal of mercy after yielding.','thou hast caused many full good knights to die','castle-dangerous-duel-vale'),
  ],'The earlier hanged men are recalled, not new victims at this instant. Gareth’s stated judgment changes after the explanation and intercession, not by erasing their deaths.'],
  ['The besieger explains his vow','direct',[
    p('red-laundes-knight','Claims a lady’s vengeance request caused the executions and states his own noon-increasing strength.','Sir, I loved once a lady','castle-dangerous-duel-vale'),
    p('gareth','Lets the surrendered man explain his motive.','Say on, said Sir Beaumains','castle-dangerous-duel-vale'),
  ],'The woman and her dead brother remain unnamed and absent. Either Launcelot or Gawaine allegedly killed him: that uncertainty is explicit and must not be resolved by guessing a known victim. Seven-men strength is now the knight’s own claim after earlier hearsay, not a measured game stat.'],
]},{book:7,chapter:18,scenes:[
  ['The lords petition for mercy','direct',[
    g('red-laundes-interceding-lords','Kneels and offers homage if Gareth accepts restitution rather than execution.','many earls, and barons, and noble knights','castle-dangerous-duel-vale'),
    p('gareth','Receives the plea and collective offer of service.','prayed that knight to save his life','castle-dangerous-duel-vale'),
    p('red-laundes-knight','Is the yielded prisoner whose life is sought.','take him to your prisoner','castle-dangerous-duel-vale'),
  ],'The lords explicitly acknowledge the deaths cannot be undone. Their reasoning is a plea for a settlement, not proof the murders were harmless or already legally forgiven by every bereaved party.'],
  ['The terms of release','direct',[
    p('gareth','Requires surrender and restitution to Liones, then requests for mercy from Launcelot and Gawaine.','go within the castle, and yield him there','castle-dangerous-duel-vale'),
    p('red-laundes-knight','Accepts the conditions and offers sureties.','all this will I do as ye command','castle-dangerous-duel-vale'),
    g('red-laundes-interceding-lords','Hears that mercy is granted for its request subject to the stated covenant.','Fair lords','castle-dangerous-duel-vale'),
  ],'Gareth’s reduction of blame because of the woman’s request is his expressed judgment, not an independent moral exoneration. Liones has not yet received or accepted the submission, and Arthur’s court is still a future destination.'],
  ['Homage and the treatment of wounds','direct',[
    p('red-laundes-knight','Does homage after the agreement is secured.','he made his homage and fealty','castle-dangerous-duel-vale'),
    g('red-laundes-interceding-lords','Joins the homage and fealty.','all those earls and barons with him','castle-dangerous-duel-vale'),
    p('gareth','Receives homage and Linet’s wound care.','came to Sir Beaumains','castle-dangerous-duel-vale'),
    p('linet','Unarms both men, examines the wounds and stops the bleeding.','stinted his blood','castle-dangerous-duel-vale'),
  ],'Bleeding control and examination are actual for both, but immediate full healing is not stated. Linet is the named caregiver, not an invented surgeon or a magical object healing the wounds.'],
  ['Ten days in the tents','summary',[
    p('gareth','Stays ten days in the tents with every offered service from the defeated lord’s household.','sojourned ten days in their tents','castle-dangerous-recovery-tents'),
    p('red-laundes-knight','Orders his servants and lords to attend the wounded victor.','made his lords and servants','castle-dangerous-recovery-tents'),
    g('red-laundes-recovery-attending-household','Provides the requested hospitality and help.','do all the pleasure that they might','castle-dangerous-recovery-tents'),
  ],'The convalescent stay is a real interval, not instant recovery at the surrender. The plural tents do not provide a named chamber plan or require all attendants to sleep with the knight.'],
  ['Liones accepts restitution','direct',[
    p('red-laundes-knight','Enters the castle and places himself in Liones’s grace.','yede unto the castle','castle-dangerous-liones-audience'),
    p('liones','Accepts him on sufficient sureties and obtains restoration for the harms.','she received him upon sufficient surety','castle-dangerous-liones-audience'),
  ],'Her actual acceptance and restitution occur after Gareth’s imposed condition. It is not a revived siege, betrothal to the besieger or declaration of romantic love. The individual compensation amounts are unspecified.'],
  ['The defeated knight’s report at Arthur’s court','direct',[
    p('red-laundes-knight','Reaches court, asks Launcelot and Gawaine for mercy and recounts the defeat.','departed unto the court of King Arthur','arthur-gareth-siege-news-court'),
    p('arthur','Marvels at the unnamed victor’s noble prowess.','said King Arthur','arthur-gareth-siege-news-court'),
    p('gawaine','Shares Arthur’s curiosity about the rescuer’s birth.','and Sir Gawaine','arthur-gareth-siege-news-court'),
    p('launcelot','Defends the victor’s noble origin without disclosing his name.','said Sir Launcelot','arthur-gareth-siege-news-court'),
  ],'The defeated lord is physically at court now after the completed castle submission. Arthur and Gawaine still do not identify Gareth as their kin. The besieger’s personal name remains unrevealed here.'],
  ['Launcelot keeps Gareth’s secret','direct',[
    p('arthur','Notices Launcelot knows more and asks about the young knight’s identity.','said King Arthur','arthur-gareth-siege-news-court'),
    p('launcelot','Acknowledges knowing but repeats the charge not to disclose without permission or public revelation.','said Launcelot','arthur-gareth-siege-news-court'),
  ],'The privacy boundary is explicitly sustained even after the public rescue report. Knowing a secret and speaking general praise do not reveal its content to every present person.'],
]},{book:7,chapter:19,scenes:[
  ['Beaumains asks to see Liones','direct',[
    p('gareth','Asks Linet for an audience, arms and rides to the rescued castle.','rode straight unto the castle','castle-dangerous-gate'),
    p('linet','Welcomes the wish to meet her sister.','I would fain ye saw her','castle-dangerous-recovery-tents'),
  ],'Gareth actually leaves the recovery setting, but Linet’s own onward movement is not specified. His desire for a meeting does not grant automatic entrance.'],
  ['The closed gate and Liones’ condition','direct',[
    p('gareth','Is denied entry and protests the requested further year of honour-seeking.','he found there many men armed','castle-dangerous-gate-outside'),
    g('castle-dangerous-gate-armed-defenders','Raises the drawbridge and closes the gate against the rescuer.','pulled up the drawbridge','castle-dangerous-gate-inside'),
    p('liones','Asks him to earn further renown for a year but promises fidelity and love.','Dame Liones','castle-dangerous-liones-window'),
  ],'The barrier separates the speakers. Gareth’s claim to have bought love with blood is his expectation, not ownership of Liones; she acknowledges service while setting a condition. Her love and fidelity pledge is explicit even as access is deferred.'],
  ['The dejected wandering and the poor man’s house','summary',[
    p('gareth','Wanders distressed until night, receives poor-man lodging and remains sleepless.','he was harboured all that night','gareth-dejected-poor-man-lodging'),
    p('gareth-poor-night-host','Gives the distressed traveller a night’s lodging.','a poor man’s house','gareth-dejected-poor-man-lodging'),
  ],'The host is an unnamed new person, not necessarily the earlier freed knight or any informing countryman. Grief and restlessness are not death or an enchanted malady established here.'],
  ['Sleep beside the broad water','direct',[
    p('gareth','Rides until underne, lies with his head on the shield and orders a watch.','laid his head upon the shield','gareth-broad-water-lodge'),
    p('gareth-dwarf','Receives the horse and the command to keep watch.','betook his horse to the dwarf','gareth-broad-water-lodge'),
  ],'The text combines an underne arrival with a command to watch all night; preserve the wording without inventing a missing day. The dwarf’s return from the castle-side errands is compressed but his current presence is explicit. The shield’s prior battle damage has no narrated repair.'],
  ['Liones commissions the dwarf’s abduction','direct',[
    p('liones','Orders her brother to take the dwarf secretly so she can force disclosure of Gareth’s identity.','take his dwarf','castle-dangerous-liones-council'),
    p('gringamore','Agrees to seize the attendant while the knight sleeps.','said Sir Gringamore','castle-dangerous-liones-council'),
  ],'Linet’s knowledge is cited as reason for questioning the dwarf, not a statement she freely broke her own secrecy oath. The two sisters’ journey to Gringamore’s castle is planned here, not yet witnessed. The dwarf is an absent human target, not an owned object to count as equipment.'],
  ['Gringamore finds the sleeping knight','direct',[
    p('gringamore','Searches through day and night and finds Gareth asleep beside the water.','found Sir Beaumains lying by a water','gareth-broad-water-lodge'),
    p('gareth','Sleeps with his head on the shield when the pursuer arrives.','his head upon his shield','gareth-broad-water-lodge'),
  ],'The source resumes the planned abduction and compresses search timing. Finding him sleeping does not mean the knight consented to the seizure.'],
  ['The dwarf carried away','direct',[
    p('gringamore','Seizes the attendant under his arm and rides toward his own castle in black gear.','plucked him fast under his arm',null),
    p('gareth-dwarf','Is carried away against his will and cries to his lord for help.','prayed him of help',null),
    p('gareth','Remains asleep as the stealthy seizure begins.','Sir Beaumains fast on sleep','gareth-broad-water-lodge'),
  ],'This black-clad knight is Gringamore, not Percard alive again or a fresh anonymous Black Knight. The cry and capture are actual, with destination still being approached.'],
  ['Gareth wakes to the dwarf’s cries','direct',[
    p('gareth','Wakes, leaps up and sees the captor ride out of sight with the dwarf.','awoke Sir Beaumains','gareth-broad-water-lodge'),
    p('gringamore','Escapes the waking knight’s immediate view.','rode out of his sight',null),
    p('gareth-dwarf','Is seen carried away as his lord wakes.','with the dwarf',null),
  ],'The capture is now known to Gareth by sight, but he does not yet know the captor’s name or Liones’s involvement. No failed on-foot chase or additional attacker is invented.'],
]},{book:7,chapter:20,scenes:[
  ['The pursuit through the mires','summary',[
    p('gareth','Arms and follows dangerously through marshes without knowing the route.','many times he was like to perish',null),
    ['gareth-post-persant-pursuit-horse','animal','Carries him through deep mire, at times plunging over its head.',null,'his horse and he plunged over the head'],
  ],'The danger does not actually drown either rider or mount. This is the replacement horse after the black mount’s confirmed death, with origin still unstated. No new servant guides this desperate pursuit.'],
  ['The countryman names Gringamore','direct',[
    p('gareth','Asks a countryman about the black rider carrying a distressed dwarf.','whom he saluted and asked','gringamore-pursuit-green-way'),
    p('gringamore-informing-countryman','Names Gringamore, gives the castle two miles away and warns against pursuing.','said the poor man','gringamore-pursuit-green-way'),
  ],'Gareth learns the name and destination here. This countryman is not necessarily the prior night’s poor host. The captive is reported elsewhere, not physically in their conversation.'],
  ['The dwarf questioned in the castle','direct',[
    p('gareth-dwarf','Under threat of indefinite detention, reveals Gareth’s name and royal family and asks release.','his name is Sir Gareth of Orkney','gringamore-castle-questioning-chamber'),
    p('liones','Threatens to keep the attendant prisoner until he answers.','thou shalt never escape this castle','gringamore-castle-questioning-chamber'),
    p('linet','Joins her sister’s questioning after the planned journey.','Dame Liones and Dame Linet','gringamore-castle-questioning-chamber'),
  ],'Liones learns the full name and kinship now through coerced testimony. Linet already knows from the secrecy exchange; her presence does not require inventing an earlier voluntary disclosure to her sister. Gringamore’s next reply confirms he is nearby but no separate current speech is given for him here.'],
  ['Dinner and Linet’s praise','direct',[
    p('gringamore','Dismisses the warning and proposes dinner.','said Sir Gringamore','gringamore-castle-dinner-hall'),
    p('liones','Receives the household’s welcome and her sister’s praise of Gareth.','the Lady Liones of the castle was there','gringamore-castle-dinner-hall'),
    p('linet','Tells her sister about Gareth’s patience under her insults.','said Linet unto her sister','gringamore-castle-dinner-hall'),
  ],'The dwarf’s release is not yet performed at the dinner. The sister’s praise confirms changing judgment but does not erase the earlier abuse or make every insult truthful.'],
  ['Gareth demands his dwarf at the gate','direct',[
    p('gareth','Arrives with drawn sword and demands the captive’s return.','Sir Gareth in at the gate','gringamore-castle-gate'),
    p('gringamore','Answers from a window by the now-known true name and initially refuses release.','looked out at a window','gringamore-castle-window'),
  ],'The name used by Gringamore signals his acquired knowledge, not proof Gareth authorized the abduction. No duel has begun. The two are separated by height and gate position.'],
  ['Liones asks her brother to relent','direct',[
    p('liones','Asks for the dwarf’s release, declares her love and wants to meet Gareth without being recognized.','I would that he wist what I were, but that I were another strange lady','gringamore-castle-dinner-hall'),
    p('gringamore','Agrees to obey his sister’s wishes now that he knows her intent.','said Sir Gringamore','gringamore-castle-dinner-hall'),
  ],'She admits she has obtained the desired information and no longer needs the captive. Her planned stranger role is deliberate concealment, not a new woman or an actual change in identity.'],
  ['Gringamore’s apology','direct',[
    p('gringamore','Comes down, asks mercy, promises return of the dwarf and offers hospitality.','he went down unto Sir Gareth','gringamore-castle-gate'),
    p('gareth','Insists on confirming that his attendant will be returned.','Shall I have my dwarf','gringamore-castle-gate'),
  ],'The apology and promise avoid a fight, but release itself is performed next. Gringamore’s explanation links his change to knowledge of lineage and deeds, not a demonstrated victory over Gareth.'],
  ['The dwarf restored and Gareth welcomed','direct',[
    p('gareth','Dismounts, greets his restored attendant and is led into the hall.','led him into the hall','gringamore-castle-hall'),
    p('gareth-dwarf','Is released and takes Gareth’s horse at the arrival.','his dwarf and took his horse','gringamore-castle-horse-place'),
    p('gringamore','Conducts the reconciled visitor by the hand.','took him by the hand','gringamore-castle-hall'),
    p('gringamore-wife','Is present in her own hall at the welcome.','where his own wife was','gringamore-castle-hall'),
  ],'The wife is a new explicitly named-by-role woman, distinct from Gringamore’s sisters Liones and Linet. The attendant and mount remain outside the immediate hall greeting rather than being left captive.'],
]},{book:7,chapter:21,scenes:[
  ['The princesslike lady welcomes Gareth','direct',[
    p('liones','Appears richly dressed and welcomes Gareth while concealing that she is the rescued lady.','Dame Liones arrayed like a princess','gringamore-castle-hall'),
    p('gareth','Falls further in love with the apparently different woman and cannot eat at supper.','would that the lady of the Castle Perilous were so fair','gringamore-castle-hall'),
  ],'The named woman is the same Liones, while Gareth mistakenly thinks she is different from the distant window lady. Princesslike dress does not reveal a new royal title or create another daughter. The emotional burning is not literal fire or a stated medical injury.'],
  ['The brother and sister confer privately','direct',[
    p('gringamore','Privately encourages his sister to keep the noble guest and offers hospitality.','called his sister Dame Lionesse into a chamber','gringamore-siblings-private-chamber'),
    p('liones','Acknowledges her obligation and his lineage but says she will test him further.','said Dame Liones','gringamore-siblings-private-chamber'),
  ],'Gareth is absent from the siblings’ private plans. Liones/Lionesse remains one person, not the host’s wife. The contemplated test has no described new enchantment.'],
  ['Gringamore offers his sister’s favour','direct',[
    p('gringamore','Assures Gareth of the sister’s reciprocal love, with her honour preserved, and invites a long stay.','this lady, my sister','gringamore-castle-guest-setting'),
    p('gareth','Accepts and says he intends to remain nearby for a year and expects Arthur’s men will find him.','said Sir Gareth','gringamore-castle-guest-setting'),
  ],'The brother conveys consent but does not perform a marriage or transfer the woman as property. Her own pledge follows. The intended year and future search are not elapsed time yet.'],
  ['The lovers pledge fidelity','direct',[
    p('gareth','Approaches Liones, kisses her and shares their declared affection.','kissed her many times','gringamore-lovers-meeting'),
    p('liones','Promises exclusive love for life.','she promised him her love certainly','gringamore-lovers-meeting'),
  ],'Mutual affection and kissing are actual. No intercourse or marriage is narrated here, and Gareth still has not been told the stranger and besieged lady are identical.'],
  ['Liones discloses her identity','direct',[
    p('liones','Reveals she is the rescued Lady of Castle Perilous and arranged the dwarf’s seizure.','the same lady that he did battle for','gringamore-lovers-meeting'),
    p('gareth','Learns the identity behind the disguise and the abduction plan.','told Sir Gareth all the truth','gringamore-lovers-meeting'),
  ],'Gareth’s mistaken two-woman belief is corrected now. Castle Perilous and the earlier Dangerous castle are identified through this same lady’s account; do not merge them with Chapel Perilous. Gringamore’s assent is reported, not a requirement he stands in this private disclosure.'],
]},{book:7,chapter:22,scenes:[
  ['The lovers plan a secret meeting','direct',[
    p('gareth','Renews the mutual pledge and agrees to a secret meeting before midnight.','they troth-plight each other','gringamore-lovers-meeting'),
    p('liones','Explains her inquiry and promises to visit his hall bed.','Dame Liones counselled Sir Gareth','gringamore-lovers-meeting'),
    p('linet','Is fetched before Gareth after his identity is disclosed.','let fetch tofore him Linet','gringamore-lovers-meeting'),
  ],'The planned intercourse has not occurred. Their youth and failed secrecy explain discovery without identifying an additional eavesdropper. Linet is actually brought into the meeting.'],
  ['Linet plans to prevent the encounter','direct',[
    p('linet','Arranges subtle interference to prevent her sister and Gareth consummating before marriage.','she let ordain by her subtle crafts'),
  ],'This is Linet’s intervention, not the lovers’ consent to being attacked. The arrangement does not establish a second magician or a current wedding.'],
  ['Gareth’s couch in the hall','direct',[
    p('gareth','Insists on sleeping in the hall and lies on the prepared feather bed.','there laid him down to sleep','gringamore-castle-hall'),
    g('gringamore-household-retiring-guests','Disperses after supper for the night.','every lord and lady should go unto his rest',null),
  ],'The general clearance does not place every named household member in the hall throughout the night. Couch preparation has no separately identified servant.'],
  ['Liones comes before midnight','direct',[
    p('liones','Comes wrapped in an ermine-furred mantle and lies beside Gareth.','laid her down beside Sir Gareth','gringamore-castle-hall'),
    p('gareth','Begins kissing the visitor in his bed.','he began to kiss her','gringamore-castle-hall'),
  ],'The narrative gives kissing and shared bed, not completed intercourse. The mantle belongs to her present attire.'],
  ['The armed intruder and the thigh wound','direct',[
    p('gareth','Leaps from bed with his sword and suffers a broad thigh wound severing veins and sinews.','cut a-two many veins and sinews','gringamore-castle-hall'),
    p('linet-restored-night-knight','Approaches with lights and a gysarme and thrusts into Gareth’s thigh.','he smote him with a foyne','gringamore-castle-hall'),
    p('liones','Remains beside the bed during the sudden attack.',{from:'Liones comes before midnight',text:'laid her down beside Sir Gareth',reason:'The attack immediately interrupts their bed meeting, with no departure before her ensuing cry.'},'gringamore-castle-hall'),
  ],'No side of the thigh is specified. The armed figure has a physical weapon and an actual wound effect, but the lights do not establish a cohort of torchbearers.'],
  ['The intruder beheaded and Gareth falls bleeding','direct',[
    p('gareth','Strikes down and beheads his attacker, then collapses on his bed from blood loss.','there he swooned and lay as he had been dead','gringamore-castle-hall'),
    ['linet-restored-night-knight','body','Lies beheaded after Gareth unlaces the helm.','gringamore-castle-hall','smote off his head from the body'],
    p('liones','Witnesses the immediate aftermath beside the bed.',{from:'The armed intruder and the thigh wound',text:'he smote him with a foyne',reason:'She has not left the interrupted bed encounter and cries for help immediately afterward.'},'gringamore-castle-hall'),
  ],'Gareth’s deathlike swoon is not death. The attacker is actually decapitated, with an explicit magical restoration still to follow; that restoration must not license reviving unrelated dead knights.'],
  ['Gringamore answers the cry','direct',[
    p('liones','Cries for help, denies assenting to the attack and helps staunch her intended husband’s blood.','Dame Liones cried aloud','gringamore-castle-hall'),
    p('gringamore','Comes down, denies involvement and joins the effort to stop bleeding.','came down','gringamore-castle-hall'),
    p('gareth','Receives the siblings’ attempt to staunch his severe wound.','they staunched his bleeding as well as they might','gringamore-castle-hall'),
  ],'The siblings deny causing this injury. Her declaration of a future husband does not perform a marriage, and the emergency treatment is not a complete cure.'],
  ['Linet restores the severed head','direct',[
    p('linet','Anoints and rejoins the severed head, then puts the risen knight in her chamber.','the damosel Linet put him in her chamber','gringamore-linet-chamber'),
    p('linet-restored-night-knight','Rises after the head is restored and is taken to Linet’s room.','the knight arose lightly up','gringamore-linet-chamber'),
    p('gringamore','Watches the restoration in the hall.','All this saw Sir Gringamore','gringamore-castle-hall'),
    p('liones','Sees her sister restore the attacker.','and Dame Liones','gringamore-castle-hall'),
    p('gareth','Recognizes the traveller Linet as the agent responsible.','and so did Sir Gareth','gringamore-castle-hall'),
  ],'This is an expressly narrated magical restoration, not a mistaken-death inference. The knight and Linet move into her chamber while the three witnesses remain at the hall scene.'],
  ['Linet avows her intervention','direct',[
    p('gareth','Reproaches Linet for her treatment of him.','said Sir Gareth, I weened'),
    p('linet','Avows responsibility and claims the interference protects their honour.','all that I have done I will avow'),
  ],'The exchange follows the chamber placement without narrating a return route, so its exact endpoint is not fixed. Her honour justification does not undo the bodily injury or establish consent.'],
  ['The tenth-night appointment','summary',[
    p('gareth','Recovers nearly, resumes games and dancing, and puts armour and sword by his bed for another meeting.','Sir Gareth was nigh whole','gringamore-castle-hall'),
    p('liones','Agrees to visit his bed on the tenth night after.','at the tenth night after','gringamore-castle-guest-setting'),
  ],'Near recovery is not a complete cure. The body specifies the tenth night; retain its difference from the next chapter heading’s next night. Weapons laid nearby remain Gareth’s, not gifts from his host.'],
]},{book:7,chapter:23,scenes:[
  ['The second interruption','direct',[
    p('liones','Returns as promised, spots the armed knight and helps Gareth put on armour.','through the good help of Dame Liones','gringamore-castle-hall'),
    p('gareth','Fights through the hall and reopens his old thigh wound.','his old wound brast again on bleeding','gringamore-castle-hall'),
    p('linet-restored-night-knight','Returns armed and fights the same wounded opponent.','an armed knight coming toward the bed','gringamore-castle-hall'),
  ],'This is the restored attacker, not an unrelated knight. The light is compared to twenty torches, with no twenty torchbearers supplied. The prior wound reopens rather than becoming a new unrelated injury.'],
  ['The head cut apart and thrown into the ditch','direct',[
    p('gareth','Beheads the attacker again, chops the head and throws its pieces into the ditch, weakening from blood loss.','he was so faint that unnethes he might stand','gringamore-castle-hall'),
    ['linet-restored-night-knight','body','Lies beheaded a second time, with the head fragmented and thrown out.','gringamore-castle-hall','he hewed the head in an hundred pieces'],
    p('liones','Remains with Gareth during the second encounter.',{from:'The second interruption',text:'through the good help of Dame Liones',reason:'She has just armed him in the hall and cries immediately after the combat, without a departure.'},'gringamore-castle-hall'),
  ],'The body remains in the hall; the head fragments are in the exterior ditch. One identity must not become a hundred dead people. His weakness is actual, not a new fatality.'],
  ['Gareth collapses from the reopened wound','direct',[
    p('gareth','Swoons on the floor and is awakened and relieved by Gringamore’s drink.','gave him a drink that relieved him wonderly well','gringamore-castle-hall'),
    p('liones','Cries out and grieves intensely over the collapse.','Dame Liones cried','gringamore-castle-hall'),
    p('gringamore','Answers the cry, wakes Gareth and supplies a relieving drink.','there he awaked Sir Gareth','gringamore-castle-hall'),
  ],'Deadly swoon and the lady’s behaviour as if dying do not establish either death. The drink relieves him without a stated complete healing.'],
  ['Linet gathers and restores the head','direct',[
    p('linet','Retrieves the fragments, anoints and rejoins them, and avows her intervention again.','set them together again','gringamore-castle-hall'),
    p('gareth','Rebukes Linet and has his bleeding staunched.','Sir Gareth staunched of his bleeding','gringamore-castle-hall'),
    p('linet-restored-night-knight','Has the fragmented head restored through Linet’s ointment.','she anointed them as she had done tofore','gringamore-castle-hall'),
    p('gringamore','Witnesses the renewed restoration.',{from:'Gareth collapses from the reopened wound',text:'there he awaked Sir Gareth',reason:'Linet comes before them all immediately after his bedside aid, without any dispersal.'},'gringamore-castle-hall'),
    p('liones','Remains among the witnesses after her distress.',{from:'Gareth collapses from the reopened wound',text:'Dame Liones cried',reason:'The same assembled household receives Linet before them all, with no departure.'},'gringamore-castle-hall'),
  ],'The restoration is explicitly as before, though standing and a return to Linet’s chamber are not repeated. Gareth’s blood is stopped, not his entire wound cured.'],
  ['The leeches’ warning','direct',[
    g('gareth-enchantment-wound-leeches','Say only those who caused the enchanted stroke can heal it completely.','the leeches said'),
  ],'No healer count, completed cure or precise consultation endpoint is supplied. The diagnosis does not physically summon Linet or prove Gareth’s attendance at the utterance.'],
  ['The three brothers yield at Pentecost','direct',[
    p('arthur','Receives the three defeated brothers and still wonders about Beaumains’s lineage.','I marvel what knight he is','carlion-gareth-next-pentecost-court'),
    p('green-knight-gareth','Yields with fifty knights and is named Pertolepe.','the Green Knight’s name was Pertolepe','carlion-gareth-next-pentecost-court'),
    p('red-white-tower-knight','Yields with sixty knights and is named Perimones.','the Red Knight’s name was Perimones','carlion-gareth-next-pentecost-court'),
    p('persant-inde','Yields with one hundred knights as the third brother.','the Blue Knight’s name was Sir Persant of Inde','carlion-gareth-next-pentecost-court'),
    g('green-knight-pentecost-fifty','Attends the Green Knight’s submission in a fifty-knight retinue.','the Green Knight with fifty knights','carlion-gareth-next-pentecost-court'),
    g('red-white-tower-sixty-retainers','Attends the Red Knight’s submission with sixty knights.','three score knights with him','carlion-gareth-next-pentecost-court'),
    g('persant-pentecost-hundred','Attends Persant’s submission with one hundred knights.','with an hundred knights','carlion-gareth-next-pentecost-court'),
  ],'The Green retinue now numbers fifty, rather than the earlier thirty promised: preserve both attestations without summing distinct historical counts. Gareth and the sisters remain at Gringamore’s castle, not at this ceremony. Arthur has not learned the true name.'],
  ['Ironside arrives before Carlion','direct',[
    p('launcelot','Announces the newly arrived lord and six hundred knights.','there came Sir Launcelot du Lake','carlion-gareth-next-pentecost-court'),
    p('arthur','Goes outside Carlion and receives the former foe.','the king went out of Carlion','carlion-outside-ironside-reception'),
    p('red-laundes-knight','Names himself Ironside and offers service after Gareth’s victory.','my name is Sir Ironside','carlion-outside-ironside-reception'),
    g('red-laundes-carlion-retinue','Accompanies the submitting lord, announced as six hundred and then offered as five hundred.','both I and these five hundred knights','carlion-outside-ironside-reception'),
  ],'The two counts refer to this retinue, not eleven hundred cumulative knights. Ironside is the existing siege opponent; this court report may overlap the earlier compressed submission narration. His thirty-winters boast is his claim. Launcelot’s subsequent outdoor presence is explicit next, without an invented route here.'],
  ['Arthur offers Ironside a changed allegiance','direct',[
    p('arthur','Offers Round Table honour conditional on ending the murderous custom.','then thou must be no more a murderer','carlion-outside-ironside-reception'),
    p('red-laundes-knight','Affirms his promise to Beaumains and asks to seek pardon from the two knights.','I have promised unto Sir Beaumains','carlion-outside-ironside-reception'),
    p('launcelot','Is explicitly before Ironside when Arthur invites the appeal.','They be here now','carlion-outside-ironside-reception'),
    p('gawaine','Stands present with Launcelot as an intended recipient of the apology.','afore thee','carlion-outside-ironside-reception'),
  ],'Membership is offered conditionally, not conferred now. Ironside’s past hostility and absent lady’s request are explanation, not a current murder or the lady’s physical presence.'],
  ['Ironside asks forgiveness','direct',[
    p('red-laundes-knight','Kneels and asks pardon for his former enmity.','he kneeled down','carlion-outside-ironside-reception'),
    p('launcelot','Receives the kneeling appeal.','unto Sir Launcelot','carlion-outside-ironside-reception'),
    p('gawaine','Receives the same appeal beside Launcelot.','to Sir Gawaine','carlion-outside-ironside-reception'),
    p('arthur','Remains at the reception during the appeal he has just invited.',{from:'Arthur offers Ironside a changed allegiance',text:'now may ye say to them what ye will',reason:'The kneeling appeal follows the king’s invitation immediately with no dismissal or departure.'},'carlion-outside-ironside-reception'),
  ],'Pardon is requested here; the answer comes in the next chapter. No search party departs yet.'],
]},{book:7,chapter:24,scenes:[
  ['Forgiveness and the search for Beaumains','direct',[
    p('launcelot','Grants pardon with Gawaine and asks where Beaumains can be found.','God forgive you, and we do','carlion-outside-ironside-reception'),
    p('gawaine','Joins the pardon and inquiry about the absent knight.','pray you that ye will tell us','carlion-outside-ironside-reception'),
    p('red-laundes-knight','Says he cannot locate the wandering victor and praises his deeds.','I cannot tell you','carlion-outside-ironside-reception'),
    p('persant-inde','Joins the praise of Beaumains at the reception.','Sir Persant and his brother said of Beaumains','carlion-outside-ironside-reception'),
    p('persant-praising-brother-role','Joins the praise, without specifying which surviving brother speaks.','and his brother said of Beaumains','carlion-outside-ironside-reception'),
    p('arthur','Continues attending the reception as forgiveness is granted.',{section:'book-7-chapter-23',from:'Ironside asks forgiveness',text:'he kneeled down',reason:'The reply directly continues the ceremony Arthur has convened and he addresses the same lords immediately afterward.'},'carlion-outside-ironside-reception'),
  ],'The singular brother role overlaps Pertolepe or Perimones; it is not a fifth brother or an extra person. Neither the praise nor the inquiry locates Gareth.'],
  ['The promise of Round Table fellowship','direct',[
    p('arthur','Promises simultaneous future admission when he meets Beaumains.','as soon as ever I meet with him','carlion-outside-ironside-reception'),
    p('persant-inde','Receives Arthur’s direct recognition of his reputation.','as to thee, Sir Persant of Inde','carlion-outside-ironside-reception'),
    p('red-laundes-knight','Receives the shared future offer to the submitted lords.','make you all upon one day knights','carlion-outside-ironside-reception'),
    p('green-knight-gareth','Is included among the submitted lords awaiting admission.','my fair lords','carlion-outside-ironside-reception'),
    p('red-white-tower-knight','Shares the prospective fellowship promised to the defeated lords.','I shall do you honour','carlion-outside-ironside-reception'),
  ],'The plural recipients are the four submitted lords, not the dead fourth colour brother Percard. Arthur’s praise of all three brothers is historical; this promise does not make Percard alive or admit anyone yet.'],
  ['Arthur learns of Percard’s death','direct',[
    p('arthur','Asks about the missing Black Knight and mourns the report of his death.','I hear not of the Black Knight','carlion-outside-ironside-reception'),
    p('green-knight-gareth','Reports that Beaumains killed his brother Percard with the spear.','Sir Beaumains slew him in a recounter','carlion-outside-ironside-reception'),
    g('carlion-percard-mourning-knights','Joins the king’s regret at hearing the news.','so said many knights','carlion-outside-ironside-reception'),
  ],'Arthur acquires this death report now. Percard’s body remains absent; prior warfare against the Round Table is retrospective background. The mourning group may overlap known attendees and is not an additive census.'],
  ['The passage of the Mortaise named','direct',[
    p('green-knight-gareth','Names the river and identifies which brother died in water and which on land.','said Pertolepe, the Green Knight, to the king','carlion-outside-ironside-reception'),
    p('arthur','Receives the named account of the two river deaths.','At a passage of the water of Mortaise','carlion-outside-ironside-reception'),
  ],'This resolves the earlier anonymous mapping: the elder Gherard le Breusse is the drowned first guardian, Arnold le Breusse the second killed on land. It is a report of prior deaths, with no corpses or Gareth physically present. The river’s name becomes available here.'],
]},{book:7,chapter:25,scenes:[
  ['The Queen of Orkney arrives at dinner','direct',[
    p('arthur','Presides at dinner when his sister arrives.','the king and they went to meat','carlion-gareth-next-pentecost-court'),
    p('morgawse','Arrives with a large company and receives her sons’ greeting.','the queen of Orkney','carlion-gareth-next-pentecost-court'),
    p('gawaine','Kneels to salute his mother and ask her blessing.','Sir Gawaine','carlion-gareth-next-pentecost-court'),
    p('agravaine','Rises and joins the kneeling greeting after the long separation.','Sir Agravaine','carlion-gareth-next-pentecost-court'),
    p('gaheris','Greets his mother with his two brothers.','and Gaheris arose','carlion-gareth-next-pentecost-court'),
    g('morgawse-carlion-arrival-company','Accompanies the queen with numerous ladies and knights.','ladies and knights a great number','carlion-gareth-next-pentecost-court'),
  ],'Fifteen years without seeing their mother is the source’s stated interval, not a calculated chronology correction. Gareth remains absent. The prior reception’s unenumerated diners need not become newly invented guests.'],
  ['Morgawse demands her son','direct',[
    p('morgawse','Identifies the kitchen youth as her son Gareth and rebukes his treatment.','Where have ye done my young son Sir Gareth','carlion-gareth-next-pentecost-court'),
    p('arthur','Admits he did not know the youth and wishes to find him.','Nor I, said the king','carlion-gareth-next-pentecost-court'),
    p('gawaine','Says he did not recognize his brother.','I knew him not','carlion-gareth-next-pentecost-court'),
    p('agravaine','Hears his mother rebuke all her sons present.','unto Sir Gawaine, and to all her sons','carlion-gareth-next-pentecost-court'),
    p('gaheris','Shares the rebuke addressed to the attending sons.','kept my son in the kitchen','carlion-gareth-next-pentecost-court'),
  ],'The court’s identity knowledge changes now. The absent Gareth is the subject of the accusation, not physically reunited yet. The sons here are those attending, not an implicit arrival by Mordred.'],
  ['Arthur explains the three gifts','direct',[
    p('arthur','Recounts the unknown youth’s three requests and explains the court’s mistaken class inference.','Fair sister, said King Arthur','carlion-gareth-next-pentecost-court'),
    p('morgawse','Receives the king’s account and his complaint that she gave no advance notice.','ye might have done me to wit of his coming','carlion-gareth-next-pentecost-court'),
  ],'The arrival attendants, Launcelot’s knighting and Linet’s earlier quest are retrospective, not restaged here. The court’s inference of low birth was false, and the supported arrival is described as though unable to walk, not a diagnosed disability.'],
  ['The equipment sent from Orkney','direct',[
    p('morgawse','Says she sent Gareth armed, mounted and supplied with money.','I sent him unto you right well armed and horsed','carlion-gareth-next-pentecost-court'),
    p('arthur','Says the court saw none of that equipment until the dwarf’s delivery at departure.','thereof saw we none','carlion-gareth-next-pentecost-court'),
  ],'These accounts explain separate knowledge of the original provision, not new equipment transfers at the dinner. The dwarf is absent from this conversation. No loss or theft between Orkney and court is invented.'],
  ['Morgawse considers Kay’s name','direct',[
    p('morgawse','Praises Gareth’s fidelity and considers Beaumains an unwittingly apt nickname.','named him more righteously than he weened','carlion-gareth-next-pentecost-court'),
    p('arthur','Receives his sister’s response.','Brother, said the queen','carlion-gareth-next-pentecost-court'),
  ],'The syntactic address Sir Kay does not separately narrate his arrival; the queen is considering his past mockery. Her if alive expresses uncertainty, not evidence of an actual death.'],
  ['Arthur promises a search','direct',[
    p('arthur','Promises that Gareth will be found if within the seven realms.','by the grace of God he shall be found','carlion-gareth-next-pentecost-court'),
    p('morgawse','Hears the reassurance concluding her complaint.',{from:'Morgawse considers Kay’s name',text:'Brother, said the queen',reason:'Arthur immediately answers the queen’s complaint in the same dinner exchange.'},'carlion-gareth-next-pentecost-court'),
  ],'This is an intention to search, not a successful discovery or a dispatched search party. The printed Sir in Arthur’s reply is retained without inventing a new male interlocutor.'],
]},{book:7,chapter:26,scenes:[
  ['The proposal to summon Liones','direct',[
    p('gawaine','Offers with his brothers to seek Gareth.','Sir Gawaine and his brethren','carlion-gareth-next-pentecost-court'),
    p('agravaine','Joins the brothers’ request for leave to search.','we will go and seek our brother','carlion-gareth-next-pentecost-court'),
    p('gaheris','Shares the proposed family search.','our brother','carlion-gareth-next-pentecost-court'),
    p('launcelot','Advises summoning Liones instead of sending the brothers out.','Nay, said Sir Launcelot','carlion-gareth-next-pentecost-court'),
    p('bawdwin-britain-governor','Joins the advice to send for the rescued lady.','Sir Baudwin of Britain','carlion-gareth-next-pentecost-court'),
    p('arthur','Approves the proposed messenger.','This is well said of you','carlion-gareth-next-pentecost-court'),
  ],'The brothers are the three just identified at dinner. Baudwin’s spelling is retained as a prospective Bawdwin alias, not another automatically created governor. Launcelot still does not voluntarily reveal Gareth’s location.'],
  ['The messenger reaches the Castle Perilous','direct',[
    p('arthur-liones-summoning-messenger','Travels to Castle Perilous and gives Liones the king’s summons.','the messenger sent forth','castle-dangerous-message-reception'),
    p('liones','Is fetched from her stay with her brother and Gareth and promises to follow.','she would come after in all goodly haste','castle-dangerous-message-reception'),
  ],'The source says she was sent for from where she stayed with Gringamore and Gareth. Their attendance at the messenger reception is not stated; she returns to them next. Castle Perilous here is her existing castle.'],
  ['Gareth devises the tournament announcement','direct',[
    p('liones','Brings the summons back and asks how to answer the king.','she told them all','gringamore-castle-council'),
    p('gareth','Asks her to conceal his location and proposes an Assumption tournament.','in no wise be ye aknowen where I am','gringamore-castle-council'),
    p('gringamore','Attends the returned sister’s report and planning.','to Sir Gringamore and to Sir Gareth','gringamore-castle-council'),
  ],'The proposed prize and married-winner alternative are plans, not an actual transfer of Liones, land, crown or falcon. Gareth says he knows his mother is at court, but no new informant is invented.'],
  ['Liones announces the Assumption tournament','direct',[
    p('liones','Conceals Gareth’s location and announces the tournament as a way to hear of him.','where Sir Gareth was she could not tell',null),
    p('arthur','Questions the visitor and approves the tournament proposal.','This is well advised',null),
    p('morgawse','Questions Liones about her missing son.','of the Queen of Orkney',null),
  ],'Her claimed ignorance is deliberate concealment of a known location, not a genuine loss of knowledge. The scene ends with her departure and ensuing preparation, so a single court endpoint would conceal her movement.'],
  ['The return to Gringamore’s island','direct',[
    p('liones','Returns to her brother’s island and tells the agreement with Arthur.','come to the Isle of Avilion','gringamore-castle-council'),
    p('gareth','Says he has never fully recovered and doubts his tournament fitness.','I was never thoroughly whole syne I was hurt','gringamore-castle-council'),
    p('gringamore','Is included in the report to the island household.','thereas her brother Sir Gringamore dwelt','gringamore-castle-council'),
  ],'Avilion is explicitly named for Gringamore’s island here. This does not automatically equate every later Avalon destination or the mainland castle with the island interior. Gareth confirms the wound remains unhealed.'],
  ['Linet heals Gareth’s wound','direct',[
    p('linet','Promises a cure and applies ointment and salve.','she laid an ointment and a salve to him','gringamore-castle-healing-setting'),
    p('gareth','Receives the effective treatment and becomes fully vigorous.','he was never so fresh nor so lusty','gringamore-castle-healing-setting'),
  ],'This is the explicit healing by the agent who caused the enchanted wound. Fifteen days is her promised limit, not a mandatory exact elapsed duration. Earlier partial recovery must not be mistaken for this cure.'],
  ['The summons to Gareth’s allies','direct',[
    p('linet','Advises summoning Persant and Ironside with their promised knights.','Then said the damosel Linet'),
    p('gareth','Receives the advice to summon the pledged allies.','Send you unto Sir Persant of Inde'),
  ],'The allies are absent intended recipients; the summons is carried out in the next passage. The advice compares forces without guaranteeing a numerical parity.'],
  ['The allies undertake the castle’s side','direct',[
    p('gareth','Receives the allies and warns of the strength of Arthur’s knights.','Ye have well done, said Sir Gareth','castle-dangerous-tournament-council'),
    p('liones','Hears the pledge from the returned Red Knight.','unto Dame Liones','castle-dangerous-tournament-council'),
    p('red-laundes-knight','Reports homage at court and undertakes the castle’s tournament side.','Also Sir Ironside said','castle-dangerous-tournament-council'),
    p('persant-inde','Agrees with Gareth’s call to recruit good knights.','That is well said, said Sir Persant','castle-dangerous-tournament-council'),
    g('gareth-summoned-tournament-allies','Assembles under the completed summons.','all knights were sent for unto the Castle Perilous','castle-dangerous-tournament-council'),
  ],'The first unqualified Red Knight speech may mean Perimones or Ironside, explicitly named in the following clause; no additional fifth Red Knight is created. The broad summoned cohort overlaps the named allies. Their court homage is a report, not a second present court ceremony.'],
  ['The tournament proclaimed abroad','summary',[],
    'The announcement circulates through the named countries with two months remaining. No individual herald, overseas spectator or actual marriage-prize winner is supplied. Castle Perilous is beside the Isle of Avilion, preserving the geographic distinction.'],
  ['The knights gathering for the castle','summary',[
    p('epinogrus','Joins the castle party as Northumberland’s king’s son.','Sir Epinogrus','castle-dangerous-tournament-gathering'),
    p('palamides','Joins the castle side as the Saracen brother.','Sir Palamides the Saracen','castle-dangerous-tournament-gathering'),
    p('safere','Attends with his brothers and is described as christened.','Sir Safere his brother','castle-dangerous-tournament-gathering'),
    p('segwarides','Joins his brothers on the castle side, also described as christened.','Sir Segwarides his brother','castle-dangerous-tournament-gathering'),
    p('malegrine','Enters the castle-side roster.','Sir Malegrine','castle-dangerous-tournament-gathering'),
    p('brian-des-isles','Attends the castle tournament faction.','Sir Brian de les Isles','castle-dangerous-tournament-gathering'),
    p('grummore-grummursum','Joins the castle side as a Scottish knight.','Sir Grummore Grummursum','castle-dangerous-tournament-gathering'),
    p('carados-dolorous-tower','Appears on the castle roster despite the earlier report of his killing.','Sir Carados of the dolorous tower','castle-dangerous-tournament-gathering'),
    p('turquine','Appears with Carados despite his earlier explicit death.','Sir Turquine his brother','castle-dangerous-tournament-gathering'),
    p('arnold-cornwall','Joins the tournament as Gauter’s Cornish brother.','Sir Arnold and Sir Gauter','castle-dangerous-tournament-gathering'),
    p('gauter-cornwall','Attends with Arnold as a Cornish knight.','two brethren, good knights of Cornwall','castle-dangerous-tournament-gathering'),
    p('tristram','Attends before his Round Table admission.','Sir Tristram de Liones','castle-dangerous-tournament-gathering'),
    p('dinadan','Is named in Tristram’s company with a seneschal description.','with him Sir Dinadan, the Seneschal','castle-dangerous-tournament-gathering'),
    p('sadok','Joins Tristram’s gathering party.','Sir Sadok','castle-dangerous-tournament-gathering'),
    p('liones','Receives the assembled knights.','the lady of the castle','castle-dangerous-tournament-gathering'),
    p('red-laundes-knight','Hosts the castle-side company with Liones.','with the red knight of the red laundes','castle-dangerous-tournament-gathering'),
    p('gareth','Keeps the appearance of an ordinary knight within the assembly.','as other mean knights','castle-dangerous-tournament-gathering'),
  ],'Carados and Turquine’s active returns are source continuity conflicts, not unexplained cures or replacement identities. Cornish Arnold is not the dead river guardian. Dinadan the Seneschal here and Dinas in the later joust remain a named-reading discrepancy for canonical review. Safere and Segwarides, not Palamides, are described as christened.'],
]},{book:7,chapter:27,scenes:[
  ['Arthur’s company arrives','summary',[
    ...[
      ['arthur','King Arthur'],['gawaine','Sir Gawaine'],['agravaine','Agravaine'],['gaheris','Gaheris'],
      ['uwaine-blanchemains','Sir Uwaine le Blanchemains'],['aglovale','Sir Aglovale'],['tor','Sir Tor'],['percivale','Sir Percivale de Galis'],['lamorak','Sir Lamorak de Galis'],
      ['launcelot','Sir Launcelot du Lake'],['lionel','Sir Lionel'],['ector-de-maris','Sir Ector de Maris'],['bors-younger','Sir Bors de Ganis'],['galihodin','Sir Galihodin'],['galihud','Sir Galihud'],
      ['dinadan','Sir Dinadan'],['la-cote-male-taile','Sir La Cote Male Taile'],['sagramore','Sir Sagramore'],['agwisance-ireland','King Agwisance'],['king-carados','King Carados'],['uriens','King Uriens'],
      ['bagdemagus','King Bagdemagus'],['meliaganus','Sir Meliaganus'],['galahault','Sir Galahault'],['brandiles','Sir Brandiles'],['uwaine-avoutres','Sir Uwaine les Avoutres'],
      ['kay','Sir Kay'],['bedivere','Sir Bedivere'],['meliot-logres','Sir Meliot de Logres'],['petipase-winchelsea','Sir Petipase of Winchelsea'],['godelake','Sir Godelake'],
    ].map(([id,q])=>p(id,`Arrives in Arthur’s tournament company as the named ${q}.`,q,'castle-dangerous-arthur-tournament-lodgings')),
    g('arthur-assumption-additional-company','Accompanies the named roster with further kin and Round Table knights.','more that cannot be rehearsed','castle-dangerous-arthur-tournament-lodgings'),
  ],'The later course explicitly identifies Agwisance as the Irish king and Carados as the Scottish king; the titles here are not counted as two extra rulers. Dinadan is listed on both sides in adjacent chapters, retained as a faction ambiguity rather than duplicated. Uwaine Blanchemains and Uwaine les Avoutres remain distinct source labels pending canonical decisions. Nephew and brother wording is not expanded into invented parentage.'],
  ['Provision for both tournament parties','summary',[
    p('liones','Arranges lodging and supplies for the castle party and purchasable provisions for Arthur’s side.','Dame Liones ordained great array','castle-dangerous-tournament-provisions'),
    g('arthur-assumption-harbingers','Comes ahead to arrange accommodation for the royal company.','there came the harbingers from King Arthur','castle-dangerous-arthur-tournament-lodgings'),
  ],'Provision arriving by land and water does not establish named ship crews or absent kings in the same storeroom. The two parties’ lodging arrangements remain distinct.'],
  ['Gareth asks that his identity remain secret','direct',[
    p('gareth','Asks the trusted company not to reveal his name or distinguish him publicly.','Sir Gareth prayed','castle-dangerous-tournament-council'),
    p('liones','Receives the request to maintain the disguise.','Dame Liones','castle-dangerous-tournament-council'),
    p('red-laundes-knight','Is asked to conceal the victor’s name.','the red knight of the red laundes','castle-dangerous-tournament-council'),
    p('persant-inde','Hears the secrecy request with a brother.','Sir Persant and his brother','castle-dangerous-tournament-council'),
    p('persant-secrecy-brother-role','Attends as Persant’s unspecified surviving brother.','and his brother','castle-dangerous-tournament-council'),
    p('gringamore','Is included among the confidants.','Sir Gringamore','castle-dangerous-tournament-council'),
  ],'The unnamed brother overlaps Pertolepe or Perimones and is not an extra man. This request follows an already shared private identity; it is not ignorance among the confidants.'],
  ['The loan of the changing ring','direct',[
    p('liones','Lends the colour-changing, blood-protecting ring and asks its return after the tournament.','let me have it again when the tournament is done','castle-dangerous-tournament-council'),
    p('gareth','Accepts the ring for concealment.','Gramercy, said Sir Gareth','castle-dangerous-tournament-council'),
  ],'Despite later give wording, the explicit requested return establishes a loan. Its claimed powers concern colours and blood loss, not physical invisibility or invulnerability to every injury.'],
  ['The bay courser, armour and sword','direct',[
    p('gringamore','Gives Gareth a bay courser, armour and a sword inherited from his father’s victory.','Sir Gringamore gave Sir Gareth','castle-dangerous-tournament-preparation'),
    p('gareth','Receives the new tournament equipment.','a noble sword','castle-dangerous-tournament-preparation'),
    ['gareth-gringamore-bay-courser','animal','Is given as a new tournament mount.','castle-dangerous-tournament-preparation','a bay courser'],
  ],'The sword’s former capture from a heathen tyrant is history, not the father or tyrant attending. The new horse must remain distinct from earlier mounts.'],
  ['The queens and the Assumption festivities','summary',[
    p('arthur','Has arrived two days before the Assumption festivities.','King Arthur was come two days','castle-dangerous-arthur-tournament-lodgings'),
    p('guenever','Arrives for the tournament festivities.','Queen Gwenever','castle-dangerous-arthur-tournament-lodgings'),
    p('morgawse','Arrives as Gareth’s mother with the queen.','the Queen of Orkney','castle-dangerous-arthur-tournament-lodgings'),
    g('assumption-tournament-musicians','Provides the assembled minstrelsy.','all minstrelsy that might be found','castle-dangerous-tournament-festivities'),
    g('assumption-tournament-heralds','Is commanded to sound trumpets toward the field after worship.','heralds with trumpets','castle-dangerous-tournament-field'),
  ],'The arrival, services and trumpet signal span preparation through feast day. No unnamed priest or exact musical roster is inferred.'],
  ['Epinogrus and Sagramore open the jousts','direct',[
    p('epinogrus','Rides from the castle and breaks his spear in the opening course.','Sir Epinogrus','castle-dangerous-tournament-field'),
    p('sagramore','Meets Epinogrus and also breaks his spear.','Sir Sagramore le Desirous','castle-dangerous-tournament-field'),
  ],'Broken spears do not imply either rider’s death or a fall not stated here.'],
  ['Palamides and Gawaine fall together','direct',[
    p('palamides','Falls with his horse in the collision with Gawaine.','Sir Palamides','castle-dangerous-tournament-field'),
    p('gawaine','Falls with his opponent and is rescued by his party.','both the good knights and their horses fell','castle-dangerous-tournament-field'),
    g('palamides-gawaine-rescuing-parties','Rescues the fallen knights on each side.','knights of either party rescued their knights','castle-dangerous-tournament-field'),
  ],'Neither riders nor horses are declared dead. The rescuers overlap the assembled parties and cannot be added as a separate full army.'],
  ['The encounters of the brothers','direct',[
    p('safere','Unhorses Agravaine in the brothers’ encounters.','Sir Safere smote down Agravaine','castle-dangerous-tournament-field'),
    p('agravaine','Is thrown by Safere.','Sir Agravaine with Sir Safere','castle-dangerous-tournament-field'),
    p('gaheris','Encounters Segwarides in the parallel course.','Sir Gaheris encountered with Sir Segwarides','castle-dangerous-tournament-field'),
    p('segwarides','Is named in the second course and the compressed final fall clause.','and Sir Segwarides, Sir Safere’s brother','castle-dangerous-tournament-field'),
  ],'The final clause omits a repeated verb and does not explicitly name its agent; preserve the wording without asserting Safere deliberately attacks his brother. No fatal outcome is supplied.'],
  ['Uwaine unhorses Malegrine','direct',[
    p('uwaine-blanchemains','Throws Malegrine heavily in the joust.','Sir Uwaine gave Sir Malegrine a fall','castle-dangerous-tournament-field'),
    p('malegrine','Falls so hard he almost breaks his neck.','almost broke his neck','castle-dangerous-tournament-field'),
  ],'Almost breaking the neck is not a broken neck or a death.'],
]},{book:7,chapter:28,scenes:[
  ['Brian and Grummore enter the jousts','direct',[
    p('brian-des-isles','Enters the castle-side encounter involving Aglovale.','Sir Brian de les Isles','castle-dangerous-tournament-field'),
    p('grummore-grummursum','Is unhorsed by Tor in the same phase.','Sir Tor smote down Sir Grummore Grummursum','castle-dangerous-tournament-field'),
    p('aglovale','Opposes the entering castle knights.','encountered with Sir Aglovale','castle-dangerous-tournament-field'),
    p('tor','Throws Grummore to the earth.','Sir Tor smote down','castle-dangerous-tournament-field'),
  ],'The compressed first sentence does not clearly pair both initial entrants with separate opponents; only Tor’s result is explicit.'],
  ['Carados and Turquine meet the brothers of Galis','direct',[
    p('carados-dolorous-tower','Breaks spears with Percivale despite his earlier reported death.','Sir Carados of the dolorous tower','castle-dangerous-tournament-field'),
    p('percivale','Meets Carados in a spear-breaking course.','Sir Percivale with Sir Carados','castle-dangerous-tournament-field'),
    p('turquine','Falls with Lamorak and is remounted despite the earlier fatal duel.','Sir Turquine with Sir Lamorak','castle-dangerous-tournament-field'),
    p('lamorak','Falls with Turquine and is rescued and remounted.','horsed them again','castle-dangerous-tournament-field'),
    g('turquine-lamorak-rescuing-parties','Rescues and remounts the two fallen opponents.','either parties rescued other','castle-dangerous-tournament-field'),
  ],'The active appearances contradict the earlier Carados report and Turquine death; retain the source discontinuity. Their horses fall but are not stated killed, and remounting does not revive a dead mount.'],
  ['Arnold and Gauter meet Brandiles and Kay','direct',[
    ...[['arnold-cornwall','Sir Arnold'],['gauter-cornwall','Sir Gauter'],['brandiles','Sir Brandiles'],['kay','Sir Kay']].map(([id,q])=>p(id,`Breaks a spear in the four-knight encounter as ${q}.`,q,'castle-dangerous-tournament-field')),
  ],'All four are actual entrants, with no fatal outcome. Cornish Arnold remains distinct from the dead river guardian.'],
  ['Tristram’s company takes the field','direct',[
    p('tristram','Throws Bedivere horse and man.','Sir Tristram with Sir Bedivere','castle-dangerous-tournament-field'),
    p('bedivere','Falls with his horse under Tristram’s blow.','Sir Bedivere was smitten to the earth','castle-dangerous-tournament-field'),
    p('sadok','Is overthrown in his course against Petipase.','Sir Sadok was overthrown','castle-dangerous-tournament-field'),
    p('petipase-winchelsea','Meets and overthrows Sadok.','Sir Sadok encountered with Sir Petipase','castle-dangerous-tournament-field'),
    p('dinas-seneschal','Is unhorsed by Uwaine les Avoutres.','Sir Dinas, the Seneschal','castle-dangerous-tournament-field'),
    p('uwaine-avoutres','Throws Dinas in the same phase.','Uwaine les Avoutres smote down Sir Dinas','castle-dangerous-tournament-field'),
  ],'Dinas here differs from the earlier Dinadan, the Seneschal reading; no silent textual correction is made. None of these falls states death.'],
  ['Persant and Pertolepe meet Launcelot and Lionel','direct',[
    p('persant-inde','Falls horse and man in the course with Launcelot.','he smote Sir Persant, horse and man','castle-dangerous-tournament-field'),
    p('launcelot','Unhorses Persant.','Sir Launcelot du Lake','castle-dangerous-tournament-field'),
    p('green-knight-gareth','Unhorses Lionel in the next course.','Sir Pertolepe, the Green Knight, smote down Sir Lionel','castle-dangerous-tournament-field'),
    p('lionel','Is thrown by Pertolepe.','brother to Sir Launcelot','castle-dangerous-tournament-field'),
    g('assumption-tournament-heralds','Records the contestants’ names and performance.','marked by noble heralds','castle-dangerous-tournament-field'),
  ],'Heralds are actual observers here. No fall establishes a death or creates another Green Knight.'],
  ['Perimones and Ector fall together','direct',[
    p('red-white-tower-knight','Falls with his mount in the collision.','Sir Perimones, the Red Knight','castle-dangerous-tournament-field'),
    p('ector-de-maris','Falls horse and man against Perimones.','Sir Ector de Maris','castle-dangerous-tournament-field'),
  ],'This Ector is de Maris, not Arthur’s foster father. Both falls leave survival uncontradicted.'],
  ['Ironside and Gareth enter the jousts','direct',[
    p('red-laundes-knight','Breaks spears and falls with Bors in the course.','the Red Knight and Sir Bors','castle-dangerous-tournament-field'),
    p('bors-younger','Falls with Ironside after the spears break.','their horses fell grovelling','castle-dangerous-tournament-field'),
    p('gareth','Remains mounted while Bleoberis’s spear breaks on him.','Sir Bleoberis brake his spear upon Sir Gareth','castle-dangerous-tournament-field'),
    p('bleoberis','Falls in his attack on Gareth.','Sir Bleoberis fell to the earth','castle-dangerous-tournament-field'),
  ],'Ironside is the Red Knight of this particular pair, not Perimones. Broken spears and fallen mounts are not deaths. Gareth’s identity remains publicly concealed.'],
  ['Gareth’s course with one spear','direct',[
    p('gareth','Unhorses the successive challengers without breaking his spear.','All these he bare down with one spear','castle-dangerous-tournament-field'),
    ...[['galihodin','Sir Galihodin'],['galihud','Sir Galihud'],['dinadan','Sir Dinadan'],['la-cote-male-taile','La Cote Male Taile'],['sagramore','Sir Sagramore le Desirous'],['dodinas-savage','Sir Dodinas le Savage']].map(([id,q])=>p(id,`Is thrown by Gareth in the successive courses as ${q}.`,q,'castle-dangerous-tournament-field')),
  ],'The named series is retained without inventing fatal injuries. Dinadan’s changing side is a source roster tension, not a duplicate man.'],
  ['The changing colours conceal the knight','direct',[
    p('agwisance-ireland','Watches the colour changes and cannot identify the rider.','King Agwisance of Ireland saw','castle-dangerous-tournament-field'),
    p('gareth','Rides courses in changing apparent colours under the borrowed ring’s effect.','at every course that he rode','castle-dangerous-tournament-field'),
  ],'The disguise affects recognition, not location or body identity. The colour changes do not create multiple contestants.'],
  ['Gareth unhorses the kings','direct',[
    p('gareth','Throws the four successive royal challengers.','Sir Gareth smote him from his horse','castle-dangerous-tournament-field'),
    p('agwisance-ireland','Loses horse and saddle in his fall.','Sir Agwisance, the King of Ireland','castle-dangerous-tournament-field'),
    p('king-carados','Falls horse and man as the Scottish king.','King Carados of Scotland','castle-dangerous-tournament-field'),
    p('uriens','Is likewise overthrown by Gareth.','King Uriens of the land of Gore','castle-dangerous-tournament-field'),
    p('bagdemagus','Falls with his mount in the final royal course.','Sir Bagdemagus','castle-dangerous-tournament-field'),
  ],'This clarifies the preceding roster’s Irish and Scottish title appositions. Carados the king is distinct from Carados of the Dolorous Tower. No royal death occurs.'],
  ['Meliganus and Galahault challenge Gareth','direct',[
    p('meliaganus','Breaks a spear upon Gareth.','Meliganus, brake a spear upon Sir Gareth','castle-dangerous-tournament-field'),
    p('galahault','Is struck on the left helm and saved from falling by his men.','had fallen down had not his men recovered him','castle-dangerous-tournament-field'),
    p('gareth','Meets both challengers and nearly unhorses the prince.','Sir Gareth smote him upon the left side','castle-dangerous-tournament-field'),
    g('galahault-tournament-rescuing-men','Supports the reeling prince to prevent his fall.','his men recovered him','castle-dangerous-tournament-field'),
  ],'Meliganus/Meliaganus are retained as the same Bagdemagus son’s spellings. The prince does not actually fall in this passage.'],
  ['Launcelot declines to oppose the unknown knight','direct',[
    p('arthur','Praises the unknown contestant and asks Launcelot to oppose him.','the king called unto him Sir Launcelot','castle-dangerous-tournament-field'),
    p('launcelot','Declines so the hard-working knight can keep the day’s honour.','this day he shall have the honour','castle-dangerous-tournament-field'),
  ],'Launcelot speculates about the contestant’s lady and purpose; this is not yet his explicit recognition. No joust between them occurs here, and the absent lady is not added as an interlocutor.'],
]},{book:7,chapter:29,scenes:[
  ['The sword tournament begins','direct',[
    p('lamorak','Fights strongly with Ironside in the sword phase.','betwixt Sir Lamorak and Sir Ironside','castle-dangerous-tournament-field'),
    p('red-laundes-knight','Engages Lamorak after the jousts.','the red knight of the red laundes','castle-dangerous-tournament-field'),
    p('palamides','Fights Bleoberis in a separate encounter.','betwixt Sir Palamides and Bleoberis','castle-dangerous-tournament-field'),
    p('bleoberis','Contests Palamides in the sword fighting.','there was a strong battle','castle-dangerous-tournament-field'),
    p('tristram','Pulls Gawaine from his horse.','he pulled Sir Gawaine from his horse','castle-dangerous-tournament-field'),
    p('gawaine','Spends a long interval on foot after being pulled down.','long upon foot, and defouled','castle-dangerous-tournament-field'),
  ],'This is a multi-pair melee, not one combined six-person duel. No deaths are stated. Previously fallen knights are active again without an invented complete medical cure.'],
  ['Carados and Turquine assail Launcelot','direct',[
    p('launcelot','Fights both brothers at once.','fought with them both','castle-dangerous-tournament-field'),
    p('turquine','Exchanges blows with Launcelot despite the prior killing.','he smote Sir Turquine, and he him','castle-dangerous-tournament-field'),
    p('carados-dolorous-tower','Joins his brother’s attack.','Sir Carados his brother','castle-dangerous-tournament-field'),
    g('launcelot-two-brothers-melee-onlookers','Watches Launcelot’s two-opponent defence.','all men wondered','castle-dangerous-tournament-field'),
  ],'Both brothers’ appearances retain the already recorded source conflict. These are not new identically named replacements.'],
  ['Gareth separates the three knights','direct',[
    p('gareth','Recognizes Launcelot, rides between the fighters and refuses to strike him.','hurtled them in-sunder','castle-dangerous-tournament-field'),
    p('launcelot','Infers from the favour that the rider may be Gareth.','deemed it should be the good knight Sir Gareth','castle-dangerous-tournament-field'),
    p('turquine','Is separated from the shared attack by Gareth’s intervention.',{from:'Carados and Turquine assail Launcelot',text:'he smote Sir Turquine, and he him',reason:'The next cut directly separates the same three combatants without a departure.'},'castle-dangerous-tournament-field'),
    p('carados-dolorous-tower','Is pushed apart from the two-opponent encounter.',{from:'Carados and Turquine assail Launcelot',text:'Sir Carados his brother',reason:'Gareth arrives into this exact continuing fight and separates its participants.'},'castle-dangerous-tournament-field'),
    ['gareth-gringamore-bay-courser','animal','Carries Gareth into the separating charge.','castle-dangerous-tournament-field','with his good horse'],
    g('gareth-separating-charge-onlookers','Can see the conspicuous rider moving through the field.','all the folk might well espy','castle-dangerous-tournament-field'),
  ],'Launcelot has a reasoned suspicion now, not an announced general disclosure. The horse is the tournament gift, with no intervening replacement narrated.'],
  ['Gareth unhelms Gawaine','direct',[
    p('gareth','Removes Gawaine’s helm and does likewise to several other Round Table knights.','he put off his helm','castle-dangerous-tournament-field'),
    p('gawaine','Loses his helm in the encounter with his unrecognized brother.','his brother Sir Gawaine','castle-dangerous-tournament-field'),
    g('gareth-five-or-six-unhelmed-knights','Is unhelmed in a further group of five or six.','five or six knights of the Round Table','castle-dangerous-tournament-field'),
    g('gareth-unhelming-praising-onlookers','Praises the contestant’s exertion.','all men said','castle-dangerous-tournament-field'),
  ],'Removing a helm is not beheading. The approximate count remains five or six, not an exact fabricated roster.'],
  ['Tristram asks the changing knight’s identity','direct',[
    p('tristram','Asks the allies and learns the rider’s true name and lineage.','his right name is Sir Gareth of Orkney','castle-dangerous-tournament-field'),
    p('red-laundes-knight','Identifies Gareth and explains the earlier victories.','said Sir Ironside','castle-dangerous-tournament-field'),
    p('persant-inde','Attends the inquiry and joins the assessment of the young knight.','Sir Persant of Inde','castle-dangerous-tournament-field'),
  ],'The confidants break the requested public secrecy to Tristram here. Gareth is observed elsewhere on the field, not an interlocutor in their conversation. His youth is not used to invent a numeric age.'],
  ['The allies ride to support Gareth','direct',[
    p('tristram','Rides with the allies to support Gareth.','Sir Tristram','castle-dangerous-tournament-field'),
    p('red-laundes-knight','Joins the support charge.','Sir Ironside','castle-dangerous-tournament-field'),
    p('persant-inde','Rides with a brother and the other allies.','Sir Persant','castle-dangerous-tournament-field'),
    p('persant-supporting-brother-role','Rides as Persant’s unspecified brother in support.','and his brother','castle-dangerous-tournament-field'),
    p('gareth','Receives the allies’ battlefield support.','for to help Sir Gareth','castle-dangerous-tournament-field'),
  ],'The unnamed brother overlaps a surviving named brother; it is not another knight added to the family. No individual victim of the many strokes is supplied.'],
  ['The dwarf holds the ring during Gareth’s drink','direct',[
    p('gareth','Removes the helm to drink, leaves the ring with his attendant and rides back to the field.','left his ring with his dwarf','castle-dangerous-tournament-field'),
    p('gareth-dwarf','Takes custody of Liones’s loaned ring and welcomes the likely recognition.','the dwarf was glad the ring was from him','castle-dangerous-tournament-field-edge'),
  ],'The attendant is a person entrusted with an object. The ring has not yet returned to Liones, and Gareth no longer wears its colour disguise or blood protection after the handoff.'],
  ['The knight in yellow arms','direct',[
    p('gareth','Re-enters visibly in yellow and continues removing helms and pulling down knights.','he was in yellow colours','castle-dangerous-tournament-field'),
    p('arthur','Recognizes the same rider by his hair but still marvels at his identity.','the king saw by his hair','castle-dangerous-tournament-field'),
    g('gareth-yellow-armour-onlookers','Sees the rider plainly after the ring is removed.','all folks saw him well and plainly','castle-dangerous-tournament-field'),
    g('gareth-yellow-armour-opponents','Loses helms or is pulled down by the now-visible contestant.','rased off helms and pulled down knights','castle-dangerous-tournament-field'),
  ],'Recognizing the same contestant is not yet the dwarf’s forthcoming explicit name announcement. The yellow appearance follows removal of the ring and does not create a new horse or knight.'],
]},{book:7,chapter:30,scenes:[
  ['Arthur sends the heralds','direct',[
    p('arthur','Orders heralds to ride near the yellow knight and learn who he is.','Now go, said King Arthur','castle-dangerous-tournament-field'),
    g('assumption-tournament-heralds','Receives the order to inspect the contestant.','unto divers heralds','castle-dangerous-tournament-field'),
  ],'The king’s prior inquiries are reported background. The order does not itself disclose the name. Gareth is the observed target elsewhere, not directly addressed here.'],
  ['The name written on the helm','direct',[
    p('gareth','Is publicly identified through the gold ownership inscription on his helm.','This helm is Sir Gareth of Orkney','castle-dangerous-tournament-field'),
    p('gareth-identifying-herald','Rides close, reads the inscription and cries the name.','an herald rode nigh Gareth','castle-dangerous-tournament-field'),
    g('assumption-tournament-heralds','Joins the cry naming Gareth as Lot’s son.','many heralds with him','castle-dangerous-tournament-field'),
    g('arthur-gareth-revelation-crowd','Presses in to see the identified knight.','all kings and knights of Arthur’s','castle-dangerous-tournament-field'),
  ],'The individual inspecting herald overlaps the herald group. This public disclosure comes from writing on the helm, not a dwarf’s spoken announcement. Earlier recognition by hair only established the same contestant.'],
  ['Gareth fights free of the crowd','direct',[
    p('gareth','Strikes harder on being discovered and knocks down two named knights.','then he doubled his strokes','castle-dangerous-tournament-field'),
    p('sagramore','Is struck down during Gareth’s escape attempt.','smote down Sir Sagramore','castle-dangerous-tournament-field'),
    p('gawaine','Is knocked down and protests the blow from his now-known brother.','I weened ye would not have stricken me','castle-dangerous-tournament-field'),
  ],'Gawaine knows the identity now; his earlier unrecognized encounters must not inherit this knowledge. Neither fall is called fatal.'],
  ['The ring recovered from the dwarf','direct',[
    p('gareth','Pushes out of the crowd and demands the ring back to conceal himself.','give it me anon again','castle-dangerous-tournament-field-edge'),
    p('gareth-dwarf','Returns the loaned ring to his lord.','and so he took it him','castle-dangerous-tournament-field-edge'),
  ],'Gareth resumes custody and access to concealment. His accusation that the attendant beguiled him records his anger; the earlier voluntary handoff remains part of the history.'],
  ['Gareth escapes Gawaine in the forest','direct',[
    p('gareth','Rides into the forest and eludes his pursuing brother.','rode lightly into the forest','gareth-post-tournament-forest'),
    p('gawaine','Pursues but loses Gareth’s whereabouts.','wist not where he was become',null),
  ],'The ring obscures recognition rather than making a second physical person. Gawaine’s exact endpoint after losing the trail is unknown. No return to the field is invented.'],
  ['The decision to return Liones’ ring','direct',[
    p('gareth','After the pursuer passes, gives the ring to the attendant for return to Liones.','now have it here and bear it to her','gareth-post-tournament-forest'),
    p('gareth-dwarf','Advises returning the loan now concealment has served its purpose.','ye send my lady Dame Liones her ring','gareth-post-tournament-forest'),
  ],'The dwarf has rejoined Gareth without a narrated route. He receives it as messenger, not owner; Liones has not received it until the next cut. Gawaine is already past and absent.'],
  ['The dwarf delivers the ring and returns','summary',[
    p('gareth-dwarf','Delivers the ring and message, then returns to the weary knight.','the dwarf came again unto Sir Gareth','gareth-post-tournament-forest'),
    p('liones','Receives the errand and asks after Gareth.','Where is my knight, Sir Gareth','castle-dangerous-post-tournament-setting'),
    p('gareth','Receives the returning attendant while seeking lodging.','would full fain have had a lodging','gareth-post-tournament-forest'),
  ],'The sequence spans delivery and return: the ring is restored to Liones, not still with Gareth in the forest. Her exact room is unstated.'],
  ['The storm and the castle in the forest','summary',[
    p('gareth','Rides exhausted through thunder and rain until reaching a castle at night.','he came to a castle','rowse-castle-outside'),
    ['gareth-gringamore-bay-courser','animal','Carries the weary rider through the storm.','rowse-castle-outside','neither his horse nor he'],
    g('rowse-castle-wall-watch','Is heard from the castle walls at the approach.','the waits upon the walls','rowse-castle-walls'),
  ],'The storm is weather, not a named enchanter’s action. The dwarf’s return precedes this ride, but no current attendance at the castle is stated. This is a new castle later identified through its duchess.'],
]},{book:7,chapter:31,scenes:[
  ['The porter refuses lodging','direct',[
    p('gareth','Asks admittance at the barbican in Arthur’s name.','rode unto the barbican','rowse-castle-barbican'),
    p('rowse-castle-porter','Initially refuses the traveller lodging.','Thou gettest no lodging here','rowse-castle-barbican'),
  ],'The lord and lady are requested as possible hosts, not already at the gate. Gareth invokes actual membership of Arthur’s company, not a newly assumed false name.'],
  ['The duchess speaks from the gate tower','direct',[
    p('rowse-castle-porter','Carries the request to the duchess.','the porter went unto the duchess',null),
    p('duchess-de-la-rowse','Orders admittance and goes to the tower over the gate.','she yode up into a tower over the gate','rowse-castle-gate-tower'),
    p('gareth','Calls to the torchlit tower, seeking rest before any fight.','both I and mine horse be weary','rowse-castle-barbican'),
  ],'The porter’s endpoint after delivering the message is not supplied. The torchlight does not establish extra guards or a giant behind the gate; those are Gareth’s rhetorical possibilities.'],
  ['The condition of yielding to the Duke de la Rowse','direct',[
    p('duchess-de-la-rowse','Warns of the duke’s hostility and demands a future surrender condition.','my lord’s name is the Duke de la Rowse','rowse-castle-gate-tower'),
    p('gareth','Promises to yield when they meet, reserving defence if threatened with harm.','I will release myself an I can','rowse-castle-barbican'),
  ],'The duke is absent; the promise does not place Gareth in his current physical custody. His explicit reservation must accompany the pledge.'],
  ['The drawbridge lowered and supper in the hall','direct',[
    p('duchess-de-la-rowse','Has the bridge lowered and hosts the traveller.','said the duchess; and then she let the drawbridge down','rowse-castle-hall'),
    p('gareth','Enters, dismounts, eats and sleeps in the hall.','so he rested him all night','rowse-castle-hall'),
    ['gareth-gringamore-bay-courser','animal','Is led from the hall arrival to the stable.','rowse-castle-stable','his horse was led into a stable'],
    g('rowse-castle-hosting-ladies','Attends supper and praises the guest’s appearance and appetite.','many a fair lady by him','rowse-castle-hall'),
  ],'The duchess’s continued hospitality leads into her morning farewell. The ladies are actual observers, not all identical to the absent Liones. No named groom is supplied by the passive stabling.'],
  ['Gareth names himself before departure','direct',[
    p('gareth','After mass and breakfast gives his true name and nickname before leaving.','my name is Gareth of Orkney',null),
    p('duchess-de-la-rowse','Asks the name and recognizes Liones’s defender.','Then knew she well it was the same knight','rowse-castle-farewell'),
    g('rowse-castle-hosting-ladies','Receives the guest’s farewell with the duchess.','took his leave at the duchess, and at them all','rowse-castle-farewell'),
  ],'The revelation updates the hostess’s knowledge here. Departure is real, so Gareth’s final route is left unfixed rather than retaining him permanently in the hall.'],
  ['Bendelaine’s challenge on the mountain','direct',[
    p('gareth','Meets the mountain challenger and chooses a joust over captivity.','Then will I joust','bendelaine-mountain-passage'),
    p('bendelaine','Demands a joust or the traveller’s surrender.','his name was Sir Bendelaine','bendelaine-mountain-passage'),
  ],'Bendelaine is a new challenger, not the Duke de la Rowse under a second label.'],
  ['Bendelaine wounded and returns to die','direct',[
    p('gareth','Pierces Bendelaine through the body in the course.','Sir Gareth smote him throughout the body','bendelaine-mountain-passage'),
    ['bendelaine','body','Rides wounded to his nearby castle and dies there.','bendelaine-castle','there died'],
  ],'The fatal endpoint is the castle, not an instant death on the jousting ground. Gareth has not arrived there yet.'],
  ['The twenty retainers attack','direct',[
    p('gareth','Reaches the castle without a usable spear and defends with sword and shield.','he had no spear, but his sword','bendelaine-castle-outside'),
    g('bendelaine-twenty-avenging-retainers','Arms twenty men and attacks the identified killer of their lord.','they armed twenty good men','bendelaine-castle-outside'),
  ],'The servants and knights identify the attacker; the selected twenty are one attacking cohort, not twenty additional knights plus an uncounted army of servants. Bendelaine remains dead inside, not an active commander.'],
]},{book:7,chapter:32,scenes:[
  ['The retainers kill Gareth’s horse','direct',[
    p('gareth','Is forced to fight on foot when the attackers kill his mount.','when he was on foot','bendelaine-castle-outside'),
    g('bendelaine-twenty-avenging-retainers','Regroups and deliberately kills the horse before renewing the assault.','with spears they slew his horse','bendelaine-castle-outside'),
    ['gareth-gringamore-bay-courser','body','Is killed by the retainers’ spear attack.','bendelaine-castle-outside','they slew his horse'],
  ],'The tournament gift horse has an explicit death here. The falling attackers’ fatal count is completed in the next cut; no later remount may revive this horse.'],
  ['Four escape and Gareth takes another horse','direct',[
    p('gareth','Kills all but four assailants and rides away on one of their horses.','Sir Gareth took a good horse',null),
    g('bendelaine-four-escaping-retainers','Flees as the four survivors of the original twenty.','they were but four, and there they fled',null),
    ['bendelaine-sixteen-slain-retainers','body','Lies killed from the original attacking cohort.','bendelaine-castle-outside','he slew them by one and one till they were but four'],
    ['gareth-bendelaine-retainer-horse','animal','Is taken from an attacker as Gareth’s replacement mount.',null,'a good horse that was one of theirs'],
  ],'Sixteen dead plus four fleeing partition the twenty; the earlier whole cohort must not persist as twenty living men. The new mount has no supplied colour.'],
  ['The castle of the mourning ladies','direct',[
    p('gareth','Hears mourning and asks a passing page, refusing the warning to flee.','What noise is this','brown-knight-widows-castle-outside'),
    p('brown-knight-widows-page','Explains the thirty widows and their threatening enemy.','said the page','brown-knight-widows-castle-outside'),
    g('brown-knight-thirty-widows','Mourns audibly inside the castle.','mourning of ladies and gentlewomen','brown-knight-widows-castle'),
  ],'The Brown Knight is reported as a recurring threat and arrives next. The mourning women are physically audible inside, not merely a distant reported population. Their husbands’ identities are not invented.'],
  ['The Brown Knight without Pity slain','direct',[
    p('gareth','Meets the arriving enemy and kills him with a body-piercing spear thrust.','Sir Gareth smote him throughout the body','brown-knight-widows-castle-outside'),
    ['brown-knight-without-pity','body','Is overthrown stark dead after his own spear breaks.','brown-knight-widows-castle-outside','stark dead'],
    p('brown-knight-widows-page','Points out the approaching enemy and witnesses Gareth’s intervention.','Lo, said the page, yonder he cometh','brown-knight-widows-castle-outside'),
  ],'The death is explicit and differs from the many nonfatal tournament falls. His horse is not stated killed.'],
  ['The poor hospitality of the widows','direct',[
    p('gareth','Enters and requests rest, then receives the widows’ available hospitality.','Sir Gareth rode into the castle','brown-knight-widows-castle'),
    g('brown-knight-thirty-widows','Initially doubts it can host him, then welcomes its deliverer despite poverty.','they were but poor','brown-knight-widows-castle'),
    p('brown-knight-widows-page','Tells the women their enemy has been slain and urges welcome.','Make him good cheer, said the page','brown-knight-widows-castle'),
  ],'Poverty limits the hospitality; it does not mean rejection after the page explains the rescue. The dead enemy remains outside.'],
  ['The thirty tombs and the summons to Arthur','direct',[
    p('gareth','Sees the women mourning at tombs after mass and directs them to Arthur’s next Pentecost.','in the tombs lay their lords','brown-knight-widows-castle-tombs'),
    g('brown-knight-thirty-widows','Mourns its husbands and promises attendance at court.','We shall do this, said the ladies','brown-knight-widows-castle-tombs'),
    ['brown-knight-widows-dead-husbands','body','Lies buried in the tombs at which the widows mourn.','brown-knight-widows-castle-tombs','in the tombs lay their lords'],
  ],'The buried husbands are physically interred here, not active speaking ghosts. Their deaths’ exact individual circumstances remain unprovided; the promised court visit has not happened yet.'],
  ['The Duke de la Rowse’s challenge','direct',[
    p('gareth','Recognizes his former hostess’s husband and recalls his conditional surrender promise.','I made promise unto your lady','rowse-duke-mountain-encounter'),
    p('duke-de-la-rowse','Names himself and insists on a fight.','My name is, said he, the Duke de la Rowse','rowse-duke-mountain-encounter'),
  ],'The duchess is referred to but absent. Gareth’s explicit self-defence reservation remains relevant; no unseen previous duel with the duke is invented.'],
  ['The Duke unhorsed and the battle on foot','direct',[
    p('gareth','Unhorses the duke, then dismounts and fights over an hour, sustaining wounds.','either hurt other full sore','rowse-duke-mountain-encounter'),
    p('duke-de-la-rowse','Recovers from the fall and contests on foot, also suffering wounds.','drew his sword','rowse-duke-mountain-encounter'),
  ],'The duke survives the fall and can fight. No mount death or complete cure follows from dismounting.'],
  ['The Duke yields and pledges his service','direct',[
    p('gareth','Overpowers the duke but accepts surrender and orders him to Arthur’s next feast.','would have slain him, and then he yield','rowse-duke-mountain-encounter'),
    p('duke-de-la-rowse','Yields and promises homage with one hundred knights for life.','homage and fealty with an hundred knights','rowse-duke-mountain-encounter'),
  ],'Would have slain is a threat averted by surrender, not death. The hundred knights are pledged future service, not physically at this mountain duel.'],
]},{book:7,chapter:33,scenes:[
  ['Gareth takes the Duke’s shield','direct',[
    p('duke-de-la-rowse','Leaves after surrender, without a specified destination.','the duke departed',null),
    p('gareth','Takes the duke’s shield and mounts to meet an approaching knight.','took the duke’s shield','rowse-duke-mountain-encounter'),
    p('gawaine','Approaches as an unrecognized armed opponent.','an armed knight coming toward him','rowse-duke-mountain-encounter'),
  ],'The shield handoff changes Gareth’s outward recognition marks. The challenger’s identity is supplied later by Linet; the internal key must not expose it before then. The departed duke is not an active third combatant.'],
  ['The unknown brothers fight','direct',[
    p('gareth','Is wounded under the side by a spear, then fights on foot for two hours.','hurt Sir Gareth under the side','rowse-duke-mountain-encounter'),
    p('gawaine','Wounds the unrecognized brother and exchanges bloody sword strokes.','they fought two hours','rowse-duke-mountain-encounter'),
  ],'This is a new side wound after the former thigh wound’s explicit cure. Mutual bloodshed does not imply either death or that Gareth still wears Liones’s returned ring.'],
  ['Linet names the two brothers','direct',[
    p('linet','Arrives on a mule and calls out both brothers’ identities to halt the fight.','leave thy fighting with thy brother Sir Gareth','rowse-duke-mountain-encounter'),
    p('gawaine','Throws away shield and sword, embraces Gareth and asks mercy.','threw away his shield and his sword','rowse-duke-mountain-encounter'),
    p('gareth','Receives the abrupt embrace and asks who his opponent is.','What are ye, said Sir Gareth','rowse-duke-mountain-encounter'),
    ['linet-ambling-mule','animal','Carries Linet to the interrupted duel.','rowse-duke-mountain-encounter','an ambling mule'],
  ],'Damosel Savage is Linet’s explicit alias, not an additional healer. Her cry identifies Gareth to Gawaine, while Gareth still asks the opponent to identify himself. Discarded weapons have no stated retrieval here.'],
  ['The brothers embrace and seek forgiveness','direct',[
    p('gawaine','Names himself, embraces his brother and praises his service to the court.','I am your brother Sir Gawaine','rowse-duke-mountain-encounter'),
    p('gareth','Unlaces his helm, kneels in return and shares the tearful reconciliation.','Sir Gareth unlaced his helm','rowse-duke-mountain-encounter'),
    p('linet','Remains at the brothers’ reconciliation after stopping their combat.',{from:'Linet names the two brothers',text:'leave thy fighting with thy brother Sir Gareth',reason:'The uninterrupted reconciliation follows her cry and she treats their wounds immediately afterward.'},'rowse-duke-mountain-encounter'),
  ],'The reciprocal praise awards neither an objectively declared duel victory nor a complete cure. Their recognition is now mutual.'],
  ['Linet treats the wounds and offers to summon Arthur','direct',[
    p('linet','Staunches both men’s wounds and offers to tell Arthur.','staunch Sir Gareth’s wounds and Sir Gawaine’s','rowse-duke-mountain-encounter'),
    p('gareth','Receives treatment while his mount is too bruised to bear him.','your horses are so bruised','rowse-duke-mountain-encounter'),
    p('gawaine','Asks Linet to summon their uncle.','I pray you ride unto my lord mine uncle','rowse-duke-mountain-encounter'),
    ['gareth-bendelaine-retainer-horse','animal','Is bruised beyond carrying its rider, but not dead.','rowse-duke-mountain-encounter','they may not bear'],
    ['gawaine-gareth-duel-horse','animal','Cannot carry Gawaine after the bruising encounter.','rowse-duke-mountain-encounter','your horses are so bruised'],
  ],'Staunching is immediate aid; the full healing is narrated during the subsequent stay. Both mounts survive this statement.'],
  ['Linet brings word to Arthur','direct',[
    p('linet','Rides two miles to give the news to Arthur.','she came to King Arthur','arthur-gareth-search-nearby-camp'),
    p('arthur','Mounts a palfrey and invites the court company to follow.','bad the lords and ladies come after',null),
    g('arthur-gareth-reunion-preparing-company','Saddles horses to follow the king.','there was saddling and bridling','arthur-gareth-search-nearby-camp'),
    ['linet-ambling-mule','animal','Carries Linet to the nearby king.','arthur-gareth-search-nearby-camp','she took her mule'],
  ],'Arthur’s camp is two miles away, not automatically the earlier tournament pavilion. The general queens and princes preparing are not individually named in this cut.'],
  ['Arthur’s reunion with Gareth','direct',[
    p('arthur','Dismounts, swoons with joy and then weeps at the reunion.','sank down in a swoon for gladness','gareth-gawaine-reunion-hillside'),
    p('gareth','Rises from the hillside to comfort his uncle.','they stert unto their uncle','gareth-gawaine-reunion-hillside'),
    p('gawaine','Sits with Gareth and joins in comforting Arthur.','Sir Gawaine and Sir Gareth sit','gareth-gawaine-reunion-hillside'),
  ],'Arthur’s swoon is explicitly emotional and followed by active joy, not death. The brothers are still wounded before the later healing.'],
  ['Morgawse faints and is comforted','direct',[
    p('morgawse','Arrives, swoons at seeing her son and recovers under his comfort.','she recovered and made good cheer','gareth-gawaine-reunion-hillside'),
    p('gareth','Comforts his mother until she recovers.','Sir Gareth recomforted his mother','gareth-gawaine-reunion-hillside'),
    p('arthur','Remains at the reunion while his sister arrives.',{from:'Arthur’s reunion with Gareth',text:'sank down in a swoon for gladness',reason:'The mother arrives with that into the same family reunion, which the king next turns into a camp.'},'gareth-gawaine-reunion-hillside'),
    p('gawaine','Stays at the reunion beside his brother.',{from:'Arthur’s reunion with Gareth',text:'Sir Gawaine and Sir Gareth sit',reason:'No movement separates the family embraces; both wounded brothers must next remain for healing.'},'gareth-gawaine-reunion-hillside'),
  ],'Like dead does not make Morgawse a corpse; the cut explicitly gives recovery. Her arrival must not be moved back into the earlier private duel.'],
  ['The eight-day camp and the healing','summary',[
    p('arthur','Orders his knights to lodge at the reunion site.','the king commanded','gareth-reunion-eight-day-camp'),
    g('arthur-gareth-reunion-camping-knights','Establishes lodging and provisions under Arthur’s command.','all manner of knights that were under his obeissance','gareth-reunion-eight-day-camp'),
    p('linet','Effects the brothers’ healing during the stay.','by the means of the damosel Savage','gareth-reunion-eight-day-camp'),
    p('gareth','Has his wounds healed during the eight-day sojourn.','Sir Gawaine and Sir Gareth were healed','gareth-reunion-eight-day-camp'),
    p('gawaine','Recovers from his duel wounds in the same stay.','there they sojourned eight days','gareth-reunion-eight-day-camp'),
  ],'This is an explicit healing, following temporary staunching. Provision of tame and wild food does not require cast rows for every animal consumed or every implied hunter.'],
  ['Arthur sends for Liones','direct',[
    p('arthur','Asks why Liones has not come and orders Linet to fetch her.','Go then for her','gareth-reunion-eight-day-camp'),
    p('linet','Explains her sister does not know Gareth is here and rides to her.','so she rode unto her sister',null),
  ],'Liones is genuinely unaware of the reunion location at this point, unlike her earlier deliberate concealment to Arthur. The new instruction does not itself place her in camp.'],
  ['Liones and Gringamore arrive','direct',[
    p('liones','Arrives the next morning with her brother and forty knights.','she came on the morn','gareth-reunion-eight-day-camp'),
    p('gringamore','Accompanies his sister to the reunion camp.','her brother Sir Gringamore','gareth-reunion-eight-day-camp'),
    g('liones-forty-reunion-knights','Escorts Liones in the stated forty-knight company.','with her forty knights','gareth-reunion-eight-day-camp'),
    p('arthur','Welcomes the arriving lady.','both of the King','gareth-reunion-eight-day-camp'),
    g('liones-reunion-welcoming-royalty','Joins the royal welcome at camp.','many other kings and queens','gareth-reunion-eight-day-camp'),
  ],'The escort is actual here, not automatically identical in count or membership to every earlier castle retinue. Linet delivered the summons, but her return attendance is not independently restated.'],
]},{book:7,chapter:34,scenes:[
  ['Liones welcomed among the ladies','direct',[
    p('liones','Is praised among the assembled ladies.','she was named the fairest','gareth-reunion-eight-day-camp'),
    p('gawaine','Greets the lady with looks and words.','Sir Gawaine saw her','gareth-reunion-eight-day-camp'),
    p('arthur','Joins the company for the discussion.','Then came King Arthur','gareth-reunion-eight-day-camp'),
    p('guenever','Arrives with the royalty.','Dame Guenever','gareth-reunion-eight-day-camp'),
    p('morgawse','Comes with Arthur and Guenever.','the queen of Orkney','gareth-reunion-eight-day-camp'),
    g('liones-reunion-welcoming-royalty','Includes the other kings attending the reception.','many other kings','gareth-reunion-eight-day-camp'),
    g('liones-reunion-ladies','Forms the ladies’ assembly in which Liones is praised.','all these ladies','gareth-reunion-eight-day-camp'),
  ],'The printed Gawaine is retained despite the following marriage conversation centring Gareth. It is not silently corrected to Gareth or turned into a second romance. Beauty praise is the assembly’s judgment.'],
  ['Arthur asks the lovers’ intentions','direct',[
    p('arthur','Asks whether Gareth intends a lover or a wife and hears both choices.','whether he would have that lady as paramour','gareth-reunion-eight-day-camp'),
    p('gareth','Declares exclusive love and the desire to marry Liones.','as my wife','gareth-reunion-eight-day-camp'),
    p('liones','Freely declares her preference for Gareth as husband.','his will and free choice','gareth-reunion-eight-day-camp'),
  ],'The lovers’ own affirmative choices are explicit. These declarations are not yet the wedding ceremony.'],
  ['Arthur and Morgawse approve the marriage','direct',[
    p('arthur','Promises to support rather than separate the lovers.','increase it than distress it','gareth-reunion-eight-day-camp'),
    p('morgawse','Affirms the same support for her son.','in the same wise said Sir Gareth’s mother','gareth-reunion-eight-day-camp'),
    p('gareth','Receives his uncle’s and mother’s approval.','What, nephew','gareth-reunion-eight-day-camp'),
    p('liones','Stays in the marriage discussion that follows her declaration.',{from:'Arthur asks the lovers’ intentions',text:'his will and free choice',reason:'The approval answers the two lovers together, with no departure between their declarations and the family response.'},'gareth-reunion-eight-day-camp'),
  ],'Family approval does not substitute for the lovers’ already stated consent or advance the ceremony to the present.'],
  ['The Michaelmas wedding appointed','summary',[
    p('arthur','Advises the Michaelmas date and Kink Kenadon by the seaside.','by the king’s advice'),
  ],'An announced future date is not an elapsed Michaelmas or a completed wedding. Kink Kenadon is the spelling of the previously introduced seaside venue, not a new inland town. No individually named herald is supplied.'],
  ['The wedding summons and gifts','summary',[
    p('gareth','Summons former opponents and exchanges rich rings with his intended.','he gave her another',null),
    p('liones','Gives Gareth a ring and receives his ring and Arthur’s gold bee.','a rich bee of gold',null),
    p('linet','Rides with her sister toward their castle.','the damosel Linet with Sir Gringamore',null),
    p('gringamore','Accompanies the sisters toward home.','rode to their castle',null),
    p('arthur','Gives Liones the gold bee ornament.','King Arthur gave her',null),
  ],'These exchanged gift rings are not explicitly identified as the earlier colour-changing loan; do not merge their custody automatically. The travel and gifts are compressed, with no certain single endpoint. Bee is retained as printed rather than silently changed to a modern ornament name.'],
  ['The parties leave for their castles and Kink Kenadon','summary',[
    p('liones','Continues home after Gareth escorts her partway.','so she departed',null),
    p('gareth','Escorts his lady, then rejoins the king on the road.','came to the king again and rode with him','kink-kenadon-approach-road'),
    p('arthur','Rides toward Kink Kenadon with his company.','rode toward Kink Kenadon','kink-kenadon-approach-road'),
    g('arthur-kink-kenadon-travelling-fellowship','Travels with the king toward the wedding venue.','King Arthur and his fellowship','kink-kenadon-approach-road'),
  ],'The lovers separate for the preparations. Rejoining the king does not mean Liones has arrived at Kink Kenadon already.'],
  ['Gareth’s friendship with Launcelot','summary',[
    p('gareth','Favours Launcelot’s company and withdraws from Gawaine’s murderous vengeance.','he withdrew himself from his brother',null),
    p('launcelot','Shares affectionate fellowship with Gareth.','great cheer that Sir Launcelot made of Sir Gareth',null),
  ],'This describes an ongoing preference and moral disagreement, not a new witnessed murder by Gawaine in this cut. The time and endpoint of the habitual association remain unspecific.'],
]},{book:7,chapter:35,scenes:[
  ['The wedding party comes to Kink Kenadon','summary',[
    p('liones','Arrives for Michaelmas and is lodged under Arthur’s arrangements.','Dame Liones, the lady of the Castle Perilous','kynke-kenadonne-wedding-lodgings'),
    p('linet','Travels with her sister to the wedding venue.','her sister, Dame Linet','kynke-kenadonne-wedding-lodgings'),
    p('gringamore','Conducts both sisters to the royal lodgings.','he had the conduct of these ladies','kynke-kenadonne-wedding-lodgings'),
  ],'Arthur’s arrangement does not prove he personally greets this arrival. The spelling variants of Kink Kenadon refer to the same established seaside venue.'],
  ['The three marriages','direct',[
    p('canterbury-gareth-wedding-bishop','Solemnizes Gareth’s marriage on Michaelmas Day.','the Bishop of Canterbury','kynke-kenadonne-wedding-ceremony'),
    p('gareth','Marries Liones in the solemn ceremony.','betwixt Sir Gareth and the Lady Liones','kynke-kenadonne-wedding-ceremony'),
    p('liones','Becomes Gareth’s wife.','the Lady Liones with great solemnity','kynke-kenadonne-wedding-ceremony'),
    p('arthur','Arranges the accompanying Gaheris and Agravaine marriages.','King Arthur made Gaheris to wed','kynke-kenadonne-wedding-ceremony'),
    p('gaheris','Marries Linet, the Damosel Savage.','Gaheris to wed the Damosel Savage','kynke-kenadonne-wedding-ceremony'),
    p('linet','Marries Gaheris under her explicitly equated alias.','that was Dame Linet','kynke-kenadonne-wedding-ceremony'),
    p('agravaine','Marries Liones’s niece Laurel.','Sir Agravaine to wed','kynke-kenadonne-wedding-ceremony'),
    p('laurel','Is introduced as Liones’s niece and marries Agravaine.','her name was Dame Laurel','kynke-kenadonne-wedding-ceremony'),
  ],'These are completed marriages, unlike the earlier promises. The bishop’s personal identity is not supplied; do not assign a historical archbishop. Laurel is distinct from both sisters and Gringamore’s wife.'],
  ['Pertolepe offers homage and the chamberlain’s service','direct',[
    p('green-knight-gareth','Does homage and receives the chamberlain’s feast office.','I may be your chamberlain','kynke-kenadonne-wedding-court'),
    p('gareth','Accepts Pertolepe’s fealty and service.','With a good will, said Sir Gareth','kynke-kenadonne-wedding-court'),
    g('green-knight-thirty-retainers','Attends with thirty knights pledging lasting service.','with thirty knights','kynke-kenadonne-wedding-court'),
  ],'Thirty is the wedding count, distinct from the fifty at the earlier Pentecost. This actual office appointment is not Round Table admission yet.'],
  ['Perimones takes the butler’s office','direct',[
    p('red-white-tower-knight','Does homage and is granted the chief butler’s feast office.','this Sir Perimones','kynke-kenadonne-wedding-court'),
    p('gareth','Accepts the pledge and grants the requested office.','ye have this office','kynke-kenadonne-wedding-court'),
    g('red-white-tower-sixty-retainers','Pledges lasting service with its lord.','three score knights with him','kynke-kenadonne-wedding-court'),
  ],'The sixty-knight count is retained. The Red Knight here is Perimones, not Ironside.'],
  ['Persant takes the chief sewer’s office','direct',[
    p('persant-inde','Does homage with his knights and requests the chief service of dishes at the feast.','make him his sewer-chief','kynke-kenadonne-wedding-court'),
    p('gareth','Grants Persant’s requested feast office.','I will well, said Sir Gareth','kynke-kenadonne-wedding-court'),
    g('persant-pentecost-hundred','Attends with one hundred knights owing lasting land service.','with an hundred knights with him','kynke-kenadonne-wedding-court'),
  ],'The historical sewer office concerns serving the feast, not drainage. The repeated hundred is not automatically a second additional company.'],
  ['The Duke offers the wine service','direct',[
    p('duke-de-la-rowse','Fulfils his pledge with a hundred knights and requests wine service.','the Duke de la Rowse','kynke-kenadonne-wedding-court'),
    p('gareth','Accepts the duke’s service and homage.','I will well, said Sir Gareth','kynke-kenadonne-wedding-court'),
    g('rowse-duke-hundred-retainers','Appears with the duke and pledges land service.','an hundred knights with him','kynke-kenadonne-wedding-court'),
  ],'These knights are now actually present, unlike the earlier mountain promise. The duchess’s attendance is not stated.'],
  ['Ironside takes the carver’s office','direct',[
    p('red-laundes-knight','Does homage and receives the carver’s office.','he asked Sir Gareth to be his carver','kynke-kenadonne-wedding-court'),
    p('gareth','Accepts Ironside’s pledge and requested office.','I will well, said Sir Gareth','kynke-kenadonne-wedding-court'),
    g('ironside-wedding-three-hundred','Attends as Ironside’s stated three hundred knights and pledges service.','three hundred knights','kynke-kenadonne-wedding-court'),
  ],'This wedding count differs from the court’s six hundred announced and five hundred offered; do not silently reconcile or add the three counts.'],
  ['The widows offer homage','direct',[
    g('brown-knight-thirty-widows','Kneels, reports its deliverance and pledges homage for its heirs.','thirty ladies, and all they seemed widows','kynke-kenadonne-wedding-court'),
    g('widows-wedding-gentlewomen','Accompanies the thirty ladies to court.','many fair gentlewomen','kynke-kenadonne-wedding-court'),
    p('arthur','Receives the women’s account and kneeling submission.','unto King Arthur','kynke-kenadonne-wedding-court'),
    p('gareth','Receives the rescued women’s pledge.','unto Sir Gareth','kynke-kenadonne-wedding-court'),
  ],'The former rescue is reported, not replayed. The retrospective dolorous tower label belongs to the widows’ castle in this account and does not revive Carados or put his unrelated captives here. Their attendance at this wedding differs from the prior requested next Pentecost.'],
  ['The feast and the rule for newly married knights','summary',[
    g('gareth-wedding-feasting-court','Feasts amid revelry and minstrelsy over the wedding celebrations.','kings and queens, princes and earls','kynke-kenadonne-wedding-feast'),
    p('arthur','Forbids Gareth’s participation in the wedding jousts.','would not suffer Sir Gareth to joust','kynke-kenadonne-wedding-feast'),
    p('gareth','Is kept from jousting because of his new bride.','by cause of his new bride','kynke-kenadonne-wedding-feast'),
  ],'Liones’s request to bar wedded knights is attributed to the French book and not a newly staged conversation. The three-day jousts follow; the groom must not be shown competing.'],
  ['The first day’s jousts and the three brothers’ admission','direct',[
    p('lamorak','Excels on the first day and overthrows thirty knights.','Sir Lamorak de Galis','kynke-kenadonne-wedding-jousts'),
    g('lamorak-wedding-thirty-opponents','Is overthrown in Lamorak’s first-day courses.','he overthrew thirty knights','kynke-kenadonne-wedding-jousts'),
    p('arthur','Admits Persant and the two surviving brothers and grants land.','made Sir Persant and his two brethren','kynke-kenadonne-wedding-jousts'),
    p('persant-inde','Actually enters the Round Table fellowship.','Sir Persant','kynke-kenadonne-wedding-jousts'),
    p('green-knight-gareth','Is admitted with Persant as a surviving brother.','his two brethren knights of the Round Table','kynke-kenadonne-wedding-jousts'),
    p('red-white-tower-knight','Receives fellowship and land alongside his brothers.','gave them great lands','kynke-kenadonne-wedding-jousts'),
  ],'This is the completed admission earlier promised. The two brothers are Pertolepe and Perimones, not the dead Percard. Thirty falls are not thirty deaths.'],
  ['The second day’s jousts and Ironside’s admission','direct',[
    p('tristram','Excels on day two and throws forty knights.','Tristram best','kynke-kenadonne-wedding-jousts'),
    g('tristram-wedding-forty-opponents','Is overthrown in the second-day courses.','he overthrew forty knights','kynke-kenadonne-wedding-jousts'),
    p('arthur','Admits Ironside to the Round Table and grants land.','King Arthur made Ironside','kynke-kenadonne-wedding-jousts'),
    p('red-laundes-knight','Becomes a Round Table knight on the second day.','a Knight of the Table Round','kynke-kenadonne-wedding-jousts'),
  ],'Tristram’s performance does not confer membership on him in this passage. Ironside’s completed admission is on day two rather than the same day as the three brothers despite the earlier shared-day promise.'],
  ['The third day’s jousts and the Duke’s admission','direct',[
    p('launcelot','Excels on day three and throws fifty knights.','Sir Launcelot du Lake','kynke-kenadonne-wedding-jousts'),
    g('launcelot-wedding-fifty-opponents','Is overthrown in the final day’s courses.','he overthrew fifty knights','kynke-kenadonne-wedding-jousts'),
    p('arthur','Admits the Duke de la Rowse and grants land.','King Arthur made the Duke de la Rowse','kynke-kenadonne-wedding-jousts'),
    p('duke-de-la-rowse','Receives actual Round Table membership on day three.','a knight of the Round Table','kynke-kenadonne-wedding-jousts'),
    g('launcelot-wedding-admiring-onlookers','Watches the third-day deeds with wonder.','all men wondered on him','kynke-kenadonne-wedding-jousts'),
  ],'Fifty overthrown opponents are not fifty dead knights. The duke’s admission is a completed event, not another prospective pledge.'],
  ['The departure of Tristram and Lamorak','summary',[
    p('lamorak','Leaves suddenly without further identification to the court.','Sir Lamorak and Sir Tristram departed suddenly',null),
    p('tristram','Departs with Lamorak despite their celebrated performances.','would not be known',null),
    p('arthur','Is displeased by the unexplained departures and continues the solemn court.','King Arthur and all the court were sore displeased','kynke-kenadonne-wedding-court'),
    g('gareth-wedding-feasting-court','Shares the displeasure and remains for the forty-day court.','held the court forty days','kynke-kenadonne-wedding-court'),
  ],'The source names the riders to the reader while saying they would not be known at court; retain this narrator/court knowledge distinction. The forty days belong to the whole court duration, not necessarily forty more after the jousts.'],
  ['The conclusion of Gareth’s tale','commentary',[],
    'The colophon recaps the three marriages and Arthur’s land grants; it does not stage a second wedding, new gift ceremony or guaranteed literal immortality from lives’ end phrasing.'],
  ['The transition to Tristram’s story','commentary',[],
    'The retained book transition announces the next tale without bringing Tristram’s parents or childhood physically into the wedding court.'],
]}]
