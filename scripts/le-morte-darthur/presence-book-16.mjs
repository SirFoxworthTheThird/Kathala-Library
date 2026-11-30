const scene=(title,place,cast,findings,mode='direct')=>[title,cast.map(([id,status,evidence])=>[id,status,place,evidence]),findings,mode]
export const presenceBookSixteen=[
  {book:16,chapter:1,scenes:[
    scene('Gawaine’s weary quest from Whitsuntide to Michaelmas','gawaine-whitsuntide-michaelmas-quest-summary',[
      ['gawaine','Rides from Whitsuntide to Michaelmas without pleasing adventures.','from Whitsuntide until Michaelmas'],
    ],'This summary advances his strand; it does not synchronize every other quester’s scene to Michaelmas.'),
    scene('Gawaine meets Ector de Maris','gawaine-ector-quest-meeting',[
      ['gawaine','Greets Ector and complains of the quest.','I am nigh weary of this quest'],
      ['ector-de-maris','Rejoices at meeting and reports twenty dissatisfied fellows.','I have met with twenty knights'],
    ],'The twenty reported encounters do not place those men at this meeting.'),
    scene('The missing Grail questers discussed','gawaine-ector-missing-four-discussion',[
      ['gawaine','Asks after Launcelot and praises the four leading questers.','they four have no peers'],
      ['ector-de-maris','Has no news of Launcelot, Galahad, Percivale or Bors.','I cannot hear of him'],
    ],'These four are absent subjects of uncertainty; no four-man meeting is established.'),
    scene('The Saturday arrival at the ruined chapel','gawaine-ector-ruined-chapel-saturday',[
      ['gawaine','Rides with Ector over eight days, then prays in a ruined chapel.','more than eight days'],
      ['ector-de-maris','Enters with Gawaine after leaving spears at the door.','set their spears at the door'],
    ],'Saturday arrival is explicit; no resident is found.'),
    scene('The two knights fall asleep','gawaine-ector-chapel-sleep',[
      ['gawaine','Falls asleep during their conversation.','for heaviness they fell on sleep'],
      ['ector-de-maris','Sleeps beside his fellow and receives a separate vision.','befell them both marvellous adventures'],
    ],'The following visions do not introduce physical visitors into the chapel.'),
    scene('Gawaine’s dream of the bulls','gawaine-chapel-bulls-dream',[
      ['gawaine','Dreams of 150 bulls, three white including one spotted, and two cords.','an hundred and fifty'],
    ],'Preserve the source’s wording of three white and one spotted without creating 151 animals. These are dream symbols.'),
    scene('The departure and return of the dream bulls','gawaine-chapel-bulls-return-dream',[
      ['gawaine','Dreams of wandering bulls returning lean and only one white bull returning.','that one came again and no more'],
    ],'The dream’s future meaning is not yet explained; no actual quester’s death is completed here.'),
  ]},
  {book:16,chapter:2,scenes:[
    scene('Ector dreams of Launcelot’s changed clothing and mount','ector-chapel-launcelot-ass-vision',[
      ['ector-de-maris','Dreams that Launcelot is beaten, reclothed in knots and set on an ass.','set him upon an ass'],
    ],'Launcelot’s dream appearance does not change his current real mount or equipment.'),
    scene('The receding water in Ector’s vision','ector-chapel-receding-well-vision',[
      ['ector-de-maris','Sees dream-Launcelot unable to drink from a receding well.','the water sank from him'],
    ],'The well is symbolic, not a newly surveyed physical destination.'),
    scene('The wedding house and the rejected knight','ector-chapel-wedding-rejection-vision',[
      ['ector-de-maris','Dreams of rejection at a wedding and return to the chair.','here is no place for you'],
    ],'The source’s self-reference is awkward; do not invent a third Ector to resolve it. No real wedding guests arrive.'),
    scene('The two compare their dreams','gawaine-ector-chapel-awakening',[
      ['gawaine','Wakes and shares his vision with Ector.','both Gawaine and Ector awaked'],
      ['ector-de-maris','Relates his dream and longs for news of Launcelot.','till I hear tidings of my brother'],
    ],'Both are now awake before the hand and voice appear.'),
    scene('The red-samite hand and the voice of rebuke','gawaine-ector-chapel-hand-voice',[
      ['gawaine','Witnesses a covered hand bearing bridle and candle and hears rebuke.','a bridle not right rich'],
      ['ector-de-maris','Shares the waking manifestation.','they saw an hand'],
    ],'The unidentified hand is visible only to the elbow; do not assign a complete embodied owner. It vanishes before the voice.'),
    scene('The resolve to seek an interpreter','gawaine-ector-chapel-interpreter-resolution',[
      ['gawaine','Asks whether Ector heard the words.','have ye heard these words'],
      ['ector-de-maris','Confirms and proposes seeking a hermit.','unto some hermit'],
    ],'No interpreter is yet present.'),
    scene('The squire directs them to Nacien','gawaine-ector-valley-nacien-directions',[
      ['gawaine','Asks a passing squire for a hermit.','can thou teach us to any hermit'],
      ['ector-de-maris','Travels with Gawaine into the valley.','they departed and rode into a valley'],
      ['nacien-directions-hackney-squire','Directs them to Nacien’s inaccessible mountain dwelling.','there may no horse go thither'],
    ],'They part from the squire, not necessarily from each other; their next encounter remains together. Nacien is reported at this point.'),
    scene('Gawaine claims the offered joust','gawaine-ector-unknown-uwaine-challenge',[
      ['gawaine','Claims first right to the offered joust.','ye shall not but if I be beat'],
      ['ector-de-maris','Asks to joust but yields precedence.','let me joust with him'],
      ['uwaine-les-avoutres','Offers combat while still unidentified to them.','a knight all armed'],
    ],'Use an identity-reveal gate for the unknown challenger; Ector does not actually take this joust despite the chapter heading.'),
    scene('Both knights wounded and unhorsed','gawaine-uwaine-double-fall',[
      ['gawaine','Receives a left-side wound and falls.','wounded in the left side'],
      ['uwaine-les-avoutres','Is pierced through the breast and falls with the broken spear.','the spear came out on the other side'],
    ],'Both spears break during the falls; the fatal fragment remains in Uwaine. Ector is a nearby witness, not a combatant.'),
    scene('The wounded knight asks to receive the sacrament','gawaine-uwaine-mortal-wound-request',[
      ['gawaine','Rises ready to fight and demands surrender.','Ye must yield you'],
      ['uwaine-les-avoutres','Cannot rise and asks carriage to an abbey for communion.','I may receive my Creator'],
    ],'His declaration that he is dead is anticipatory speech; he is still alive and directing the journey.'),
    scene('The journey to the abbey and communion','uwaine-gawaine-abbey-communion',[
      ['gawaine','Supports the wounded man ahead of him in the saddle to the abbey.','he leapt up behind him'],
      ['uwaine-les-avoutres','Is unarmed and receives communion on arrival.','received his Creator'],
    ],'Unspecified abbey staff receive them. Ector’s arrival is confirmed by his tears in the next chapter; final silent-route review remains required.'),
    scene('Uwaine les Avoutres reveals his identity','uwaine-abbey-identity-reveal',[
      ['uwaine-les-avoutres','Names himself as Uriens’s son and Gawaine’s sworn brother.','my name is Uwaine les Avoutres'],
      ['gawaine','Asks the wounded man’s identity before learning whom he struck.','asked him what he was'],
    ],'He asks for spear removal but it has not happened yet. Keep him distinct from Morgan’s son Uwaine despite their shared father.'),
  ]},
  {book:16,chapter:3,scenes:[
    scene('Uwaine asks to be remembered at Arthur’s court','uwaine-abbey-final-request',[
      ['gawaine','Laments the fatal misadventure.','Alas, said Gawaine'],
      ['uwaine-les-avoutres','Asks remembrance to Arthur and surviving fellows.','recommend me unto my lord'],
    ],'Arthur is absent and only a future message recipient. Uwaine still speaks alive.'),
    scene('The spear fragment withdrawn and Uwaine dies','uwaine-abbey-death',[
      ['gawaine','Weeps and helps withdraw the spear fragment.','Uwaine himself and Sir Gawaine drew out'],
      ['ector-de-maris','Weeps at the bedside.','Ector also'],
      ['uwaine-les-avoutres','Helps remove the fragment and immediately dies.','departed the soul from the body'],
    ],'This is the explicit death point. Preserve later contradictory appearances in the continuity register rather than resurrecting him silently.'),
    scene('Uwaine’s burial and inscribed memorial','uwaine-abbey-burial-memorial',[
      ['gawaine','Buries the king’s son and has his name and killer recorded.','made write upon his name'],
      ['ector-de-maris','Shares the burial.','Sir Gawaine and Sir Ector buried him'],
    ],'The body becomes a grave occupant. The precise grave site and physical memorial form are unspecified.'),
    scene('The ascent on foot to Nacien’s hermitage','gawaine-ector-nacien-mountain-ascent',[
      ['gawaine','Rides to the rough mountain, ties his horse and ascends on foot.','tied their horses'],
      ['ector-de-maris','Walks up with Gawaine.','went on foot to the hermitage'],
      ['nacien','Gathers greens in the small enclosure beside his chapel.','gathered worts'],
    ],'The horses stay below; the hermitage is physically reached now. Keep Nacien distinct from the ancient ancestor or tomb-name unless explicitly linked.'),
    scene('The request for confession and counsel','nacien-hermitage-confession-request',[
      ['nacien','Greets the knights and agrees to hear confession.','I am ready'],
      ['gawaine','Requests confession and identifies their purpose.','for to be confessed'],
      ['ector-de-maris','Shares the explanation of their identities.','they told him so much'],
    ],'Agreement to hear them is not proof all later required penance will be accepted.'),
    scene('The two visions recounted','nacien-hermitage-visions-retold',[
      ['gawaine','First recounts his chapel vision.','Gawaine first'],
      ['ector-de-maris','Then relates his own vision.','Ector told him all'],
    ],'Nacien listens. Embedded dream content remains separate from present physical cast.'),
    scene('The meadow and Round Table interpreted','nacien-hermitage-meadow-symbolism',[
      ['nacien','Interprets meadow and bulls through humility, patience and the fellowship’s sin.','By the bulls is to understand the fellowship'],
    ],'The two knights remain listeners. The symbolism does not add an actual herd here.'),
    scene('Galahad, Percivale and Bors identified','nacien-hermitage-three-bulls-identity',[
      ['nacien','Names Galahad, Percivale and Bors as the white bulls and explains Bors’s spot.','the third that had a spot signifieth Sir Bors'],
    ],'The three are absent. His account of Bors’s once-lost virginity is interpretation consistent with the prior reported conception, not a new encounter.'),
    scene('The quest’s losses and the single returning bull foretold','nacien-hermitage-quest-losses-prophecy',[
      ['nacien','Foretells deaths among the questers and only one white bull’s return.','there shall die many of them'],
    ],'Future deaths and returns remain predictions, not current mass casualties or an identification of the survivor beyond this cut.'),
  ]},
  {book:16,chapter:4,scenes:[
    scene('Nacien interprets the shared chair and fruitless search','nacien-hermitage-chair-explanation',[
      ['nacien','Explains the chair as lordship and predicts the brothers will not find the Grail.','the chair betokeneth mastership and lordship'],
    ],'Ector is addressed with Gawaine present. Launcelot remains an absent subject.'),
    scene('Launcelot’s humility and hair garment interpreted','nacien-hermitage-hair-explanation',[
      ['nacien','Interprets Launcelot’s changed clothing as his penitential hair garment.','the hair that he weareth daily'],
    ],'His account does not enact a new clothing transfer or transport Launcelot here.'),
    scene('The dream ass explained','nacien-hermitage-ass-explanation',[
      ['nacien','Explains the dream ass as meekness.','an ass betokeneth meekness'],
    ],'Do not change Launcelot’s real horse into an ass.'),
    scene('The well and Launcelot’s approach to the Grail interpreted','nacien-hermitage-well-explanation',[
      ['nacien','Interprets the well through grace, desire and Launcelot’s humility.','the well betokeneth the high grace of God'],
    ],'The explanation combines dream and spiritual significance, not a new direct Grail visit.'),
    scene('The punishment and return to Camelot foretold','nacien-hermitage-launcelot-punishment-prophecy',[
      ['nacien','Foretells twenty-four days of punishment and a later return to Camelot.','four and twenty days long'],
    ],'The twenty-four years of service to the devil is his retrospective interpretation; do not overwrite the earlier fourteen-year confession duration or calculate one forced chronology.'),
    scene('The hand, bridle and candle interpreted','nacien-hermitage-hand-symbolism',[
      ['nacien','Explains the hand as Holy Ghost, bridle as abstinence and candle as Christ’s way.','the bridle signifieth abstinence'],
    ],'Interpretive identity does not add a physical divine visitor to the hermitage.'),
    scene('The warning about charity, abstinence and truth','nacien-hermitage-three-failings',[
      ['nacien','Explains three failings as charity, abstinence and truth.','these three things failed'],
    ],'The earlier voice said two things failed; preserve the numerical discrepancy instead of rewriting either source passage.'),
  ]},
  {book:16,chapter:5,scenes:[
    scene('Gawaine asks why adventures elude them','nacien-hermitage-gawaine-adventure-question',[
      ['gawaine','Acknowledges the counsel and asks why adventures are scarce.','tell me why we met not'],
    ],'Nacien remains his interlocutor and Ector is still nearby until the later explicit departure.'),
    scene('Nacien contrasts Gawaine with the penitent Launcelot','nacien-hermitage-gawaine-launcelot-comparison',[
      ['nacien','Rebukes Gawaine’s murders and contrasts Launcelot’s penitence and future holy death.','yet shall he die right an holy man'],
    ],'Launcelot’s future death and future abstention from killing until Camelot remain predictions, not present state changes.'),
    scene('The warning that the quest will bring shame','nacien-hermitage-parting-warning',[
      ['gawaine','Asks whether their sins make continuing fruitless.','it will not avail us to travel'],
      ['nacien','Predicts shame for a hundred such knights.','an hundred such as ye be'],
    ],'The two visitors commend him to God; the hundred are rhetorical subjects, not an assembled company.'),
    scene('Nacien urges Gawaine to accept counsel','nacien-hermitage-gawaine-recalled',[
      ['nacien','Calls Gawaine back and urges repentance through the old-tree metaphor.','the bare rind'],
    ],'Ector has gone below by the next cut. Do not retain him through this private final exchange.'),
    scene('Gawaine excuses himself and rejoins Ector','gawaine-ector-nacien-hill-foot-reunion',[
      ['gawaine','Uses Ector’s wait as an excuse and descends to rejoin him.','came to Ector'],
      ['nacien','Urges him again to accept counsel before he leaves.','thou were better to be counselled'],
      ['ector-de-maris','Waits below and resumes his horse with Gawaine.','abideth me yonder beneath the hill'],
    ],'This cut spans separated endpoints: Nacien above, Ector below, Gawaine descending. Final individual endpoints must not co-locate all three.'),
    scene('The forester’s lodging and the next departure','gawaine-ector-forester-lodging-route',[
      ['gawaine','Lodges with a forester and leaves next morning.','on the morn they departed'],
      ['ector-de-maris','Shares the lodging and long uneventful onward ride.','rode long or they could find any adventure'],
    ],'The anonymous forester is host, not a continuing companion. The next chapter switches strands rather than following these two.'),
  ]},
  {book:16,chapter:6,scenes:[
    scene('Bors meets the religious man riding an ass','bors-ass-riding-confessor-road',[
      ['bors-younger','Meets and greets a religious man after leaving Camelot.','When Bors was departed from Camelot'],
      ['bors-scarlet-garment-confessor','Rides an ass and recognizes a Grail quester.','a religious man riding on an ass'],
    ],'This strand restarts after Bors’s departure, not necessarily after Gawaine’s Michaelmas. The confessor is not automatically Nacien.'),
    scene('The quest and the need for confession discussed','bors-confessor-quest-conversation',[
      ['bors-younger','Asks counsel for the quest and mentions its earthly honour.','much earthly worship'],
      ['bors-scarlet-garment-confessor','Emphasizes purity through confession.','that is pure confession'],
    ],'The counsellor redirects the worldly motive; success remains future.'),
    scene('Confession and bread and water at the hermitage','bors-confessor-hermitage-confession-meal',[
      ['bors-younger','Dismounts, removes armour, confesses and eats bread with water.','there he was clean confessed'],
      ['bors-scarlet-garment-confessor','Hosts him overnight and shares the simple meal.','drank water together'],
    ],'The religious man’s hermitage is now reached. No wine or meat is present.'),
    scene('The dietary penance accepted','bors-confessor-bread-water-vow',[
      ['bors-scarlet-garment-confessor','Prescribes the same diet until the Grail table and predicts few companions.','there shall be but few'],
      ['bors-younger','Accepts the restriction and asks how the man knows his future seat.','I agree me thereto'],
    ],'A binding present undertaking, not an already achieved Grail feast.'),
    scene('The scarlet garment and Bors’s chastity','bors-confessor-scarlet-garment',[
      ['bors-younger','Removes his shirt and receives a scarlet coat for the quest.','so he did'],
      ['bors-scarlet-garment-confessor','Gives the substitute garment and recognizes Bors’s otherwise chaste life.','a scarlet coat'],
    ],'Elian le Blank is an absent retrospective son, with spelling variants and earlier genealogical tension retained for canonical review.'),
    scene('Bors departs and sees the bird upon the dry tree','bors-dry-tree-bird-arrival',[
      ['bors-younger','Arms, leaves and sees a great bird with young dead from hunger in a dry tree.','dead for hunger'],
    ],'The bird spectacle is narrated as witnessed waking action, not a dream. The confessor stays behind.'),
    scene('The great bird dies and its young revive','bors-dry-tree-bird-sacrifice',[
      ['bors-younger','Witnesses the great bird bleed to death and its young revive through the blood.','the young birds took the life'],
    ],'Track the adult’s explicit death separately from the young birds’ revival. Later symbolism must not erase the witnessed episode.'),
    scene('Bors rides on to the high tower','bors-high-tower-evensong-lodging',[
      ['bors-younger','Recognizes a sign, leaves the unmoving bird and finds lodging in a high tower at evensong.','a strong tower and an high'],
    ],'No adult-bird resurrection is stated. The tower’s hosts are introduced in the next chapter.'),
  ]},
  {book:16,chapter:7,scenes:[
    scene('The lady of the tower welcomes Bors','bors-young-tower-lady-supper',[
      ['bors-younger','Is unarmed and seated beside the young hostess for supper.','made him to sit down by her'],
      ['bors-land-dispute-young-lady','Welcomes him joyfully and offers meat and delicacies.','flesh and many dainties'],
    ],'The offered meat is not yet eaten. Unnamed attendants lead him into the high tower.'),
    scene('Bors keeps his dietary penance','bors-young-tower-lady-bread-water',[
      ['bors-younger','Requests water and eats soaked bread in obedience to his penance.','he made sops therein'],
      ['bors-tower-water-squire','Brings the requested water.','so he brought him'],
      ['bors-land-dispute-young-lady','Asks about the food and accepts his explanation.','loth to displease him'],
    ],'Bors actually keeps the diet here. The water-serving squire is not automatically the later challenge messenger.'),
    scene('The squire announces the challenge for the land','bors-tower-challenge-message',[
      ['bors-tower-challenge-squire','Warns that a champion must face Pridam tomorrow to preserve land and castle.','against Pridam le Noire'],
    ],'Bors and hostess hear the message. The sister and champion are reported adversaries, not yet present.'),
    scene('Bors offers comfort to the threatened lady','bors-tower-hostess-distress',[
      ['bors-land-dispute-young-lady','Mourns threatened dispossession as unjust.','disherited without reason and right'],
      ['bors-younger','Offers comfort after hearing her.','I shall comfort you'],
    ],'Her claim needs its forthcoming explanation; an offer of comfort is not yet the formal combat undertaking.'),
    scene('King Aniause’s grant and the elder woman’s rule recalled','bors-tower-aniause-history',[
      ['bors-land-dispute-young-lady','Recounts Aniause’s grant, the older woman’s abuses and expulsion, and her own succession.','betook it me'],
    ],'The dead king and earlier victims are historical subjects, not physical attendees. Preserve the source’s relationship as sister without inventing parents.'),
    scene('The war and threatened loss of the tower recounted','bors-tower-land-war-account',[
      ['bors-land-dispute-young-lady','Reports renewed war after Aniause’s death and the remaining tower’s peril.','that worthy king was dead'],
    ],'The king’s death is offstage report. The hostile older lady has not yet seized this tower.'),
    scene('Bors undertakes to fight Pridam le Noire','bors-tower-pridam-combat-undertaking',[
      ['bors-younger','Asks about Pridam and undertakes tomorrow’s combat.','shall fight with that Pridam le Noire'],
      ['bors-land-dispute-young-lady','Describes Pridam as the most feared man in the land.','the most doubted man of this land'],
    ],'An actual undertaking is made; the duel remains future.'),
    scene('The challenge accepted and the night upon the floor','bors-tower-floor-night',[
      ['bors-land-dispute-young-lady','Sends word that a champion is ready.','sent word that she was purveyed'],
      ['bors-younger','Refuses a bed and lies on the floor for the night.','laid him on the floor'],
    ],'The following statement about continuing this practice summarizes his vow; do not create an item called a prison bed or infer outdoor lodging.'),
  ]},
  {book:16,chapter:8,scenes:[
    scene('Bors dreams of the white and black birds','bors-tower-two-birds-dream',[
      ['bors-younger','Dreams of a large white bird offering riches and a smaller black bird asking service.','two birds'],
    ],'These speaking dream birds are distinct from the real sacrificial bird and young. Their colour meaning remains unrevealed.'),
    scene('The vision of the feeble chair and the two lilies','bors-tower-chair-lilies-dream',[
      ['bors-younger','Dreams of a rotten chair and two lily-like flowers separated by a good man.','wormeaten and feeble'],
    ],'No actual new chair, plants or visitor enters the tower.'),
    scene('The warning against saving rotten wood at the flowers’ expense','bors-tower-rotten-wood-warning-dream',[
      ['bors-younger','Hears a dream warning against losing the flowers to save rotten wood.','succour the rotten tree'],
    ],'The warning’s identities are deferred; do not reveal the later ethical choice in current reader state.'),
    scene('Bors wakes and attends service with his host','bors-tower-morning-service',[
      ['bors-younger','Wakes, dresses and attends chapel service.','he awaked and made a sign of the cross'],
      ['bors-land-dispute-young-lady','Greets him and accompanies him to chapel.','heard their service'],
    ],'Return to waking physical action.'),
    scene('Bors arms and declines food before battle','bors-tower-armed-escort-departure',[
      ['bors-younger','Arms, refuses food until the duel and mounts.','till I have done my battle'],
      ['bors-land-dispute-young-lady','Offers a morsel before combat.','take a little morsel'],
    ],'A company of knights and men escorts him. Final cast must include the unnamed escort rather than invent named Round Table attendants.'),
    scene('The sisters dispute the land before the challenge','bors-land-dispute-sisters-field',[
      ['bors-land-dispute-young-lady','Accuses her sister of taking lands granted by Aniause.','ye have done me wrong'],
      ['bors-land-dispute-elder-lady','Demands combat or withdrawal.','your knight withdraw him'],
    ],'Bors and escorts are at the field; the sisters now meet directly.'),
    scene('The terms of the combat proclaimed','bors-pridam-combat-proclamation',[],
      'An unnamed crier announces that the winner’s lady will hold all the land. Both parties remain at the field; no result is yet established.'),
    scene('The mounted clash wounds both champions','bors-pridam-mounted-clash',[
      ['bors-younger','Meets Pridam in a mounted charge and is sorely wounded.','they wounded either other sore'],
      ['pridam-le-noire','Pierces armour in the reciprocal clash as both spears shatter.','the spears flew in pieces'],
    ],'Both are injured; no anatomical placement is specified in this cut.'),
    scene('The combat continues on foot','bors-pridam-foot-duel',[
      ['bors-younger','Falls, rises and trades deep sword wounds with unexpected difficulty.','greater defence in that knight'],
      ['pridam-le-noire','Fights strongly and wounds Bors severely.','wounded Sir Bors full evil'],
    ],'Both horses fall between their legs without explicit deaths. Both champions bleed; do not auto-heal Bors after victory.'),
    scene('Bors presses Pridam and tears off his helm','bors-pridam-helm-stripped',[
      ['bors-younger','Presses the tiring foe, tears off his helm and strikes his face with the sword’s flat.','the flat of his sword'],
      ['pridam-le-noire','Retreats in fear and falls onto his back.','he fell upright'],
    ],'Upright here is retained historical wording for the fall; do not change the source. The flat blows do not behead him.'),
    scene('Pridam submits and the elder lady flees','bors-pridam-submission-elder-flight',[
      ['pridam-le-noire','Begs mercy and promises allegiance to Bors’s lady.','never to war against thy lady'],
      ['bors-younger','Spares the defeated champion.','Bors let him be'],
      ['bors-land-dispute-elder-lady','Flees with her knights.','the old lady fled'],
    ],'Pridam survives under an actual promise. The older lady’s flight is not her death.'),
  ]},
  {book:16,chapter:9,scenes:[
    scene('The young lady’s homage and lands restored','bors-young-lady-restored-land',[
      ['bors-younger','Requires homage from landholders and expels refusers.','they that would not were chased out'],
      ['bors-land-dispute-young-lady','Is restored to her estate.','come to her estate again'],
    ],'Restoration now actually follows the duel; unspecified recalcitrant tenants are expelled, not explicitly slain.'),
    scene('Bors refuses riches and departs','bors-restored-lady-reward-refusal',[
      ['bors-younger','Refuses riches and leaves after peace is established.','he refused it'],
      ['bors-land-dispute-young-lady','Thanks him and offers wealth.','would have given him great riches'],
    ],'No reward items enter his inventory. His recent wounds have no explicit cure yet.'),
    scene('The night with another hostess','bors-known-hostess-night-lodging',[
      ['bors-younger','Rides until night and receives lodging.','rode all that day till night'],
      ['bors-later-recognizing-hostess','Recognizes him and welcomes him joyfully.','a lady which knew him well enough'],
    ],'A second hostess, not automatically the restored lady. No name or kinship is supplied.'),
    scene('The ride to the forest crossroads','bors-forest-crossroads-midday',[
      ['bors-younger','Departs at dawn and reaches the forest encounter at midday.','unto the hour of midday'],
    ],'The hostess stays behind. The road forks matter to the following simultaneous dangers.'),
    scene('Lionel bound and beaten by two knights','bors-crossroads-lionel-thorn-beating',[
      ['bors-younger','Sees two knights abusing his brother at the fork.','two knights that led Lionel'],
      ['lionel','Is stripped, bound on a hackney and beaten with thorns while remaining silent.','the blood trailed down'],
    ],'Lionel is living and bleeding in many places. The two unnamed captors and their thorn implements need final collective and item review.'),
    scene('Bors sees the abducted maiden on the other road','bors-crossroads-abducted-maiden',[
      ['bors-younger','Turns to rescue Lionel but sees another threat on the other side.','dressed him to rescue him'],
      ['bors-crossroads-abducted-maiden','Cries for help while being taken toward concealment.','Saint Mary succour your maid'],
      ['bors-crossroads-maiden-abductor','Tries to hide her deeper in the forest.','the thickest place of the forest'],
    ],'Lionel and his captors continue on the separate route. Seeing both does not co-locate the two hostile groups as one party.'),
    scene('The maiden appeals for rescue','bors-crossroads-maiden-appeal',[
      ['bors-crossroads-abducted-maiden','Invokes faith, knighthood and Arthur to plead rescue from sexual violence.','suffer me not to be shamed'],
    ],'Bors hears while the abductor still controls her. The threatened assault is not narrated as already completed.'),
    scene('Bors weighs the two dangers','bors-crossroads-rescue-dilemma',[
      ['bors-younger','Fears Lionel’s death and the maiden’s rape and cannot decide.','there he nyst not what to do'],
    ],'His anticipated outcomes are fears, not proof that either has happened.'),
    scene('The prayer for Lionel and the choice to rescue the maiden','bors-crossroads-maiden-rescue-choice',[
      ['bors-younger','Prays that Lionel be spared and chooses to help the maiden.','I shall succour this maid'],
    ],'The choice is made; actual rescue and Lionel’s fate follow later. Do not mark either resolved here.'),
  ]},
  {book:16,chapter:10,scenes:[
    scene('Bors challenges the maiden’s abductor','bors-maiden-abductor-challenge',[
      ['bors-younger','Threatens the abductor and demands release.','let your hand off that maiden'],
      ['bors-crossroads-maiden-abductor','Sets the maiden down and prepares without a spear.','he lacked his spear'],
    ],'The maiden is released from his immediate grasp but still endangered until the clash.'),
    scene('The abductor wounded and rendered unconscious','bors-maiden-abductor-left-shoulder-wound',[
      ['bors-younger','Pierces the shield and armour at the left shoulder and knocks the foe down.','on the left shoulder'],
      ['bors-crossroads-maiden-abductor','Swoons as Bors withdraws his spear.','there he swooned'],
    ],'The abductor is alive but unconscious; no death is narrated.'),
    scene('The maiden delivered and given the attacker’s horse','bors-maiden-rescue-horse-transfer',[
      ['bors-younger','Takes the wounded man’s horse and mounts the rescued woman on it.','took the horse of the wounded knight'],
      ['bors-crossroads-abducted-maiden','Asks to be returned to where she was taken.','lead me there as this knight had me'],
    ],'The attacker’s horse changes possession without an explicit gift. Bors escorts her away; the wounded man stays behind.'),
    scene('The maiden identifies her cousin and recounts her abduction','bors-rescued-maiden-cousin-account',[
      ['bors-crossroads-abducted-maiden','Identifies the assailant as her cousin and reports yesterday’s abduction.','he is my cousin'],
      ['bors-younger','Asks who the assailant was.','What knight was he'],
    ],'Her claim that five hundred would die is counterfactual, not an actual battle or casualty count.'),
    scene('The twelve searching knights arrive','bors-maiden-twelve-searchers',[
      ['bors-crossroads-abducted-maiden','Tells the arriving searchers of her rescue.','she told them all'],
    ],'Twelve unnamed knights arrive and invite Bors to her father, an absent great lord. Do not invent names or bring the father here.'),
    scene('Bors declines the invitation and follows Lionel’s trail','bors-lionel-horse-trail-search',[
      ['bors-younger','Declines hospitality, leaves and follows the captors’ horse tracks.','by the trace of their horses'],
    ],'The maiden and searchers separate from him. Their destination is not directly shown reached.'),
    scene('The false religious man reports Lionel dead','bors-false-religious-man-death-report',[
      ['bors-younger','Overtakes a religiously dressed rider and explains his search.','I seek my brother'],
      ['bors-false-priest-tempter','Rides a strong black horse and falsely reports Lionel dead.','for truly he is dead'],
    ],'Gate the falsehood’s later explanation; report provenance must prevent a confirmed death state for Lionel.'),
    scene('Bors mistakes the apparent corpse for Lionel and swoons','bors-apparent-lionel-body-bush',[
      ['bors-false-priest-tempter','Shows a seemingly newly slain body in a bush.','a new slain body lying in a bush'],
      ['bors-younger','Believes it resembles Lionel and faints in grief.','it seemed him well'],
    ],'The apparent corpse is not established as Lionel’s physical body. Preserve perception and mistaken belief separately.'),
    scene('Bors mourns the supposed death','bors-apparent-lionel-mourning',[
      ['bors-younger','Recovers and laments his supposed separation from Lionel.','when he came to himself'],
    ],'His mourning does not confirm the deceptive report.'),
    scene('The apparent corpse carried to the deceptive chapel','bors-false-chapel-marble-tomb',[
      ['bors-younger','Carries the apparent body on his saddle and asks for a burial chapel.','put it upon the arson of his saddle'],
      ['bors-false-priest-tempter','Leads him to an apparent chapel by a tower and helps place it in a marble tomb.','put him into a tomb of marble'],
    ],'This is a deceptive apparent burial setting, later vanished. Do not give the living Lionel a permanent grave or infer actual interment elsewhere.'),
  ]},
  {book:16,chapter:11,scenes:[
    scene('The false priest proposes to leave the apparent corpse','bors-false-chapel-postponed-service',[
      ['bors-false-priest-tempter','Proposes leaving the body until a service tomorrow.','we will come here again'],
    ],'Bors hears the proposal; the service is promised, not performed.'),
    scene('Bors requests an interpretation of his visions','bors-false-priest-interpretation-request',[
      ['bors-younger','Asks whether the man is a priest and relates birds, wood and flowers.','be ye a priest'],
      ['bors-false-priest-tempter','Claims priesthood and invites the account.','Yea forsooth'],
    ],'The claim is not verified religious authority. The real great bird and dream birds remain distinct within the retelling.'),
    scene('The false interpretation of the birds','bors-false-priest-bird-deception',[
      ['bors-false-priest-tempter','Claims the white bird represents a woman whose refusal would cause her death.','she shall go die anon'],
    ],'This manipulative interpretation is reported counsel, not a reliable prophecy or a completed death.'),
    scene('The deceptive threat of Launcelot’s death','bors-false-priest-launcelot-death-threat',[
      ['bors-false-priest-tempter','Threatens Launcelot’s death if Bors refuses and blames him for Lionel’s supposed death.','thy cousin, shall die'],
    ],'Neither cousin is physically here. Do not set either dead from coercive false counsel.'),
    scene('Bors is pressed to accept the false counsel','bors-false-priest-coercive-choice',[
      ['bors-younger','Acknowledges hearing and fears causing Launcelot’s death.','that were me loth'],
      ['bors-false-priest-tempter','Presses responsibility and demands a choice.','Choose ye now'],
    ],'Understanding the explanation does not establish that Bors accepts its truth or agrees to sexual service.'),
    scene('The apparent court welcomes and unarms Bors','bors-deceptive-tower-court-welcome',[
      ['bors-false-priest-tempter','Leads Bors into the high tower.','he led Sir Bors into an high tower'],
      ['bors-younger','Is unarmed, dressed in an ermine-lined mantle and distracted by hospitality.','a mantle furred with ermine'],
    ],'Apparent knights, ladies and serving men surround him. Their later disappearance requires illusion-aware cast handling; the mantle is not assumed permanent inventory.'),
    scene('The rich hostess introduced','bors-deceptive-tower-hostess-introduction',[
      ['bors-deceptive-tower-hostess','Emerges richly dressed and is introduced as mistress of the court.','came out of a chamber'],
    ],'The servants’ claims of her wealth and exclusive love are unverified. Comparing her to Guenever does not make Guenever present.'),
    scene('The hostess offers love and riches','bors-deceptive-tower-hostess-offer',[
      ['bors-younger','Is abashed, returns her greeting and sits with her.','they sat down together'],
      ['bors-deceptive-tower-hostess','Requests his love and promises extraordinary wealth.','she besought him to be her love'],
    ],'No riches are yet transferred and no sexual agreement is made.'),
    scene('Bors fears breaking chastity','bors-deceptive-tower-chastity-distress',[
      ['bors-younger','Is distressed and unwilling to break chastity.','would not break chastity'],
    ],'His uncertainty concerns how to answer, not an accomplished sexual act.'),
  ]},
  {book:16,chapter:12,scenes:[
    scene('Bors refuses the hostess’s demand','bors-deceptive-hostess-refusal',[
      ['bors-deceptive-tower-hostess','Demands that he lie with her that night.','lie by me this night'],
      ['bors-younger','Firmly refuses while still believing Lionel dead.','I shall not do it in no manner wise'],
    ],'His reference to the supposed corpse remains mistaken belief, not confirmed death.'),
    scene('The threat to die for Bors’s refusal','bors-deceptive-hostess-death-threat',[
      ['bors-deceptive-tower-hostess','Takes his hand and threatens to die for his refusal.','I shall die for your love'],
      ['bors-younger','Says he will not see that.','that shall I never see'],
    ],'This is coercion, not proof that he has a duty to agree or that a death has happened.'),
    scene('The hostess and twelve attendants ascend the battlement','bors-deceptive-tower-battlement-threat',[
      ['bors-deceptive-tower-hostess','Ascends the high battlement with twelve women.','led with her twelve gentlewomen'],
      ['bors-battlement-spokeswoman','Threatens collective death unless Bors yields.','we must suffer death with our lady'],
    ],'Bors remains below. Twelve attendants plus the hostess total thirteen apparent women, not twelve total.'),
    scene('Bors holds to his refusal despite pity','bors-battlement-refusal-maintained',[
      ['bors-younger','Looks up with pity but will not sacrifice his own soul.','than he his'],
    ],'Their rich appearance does not authenticate the threat or establish human identity.'),
    scene('The apparent fall and the sign of the cross','bors-battlement-apparent-fall',[
      ['bors-younger','Sees the women apparently fall and blesses himself in astonishment.','they fell adown all at once'],
    ],'Do not record thirteen verified human deaths from an apparition whose setting immediately vanishes.'),
    scene('The tower, women and burial chapel vanish','bors-deceptive-court-chapel-vanishing',[
      ['bors-younger','Hears a terrible noise and finds tower, women and apparent burial chapel gone.','neither tower nor lady'],
    ],'The deceptive environment vanishes. Lionel’s apparent tomb is not a persistent grave location; the next reliable account must govern his state.'),
    scene('Bors gives thanks and resumes his journey','bors-after-deception-thanksgiving-departure',[
      ['bors-younger','Gives thanks, retrieves arms and horse and rides away.','took his arms and his horse'],
    ],'His normal equipment remains available. The apparent mantle’s fate is not narrated.'),
    scene('The arrival at the walled abbey','bors-walled-abbey-arrival',[
      ['bors-younger','Follows a bell on his right to a high-walled abbey and is admitted and unarmed.','closed with high walls'],
    ],'Unnamed abbey residents receive him. This actual abbey is distinct from the vanished chapel.'),
    scene('Bors recounts his adventures to the abbot','bors-walled-abbey-abbot-meeting',[
      ['bors-younger','Requests a holy counsellor and recounts his adventures.','told him all the adventure'],
      ['bors-visions-explaining-abbot','Receives him in a chapel and returns his greeting.','the Abbot, which was in a Chapel'],
    ],'An unnamed brother conducts Bors to the abbot. Do not merge this abbot with the false priest or original confessor.'),
    scene('The abbot postpones counsel until morning','bors-walled-abbey-night-rest',[
      ['bors-visions-explaining-abbot','Marvels at Bors’s grace and postpones interpretation until morning.','it is too late'],
    ],'Bors is directed to rest. The promised interpretation is not yet spoken.'),
  ]},
  {book:16,chapter:13,scenes:[
    scene('Bors hears mass and explains his dietary charge','bors-abbot-morning-diet-account',[
      ['bors-younger','Hears early mass and explains the bread-and-water charge.','eat bread and water'],
      ['bors-visions-explaining-abbot','Greets him the morning after his arrival.','bad him good morrow'],
    ],'Rich service the previous night does not expressly say he ate prohibited foods.'),
    scene('The great bird and its revived young interpreted','bors-abbot-sacrificial-bird-explanation',[
      ['bors-visions-explaining-abbot','Interprets the great bird’s blood and young through Christ and the Grail.','revived the chickens from death to life'],
    ],'Religious explanation follows the witnessed bird episode; it is not a new crucifixion or physical arrival.'),
    scene('The disputed land and the sisters interpreted','bors-abbot-sisters-symbolism',[
      ['bors-visions-explaining-abbot','Interprets Aniause and the two sisters through Christ, church and its adversary.','ye did your battle with right'],
    ],'Symbolic meaning does not erase the earlier actual duel or transform all historical landholders into supernatural beings.'),
    scene('The black and white birds explained','bors-abbot-two-birds-explanation',[
      ['bors-visions-explaining-abbot','Explains the black bird as church and the white as hypocrisy and the fiend.','by the white bird might men understand the fiend'],
    ],'This corrects the false priest’s manipulation; the dream’s colours must not be treated as universal moral rules for every earlier tournament.'),
    scene('Lionel’s survival and the false priest revealed','bors-abbot-lionel-survival-revelation',[
      ['bors-visions-explaining-abbot','Reveals the religious rider as a fiend and reports Lionel alive.','but he is yet on live'],
    ],'A corrective reliable report supersedes the deceptive death claim. Lionel remains offstage until directly encountered.'),
    scene('The deceptive ladies identified','bors-abbot-devil-ladies-reveal',[
      ['bors-visions-explaining-abbot','Identifies the apparent ladies as devils.','which were all devils'],
    ],'This reveal explains the apparent fall without creating dead human bodies.'),
    scene('Lionel and the two lilies interpreted','bors-abbot-lilies-lionel-explanation',[
      ['bors-visions-explaining-abbot','Names Lionel as rotten tree and the rescued woman and wounded abductor as the two flowers.','the one is a knight which was wounded'],
    ],'His symbolic account treats the thwarted assault as saving both from sin; it does not change the woman’s lack of consent or make the abductor’s threatened violence mutual desire.'),
  ]},
  {book:16,chapter:14,scenes:[
    scene('Bors departs and lodges with an old lady','bors-old-lady-lodging-after-abbot',[
      ['bors-younger','Leaves the abbot, rides all day and lodges with an old woman.','harboured with an old lady'],
    ],'The new anonymous hostess is not automatically the earlier rich tempter or either sister.'),
    scene('The yeoman announces the tournament','bors-valley-castle-tournament-yeoman',[
      ['bors-younger','Asks a fast-walking yeoman for adventure near a valley castle.','canst thou tell me of any adventure'],
      ['bors-plains-tournament-yeoman','Announces a contest between Earl of Plains and Hervin’s lady’s nephew.','The Earl of Plains'],
    ],'The announced leaders are not physically present in this conversation. Preserve the nephew’s ambiguous relational wording.'),
    scene('Bors seeks fellowship at the forest hermitage','bors-forest-entry-hermitage-approach',[
      ['bors-younger','Turns to a hermitage hoping to meet Lionel or another quester.','in the entry of the forest'],
    ],'His hope is distinct from the next cut’s actual reunion.'),
    scene('Bors finds Lionel alive','bors-lionel-hermitage-reunion',[
      ['lionel','Sits armed at the chapel entrance awaiting tomorrow’s tournament.','sat all armed'],
      ['bors-younger','Rejoices, dismounts and greets his living brother.','he had great joy of him'],
    ],'Direct physical survival now confirms the abbot’s report. The source later says Lionel goes in for harness despite already calling him armed; preserve this equipment layering.'),
    scene('Lionel accuses Bors of abandoning him','lionel-bors-hermitage-accusation',[
      ['lionel','Accuses Bors of abandoning him and threatens death.','now I ensure you but death'],
    ],'Bors is the present listener. Lionel’s account confirms captivity but does not narrate how he escaped the two captors.'),
    scene('Bors kneels and begs forgiveness','bors-lionel-hermitage-mercy-plea',[
      ['bors-younger','Kneels with hands raised and begs forgiveness.','holding up both his hands'],
      ['lionel','Rejects forgiveness and vows to kill him.','thou shalt have death for it'],
    ],'Threats remain unfulfilled; Bors is not dead.'),
    scene('Lionel mounts and demands combat','lionel-hermitage-mounted-threat',[
      ['lionel','Takes harness, mounts and demands Bors mount or face attack on foot.','mounted upon his horse'],
    ],'Their father King Bors is an absent genealogical reference. This is not a new appearance or resurrection of the father.'),
    scene('Bors refuses to fight his elder brother','bors-kneeling-lionel-horse-feet',[
      ['bors-younger','Refuses combat and kneels at his elder brother’s horse’s feet.','Lionel was born or he'],
      ['lionel','Ignores the appeal for brotherly love.','he recked not'],
    ],'The narrator attributes his will to the fiend; no separately embodied fiend is seen here.'),
    scene('Lionel tramples Bors unconscious','lionel-bors-horse-assault-swoon',[
      ['lionel','Rides over the kneeling Bors with his horse.','he rashed over him'],
      ['bors-younger','Is badly hurt and faints in fear of dying unconfessed.','he swooned of distress'],
    ],'Fear of death and unconsciousness do not establish death.'),
    scene('The attempted beheading and the hermit’s intervention','bors-protecting-hermit-intervention',[
      ['lionel','Dismounts and seizes Bors’s helm intending beheading.','to have smitten off his head'],
      ['bors-protecting-old-hermit','Runs forward and falls over Bors to protect him.','fell down upon Sir Bors'],
    ],'The old resident has heard the exchange. His intervention prevents this immediate beheading; Bors remains unconscious.'),
  ]},
  {book:16,chapter:15,scenes:[
    scene('The hermit pleads for Bors’s life','bors-hermit-lionel-mercy-plea',[
      ['bors-protecting-old-hermit','Pleads for mercy to himself and Bors and warns of sin.','have mercy upon me and on thy brother'],
    ],'Lionel hears; Bors remains beneath the protector.'),
    scene('Lionel threatens the protective priest','lionel-hermit-death-threat',[
      ['lionel','Threatens to kill the priest unless he moves.','I shall slay you'],
      ['bors-protecting-old-hermit','Prefers his own death to Bors’s.','I have lever ye slay me'],
    ],'The hermit is also called priest; these are one person, not two interveners.'),
    scene('Lionel kills the hermit','lionel-hermit-killing',[
      ['lionel','Kills the hermit with a violent sword blow.','his head yede backward'],
    ],'The next cut explicitly confirms the good man slain. Do not soften the killing into an uncertain wound or invent complete decapitation beyond the wording.'),
    scene('The renewed attempt to behead Bors','lionel-bors-helm-unlacing',[
      ['lionel','Unlaces Bors’s helm to strike off his head.','unlaced it'],
    ],'Bors is still alive and unconscious. The narrator’s would-have-killed statement is counterfactual.'),
    scene('Colgrevance arrives and draws Lionel away','colgrevance-bors-lionel-intervention',[
      ['colgrevance','Arrives, sees the slain hermit, dismounts and pulls Lionel from Bors.','took Lionel by the shoulders'],
      ['lionel','Is physically restrained from killing his brother.','drew him strongly aback'],
    ],'The dead hermit remains a body, not active clergy. Colgrevance is a new arrival rather than a previously hidden witness.'),
    scene('The threat against both knights','lionel-colgrevance-double-threat',[
      ['lionel','Threatens to kill Colgrevance and then Bors.','I shall slay you, and him after'],
      ['colgrevance','Questions whether Lionel truly means fratricide.','is this sooth'],
    ],'Both threatened men are still alive.'),
    scene('Colgrevance blocks another attack on Bors','colgrevance-blocks-bors-head-blow',[
      ['lionel','Rushes to strike Bors through the head.','would have smitten him through the head'],
      ['colgrevance','Places himself between them and challenges further violence.','ran betwixt them'],
    ],'The intended head wound to Bors is prevented; do not record it as an injury.'),
    scene('The duel begins','lionel-colgrevance-duel-opening',[
      ['lionel','Learns his opponent’s name and strikes through his helm.','gave him a great stroke through the helm'],
      ['colgrevance','Identifies himself and defends with his sword.','defended him right manfully'],
    ],'This actual duel begins after the intervention; Bors has not joined it.'),
    scene('Bors wakes and fears for both combatants','bors-wakes-lionel-colgrevance-duel',[
      ['bors-younger','Wakes in pain and fears either man’s death.','Bors rose up all anguishly'],
    ],'He sees the continuing duel but is not yet strong enough to separate them.'),
    scene('Bors cannot yet stand as Colgrevance weakens','bors-disabled-colgrevance-bleeding',[
      ['bors-younger','Cannot stand to intervene.','not so much might to stand on foot'],
      ['colgrevance','Loses much blood as his armour is pierced and faces death.','he had lost much of his blood'],
      ['lionel','Presses the duel with great fighting strength.','Lionel was of great chivalry'],
    ],'Colgrevance is dying but not yet explicitly dead; no anatomy beyond the armour strikes is specified.'),
    scene('Colgrevance calls for rescue','colgrevance-bors-rescue-appeal',[
      ['colgrevance','Calls on Bors to rescue him from the peril incurred saving Bors.','why come ye not'],
      ['lionel','Vows both men will die by his hand.','ye shall die both of my hand'],
    ],'Bors is struggling upright but has not prevented the next blow yet.'),
    scene('Bors rises and sees the slain hermit','bors-rises-hermit-death-discovery',[
      ['bors-younger','Stands, replaces his helm and first perceives the priest’s corpse.','perceived he first the hermit priest'],
    ],'His knowledge of the murder begins here although the reader witnessed it earlier. Colgrevance and Lionel remain in combat nearby.'),
  ]},
  {book:16,chapter:16,scenes:[
    scene('Colgrevance again appeals to Bors','colgrevance-final-rescue-appeal',[
      ['colgrevance','Again calls to Bors while accepting death if it saves him.','Why will ye let me die here'],
    ],'Bors and Lionel remain present; Colgrevance is still alive during the appeal.'),
    scene('Colgrevance’s helm struck off and his final prayer','colgrevance-helm-lost-final-prayer',[
      ['lionel','Strikes the helm from Colgrevance’s head.','smote off the helm'],
      ['colgrevance','Sees no escape and prays for mercy.','have mercy upon my soul'],
    ],'The helm is removed before the fatal stroke; do not turn this blow into an already completed beheading.'),
    scene('Lionel kills Colgrevance','lionel-colgrevance-fatal-stroke',[
      ['lionel','Strikes Colgrevance to the earth fatally.','bare him to the earth'],
    ],'The next sentence confirms Colgrevance slain. His later contradictory death in Book XX remains separately flagged.'),
    scene('Lionel renews the attack on Bors','lionel-bors-renewed-assault',[
      ['lionel','Attacks Bors after killing Colgrevance and makes him stoop.','he had slain Colgrevance'],
      ['bors-younger','Asks him to stop the fratricidal fight.','to leave this battle'],
    ],'The closing mercy wording is awkward in attribution; retain the source without forcing a sudden completed reconciliation.'),
    scene('Bors condemns the killings and prepares to defend himself','bors-drawn-sword-killings-rebuke',[
      ['bors-younger','Draws his sword weeping, condemns both killings and asks a miracle.','God show miracle upon us both'],
    ],'Lionel remains his opponent. The hermit and Colgrevance are corpses, not active participants.'),
    scene('Bors raises his hand to strike','bors-brother-stroke-prevented',[
      ['bors-younger','Raises his hand intending a defensive blow.','would have smitten his brother'],
    ],'The intended stroke has not landed and is interrupted by the next chapter’s voice.'),
  ]},
  {book:16,chapter:17,scenes:[
    scene('The voice forbids Bors to strike','bors-lionel-interrupting-voice',[
      ['bors-younger','Hears a warning to flee and not touch Lionel.','touch him not'],
    ],'The unseen voice prevents the blow; its conditional warning is not a completed killing.'),
    scene('The fiery cloud burns both shields','bors-lionel-fiery-cloud-shields',[
      ['bors-younger','Falls unconscious when a fiery cloud burns both shields.','both their two shields burnt'],
      ['lionel','Falls into the same prolonged swoon.','they fell both to the earth'],
    ],'Both shields are actually burned; no subsequent replacement is narrated here. The brothers are not killed by the flame.'),
    scene('Both brothers recover from their swoon','bors-lionel-cloud-awakening',[
      ['bors-younger','Recovers and sees his brother unharmed by the intervention.','his brother had no harm'],
      ['lionel','Wakes from the swoon alive.','when they came to themself'],
    ],'No harm concerns the intervention; it does not automatically erase every earlier wound or restore the burned shields.'),
    scene('Bors commanded to seek Percivale at the sea','bors-sea-direction-voice',[
      ['bors-younger','Is told to leave Lionel and seek Percivale at the sea.','Sir Percivale abideth thee there'],
    ],'Percivale is reported elsewhere, not physically at this scene.'),
    scene('The brothers exchange forgiveness','bors-lionel-forgiveness-parting',[
      ['bors-younger','Asks Lionel’s forgiveness before leaving.','forgive me for God’s love'],
      ['lionel','Grants forgiveness.','I do gladly'],
    ],'Forgiveness is now explicit, unlike earlier threats. The murdered men are not revived or their deaths undone.'),
    scene('The night at the coastal abbey','bors-coastal-abbey-night-voice',[
      ['bors-younger','Rides alone to a coastal abbey, rests and hears a voice in sleep directing him to sea.','in his sleep there came a voice'],
    ],'Lionel remains behind. The new instruction is a sleeping experience, distinct from the prior waking voice.'),
    scene('The ride through the broken wall to the shore','bors-coastal-abbey-broken-wall-shore-route',[
      ['bors-younger','Wakes, arms, mounts and leaves through a broken wall for the shore.','at a broken wall he rode out'],
    ],'The broken wall is an actual exit point; do not invent a formal gate or stable party.'),
    scene('Bors boards the white-samite ship','bors-white-samite-ship-night-boarding',[
      ['bors-younger','Dismounts, boards the white-covered ship and sleeps as it sails into darkness.','the ship departed into the sea'],
    ],'His horse’s disposition ashore or aboard is not stated. No companion can be identified by him in the darkness.'),
    scene('Bors discovers Percivale aboard','bors-percivale-ship-dawn-discovery',[
      ['bors-younger','Wakes and recognizes Percivale lying armed except for his helm.','knew he that it was Sir Percivale'],
      ['percivale','Is surprised and asks the still-helmed newcomer’s identity.','he asked him what he was'],
    ],'Percivale is physically present now. His thigh wound has no intervening explicit cure; do not restore it solely because he is armed.'),
    scene('Percivale recognizes Bors','bors-percivale-ship-recognition',[
      ['bors-younger','Smiles and removes his helm.','did off his helm'],
      ['percivale','Recognizes Bors and rejoices.','Then Percivale knew him'],
    ],'Recognition is asymmetric until Bors uncovers his face.'),
    scene('The two recount their temptations','bors-percivale-ship-shared-accounts',[
      ['bors-younger','Explains his boarding and exchanges temptation accounts.','by whose admonishment'],
      ['percivale','Shares his own experiences.','either told other of their temptations'],
    ],'The retellings share knowledge without reintroducing the fiends or their vanished settings.'),
    scene('The voyage and the wish for Galahad’s company','bors-percivale-sea-voyage',[
      ['bors-younger','Voyages and prays with Percivale.','every each comforted other'],
      ['percivale','Says they lack Galahad’s company.','We lack nothing but Galahad'],
    ],'Galahad remains absent. Variable forward and backward sailing does not establish a surveyed route. Retain the closing book transition as text.'),
  ]},
]
