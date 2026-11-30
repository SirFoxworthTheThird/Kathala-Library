const scene=(title,place,cast,findings,mode='direct')=>[title,cast.map(([id,status,evidence])=>[id,status,place,evidence]),findings,mode]
export const presenceBookSeventeen=[
  {book:17,chapter:1,scenes:[
    scene('Galahad’s unrecorded adventures after rescuing Percivale','galahad-post-rescue-unrecorded-journeys',[
      ['galahad','Rides many journeys after rescuing Percivale and completes unspecified adventures.','the story maketh here no mention'],
    ],'Do not invent scenes, named opponents or objects for explicitly unrecorded adventures.'),
    scene('The tournament beside the castle','galahad-seaward-castle-tournament-arrival',[
      ['galahad','Travels toward the sea and sees castle defenders losing a tournament.','he took his way to the sea'],
    ],'This tournament is not automatically Launcelot’s black-and-white contest or the announced Plains contest.'),
    scene('Galahad joins the threatened defenders','galahad-castle-defenders-rescue',[
      ['galahad','Joins the defenders, breaks his spear and fights with his sword.','the spear brake to pieces'],
    ],'Defenders are actually being slain at the entrance. Individual dead are unnamed; Galahad’s blows are not given an explicit casualty count.'),
    scene('Gawaine and Ector recognize Galahad','gawaine-ector-tournament-galahad-recognition',[
      ['gawaine','Recognizes Galahad’s white shield with red cross from the attacking party.','the white shield with the red cross'],
      ['ector-de-maris','Shares recognition and warns against fighting him.','Gawaine and Sir Ector de Maris'],
    ],'Both are physically among the attackers. Galahad’s title haut prince here does not merge him with Galahault of Surluse.'),
    scene('Gawaine wounded and his horse struck','galahad-gawaine-head-wound-tournament',[
      ['galahad','Strikes through Gawaine’s helm and coif to his head, continuing into the horse’s shoulder.','carved the horse’s shoulder in two'],
      ['gawaine','Falls with a severe head wound.','Gawaine fell to the earth'],
    ],'This new head wound is distinct from his prior left-side wound. The horse is catastrophically cut, but the exact death statement is not supplied.'),
    scene('Ector draws Gawaine aside','ector-gawaine-tournament-withdrawal',[
      ['ector-de-maris','Pulls Gawaine aside and avoids Galahad through prudence and kinship.','he drew him aside'],
    ],'Gawaine remains wounded with Ector; the uncle relationship concerns Ector and Galahad, not a newly invented Gawaine parentage.'),
    scene('The attackers routed and Galahad departs unseen','galahad-tournament-rout-private-departure',[
      ['galahad','Routs the outsiders and slips away after defenders pursue.','he stole away privily'],
    ],'The defenders do not learn his destination. Gawaine and Ector remain behind.'),
    scene('Gawaine recognizes the foretold blow and abandons the quest','gawaine-ector-quest-abandonment',[
      ['gawaine','Connects the blow to the sword prophecy and declares his quest ended.','I shall seek no further'],
      ['ector-de-maris','Says Gawaine’s quest seems finished.','your quest is done'],
    ],'Gawaine distinguishes Ector’s unfinished quest. His own decision is explicit; it does not immediately return him to Camelot.'),
    scene('The leech’s prognosis and Ector’s vigil','gawaine-tournament-castle-sickbed',[
      ['gawaine','Is carried into a castle, unarmed and put to bed with a month’s recovery prognosis.','whole within a month'],
      ['ector-de-maris','Stays until Gawaine is whole.','would not away till Gawaine were whole'],
    ],'The unnamed leech predicts survival. The summary of Ector’s stay is not an immediate completed cure at arrival.'),
    scene('Galahad’s night with Sir Ulfin','galahad-carboneck-ulfin-hermitage',[
      ['galahad','Reaches the Carboneck setting and lodges at a hermitage by nightfall.','benighted in an hermitage'],
      ['ulfin-galahad-hermit','Welcomes the errant knight.','the good man was fain'],
    ],'The source mentions Castle Carboneck then a hermitage; do not place the night in a castle bedroom. This Ulfin is not automatically an earlier court knight of similar name.'),
    scene('The nighttime summons','galahad-ulfin-hermitage-night-summons',[
      ['percivale-sister','Knocks and requests the knight from Sir Ulfin.','Sir Ulfin'],
      ['ulfin-galahad-hermit','Opens and wakes Galahad to meet her.','awaked Galahad'],
    ],'The woman’s personal kinship identity remains unrevealed to the knights until XVII.2; use a gated alias.'),
    scene('The promise of a great adventure and the departure','galahad-percivale-sister-hermitage-departure',[
      ['percivale-sister','Promises an extraordinary adventure within three days and asks him to follow.','within these three days'],
      ['galahad','Arms, mounts and follows her chosen route.','he would follow'],
    ],'Ulfin stays behind. The promise does not itself complete the adventure.'),
  ]},
  {book:17,chapter:2,scenes:[
    scene('The ride toward the sea called Collibe','galahad-sister-collibe-road',[
      ['percivale-sister','Rides swiftly toward the sea named Collibe.','the sea, the which was called Collibe'],
    ],'Galahad follows by the preceding explicit undertaking. Exact coast coordinates are unknown.'),
    scene('The welcome at the waterside castle','galahad-sister-waterside-castle',[
      ['percivale-sister','Enters her lady’s fortified waterside castle with Galahad.','the damosel’s lady'],
      ['galahad','Receives hospitality in the valley castle.','with Galahad'],
    ],'The unnamed mistress is distinct from the guiding woman. Running water encloses the castle; no bridge details are given.'),
    scene('The brief meal and sleep','galahad-waterside-castle-short-rest',[
      ['percivale-sister','Asks the duration of the stay and later arms him by torchlight.','armed him by torchlight'],
      ['galahad-waterside-castle-hostess','Permits only dinner and a short sleep.','slept a little'],
      ['galahad','Eats and sleeps briefly before being called.','he ate and slept a while'],
    ],'The text combines night arrival, all-this-day question and torchlight departure. Preserve the sequence without imposing a precise clock.'),
    scene('The departure and the uncertain gift wording','galahad-waterside-castle-child-gift',[
      ['galahad-waterside-castle-hostess','Gives the printed fair child and rich to Galahad.','a fair child and rich'],
      ['galahad','Departs mounted with the guide toward the sea.','they departed from the castle'],
    ],'Printed child is image-backed and retained, not silently corrected to shield. The child’s identity and subsequent transport are unspecified; final object/person modeling must preserve uncertainty.'),
    scene('The welcome from the waiting ship','galahad-bors-percivale-ship-shore-welcome',[
      ['bors-younger','Calls welcome from the ship with Percivale.','Bors and Percivale'],
      ['percivale','Joins the welcome to Galahad.','we have abiden you long'],
      ['galahad','Hears them and asks their identities.','he asked them what they were'],
    ],'The guide is ashore with Galahad. Recognition is not complete for him merely because they greet him by name.'),
    scene('The horses left ashore and saddles carried aboard','galahad-sister-horses-ashore-boarding',[
      ['percivale-sister','Directs both horses to be left and takes tack aboard.','I shall leave mine'],
      ['galahad','Leaves his mount and boards with saddle and bridle.','leave your horse here'],
    ],'Actual mounts stay ashore; the saddles and bridles come aboard. The reference of the crosses made on them remains textually ambiguous.'),
    scene('The ship departs and dawn approaches','four-questers-first-ship-departure',[
      ['galahad','Is received with the guide and recognized by the others.','received them both'],
      ['percivale-sister','Boards into the two knights’ welcome.','every each knew other'],
      ['bors-younger','Shares the welcoming company as wind drives the ship.','the two knights'],
      ['percivale','Sails with the reunited party toward dawn.','within a while it dawned'],
    ],'General mutual recognition does not pre-empt the later explicit sibling reveal; they can recognize her presence without knowing her kinship.'),
    scene('The questers exchange their adventures','four-questers-first-ship-accounts',[
      ['galahad','Removes helm and sword, hears the others’ adventures and thanks the guide.','had not the gentlewoman been'],
      ['bors-younger','Shares the account of escape from temptation.','their great temptations'],
      ['percivale','Exchanges adventures and knows no ordinary origin for the ship.','but of God’s grace'],
    ],'The sister remains aboard. Helm and sword are removed, not discarded overboard.'),
    scene('The wish for Launcelot’s company','four-questers-first-ship-launcelot-wish',[
      ['bors-younger','Wishes Launcelot were present.','if Launcelot, your father, were here'],
      ['galahad','Says that depends on divine pleasure.','but if it pleased Our Lord'],
    ],'Launcelot is absent; the wish does not bring him aboard.'),
    scene('The arrival between two rocks','four-questers-two-rocks-sea-swallow',[],
      'The vessel leaves Logris and reaches two great rocks with dangerous sea-swallow water. The four remain aboard; no landing on shore is possible, but another ship is accessible.'),
    scene('The transfer to the empty ship and its warning','four-questers-second-ship-warning-approach',[
      ['percivale-sister','Urges approach to the other ship and its adventures.','Go we thither'],
    ],'The four inspect the unoccupied rich vessel and its written Faith warning. Actual entry order follows next chapter, so do not force them all fully inside yet.'),
    scene('Percivale’s sister reveals her identity','percivale-sister-second-ship-reveal',[
      ['percivale-sister','Reveals herself as Pellinore’s daughter and Percivale’s sister and warns of faith.','I am thy sister'],
      ['percivale','Says he had not known her identity.','nay, to my witing'],
    ],'Canonical identity is shared with the guide, while kinship knowledge begins here. Pellinore is a genealogical reference, not physically present.'),
    scene('Percivale accepts the test of faith','percivale-second-ship-entry-resolution',[
      ['percivale','Rejoices at the kinship and resolves to enter despite the peril of unfaithfulness.','I shall enter therein'],
    ],'Resolution precedes the next chapter’s actual entry. Conditional perishing is not death.'),
  ]},
  {book:17,chapter:3,scenes:[
    scene('The four enter the second ship','four-questers-second-ship-entry',[
      ['galahad','Blesses himself and enters first.','Galahad blessed him'],
      ['percivale-sister','Enters next.','next the gentlewoman'],
      ['bors-younger','Follows the sister.','then Sir Bors'],
      ['percivale','Enters with Bors after the first two.','and Sir Percivale'],
    ],'All four are now explicitly aboard the second vessel.'),
    scene('The bed, silk crown and half-drawn sword','galahad-second-ship-bed-sword-inspection',[
      ['galahad','Approaches the bed and finds a silk crown and partly drawn sword.','a crown of silk'],
    ],'The sword lies at the feet of the bed, drawn over half a foot. It is not yet taken into Galahad’s custody.'),
    scene('The serpent and Ertanax bones described','narrative-commentary',[],
      'The narrator describes the haft’s two animal ribs and their attributed virtues. Calidone and Euphrates are provenance, not the ship’s current location; no living source animals are aboard.','commentary'),
    scene('Percivale and Bors fail to grip the sword','second-ship-sword-failed-grips',[
      ['percivale','Attempts and fails to grip the handle.','now have I failed'],
      ['bors-younger','Also tests the grip unsuccessfully.','Bors set his hand thereto and failed'],
    ],'Neither draws it fully or becomes owner. The one-worthy-handler claim remains predictive.'),
    scene('The warning against drawing the sword','galahad-second-ship-sword-inscription',[
      ['galahad','Reads blood-like letters warning against an unworthy drawing.','saw letters like blood'],
    ],'The inscription’s wounds and shame are conditional future consequences, not injuries suffered now.'),
    scene('Galahad’s hesitation and the sister’s assurance','galahad-sister-second-ship-sword-assurance',[
      ['galahad','Declines to touch the sword because of the warning.','I shall not set my hand thereto'],
      ['percivale-sister','Says the warning exempts him alone.','save all only to you'],
    ],'Her assurance does not itself enact the sword’s drawing.'),
    scene('The war of Labor and Hurlame recounted','sister-second-ship-labor-hurlame-history',[
      ['percivale-sister','Begins the account of Labor and newly baptized Hurlame at war.','King Labor'],
    ],'These are historical kings. Labor is father of the maimed king in this account; do not silently force this genealogy onto every Pelles/Pellam tradition.'),
    scene('Hurlame’s defeat and taking of the sword recalled','sister-second-ship-hurlame-sword-history',[
      ['percivale-sister','Recounts Hurlame’s defeat, flight to this ship and drawing of its sword.','there found this sword and drew it'],
    ],'An embedded past custody sequence, not a present theft from Galahad.'),
    scene('The killing of Labor and the wasting of the lands recalled','sister-second-ship-labor-death-history',[
      ['percivale-sister','Describes Hurlame killing Labor and the wasting of both realms.','for that dolorous stroke'],
    ],'This is a distinct narrated dolorous stroke tradition from Balin’s earlier stroke. Do not overwrite that episode or invent one global cause.'),
    scene('Hurlame’s death and removal from the ship recalled','sister-second-ship-hurlame-death-history',[
      ['percivale-sister','Recounts Hurlame’s death after resheathing and a later maiden’s removal of his body.','he fell down dead afore the bed'],
    ],'The corpse has already been cast out historically and is not under the current bed. The removing maiden remains unnamed and is not automatically the present sister.'),
  ]},
  {book:17,chapter:4,scenes:[
    scene('The scabbard and its poor girdle examined','four-questers-second-ship-scabbard',[],
      'All four examine the serpent-skin-like scabbard and poor girdle. Resemblance is not proof of material provenance; the sword is still at the bed.'),
    scene('The warning about the girdle’s appointed maker','four-questers-second-ship-girdle-inscription',[],
      'The inscription requires a lifelong virgin daughter of king and queen to replace the girdle. Its threatened death is conditional, not an injury or death of the present sister.'),
    scene('The reverse inscription examined','percivale-second-ship-reverse-inscription',[
      ['percivale','Asks to turn the sword and inspect its other side.','turn this sword'],
    ],'The reverse’s warning of future failure is not fulfilled by reading it. No particular person is named as turning it.'),
    scene('Nacien’s arrival at Turnance recounted','sister-second-ship-ancient-nacien-turnance',[
      ['percivale-sister','Tells of ancient Nacien, Mordrains’s brother-in-law, reaching Turnance.','the isle of Turnance'],
    ],'This is forty years after the Passion, not the current quest. The ancient Nacien is distinct from the active hermit pending explicit reconciliation.'),
    scene('Nacien’s discovery and the ninth-day departure recalled','sister-second-ship-ancient-nacien-discovery',[
      ['percivale-sister','Recounts Nacien’s discovery, eight-day stay and ninth-day wind-driven departure.','at the ninth day'],
    ],'The discovered ship and bed are historical states of the present objects, not duplicate current vessels.'),
    scene('The sword breaks before the giant recalled','sister-second-ship-ancient-sword-breaking',[
      ['percivale-sister','Describes Nacien praising then breaking the blade before the giant.','brake it in the middes'],
    ],'The break is historical and later repaired. It must not set the present blade broken.'),
    scene('The giant’s death and the meeting with Mordrains recalled','sister-second-ship-ancient-giant-mordrains',[
      ['percivale-sister','Recounts Nacien killing the giant and meeting Mordrains aboard another ship.','another ship where King Mordrains was'],
    ],'No killing weapon is specified after the blade breaks; do not invent a replacement. The old ship-to-ship meeting is not happening among the questers now.'),
    scene('Mordrains reunites the broken blade recalled','sister-second-ship-ancient-blade-repair',[
      ['percivale-sister','Relates Mordrains joining the pieces and resheathing the repaired sword.','they soldered as fair'],
    ],'The repair restores the historical blade before the current inspection. The account does not require a forge or new smith character.'),
    scene('The command to change ships recalled','sister-second-ship-ancient-transfer-warning',[
      ['percivale-sister','Tells of a warning voice and the two men moving to the other ship.','they went into the other ship'],
    ],'The warning’s conditional death is not a completed loss of either historical man.'),
    scene('Nacien’s right-foot wound recalled','sister-second-ship-ancient-nacien-foot-wound',[
      ['percivale-sister','Describes Nacien’s right-foot sword wound and its explanatory voice.','on the right foot'],
    ],'An unseen attacker is not assigned a physical identity. This wound is ancient and not inflicted on the contemporary hermit.'),
    scene('Galahad praises the sister’s knowledge','galahad-sister-second-ship-knowledge-praise',[
      ['galahad','Praises the guide’s knowledge after her account.','ye are right wise'],
    ],'Return explicitly to present dialogue; the sister and two other knights remain aboard.'),
  ]},
  {book:17,chapter:5,scenes:[
    scene('Pelles’ discovery of the ship recalled','sister-second-ship-pelles-discovery-history',[
      ['percivale-sister','Recounts Pelles’s hunt and finding the ship with one knight near Ireland.','toward Ireland'],
    ],'Pelles is named maimed king here. His companion refuses entry. This is an embedded past episode, not a current fifth passenger.'),
    scene('The wounding of Pelles through both thighs recalled','sister-second-ship-pelles-thigh-wounds',[
      ['percivale-sister','Explains Pelles’s spear wound through both thighs after partly drawing the sword.','through both the thighs'],
      ['galahad','Responds when she calls Pelles his grandfather.','said Galahad'],
    ],'The anticipated cure when they reach him is future. This maiming account differs from Balin’s stroke against Pellam; preserve the source tension.'),
    scene('The two hanging swords and the coloured spindles','four-questers-second-ship-hanging-swords-spindles',[],
      'The four inspect two swords above the bed head and naturally white, red and green spindles. These two hanging swords are additional to the rich partly drawn sword at the feet; do not collapse the inventory.'),
    scene('Eve’s branch brought from Paradise recalled','sister-second-ship-eve-branch-history',[
      ['percivale-sister','Begins the sacred history of Eve retaining a branch after expulsion.','she took with her the bough'],
    ],'Adam, Eve and Paradise are embedded historical subjects, not the ship’s physical cast or location.'),
    scene('The planting and the white tree recalled','sister-second-ship-white-tree-history',[
      ['percivale-sister','Describes planting the branch and its becoming a white tree.','as white as any snow'],
    ],'This is an account of material origin; no new tree grows aboard during the telling.'),
    scene('Abel’s conception and the tree’s greening recalled','sister-second-ship-green-tree-history',[
      ['percivale-sister','Relates Abel’s conception and the tree turning green.','there was Abel begotten'],
    ],'The historical conception is not a current pregnancy event for any quest character.'),
    scene('Abel’s death and the red tree recalled','sister-second-ship-red-tree-history',[
      ['percivale-sister','Recounts Cain killing Abel and the tree turning red as its offshoots die.','Cain slew Abel'],
    ],'These deaths belong to sacred history. The main tree survives while prior offshoots die; preserve the distinction.'),
    scene('Solomon’s knowledge and judgment recalled','sister-second-ship-solomon-knowledge-history',[
      ['percivale-sister','Introduces Solomon’s learning and adverse judgment of women through his wife.','Solomon, King David’s son'],
    ],'The text’s characterization is part of the historical account, not an editorial judgment about all women.'),
    scene('The promise of a woman of Solomon’s lineage recalled','sister-second-ship-solomon-woman-prophecy-history',[
      ['percivale-sister','Recounts the corrective promise of a woman bringing greater joy, identified as Mary.','the glorious Virgin Mary'],
    ],'This is a prophecy within ancient history, not a new appearance of Mary on the quest ship.'),
    scene('The promise of the last knight of Solomon’s blood recalled','sister-second-ship-solomon-knight-prophecy-history',[
      ['percivale-sister','Continues the voice’s promise of a virgin male descendant and final knight of the blood.','the last of your blood'],
    ],'The promised knight is not born or knighted during this retelling; do not conflate the promised woman and male descendant.'),
  ]},
  {book:17,chapter:6,scenes:[
    scene('Solomon wonders about his promised descendant','sister-second-ship-solomon-wonder-history',[
      ['percivale-sister','Continues the account of Solomon wondering about the descendant’s identity.','what his name might be'],
    ],'The present audience remains Galahad, Bors and Percivale; Solomon’s ignorance is historical.'),
    scene('Solomon tells his wife of the voice','sister-second-ship-solomon-wife-counsel-history',[
      ['percivale-sister','Relates Solomon telling his wife the voice’s message.','he told her all together'],
    ],'The unnamed wife is not physically aboard with the four questers.'),
    scene('The ship commissioned','sister-second-ship-solomon-ship-commission-history',[
      ['percivale-sister','Describes the wife’s durable-ship plan and Solomon summoning carpenters.','all the carpenters of the land'],
    ],'The carpenters are an embedded historical collective, not present crew.'),
    scene('The instructions to refashion David’s sword','sister-second-ship-david-sword-refashion-history',[
      ['percivale-sister','Recounts the instructions to retrieve David’s sword and remake pommel, hilt and sheath.','King David’s sword'],
    ],'This supplies the rich sword’s historical identity. Keep it distinct from Galahad’s already-owned stone sword and the two hanging swords.'),
    scene('The bed, sword and hemp girdle installed','sister-second-ship-bed-hemp-installation-history',[
      ['percivale-sister','Describes the completed ship, rich bed, sword placement and poor hemp girdles.','the girdles were of hemp'],
    ],'The king’s anger concerns the humble girdle. The odd pronoun in set her upon the bed’s head is retained without inventing a permanent human occupant.'),
    scene('The future maiden and new girdle foretold','sister-second-ship-future-girdle-history',[
      ['percivale-sister','Relates the wife’s expectation that a maiden will bring knights and a worthy replacement.','a maid shall bring other knights thereto'],
    ],'A future prediction within the past account, not yet the present replacement action.'),
    scene('The enduring silk covering made','sister-second-ship-silk-covering-history',[
      ['percivale-sister','Describes the ship’s silk covering made to resist weather and rot.','should never rot'],
    ],'An attributed extraordinary property, not a modern tested material specification.'),
    scene('The carpenter ordered to cut the red tree','sister-second-ship-red-tree-carpenter-history',[
      ['percivale-sister','Recounts the wife coercing a carpenter to cut the tree associated with Abel.','or else I shall destroy thee'],
    ],'The threat is not a completed killing of the carpenter.'),
    scene('The bleeding wood and the three spindles fashioned','sister-second-ship-three-spindles-history',[
      ['percivale-sister','Describes bleeding red wood and green and white wood made into three spindles fixed above the bed.','these three spindles were shapen'],
    ],'The account refers to surviving coloured wood despite the prior death of offshoots; do not invent a botanical reconciliation or paint the naturally coloured spindles.'),
    scene('Solomon praises the unexplained design','sister-second-ship-solomon-design-praise-history',[
      ['percivale-sister','Relates Solomon’s praise and his wife’s promise of early news.','tidings sooner than ye ween'],
    ],'The retained narrator transition leads into more ancient history. It does not change the four present participants or bring Solomon aboard now.'),
  ]},
  {book:17,chapter:7,scenes:[
    scene('Solomon’s sleeping vision of the ship’s consecration recalled','sister-second-ship-solomon-consecration-history',[
      ['percivale-sister','Continues with Solomon’s dream of angels sprinkling and inscribing the ship.','when he was on sleep'],
    ],'A sleeping vision inside an ancient account, not a present angelic boarding of the questers’ vessel.'),
    scene('The ship’s departure and final promise recalled','sister-second-ship-solomon-departure-history',[
      ['percivale-sister','Recounts Solomon seeing the letters, the ship departing and a voice promising his descendant’s rest.','the last knight of thy lineage shall rest in this bed'],
    ],'The ancient promise is not the present knight’s death or permanent retirement.'),
    scene('Solomon tells his wife of the ship recalled','sister-second-ship-solomon-wife-awakening-history',[
      ['percivale-sister','Ends this account with Solomon waking his wife to tell her the events.','awaked his wife'],
    ],'The historical pair are not current passengers.'),
    scene('The questers examine the bed and its document','percivale-second-ship-purse-document',[
      ['percivale','Takes a rich purse found under a cloth and reads its explanatory writ.','Percivale took it'],
    ],'The three knights examine the naturally coloured spindles while the sister remains aboard. Document handling is explicit; permanent retention is not.'),
    scene('Percivale’s sister offers the new girdle','galahad-sister-new-girdle-offer',[
      ['galahad','Asks where to find the appointed maker.','where shall we find the gentlewoman'],
      ['percivale-sister','Offers to supply the proper girdle herself.','I shall let make a girdle'],
    ],'Her answer precedes revealing an already made girdle; do not invent a new workshop session.'),
    scene('The girdle of hair, gold and precious stones revealed','sister-second-ship-hair-girdle-box',[
      ['percivale-sister','Opens a box and reveals the girdle made largely from her cut hair with gold and stones.','the greatest part of this girdle was made of my hair'],
      ['bors-younger','Thanks her for removing their difficulty.','ye have put us out of great pain'],
    ],'Her cutting and crafting occurred before the questers’ encounter, not now. The box is carried here; its origin is not supplied.'),
    scene('The girdle replaced and the sword and sheath named','sister-second-ship-girdle-replacement',[
      ['percivale-sister','Fits the girdle and names the sword and sheath.','Sword with the strange girdles'],
    ],'The sheath is called mover of blood. The earlier poor girdle is replaced, but its disposal is not narrated.'),
    scene('Galahad grips and receives the appointed sword','galahad-strange-girdles-sword-acquisition',[
      ['galahad','Successfully grips the handle and accepts girding with the sword.','he gripped about it'],
      ['percivale-sister','Girds Galahad around the waist with it.','she girt him about the middle'],
    ],'This is the actual acquisition of the ship’s sword. His earlier stone sword’s disposition is not stated; do not erase it or invent a handoff.'),
    scene('The sister’s joy and Galahad’s pledge','galahad-sister-service-pledge',[
      ['percivale-sister','Rejoices in fulfilling her role and says she no longer fears death.','Now reck I not though I die'],
      ['galahad','Pledges lifelong service as her knight.','all the days of my life'],
    ],'Her hypothetical acceptance of death is not her death point.'),
    scene('The return to the first ship and arrival at Carteloise','four-questers-carteloise-first-ship-return',[],
      'All four return to the first ship, sail without victuals and reach Carteloise in the Scottish marches next morning. The second vessel and its remaining bed, document and hanging swords are not carried over by implication.'),
    scene('The warning about Arthur’s enemies','galahad-sister-carteloise-port-warning',[
      ['percivale-sister','Warns the knights they will be attacked if their court is known.','ye should be assailed anon'],
      ['galahad','Trusts they will be delivered from the enemies.','shall deliver us from them'],
    ],'Bors and Percivale are present listeners. No horses are acquired during landing; the next chapter explicitly confirms their absence.'),
  ]},
  {book:17,chapter:8,scenes:[
    scene('The squire learns the visitors are Arthur’s knights','carteloise-court-identification-squire',[
      ['carteloise-questioning-squire','Asks their identity and returns to the cliff fortress after hearing it.','turned he again unto the cliff fortress'],
    ],'The three knights identify their court collectively; the guide remains with their party. No invented names are assigned to the squire or responders.'),
    scene('The warning from a gentlewoman','carteloise-warning-gentlewoman',[
      ['carteloise-warning-gentlewoman','Warns them to turn back after the horn sounds.','turn again if ye may'],
    ],'A new woman approaches; she is distinct from the sister already accompanying them. The knights refuse retreat.'),
    scene('The demand to surrender','carteloise-armed-surrender-demand',[],
      'Armed knights arrive and demand surrender or death. The three questers refuse. Neither the threat nor the response is a completed killing.'),
    scene('The three questers take their attackers’ horses','carteloise-three-captured-mounts',[
      ['percivale','Unhorses the foremost attacker and takes his mount.','Sir Percivale smote the foremost'],
      ['galahad','Likewise takes an attacker’s horse.','the same did Galahad'],
      ['bors-younger','Acquires another mount by unhorsing an attacker.','Bors served another so'],
    ],'All three lacked horses after ship travel. This confirms Bors did not bring his coastal mount aboard; the sister’s replacement mount is still unspecified.'),
    scene('The pursuit into the castle and the killing in the hall','carteloise-castle-hall-killings',[
      ['galahad','Pursues into the fortress with his fellows and fights dismounted.','the three knights after them'],
      ['bors-younger','Shares the sword assault inside the castle.','with their swords slew them down'],
      ['percivale','Reaches the hall during the lethal pursuit.','gat into the hall'],
    ],'Actual many deaths occur, unlike the earlier apparition. Individual attackers and three brothers require final collective resolution; the sister is not explicitly described following into the slaughter.'),
    scene('The knights debate responsibility for the deaths','carteloise-hall-killing-remorse',[
      ['bors-younger','Suggests divine permission explains their ability to kill the enemies.','I ween an God had loved them'],
      ['galahad','Rejects claiming personal right to divine vengeance.','the vengeance is not ours'],
    ],'Percivale shares the group’s remorse without a separate speech. Preserve the disagreement rather than replacing it with one unanimous interpretation.'),
    scene('The priest appears with the sacrament','carteloise-hall-priest-sacrament',[
      ['carteloise-hernox-priest','Comes from a chamber carrying the sacrament and is alarmed by the dead.','bare God’s body in a cup'],
      ['galahad','Removes his helm and kneels.','Galahad did off his helm'],
      ['bors-younger','Kneels with the other two knights.','so did his two fellows'],
      ['percivale','Assures the priest with his fellows of their Arthurian allegiance.','we be of King Arthur’s court'],
    ],'The bodies remain in the hall. The priest is living, not one of the earlier murdered clergy in the forthcoming account.'),
    scene('The priest hears their account and defends their deed','carteloise-hall-priest-killings-explanation',[
      ['carteloise-hernox-priest','Asks what happened and defends the deed, saying the dead were not christened.','they were not christened'],
      ['galahad','Says he repents believing them baptized.','I repent me much'],
    ],'The religious status is the priest’s corrective claim, not a license to rewrite earlier uncertainty or omit Galahad’s remorse.'),
    scene('The family’s earlier crimes recounted','carteloise-priest-hernox-family-history',[
      ['carteloise-hernox-priest','Recounts Hernox’s sons raping and killing their sister and imprisoning their father.','maugre her head'],
    ],'The sister was assaulted against her will. Her murder is reported past history; do not create mutual incestuous love or mistake her for Percivale’s living sister.'),
    scene('The destruction of religious houses and the prophecy recounted','carteloise-priest-religious-persecution-history',[
      ['carteloise-hernox-priest','Reports the brothers’ attacks on clergy and Hernox’s prophecy of three deliverers.','three servants of Our Lord'],
    ],'The account adds prior victims without placing them alive in this hall. Hernox’s request for confession was earlier today, not proof the rite has already occurred.'),
    scene('The priest’s explanation accepted','carteloise-galahad-explanation-acceptance',[
      ['galahad','Accepts the explanation that their swift victory accorded with divine pleasure.','never should we have slain so many men'],
    ],'This later assent follows his earlier caution; retain both stages of his reasoning.'),
    scene('The imprisoned earl brought into the hall','carteloise-hernox-prison-release-hall',[
      ['hernox','Is brought from prison and recognizes Galahad through revelation.','brought the Earl Hernox out of prison'],
    ],'He is alive at release though previously wounded near death. The agents who bring him are unspecified; this is not a prior acquaintance with Galahad.'),
  ]},
  {book:17,chapter:9,scenes:[
    scene('Hernox asks to die in Galahad’s arms','hernox-galahad-final-embrace',[
      ['hernox','Weeps and asks Galahad to hold him as he dies.','hold me in your arms'],
      ['galahad','Agrees to the dying earl’s request.','Gladly, said Galahad'],
    ],'The earl remains alive through this exchange; do not move his death earlier to prison release.'),
    scene('The command to heal the maimed king','galahad-carteloise-healing-command-voice',[],
      'All hear a voice directing Galahad to the maimed king for the awaited cure. No named embodied speaker is supplied; the king is elsewhere and not healed yet.'),
    scene('Hernox dies and is buried','hernox-death-burial-carteloise',[
      ['hernox','Dies after the command is heard.','the soul departed from the body'],
      ['galahad','Arranges fitting burial.','made him to be buried'],
    ],'Death and ordered burial are explicit. The grave’s exact location and form are not stated.'),
    scene('The four follow the white hart and lions','four-questers-white-hart-forest-valley',[
      ['galahad','Departs in the three-knight company following the white hart and four lions.','the three knights'],
      ['percivale-sister','Travels with the three through the waste forest.','Percivale’s sister with them'],
    ],'Bors and Percivale are the other two. All are described riding, but the sister’s mount was not acquired in the preceding horse-taking; preserve that custody gap.'),
    scene('The mass at the hermitage','white-hart-hermitage-mass',[
      ['white-hart-vision-explaining-priest','Prepares to sing mass of the Holy Ghost.','sing mass of the Holy Ghost'],
    ],'The travellers enter chapel after the hart and lions enter the establishment. The celebrant is distinct from the Carteloise priest.'),
    scene('The transformation at the altar','three-questers-hart-altar-transformation',[],
      'The three knights explicitly see the hart become a man and the four lions take man, lion, eagle and ox forms. This is a waking sacred manifestation during mass; the sister’s exact perception is not stated.'),
    scene('The passage through the unbroken window and the voice','three-questers-unbroken-window-manifestation',[],
      'The transformed company passes through an unbroken glass window. A voice explains the analogy with Mary’s virginity; the witnesses fall astonished amid brightness. Do not break the window or invent a doorway route.'),
    scene('The priest asked to explain the vision','white-hart-priest-vision-question',[
      ['white-hart-vision-explaining-priest','Hears the recovered knights’ account and recognizes the successful questers.','What thing have ye seen'],
    ],'Their temporary astonishment is not death. The priest asks what they saw rather than automatically sharing their perception.'),
    scene('The hart and evangelists interpreted','white-hart-priest-christ-evangelists-explanation',[
      ['white-hart-vision-explaining-priest','Identifies the hart with Christ and the four companions with the evangelists.','the four evangelists'],
    ],'Interpretive identities become known here. Do not retain ordinary wild animals permanently in the traveller party.'),
    scene('The day’s rest and morning departure','four-questers-hart-hermitage-departure',[],
      'The company stays the day, hears mass next morning and departs, leaving the religious host behind. They reach and pass a castle without yet entering.'),
    scene('The armed stranger calls after the travellers','four-questers-passed-castle-armed-caller',[
      ['sister-blood-custom-first-armed-knight','Rides after the company and calls them to listen.','a knight armed after them'],
    ],'The stranger is not yet attacking or identified by name; his demand follows in the next chapter.'),
  ]},
  {book:17,chapter:10,scenes:[
    scene('The armed knight seizes the sister’s bridle','sister-blood-castle-bridle-seizure',[
      ['sister-blood-custom-first-armed-knight','Demands the castle custom and seizes her bridle.','he took her by the bridle'],
      ['percivale-sister','Confirms she is a maiden.','a maid I am'],
      ['percivale','Orders her release and asserts a maiden’s freedom.','Let her go'],
    ],'Galahad and Bors are nearby. Seizing the bridle restrains her horse; the custom has not yet been fulfilled.'),
    scene('The silver dish and the blood custom demanded','sister-blood-castle-silver-dish-demand',[],
      'Ten or twelve armed knights arrive with women holding a silver dish. An unnamed knight demands a full dish of blood from the maiden’s right arm. The demand is not consent or completed bleeding.'),
    scene('The three refuse the demand','three-questers-blood-custom-refusal',[
      ['galahad','Denounces the custom and vows to protect the guide.','while that I live'],
      ['percivale','Would rather die than submit her.','I had lever be slain'],
      ['bors-younger','Joins the refusal.','And I also'],
    ],'The opposing knight threatens death. None of these declarations is an actual death.'),
    scene('The first attacking knights defeated and slain','three-questers-blood-castle-first-killings',[],
      'The three fight and kill the initial ten knights. The earlier ten-or-twelve estimate and subsequent ten count are both retained; do not fabricate two survivors or a precise named casualty roster.'),
    scene('The larger force renews the demand','three-questers-blood-castle-sixty-knights',[
      ['galahad','Rejects the larger force’s continued demand for the custom.','for nought speak ye'],
    ],'About sixty armed knights emerge. The three seek to avoid further fighting, but conditional safe withdrawal still requires the blood custom and is refused.'),
    scene('The battle with the Sword with the strange girdles','galahad-blood-castle-strange-girdles-battle',[
      ['galahad','Draws the newly acquired sword and kills attackers until nightfall.','with the strange girdles'],
      ['bors-younger','Fights with Galahad through the day.','his two fellows halp him'],
      ['percivale','Shares the sustained battle until darkness.','till it was night'],
    ],'This explicitly identifies the weapon used. Comparisons to a monster express observers’ amazement, not a physical transformation.'),
    scene('The offer of hospitality and a truce until morning','blood-castle-truce-offering-knight',[
      ['blood-castle-truce-knight','Offers overnight hospitality and sworn safe treatment until morning.','without any falsehood'],
    ],'The three are the addressees. The knight predicts they will agree after hearing the custom’s reason; that is not yet their agreement.'),
    scene('The sister urges acceptance of the lodging','four-questers-blood-castle-chapel-entry',[
      ['percivale-sister','Urges them to accept and not refrain for her sake.','spare not for me'],
      ['galahad','Agrees and enters with the party.','Go we'],
    ],'Bors and Percivale also enter and dismount. Hospitality is accepted, but the blood demand has not yet been accepted.'),
    scene('The reason for the custom requested','three-questers-blood-castle-custom-question',[],
      'The three knights ask the castle inhabitants to explain the custom. The response begins next chapter; no medical cure or bleeding has happened yet.'),
  ]},
  {book:17,chapter:11,scenes:[
    scene('The sick lady’s condition and proposed remedy explained','blood-castle-lady-illness-account',[],
      'An unnamed host explains the landholding lady’s long disease and an old man’s proposed anointing with a virgin king’s daughter’s blood. The old adviser is a past reported source, not a present physician. Preserve historical measle without assigning a modern diagnosis.'),
    scene('The sister offers her blood despite Galahad’s warning','sister-blood-offer-death-warning',[
      ['percivale-sister','Insists on giving blood tomorrow to avoid further battle despite the lethal risk.','tomorn I shall yield you your custom'],
      ['galahad','Warns that the required bleeding may kill her.','an ye bleed so much ye may die'],
    ],'Her insistence is explicit, but the custom was coercive and previously lethal. Do not present the act as a medically sound treatment or a completed cure yet.'),
    scene('The night’s lodging and morning mass','blood-castle-morning-sick-lady-arrival',[
      ['percivale-sister','After the night and mass asks for the sick lady to be brought.','bad bring forth the sick lady'],
      ['blood-castle-sick-lady','Is brought in visibly unwell.','evil at ease'],
    ],'The three fellows are present after lodging and mass. The sick woman is physically encountered now, distinct from the guide.'),
    scene('The sister bled to fill the dish','sister-right-arm-blood-dish-filling',[
      ['percivale-sister','Asks for bleeding and fills the dish, then says she is dying.','the dish was full'],
      ['blood-castle-sick-lady','Receives the donor’s request for prayers.','Madam, I am come to the death'],
    ],'An unnamed operator lets blood from the right arm specified by the custom. The speaker is still alive; the dish holds actual blood.'),
    scene('The knights staunch her wound too late','three-questers-sister-fatal-blood-loss',[
      ['percivale-sister','Swoons after fatal blood loss.','she might not live'],
      ['galahad','Lifts and staunches her with the two fellows.','Galahad and his two fellows start up'],
    ],'Bors and Percivale share the attempted aid. Bleeding is staunched but the source explicitly denies survival; death is still in the later communion cut.'),
    scene('The request for the barge and the prophecy of Sarras','sister-final-barge-burial-request',[
      ['percivale-sister','Wakes and requests sea burial transport to Sarras, predicting the brothers’ eventual graves there.','bury me not in this country'],
    ],'Percivale hears her request. Future Sarras arrivals and deaths are not enacted now; her boat must not be confused with the questers’ earlier ships.'),
    scene('The promise and the command that the questers separate','percivale-sister-request-accepted-voice',[
      ['percivale','Weeps and grants his sister’s request.','granted it her, weeping'],
    ],'An unseen voice orders the three to separate at prime tomorrow until reunion at the maimed king. The command is future, not an immediate disappearance of two companions.'),
    scene('The sister receives communion and dies','percivale-sister-communion-death',[
      ['percivale-sister','Receives communion and dies immediately afterward.','the soul departed from the body'],
    ],'This is the explicit death point. The administering person is not named; no resurrection is implied by later bodily transport.'),
    scene('The sick lady healed','blood-castle-lady-anointing-cure',[
      ['blood-castle-sick-lady','Is healed the same day through anointing with the blood.','the lady healed'],
    ],'The source explicitly narrates this cure. It does not reverse the donor’s death or establish a general medical claim.'),
    scene('The letter and body placed in the barge','sister-body-letter-black-silk-barge',[
      ['percivale','Writes her service history, puts the letter in her right hand and sends her covered body away in a barge.','put it in her right hand'],
    ],'The corpse, letter and black silk travel together. All knights watch until the barge disappears; the body is not left in this castle or buried here.'),
    scene('The tempest overturns half the castle','blood-castle-half-overturned-tempest',[],
      'The company returns to the castle, where a sudden tempest overturns half the structure and lasts beyond evensong. No individual deaths are directly inspected until the next morning.'),
    scene('The wounded knight and his pursuers appear','blood-castle-wounded-knight-pursuit',[
      ['bors-wounded-knight-rescue-target','Appears armed with serious body and head wounds and prays for help.','wounded hard in the body and in the head'],
      ['bors-wounded-knight-pursuer','Pursues him with a dwarf and threatens no escape.','another knight and a dwarf'],
      ['bors-wounded-knight-pursuer-dwarf','Shares the pursuit and shouted threat.','Stand, ye may not escape'],
    ],'The three questers see the pursuit. Identities remain unnamed; do not merge the victim with earlier wounded knights merely by condition.'),
    scene('Bors undertakes the rescue and departs','bors-wounded-knight-rescue-departure',[
      ['galahad','Offers rescue, then grants Bors leave to undertake it.','I shall succour him'],
      ['bors-younger','Volunteers, mounts and rides after the wounded man.','rode after, to rescue the wounded knight'],
    ],'Bors’s strand separates before tomorrow’s departure command. The rescue’s outcome is not described here; Galahad and Percivale remain together.'),
  ]},
  {book:17,chapter:12,scenes:[
    scene('Galahad and Percivale pray overnight for Bors','galahad-percivale-chapel-night-prayers',[
      ['galahad','Prays all night in chapel for Bors’s safety.','all night Galahad and Percivale'],
      ['percivale','Shares the prayers for their absent companion.','for to save Sir Bors'],
    ],'Bors is absent on the rescue route; their prayers do not prove its outcome.'),
    scene('The castle’s inhabitants found dead','galahad-percivale-castle-death-discovery',[
      ['galahad','Returns armed to inspect the castle next morning.','on the morrow they dressed them'],
      ['percivale','Finds with him all remaining inhabitants dead.','neither man nor woman that he ne was dead'],
    ],'The newly healed lady is included in the universal discovery unless a source exception appears. A cure the previous day does not protect her from this later death event.'),
    scene('The voice explains the vengeance','galahad-percivale-castle-vengeance-voice',[],
      'The two hear an unseen voice attribute the destruction to shedding maidens’ blood. No physically present speaking divinity is supplied.'),
    scene('The sixty maidens’ tombs and their inscriptions','galahad-percivale-maidens-churchyard-tombs',[],
      'At the chapel-end churchyard the two find about sixty tombs of prior victims, all royal blood and twelve kings’ daughters. These are old graves, distinct from current castle corpses and the sister’s departed barge. The untouched churchyard contrasts with the ruined castle without undoing its damage.'),
    scene('Galahad and Percivale part in sorrow','galahad-percivale-forest-parting',[
      ['percivale','Says they must part and prays for reunion.','we must depart'],
      ['galahad','Removes his helm and exchanges a tearful farewell kiss.','kissed together'],
    ],'The two take separate forest routes. The planned reunion is not yet achieved; no dead companion accompanies either.'),
  ]},
  {book:17,chapter:13,scenes:[
    scene('Launcelot sleeps beside Mortoise and receives a summons','launcelot-mortoise-sleeping-summons',[
      ['launcelot','Sleeps beside Mortoise and receives a visionary instruction to board the first ship.','when he was asleep'],
    ],'Resume his riverbank strand. The named Mortoise is now supplied; do not substitute the deceiver’s alleged Galahad encounter at Mortaise for this direct episode.'),
    scene('The waking preparation and discovery of the oarless ship','launcelot-strand-oarless-ship-discovery',[
      ['launcelot','Wakes amid brightness, arms and finds a ship without sail or oar.','without sail or oar'],
    ],'He has arms but no horse transfer is narrated. The prior horse was struck down, with no explicit death.'),
    scene('The joy aboard and the night’s sleep','launcelot-sister-barge-first-night',[
      ['launcelot','Boards, experiences extraordinary joy and sleeps until day.','slept till day'],
    ],'The corpse aboard is not yet discovered by him. Emotional fulfilment is not acquisition of every object he desires.'),
    scene('The sister’s body and identifying letter discovered','launcelot-sister-body-letter-discovery',[
      ['launcelot','Finds the dead woman and reads the letter in her right hand identifying her history and lineage.','a writ, the which he read'],
    ],'The dead woman is Percivale’s sister, same body and right-hand letter sent from the blood castle. She is not a living companion or a new unnamed victim.'),
    scene('The month aboard sustained by grace','launcelot-sister-barge-month-summary',[
      ['launcelot','Remains aboard with the corpse for a month and more, sustained after prayer.','a month and more'],
    ],'The manna comparison is not a present arrival of Israelites. Preserve the duration without applying it simultaneously to every other quest strand.'),
    scene('The arriving rider leaves his horse ashore','galahad-sister-barge-night-boarding',[
      ['launcelot','Walks by the water at night and hears an approaching mounted knight.','heard an horse come'],
      ['galahad','Dismounts, removes saddle and bridle, dismisses the horse and boards.','put the horse from him'],
    ],'The rider is not recognized by Launcelot until the following exchange. The horse stays ashore; tack is removed before boarding.'),
    scene('Father and son identify each other','launcelot-galahad-barge-identity-exchange',[
      ['launcelot','Names himself and asks whether the newcomer is Galahad.','are ye Galahad'],
      ['galahad','Acknowledges Launcelot as his father and confirms his own name.','ye were the beginning of me'],
    ],'Mutual recognition is now explicit, not assumed from the earlier silhouette.'),
    scene('The blessing and joyful reunion','launcelot-galahad-barge-blessing',[
      ['galahad','Kneels for his father’s blessing, removes his helm and kisses him.','asked him his blessing'],
      ['launcelot','Shares the joyful reunion.','great joy between them'],
    ],'The sister’s corpse remains aboard without becoming an active witness.'),
    scene('Their adventures recounted and the sister remembered','launcelot-galahad-barge-adventures-sister',[
      ['launcelot','Exchanges accounts of the journeys since leaving court.','every each told other'],
      ['galahad','Recognizes the dead woman and praises her service.','he knew her well enough'],
    ],'Calling her best maid living is praise within a passage explicitly mourning her death, not a resurrection.'),
    scene('Launcelot examines and kisses Galahad’s sword','launcelot-galahad-strange-girdles-sword-viewing',[
      ['launcelot','Asks to see the rich sword and kisses pommel, hilt and scabbard.','kissed the pommel'],
      ['galahad','Shows his father the sword.','so he did'],
    ],'Showing and reverencing are temporary handling, not a gift of ownership to Launcelot. Retain printed be in anon be kissed as source wording.'),
    scene('The half-year voyage and unrecorded island adventures','launcelot-galahad-half-year-voyage-summary',[
      ['launcelot','Voyages with Galahad for half a year and shares unrecorded wild-beast adventures.','half a year'],
      ['galahad','Serves God with his father and visits remote islands.','isles far from folk'],
    ],'The body remains aboard without narrated decay or preservation mechanism. The source omits the adventures; do not invent scenes, slain beasts or geographic coordinates.'),
  ]},
  {book:17,chapter:14,scenes:[
    scene('The white knight brings Galahad a horse on Monday','galahad-white-knight-forest-cross-monday',[
      ['galahad-white-horse-messenger-knight','Arrives in white armour with a led white horse and summons Galahad.','led in his right hand a white horse'],
    ],'Launcelot and Galahad hear the message from their ship at the forest-edge cross. The messenger’s own mount and the gift mount are distinct.'),
    scene('Galahad and Launcelot exchange their farewell','galahad-launcelot-final-farewell-ship',[
      ['galahad','Kisses his father and speaks of an uncertain future meeting.','I wot not when I shall see you more'],
      ['launcelot','Asks for prayers to remain in divine service.','pray ye to the High Father'],
    ],'The next voice specifies the finality; the father and son are both alive here.'),
    scene('The voice foretells their final separation','galahad-launcelot-white-horse-final-separation',[
      ['galahad','Takes the provided horse and responds to his father’s prayers.','he took his horse'],
      ['launcelot','Accepts the voice’s declaration they will not meet again before judgment.','never see other'],
    ],'The unseen voice predicts no further earthly meeting. It does not kill either man now.'),
    scene('Galahad leaves and Launcelot sails more than a month','galahad-forest-launcelot-month-sea-separation',[
      ['galahad','Enters the forest on his new horse.','entered into the forest'],
      ['launcelot','Sails for more than a month, sleeping little and praying for Grail news.','more than a month'],
    ],'The cut spans separate endpoints. The sister’s body remains with Launcelot unless later explicitly transported; Galahad leaves it aboard.'),
    scene('The castle’s seaward postern and two lions','launcelot-midnight-seaward-postern-lions',[
      ['launcelot','Arrives by moonlight at midnight before an open seaward postern guarded by two lions.','two lions kept the entry'],
    ],'The guards are animals, not the earlier four-lion manifestation. No ordinary gatekeepers are awake.'),
    scene('The command to enter the castle','launcelot-ship-to-castle-entry-command',[
      ['launcelot','Hears the command, arms and leaves the ship for the gate.','go out of this ship'],
    ],'The vessel and corpse remain behind. The speaker is unseen and not assigned a physical character row.'),
    scene('The dwarf knocks the sword from Launcelot’s hand','launcelot-postern-dwarf-arm-blow',[
      ['launcelot','Draws his sword at the lions.','drew it'],
      ['launcelot-lion-postern-dwarf','Suddenly strikes his arm hard enough to dislodge the sword.','smote him on the arm'],
    ],'Side unspecified; do not infer amputation or a broken arm. The sword falls, not permanently lost.'),
    scene('The rebuke against trusting armour above God','launcelot-postern-armour-rebuke',[
      ['launcelot','Hears a rebuke against excessive trust in arms and gives thanks.','Thou reprovest me'],
    ],'The dwarf’s identity is not explained by the unseen voice. Keep distinct physical appearance and religious interpretation.'),
    scene('Launcelot sheathes his sword and passes the lions','launcelot-postern-lions-unhurt-passage',[
      ['launcelot','Recovers and sheathes his sword, signs himself and passes the threatening lions unhurt.','passed by them without hurt'],
    ],'The explicit retrieval closes this sword-drop custody gap. No lions are slain and no additional wound is inflicted.'),
    scene('The open fortress and the closed inner chamber','launcelot-fortress-closed-inner-chamber',[
      ['launcelot','Passes open doors among sleeping residents but cannot open one shut chamber.','he might not'],
    ],'The residents are asleep, not absent or dead. The chamber’s barrier is not an invented lock mechanism.'),
  ]},
  {book:17,chapter:15,scenes:[
    scene('Launcelot hears singing beyond the chamber door','launcelot-grail-chamber-closed-door-song',[
      ['launcelot','Tries harder to open the door and hears extraordinary singing.','sang so sweetly'],
    ],'The singer’s identity remains unseen; no invented physical musician is added.'),
    scene('The prayer before the Grail chamber','launcelot-grail-chamber-threshold-prayer',[
      ['launcelot','Kneels outside, believes the Grail within and prays to see something of his quest.','kneeled down tofore the chamber'],
    ],'His location is still outside the closed room.'),
    scene('The door opens in great light','launcelot-grail-chamber-door-opens',[
      ['launcelot','Sees the door open in immense light and approaches intending entry.','the chamber door open'],
    ],'He has not yet crossed the threshold. Light is not a physical fire consuming the house.'),
    scene('The warning forbidding entry','launcelot-grail-chamber-entry-prohibition',[
      ['launcelot','Hears the prohibition and initially withdraws.','he withdrew him aback'],
    ],'The warning’s penalty is conditional; compliance here precedes his later decision to enter.'),
    scene('The Grail, angels and priest perceived','launcelot-grail-chamber-altar-perception',[
      ['launcelot','Sees the red-covered vessel on a silver table with angels and a priest-like celebrant.','covered with red samite'],
    ],'Record sacred perceived figures in a manifestation layer, not ordinary resident headcounts. The celebrant is not automatically a previously encountered priest.'),
    scene('The three figures above the priest’s hands','launcelot-grail-chamber-three-figures',[
      ['launcelot','Perceives three figures above the priest’s hands and fears he will fall beneath the burden.','three men'],
    ],'Repeated seemed marks his perception. Do not record an actual fall or merge the three figures into ordinary household people.'),
    scene('Launcelot enters intending to help','launcelot-grail-chamber-prohibited-entry',[
      ['launcelot','Crosses into the chamber toward the silver table intending assistance.','entered he into the chamber'],
    ],'The entry actually happens despite the earlier prohibition. His stated motive is helping, not deliberate theft of the vessel.'),
    scene('The fiery breath and Launcelot’s collapse','launcelot-grail-chamber-fiery-breath-collapse',[
      ['launcelot','Feels fiery breath in his face, collapses and loses bodily power, hearing and sight.','lost the power of his body'],
    ],'The seeming burning is not an independently measured burn diagnosis. He is alive but incapacitated, distinct from the former madness.'),
    scene('Launcelot carried outside the chamber','launcelot-grail-chamber-threshold-unconscious',[
      ['launcelot','Feels unidentified hands carry him outside and is left apparently dead.','seeming dead'],
    ],'Carriers are not identified as ordinary servants or angels. Appearance of death must not set confirmed death.'),
    scene('The residents find him alive but motionless','launcelot-grail-chamber-morning-pulse',[
      ['launcelot','Is found alive by pulse but unable to move.','they found life in him'],
    ],'Unnamed residents inspect him next morning. Their pulse check supplies explicit evidence of survival.'),
    scene('The bedchamber vigil and the assurance he lives','launcelot-grail-castle-four-day-sickbed',[
      ['launcelot','Is carried to a secluded rich bed and remains unresponsive for four days.','so he lay four days'],
      ['launcelot-grail-castle-life-affirming-old-man','Rejects claims of death and urges continued care.','he is not dead'],
    ],'The four-day interval is an intermediate vigil, not the final full duration. The old man is not automatically Pelles, the celebrant or a prior confessor.'),
  ]},
  {book:17,chapter:16,scenes:[
    scene('Launcelot wakes on the twenty-fifth day','launcelot-carbonek-twenty-fifth-day-awakening',[
      ['launcelot','Opens his eyes after midday on day twenty-five following twenty-four days and nights stillness.','at the twenty-fifth day'],
    ],'This completes the duration begun by the earlier four-day vigil. He was never confirmed dead.'),
    scene('Launcelot speaks of the mysteries he has seen','launcelot-carbonek-mysteries-account',[
      ['launcelot','Describes ineffable marvels and says his son’s prior presence limited what he saw.','had not my son been here afore me'],
    ],'Galahad’s prior presence is reported retrospectively; the son does not return to the bedside.'),
    scene('The twenty-four-day penance understood','launcelot-carbonek-duration-interpretation',[
      ['launcelot','Interprets the reported twenty-four days as punishment for twenty-four years of sin.','four and twenty years'],
    ],'This matches Nacien’s prediction but remains Launcelot’s religious interpretation. Preserve the differing fourteen-year confession reference.'),
    scene('The hair garment and Carbonek identified','launcelot-carbonek-recovery-location-reveal',[
      ['launcelot','Sees his hair garment, regrets a broken promise and declares his body whole.','I am whole of body'],
    ],'Residents identify Carbonek now. The hair has been worn nearly a year; do not invent which unshown conduct broke the promise.'),
    scene('Launcelot retains the hair garment','launcelot-carbonek-linen-offer',[
      ['launcelot-carbonek-linen-bearing-woman','Brings a fine linen shirt.','brought him a shirt'],
      ['launcelot','Keeps the hair garment and accepts that his own Grail experience is sufficient.','it sufficeth me'],
    ],'The residents’ statement that his quest is achieved means his personal limit, not completion of Galahad’s unfinished quest.'),
    scene('The new clothing and public recognition','launcelot-carbonek-hair-linen-scarlet-dressing',[
      ['launcelot','Puts on hair, then linen, then a fresh scarlet robe and confirms his name.','above that he put a linen shirt'],
    ],'Layered clothing resolves the earlier apparent refusal of linen: he retains hair underneath. The residents recognize him at this point.'),
    scene('Pelles welcomes Launcelot','pelles-launcelot-carbonek-reunion',[
      ['pelles','Hears the recovered knight’s identity and comes joyfully to see him.','went to see him'],
      ['launcelot','Rises to greet the king.','he dressed him against him'],
    ],'The message’s phrase lain so long dead is colloquial appearance, contradicted by explicit survival and recovery.'),
    scene('The death of Pelles’ daughter reported','pelles-launcelot-elaine-death-report',[
      ['pelles','Reports his daughter’s death.','his fair daughter was dead'],
      ['launcelot','Mourns Elaine and praises the son she bore.','me forthinketh the death of your daughter'],
    ],'Elaine Pelles’s daughter is reported dead offstage. No cause, place or exact date is supplied, and no corpse is present.'),
    scene('The four-day stay and leave-taking formula','launcelot-carbonek-four-day-stay-leave',[
      ['pelles','Keeps Launcelot for four days.','held him there four days'],
      ['launcelot','Takes leave next morning and thanks the fellowship.','on the morrow he took his leave'],
    ],'The following dinner still places him inside. Treat this as leave-taking formula before actual departure, not a forced second arrival.'),
    scene('The Grail meal and the closing doors','launcelot-pelles-carbonek-grail-dinner',[],
      'Launcelot, Pelles and the household dine at a Grail-provided table as doors and windows close without visible hands. The provision follows the stated personal limit on sight; do not rewrite either passage into a new full interior vision.'),
    scene('The unknown knight demands entry','ector-carbonek-closed-chief-door',[
      ['ector-de-maris','Knocks repeatedly at the chief door while unidentified to the household.','Undo the door'],
      ['pelles','Rises and goes to a window to address the caller.','the king himself arose'],
    ],'Ector is outside; Launcelot remains inside without meeting him. Apply the caller’s alias until his self-identification.'),
    scene('Pelles refuses entry during the Grail meal','pelles-ector-carbonek-window-refusal',[
      ['pelles','Denies entry during the Grail meal and rebukes the caller’s spiritual failure.','ye shall not enter at this time'],
      ['ector-de-maris','Is angered by the rebuke.','passing wroth'],
    ],'Window conversation does not admit Ector or make him a diner.'),
    scene('Ector reveals his identity and learns Launcelot is inside','pelles-ector-carbonek-identity-exchange',[
      ['ector-de-maris','Names himself as Launcelot’s brother from Logris.','my name is Ector de Maris'],
      ['pelles','Regrets his words and reveals Launcelot’s presence within.','your brother is here within'],
    ],'Ector learns his brother is near but still does not see him.'),
    scene('Ector departs in sorrow and shame','ector-carbonek-mounted-departure',[
      ['ector-de-maris','Recalls the dream warning and rides away in shame.','as fast as his horse might'],
    ],'He leaves without a reunion. Gawaine and Nacien are remembered absent figures, not accompanying him here.'),
  ]},
  {book:17,chapter:17,scenes:[
    scene('Pelles tells Launcelot of Ector’s departure','pelles-launcelot-ector-departure-report',[
      ['pelles','Returns and tells Launcelot of his brother.','told him tidings of his brother'],
      ['launcelot','Is deeply sorry at the missed meeting.','he was sorry'],
    ],'This delayed report preserves Launcelot’s lack of direct encounter with Ector at Carbonek.'),
    scene('Launcelot begins the return to Logris','launcelot-carbonek-logris-departure',[
      ['launcelot','Takes arms, leaves Pelles and rides home after twelve months away.','not seen in twelve months'],
    ],'He now actually departs. A mount is available but its acquisition after the riverbank knockdown is not narrated. The sister’s barge is not taken on this land journey.'),
    scene('The abbey lodging and morning mass','launcelot-bagdemagus-tomb-white-abbey-lodging',[
      ['launcelot','Lodges at a white abbey and hears mass next morning.','a white abbey'],
    ],'This abbey is subsequently distinguished from Galahad’s shield abbey reached later.'),
    scene('Bagdemagus’ tomb names Gawaine as his killer','launcelot-bagdemagus-tomb-inscription',[
      ['launcelot','Reads the new tomb naming Bagdemagus and Gawaine as his killer.','Here lieth King Bagdemagus of Gore'],
    ],'Bagdemagus is represented by a tomb and inscription, not witnessed in a killing here. Keep the later speaking appearance conflict flagged; the earlier shield wound alone had not killed him.'),
    scene('Launcelot mourns Bagdemagus','launcelot-bagdemagus-tomb-mourning',[
      ['launcelot','Mourns the loss and thinks he would avenge it against anyone except Gawaine.','any other than Gawaine'],
    ],'Counterfactual revenge does not enact a duel or prove an actual attempt on Gawaine.'),
    scene('The night at Galahad’s white-shield abbey','launcelot-galahad-white-shield-abbey-night',[
      ['launcelot','Travels to the earlier tomb-and-shield abbey and lodges overnight.','won the white shield'],
    ],'Link to Galahad’s earlier abbey without carrying Bagdemagus’s grave along as an object.'),
    scene('The return to Arthur and Guenever','launcelot-camelot-return-quest-losses',[
      ['launcelot','Returns next morning to Camelot and finds the king and queen.','turned unto Camelot'],
      ['arthur','Is present at Camelot on Launcelot’s return.','King Arthur and the queen'],
      ['guenever','Is present with Arthur.','where he found'],
    ],'Gawaine, Ector and Lionel have returned, with other unnamed survivors; final scene cast must review their physical attendance rather than infer every returnee stands here. More than half the fellowship is reported slain without a named exhaustive roster.'),
    scene('Launcelot recounts his own and the questers’ adventures','launcelot-arthur-camelot-quest-account',[
      ['arthur','Asks for news of Galahad.','many tidings of his son Galahad'],
      ['launcelot','Reports his own experiences and others known through the sister’s letter and Galahad.','by the letter of the dead damosel'],
    ],'Knowledge provenance matters: Launcelot did not directly witness all narrated adventures. The queen and court are the surrounding audience.'),
    scene('The single returning quester foretold','launcelot-arthur-camelot-two-losses-prediction',[
      ['arthur','Wishes all three questers were home.','they were all three here'],
      ['launcelot','Predicts that only one will return.','one of them shall come again'],
    ],'The prediction does not kill Galahad or Percivale now, and its surviving quester is not named in this cut.'),
  ]},
  {book:17,chapter:18,scenes:[
    scene('Galahad reaches Mordrains’ abbey','galahad-mordrains-abbey-arrival',[
      ['galahad','Travels many journeys and stays at the abbey to see Mordrains.','where King Mordrains was'],
    ],'Switch back to Galahad’s strand. Do not require this to occur after Launcelot’s entire return sequence merely because it follows in narration.'),
    scene('Mordrains sees Galahad and asks his embrace','galahad-mordrains-abbey-sight-restored',[
      ['galahad','Comes to the king after morning mass.','Galahad came unto King Mordrains'],
      ['mordrains','Sees after long blindness and asks Galahad’s embrace, describing renewed youth.','which had lain blind a long time'],
    ],'Compare the earlier Evelake tradition during canonical review; preserve the present Mordrains name and specific sight restoration rather than silently overwrite identities.'),
    scene('Mordrains dies in Galahad’s arms','mordrains-galahad-embrace-death',[
      ['galahad','Embraces the king.','he embraced him'],
      ['mordrains','Prays in fulfilment of his wish and dies.','the soul departed from the body'],
    ],'This is explicit death after sight returns, distinct from the earlier waiting blind state.'),
    scene('Mordrains buried and Galahad departs','galahad-mordrains-burial-forest-route',[
      ['galahad','Buries the king and departs to a perilous forest’s boiling well.','put him in the earth'],
    ],'The corpse stays buried; Galahad does not take the king on his onward journey.'),
    scene('The boiling well cooled and named for Galahad','galahad-boiling-well-cooling',[
      ['galahad','Touches the boiling water and its heat ceases.','the heat departed'],
    ],'The place is thereafter called Galahad’s well. The lechery interpretation is religious explanation, not a measured geothermal cause.'),
    scene('The abbey of Bagdemagus’ and Simeon’s tombs','galahad-gore-bagdemagus-simeon-abbey',[
      ['galahad','Reaches the Gore abbey with Bagdemagus’s tomb and Simeon’s.','the tomb of Simeon'],
    ],'The source links Launcelot’s prior visit and a failure at Simeon not fully narrated in his recent account. Preserve the reference without inventing a missing scene. Joseph’s son is founder, not living resident.'),
    scene('The burning tomb discovered','galahad-gore-burning-tomb-croft',[
      ['galahad','Sees a burning tomb in a croft below the minster and asks the brethren about it.','a croft under the minster'],
    ],'The monks explain the worthiness test. Exact vertical access is clarified by the following cave steps, not invented coordinates.'),
    scene('The descent into the cave and the extinguished fire','galahad-gore-cave-tomb-extinguished',[
      ['galahad','Is led to a cave, descends steps and approaches as the fire stops.','went down upon gretys'],
    ],'The brethren guide him but final individual endpoint review must distinguish their stopping point from his descent. No ordinary fire-fighting device is used.'),
    scene('The voice explains the long purgation','galahad-gore-tomb-purgation-voice',[],
      'A voice from the tomb declares kinship and 354 winters of purgation for sin against Joseph. Treat this as the dead occupant’s spiritual speech, not an ordinary living person or automatic resurrection. The number is source-stated, not a calculated present date.'),
    scene('The body carried to the minster and reburied','galahad-gore-simeon-reburial-high-altar',[
      ['galahad','Carries the body to the minster, stays overnight and buries it before the high altar after service.','afore the high altar'],
    ],'The body changes burial location, not living status. Preserve the Simeon attribution from the contextual tomb reference pending final identity review.'),
  ]},
  {book:17,chapter:19,scenes:[
    scene('The five-day journey and Percivale’s pursuit','galahad-percivale-five-day-route',[
      ['galahad','Leaves the brethren and rides five days toward the maimed king.','rode five days'],
      ['percivale','Follows for five days asking news of Galahad.','followed Percivale the five days'],
    ],'The opening arrival summary is followed by the detailed reunion and Carbonek approach. Do not invent a second departure from the king to make the narration strictly linear.'),
    scene('The three questers reunited with Bors','galahad-percivale-bors-forest-reunion',[
      ['galahad','Meets Bors with Percivale after emerging from a forest.','they came out of a great forest'],
      ['percivale','Shares the joyful reunion and accounts.','every each told other'],
      ['bors-younger','Rides alone into the meeting.','Sir Bors, the which rode alone'],
    ],'Bors’s intervening rescue outcome is omitted. Do not bring the unnamed wounded knight into this party without evidence.'),
    scene('Bors recounts his long wandering','bors-reunion-eighteen-month-wandering-account',[
      ['bors-younger','Says he has spent over a year and a half mostly away from inhabited lodging.','mo than a year and an half'],
    ],'His duration is a personal retrospective statement, not a forced global chronology for every strand.'),
    scene('The welcome from Pelles at Carbonek','three-questers-pelles-carbonek-welcome',[
      ['pelles','Recognizes and welcomes the arriving questers.','King Pelles knew them'],
    ],'Galahad, Percivale and Bors enter together. The household anticipates fulfilment; further ritual and travel still follow.'),
    scene('Bors and Percivale fail to mend Joseph’s broken sword','carbonek-joseph-broken-sword-failed-repair',[
      ['eliazar-pelles-son','Brings the broken sword associated with Joseph’s thigh wound.','Eliazar, King Pelles’ son'],
      ['bors-younger','Attempts to join it unsuccessfully.','it would not be'],
      ['percivale','Also fails and passes it to Galahad.','no more power thereto'],
    ],'This broken sword is distinct from the repaired ancient blade in the ship and Galahad’s stone sword. Avoid collapsing similar repair motifs into one item.'),
    scene('Galahad repairs the sword and Bors receives it','carbonek-joseph-sword-repaired-bors-gift',[
      ['galahad','Joins the broken pieces seamlessly.','they had never been broken'],
      ['bors-younger','Receives the repaired sword from the household.','they gave the sword to Bors'],
    ],'Actual gift and custody pass to Bors. Galahad’s successful handling does not make him permanent owner.'),
    scene('The fiery marvel and the first command to withdraw','carbonek-sword-heat-first-withdrawal',[],
      'Before evening the sword rises with great heat, frightening many; a voice orders those unfit for the table to withdraw. Preserve the printed sword subject rather than substituting a different holy object.'),
    scene('Pelles, Eliazar and the niece remain with the three','carbonek-six-person-restricted-company',[
      ['pelles','Remains after the first withdrawal.','all save King Pelles'],
      ['eliazar-pelles-son','Stays with his father.','Eliazar, his son'],
      ['carbonek-pelles-or-eliazar-niece','Remains as the unnamed niece.','a maid which was his niece'],
    ],'The three questers plus these three make six. The niece’s possessive antecedent is ambiguous; do not invent precise parentage or merge her with dead Elaine or Percivale’s dead sister.'),
    scene('The nine foreign questers arrive','carbonek-nine-foreign-questers-arrival',[
      ['galahad','Welcomes the newcomers and asks their countries.','of whence be ye'],
    ],'Nine armed knights enter then unarm: three Gaul, three Ireland, three Denmark. Claudine is identified later within the Gaul group; no names are supplied for the other eight.'),
    scene('The crowned sick man carried into the hall','carbonek-crowned-sick-king-litter-arrival',[
      ['carbonek-crowned-maimed-king','Is carried in crowned on a wooden bed by four women.','a crown of gold upon his head'],
    ],'Pelles is already present separately. This sick king must not be merged with him merely because the earlier ship story called Pelles maimed. Four carriers set him down and leave.'),
    scene('The sick king welcomes Galahad','carbonek-maimed-king-galahad-greeting',[
      ['carbonek-crowned-maimed-king','Raises his head, welcomes Galahad and hopes his long pain will end.','my pain shall be allayed'],
    ],'The hoped departure from life is not yet his death. No cure occurs until anointing in XVII.21.'),
    scene('The second command to withdraw','carbonek-second-withdrawal-voice',[],
      'A voice identifies two present people as outside the quest and orders them away. The next chapter names Pelles and Eliazar as the two; do not remove the niece by inference.'),
  ]},
  {book:17,chapter:20,scenes:[
    scene('Pelles and Eliazar withdraw','carbonek-pelles-eliazar-departure',[
      ['pelles','Leaves in obedience to the second command.','King Pelles'],
      ['eliazar-pelles-son','Withdraws with his father.','his son departed'],
    ],'The twelve quest knights, niece and sick king remain unless later removed explicitly. Do not silently reduce the physical cast to twelve just because twelve receive the feast.'),
    scene('Joseph’s episcopal apparition and the angels','carbonek-joseph-bishop-apparition',[],
      'A bishop-like man appears with four angels bearing his chair; forehead letters identify Joseph, first bishop, formerly succoured at Sarras. Sacred apparition is distinct from an ordinary living visitor.'),
    scene('Joseph explains his former earthly life','carbonek-joseph-former-life-explanation',[],
      'The knights marvel that Joseph died over three hundred years earlier; he explains his former earthly life. Do not resurrect him as an ordinary active resident or collapse him automatically with every Joseph father/son reference.'),
    scene('The candles, towel and bleeding spear brought forward','carbonek-angels-bleeding-spear-rite',[],
      'Angels bring two wax candles, towel and bleeding spear; three drops fall in a held box. Candles and towel are placed on the table and vessel, spear upright above it. The three collected drops and later available spear blood need not be invented separate weapons.'),
    scene('The eucharistic child and the celebration','carbonek-eucharistic-child-manifestation',[],
      'Joseph raises the bread-like host; a child-like figure enters it and the witnesses see fleshly form before it returns to the vessel. Keep the perceived sacred forms out of ordinary child-character counts.'),
    scene('The kiss of peace and Joseph’s departure','galahad-joseph-peace-kiss-departure',[
      ['galahad','Receives the kiss and passes it to his fellows as instructed.','kiss his fellows'],
    ],'Joseph promises the meal and vanishes. The knights sit and pray; no normal travel route is assigned to the departed apparition.'),
    scene('The figure from the vessel addresses the knights','carbonek-passion-figure-address',[],
      'A man-like figure bearing the bleeding Passion signs emerges from the vessel and addresses the knights as servants and children. This is the narrative’s sacred manifestation, not an additional wounded mortal requiring medical state.'),
    scene('The questers receive communion','galahad-carbonek-communion',[
      ['galahad','Kneels and receives communion first, followed by his fellows.','there he received his Saviour'],
    ],'All quest fellows receive; the source does not enumerate each individual name or explicitly place the niece in the receiving order.'),
    scene('The dish identified and the voyage to Sarras commanded','galahad-carbonek-sarras-command',[
      ['galahad','Answers that he needs the held object explained.','but if ye will tell me'],
    ],'The sacred speaker identifies the Last Supper dish, commands the three to Sarras with the vessel and Strange Girdles sword, and foretells removal from Logris. This is a command, not yet the vessel’s physical transport.'),
    scene('The healing of the maimed king commanded','carbonek-spear-blood-healing-instruction',[],
      'The three are instructed to use spear blood to anoint the maimed king’s legs and body. The king remains sick until the next chapter’s actual action.'),
    scene('The questers’ separate futures explained','galahad-carbonek-companions-future-question',[
      ['galahad','Asks why the other quest fellows cannot accompany the three.','these other fellows go with us'],
    ],'The answer predicts scattered service, two deaths and one return. None of the three dies or returns in this scene.'),
    scene('The blessing and disappearance','carbonek-passion-figure-blessing-vanishing',[],
      'The sacred figure blesses them and vanishes. Keep manifestation departure separate from the later ordinary departures of foreign questers.'),
  ]},
  {book:17,chapter:21,scenes:[
    scene('Galahad heals the maimed king','galahad-carbonek-maimed-king-anointing',[
      ['galahad','Touches the spear blood and anoints the king’s legs.','anointed his legs'],
      ['carbonek-crowned-maimed-king','Dresses, rises from bed whole and gives thanks.','as an whole man'],
    ],'Actual cure now occurs. The spear lies on the table after the rite; no ownership transfer of the weapon is stated.'),
    scene('The healed king joins the white monks','carbonek-healed-king-religious-retirement',[
      ['carbonek-crowned-maimed-king','Enters a community of white monks and lives holily.','a place of religion of white monks'],
    ],'A compressed subsequent-life summary, not an explicit death or a forced simultaneous location with the ongoing hall scene.'),
    scene('The command for the other questers to depart','carbonek-foreign-questers-midnight-departure',[],
      'Around midnight a voice orders the other questers to depart; they give thanks, take harness and leave. The three leading questers remain for their own departure sequence.'),
    scene('Claudine identified and Galahad sends greetings','galahad-claudine-foreign-questers-greetings',[
      ['claudine-claudas-son','Is identified among the three Gaul knights.','Claudine, King Claudas’ son'],
      ['galahad','Asks the departing knights to greet Launcelot and the Round Table if they reach court.','salute my lord, Sir Launcelot'],
    ],'The identification and farewell belong with the just-described departure. Claudine is not his father Claudas, and the requested message is not yet delivered.'),
    scene('The three-day journey to the waiting ship','galahad-percivale-bors-three-day-shore-route',[
      ['galahad','Departs and rides three days to the shore.','they rode three days'],
      ['percivale','Accompanies Galahad to the waiting vessel.','Percivale and Bors with him'],
      ['bors-younger','Reaches the ship with the other two.','found the ship'],
    ],'The three still ride; their horse disposal at this boarding is unspecified. Do not import the earlier explicit shore-release action automatically.'),
    scene('The silver table and Grail found aboard','three-questers-ship-table-grail-found',[],
      'The three find the silver table and red-covered Grail already aboard although left with the maimed king, and enter reverently. Transfer is extraordinary and its carrier unseen; do not invent a servant transport or leave duplicate tables at Carbonek.'),
    scene('Galahad’s request concerning his death granted','galahad-ship-death-request-prayer',[
      ['galahad','Prays for departure from life at his chosen request and hears that it is granted.','at what time he asked'],
    ],'The grant is future and religiously framed, not an immediate death. His bodily life continues through Sarras.'),
    scene('Galahad explains his desire for heavenly joy','galahad-percivale-ship-heavenly-joy-explanation',[
      ['percivale','Asks why Galahad made that request.','wherefore he asked such things'],
      ['galahad','Explains it through his experience of sacred joy and hope for the Trinity.','my soul shall be in great joy'],
    ],'Bors is aboard as a listener. No current injury or physical method is given.'),
    scene('Galahad sleeps in the appointed bed and Sarras appears','galahad-ship-appointed-bed-sarras-sighting',[
      ['galahad','Lies in the scripturally appointed bed, sleeps and wakes to see Sarras.','saw the city of Sarras'],
    ],'The source now associates this vessel’s bed with the appointed bed despite prior ship transfers. Preserve this ship-identity question rather than fabricate an unreported furniture transfer.'),
    scene('The sister’s barge found at Sarras','percivale-sister-barge-sarras-arrival',[
      ['percivale','Sees his sister’s vessel at Sarras and recalls her promise.','well hath my sister holden us covenant'],
    ],'Her body remains dead aboard the separate barge. Its arrival is not a living reunion.'),
    scene('The table carried toward the city','three-questers-sarras-table-carrying',[
      ['percivale','Helps carry the silver table ahead.','to Percivale and to Bors'],
      ['bors-younger','Carries with Percivale toward the city.','to go tofore'],
      ['galahad','Follows behind during the carrying.','Galahad came behind'],
    ],'The table leaves the vessel. The Grail’s placement on it is clarified by the king’s later question; do not split it into an unreported separate delivery.'),
    scene('The old man healed and helping to carry the table','galahad-sarras-gate-old-man-cure',[
      ['galahad','Calls a disabled old man to help bear the table.','help to bear this heavy thing'],
      ['sarras-healed-table-carrier','Rises after ten years on crutches, finds himself whole and takes a share.','ten year ago'],
    ],'The old man’s actual cure occurs now. The city’s public report follows it; no later identity as king or priest is supplied.'),
    scene('Percivale’s sister buried','three-questers-sarras-sister-burial',[],
      'The three return to the water, bring the sister’s body into the palace and bury her richly as a king’s daughter. The letter’s separate disposition is unspecified. This completes her burial request; no remains are left aboard by implication.'),
    scene('Estorause questions and imprisons the three','estorause-sarras-deep-hole-imprisonment',[
      ['estorause','Questions the three about the vessel and imprisons them in a deep hole.','put them in prison in a deep hole'],
      ['galahad','Shares the truthful account of the Grail and subsequent imprisonment.','they told him the truth'],
      ['percivale','Is confined with the other two questers.','took them'],
      ['bors-younger','Enters the same imprisonment alive.','the fellowship'],
    ],'Estorause is the city’s mortal tyrant, not the ancient Hurlame or Mordrains. Final custody review must retain the table and Grail’s state through the confinement without invented confiscation.'),
  ]},
  {book:17,chapter:22,scenes:[
    scene('The Grail sustains the prisoners','three-questers-sarras-prison-grail-provision',[],
      'The Grail reaches and sustains the three prisoners. Its movement into the deep prison is attributed to divine provision, not an invented guard handoff or ordinary ration delivery.'),
    scene('Estorause seeks forgiveness and dies','estorause-sarras-year-end-death',[
      ['estorause','At year’s end summons the three, asks forgiveness and dies.','he died anon'],
      ['galahad','Comes before the king with the other two and forgives him.','they forgave it him goodly'],
    ],'Percivale and Bors share the audience and forgiveness. This supplies release from confinement for the audience, with no escape or battle. One year of imprisonment precedes the death.'),
    scene('The voice commands the choice of Galahad as king','galahad-sarras-kingship-choice',[
      ['galahad','Is made king after a voice directs choosing the youngest of the three.','they made Galahad king'],
    ],'The city consents but also threatens him if he refuses. Preserve that coercive detail rather than portraying an unqualified voluntary election.'),
    scene('The precious shrine made for the Grail','galahad-sarras-grail-gold-shrine',[
      ['galahad','Orders a gold and precious-stone chest above the silver table to cover the vessel.','a chest of gold'],
    ],'All three pray before it daily. The new chest is distinct from the earlier box for spear drops and the sister’s girdle box.'),
    scene('The anniversary mass and Joseph’s apparition','three-questers-sarras-anniversary-joseph-mass',[],
      'At the anniversary after Galahad’s coronation the three rise early and find the bishop-like celebrant with angels by the vessel in the palace. This is a further year after the prison year, not the same year-end event.'),
    scene('Galahad sees the mysteries and requests release from life','galahad-sarras-final-sacred-vision',[
      ['galahad','Is summoned to behold the mysteries, trembles and prays to live no longer if God wills.','now I see that that hath been my desire'],
    ],'The request is the fulfilment of his previously granted religious prayer; he remains alive for communion and farewell.'),
    scene('Communion and Joseph’s identity revealed','galahad-sarras-joseph-communion-identity',[
      ['galahad','Receives communion and says he does not know the celebrant’s identity.','Nay, said Galahad'],
    ],'The apparition names himself Joseph of Aramathie and claims virginity and Grail knowledge. Keep this wording beside the earlier first-bishop Joseph father/son tradition without inventing a second ordinary living man.'),
    scene('Galahad’s farewell to Percivale and Bors','galahad-percivale-bors-sarras-final-farewell',[
      ['galahad','Kisses both companions and asks Bors to carry greetings and a warning to Launcelot.','salute me to my lord, Sir Launcelot'],
      ['percivale','Receives Galahad’s farewell kiss.','went to Percivale and kissed him'],
      ['bors-younger','Receives the message for Launcelot.','went to Sir Bors and kissed him'],
    ],'Launcelot is an absent intended recipient. The message is entrusted now and delivered only after Bors’s return.'),
    scene('Galahad dies and the angels bear his soul','galahad-sarras-death',[
      ['galahad','Kneels in prayer and dies before the table.','his soul departed'],
    ],'Percivale and Bors witness the angels bearing his soul. This explicit death is distinct from earlier predictions; his body remains for burial.'),
    scene('The Grail and spear taken to heaven','percivale-bors-sarras-vessel-spear-removal',[
      ['percivale','Witnesses with Bors an unbodied hand take vessel and spear heavenward.','the two fellows saw'],
      ['bors-younger','Shares the final sight of the holy objects’ removal.','took it and the spear'],
    ],'Both objects leave earthly custody. The silver table and gold chest are not said to ascend, and the hand’s unseen body is not fabricated.'),
  ]},
  {book:17,chapter:23,scenes:[
    scene('The mourning and burial of Galahad','percivale-bors-galahad-sarras-burial',[
      ['percivale','Mourns Galahad and participates in the burial.','Percivale and Bors saw Galahad dead'],
      ['bors-younger','Shares the grief as the city mourns and Galahad is buried.','then he was buried'],
    ],'Bors later says he buried both companions with his own hands. The death is not uncertain and the city does not revive its king.'),
    scene('Percivale becomes a hermit and Bors remains with him','percivale-bors-sarras-hermitage',[
      ['percivale','Enters a hermitage outside the city and takes religious clothing.','took a religious clothing'],
      ['bors-younger','Stays with him while retaining secular clothing and intent to return.','never changed he his secular clothing'],
    ],'The two have different vocations; Bors does not become a monk merely by staying at the hermitage.'),
    scene('Percivale dies and Bors buries him beside his sister and Galahad','percivale-sarras-death-shared-burial',[
      ['percivale','Dies after a year and two months of hermit life.','a year and two months'],
      ['bors-younger','Arranges burial beside the sister and Galahad.','by his sister and by Galahad'],
    ],'Percivale’s explicit death follows Galahad’s by fourteen months. His old thigh wound is not named as the cause; do not invent one.'),
    scene('Bors sails from Sarras to Logris','bors-sarras-logris-return-voyage',[
      ['bors-younger','Arms and sails from Sarras toward Logris.','entered into a ship'],
    ],'The account situates Sarras in Babylon’s parts without providing reliable modern coordinates. This return ship is unnamed, not automatically the departed sacred vessel.'),
    scene('The joyful reception at Camelot','bors-camelot-return-survival-reveal',[
      ['bors-younger','Reaches Camelot and is joyfully received after the court had supposed him dead.','they weened all he had been dead'],
      ['arthur','Is at Camelot when Bors arrives.','where the king was'],
    ],'The court’s old supposition is corrected by his living return. No earlier actual death or resurrection is implied.'),
    scene('The adventures recorded and the chronicles sent to Salisbury','bors-launcelot-arthur-quest-chronicles',[
      ['arthur','Summons clerks after the meal to record the adventures.','the king made great clerks'],
      ['bors-younger','Relates his and his fellows’ quest experiences.','Bors had told him'],
      ['launcelot','Adds what he himself saw.','Launcelot told the adventures'],
    ],'Unnamed clerks compile books later stored in Salisbury cupboards. Storage is a narrated subsequent endpoint, not relocation of the court itself to Salisbury.'),
    scene('Bors delivers Galahad’s greeting and final reminder','bors-launcelot-galahad-message-delivered',[
      ['bors-younger','Delivers Galahad’s greeting and confirms burial of both companions.','I buried them with mine own hands'],
      ['launcelot','Acknowledges the shared half-year voyage and hopes for benefit from his son’s prayer.','This is true'],
    ],'This is the actual delivery of the entrusted message. Galahad and Percivale remain dead at Sarras, not speaking directly in Camelot.'),
    scene('The cousins pledge enduring fellowship','launcelot-bors-camelot-fellowship-pledge',[
      ['launcelot','Embraces Bors and pledges lifelong aid and fellowship.','took Sir Bors in his arms'],
      ['bors-younger','Agrees to his cousin’s will.','I will as ye will'],
    ],'The pledge is present commitment, not proof of continuous physical co-presence in every later scene. Retain both Grail colophon and transition to Book XVIII.'),
  ]},
]
