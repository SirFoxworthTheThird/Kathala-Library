const scene=(title,place,cast,findings,mode=place==='narrative-commentary'?'commentary':'direct')=>[title,cast.map(([id,status,evidence])=>[id,status,place,evidence]),findings,mode]
export const presenceBookThirteen = [
  {book:13,chapter:1,scenes:[
    scene('The mounted messenger enters on Pentecost eve','camelot-pentecost-eve-mounted-messenger',[
      ['galahad-knighting-summons-gentlewoman','Rides into the hall on a sweating horse, dismounts and asks for Launcelot.','her horse was all besweated'],
      ['arthur','Greets her and points out Launcelot.','Yonder ye may see him'],
    ],'The full fellowship’s Pentecost gathering is a source collective, not an automatically verified individual roster. The horse enters the hall before the dismount.'),
    scene('The request on Pelles’ behalf','camelot-pelles-knighting-summons',[
      ['galahad-knighting-summons-gentlewoman','Requests a forest journey on Pelles’s behalf.','I dwell, said she, with King Pelles'],
      ['launcelot','Asks her purpose and agrees to accompany her.','gladly go with you'],
    ],'Pelles is the absent sender. She withholds the specific purpose until arrival; Launcelot has not yet seen Galahad.'),
    scene('Launcelot prepares and Guenever asks when he will return','camelot-launcelot-pentecost-eve-departure',[
      ['launcelot','Orders his squire to saddle the horse and bring his arms.','saddle his horse'],
      ['guenever','Questions leaving before the feast.','Will ye leave us'],
      ['galahad-knighting-summons-gentlewoman','Promises return by tomorrow’s dinner.','tomorn by dinner time'],
    ],'The unnamed squire performs the preparation. The return promise is prospective, not an already completed round trip.'),
    scene('The forest valley and the abbey of nuns','galahad-forest-valley-nunnery-arrival',[
      ['launcelot','Rides into the valley, enters the abbey and dismounts.','an abbey of nuns'],
      ['galahad-knighting-summons-gentlewoman','Accompanies him through the gate.','with the gentlewoman'],
    ],'An unnamed squire opens the gate and a welcoming company gathers. The abbey is unnamed; do not replace it with a later traditional name absent from this passage.'),
    scene('Bors and Lionel awakened','galahad-nunnery-abbess-chamber',[
      ['launcelot','Is led to the abbess’s chamber, unarms and wakes his cousins.','he waked them'],
      ['bors-younger','Wakes and asks what brought Launcelot.','what adventure hath brought you'],
      ['lionel','Is the second sleeping cousin and shares the welcome.','Sir Bors and Sir Lionel'],
    ],'The abbess owns the room but is not yet explicitly a speaking attendee. The cousins expected to meet him at Camelot tomorrow, not already knew his summoned purpose.'),
    scene('Twelve nuns bring Galahad','galahad-nunnery-knighting-request',[
      ['galahad','Is brought as the young man nourished by twelve nuns.','brought with them Galahad'],
      ['launcelot','Receives the collective request to knight him.','make him a knight'],
    ],'Twelve nuns are physically present and weeping. This is the actual pre-knighting arrival, not a second birth or automatic recognition of paternity by everyone.'),
    scene('Galahad’s own desire for knighthood confirmed','galahad-nunnery-knighting-consent',[
      ['launcelot','Asks if the wish is Galahad’s own and promises knighthood tomorrow.','Cometh this desire of himself?'],
      ['galahad','Affirms his own wish along with the nuns.','He and all they said yea'],
    ],'The dove is a demeanor comparison. Consent to knighthood is explicit, distinct from the adults’ prior prophetic plans.'),
    scene('Galahad knighted at prime','galahad-nunnery-pentecost-prime-knighting',[
      ['launcelot','Knights Galahad at prime next morning and blesses him.','he made him knight'],
      ['galahad','Receives the order at his request.','at Galahad’s desire'],
    ],'The feast-day promise is now fulfilled. No sword or shield is specifically bestowed in this sentence; later lack of both remains authoritative.'),
  ]},
  {book:13,chapter:2,scenes:[
    scene('Galahad declines to return with Launcelot','galahad-nunnery-post-knighting-parting',[
      ['launcelot','Invites Galahad to ride to Arthur with him.','come with me'],
      ['galahad','Declines for the present.','I will not go with you'],
    ],'Galahad stays separate while Launcelot leaves with his cousins. His later entrance is not a ride already shared by these four.'),
    scene('The three knights reach Camelot during the service','camelot-pentecost-three-knights-return',[
      ['launcelot','Returns by underne with the two cousins.','took his two cousins'],
      ['bors-younger','Receives the court’s welcome.','Sir Bors'],
      ['lionel','Rejoins the feast company.','Sir Lionel'],
      ['arthur','Is at service in the minster before welcoming them.','the king and the queen were gone'],
      ['guenever','Shares the welcome after service.','passing glad'],
    ],'The route passes from minster to court. The earlier return-by-dinner promise is met without Galahad travelling with them.'),
    scene('The golden seat inscriptions discovered','camelot-pentecost-round-table-inscriptions',[
      ['arthur','Returns from service as the barons inspect the seats.','come from service'],
    ],'Golden labels appear on the seats. Their writer and writing event are not supplied; do not invent an ordinary scribe or treat inscriptions as physically seated people.'),
    scene('The reckoning upon the Siege Perilous','camelot-pentecost-siege-perilous-date',[
      ['launcelot','Reads the 454-year inscription and interprets fulfillment as today.','Four hundred winters and four and fifty'],
    ],'The inscription counts after the Passion while the calculation says from birth; preserve that chronological mismatch instead of deriving a confident modern date. The occupant has not entered yet.'),
    scene('The letters covered and Kay recalls the Pentecost custom','camelot-pentecost-dinner-adventure-custom',[
      ['arthur','Orders dinner then admits forgetting the adventure custom in his joy.','bethought me not'],
      ['kay','Reminds him not to eat before an adventure.','break your old custom'],
    ],'Silk covers the inscription, not the whole table or an occupied seat. Named knights’ place records must not be erased because their labels are temporarily concealed.'),
    scene('The report of the floating stone','camelot-floating-stone-squire-report',[
      ['floating-stone-report-squire','Reports a floating stone with a sword in the river.','a sword'],
      ['arthur','Resolves to see it.','I will see that marvel'],
    ],'The squire is an eyewitness reporting from the river, not a new bearer who carries the whole stone into the hall.'),
    scene('The red marble and the rich sword seen at the river','camelot-river-floating-sword-stone',[
      ['arthur','Goes with the knights to inspect the floating red-marble-like stone.','all the knights went with him'],
    ],'The sword is physically embedded in the floating stone with a gemmed lettered pommel. Do not automatically equate it with the earlier sword in the anvil or assign it to Arthur.'),
    scene('The sword’s gold-lettered condition','camelot-river-floating-sword-stone',[],
      'The barons read that only the rightful best knight can remove the sword. This written condition is not proof anyone has already succeeded or a speaking weapon-person.'),
    scene('Launcelot declines the sword and announces the Grail adventures','camelot-river-launcelot-sword-refusal',[
      ['arthur','Says the sword should belong to Launcelot.','this sword ought to be yours'],
      ['launcelot','Refuses to touch it, warns unsuccessful attempts bring wounds and predicts Grail adventures today.','it is not my sword'],
    ],'The king’s appraisal is not an actual successful draw. The threatened future wound is not activated by merely looking or discussing the sword.'),
  ]},
  {book:13,chapter:3,scenes:[
    scene('Arthur commands Gawaine to try the sword','camelot-river-gawaine-commanded-attempt',[
      ['arthur','Insists Gawaine attempt the sword despite refusal.','at my commandment'],
      ['gawaine','Submits to his uncle’s order.','your commandment I will obey'],
    ],'The request is compulsory kin/royal pressure, not Gawaine’s initial eager claim to be the best knight.'),
    scene('Gawaine fails and Launcelot repeats the warning','camelot-river-gawaine-failed-draw',[
      ['gawaine','Grasps but cannot move the sword and invokes duty to his uncle.','might not stir it'],
      ['arthur','Thanks him for trying.','I thank you'],
      ['launcelot','Predicts the sword will grievously wound him later.','shall touch you so sore'],
    ],'The failed attempt is current; the wound remains future. Do not remove the sword from the stone or injure Gawaine at this moment.'),
    scene('Percivale tries and fails for fellowship','camelot-river-percivale-failed-draw',[
      ['arthur','Regrets the first attempt but asks Percivale to try.','repented it much'],
      ['percivale','Attempts for Gawaine’s fellowship and cannot move the blade.','might not move it'],
    ],'The final “more” wording is retained in the manuscript; do not silently insert a negation or invent an enumerated crowd of additional failed drawers.'),
    scene('The court returns to the feast','camelot-pentecost-feast-seating',[
      ['kay','Says the adventure permits dinner.','Now may ye go'],
      ['arthur','Returns with the knights to their named seats.','the king and all went'],
    ],'Young knights serve the seated company. The collective attendance needs final exhaustive physical cast approval, without assuming the written seat labels alone prove presence.'),
    scene('The doors and windows close by themselves','camelot-pentecost-self-closing-hall',[],
      'With only the Siege Perilous empty, the hall’s doors and windows close unaided and the company is startled, though the room remains fairly lit. No named person operates them; the empty seat is not a missing manuscript scene.'),
    scene('Arthur anticipates further marvels','camelot-pentecost-self-closing-hall',[
      ['arthur','Predicts greater marvels before night.','greater marvels'],
    ],'The statement is anticipation, not a completed second wonder. The seated fellowship remains in the hall.'),
    scene('The old man and the red-armoured knight enter','camelot-galahad-white-guide-arrival',[
      ['galahad-white-guide','Arrives on foot in white with unknown origin.','clothed all in white'],
      ['galahad','Enters on foot in red armour with only an empty scabbard, no sword or shield.','without sword or shield'],
    ],'The guide is not automatically the earlier prophecy hermit. Do not equip Galahad with a sword merely because he was knighted; the current absence is explicit.'),
    scene('The young knight’s lineage and mission announced','camelot-galahad-white-guide-announcement',[
      ['galahad-white-guide','Announces royal and Joseph kinship and future completion of the marvels.','I bring here a young knight'],
      ['arthur','Is the directly addressed king.','unto Arthur'],
    ],'Galahad is the present subject; Joseph and the future achievements are absent/history/prophecy referents. The actual Siege Perilous seating follows next chapter.'),
  ]},
  {book:13,chapter:4,scenes:[
    scene('Arthur welcomes the old man and the young knight','camelot-galahad-white-guide-welcome',[
      ['arthur','Welcomes both newcomers.','ye be right welcome'],
    ],'The guide and Galahad are present addressees. No name disclosure or seat occupation has yet occurred in this welcome.'),
    scene('The red coat and ermine mantle','camelot-galahad-unarming-mantle',[
      ['galahad-white-guide','Unarms the youth and gives him the ermine-lined mantle.','furred with ermine'],
      ['galahad','Stands in a red sendal coat and follows the guide.','a coat of red sendel'],
    ],'The youth is now unarmoured for the ceremonial seating. The guide is called old knight as well as old man; that wording does not identify him as another named knight.'),
    scene('Galahad’s name revealed beneath the silk','camelot-galahad-siege-inscription-reveal',[
      ['galahad-white-guide','Raises the cloth and declares the named seat Galahad’s.','place is yours'],
      ['launcelot','Sits beside the Siege Perilous.','beside sat Sir Launcelot'],
      ['galahad','Is the youth identified by the seat’s inscription.','siege of Galahad'],
    ],'This inscription names Galahad the haut prince, distinct from the older Galahault of Surluse despite the shared honorific. The removed cover is a physical cloth.'),
    scene('Galahad takes the Siege Perilous','camelot-galahad-siege-occupation',[
      ['galahad','Sits safely in the formerly perilous place.','set him down surely'],
    ],'The foretold occupation is now actual. No injury occurs, unlike earlier warnings for unworthy sitters.'),
    scene('The message to Pelles and Petchere','camelot-galahad-guide-farewell-message',[
      ['galahad','Releases the guide’s duty and asks greetings conveyed to Pelles and Petchere.','my lord Petchere'],
    ],'Pelles is explicitly grandfather; Petchere remains a separately named absent lord pending identity review. The promised visit is future, not a present reunion.'),
    scene('The old man leaves with twenty squires','camelot-galahad-guide-twenty-squires-departure',[
      ['galahad-white-guide','Leaves and joins twenty squires before riding away.','twenty noble squires'],
    ],'His arrival was on foot but departure is mounted. The squires meet him outside the prior scene; do not place them in the hall during the seating without evidence.'),
    scene('The knights marvel and Launcelot rejoices','camelot-galahad-seating-reactions',[
      ['launcelot','Recognizes and rejoices over his son.','beheld his son'],
      ['bors-younger','Predicts great future honour.','young knight shall come'],
      ['galahad','Remains safely seated as the admired young knight.','durst sit there'],
    ],'The fellowship’s claims about heavenly origin and Grail success are reactions and prophecy, not a completed Grail quest.'),
    scene('Guenever hears of Galahad and his resemblance','camelot-guenever-galahad-news',[
      ['guenever','Hears the seating report and infers the youth is Launcelot’s son by the deceived encounter.','I may well suppose'],
    ],'She says she would like to see him, so do not place her as direct eyewitness at the prior seat event. The informants’ resemblance report reaches her before her river visit.'),
    scene('Arthur shows Galahad’s name to Gawaine','camelot-arthur-gawaine-seat-inscription',[
      ['arthur','After the meal inspects the named seat and shows Gawaine.','lift up the cloth'],
      ['gawaine','Receives the inscription’s identification and the king’s hopes.','shewed it unto Sir Gawaine'],
    ],'The cloth is again described covering the inscription after it was lifted for seating; retain the physical wording without inventing a named replacement attendant. Quest success remains future.'),
    scene('Arthur welcomes Galahad and leads him to the stone','camelot-arthur-galahad-river-route',[
      ['arthur','Welcomes Galahad and leads him by the hand toward the river adventure.','took him by the hand'],
      ['galahad','Accompanies the king down from the palace.','shew Galahad'],
    ],'The seat occupation ends in a definite departure from the hall. His upcoming draw has not occurred in this movement span.'),
  ]},
  {book:13,chapter:5,scenes:[
    scene('Guenever and the ladies follow to the floating stone','camelot-river-guenever-galahad-stone',[
      ['guenever','Follows with many ladies and points out the floating stone.','came after with many ladies'],
      ['arthur','Tells Galahad the good knights failed.','right good knights have essayed'],
      ['galahad','Hears the king at the river.','unto Sir Galahad'],
    ],'The queen is now physically present, unlike the earlier hall report. The sword is still embedded and no failed knight’s wound has yet occurred.'),
    scene('Galahad declares the adventure his own','camelot-river-galahad-sword-claim',[
      ['galahad','Explains he brought no sword because this one is his adventure.','brought none with me'],
    ],'His empty scabbard is intentional preparation. The claim is immediately tested by the actual draw next.'),
    scene('The sword drawn and sheathed','camelot-river-galahad-successful-draw',[
      ['galahad','Draws the sword effortlessly and puts it in his scabbard.','lightly drew it out'],
      ['arthur','Says God will supply a shield.','a shield God shall send you'],
    ],'Custody passes from stone to Galahad. He still lacks a shield; a promised future shield must not be equipped at this point.'),
    scene('Balin’s sword and the Dolorous Stroke recalled','camelot-river-galahad-sword-provenance',[
      ['galahad','Names the sword as Balin’s and recalls Balin, Balan and his wounded grandfather.','my grandfather King Pelles'],
    ],'The genealogy/identification says Pelles where the earlier Dolorous Stroke narrative names Pellam. Preserve that tradition conflict without merging all kings automatically. The brothers’ deaths are past, and the grandfather’s healing remains future.'),
    scene('The lady on the white palfrey arrives','camelot-river-nacien-messenger-arrival',[
      ['nacien-white-palfrey-messenger','Rides toward the company and asks for Launcelot.','a lady on a white palfrey'],
      ['launcelot','Answers that he is present.','I am here'],
    ],'The messenger’s route is described down the river without precise bank details. She is distinct from the earlier Pelles knighting messenger unless later evidence identifies them.'),
    scene('The change in Launcelot’s pre-eminence announced','camelot-river-launcelot-new-best-knight-message',[
      ['nacien-white-palfrey-messenger','Says another has surpassed Launcelot through the sword adventure.','one better than ye'],
      ['launcelot','Asks why she says his standing changed.','why say you so?'],
    ],'The comparative rank is the messenger’s announced spiritual/chivalric appraisal. It does not erase his earlier deeds or create a physical disability.'),
    scene('Launcelot’s reply and the qualification about sinful men','camelot-river-launcelot-rank-qualification',[
      ['launcelot','Says he never thought himself best.','I was never the best'],
      ['nacien-white-palfrey-messenger','Qualifies that he remains best among sinful men.','any sinful man'],
    ],'The qualification distinguishes Galahad’s ideal status rather than literally certifying every other person’s moral state.'),
    scene('Nacien’s message about the Grail','camelot-river-nacien-grail-message',[
      ['nacien-white-palfrey-messenger','Conveys Nacien’s promise of great honour and says the Grail has fed the household today.','Nacien, the hermit'],
      ['arthur','Is the directly addressed recipient.','Sir king'],
    ],'The feeding is recounted before the detailed hall manifestation below. Preserve the narrative order without inventing a second indistinguishable meal or moving the messenger’s words. Nacien is absent sender.'),
    scene('The messenger departs','camelot-river-nacien-messenger-departure',[
      ['nacien-white-palfrey-messenger','Leaves by the same route she came.','that same way'],
    ],'No death or destination beyond the reverse route is supplied. The river company remains to arrange the farewell tournament.'),
  ]},
  {book:13,chapter:6,scenes:[
    scene('Arthur requests a final gathering of the fellowship','camelot-meadow-final-fellowship-joust-plan',[
      ['arthur','Requests a final whole-fellowship tournament before the quest divides them.','never shall I see you again whole together'],
    ],'The knights agree and arm. His expectation of final dispersal is a forecast, not current mass death or a claim no individual ever returns.'),
    scene('The king’s wish to prove Galahad explained','narrative-commentary',[],
      'The narrator explains Arthur chiefly wants to test Galahad before he departs. This private motive is reader knowledge, not an additional spoken command or proof the youth will never return.'),
    scene('Galahad arms but refuses a shield','camelot-meadow-galahad-armour-without-shield',[
      ['galahad','Puts on armour and helmet at the royal request but refuses a shield.','shield would he take none'],
    ],'The king and queen urge the preparation. His sword from the stone remains his possession; no substitute shield is accepted despite the request.'),
    scene('The spear accepted and the queen watches from the tower','camelot-meadow-spear-and-tower-observers',[
      ['gawaine','Joins others asking Galahad to take a spear.','prayed him to take a spear'],
      ['galahad','Accepts the spear.','Right so he did'],
      ['guenever','Watches from a tower with her ladies.','in a tower'],
    ],'Field riders and tower spectators have different endpoints. The spear’s giver and permanent ownership are not identified.'),
    scene('Galahad’s victories in the tournament','camelot-meadow-galahad-farewell-tournament',[
      ['galahad','Excels and defeats many Round Table knights except Launcelot and Percivale.','save twain'],
    ],'The two exceptions do not prove they jousted against him or lost; the source explicitly excludes them from his defeats. No deaths are stated and no complete defeated roster is supplied.'),
  ]},
  {book:13,chapter:7,scenes:[
    scene('Guenever sees Galahad’s face','camelot-galahad-unhelmed-queen-inspection',[
      ['arthur','Has Galahad dismount and unhelm at the queen’s request.','made him to alight'],
      ['galahad','Shows his face after the tournament.','unlace his helm'],
      ['guenever','Recognizes the resemblance to Launcelot.','never two men resembled more'],
    ],'Her paternity inference follows direct sight now, beyond earlier reports. This is not a new naming or biological test.'),
    scene('The queen’s account of Galahad’s lineage','camelot-guenever-galahad-lineage-claim',[
      ['guenever','Claims Launcelot and Galahad are eighth and ninth degree from Christ.','the ninth degree'],
      ['guenever-lineage-questioning-lady','Asks whether lineage explains his prowess.','a lady that stood by'],
    ],'Retain this theological/genealogical source claim as speech, without presenting it as verified historical descent or inventing intervening ancestors.'),
    scene('Evensong and the Pentecost supper','camelot-minster-evensong-to-supper',[
      ['arthur','Returns with the estates for evensong and supper.','went to evensong'],
    ],'Each knight takes his prior place. This sequence moves from meadow to minster to hall; collective seating requires final physical cast completion rather than inferred universal names.'),
    scene('The sevenfold light and the silence of the hall','camelot-pentecost-thunder-light-manifestation',[],
      'Thunder, sevenfold-bright light and a shared altered perception fill the hall; the knights temporarily cannot speak. This is the narrated holy manifestation, not ordinary weather damage, permanent muteness or an actual change of each face’s anatomy.'),
    scene('The veiled Grail and the miraculous meal','camelot-pentecost-veiled-grail-meal',[],
      'The veiled Grail passes through with an unseen bearer, fragrance and each knight’s desired food. Do not assign a named carrier or inventory ownership when the source expressly says nobody can see who carries it.'),
    scene('The vessel departs and speech returns','camelot-pentecost-grail-departure',[],
      'The vessel disappears to an unknown place and the company regains speech. It is no longer physically available on the table; unknown departure is not destruction or theft by a named knight.'),
    scene('Arthur gives thanks','camelot-pentecost-arthur-thanksgiving',[
      ['arthur','Gives thanks for the feast-day manifestation.','we ought to thank'],
    ],'The declaration follows the completed meal. It does not narrate a second Grail procession.'),
    scene('Gawaine vows to seek the Grail openly','camelot-gawaine-grail-quest-vow',[
      ['gawaine','Vows to leave tomorrow for at least a year and day to see the vessel unveiled.','a twelvemonth and a day'],
    ],'He distinguishes being fed from seeing the hidden vessel. The quest is future and allows return if divine will prevents success; no departure has yet occurred.'),
    scene('The fellowship joins the vow','camelot-fellowship-grail-vows',[],
      'Most of the Round Table rise and take similar vows. Most does not itself enumerate all members or establish every named knight’s personal wording; the subsequent formal count is 150.'),
    scene('Arthur laments the coming dispersal','camelot-arthur-gawaine-vow-lament',[
      ['arthur','Accuses Gawaine of breaking up the fellowship and fears deaths during the quest.','nigh slain me'],
      ['gawaine','Is the directly addressed initiator.','unto Sir Gawaine'],
    ],'The king’s “slain me” is grief, not a physical death. His future mortality forecast must not prematurely mark the questers dead at this feast.'),
  ]},
  {book:13,chapter:8,scenes:[
    scene('Arthur and Launcelot speak of the fellowship’s parting','camelot-arthur-launcelot-quest-lament',[
      ['arthur','Grieves and fears never seeing the whole fellowship again.','great sorrow'],
      ['launcelot','Offers comfort through the honour of the undertaking.','comfort yourself'],
    ],'Gawaine remains the initially addressed cause of grief, but the main exchange is king and Launcelot. Certain eventual mortality is not a current death notice for every knight.'),
    scene('The ladies mourn the departure','camelot-quest-ladies-mourning',[
      ['guenever','Laments Arthur allowing the knights to go.','my lord would suffer them'],
    ],'Ladies and gentlewomen share the grief as a present collective. The knights have not yet left, so mourning does not prove loss through death.'),
    scene('Nacien’s message forbids accompanying ladies','camelot-nacien-quest-companion-prohibition',[
      ['nacien-religious-old-knight-messenger','Conveys the hermit’s rule against taking female companions on this quest.','none in this quest lead lady'],
    ],'The ladies therefore remain behind at this departure. This religious quest instruction does not erase later women encountered on their own routes or authorize a fabricated blanket absence from every Grail scene.'),
    scene('Guenever questions Galahad’s parentage','camelot-guenever-galahad-parentage-conversation',[
      ['guenever','Asks his origin and states her belief about Launcelot.','son unto Launcelot'],
      ['galahad','Gives his country but initially neither confirms nor denies paternity.','neither yea nor nay'],
    ],'Her prior certainty does not force an explicit answer before he gives one. The conversation is private enough to distinguish guarded speech from public lineage proof.'),
    scene('Galahad’s guarded reply','camelot-guenever-galahad-parentage-conversation',[
      ['galahad','Blushes and asks why she questions what she knows, promising public knowledge later.','wherefore do ye ask it me?'],
    ],'This is modest guarded acknowledgement, not denial of the narrated parentage or a newly discovered biological father.'),
    scene('Galahad lodged in Arthur’s chamber','camelot-galahad-arthur-chamber-night',[
      ['galahad','Sleeps in Arthur’s chamber and bed as an honour.','in his own bed'],
    ],'The lodging does not place Arthur in the same bed or narrate intimacy. His sleepless night is described separately next.'),
    scene('Arthur renews his appeal to Gawaine and Launcelot','camelot-quest-departure-morning-appeal',[
      ['arthur','Rises after sleepless grief and asks if the quest can be undone.','had no rest'],
      ['gawaine','Is rebuked again as the vow’s initiator.','Gawaine, Gawaine'],
      ['launcelot','Explains the sworn knights cannot abandon it.','may not leave it'],
    ],'The king understands the constraint without accepting it emotionally. No oath is actually revoked.'),
    scene('The knights arm and hear service','camelot-quest-departure-arming-minster',[
      ['arthur','Goes to the minster with Guenever.','the king and the queen'],
      ['guenever','Attends the morning service.','went unto the minster'],
      ['launcelot','Orders arms and joins the ready company without helm or shield yet.','save their shields and their helms'],
      ['gawaine','Shares the arming orders and service.','Launcelot and Gawaine'],
    ],'The later helming occurs after the count. Do not apply fully helmeted status to the earlier church service.'),
    scene('The hundred and fifty questers counted','camelot-one-hundred-fifty-questers-count',[
      ['arthur','Requests a count after service.','to account them'],
    ],'Exactly 150 Round Table questers are counted and helmeted. A count is source evidence for a collective, not a license to invent the unnamed remainder or assume the king is one of the departing 150.'),
    scene('Guenever withdraws and Launcelot follows','camelot-guenever-private-farewell-chamber',[
      ['guenever','Withdraws to conceal her grief.','departed into her chamber'],
      ['launcelot','Follows when he notices her absence.','went till her chamber'],
    ],'The armed fellowship waits elsewhere. This pause explains why departure language preceded the actual mounted street exit.'),
    scene('The private farewell and blessing','camelot-guenever-launcelot-quest-farewell',[
      ['guenever','Cries out at separation and blesses the whole company’s safety.','good conduct and safety'],
      ['launcelot','Promises to return as soon as honour permits.','as soon as I may'],
    ],'Her “put me to death” is emotional reproach, not an actual death event. The blessing does not guarantee the survival of every quester.'),
    scene('The company rides through Camelot','camelot-grail-company-street-departure',[
      ['launcelot','Returns to the waiting fellowship and rides out with them.','abode his coming'],
      ['arthur','Turns away speechless with grief as the streets mourn.','might not speak for weeping'],
    ],'The king remains behind as watcher. Temporary grief-related silence is distinct from the earlier miraculous hall silence.'),
    scene('The welcome at Vagon’s castle','vagon-castle-grail-company-night',[
      ['vagon','Opens his castle and welcomes the questers.','an old man that hight Vagon'],
    ],'The city/castle and its living lord share a name. The full company lodges before separating; ownership does not make the place a person record.'),
    scene('The questers part onto separate ways','vagon-grail-company-route-division',[],
      'The next morning the questers separate to chosen routes with sorrow. Only routes individually narrated later may be assigned; do not retain all 150 as co-present companions in every subsequent adventure.'),
  ]},
  {book:13,chapter:9,scenes:[
    scene('Galahad reaches the White Abbey after four days','white-abbey-galahad-four-day-arrival',[
      ['galahad','Rides four uneventful days still shieldless and is welcomed at the abbey.','yet without shield'],
      ['bagdemagus','Meets the youth as a fellow Round Table knight.','Sir Bagdemagus'],
      ['uwaine-morgan-son','Shares the welcome and supper.','Sir Uwaine'],
    ],'The named Uwaine lacks a qualifier and needs final identity confirmation. The abbey is white and unnamed beyond that description, not automatically the earlier White Abbey in other traditions.'),
    scene('Bagdemagus and Uwaine explain the shield’s danger','white-abbey-dangerous-shield-account',[
      ['galahad','Asks what brought the two here and agrees to attempt after Bagdemagus if needed.','I have no shield'],
      ['bagdemagus','Plans to test the shield tomorrow despite reported danger.','I shall it bear'],
      ['uwaine-morgan-son','Shares the initial explanation.','said they'],
    ],'The three-day death/maiming rule is reported warning, not an injury to everyone who sees the shield. Galahad still has not received it.'),
    scene('The white shield with the red cross shown behind the altar','white-abbey-shield-altar',[
      ['bagdemagus','After mass asks to see the shield.','where the adventurous shield was'],
      ['white-abbey-shield-monk','Leads him behind the altar and warns it belongs only to the worthiest.','in the middes was a red cross'],
    ],'The white shield is physically hanging behind the altar. It is a distinct item from every earlier white tournament shield; later history will establish its specific provenance.'),
    scene('Bagdemagus takes the shield despite the warning','white-abbey-bagdemagus-shield-taking',[
      ['bagdemagus','Admits not being best but takes the shield out.','yet shall I essay'],
    ],'Custody moves from abbey display to Bagdemagus, an actual unauthorized trial rather than a mere proposed attempt.'),
    scene('Galahad remains while the squire accompanies Bagdemagus','white-abbey-galahad-bagdemagus-separation',[
      ['bagdemagus','Asks Galahad to wait and leaves with a reporting squire.','took with him a good squire'],
      ['galahad','Agrees to remain at the abbey.','I shall abide you here'],
    ],'The squire is a named-role participant on the departure route. Uwaine’s individual next movement is not supplied; do not carry Galahad into the coming duel.'),
    scene('The white knight appears near the hermitage','bagdemagus-white-knight-valley-hermitage',[
      ['white-shield-guardian-knight','Appears in white armour on a white-equipped horse after two miles.','white armour, horse and all'],
    ],'Bagdemagus and his squire are the approaching witnesses. The guardian remains unnamed and refuses an earthly identity later; do not assign a canonical saint or angel without source support.'),
    scene('Bagdemagus wounded through the right shoulder','bagdemagus-white-knight-shield-punishment',[
      ['bagdemagus','Breaks his spear and is pierced through the unprotected right shoulder and thrown.','right shoulder'],
      ['white-shield-guardian-knight','Delivers the wound while the shield does not cover that point.','the shield covered him not'],
    ],'The wound’s side is explicit and should remain individual. The blow is not immediate death; long survival and recovery follow.'),
    scene('The shield reclaimed for Galahad','white-shield-guardian-squire-custody',[
      ['white-shield-guardian-knight','Dismounts, takes the shield and directs its delivery to Galahad.','took the white shield'],
      ['bagdemagus-shield-report-squire','Receives the command to bring it to the abbey.','Bear this shield'],
    ],'The shield leaves Bagdemagus’s possession. Transfer toward Galahad is commissioned here; actual handover comes when the squire returns.'),
    scene('The white knight refuses his name and explains the shield’s owner','white-shield-guardian-squire-explanation',[
      ['bagdemagus-shield-report-squire','Asks the guardian’s name and the danger’s reason.','what is your name?'],
      ['white-shield-guardian-knight','Refuses his name and states the shield belongs only to Galahad.','none earthly man'],
    ],'This withheld identity must remain unresolved. The declared ownership does not yet physically put the shield around Galahad’s neck.'),
    scene('The wounded king brought to an abbey','bagdemagus-wounded-abbey-transfer',[
      ['bagdemagus-shield-report-squire','Checks the wound, fetches a horse and painfully transports the king.','brought him with great pain'],
      ['bagdemagus','Fears death and is unarmed and put to bed for wound care.','laid in a bed'],
    ],'The destination is “an abbey,” not explicitly the White Abbey left earlier. Avoid merging them or placing the king immediately back beside Galahad.'),
    scene('Bagdemagus’ long recovery','bagdemagus-wounded-abbey-convalescence',[
      ['bagdemagus','Lies long and narrowly survives.','escaped hard with the life'],
    ],'This is explicit survival, not a tomb or death. The duration is unspecified and must not turn into an exact date.'),
  ]},
  {book:13,chapter:10,scenes:[
    scene('The squire gives Galahad the white shield','white-abbey-squire-galahad-shield-delivery',[
      ['bagdemagus-shield-report-squire','Returns with the guardian’s greeting and shield instruction.','sendeth you greeting'],
      ['galahad','Accepts the news with thanks.','blessed be God'],
    ],'The shield’s return to the abbey and delivery are confirmed by Galahad wearing it next. Bagdemagus remains in the convalescent abbey, not present solely through the report.'),
    scene('Galahad arms with the shield','white-abbey-galahad-shield-arming',[
      ['galahad','Arms, mounts and hangs the white shield around his neck.','hung the white shield'],
    ],'This is actual equipped custody. Unlike Bagdemagus’s attempt, it does not harm the rightful bearer.'),
    scene('Uwaine declined and the squire retained','white-abbey-galahad-uwaine-route-separation',[
      ['uwaine-morgan-son','Offers companionship but leaves when declined.','departed Uwaine'],
      ['galahad','Says he must travel alone except the squire.','save this squire'],
    ],'The squire continues with Galahad and Uwaine separates. “Alone” is expressly qualified, so do not drop the attendant from the next history narration.'),
    scene('The meeting with the white knight at the hermitage','galahad-white-guardian-hermitage-meeting',[
      ['galahad','Finds the guardian waiting beside the hermitage.','abode him'],
      ['white-shield-guardian-knight','Exchanges courteous greetings.','saluted other courteously'],
    ],'The guardian is the same white knight from the shield trial, without a disclosed personal name. The squire remains to hear the account.'),
    scene('The story of Joseph’s journey to Sarras','galahad-white-guardian-shield-history',[
      ['galahad','Asks the shield’s marvels.','by this shield'],
      ['white-shield-guardian-knight','Begins a history thirty-two years after the Passion, with Joseph travelling from Jerusalem to Sarras.','thirty-two year'],
    ],'Joseph and his kin belong to the reported sacred past, not physically present in the current hermitage scene.'),
    scene('Evelake’s war with Tolleme recalled','galahad-white-guardian-shield-history',[
      ['white-shield-guardian-knight','Recounts Evelake’s war with his cousin Tolleme.','Tolleme la Feintes'],
    ],'Both kings are past actors in the narrated history. The description of their religious enemies is the source’s outlook, not a new general claim about present peoples.'),
    scene('Joseph’s son teaches Evelake and makes the shield','galahad-white-guardian-shield-history',[
      ['white-shield-guardian-knight','Distinguishes Joseph’s son as teacher and shield-maker in Evelake’s conversion story.','Joseph, the son of Joseph'],
    ],'Father and son must not be collapsed into one body merely because later text abbreviates the name. The historical shield-making does not create a duplicate present shield.'),
    scene('The image upon the shield turns the battle','galahad-white-guardian-shield-history',[
      ['white-shield-guardian-knight','Describes the uncovered cross image defeating the king’s enemies.','a figure of a man on the Cross'],
    ],'This is a reported miracle in Evelake’s battle, not current Galahad fighting Tolleme or a literal crucified man standing in the hermitage.'),
    scene('The severed hand restored by the cross','galahad-white-guardian-shield-history',[
      ['white-shield-guardian-knight','Recounts a soldier’s severed hand being restored by touching the cross.','as whole as ever'],
    ],'The soldier is unnamed and belongs to the history. Do not use this restoration to heal Bertelot’s unrelated recent amputation.'),
    scene('The cross vanishes and Evelake accepts baptism','galahad-white-guardian-shield-history',[
      ['white-shield-guardian-knight','Recounts the first cross image vanishing and Evelake’s baptism.','King Evelake was baptised'],
    ],'The later blood cross has a different origin explained next chapter. Baptism belongs to Evelake and the past city, not a new rite for Galahad.'),
    scene('The journey to Britain and Joseph’s imprisonment','galahad-white-guardian-shield-history',[
      ['white-shield-guardian-knight','Describes Evelake following Joseph to Britain and a local ruler imprisoning Joseph.','put Joseph into prison'],
    ],'The captor is unnamed; do not identify him with a later Arthurian enemy by religion alone. Which Joseph is abbreviated here needs final historical-identity care.'),
    scene('Mondrames delivers Joseph','galahad-white-guardian-shield-history',[
      ['white-shield-guardian-knight','Recounts Mondrames’s conquest and Joseph’s release.','Mondrames'],
    ],'The reported conversion of the population is part of the source’s sacred history, not a present survey or a new current British political state.'),
  ]},
  {book:13,chapter:11,scenes:[
    scene('Joseph’s deathbed token for Evelake recalled','galahad-white-guardian-shield-history',[
      ['white-shield-guardian-knight','Continues with dying Joseph asked to leave Evelake a remembrance.','leave me some token'],
    ],'The historical speaker is still the guardian recounting past dialogue. Joseph is not now alive beside Galahad.'),
    scene('The cross made upon the shield in Joseph’s blood','galahad-white-guardian-shield-history',[
      ['white-shield-guardian-knight','Describes Joseph making the red cross from his unstoppable nosebleed.','his own blood'],
    ],'This supplies the present shield’s red marking after the earlier image vanished. Do not create an additional bloodied shield or transfer bodily injury to Galahad.'),
    scene('The prophecy of Galahad’s use of the shield','galahad-white-guardian-shield-history',[
      ['white-shield-guardian-knight','Quotes Joseph’s prophecy that the fresh blood sign and shield await Galahad.','last of my lineage'],
    ],'The lineage claim and unchanging blood belong to the narrated religious tradition. The current bearer already received the one item; no second bestowal is narrated.'),
    scene('The appointed place beside Nacien’s grave','galahad-white-guardian-shield-history',[
      ['white-shield-guardian-knight','Explains deposit where Nacien is buried and the fifteenth-day-after-knighting prophecy.','the fifteenth day'],
    ],'The earlier direct travel described four uneventful days; preserve the different timing claims without manufacturing eleven missing days. Nacien’s grave must not automatically kill every contemporary hermit named Nacien.'),
    scene('The white knight disappears','galahad-white-guardian-hermitage-departure',[
      ['white-shield-guardian-knight','Vanishes after telling the history.','vanished away'],
    ],'No personal name or ordinary destination is revealed. Vanishing is not narrated death.'),
    scene('The squire asks to be made knight','galahad-shield-squire-knighthood-request',[
      ['bagdemagus-shield-report-squire','Dismounts from his hackney, kneels and asks to remain until knighted.','made him knight'],
      ['galahad','Receives the request.','at Galahad’s feet'],
    ],'The squire becomes Melias by explicit naming later; retain one identity through the transition rather than adding a new unrelated knight.'),
    scene('The return to the abbey','galahad-squire-white-abbey-return',[
      ['galahad','Grants the request and returns with the squire to the abbey.','turned again unto the abbey'],
    ],'The abbey’s welcome is actual. The knighting has not yet happened; the attendant remains a squire overnight.'),
    scene('The noisy tomb in the churchyard','white-abbey-noisy-churchyard-tomb',[
      ['galahad','Is led by a monk to the disturbing tomb.','a monk brought him'],
    ],'The household suspects a fiend; this is initially their belief, confirmed by the following manifestation. No named corpse or monster should be supplied prematurely.'),
  ]},
  {book:13,chapter:12,scenes:[
    scene('Galahad approaches the tomb without his helm','white-abbey-noisy-churchyard-tomb',[
      ['galahad','Approaches armed except for his helm and is told to lift the tomb.','all armed save his helm'],
    ],'The monk/good man is an unnamed guide. Do not imply Galahad has discarded all armour or equipped a new weapon.'),
    scene('The warning from within the tomb','white-abbey-noisy-tomb-warning',[
      ['galahad','Hears the warning naming him as Christ’s servant.','Sir Galahad, the servant'],
    ],'The voice comes from within before a visible figure emerges. Its fear of return does not identify a named historical person.'),
    scene('The fiend emerges in smoke','white-abbey-fiend-tomb-emergence',[
      ['galahad','Lifts the stone, sees smoke and a manlike figure and recognizes a fiend.','likeness of a man'],
    ],'The source explicitly identifies the manifestation as fiendish. The figure is not the armed corpse subsequently seen inside and must not be modeled as that corpse revived.'),
    scene('The voice speaks of Galahad’s protecting angels','white-abbey-fiend-protecting-angels-voice',[
      ['galahad','Hears the voice say angels prevent its power harming him.','so many angels'],
    ],'The angels are described by the voice, not individually seen and named. Do not populate a counted ordinary retinue from an unspecified spiritual claim.'),
    scene('The corpse and sword within the tomb','white-abbey-opened-tomb-corpse',[
      ['galahad','Sees an armed corpse and a sword beside it.','a body all armed'],
    ],'The corpse is unnamed and distinct from the emerged fiend. The sword stays beside it; no taking by Galahad is narrated.'),
    scene('The order to remove the false Christian’s body','white-abbey-corpse-removal-order',[
      ['galahad','Orders removal because he judges the dead man unworthy of the churchyard.','let us remove this body'],
    ],'This is the story’s religious judgment and an order, without a named new burial site. Do not invent a grave destination, burning or revival.'),
    scene('The good man explains the tomb’s meaning','white-abbey-galahad-tomb-allegory',[
      ['white-abbey-tomb-explaining-good-man','Explains the body as an allegory of worldly hardness and sin.','betokeneth the duresse'],
      ['galahad','Returns, unarms and accepts the explanation.','I believe you right well'],
    ],'The explanation is theological interpretation, not a literal mapping of every past father/son into current physical cast. The interpreter is not securely identified with every earlier monk.'),
    scene('Melias made knight the next morning','white-abbey-melias-knighting',[
      ['galahad','Knights the squire after the night’s rest and asks his name and kin.','made the squire knight'],
      ['melias-lile','Names himself Melias de Lile, Denmark’s king’s son.','Melias de Lile'],
    ],'This explicitly resolves bagdemagus-shield-report-squire to Melias for the final canonical identity model. Do not confuse him with Meliagaunce or other similar names.'),
    scene('The request to accompany Galahad','white-abbey-melias-companionship-grant',[
      ['melias-lile','Claims a reasonable first boon to ride until adventure parts them.','till that some adventure depart us'],
      ['galahad','Grants the companionship.','I grant you'],
    ],'His earlier insistence on solitude is now qualified by the new knighthood and accepted boon, not a contradiction to resolve by omitting Melias.'),
    scene('The week’s ride without adventure','galahad-melias-uneventful-week-route',[
      ['melias-lile','Receives armour, spear and horse for travel.','his armour and his spear and his horse'],
      ['galahad','Rides with him for a week without adventure.','all that week'],
    ],'The provision’s donors and exact armorial design are unnamed. No invented encounters should fill the explicitly uneventful interval.'),
    scene('The inscribed cross at the two roads','galahad-melias-monday-two-way-cross',[
      ['galahad','Reaches a two-way inscribed cross with Melias after leaving an abbey Monday morning.','Monday in the morning'],
      ['melias-lile','Reads the dangerous-way choice with his companion.','two ways'],
    ],'The inscription is a warning, not an enacted attack. The left-hand trial and the other good-man requirement should not be replaced by a fabricated north/south map orientation.'),
    scene('Melias chooses the left-hand adventure','galahad-melias-two-way-parting',[
      ['melias-lile','Insists on the left-hand way to prove himself.','take the way on the left hand'],
      ['galahad','Warns he would fare better himself, then permits the choice.','Take it in God’s name'],
    ],'The next narrative follows the chosen route. This consent does not guarantee safety or mean Galahad secretly accompanies him on the same path.'),
  ]},
  {book:13,chapter:13,scenes:[
    scene('Melias finds the forest lodge after two days','melias-left-way-forest-lodge',[
      ['melias-lile','Rides more than two days and finds a bough lodge with food and a golden crown.','two days and more'],
    ],'The arranged meal has no visible host. No one is physically present merely because the goods are prepared.'),
    scene('The golden crown taken','melias-forest-lodge-crown-taking',[
      ['melias-lile','Ignores the food and takes the golden crown.','took it up'],
    ],'The crown is not his and is later explicitly interpreted as theft. Custody changes without a grant or named previous owner.'),
    scene('The demand to return the crown','melias-crown-pursuer-road',[
      ['melias-crown-reclaiming-knight','Pursues and demands the stolen crown.','which is not yours'],
      ['melias-lile','Prepares to defend and prays for help.','thy new-made knight'],
    ],'The challenger is unnamed. His recovery demand does not make the crown a rightful prize already won by Melias.'),
    scene('Melias wounded and the crown reclaimed','melias-crown-pursuer-joust',[
      ['melias-crown-reclaiming-knight','Pierces Melias’s left side, retakes the crown and rides off.','took the crown'],
      ['melias-lile','Falls nearly dead and cannot move.','through the left side'],
    ],'The wound is left-sided and severe. The crown is no longer with Melias; near death is not actual death.'),
    scene('Galahad finds Melias near death','galahad-melias-wounded-road-reunion',[
      ['galahad','Finds Melias by chance and asks who wounded him.','found him there'],
      ['melias-lile','Lies in mortal danger.','peril of death'],
    ],'Their routes rejoin without a narrated tracking plan. Galahad’s earlier warning does not make him an eyewitness to the crown theft or first joust.'),
    scene('Melias asks to be carried to the abbey','galahad-melias-wounded-road-reunion',[
      ['melias-lile','Asks transport for confession and last rites rather than death in the forest.','bear me unto the abbey'],
      ['galahad','Agrees and asks where the attacker is.','where is he'],
    ],'The abbey is reported nearby, not reached yet. The request for rites does not mean a priest or sacrament is already present on the road.'),
    scene('The first assailant wounded and unhorsed','galahad-melias-first-assailant-joust',[
      ['melias-lile','Identifies the returning challenger.','that is he'],
      ['galahad','Wounds him through the shoulder, unhorses him and breaks his own spear.','Galahad’s spear brake'],
      ['melias-crown-reclaiming-knight','Falls with a penetrating shoulder wound.','through his shoulder'],
    ],'Melias’s “slain me” is a living victim’s speech. The first attacker is wounded but not explicitly dead.'),
    scene('The second assailant loses his left arm and flees','galahad-melias-second-assailant-joust',[
      ['melias-second-assailant','Breaks a surprise spear on Galahad, loses his left arm and flees.','the left arm'],
      ['galahad','Cuts off the arm and pursues.','pursued fast after him'],
    ],'The amputation side is explicit. The second knight is distinct from the shoulder-wounded first; no killing is narrated in the pursuit.'),
    scene('Melias carried on Galahad’s horse to the abbey','galahad-melias-shared-horse-abbey-transfer',[
      ['galahad','Returns, sets Melias in front on his horse and supports him from behind.','held him in his arms'],
      ['melias-lile','Is transported with the spear fragment still in his body and asks communion.','truncheon of his spear'],
    ],'They share one mount; Melias’s original horse’s fate is not given. The embedded fragment is from the assailant’s weapon, not Galahad’s later broken spear by default.'),
    scene('The spear fragment withdrawn and Melias swoons','melias-abbey-sacrament-fragment-removal',[
      ['melias-lile','Receives communion, pulls out the fragment himself and swoons.','he drew out the truncheon'],
    ],'He is alive after the swoon. The extraction is his narrated action; do not credit a named surgeon or Galahad without evidence.'),
    scene('The monk promises a seven-week cure','melias-abbey-knight-monk-treatment',[
      ['melias-healing-knight-monk','Examines the wound and promises healing within seven weeks.','within the term of seven weeks'],
    ],'The old monk is a former knight but unnamed. This is a prognosis, not immediate full healing or a completed seven-week stay by Galahad.'),
    scene('Galahad stays three days while Melias begins to mend','melias-abbey-three-day-galahad-stay',[
      ['galahad','Unarms, stays three days and asks about recovery.','abide there three days'],
      ['melias-lile','Says his condition is improving.','turned unto helping'],
    ],'Improvement is partial and precedes the promised seven-week cure. Melias remains under care when Galahad leaves.'),
  ]},
  {book:13,chapter:14,scenes:[
    scene('Galahad announces his departure','melias-abbey-galahad-departure-plan',[
      ['galahad','Says the wider Grail quest requires him to leave.','I have much on hand'],
    ],'Melias and the healing monk are the continuing nearby company. The plan does not claim Melias is already able to travel.'),
    scene('The monk explains the two roads and Melias’ presumption','melias-abbey-road-allegory',[
      ['melias-healing-knight-monk','Interprets the wound through sin, lack of confession and the two spiritual roads.','right hand betokeneth'],
    ],'The speech shifts address between Galahad and Melias. Preserve the moral allegory as the monk’s interpretation, not a medical diagnosis or proof that every wounded knight is sinful.'),
    scene('The crown and the two knights interpreted','melias-abbey-crown-assailants-allegory',[
      ['melias-healing-knight-monk','Calls the crown-taking covetous theft and the assailants emblems of two deadly sins.','covetise and in theft'],
    ],'The allegory does not erase actual material wounds or transform the two physical opponents into named demons. Galahad’s freedom from deadly sin is the interpreter’s theological appraisal.'),
    scene('The farewell to Melias','melias-abbey-galahad-farewell',[
      ['galahad','Blesses Melias’s health and rides away.','God send you health'],
      ['melias-lile','Promises to seek him once able to ride.','as soon as I may ride'],
    ],'The conditional future search has not begun. Galahad leaves alone; Melias remains to heal.'),
    scene('The travels and departure from Abblasoure','galahad-abblasoure-travels',[
      ['galahad','Travels on and leaves Abblasoure without the mass he usually hears.','named Abblasoure'],
    ],'The source hedges place or castle and names no exact route. His customary devotion does not make this unperformed mass occur implicitly.'),
    scene('The prayer in the deserted chapel','galahad-mountain-deserted-chapel',[
      ['galahad','Finds an empty old mountain chapel and kneels for guidance.','found there nobody'],
    ],'The explicit emptiness excludes a silently present priest or congregation. The later voice is not proof a hidden ordinary person was there.'),
    scene('The command to end the Castle of Maidens’ custom','galahad-deserted-chapel-guiding-voice',[
      ['galahad','Hears a voice directing him to abolish the wicked custom.','Castle of Maidens'],
    ],'The voice has no named visible speaker. The new castle quest is commanded, not yet achieved, and must be distinguished from earlier same-named tournament sites.'),
  ]},
  {book:13,chapter:15,scenes:[
    scene('Galahad reaches the valley castle beside Severn','severn-castle-maidens-valley-approach',[
      ['galahad','Rides half a mile to a ditched valley castle beside Severn.','hight Severn'],
    ],'The river name and relative terrain are explicit. Do not invent a surveyed location or merge this stronghold with every earlier Castle of Maidens.'),
    scene('The old man warns Galahad away','severn-castle-maidens-aged-man-road',[
      ['castle-maidens-aged-road-man','Names the castle and warns against entering.','turn again'],
      ['galahad','Condemns the place and refuses to retreat.','shall not turn again'],
    ],'The road elder is not automatically the religious key-bearer encountered inside later.'),
    scene('The seven maidens warn of the water crossing','severn-castle-maidens-seven-warnings',[
      ['galahad','Checks his arms and shield and questions the warning about crossing.','pass the water'],
    ],'Seven unnamed maidens meet him physically. They are distinct from the seven armed brothers and from the many captives inside.'),
    scene('The message to the castle’s defenders','severn-castle-maidens-squire-message',[
      ['castle-maidens-defiance-squire','Brings the defenders’ challenge and returns with Galahad’s purpose.','the squire entered'],
      ['galahad','Declares he will destroy the evil custom.','destroy the wicked custom'],
    ],'The messenger crosses the gate; Galahad remains outside until the fight carries through.'),
    scene('The seven brothers threaten Galahad','severn-castle-maidens-seven-brothers-sortie',[
      ['galahad','Asks whether all seven mean to attack together.','all have ado with me at once'],
    ],'Seven mutually related unnamed knights affirm the threat. Their future promised death for him does not mean the attack succeeds.'),
    scene('The first charge and the broken spears','severn-castle-maidens-first-charge',[
      ['galahad','Unhorses the foremost and receives spear blows on his shield.','their spears brake'],
    ],'The first knight’s nearly broken neck is not actual death. The six remaining spears break; do not declare Galahad’s own spear broken unless the source states it.'),
    scene('The brothers routed through the castle and out the other gate','severn-castle-maidens-through-gates-pursuit',[
      ['galahad','Draws his sword, routs the brothers and pursues through the castle to another gate.','another gate'],
    ],'All seven escape this encounter alive; their reported deaths occur later elsewhere. The two gates support a through-route without an invented exact interior plan.'),
    scene('The castle keys given to Galahad','severn-castle-maidens-key-transfer',[
      ['castle-maidens-religious-key-bearer','Gives Galahad the castle keys.','have here the keys'],
      ['galahad','Receives control of the gates.','Sir Galahad'],
    ],'The key-bearer is a religious elder, unnamed. Keys give practical access and stewardship, not an automatic personal inheritance of the whole lordship.'),
    scene('The people welcome their deliverer','severn-castle-maidens-opened-streets',[
      ['galahad','Opens the gates and receives the residents’ welcome.','opened the gates'],
    ],'The unnumbered crowd is physically present. Their hopeful language does not prove all legal restoration is complete before the following arrangements.'),
    scene('The advice to summon the lawful retainers','severn-castle-maidens-retainer-counsel',[
      ['castle-maidens-retainer-counselling-woman','Warns the brothers may return that night and advises restoring the old customs through retainers’ oaths.','they will come again'],
      ['galahad','Agrees to summon them.','I will well'],
    ],'Her prediction of return does not actually occur in the text here. The retainers are absent until summoned; do not add an invented night battle.'),
    scene('The summons sounded upon the horn','severn-castle-maidens-ivory-horn-summons',[
      ['castle-maidens-retainer-counselling-woman','Provides an ivory horn bound with gold.','an horn of ivory'],
      ['galahad','Blows the two-mile summons and sits on a bed.','blown the horn'],
    ],'The horn is a functional summons object, not a proven magical relic. Resting on a bed does not mean a sexual encounter or new bedroom tenancy.'),
    scene('The priest recounts the murder of Lianour and his son','severn-castle-maidens-priest-history',[
      ['castle-maidens-history-priest','Reports the brothers’ seven-year-old murder of Duke Lianour and his eldest son and coercive seizure.','Duke Lianour'],
    ],'Galahad hears a history, not a present murder. The duke, dead son and seven past attackers do not become active current hall cast through the report.'),
    scene('The daughter’s prophecy and the imposed custom recalled','severn-castle-maidens-priest-history',[
      ['castle-maidens-history-priest','Recounts the daughter’s prophecy and the brothers’ forced detention policy.','Ye have done unto me great wrong'],
    ],'The reported coercion and devouring of maidens should not be sanitized into ordinary lodging custom. The prophecy’s future deliverer is now present, but the daughter speaks only in past quotation.'),
    scene('The elder daughter’s death and the captive younger sister','severn-castle-maidens-priest-daughters-report',[
      ['galahad','Asks if the original daughter remains alive here.','is she here'],
      ['castle-maidens-history-priest','Says she died within three nights of coercion and identifies the captive younger sister.','her younger sister'],
    ],'The elder is dead from the past ordeal; the younger is living and captive. Do not merge the sisters or make the prophecy speaker a present survivor.'),
    scene('Homage restored to the surviving daughter','severn-castle-maidens-lawful-homage',[
      ['galahad','Has the assembled retainers swear allegiance to the surviving daughter.','homage and fealty'],
      ['lianour-younger-daughter','Receives restored recognition of her right.','the king’s daughter'],
    ],'The text now says king’s daughter after naming her father Duke Lianour. Preserve the title discrepancy while distinguishing her from the dead elder sister; no personal royal promotion is narrated.'),
    scene('The seven brothers’ deaths reported and Galahad departs','severn-castle-maidens-seven-deaths-news',[
      ['castle-maidens-seven-deaths-messenger','Reports Gawaine, Gareth and Uwaine killed the seven.','had slain the seven brethren'],
      ['galahad','Accepts the report and departs with armour and horse.','I suppose well'],
    ],'This is offstage death news, not Galahad killing the routed men. The named reported killers’ involvement must be retained despite earlier general characterization; a fuller account follows.'),
  ]},
  {book:13,chapter:16,scenes:[
    scene('Gawaine follows Galahad’s route through the abbeys','gawaine-white-abbey-melias-route',[
      ['gawaine','Learns Galahad’s route at the shield abbey and reaches Melias’s sickbed abbey.','where Melias lay sick'],
    ],'Two abbeys are traversed, not a single assumed institution. Gawaine follows information rather than directly seeing Galahad.'),
    scene('Melias recounts Galahad’s adventures','melias-abbey-gawaine-report',[
      ['melias-lile','Recounts the feats while still recovering.','told Sir Gawaine'],
      ['gawaine','Wishes to join Galahad because of his success.','will not depart from him lightly'],
    ],'The wish is not an accepted partnership. The former companion remains ill, not travelling on the quest again yet.'),
    scene('The monk rebukes Gawaine’s life','melias-abbey-gawaine-monk-rebuke',[
      ['gawaine-rebuking-abbey-monk','Says Galahad will reject his sinful fellowship.','wicked and sinful'],
      ['gawaine','Asks why.','Why?'],
    ],'The monk is unnamed and not securely identical with Melias’s healer. The moral judgment belongs to the religious speaker, not a physical curse that instantly injures Gawaine.'),
    scene('Gareth joins and the two depart after mass','melias-abbey-gareth-gawaine-reunion',[
      ['gareth','Arrives and rejoices with Gawaine.','came in riding Sir Gareth'],
      ['gawaine','Shares the reunion and departs after next morning’s mass.','heard mass'],
    ],'This is actual renewed company despite Gareth’s earlier rejection of his brothers’ murder plots; preserve the source rather than deleting the meeting.'),
    scene('The three promise to remain together','gawaine-gareth-uwaine-avoutres-quest-party',[
      ['uwaine-les-avoutres','Joins and says he has met no adventure since leaving court.','Sir Uwaine les Avoutres'],
      ['gawaine','Shares the report and a conditional companionship promise.','Nor we'],
      ['gareth','Is the third knight in the new party.','the three knights'],
    ],'Uwaine’s qualifier is explicit here, unlike the earlier shield abbey Uwaine. Do not silently merge both without identity evidence. Their promise allows separation by fortune.'),
    scene('The seven brothers attack the three questers','castle-maidens-seven-brothers-three-questers',[
      ['gawaine','Arrives near Castle of Maidens with his two companions.','the three knights'],
    ],'The routed seven brothers recognize an opportunity for revenge on Arthur’s knights. They are living aggressors here after Galahad spared them, not ghosts of an earlier death.'),
    scene('The seven brothers slain','castle-maidens-seven-brothers-deaths',[
      ['gawaine','Kills one brother and joins the remaining killings.','slew one'],
      ['gareth','Kills another and helps finish the group.','each one of his fellows'],
      ['uwaine-les-avoutres','Kills one with the companions before the rest are slain.','so slew the remnant'],
    ],'All seven die. The source assigns one initial death to each quester but not the remaining four individually; do not fabricate a personal kill count. This direct account grounds the earlier news report.'),
    scene('The three lose Galahad’s route and part','gawaine-gareth-uwaine-route-separation',[
      ['gawaine','Loses Galahad’s route with the party and separates.','lost the way'],
      ['gareth','Takes a separate way after the group divides.','departed from other'],
      ['uwaine-les-avoutres','Leaves the shared route.','every each of them'],
    ],'The companionship vow ends under its stated fortune exception. The other two destinations are not supplied.'),
    scene('Gawaine asks lodging and speaks of his life','gawaine-hermit-evensong-lodging',[
      ['gawaine','Asks charity lodging, names himself and reports the monk’s rebuke.','my name is Sir Gawaine'],
      ['gawaine-seven-sins-hermit','Receives him during Marian evensong and asks about his life with God.','betwixt God and you'],
    ],'The hermit is distinct from the abbey monk unless evidence establishes identity. No named saint appears because evensong is addressed to Our Lady.'),
    scene('The hermit contrasts Gawaine’s deeds with Galahad’s','gawaine-hermit-seven-brothers-judgment',[
      ['gawaine-seven-sins-hermit','Condemns the killings and contrasts them with Galahad’s restraint.','shall slay no man lightly'],
    ],'The religious appraisal accounts for spiritual failure, not a new witnessed murder. Galahad’s restraint here does not erase his actual attacks or later source events.'),
    scene('The allegory of the castle and the seven sins','gawaine-hermit-castle-seven-sins-allegory',[
      ['gawaine-seven-sins-hermit','Interprets the captives as souls, brothers as sins and Galahad’s liberation through Christian allegory.','seven deadly sins'],
    ],'Allegorical significance coexists with the narrated physical castle and deaths. Do not replace the people with seven abstract character entities or present Galahad as literally Christ.'),
    scene('Gawaine refuses the proposed penance','gawaine-hermit-penance-refusal',[
      ['gawaine-seven-sins-hermit','Requires penance.','do penance'],
      ['gawaine','Refuses, citing the hardship of errant knighthood.','I may do no penance'],
    ],'The offered penance is not performed. The hermit falls silent; do not label confession or repentance completed solely from the chapter heading.'),
    scene('The meeting with Aglovale and Griflet','gawaine-aglavale-griflet-road-meeting',[
      ['gawaine','Leaves next morning and meets the two knights.','departed from the hermit'],
      ['aglavale','Is the first named new companion.','Sir Aglovale'],
      ['griflet','Joins the meeting as a Round Table knight.','Sir Griflet'],
    ],'The prior hermit and earlier two companions are left behind. No reunion of the entire quest fellowship occurs.'),
    scene('The further parting after four days','gawaine-aglavale-griflet-four-day-route',[
      ['gawaine','Travels without adventure before the fifth-day separation.','at the fifth day'],
      ['aglavale','Is included in the newly named road company.','every each'],
      ['griflet','Parts onto an unspecified route.','held as befel them'],
    ],'The source says “they two” after naming three. Preserve this count ambiguity; the working group rows require final participation review rather than an invented fourth rider or forced deletion.'),
  ]},
  {book:13,chapter:17,scenes:[
    scene('The disguised Galahad encounters Launcelot and Percivale','galahad-launcelot-percivale-waste-forest',[
      ['galahad','Rides from Castle of Maidens in a new disguise.','new disguised'],
      ['launcelot','Meets but does not recognize him.','they knew him not'],
      ['percivale','Shares the encounter without recognizing Galahad.','Sir Launcelot and Sir Percivale'],
    ],'The disguise’s specific colours are not supplied. These two are together again without an intervening route account; do not fabricate how they reunited.'),
    scene('Launcelot unhorsed and Percivale struck down','galahad-launcelot-percivale-forest-falls',[
      ['launcelot','Breaks his spear and falls with his horse.','horse and man'],
      ['galahad','Throws his father then strikes Percivale’s helm with the sword.','rove to the coif of steel'],
      ['percivale','Falls and narrowly escapes a fatal sword wound.','had not the sword swerved'],
    ],'The predicted unworthy-drawer sword wound may relate to this stroke, but do not claim a precise fulfilled prophecy beyond the text. Percivale is explicitly not killed.'),
    scene('The recluse praises the unknown victor','galahad-female-recluse-hermitage',[
      ['galahad-recognizing-female-recluse','Praises him aloud and says the others would not have challenged if they knew him.','as well as I do'],
    ],'The woman is a recluse resident here, not automatically an earlier male hermit. Launcelot and Percivale hear from the scene of their falls.'),
    scene('Galahad escapes recognition and pursuit','galahad-launcelot-percivale-failed-pursuit',[
      ['galahad','Fears being known and rides off quickly.','adread to be known'],
      ['launcelot','Recognizes, remounts and pursues but loses sight.','perceived they both'],
      ['percivale','Joins the chase unsuccessfully.','out of their sight'],
    ],'Their fallen horses are available again; no replacement mounts are stated. The pursuit fails and does not create a new three-man party.'),
    scene('Percivale returns to the recluse','percivale-female-recluse-return',[
      ['percivale','Returns to ask the recluse for news.','Let us spere some tidings'],
      ['launcelot','Allows Percivale to go as he chooses.','Do as ye list'],
      ['galahad-recognizing-female-recluse','Recognizes both knights.','she knew him well enough'],
    ],'Launcelot’s subsequent route separates from the recluse consultation. Her recognition of him does not prove he stays through later private dialogue.'),
    scene('Launcelot wanders alone to the stony cross','launcelot-waste-forest-stony-cross',[
      ['launcelot','Rides alone without a fixed path and reaches a cross at a fork in darkness.','departed two ways'],
    ],'The dark marble object is indistinct to him. Do not identify it by later knowledge or add a new wandering party.'),
    scene('The broken chapel and its lighted altar','launcelot-cross-broken-chapel-entrance',[
      ['launcelot','Ties his horse, hangs his shield and sees a silk-dressed altar and six candles but cannot enter.','six great candles'],
    ],'The chapel is ruined yet the altar lit. No visible people are found and the entrance barrier is unspecified; do not invent a locked physical door mechanism or hidden priest.'),
    scene('Launcelot lies down upon his shield','launcelot-cross-shield-bed-night',[
      ['launcelot','Unsaddles and unbridles the horse to graze, removes helm and sword and sleeps on his shield.','sleep upon his shield'],
    ],'The shield must be recovered from the tree implicitly before becoming his bedding. Horse, sword and helm remain nearby and become vulnerable to the subsequent taking.'),
  ]},
  {book:13,chapter:18,scenes:[
    scene('The sick knight arrives while Launcelot half sleeps','launcelot-cross-sick-knight-litter-arrival',[
      ['launcelot','Perceives the arrival in a half-waking state.','slept not verily'],
      ['grail-healed-cross-knight','Arrives sick on a litter borne by two white palfreys and prays for relief.','two palfreys'],
    ],'This is explicitly an ambiguous waking experience, not safely reducible to an invented dream. The patient remains unnamed and not automatically Evelake.'),
    scene('The candlestick and Grail appear at the cross','launcelot-cross-silver-table-grail',[
      ['launcelot','Sees the six-candle light, silver table and Grail with no visible bearer.','saw nobody that brought it'],
    ],'The source calls its prior host King Pescheour here, beside Pelles elsewhere. Preserve the title/name question without inventing a present Pescheour visit.'),
    scene('The sick knight touches the vessel and is healed','cross-sick-knight-grail-cure',[
      ['grail-healed-cross-knight','Crawls to touch and kiss the vessel and is immediately healed.','anon he was whole'],
    ],'This is an explicit completed cure, unlike Launcelot’s inability to rise. The rite does not transfer permanent ownership of the vessel to the healed man.'),
    scene('The Grail returns to the chapel','launcelot-cross-grail-chapel-departure',[
      ['launcelot','Cannot rise to greet the vessel as it returns with light to the chapel.','no power to rise'],
    ],'The narrator attributes the inability to sin and anticipates later repentance. Do not confuse this spiritual incapacity with the former two-year loss of self-recognition or start an invented paralysis diagnosis.'),
    scene('The knight and squire discuss the sleeping Launcelot','cross-healed-knight-squire-launcelot-judgment',[
      ['grail-healed-cross-knight','Rises, kisses the cross and wonders at the unresponsive Round Table knight.','he is unhappy'],
      ['cross-healed-knight-squire','Brings arms and infers unconfessed deadly sin.','deadly sin'],
    ],'Their moral inference is reported dialogue. They do not know Launcelot’s personal name or every cause of his half-sleeping state.'),
    scene('Launcelot’s helm, sword and horse taken','cross-launcelot-arms-mount-taking',[
      ['cross-healed-knight-squire','Suggests taking the sleeper’s helm and sword to complete his lord’s arms.','take this knight’s helm'],
      ['grail-healed-cross-knight','Takes those items and Launcelot’s better horse, then leaves.','took Sir Launcelot’s horse'],
    ],'This is unpermitted taking, not an explicit gift or justified ownership transfer. The replacement/fate of the healed knight’s former palfreys is not specified; Launcelot retains the shield under him and is left without these three possessions.'),
  ]},
  {book:13,chapter:19,scenes:[
    scene('Launcelot wakes and questions what he has seen','launcelot-cross-awakening',[
      ['launcelot','Wakes uncertain whether the experience was a dream.','whether it were dreams or not'],
    ],'Preserve his uncertainty beside the preceding half-waking narrative.'),
    scene('The voice orders Launcelot to withdraw','launcelot-cross-voice',[
      ['launcelot','Hears a voice ordering him away from the holy place.','withdraw thee from this holy place'],
    ],'The speaker is unseen and unnamed. Do not create a physically present divine character.'),
    scene('Launcelot grieves at the rebuke','launcelot-cross-rebuke-grief',[
      ['launcelot','Leaves weeping and despairs of future honour.','departed sore weeping'],
    ],'He does not yet understand the three comparisons; his despair is not a fulfilled prediction.'),
    scene('The missing equipment and the admission of sin','launcelot-cross-equipment-loss-confirmed',[
      ['launcelot','Finds horse, helm and sword missing and attributes his failure to sin.','his helm, his sword, and his horse taken away'],
    ],'The taking was directly narrated earlier. His religious interpretation does not change custody or create a second loss.'),
    scene('Dawn brings some comfort','launcelot-cross-dawn',[
      ['launcelot','Remains sorrowful until dawn and is somewhat comforted by birdsong.','heard the fowls sing'],
    ],'The lost equipment remains absent; comfort does not restore it.'),
    scene('The walk to the hermitage and mass','launcelot-high-hill-hermitage',[
      ['launcelot','Walks through the forest to a high hill and kneels for mercy.','on foot into a forest'],
      ['launcelot-stone-wood-fig-confessor','Is going to mass at the hermitage.','a hermit therein which was going unto mass'],
    ],'This new hermit is not automatically any prior confessor. Launcelot has no replacement mount.'),
    scene('Launcelot identifies himself to the hermit','launcelot-high-hill-post-mass',[
      ['launcelot','Names himself and requests a hearing of his life.','my name is Sir Launcelot du Lake'],
      ['launcelot-stone-wood-fig-confessor','Agrees and marvels at his shame.','had marvel how he was so abashed'],
    ],'Mass is complete before their personal conversation.'),
    scene('The hermit explains Launcelot’s exclusion','launcelot-high-hill-spiritual-counsel',[
      ['launcelot-stone-wood-fig-confessor','Explains the exclusion through sin and urges gratitude.','your presumption to take upon you in deadly sin'],
    ],'Launcelot remains the listener. This is religious counsel, not a new physical injury or a diagnosis of renewed madness.'),
  ]},
  {book:13,chapter:20,scenes:[
    scene('Launcelot begins his confession','launcelot-hermit-confession-opening',[
      ['launcelot','Weeps and acknowledges fourteen years of concealed conduct.','this fourteen year'],
      ['launcelot-stone-wood-fig-confessor','Asks him to conceal no old sin.','hide none old sin from me'],
    ],'The fourteen-year admission is his retrospective duration, not a calculated universal chronology.'),
    scene('The love of the queen and the motives for his deeds confessed','launcelot-hermit-queen-confession',[
      ['launcelot','Confesses excessive love of a queen and fighting for her even in wrongful causes.','were it right or wrong'],
    ],'The queen is reported, not physically present. The confession does not transport Guenever to the hermitage.'),
    scene('The promise to avoid the queen’s fellowship','launcelot-hermit-avoidance-promise',[
      ['launcelot-stone-wood-fig-confessor','Requires avoidance of the queen as far as possible.','as much as ye may forbear'],
      ['launcelot','Promises the requested restraint.','by the faith of his body'],
    ],'Record a present promise, not proof that all subsequent conduct fulfils it.'),
    scene('The comparison with hard stone explained','launcelot-hermit-stone-explanation',[
      ['launcelot','Asks about the voice’s strange words.','I marvel of the voice'],
      ['launcelot-stone-wood-fig-confessor','Interprets hard stone as persistence in sin despite gifts.','thou wilt not leave thy sin'],
    ],'The comparison is figurative; Launcelot does not become stone.'),
    scene('The comparison with bitter wood explained','launcelot-hermit-wood-explanation',[
      ['launcelot-stone-wood-fig-confessor','Interprets bitter wood as the absence of spiritual sweetness.','likened to an old rotten tree'],
    ],'Launcelot remains the addressee; the rotten tree is a metaphor, not a new item or location.'),
    scene('The fruitless fig tree interpreted','launcelot-hermit-fig-exemplum',[
      ['launcelot-stone-wood-fig-confessor','Relates the Jerusalem fig-tree exemplum to Launcelot’s unfruitfulness.','He found in thee no fruit'],
    ],'Jerusalem and the sacred historical figures belong to the embedded exemplum; the two men remain at the hermitage.'),
    scene('Launcelot resolves to amend his life','launcelot-hermit-amendment-resolution',[
      ['launcelot','Acknowledges the rebuke and resolves to reform while continuing knighthood.','never to be so wicked as I have been'],
    ],'This is an intention at this point, not a claim of permanent completed reform.'),
    scene('Penance, absolution and the promised equipment','launcelot-hermit-absolution-stay',[
      ['launcelot-stone-wood-fig-confessor','Assigns penance, absolves him and promises equipment by tomorrow evening.','or tomorn at even'],
      ['launcelot','Agrees to stay the day while still lacking horse, helm and sword.','I have neither helm, nor horse, nor sword'],
    ],'The equipment is promised, not yet delivered. The retained closing transition announces the next book without moving Percivale physically into this scene.'),
  ]},
]
