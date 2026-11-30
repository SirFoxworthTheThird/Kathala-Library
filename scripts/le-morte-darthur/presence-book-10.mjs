const scene=(title,place,cast,findings,mode=place==='narrative-commentary'?'commentary':'direct')=>[title,cast.map(([id,status,evidence])=>[id,status,place,evidence]),findings,mode]
export const presenceBookTen = [
  {book:10,chapter:1,scenes:[
    scene('The demand to explain Morgan’s arms','hard-rock-shield-inquiry',[
      ['tristram','Says Morgan gave the shield unasked and declines responsibility for interpreting it.','I can not descrive these arms'],
    ],'Direct continuation of IX.43’s inquiry. Arthur and Uwaine remain the questioners; final cast must carry them with adjacent-chapter evidence.'),
    scene('Arthur demands a name and battle','hard-rock-shield-inquiry',[
      ['arthur','Demands the name and threatens battle when refused.','Then shall ye and I do battle together'],
      ['tristram','Refuses his name and protests fighting after the day’s exertion.','considering my great travail'],
    ],'Tristram does not explicitly recognize Arthur here. He nevertheless accepts the imposed encounter.'),
    scene('Arthur wounded and unhorsed','hard-rock-post-tournament-joust',[
      ['arthur','Breaks his spear, falls with his horse and receives a serious left-side wound.','wounded on the left side'],
      ['tristram','Unhorses Arthur in the answering strike.','horse and man fell to the earth'],
    ],'Arthur survives; the dangerous wound is new, not a retrospective tournament fall. No horse death is stated.'),
    scene('Uwaine challenges and falls','hard-rock-post-tournament-joust',[
      ['uwaine-morgan-son','Challenges on seeing Arthur wounded, breaks his spear and falls.','brysed his spear all to pieces'],
      ['tristram','Unhorses Uwaine with the stronger stroke.','bare him clean out of his saddle'],
    ],'Arthur remains wounded on the ground. Uwaine’s fall is not explicitly a new mortal injury.'),
    scene('The two challengers acknowledge their fault','hard-rock-post-tournament-joust',[
      ['tristram','Reproaches the unnecessary challenge after his day’s fighting.','I had no need to joust with you'],
      ['arthur','Rises, goes to Uwaine and admits their pride.','We have as we have deserved'],
      ['uwaine-morgan-son','Praises the unnamed opponent’s strength.','he is a strong knight'],
    ],'Arthur’s mobility does not negate the just-narrated serious wound. Neither challenger has learned Tristram’s name.'),
    scene('The unsuccessful search for Launcelot','tristram-launcelot-search-road',[
      ['tristram','Leaves and repeatedly seeks Launcelot without hearing whether he lives.','whether he were dead or on live'],
    ],'Uncertainty about Launcelot is Tristram’s knowledge gap, not a narrated death.'),
    scene('The tower beside the marsh and the unequal battle','breuse-marsh-meadow-tower',[
      ['tristram','Approaches a tower and sees one knight fighting nine.','one knight did battle against nine knights'],
    ],'Tower, marsh and meadow are source-grounded geography. The ten include the lone defender; do not turn this into ten attackers.'),
    scene('The lone knight kills some attackers’ horses','breuse-marsh-meadow-tower',[
      ['palomides','Kills some mounts and unhorses opponents in his lone defense.','slain half their horses'],
      ['tristram','Feels pity and suspects Palomides from the shield.','thought it should be Sir Palomides'],
    ],'Some horses die while other loose horses run away. “Half” is not an invitation to invent exact named mount casualties. Tristram’s identification is still conjectural.'),
    scene('Tristram challenges Breuse’s company','breuse-marsh-meadow-tower',[
      ['tristram','Condemns the unequal fight and promises rescue.','I will succour him'],
      ['breuse-saunce-pite','Orders the interloper away and insists the victim will not escape.','this knight shall not escape us'],
    ],'Palomides remains under attack by Breuse and his company. Breuse is active after his earlier shoulder wound, with no exact healing interval supplied.'),
  ]},
  {book:10,chapter:2,scenes:[
    scene('Tristram joins the battle on foot','breuse-marsh-meadow-tower',[
      ['tristram','Dismounts to protect his horse and fights the footmen with his sword.','that they should not slay his horse'],
    ],'The explicit precaution does not mean his horse is killed. Palomides and the attackers remain from the preceding chapter; final cast must carry them through.'),
    scene('Breuse’s company escapes into the tower','breuse-tower-shut-gate',[
      ['breuse-saunce-pite','Escapes with his company inside the tower.','fled all with Breuse Saunce Pité'],
      ['tristram','Pursues but is shut outside.','shut Sir Tristram without the gate'],
    ],'The gate physically separates pursuer and fugitives. No tower entry, capture or killing of Breuse follows.'),
    scene('Palomides found wounded beneath a tree','palomides-tower-rescue-tree',[
      ['tristram','Returns and asks the rescued knight’s name.','What is your name?'],
      ['palomides','Sits wounded, thanks his rescuer and identifies himself.','My name is Sir Palomides'],
    ],'His prior suspected identity becomes direct confirmation. He is grateful before learning who rescued him.'),
    scene('The rescuer names himself and demands a duel','palomides-tower-rescue-tree',[
      ['tristram','Names himself as Palomides’s enemy and demands battle.','My name is Sir Tristram, your mortal enemy'],
      ['palomides','Asks the rescuer’s name.','What is your name?'],
    ],'Their prison recognition does not prevent renewed concealment by changing encounters and shields. No immediate duel is performed.'),
    scene('The fortnight’s appointment at Merlin’s peron','palomides-tower-rescue-tree',[
      ['palomides','Asks delay because he is wounded and indebted for rescue.','I am wounded sore'],
      ['tristram','Appoints the meadow by Camelot’s river and Merlin’s peron.','where Merlin set the peron'],
    ],'Merlin is a historical place reference, not physically present. The fortnight is an appointment interval, not elapsed recovery.'),
    scene('Palomides recounts the slain lady and her lord','palomides-tower-rescue-tree',[
      ['palomides','Explains the murdered lord, his attempted protection and Breuse’s subsequent killing of the woman.','this Sir Breuse slew the damosel'],
      ['tristram','Asks why the group attacked.','why the ten knights did battle with him'],
    ],'The recalled account calls them ten, beside X.1’s nine opponents plus one defender. Preserve the number variation. Both deaths are reported past; neither victim is present and speaking.'),
    scene('The promise renewed and the escort from danger','palomides-tower-rescue-tree',[
      ['tristram','Renews the fortnight reminder and promises escort from danger.','till that ye be out of the danger'],
      ['palomides','Promises to keep the appointed duel.','I shall not fail you'],
    ],'Protection and rivalry coexist. The promised future duel is not part of this rescue.'),
    scene('The sleeping knight at the bubbling well','covered-shield-knight-forest-well',[
      ['tristram','Rides with Palomides, dismounts for water and notices the sleeper.','to drink of that water have I courage'],
      ['palomides','Suggests waking the armed sleeper.','Awake him'],
      ['covered-shield-strong-knight','Sleeps armed with his helm beneath his head and horse tied nearby.','his helm lay under his head'],
    ],'The stranger remains unnamed. Keep his identity hidden in reader-facing records until source disclosure; his mount is distinct from the travellers’ horses.'),
    scene('The stranger wakes and unhorses Tristram','covered-shield-knight-forest-well',[
      ['tristram','Wakes the stranger with his spear butt and is unhorsed and wounded on the left.','awaked him with the butt of his spear'],
      ['covered-shield-strong-knight','Helmets, takes a spear and attacks without conversation.','hurt him on the left side'],
    ],'Tristram must be mounted when struck though the intervening remount is unreported. Do not invent a spoken challenge or a named attacker.'),
    scene('Palomides wounded and unhorsed','covered-shield-knight-forest-well',[
      ['covered-shield-strong-knight','Makes another course, wounds Palomides and rides away.','took his way through the forest'],
      ['palomides','Falls with a penetrating body wound.','struck him a part through the body'],
    ],'The wounded rivals both survive. The stranger’s departure leaves them behind.'),
    scene('The decision to pursue or rest','covered-shield-well-parting',[
      ['tristram','Regains his horse and decides to pursue.','I will follow this strong knight'],
      ['palomides','Regains his mount but chooses rest with a friend nearby.','I will repose me hereby'],
    ],'The friend is a proposed host, not yet an onstage participant.'),
    scene('The final warning about the promised duel','covered-shield-well-parting',[
      ['tristram','Questions whether Palomides will attend the appointed duel.','ye will not hold your day'],
      ['palomides','Promises attendance unless sick or imprisoned and warns against the pursuit.','an I be not sick nor prisoner'],
    ],'They separate along different routes. Neither future imprisonment nor absence from the duel has occurred in this span.'),
  ]},
  {book:10,chapter:3,scenes:[
    scene('The dead Galardoun and his grieving lady','galardoun-death-road',[
      ['tristram','Finds a grieving woman over a dead knight during his pursuit.','a lady overthwart a dead knight'],
      ['galardoun-wife','Mourns over her husband’s body.','lay a lady'],
    ],'Galardoun is physically present as a corpse, not an active knight; add the corpse explicitly during final exhaustive cast review.'),
    scene('The lady describes the hostile stranger','galardoun-death-road',[
      ['galardoun-wife','Names her husband and reports his killing after identifying Arthur’s court.','his name was Galardoun'],
      ['tristram','Asks about the killing and the dead man’s name.','who hath slain your lord'],
    ],'The unnamed hostile knight’s words are reported speech, not present dialogue. Do not invent a witnessed murder for Tristram.'),
    scene('The third-day meeting with Gawaine and Bleoberis','wounded-gawaine-bleoberis-forest-lodge',[
      ['tristram','Meets two wounded knights on the third day after poor lodging.','on the third day'],
      ['gawaine','Is encountered wounded at the lodge.','Sir Gawaine'],
      ['bleoberis','Shares the lodge with Gawaine and is also badly wounded.','either were sore wounded'],
    ],'This supplies elapsed time after the encounter with the grieving lady, not a date for every earlier stage of the pursuit.'),
    scene('The two knights recount their wounds','wounded-gawaine-bleoberis-forest-lodge',[
      ['tristram','Asks about the covered-shield knight.','with a covered shield'],
      ['gawaine','Recounts Bleoberis’s wound and his own near-fatal defeat.','he had almost slain me'],
    ],'Bleoberis is present as the named fellow whose defeat is recalled. The stranger is absent; reported near death does not become an actual death.'),
    scene('Gawaine counsels against further pursuit','wounded-gawaine-bleoberis-forest-lodge',[
      ['gawaine','Urges waiting until the next Round Table feast.','seek him no further'],
      ['tristram','Reports his and Palomides’s defeat and insists on pursuit.','I shall never rest till that I find him'],
    ],'The one-spear recollection summarizes the earlier two courses. The next feast appearance is a prediction, not current location evidence.'),
    scene('The names exchanged and Tristram departs','wounded-gawaine-bleoberis-forest-lodge',[
      ['gawaine','Asks the visitor’s name.','asked him his name'],
      ['tristram','Identifies himself and leaves after the exchange.','My name is Sir Tristram'],
    ],'Names are exchanged despite earlier acquaintances; preserve the explicit recognition step. Bleoberis remains at the lodge unless later travel is narrated.'),
    scene('Kay and Dinadan report the widow’s lodging','kay-dinadan-meadow-encounter',[
      ['tristram','Meets Kay and Dinadan and asks news of the covered shield.','a covered shield close with cloth'],
      ['kay','Reports insults to Arthur and Guenever, his own wound and Dinadan’s flight.','he would not revenge me'],
      ['dinadan','Is present with Kay during the report.','Sir Kay, the Seneschal, and Sir Dinadan'],
    ],'The widow, hostile knight, king and queen are recalled referents. Kay’s account attributes flight to Dinadan; do not transform it into a new witnessed battle.'),
    scene('The parting and six days at a priory','tristram-covered-shield-pursuit-priory',[
      ['tristram','Exchanges names, leaves the two and rests six days at a priory.','reposed him with a good man six days'],
      ['kay','Remains behind after the encounter.','departed from Sir Kay'],
      ['dinadan','Separates from Tristram with Kay.','from Sir Dinadan'],
    ],'Individual endpoints diverge; the good man is a new unnamed host. Six days of rest do not establish a specific medical cure.'),
  ]},
  {book:10,chapter:4,scenes:[
    scene('Gouvernail sent for new harness','tristram-pursuit-rest-lodging',[
      ['tristram','Sends for replacement armour because his own is damaged.','his harness was bruised and broken'],
      ['gouvernail','Is ordered to fetch new equipment from a nearby city.','to fetch him new harness'],
    ],'Gouvernail is explicitly present again; no unsupported journey connecting every prior scene is needed. The city is unnamed.'),
    scene('The early departure','tristram-pursuit-rest-lodging',[
      ['gouvernail','Returns with the requested equipment.','was come with his apparel'],
      ['tristram','Takes leave and rides early in the morning.','rode his way early on the morn'],
    ],'The source calls the host a widow after the preceding priory/good-man lodging. Preserve that transition without inventing a named host or replacing the retained wording.'),
    scene('Sagramore and Dodinas demand a joust','sagramore-dodinas-tristram-road',[
      ['sagramore','Insists on a joust despite Tristram’s approaching appointment.','ye shall joust with us'],
      ['dodinas','Joins the demand for a joust.','Sir Dodinas le Savage'],
      ['tristram','Explains his promised battle and reluctantly accepts compulsion.','I have promised at a day set'],
    ],'The appointed opponent is not yet named in this exchange. Gouvernail travels with Tristram and is explicitly confirmed after the jousts.'),
    scene('The two challengers unhorsed','sagramore-dodinas-tristram-road',[
      ['tristram','Unhorses Sagramore then Dodinas and continues.','struck Dodinas from his horse'],
      ['sagramore','Falls in the first joust.','struck Sir Sagramore from his horse'],
      ['dodinas','Falls in the second joust.','said to Sir Dodinas'],
      ['gouvernail','Rides onward with his master.','his man Gouvernail with him'],
    ],'Neither defeated knight is killed; both immediately remount in the next span.'),
    scene('The challengers return for revenge','sagramore-dodinas-tristram-road',[
      ['sagramore','Remounts and pursues for revenge.','Sir Sagramore and Sir Dodinas gat again their horses'],
      ['dodinas','Joins the renewed demand for battle.','we will be revenged'],
      ['tristram','Turns to ask why they seek another encounter.','asked them what they would'],
    ],'The same horses are regained, not newly supplied. Gouvernail remains the travelling companion for final silent-cast review.'),
    scene('Tristram explains the approaching appointment','sagramore-dodinas-tristram-road',[
      ['tristram','Asks release because his promised duel is within three days.','within these three days'],
    ],'Both challengers hear the explanation. His prediction that renewed battle would injure everyone does not itself create injuries.'),
    scene('Palomides named and further battle deferred','sagramore-dodinas-tristram-road',[
      ['sagramore','Asks the opponent’s name and agrees to defer.','What knight is that'],
      ['dodinas','Joins Sagramore in acknowledging Palomides and forbearing.','we will forbear you'],
      ['tristram','Names Palomides as his appointed opponent.','called Sir Palomides'],
    ],'Palomides is absent. The agreement prevents a second fight here.'),
    scene('Tristram named and the parting','sagramore-dodinas-tristram-road',[
      ['sagramore','Asks the traveller’s name.','tell us your name'],
      ['tristram','Identifies himself and parts amicably.','my name is Sir Tristram de Liones'],
      ['dodinas','Welcomes the named knight with Sagramore.','well be ye found'],
    ],'Recognition follows the withheld name; do not retroactively grant it during their forced challenge. Gouvernail’s route continues with his master.'),
  ]},
  {book:10,chapter:5,scenes:[
    scene('Tristram reaches Merlin’s peron','camelot-merlin-peron-tomb',[
      ['tristram','Rides to the appointed peron near Camelot.','rode straight unto Camelot'],
    ],'Lanceor’s killing and Colombe’s suicide are retrospective place history. Balin, Merlin and the dead lovers are not active encounter participants.'),
    scene('The shared tomb and the old prophecy recalled','narrative-commentary',[],
      'Retrospective burial under one stone and Merlin’s prophecy explain the place. Neither a new burial nor a present Merlin appearance occurs.'),
    scene('The white knight mistaken for the appointed opponent','camelot-merlin-peron-tomb',[
      ['tristram','Looks for Palomides and greets the white-armoured stranger as the promised opponent.','well and truly have ye holden your promise'],
      ['launcelot','Approaches in white with his shield covered.','all in white, with a covered shield'],
    ],'Narrator identity is withheld from the combatants until the later name exchange. Do not substitute Palomides into the physical cast.'),
    scene('The charge and the four-hour sword battle','camelot-merlin-peron-tomb',[
      ['tristram','Falls in the charge, rises and fights four hours with serious wounds.','the space of four hours'],
      ['launcelot','Shares the fall and prolonged silent sword battle.','either wounded other wonderly sore'],
    ],'Both horses fall without declared deaths. Armour loses many pieces; both men bleed heavily and neither speaks during the long contest.'),
    scene('The two servants grieve at the battle','camelot-merlin-peron-tomb',[
      ['gouvernail','Debates the blows with the other servant and weeps.','said Gouvernail'],
      ['launcelot-peron-servant','Argues his master has given as much as received and mourns.','Sir Launcelot’s servant'],
    ],'Both combatants continue fighting physically nearby. Servants’ speech does not establish that either combatant hears and recognizes the other’s name.'),
    scene('The names exchanged','camelot-merlin-peron-tomb',[
      ['launcelot','Asks the opponent’s name and identifies himself first.','my name is Sir Launcelot du Lake'],
      ['tristram','Recognizes his beloved friend and gives his own name.','my name is Sir Tristram de Liones'],
    ],'This explicit reciprocal identification ends the mistaken-opponent fight. Palomides remains absent.'),
    scene('The reciprocal offers to yield','camelot-merlin-peron-tomb',[
      ['launcelot','Kneels and offers his sword in surrender.','Sir Launcelot kneeled down'],
      ['tristram','Reciprocally kneels and offers his sword.','Sir Tristram kneeled adown'],
    ],'Each grants the other precedence. Do not infer permanent exchanged ownership of their swords from reciprocal ceremonial yielding.'),
    scene('The reconciliation upon the tomb','camelot-merlin-peron-tomb',[
      ['tristram','Sits on the tomb with his friend, removes his helm and embraces him.','either kissed other an hundred times'],
      ['launcelot','Shares the seated, unhelmed reconciliation.','set them down upon it'],
    ],'Hundredfold kisses express the narrated affection. Their wounds have not been declared healed.'),
    scene('The ride to Camelot and the meeting with Gawaine and Gaheris','camelot-return-road',[
      ['tristram','Rides toward Camelot with Launcelot.','rode to Camelot'],
      ['launcelot','Meets the two searchers alongside Tristram.','they met with Sir Gawaine'],
      ['gawaine','Meets the returning pair under his search promise.','Sir Gawaine'],
      ['gaheris','Is present with Gawaine at the meeting.','Sir Gaheris'],
    ],'The source repeats removal of helms. Their promise to Arthur is recalled; arrival completes the search only once the next dialogue acknowledges it.'),
  ]},
  {book:10,chapter:6,scenes:[
    scene('Launcelot tells Gawaine that the quest is fulfilled','camelot-return-road',[
      ['launcelot','Presents Tristram and declares the quest fulfilled.','your quest is done'],
      ['gawaine','Welcomes Tristram with relief.','eased me greatly of my labour'],
      ['tristram','Is identified to the returning searchers.','here is his own person'],
    ],'Gaheris remains from the immediately preceding meeting. Fulfilment does not imply every sworn searcher has physically returned.'),
    scene('Tristram explains the missed appointment','camelot-return-road',[
      ['gawaine','Asks why Tristram came to court.','For what cause'],
      ['tristram','Explains the Palomides appointment and accidental meeting with Launcelot.','I marvel I hear not of him'],
    ],'Palomides’s nonappearance is currently unexplained, not proved bad faith. Launcelot and Gaheris remain in the company.'),
    scene('Arthur welcomes Tristram and hears of the wounds','camelot-arthur-welcome',[
      ['arthur','Arrives, welcomes Tristram by the hand and grieves over the duel’s wounds.','took him by the hand'],
      ['tristram','Receives the king’s personal welcome.','Sir Tristram, ye are as welcome'],
    ],'The court learns both friends were badly wounded. Arthur’s own earlier wound does not receive an explicit recovery narrative here.'),
    scene('The covered knight’s encounters recounted','camelot-covered-shield-disclosure',[
      ['tristram','Recounts the rescue and pursuit but still cannot identify the covered attacker.','I know not'],
      ['gawaine','Reports his and Bleoberis’s wounds from the same knight.','that same knight smote me down'],
      ['kay','Adds his own defeat and inability to identify him.','fain would I have known him'],
      ['arthur','Asks who the unknown fighter was.','what knight was that with the covered shield'],
    ],'The rescue is now described as nine knights and Breuse, differing from the initial one-against-nine scene. Preserve the count variation. Launcelot is present to answer next; Bleoberis’s attendance is confirmed there.'),
    scene('Launcelot admits the covered disguise','camelot-covered-shield-disclosure',[
      ['arthur','Identifies the covered-shield knight as Launcelot.','for it is Sir Launcelot'],
      ['launcelot','Confirms the disguise and explains his insulting Arthur’s household.','I was the same knight that bare the covered shield'],
      ['gawaine','Affirms the admission.','said Sir Gawaine'],
      ['kay','Joins the confirmation of his former attacker.','Sir Kay'],
      ['bleoberis','Affirms alongside Gawaine and Kay.','Sir Bleoberis'],
    ],'This resolves covered-shield-strong-knight to Launcelot for the final canonical identity model. Gate that reader-facing reveal here rather than renaming the earlier unknown attacker prematurely.'),
    scene('The welcome at the Round Table','camelot-round-table-hall',[
      ['arthur','Leads Tristram by the hand and praises his accomplishments.','went to the Table Round'],
      ['tristram','Receives the assembled welcome.','Welcome, Sir Tristram'],
      ['guenever','Arrives with many welcoming ladies.','Then came Queen Guenever'],
    ],'Ladies, damsels and knights greet him collectively; the final exhaustive cast pass must retain named continuing attendees without inventing the full Round Table roster.'),
    scene('Arthur requires Tristram to remain at court','camelot-round-table-hall',[
      ['arthur','Uses Tristram’s granted boon to require him to stay.','abide in my court'],
      ['tristram','Reluctantly agrees despite business abroad.','I will as ye will'],
    ],'Agreement is current; it does not erase his outside commitments or prove he never departs later.'),
    scene('The letters upon Marhaus’ vacant seat','camelot-round-table-hall',[
      ['arthur','Finds Tristram’s name written on Marhaus’s vacant seat.','This is the siege of the noble knight, Sir Tristram'],
    ],'The inscription is discovered here; no writer or writing event is supplied. Marhaus is dead and absent, not an occupied seat’s living holder.'),
    scene('Tristram admitted to the Round Table','camelot-round-table-hall',[
      ['arthur','Makes Tristram a Round Table knight with a feast.','Arthur made Sir Tristram Knight'],
      ['tristram','Is formally admitted.','of the Table Round'],
    ],'This is formal admission, distinct from earlier praise or companionship with members.'),
    scene('The former holder’s death recalled','narrative-commentary',[],
      'Retrospective account of Marhaus’s combat, head wound and death explains the vacancy. Tristram’s survival belongs to that earlier fight; no new Marhaus death occurs at the feast. The narrative next turns to Mark.'),
  ]},
  {book:10,chapter:7,scenes:[
    scene('Mark resents Tristram’s renown','narrative-commentary',[],
      'Retrospective summary of banishment, jealousy and news from England. This is not a second physical exile or a new return by Tristram to Cornwall.'),
    scene('The separate messengers of Mark and Isoud','mark-isoud-separate-spy-reports',[
      ['mark','Receives reports of Tristram’s prowess with grief.','King Mark was right heavy'],
      ['isoud-ireland','Privately seeks news and rejoices at the returned reports.','as glad was La Beale Isoud'],
    ],'Separate messenger networks have distinct motives. Do not merge their instructions into a joint mission or infer that either lover physically meets here.'),
    scene('Mark’s disguised journey into England','mark-england-disguised-road',[
      ['mark','Travels disguised intending to kill Tristram.','to the intent for to slay Sir Tristram'],
      ['bersules','Accompanies Mark as one of two trusted knights.','hight Bersules'],
      ['amant','Travels as the other knight with two squires.','called Amant'],
    ],'The two unnamed squires are physically part of the travelling party and require final collective cast completion. Intent to kill Tristram is not a completed attack.'),
    scene('The news of Tristram’s admission and deeds','mark-england-disguised-road',[
      ['mark','Asks an encountered knight for Arthur and Tristram.','where he should find King Arthur'],
      ['mark-admission-news-knight','Reports Camelot, the tournament and Round Table admission.','made him Knight of the Table Round'],
    ],'The report links Castle of Maidens with Hard Rock and summarizes thirty defeats. Preserve the messenger’s wording without merging distinct tournaments automatically. Bersules, Amant and the squires remain travelling companions.'),
    scene('Mark declares the murder plot','mark-england-disguised-road',[
      ['mark','Tells his two knights he plans murder by treachery.','to destroy Sir Tristram by wiles or by treason'],
    ],'Bersules and Amant are the direct addressees. His statement makes the secret intent known to them; Tristram is absent.'),
    scene('Bersules refuses and resigns his service','mark-england-disguised-road',[
      ['bersules','Refuses to consent to murder and resigns his service.','I will yield my service'],
    ],'Mark hears the refusal; this is a spoken repudiation before the sudden fatal attack.'),
    scene('Mark kills Bersules','mark-bersules-killing-road',[
      ['mark','Draws his sword and strikes Bersules through the head to the teeth.','the sword went to his teeth'],
      ['bersules','Receives Mark’s fatal head blow.','smote Sir Bersules on the head'],
    ],'The chapter’s explicit killing is confirmed by the subsequent burial. Amant and the two squires witness it.'),
    scene('Amant and the squires renounce Mark','mark-bersules-killing-road',[
      ['amant','Rejects further service and threatens accusation before Arthur.','we will appeach thee of treason'],
      ['mark','Wants to kill Amant but is deterred by the three standing together.','would have slain Amant'],
    ],'Both squires jointly renounce the king and protect Amant. The proposed second murder is not accomplished.'),
    scene('Amant promises to conceal Mark’s name','mark-bersules-killing-road',[
      ['mark','Demands that his royal name remain concealed despite a possible trial.','tell not my name'],
      ['amant','Promises not to disclose Mark’s identity.','I will not discover your name'],
    ],'The promise concerns the name, not a withdrawal of the treason accusation. No court trial occurs in this span.'),
    scene('Bersules buried','bersules-roadside-burial',[
      ['amant','Departs with the squires and buries Bersules’s body.','took the body of Bersules and buried it'],
    ],'Bersules is a corpse; Mark separates from the burial party. The burial site has no named coordinate.'),
  ]},
  {book:10,chapter:8,scenes:[
    scene('Mark hesitates at the fountain','mark-lamorak-fountain',[
      ['mark','Stops at a fountain uncertain whether to seek Arthur or go home.','stood in a doubt'],
    ],'His former attendants have left him. Neither contemplated destination is a completed journey.'),
    scene('Lamorak laments the Queen of Orkney','mark-lamorak-fountain',[
      ['lamorak','Dismounts and laments love for Lot’s widow, unaware Mark is there.','not ware of King Mark'],
    ],'Morgawse, Lot, Gawaine and Gaheris are absent references in his lament. Mark is a hidden listener; the next exchange identifies the speaker.'),
    scene('Lamorak names himself','mark-lamorak-fountain',[
      ['mark','Approaches and asks the sorrowing knight’s name.','tell me your name'],
      ['lamorak','Openly names himself.','my name is Sir Lamorak de Galis'],
    ],'Mark receives the name without revealing his own.'),
    scene('The Cornish accent and the condemnation of Mark','mark-lamorak-fountain',[
      ['lamorak','Recognizes a Cornish accent and condemns its king without knowing his listener is that king.','by your tongue ye be of Cornwall'],
      ['mark','Declines to discuss the accusations.','I have not ado in this matter'],
    ],'The accent reveals regional origin only. Isoud and Tristram are absent subjects of praise and jealousy.'),
    scene('The tournament at Jagent announced','mark-lamorak-fountain',[
      ['lamorak','Reports an approaching tournament near Camelot, tentatively naming its organizers.','as I suppose'],
    ],'Jagent is a new named tournament location. The hundred-knights and Irish kings are reported organizers, not fountain participants; the source qualifies the report.'),
    scene('Dinadan arrives and urges a joust','mark-lamorak-fountain',[
      ['dinadan','Arrives, insults the Cornish king and presses the disguised rider into a joust.','Sir Dinadan edged him so'],
      ['mark','Reluctantly jousts Lamorak.','he jousted with Sir Lamorak'],
    ],'Dinadan knows a Cornish knight’s regional origin but has not yet been shown learning Mark’s identity. Lamorak remains the actual jousting opponent.'),
    scene('Mark unhorsed','mark-lamorak-fountain-joust',[
      ['lamorak','Throws Mark over his horse’s tail with the spear.','over his horse’s tail'],
      ['mark','Rises after the fall and follows Lamorak.','arose again'],
    ],'No death or disabling wound follows the heavy fall.'),
    scene('Dinadan’s false identification of Lamorak as Kay','mark-lamorak-fountain-road',[
      ['dinadan','Refuses Lamorak’s match and falsely calls him Kay.','Sir Lamorak was Sir Kay'],
    ],'This is a teasing false identification, not a character merge or a new Kay appearance.'),
    scene('Mark pursues and demands the sword fight','mark-lamorak-fountain-road',[
      ['mark','Rejects the Kay claim, overtakes Lamorak and demands sword combat.','he is much bigger than Sir Kay'],
      ['lamorak','Initially restrains his answer while Mark strikes hastily.','suffered him and forbare him'],
    ],'Mark already heard Lamorak’s name; the contradictory teasing does not erase that earlier introduction.'),
    scene('Lamorak overcomes and spares Mark','mark-lamorak-fountain-road',[
      ['lamorak','Overpowers Mark and lets him go rather than cause further harm.','I give you leave to go'],
      ['mark','Accepts that they are unequally matched.','ye and I be not matches'],
    ],'Mark survives and thanks him. The disparity is prowess, not a formal surrender of kingship.'),
    scene('Dinadan defends refusing an unequal match','mark-lamorak-fountain-road',[
      ['dinadan','Defends refusing a hopeless match and mocks Cornish prowess.','refuse that thing that he may not attain'],
      ['mark','Points out Dinadan’s own refusal to joust.','ye refused him'],
    ],'Lamorak remains nearby; Tristram is an absent exceptional example. The imagined five opponents do not create additional knights.'),
  ]},
  {book:10,chapter:9,scenes:[
    scene('The bridge and the challenge of Alein and Trian','alein-trian-bridge-tower',[
      ['mark','Travels with Lamorak and Dinadan to a bridge.','King Mark, Sir Lamorak, and Sir Dinadan'],
      ['lamorak','Accompanies the group to the bridge tower.','they rode forth all together'],
      ['dinadan','Names the two challenging brothers and urges Mark to try.','that one hight Alein'],
      ['trian','Is identified among the two passage challengers.','the other hight Trian'],
      ['alein','Is named as Trian’s brother at the passage.','two brethren'],
    ],'Only one knight is first visually described brandishing a spear; final cast review must distinguish that sighting from Dinadan’s identification of both guardians.'),
    scene('Mark breaks a spear with Trian','alein-trian-bridge-joust',[
      ['mark','Jousts Trian and breaks his spear without falling.','either brake their spears'],
      ['trian','Meets Mark and also breaks his spear.','hurtled to Sir Trian'],
    ],'Both pass through after the encounter; no defeat or wound is specified.'),
    scene('The further joust refused','alein-trian-bridge-joust',[
      ['trian','Sends another spear to invite a rematch.','sent King Mark another spear'],
      ['mark','Refuses further jousting.','would not joust no more'],
    ],'A spear is offered or sent; no resumed combat follows.'),
    scene('Hospitality in Tor’s castle','tor-aries-castle-court',[
      ['mark','Asks lodging with his two companions.','all three knights'],
      ['lamorak','Enters the welcoming court with Mark and Dinadan.','a fair court well repaired'],
      ['dinadan','Receives the shared hospitality.','passing good cheer'],
    ],'Unnamed castle knights welcome the party. Tor le Fise Aries is the owner invoked in their welcome, not explicitly present in person.'),
    scene('Berluse recognizes his father’s killer','tor-aries-castle-court',[
      ['berluse','Identifies Mark as his father’s killer and promises safety only during hospitality.','ye are King Mark'],
      ['mark','Is openly recognized by the castle lieutenant.','espied King Mark of Cornwall'],
    ],'Berluse reports his father’s killing and his own earlier escape; neither event is newly witnessed here. Lamorak and Dinadan can now hear Mark’s identity.'),
    scene('Hospitality assured despite the grievance','tor-aries-castle-court',[
      ['berluse','Honours Tor’s hospitality and Lamorak while condemning Mark.','ye shall have none ill lodging'],
    ],'The threat to harm Mark after departure remains conditional. Tor is an absent lord; Lamorak, Dinadan and Mark remain the admitted guests.'),
  ]},
  {book:10,chapter:10,scenes:[
    scene('The companions learn Mark’s identity and rest','tor-aries-castle-lodging',[
      ['mark','Says little in shame after exposure.','King Mark sore ashamed'],
      ['lamorak','Regrets travelling with the identified king.','Sir Lamorak and Sir Dinadan wist'],
      ['dinadan','Learns the identity and shares the regret before retiring.','sorry of his fellowship'],
    ],'This explicitly confirms the companions heard Berluse’s disclosure. All retire after supper; no fight occurs within hospitality.'),
    scene('Berluse and his cousins meet Mark and Dinadan','berluse-mark-three-mile-road',[
      ['mark','Rides with Dinadan next morning and meets Berluse.','King Mark and Sir Dinadan rode together'],
      ['dinadan','Accompanies Mark after leaving the lodging.','three mile from their lodging'],
      ['berluse','Arrives with two cousins and challenges Mark.','I am Berluse'],
    ],'Lamorak does not accompany this explicitly two-man departure. Both unnamed cousins are physically present and require final collective cast entries.'),
    scene('Dinadan honours his promise to escort Mark','berluse-mark-three-mile-road',[
      ['dinadan','Defends his duty to escort Mark despite disliking him.','promised to conduct him'],
      ['berluse','Regrets Dinadan’s intervention but accepts the fight.','now do your best'],
    ],'The escort promise explains his support; it does not establish approval of Mark’s conduct.'),
    scene('Mark unhorsed and Dinadan defeats the two cousins','berluse-mark-three-mile-road',[
      ['berluse','Unhorses Mark with a strong spear stroke.','bare him clean out of his saddle'],
      ['mark','Falls against Berluse.','hurtled to King Mark'],
      ['dinadan','Unhorses each of Berluse’s two companions.','smote the third knight'],
    ],'All three opposing riders fall, with no deaths specified. The cousins must remain present on foot in the following fight.'),
    scene('The fight on foot and Berluse’s life spared','berluse-mark-three-mile-road',[
      ['dinadan','Helps overcome Berluse then prevents Mark killing him.','rescued him of his life'],
      ['mark','Overcomes Berluse with Dinadan’s aid and would kill him if unchecked.','would have slain him'],
      ['berluse','Is left severely wounded while his cousins flee.','left Sir Berluse there sore wounded'],
    ],'Dinadan protects a man he has just fought. The two cousins escape and Berluse survives; the king and escort remount and depart.'),
    scene('The second guarded bridge','tor-guarded-second-bridge',[
      ['mark','Travels four English leagues and says the next joust belongs to Dinadan.','this jousts falleth with thee'],
      ['dinadan','Points out the bridge guardian’s compulsory joust.','there shall none pass this bridge'],
      ['tor','Waits armed on horseback at the bridge.','hoved a knight on horseback'],
    ],'The guardian’s identity is suspected later and confirmed in X.11; gate his visible name accordingly. This is a second bridge, distinct from Alein and Trian’s.'),
    scene('Mark refuses and Dinadan accepts the challenge','tor-guarded-second-bridge',[
      ['mark','Refuses to joust despite Dinadan’s preference.','King Mark would not joust'],
      ['dinadan','Must accept the guardian’s challenge himself.','might not refuse him'],
    ],'Dinadan knows the opponent’s quality; exact personal identification remains uncertain in the later explicit wording.'),
    scene('Dinadan unhorsed','tor-guarded-second-bridge',[
      ['dinadan','Falls in the joust, rises and recovers his horse.','lightly he rose up'],
      ['tor','Unhorses Dinadan in the bridge encounter.','Sir Dinadan was smitten to the earth'],
    ],'Dinadan is mobile after the fall; no lethal injury or mount loss is narrated.'),
    scene('The foot duel refused and Tor’s identity suspected','tor-guarded-second-bridge',[
      ['dinadan','Requests sword combat, is refused and suspects Tor from the shield.','it should be Sir Tor'],
      ['tor','Refuses further fighting under the passage custom and withholds his name.','I may not have ado with you no more'],
    ],'This remains suspicion until the host’s confirmation next chapter. Mark accompanies the subsequent departure without fighting the guardian.'),
  ]},
  {book:10,chapter:11,scenes:[
    scene('Mark mocks Dinadan’s fall','mark-dinadan-post-bridge-road',[
      ['mark','Mocks Round Table prowess after Dinadan’s fall.','I weened you knights of the Table Round'],
      ['dinadan','Challenges Mark to test his strength.','I require you to joust with me'],
    ],'The challenge does not become a joust; Mark refuses in the next span.'),
    scene('Mark requests concealment of his name','mark-dinadan-post-bridge-road',[
      ['mark','Refuses the duel and asks that his identity be hidden at Arthur’s court.','discover not my name'],
      ['dinadan','Condemns his cowardice and attempted killing of Berluse.','ye are a murderer'],
    ],'Dinadan does not explicitly agree to the request in this speech, though he conceals the name later.'),
    scene('The unnamed host offers lodging','mark-dinadan-hospitable-host',[
      ['mark','Accepts shared lodging with Dinadan.','they reposed them there'],
      ['dinadan','Rests at a knight’s invitation.','made them well at ease'],
      ['mark-dinadan-bridge-news-host','Invites the two errant knights into his house.','prayed them to take their lodging'],
    ],'The unnamed host especially welcomes Arthur’s knights. Do not merge him automatically with the next old host merely because both offer hospitality.'),
    scene('Tor’s identity confirmed','mark-dinadan-hospitable-host',[
      ['dinadan','Asks about the bridge guardian and has his suspicion confirmed.','so ever me thought'],
      ['mark-dinadan-bridge-news-host','Identifies the guardian as Tor, son of Aries.','his name is Sir Tor'],
    ],'Tor is the reported absent guardian, not a newly arrived lodging guest. His parentage name is an identifying tradition, not a present Aries appearance.'),
    scene('The six knights of Arthur’s court seen riding','six-knights-plain-sighting',[
      ['dinadan','Recognizes six approaching knights by their shields.','Sir Dinadan knew them well'],
      ['uwaine-morgan-son','Rides among the six as Uriens’s son.','son of King Uriens'],
      ['brandiles','Is the second identified rider.','Sir Brandiles'],
      ['ozana','Is named among the passing company.','Ozana le Cure Hardy'],
      ['uwaine-les-avoutres','Is the second Uwaine in the roster.','Uwaine les Aventurous'],
      ['agravaine','Rides in the company of six.','Sir Agravaine'],
      ['mordred','Completes the six-knight company.','Sir Mordred'],
    ],'Two Uwaines are explicitly separate. Aventurous spelling needs final alias confirmation against les Avoutres; Mark watches beside Dinadan and has not been introduced to the six.'),
    scene('Dinadan’s plan to induce another joust','six-knights-three-mile-pursuit',[
      ['dinadan','Plans to trick Mark into a joust and follows the company.','by some wile'],
      ['mark','Rides after the six with Dinadan.','they took their horses and ran after'],
    ],'The pursuit spans about three English miles. No challenge has yet reached the six.'),
    scene('The company at the well','six-knights-roadside-well',[
      ['mark','Sees the six eating and refuses the unequal odds.','they be six and we but two'],
      ['dinadan','Pretends he will challenge their foremost knight.','I will assay the foremost'],
    ],'All six named riders rest by the well with their horses and displayed shields. Final cast must carry each individual and distinguish loose from tied mounts without assigning unsupported ownership.'),
    scene('Mark flees and Dinadan joins his friends','six-knights-roadside-well',[
      ['mark','Flees with his household while Dinadan approaches.','with all his menial meyne'],
      ['dinadan','Uncouches his spear, puts his shield behind him and greets his fellows peacefully.','threw his shield upon his back'],
      ['uwaine-morgan-son','Recognizes and welcomes Dinadan.','Sir Uwaine knew Sir Dinadan'],
    ],'The text now gives Mark attendants despite the earlier two-man count; preserve that collective rather than identifying them with the squires who left over Bersules. All six welcome Dinadan; no actual joust occurs.'),
  ]},
  {book:10,chapter:12,scenes:[
    scene('Dinadan conceals the Cornish knight’s name','six-knights-roadside-well',[
      ['dinadan','Describes the fleeing coward but falsely denies knowing his name.','I wot not'],
      ['brandiles','Asks about the rider who abruptly left him.','What knight is that'],
    ],'The six ask after Launcelot and Tristram, who are absent. Dinadan’s denial is deliberate concealment after Berluse’s explicit disclosure.'),
    scene('The knights lodge with the old host','six-knights-old-host-castle',[
      ['dinadan','Rides with his companions to a hospitable old knight’s castle.','rode to a castle'],
    ],'The six named knights accompany him; the host welcomes errant knights. Final exhaustive cast review must retain all seven travellers.'),
    scene('Griflet arrives','six-knights-old-host-castle',[
      ['griflet','Arrives and reports no sight of the sought knight since Camelot.','Sir Griflet le Fise de Dieu'],
    ],'The group asks about both Launcelot and Tristram while Griflet answers in the singular. Preserve the ambiguity rather than inventing two separate reported sightings.'),
    scene('Dinadan finds and rebukes Mark','old-host-castle-mark-chamber',[
      ['dinadan','Finds Mark in a chamber and rebukes his flight.','he espied King Mark'],
      ['mark','Explains that he feared the six and asks how Dinadan escaped.','I durst not abide'],
    ],'Mark has reached the same castle without a narrated route. The Round Table company is elsewhere in the castle, not necessarily in this private conversation.'),
    scene('The false claim that Launcelot leads the company','old-host-castle-mark-chamber',[
      ['mark','Asks the leader’s identity and identifying shield.','might I know Sir Launcelot by his shield'],
      ['dinadan','Falsely names Launcelot and describes Mordred’s shield to frighten Mark.','a shield of silver and black bends'],
    ],'The narrator explicitly excludes Launcelot from this company. False identification must not create a physical Launcelot cast entry.'),
    scene('Dinadan declines renewed fellowship','old-host-castle-mark-chamber',[
      ['mark','Asks Dinadan to ride with him again.','ride in my fellowship'],
      ['dinadan','Objects because Mark abandoned him.','ye forsook my fellowship'],
    ],'No renewed escort agreement is made.'),
    scene('Griflet proposes Dagonet’s part in the trick','round-table-company-woodside-road',[
      ['dinadan','Returns to his companions and explains the false Launcelot identification.','the same shield that Sir Mordred beareth'],
      ['griflet','Says he has brought Dagonet and proposes his use in the joke.','here have I brought Sir Dagonet'],
      ['dagonet','Is explicitly present with Griflet.','King Arthur’s fool'],
    ],'The company mounts and rides before discussing the plan. Arthur is an absent patron; the joking description does not diminish Dagonet’s established knighthood.'),
    scene('Mordred lends his harness and shield','round-table-company-woodside-road',[
      ['mordred','Offers his armour and shield because injury prevents comfortable use.','I am hurt'],
      ['dagonet','Agrees to wear the borrowed gear and challenge the Cornish rider.','That shall be done'],
    ],'This is a deliberate disguise using Mordred’s equipment; ownership and temporary wearer must stay separate. The injury may relate to the earlier Persides report, but the source does not explicitly repeat its cause here.'),
    scene('Dagonet mounted and sent against Mark','dagonet-mark-woodside-ambush',[
      ['dagonet','Is armed in Mordred’s gear, mounted and sent charging at Mark.','armed him in Mordred’s harness'],
      ['mark','Approaches the waiting group’s woodside position.','King Mark came by the way'],
    ],'A great horse and spear are provided to Dagonet with no named owner. The companions wait under cover; his shouted threat is part of their trick, not a completed killing.'),
    scene('Mark mistakes Dagonet for Launcelot and flees','dagonet-mark-forest-chase',[
      ['mark','Accepts the false shield cue as Launcelot and flees through the forest.','Yonder is Sir Launcelot'],
      ['dagonet','Pursues noisily under the borrowed shield.','followed after King Mark'],
    ],'Launcelot remains absent. The source shows terror and flight, not a joust or an actual wound.'),
    scene('The knights follow the chase','dagonet-mark-forest-chase',[
      ['uwaine-morgan-son','Laughs and rides after the chase to keep Dagonet safe.','Sir Uwaine and Sir Brandiles saw'],
      ['brandiles','Shares the laughter and pursuit.','they laughed all'],
    ],'All the companions follow, calling through the forest; final cast must enumerate the six plus Dinadan and Griflet. Arthur’s love and past knighting of Dagonet are retrospective explanations, not a current Arthur appearance.'),
  ]},
  {book:10,chapter:13,scenes:[
    scene('The unknown knight offers Mark protection at the well','palomides-mark-refuge-well',[
      ['mark','Flees to a knight at a well and fears the black-bended shield.','let me pass'],
      ['palomides','Offers protection and denies the pursuer is a leading knight.','I shall be thy warrant'],
    ],'The rescuer is unnamed to Mark. The feared pursuer is Dagonet in Mordred’s equipment, not Launcelot.'),
    scene('Dagonet unhorsed','palomides-mark-refuge-well',[
      ['mark','Turns back and waits beside his protector.','abode by him'],
      ['palomides','Unhorses Dagonet with a dangerous blow.','bare him over his horse’s tail'],
      ['dagonet','Falls with his neck nearly broken.','nigh he had broken his neck'],
    ],'Near-breaking is not death or a confirmed broken neck. The borrowed armour still belongs to Mordred.'),
    scene('Brandiles and Uwaine thrown down','palomides-mark-refuge-well',[
      ['brandiles','Challenges in anger for Dagonet and falls with his horse.','horse and man'],
      ['uwaine-morgan-son','Arrives next, challenges and falls.','smote down Sir Uwaine'],
      ['palomides','Defeats both successive challengers.','this knight came so eagerly'],
    ],'The first Uwaine is Uriens’s son from the established roster. Dagonet is already fallen nearby; neither new fall is a death.'),
    scene('Ozana falls and Griflet proposes inquiry','palomides-mark-refuge-well',[
      ['ozana','Arrives and is unhorsed.','Ozana with the hardy heart'],
      ['griflet','Suggests asking whether the stranger belongs to Arthur’s court.','let us send'],
    ],'Griflet guesses Lamorak; this is false conjecture, not an identity merge. Palomides remains the actual opponent.'),
    scene('The stranger refuses his name','palomides-mark-refuge-well',[
      ['palomides','Withholds his name but says he does not belong to Arthur’s court.','I am no knight of King Arthur’s court'],
      ['palomides-inquiry-squire','Returns the refusal to the waiting knights.','the squire rode again'],
    ],'The message does not reveal Palomides’s identity. The unnamed squire’s personal master is not supplied.'),
    scene('Agravaine, Uwaine les Avoutres and Griflet unhorsed','palomides-mark-refuge-well',[
      ['agravaine','Challenges despite the risk and is thrown.','Sir Agravaine feutred his spear'],
      ['uwaine-les-avoutres','Falls next against the stranger.','Sir Uwaine les Avoutres'],
      ['griflet','Is also unhorsed.','also Sir Griflet'],
      ['palomides','Defeats the remaining armed challengers.','he smote Sir Uwaine'],
      ['mordred','Remains unarmed because Dagonet wears his gear.','Sir Mordred was unarmed'],
    ],'This explicitly links the roster’s second Uwaine with les Avoutres. Dinadan is behind, not an eighth defeated jouster. The speaker’s claim of three prior defeats differs from the four narrated falls; preserve that count variation.'),
    scene('Mark follows the silent knight','palomides-mark-three-mile-road',[
      ['palomides','Rides slowly without answering Mark’s praise.','sighed wonderly sore'],
      ['mark','Follows and praises his protector.','praising him mickle'],
    ],'The defeated knights are left behind; no capture or continued duel follows.'),
    scene('Mark’s varlet sent for refreshment','palomides-refreshment-manor-road',[
      ['palomides','Sends Mark’s varlet to a nearby lady with the Questing Beast identifier.','the knight that followeth the glatisant beast'],
    ],'The varlet is explicitly identified as Mark’s in the next span. The beast’s belly-noise description is explanatory; no physical beast appears here.'),
    scene('The lady names her son Palomides','palomides-mother-manor',[
      ['mark-refreshment-varlet','Delivers the request and receives food and drink.','the varlet went his way'],
      ['palomides-mother','Names her son, mourns his absence and provides the requested refreshments.','my dear son Palomides'],
    ],'This is the source’s explicit motherhood claim. Palomides remains away from the manor; her wish to see him is not a completed reunion.'),
    scene('Mark learns the rescuer’s name','palomides-mark-refreshment-rest',[
      ['mark-refreshment-varlet','Returns and tells Mark the knight is Palomides.','the knight’s name was Sir Palomides'],
      ['mark','Accepts the information and asks his servant to keep quiet.','hold thee still and say nothing'],
    ],'Mark now knows his protector’s identity. Palomides has not been shown learning Mark’s name.'),
    scene('Mark sleeps and Palomides leaves','palomides-mark-refreshment-rest',[
      ['mark','Falls asleep during the rest.','King Mark fell on sleep'],
      ['palomides','Leaves on horseback rather than remain with a sleeping knight.','I will not be in the company of a sleeping knight'],
    ],'Mark’s attendant remains available to hear the farewell; the departure creates separate routes, not abandonment of an injured prisoner.'),
  ]},
  {book:10,chapter:14,scenes:[
    scene('Dinadan finds the seven defeated knights','palomides-seven-falls-aftermath',[
      ['dinadan','Finds the defeated company and wrongly guesses Lamorak.','it is Sir Lamorak de Galis'],
      ['uwaine-morgan-son','Is directly addressed in the dismayed company.','My lord Uwaine'],
    ],'Seven are described as defeated; the full earlier sequence has Dagonet plus six armed companions, while Mordred stayed unarmed. Preserve that roster and do not count Dinadan among the fallen.'),
    scene('Mark hears the lament in the forest','palomides-isoud-lament-forest',[
      ['mark','Searches for Palomides and approaches his cry cautiously.','as he durst'],
      ['palomides','Dismounts, removes his helm and laments love.','put off his helm'],
    ],'Mark’s wake-up and renewed pursuit are implicit between scenes. The lamenter’s identity is now known to Mark from the varlet’s report.'),
    scene('The deer chaser directs Dinadan','dinadan-deer-chaser-road',[
      ['dinadan','Asks about the silver shield with lions’ heads and follows directions.','a shield of silver and lions’ heads'],
      ['dinadan-deer-chaser-knight','Reports recently seeing the sought rider.','straight yonder way he yede'],
    ],'The knight is chasing a deer, but neither hunt success nor a named deer is supplied. Mark and Palomides are on a separate narrative thread.'),
    scene('Dinadan hears Palomides’ lament for Isoud','palomides-isoud-lament-forest',[
      ['dinadan','Hears the lament at evening, dismounts and approaches on foot.','went near him on foot'],
      ['palomides','Laments unreturned love for Isoud, praises Tristram and condemns Mark.','the falsest king and knight is your husband'],
    ],'Isoud and Tristram are absent objects of the speech. Mark also overhears as explicitly confirmed next; Palomides does not know the listeners’ identities.'),
    scene('Mark withdraws in fear of discovery','mark-hidden-lament-withdrawal',[
      ['mark','Fears Dinadan will disclose his name and withdraws to his waiting men.','rode to his men'],
      ['dinadan','Is seen near Palomides by the hidden king.','when he saw Sir Dinadan'],
    ],'Mark’s fear of identification is not an actual disclosure to Palomides. His men have a waiting place with no precise coordinate supplied.'),
    scene('The judicial encounter with Amant','camelot-mark-amant-judicial-field',[
      ['mark','Reaches Camelot that day and encounters Amant’s treason appeal.','as fast as he might unto Camelot'],
      ['amant','Is ready to pursue the accusation before Arthur.','appelled him of treason'],
      ['arthur','Orders battle between the accuser and disguised king.','the king commanded them to do battle'],
    ],'Arthur is the commanding king in context, not Mark ordering his own trial. Mark’s concealed identity has not yet been publicly revealed.'),
    scene('Amant mortally wounded in a righteous cause','camelot-mark-amant-judicial-field',[
      ['mark','Strikes Amant through the body in the judicial combat.','smote Amant through the body'],
      ['amant','Receives the mortal wound despite the righteousness of his cause.','in the righteous quarrel'],
    ],'The narrator explicitly rejects victory as proof of moral right. Amant retains life to speak next chapter while the spear fragment remains in him.'),
    scene('Mark flees and Isoud’s maidens recognize Amant','camelot-judicial-aftermath',[
      ['mark','Leaves court fearing Dinadan will disclose his identity.','departed from the court'],
      ['isoud-amant-recognition-maidens','Recognize the wounded Amant while on Isoud’s mission to Tristram.','knew Sir Amant well'],
    ],'The next chapter specifies two maidens. The collective provisional key must become two unnamed individuals or an explicitly supported group in final cast modeling. Dinadan, Palomides and Tristram are feared future informants, not thereby present beside Mark.'),
  ]},
  {book:10,chapter:15,scenes:[
    scene('The maidens hear Amant’s last account','camelot-amant-last-account',[
      ['isoud-amant-recognition-maidens','Obtain Arthur’s leave and hear Amant’s account.','by the license of King Arthur'],
      ['amant','Speaks with the broken spear in his body and explains the murder accusation.','while the truncheon of the spear stuck in his body he spake'],
    ],'The mortal victim remains able to speak. His message to Isoud is requested, not delivered; Bersules’s death is recalled rather than repeated.'),
    scene('The accusation made public','camelot-amant-last-account',[
      ['isoud-amant-recognition-maidens','Cry aloud to the court about a true knight defeated by a traitor.','the two maidens cried aloud'],
    ],'Their public accusation expands the audience’s knowledge. The prayer is not a supernatural reply or reversal of the wound.'),
    scene('The court learns Mark’s identity and Tristram grieves','camelot-mark-identity-disclosure',[
      ['arthur','Learns the killer is Mark and becomes furious.','King Arthur wroth out of measure'],
      ['guenever','Is included among those receiving the identity news.','the king, and the queen'],
      ['tristram','Learns the murders and weeps for both lost knights.','wept for sorrow for the loss'],
    ],'This is public disclosure after Mark has fled. Amant is now described among the dead, but no separate spear extraction or precise last-breath event is narrated.'),
    scene('Arthur authorizes Launcelot to bring Mark back alive','camelot-mark-retrieval-order',[
      ['launcelot','Sees Tristram’s tears and asks leave to retrieve Mark.','give me leave'],
      ['arthur','Orders retrieval but forbids killing the king.','I would not that ye slew him'],
    ],'Tristram is the observed mourner; his grief motivates the mission without making him its travelling escort.'),
    scene('Launcelot overtakes Mark','mark-launcelot-three-mile-road',[
      ['launcelot','Arms, rides after Mark and catches him three miles away.','three mile English'],
      ['mark','Is overtaken and ordered back to court.','Sir Launcelot overtook him'],
    ],'The retrieval mission has reached its target but no spear blow has landed.'),
    scene('Launcelot names himself and Mark offers surrender','mark-launcelot-three-mile-road',[
      ['launcelot','Identifies himself and continues his charge despite the shouted surrender.','my name is Sir Launcelot'],
      ['mark','Asks the name and yields when he hears it.','I yield me to thee'],
    ],'Mark now faces the real Launcelot, unlike the earlier Dagonet disguise. The charging threat does not imply an actual strike.'),
    scene('Mark falls from his saddle without a blow','mark-launcelot-three-mile-road',[
      ['mark','Tumbles voluntarily from the saddle, begs mercy and agrees to go.','made no defence'],
      ['launcelot','Orders the prostrate king to rise.','Arise, recreant knight and king'],
    ],'No contact blow or physical wound is narrated. The sack is a comparison, not an object dropped from the horse.'),
    scene('Mark brought back to Arthur','mark-launcelot-return-to-court',[
      ['launcelot','Restrains his wish to strike Mark and brings him back.','brought him to King Arthur'],
      ['mark','Returns in Launcelot’s custody.','he mounted upon his horse'],
    ],'Arthur’s no-killing instruction is observed. The prose’s mounting subject is compressed; do not infer that both men ride one horse.'),
    scene('The submission at Arthur’s feet','camelot-mark-submission',[
      ['mark','Dismounts, drops helm and sword and submits to Arthur.','fell flat to the earth'],
      ['arthur','Receives the reluctant return with qualified welcome.','in a manner ye are not welcome'],
    ],'The dropped sword and helm remain objects at the audience site until later custody is supplied. Mark acknowledges yielding to Launcelot.'),
    scene('The demand for service and the uneasy accord','camelot-mark-uneasy-accord',[
      ['arthur','Demands homage and retains Mark while arranging a fragile reconciliation.','made a broken love day'],
      ['mark','Promises amends in flattering but insincere speech.','a fair speaker, and false thereunder'],
    ],'Tristram is the other party to the intended accord. The broken love day is not reliable lasting friendship or evidence of Mark’s moral reform.'),
  ]},
  {book:10,chapter:16,scenes:[
    scene('Dinadan offers Palomides comfort and fellowship','dinadan-palomides-lament-meeting',[
      ['dinadan','Comforts Palomides and offers peaceful companionship.','in good manner'],
      ['palomides','Initially offers to defend his shield, then admits he has no chosen destination.','as fortune leadeth me'],
    ],'This resumes the forest encounter after the inserted Camelot events. Their dialogue does not itself prove they already know each other’s names.'),
    scene('Palomides explains why he missed the appointed duel','dinadan-palomides-lament-meeting',[
      ['palomides','Reports being imprisoned and unable to keep the appointment.','I was prisoner with a lord'],
    ],'This is the supplied explanation of his absence, not cowardice. The unnamed lord, other prisoners and capture/release route are not narrated in detail; do not invent them or assume this is the earlier Darras captivity.'),
    scene('The battle at the stone tomb reported','dinadan-palomides-lament-meeting',[
      ['palomides','Gives the scheduled date of the missed encounter.','the same day that they should have met'],
      ['dinadan','Reports the friends’ battle, reconciliation and Tristram’s admission.','more than two hours'],
    ],'The report’s more-than-two-hours description sits beside the direct four-hour narrative without requiring a rewritten duration. Dinadan’s report is not a new eyewitness appearance at the earlier tomb.'),
    scene('The comparison of Launcelot and Tristram','dinadan-palomides-lament-meeting',[
      ['palomides','Prefers Tristram yet now identifies the sleeping fountain attacker as Launcelot.','where Sir Launcelot lay on sleep'],
      ['dinadan','Urges leaving the two great knights out of their comparisons.','let them be'],
    ],'The route by which Palomides learned the covered attacker’s name is unreported. His confidence is not a new confrontation with either hero.'),
    scene('The invitation to Camelot and the coming tournament','dinadan-palomides-lament-meeting',[
      ['dinadan','Offers companionship toward Camelot and reports the queens’ planned attendance.','there shall be the Queen Guenever'],
      ['palomides','Says he will attend for Isoud’s sake while avoiding Arthur’s court.','for the love of La Beale Isoud'],
    ],'Both queens are future reported attendees. Do not place Isoud in Camelot before the later arrival narrative.'),
    scene('Palomides names his brothers and origin','dinadan-palomides-lament-meeting',[
      ['palomides','Names himself, Safere and Segwarides and gives his family’s Saracen origin.','Sir Segwarides and I, we be Saracens born'],
    ],'Safere and Segwarides are absent kin. Keep this brother distinct from the Cornwall knight whose wife is involved with Tristram unless explicit identity evidence resolves them.'),
    scene('Dinadan pledges friendship','dinadan-palomides-lament-meeting',[
      ['dinadan','Promises protection and advancement for his named companion.','ye shall not be hurt by me by my will'],
    ],'Palomides is the direct addressee. This pledge concerns future intention, not guaranteed success at court.'),
    scene('The road towards Camelot and the strong castle','morgan-custom-castle-approach',[
      ['dinadan','Helmets, mounts and rides the broad Camelot road.','the broad way towards Camelot'],
      ['palomides','Travels with Dinadan and sees a strong castle.','a castle that was fair and rich'],
    ],'Both have their shields; the castle’s ownership is explained next. Do not equate every Morgan castle solely from her ownership.'),
  ]},
  {book:10,chapter:17,scenes:[
    scene('Dinadan explains Morgan’s castle and its custom','morgan-custom-castle-front',[
      ['dinadan','Identifies Morgan’s castle and describes compulsory jousts and confiscation.','here is a castle that I know well'],
    ],'Palomides hears the account. Arthur’s earlier grant, siege failures and conflict with Morgan are retrospective; neither sibling is directly speaking here.'),
    scene('Palomides and Dinadan resolve to oppose the custom','morgan-custom-castle-front',[
      ['palomides','Condemns the practice and vows Morgan no service.','she shall have no service of me'],
      ['dinadan','Promises support to his ability.','I shall not fail you'],
    ],'Their intention precedes Lamorak’s intervention; neither has yet challenged a castle defender.'),
    scene('The red-shield knight asks to attempt the adventure alone','morgan-custom-castle-front',[
      ['lamorak','Arrives with two squires and asks to fight the defenders alone.','for this was Sir Lamorak'],
      ['palomides','Agrees to watch the unnamed red-shield challenger.','we shall behold you'],
    ],'The narrator identifies Lamorak, but the observers explicitly do not know his name yet. Both squires are present and require final cast completion.'),
    scene('The first three guardians unhorsed','morgan-custom-castle-joust-field',[
      ['lamorak','Defeats three successive castle knights with the spear.','came the third knight'],
    ],'Three unnamed defenders fall without an explicit death. Palomides, Dinadan, the squires and wall spectators remain for final exhaustive cast review.'),
    scene('The offer of help refused','morgan-custom-castle-joust-field',[
      ['palomides','Offers help in the jousts.','besought him that he might help'],
      ['lamorak','Insists on continuing alone even against twenty.','suffer me as at this time'],
    ],'Twenty is a hypothetical boast, not the actual current guardian count.'),
    scene('The spectators and the captured horses released','morgan-custom-castle-joust-field',[
      ['lamorak-castle-horse-squire','Removes tack from captured horses and turns them loose.','turned them into the forest'],
    ],'The fallen defenders are kept until the jousts finish. Lords and ladies watch from the walls, geographically distinct from the field. Tack is removed, not automatically destroyed.'),
    scene('The fourth knight’s fatal fall','morgan-custom-castle-joust-field',[
      ['lamorak','Strikes the fourth challenger down with his horse.','horse and man fell to the earth'],
      ['morgan-castle-fourth-guardian','Dies from broken back and neck in the fall.','the knight’s back brake'],
    ],'Unlike the preceding falls, both spinal injuries are explicit and the later summary confirms four guardian deaths overall. The mount’s own death is not specified here.'),
    scene('The two watchers praise the unknown jouster','morgan-custom-castle-joust-field',[
      ['palomides','Calls the red-shield rider the best jouster he has seen.','the best jouster that ever I saw'],
      ['dinadan','Compares him to Launcelot and Tristram without identifying him.','what knight somever he be'],
    ],'The two named comparison heroes are absent. Neither observer yet calls the rider Lamorak.'),
  ]},
  {book:10,chapter:18,scenes:[
    scene('The fifth guardian and his horse struck down','morgan-custom-castle-joust-field',[
      ['lamorak','Pierces the fifth guardian’s shield and body and breaks his horse’s back.','brake the horse’s back'],
      ['morgan-castle-fifth-guardian','Receives a penetrating body blow under a black-and-white bended shield.','through the body'],
    ],'The horse’s back is explicitly broken. The knight’s exact death moment is not stated; the later four-death total must not allocate unsupported individual outcomes.'),
    scene('The red knight resents Palomides’ offered help','morgan-custom-castle-joust-field',[
      ['palomides','Again offers to relieve the overworked fighter.','ye had need to be reposed'],
      ['lamorak','Takes the offer as an insult to his strength.','ye proffer me wrong'],
    ],'Palomides denies seeking a personal joust, but Lamorak interprets the intervention as shame.'),
    scene('The demand for a joust with Palomides','morgan-custom-castle-joust-field',[
      ['lamorak','Demands that Palomides test whether he is weary.','I require you to joust with me'],
      ['palomides','Accepts the forced challenge.','take keep to yourself'],
    ],'The duel is separate from the castle custom and temporarily interrupts the twelve-defender series.'),
    scene('Palomides wounded in the side and unhorsed','morgan-custom-castle-joust-field',[
      ['lamorak','Drives his spear through Palomides’s shield into his side.','the spear went into his side'],
      ['palomides','Falls with a grave side wound.','a great wound, and a perilous'],
    ],'The new wound matters in the later foot duel; do not clear it merely because he continues riding.'),
    scene('Dinadan unhorsed despite his refusal','morgan-custom-castle-joust-field',[
      ['dinadan','Refuses combat but couches a spear when attacked and falls.','I will not have ado with you'],
      ['lamorak','Attacks regardless of Dinadan’s refusal and unhorses him.','smote him clean from his saddle'],
    ],'Dinadan’s spear shatters. His refusal does not prevent the actual fall; no death is specified.'),
    scene('The errant knights retain their horses','morgan-custom-castle-joust-field',[
      ['lamorak','Forbids his squires to take the errant knights’ horses.','would not suffer his squires to meddle'],
    ],'Palomides and Dinadan retain their mounts, unlike the castle defenders whose horses were released into the forest.'),
    scene('The remaining seven guardians defeated','morgan-custom-castle-joust-field',[
      ['lamorak','Defeats seven more defenders, completing twelve, with four dead in total.','of these twelve knights he slew in plain jousts four'],
    ],'Twelve counts castle guardians only, excluding Palomides and Dinadan. Do not invent which additional unnamed guardians make up the four deaths.'),
    scene('The eight survivors swear to end the custom','morgan-custom-castle-joust-field',[
      ['lamorak','Makes the eight survivors swear on a sword cross and releases them.','eight knights he made them to swear'],
    ],'The oath ends their participation in the evil custom. Wall spectators acclaim him; the survivors are a present group requiring final cast entries.'),
    scene('The castle closes its gates and abandons the custom','morgan-custom-castle-gate',[
      ['morgan-custom-unarmed-spokesman','Declares the custom destroyed and closes the gate.','shut the gates'],
      ['lamorak','Calls his squires and rides away.','called his squires'],
    ],'The unarmed spokesman is not automatically one of the wounded eight. No siege or transfer of castle ownership occurs.'),
    scene('Palomides resolves to follow for revenge','palomides-dinadan-red-shield-pursuit',[
      ['palomides','Vows to pursue on foot-combat terms despite his wound.','to be revenged with my sword'],
      ['dinadan','Advises against attacking an exhausted knight but agrees to watch.','I shall give you my beholding'],
    ],'Dinadan’s promised spectatorship is not a promise to fight Lamorak. The intended revenge has not yet occurred.'),
    scene('The knight found resting beside a fountain','lamorak-valley-rest-fountain',[
      ['palomides','Regains his horse from attendants and follows the red shield.','took their horses of their varlets'],
      ['dinadan','Accompanies the pursuit into the valley.','rode after the knight'],
      ['lamorak','Rests dismounted and unhelmed to drink.','done off his helm'],
    ],'The pursuers’ varlets have retained the mounts. The fountain is in a valley; do not automatically merge it with the earlier Mark encounter well.'),
  ]},
  {book:10,chapter:19,scenes:[
    scene('Palomides demands repayment for the fall','lamorak-valley-rest-fountain',[
      ['palomides','Rides up demanding revenge for the castle defeat.','remember ye of the shame'],
    ],'Lamorak is the direct addressee, still the unnamed red-shield knight to Palomides. Dinadan accompanies as observer.'),
    scene('The weary knight objects to another fight','lamorak-valley-rest-fountain',[
      ['lamorak','Objects that the challenger has seen his exhausting day.','travailed sore'],
      ['palomides','Insists regardless on revenge.','I will be revenged'],
    ],'The objection echoes Tristram’s earlier protests to fresh challengers without equating the two men.'),
    scene('Palomides refuses the proposed joust','lamorak-valley-rest-fountain',[
      ['lamorak','Mounts and prepares a spear for a horse encounter.','ready for to joust'],
      ['palomides','Refuses mounted jousting because he expects no success.','I will not joust'],
    ],'The prepared spear does not deliver a new wound here. Combat terms change to swords on foot.'),
    scene('The battle with swords on foot','lamorak-valley-rest-fountain',[
      ['palomides','Dismounts and fights fiercely with sword and shield.','he alit down upon foot'],
      ['lamorak','Dismounts to meet him in an hour-long first exchange.','the mountenance of an hour'],
    ],'Both suffer wounds and severe armour damage. Threats of death are not completed deaths; the awkward swords-and-mails wording remains untouched in the manuscript.'),
    scene('The earlier wound weakens Palomides','lamorak-valley-rest-fountain',[
      ['palomides','Weakens from the spear wound received at the castle.','his first wound that he had at the castle'],
    ],'This explicitly links the current weakness to the immediately earlier side injury. Lamorak remains his active opponent.'),
    scene('The request to exchange names','lamorak-valley-rest-fountain',[
      ['palomides','Asks his opponent’s name after their severe trial.','tell me thy name'],
      ['lamorak','Reproaches the unfair challenge and requires Palomides’s name first.','thou hast done me wrong'],
    ],'Their recognition is still incomplete at the start of the exchange.'),
    scene('Lamorak names himself and his family','lamorak-valley-rest-fountain',[
      ['palomides','Gives his own name.','my name is Palomides'],
      ['lamorak','Identifies himself as Pellinore’s heir and Tor’s half brother.','my name is Sir Lamorak de Galis'],
    ],'Pellinore and Tor are absent family references. This is the observers’ explicit recognition point for the red shield.'),
    scene('Palomides asks forgiveness','lamorak-valley-rest-fountain',[
      ['palomides','Kneels, admits the challenge was unknightly and asks mercy.','kneeled down and asked mercy'],
      ['lamorak','Says Palomides has done and said too much.','overmuch have ye done'],
    ],'The concession ends the hostile challenge; it is not a killing or a continued forced duel.'),
    scene('The pledge of friendship','lamorak-valley-rest-fountain',[
      ['lamorak','Embraces Palomides and pledges regard second only to Tor.','except my brother, Sir Tor'],
      ['palomides','Accepts lasting friendship second only to Safere.','except my brother, Sir Safere'],
    ],'Their family exceptions are distinct. Palomides’s hope of rapid healing does not itself clear his wounds.'),
    scene('The wounds dressed and the night at a priory','lamorak-palomides-dinadan-priory',[
      ['dinadan','Joins them joyfully on recognizing Lamorak.','made great joy of Sir Lamorak'],
      ['lamorak','Has wounds stopped and equipment dressed before resting.','stopped their wounds'],
      ['palomides','Receives the same care and overnight rest.','rested them all night'],
    ],'Their squires tend the wounds, shields and armour. Dressing does not guarantee full healing; the priory is unnamed and distinct from earlier lodgings unless later evidence links it.'),
  ]},
  {book:10,chapter:20,scenes:[
    scene('The seven defeated knights report to Arthur’s court','camelot-seven-knights-report',[
      ['ganis-returning-knight','Is named among the returning reporters.','Sir Ganis'],
      ['brandiles','Returns with the company and reports the seven falls.','Sir Brandiles with his fellows'],
      ['arthur','Hears the report at court.','told the King'],
      ['launcelot','Receives news of the chase and rescue.','Sir Launcelot'],
      ['tristram','Is among the named listeners.','Sir Tristram'],
    ],'The volume-II opening names Sir Ganis, although the earlier seven-defeat roster did not. Preserve this unresolved name instead of silently replacing it with Uwaine, Griflet or Gaheris. Their report says one spear; actual earlier courses remain intact.'),
    scene('Mark names Palomides and recalls his mother’s message','camelot-seven-knights-report',[
      ['mark','Identifies the rescuer from his varlet’s visit to the mother.','his name is Sir Palomides'],
    ],'The seven now learn the rescuer’s name. The mother’s earlier sorrow is reported speech, not a fresh arrival at court.'),
    scene('The three companions lodged with Galahalt','galahalt-mountain-castle',[
      ['lamorak','Rides with the companions and attendants to a mountain castle.','Sir Lamorak, Palomides, and Dinadan'],
      ['palomides','Shares the ride and welcome after the priory night.','with their squires and varlets'],
      ['dinadan','Travels with the two friends to the new host.','thither they rode'],
      ['galahalt-mountain-host','Receives them as lord of the castle.','a knight that hight Galahalt'],
    ],'Do not automatically merge this Galahalt with the haut prince without stronger evidence. The scene switches back in time to the morning after their priory rest.'),
    scene('Palomides chooses rest while Dinadan resolves to leave','galahalt-mountain-castle',[
      ['palomides','Plans three days’ rest because he remains badly wounded and has bled heavily.','I will not ride these three days'],
      ['lamorak','Offers to stay and ride with him unless the delay is too long.','I will abide here with you'],
      ['dinadan','Refuses delay because he wants to see Tristram.','I will not abide'],
    ],'These are announced plans, not proof three days have already elapsed or Palomides has healed.'),
    scene('The declaration of friendship for Tristram','galahalt-mountain-castle',[
      ['palomides','Questions trusting a friend of his mortal enemy.','how should I trust you'],
      ['dinadan','Declares his loyalty to Tristram above others.','him will I serve and do honour'],
      ['lamorak','Promises to honour Tristram as far as he can.','all that may lie in my power'],
    ],'Tristram remains at Camelot, not physically in this three-way discussion.'),
    scene('The unknown knight requests a joust on the road','dinadan-camelot-return-joust-road',[
      ['dinadan','Leaves next morning and declines an encountered knight’s challenge.','I have no will to joust'],
      ['dinadan-return-road-challenger','Demands a joust before allowing passage.','or that ye pass this way'],
    ],'The challenger stays unnamed. Do not merge him with earlier bridge guardians solely because he compels a joust.'),
    scene('Dinadan defers the sharp-spear challenge','dinadan-camelot-return-joust-road',[
      ['dinadan','Questions sharp-spear affection, proposes court instead and gives his name.','my name is Sir Dinadan'],
      ['dinadan-return-road-challenger','Recognizes and praises Dinadan after the name.','full well know I you'],
    ],'They part without jousting. The suggested court appointment is not a completed later contest.'),
    scene('Dinadan welcomed at Camelot','camelot-dinadan-return',[
      ['dinadan','Arrives that day and salutes the king, queen and two friends.','the same day he came to Camelot'],
      ['arthur','Receives Dinadan’s greeting.','saluted the king'],
      ['guenever','Is present as the greeted queen.','and the queen'],
      ['launcelot','Is named in the welcoming group.','Sir Launcelot'],
      ['tristram','Welcomes the friend he loves next to Launcelot.','Sir Tristram loved Sir Dinadan'],
    ],'Collective court joy accompanies the named arrivals. Friendship rankings are narrated claims, not a new formal vow.'),
    scene('The deeds at Morgan’s castle reported','camelot-dinadan-return',[
      ['arthur','Asks about adventures and doubts Palomides could have fallen.','I may not believe that'],
      ['dinadan','Reports twelve guardians, four deaths and both companions’ defeats.','of them four he slew'],
    ],'Mark is mentioned as knowing some adventures but is not necessarily participating in this exchange. Morgan, Lamorak and Palomides are absent reported actors.'),
    scene('The duel with Lamorak recounted','camelot-dinadan-return',[
      ['dinadan','Describes Palomides’s blood loss and near defeat.','had the battle longer lasted'],
      ['arthur','Expresses amazement at the report.','a great marvel'],
    ],'The hypothetical death is not actual. The earlier observed reconciliation remains the duel’s outcome.'),
    scene('Tristram praises Lamorak’s prowess','camelot-dinadan-return',[
      ['tristram','Praises Lamorak as surpassed only by Launcelot.','except Sir Launcelot'],
      ['arthur','Wishes Lamorak would come to court.','came to this Court'],
    ],'Lamorak has not arrived merely because the king wishes it.'),
    scene('The expected arrival and Palomides’ remaining wounds','camelot-dinadan-return',[
      ['dinadan','Predicts both friends will come but doubts Palomides can travel yet.','may not yet travel'],
    ],'This is a future expectation with explicit medical uncertainty, not an arrival or clearance of the wound.'),
  ]},
  {book:10,chapter:21,scenes:[
    scene('The priory joust prepared','arthur-priory-joust-assembly',[
      ['arthur','Orders jousting within three days.','within three days after'],
      ['gawaine','Prepares with his brothers.','Sir Gawaine and his brethren'],
      ['tristram','Chooses to abstain so Gawaine’s party can win honour.','Tristram, Launcelot, nor Dinadan'],
      ['launcelot','Abstains alongside the other two friends.','would not joust'],
      ['dinadan','Shares their decision to let Gawaine compete.','suffered Sir Gawaine'],
    ],'The priory is unnamed. Abstention leaves the three as observers, not absent from the event.'),
    scene('Gawaine’s early victories','arthur-priory-joust-field',[
      ['gawaine','Excels with four brothers and earns early honour.','his four brethren'],
      ['ector-de-maris','Performs notably but is surpassed by Gawaine.','Sir Ector de Maris did marvellously well'],
      ['arthur','Joins those awarding Gawaine early honour.','King Arthur and all the knights'],
    ],'The four brothers are not individually named here. Do not silently choose a full roster or resolve kinship counts from assumptions.'),
    scene('The covered red shield enters the field','arthur-priory-joust-field',[
      ['lamorak','Enters with two squires and a leather-covered shield, unhorsing two.','a shield covered with leather'],
      ['arthur','Notices the newcomer from the forest side.','King Arthur was ware'],
    ],'Lamorak’s identity remains hidden to Arthur. His two squires physically accompany the entry; the first two victims are unnamed Round Table knights.'),
    scene('The red shield revealed and Gawaine’s brothers unhorsed','arthur-priory-joust-field',[
      ['lamorak','Loses the shield cover and defeats three of Gawaine’s brothers.','overthrown three brethren'],
      ['arthur','Praises the revealed red-shield jouster without naming him.','the best jouster that ever I saw'],
    ],'The cover falls away rather than being ceremonially removed. Three defeated brothers are unnamed and not proved dead.'),
    scene('Gawaine unhorsed and Lamorak identified','arthur-priory-joust-field',[
      ['lamorak','Unhorses Gawaine.','smote him down with so great force'],
      ['gawaine','Falls before the watching king.','Sir Gawaine hath a fall'],
      ['arthur','Asks the unknown jouster’s identity.','what knight he were'],
      ['dinadan','Knows the name but teasingly withholds it.','as at this time ye shall not know'],
      ['tristram','Identifies Lamorak openly.','his name is Sir Lamorak de Galis'],
    ],'This explicit naming makes the red rider known at court. It is distinct from the earlier recognition after the Palomides duel.'),
    scene('Gawaine falls again and Lamorak wins the prize','arthur-priory-joust-field',[
      ['lamorak','Unhorses Gawaine again and twenty other knights besides the brothers.','smote down twenty knights'],
      ['gawaine','Receives another fall with severe bruising.','bruised him sore'],
      ['arthur','Watches the prize-winning performance.','in the sight of King Arthur'],
    ],'No tournament deaths are specified. The twenty exclude Gawaine and his brothers; do not merge the totals carelessly.'),
    scene('Arthur and the three knights follow Lamorak','priory-joust-forest-edge',[
      ['lamorak','Withdraws quietly to the forest side.','withdrew him'],
      ['arthur','Follows on a hackney and greets the winner.','well be ye found'],
      ['launcelot','Rides after Lamorak with the king.','Sir Launcelot'],
      ['tristram','Joins the pursuit on a hackney.','Sir Tristram'],
      ['dinadan','Is the fourth named pursuing rider.','Sir Dinadan'],
    ],'The followers use hackneys, not newly identified warhorses. This is courteous pursuit with a greeting, not an attack.'),
    scene('The welcome and Tristram’s embrace','priory-joust-forest-edge',[
      ['lamorak','Unhelms, salutes Arthur and rushes to honour Tristram.','to take him by the thighs'],
      ['tristram','Dismounts before the deferential gesture and embraces him as an equal.','either took other in arms'],
      ['arthur','Rejoices in the meeting.','The king was glad'],
    ],'Launcelot and Dinadan remain the accompanying witnesses. Wider fellowship joy is a narrative summary, not proof every Round Table member stands at this exact forest spot.'),
    scene('Gawaine’s brothers resent the defeat','gawaine-brethren-post-joust-company',[
      ['gawaine','Shares his brothers’ resentment of the identified victor.','they had great despite at him'],
    ],'The brothers’ resentment is collective; they are not necessarily at the forest greeting. Their knowledge follows the public naming.'),
    scene('The private plot against Lamorak','gawaine-brethren-private-council',[
      ['gawaine','Calls his brothers privately and plans revenge for Pellinore and their mother.','we shall espy our time'],
    ],'The brothers agree to help. Past killings and the perceived insult to their mother are Gawaine’s stated grounds; Lamorak, Arthur, Pellinore and Lot do not attend this secret council. No murder of Lamorak occurs yet.'),
  ]},
  {book:10,chapter:22,scenes:[
    scene('Arthur asks Mark to honour Tristram in Cornwall','camelot-arthur-mark-covenant',[
      ['arthur','Asks Mark to receive Tristram well and take him home to see friends.','take him with you into Cornwall'],
      ['mark','Promises to honour Tristram for Arthur’s sake.','I shall worship him for your sake'],
    ],'The request plans a permitted return despite the earlier ten-year exile; no elapsed ten years is claimed.'),
    scene('The promise sworn upon a book','camelot-arthur-mark-covenant',[
      ['arthur','Conditions forgiveness on Mark’s sworn promise.','swear that upon a book'],
      ['mark','Swears before Arthur and the knights.','sware upon a book'],
      ['tristram','Clasps hands with Mark to mark the accord.','took either other by the hands'],
    ],'A book supports the oath; no specific scriptural title is supplied. The handclasp is witnessed agreement, not proof inward hostility has vanished.'),
    scene('The narrator anticipates the broken promise','narrative-commentary',[],
      'Proleptic warning says Mark will imprison Tristram and try to kill him. These later events must not become current captivity or death at the oath scene.','prolepsis'),
    scene('The companions grieve at Tristram’s departure','camelot-tristram-return-preparation',[
      ['mark','Takes leave intending Cornwall.','took his leave to ride into Cornwall'],
      ['tristram','Prepares to accompany him and is deeply sorrowful.','amazed like a fool'],
      ['launcelot','Strongly resents the dangerous departure.','Sir Launcelot'],
      ['lamorak','Shares the friends’ anger.','Sir Lamorak'],
      ['dinadan','Laments that his lord will depart.','Alas, said Dinadan'],
    ],'Their fear of future murder is not proof it has happened. Wider Round Table sorrow is collective and requires final cast treatment.'),
    scene('Launcelot disputes the accord with Arthur','camelot-launcelot-arthur-objection',[
      ['launcelot','Warns that Mark will imprison or kill Tristram.','fie upon that accord'],
      ['arthur','Says the return was Tristram’s own desire and he has arranged reconciliation.','It was his own desire'],
    ],'The warning predicts danger without supplying a current prison. The next narrator statement confirms Tristram’s motive.'),
    scene('Launcelot warns Mark against treason','camelot-launcelot-mark-warning',[
      ['launcelot','Threatens personal vengeance if Mark betrays Tristram.','I shall slay thee with mine own hands'],
      ['mark','Invokes his public oath and denies he would shame himself by breaking it.','I shall not slay nor betray him'],
    ],'Neither threat nor promise is a completed action. The narrator has already warned that Mark’s inward intention is false.'),
    scene('Tristram returns for the hope of seeing Isoud','mark-tristram-cornwall-return-road',[
      ['mark','Rides toward Cornwall with Tristram.','rode together'],
      ['tristram','Chooses to accompany Mark in order to see Isoud.','all was for the intent to see La Beale Isoud'],
    ],'The narrator explicitly confirms his agency despite the friends’ fears. Isoud remains the intended destination’s beloved, not yet a physical travelling companion.'),
  ]},
  {book:10,chapter:23,scenes:[
    scene('The sons of Pellinore named','narrative-commentary',[],
      'Genealogical summary names Tor, Aglavale, Lamorak, Dornar and Percivale. Tor’s birth outside wedlock differs from the others; retain the source’s awkward Aryes wording without inventing a present cowherd-family scene.'),
    scene('Eight days of mourning at court','camelot-tristram-departure-mourning',[
      ['arthur','Mourns with his knights for eight days after Tristram leaves.','no manner of joys eight days after'],
    ],'The absent travellers remain on their Cornwall journey. This establishes an interval at court without creating a return by either man.'),
    scene('Aglavale brings his young brother','camelot-aglavale-arrival',[
      ['aglavale','Arrives with his brother and requests knighthood for him.','my name is Aglavale'],
      ['percivale','Arrives as an unnamed young squire.','a young squire with him'],
      ['arthur','Asks the youth’s lineage and the reason for the request.','Of what lineage'],
    ],'Pellinore and Lamorak are absent kin invoked to support the request. Percivale’s name is disclosed next.'),
    scene('The promise to make Percivale knight','camelot-aglavale-arrival',[
      ['arthur','Promises knighthood tomorrow and asks the squire’s name.','made knight to-morrow'],
      ['aglavale','Names his brother Percivale de Galis.','his name is Percivale de Galis'],
    ],'Percivale remains the present subject of the request. The promise precedes the actual ceremony by a night.'),
    scene('Percivale knighted and placed among lesser knights','camelot-percivale-dinner-hall',[
      ['arthur','Knights Percivale next morning but assigns him a modest dinner place.','set among mean knights'],
      ['percivale','Receives knighthood and the commanded seat.','the king made him knight'],
    ],'The court’s low expectations are opinions, not an objective permanent limit on Percivale’s ability.'),
    scene('The maiden speaks and leads Percivale to his seat','camelot-round-table-percivale-seat',[
      ['percivale-speaking-maiden','Speaks after lifelong silence and leads Percivale to his proper seat.','she was dumb and never spake word'],
      ['percivale','Follows her to the seat beside the Siege Perilous.','the right side of the Siege Perilous'],
    ],'The maiden’s given name is not supplied. Percivale sits beside the Siege Perilous, not in it; Arthur and the knights hear the speech.'),
    scene('The maiden receives the sacraments and dies','percivale-maiden-sacramental-death',[
      ['percivale-speaking-maiden','Seeks a priest, confesses, receives communion and dies.','then she died'],
      ['arthur','Shares the court’s joy over Percivale.','the king and all the court'],
    ],'The priest is physically needed for the stated sacraments but unnamed. The maiden’s death and joy over Percivale are distinct narrated events, not revival or a second speech.'),
  ]},
  {book:10,chapter:24,scenes:[
    scene('Morgawse summoned beside Camelot as a trap','margawse-camelot-nearby-castle',[
      ['gawaine','Helps arrange his mother’s presence to lure Lamorak to death.','by the mean of Sir Gawaine'],
      ['margawse','Is summoned to a castle near Camelot.','sent for their mother'],
    ],'The brothers jointly plan the trap. This summary links their conspiracy to the summons but does not locate each conspirator in the mother’s chamber.'),
    scene('The meeting arranged with Lamorak','margawse-lamorak-meeting-arrangement',[
      ['lamorak','Learns of the queen’s presence and sends to arrange a meeting.','he sent unto her'],
      ['margawse','Is the intended partner in the arranged visit.','Sir Lamorak should come to her'],
    ],'An unnamed knight mediates between them. Their locations are not yet shared; do not turn the arrangement into the bedchamber meeting prematurely.'),
    scene('Gaheris watches Lamorak enter and unarm','margawse-castle-postern-parlour',[
      ['gaheris','Arrives ahead at night and secretly watches Lamorak.','waited upon Sir Lamorak'],
      ['lamorak','Ties his horse at a private postern, enters a parlour and removes armour.','went into a parlour and unarmed him'],
    ],'The tied horse and removed gear have explicit locations. Gaheris remains armed, giving the subsequent confrontation an asymmetry.'),
    scene('The lovers’ meeting','margawse-castle-bedchamber',[
      ['lamorak','Goes to the queen’s bed in mutual affection.','he went unto the queen’s bed'],
      ['margawse','Receives her lover joyfully.','she made of him passing great joy'],
    ],'The source confirms mutual love. Gaheris’s surveillance continues into the next action; the lovers do not know his intent.'),
    scene('Gaheris kills his mother','margawse-castle-bedchamber',[
      ['gaheris','Enters armed and suddenly beheads his mother.','struck off her head'],
      ['margawse','Is killed at the bedside.','gat his mother by the hair'],
      ['lamorak','Is splashed with her blood and horrified.','sore abashed and dismayed'],
    ],'This is Morgawse’s explicit physical death. Do not convert Lamorak’s horror into a competing attack or imply he kills her.'),
    scene('Lamorak confronts Gaheris','margawse-castle-bedchamber',[
      ['lamorak','Leaps from bed in his shirt and condemns the matricide.','leapt out of the bed in his shirt'],
      ['gaheris','Is addressed as the perpetrator.','why have ye slain your mother'],
    ],'The queen’s corpse remains in the room; final exhaustive cast must include it without active speech.'),
    scene('The dispute over Pellinore and Lot’s deaths','margawse-castle-bedchamber',[
      ['gaheris','Admits killing Pellinore with Gawaine and blames him for Lot’s death.','my brother Sir Gawaine and I slew him'],
      ['lamorak','Corrects the blame for Lot’s killing to Balin.','it was Balin le Savage'],
    ],'These are retrospective claims about distinct killings. Lot, Pellinore, Balin and Gawaine do not physically join the chamber confrontation.'),
    scene('Gaheris spares the unarmed knight but threatens revenge','margawse-castle-bedchamber',[
      ['gaheris','Refrains from killing an unarmed man but threatens a later opportunity.','because thou art naked'],
    ],'Lamorak is ordered to collect his armour and leave. The future threat does not establish a current death.'),
    scene('Lamorak arms and leaves the court’s vicinity','lamorak-margawse-castle-departure',[
      ['lamorak','Arms, remounts and avoids Arthur’s court in sorrow.','rode another way'],
    ],'His horse remains available at the postern. The route away is unnamed; shame does not prove admission of responsibility for the murder.'),
    scene('Arthur expels Gaheris','camelot-matricide-news-court',[
      ['arthur','Learns the matricide and orders Gaheris out of court.','commanded him to go out of his court'],
      ['gawaine','Is angry that his mother died while Lamorak escaped.','let Sir Lamorak escape'],
    ],'This is a report reaching court, not Arthur witnessing the killing. Gaheris is the subject of the expulsion order; completed departure is not individually described.'),
    scene('Launcelot warns of the consequences','camelot-matricide-news-court',[
      ['launcelot','Condemns the planned treachery and predicts loss of Lamorak and Tristram.','your sister is thus shamefully slain'],
      ['arthur','Is the addressed grieving brother and king.','the king passing wroth'],
    ],'Tristram is away and does not yet know. Launcelot’s conditional prediction cannot grant him offstage knowledge of the murder.'),
    scene('Arthur promises to protect his knights','camelot-matricide-news-court',[
      ['arthur','Says he will prevent the predicted murder.','That shall I let'],
      ['launcelot','Reports the brothers’ sworn plan to kill Lamorak.','concluded and sworn to slay him'],
    ],'Arthur’s intention does not guarantee future safety. Lamorak remains alive on his unnamed route away.'),
  ]},
  {book:10,chapter:25,scenes:[
    scene('Agravaine and Mordred meet the wounded fugitive','dalan-breuse-flight-road',[
      ['agravaine','Meets a badly wounded fleeing knight and asks news.','Sir Agravaine and Sir Mordred'],
      ['mordred','Travels with Agravaine during the encounter.','they rode on their adventures'],
      ['dalan','Reports that his pursuer means to kill him.','a knight after me that will slay me'],
    ],'The fugitive is named Dalan later. His injuries predate this encounter; their cause and exact wound are not specified here.'),
    scene('The promise to defend the fleeing knight','dalan-breuse-flight-road',[
      ['dinadan','Arrives but declines to promise aid.','would promise them no help'],
      ['agravaine','Promises rescue with Mordred.','promised him to rescue him'],
      ['mordred','Joins Agravaine’s protection pledge.','Sir Agravaine and Sir Mordred promised'],
    ],'Dalan is the protected addressee. Dinadan’s refusal precedes his eventual intervention and should not be erased.'),
    scene('Breuse unhorses Mordred and Agravaine','dalan-breuse-flight-road',[
      ['breuse-saunce-pite','Throws both defenders, names himself and tramples Agravaine repeatedly.','rode over Agravaine five or six times'],
      ['mordred','Falls in the first joust.','struck Mordred over his horse’s tail'],
      ['agravaine','Falls and is repeatedly ridden over.','so he served Agravaine'],
    ],'Both survive to speak after the rescue. The narrated cruelty prompts Dinadan’s change of action.'),
    scene('Dinadan unhorses Breuse and drives him away','dalan-breuse-flight-road',[
      ['dinadan','Jousts from shame and throws Breuse.','pure strength Sir Dinadan'],
      ['breuse-saunce-pite','Regains his horse and flees.','took his horse and fled'],
    ],'The source’s foot-prowess aside refers to Breuse without making this a prolonged foot duel. No death or capture occurs.'),
    scene('The rescued knights learn Dinadan’s name','dalan-breuse-flight-road',[
      ['dinadan','Gives his name to the rescued knights.','called Sir Dinadan'],
      ['mordred','Learns the rescuer’s name and shares resentment over Lamorak.','they hated him out of measure'],
      ['agravaine','Is angered despite having been helped.','more wroth than they were before'],
    ],'Their identity recognition comes after the rescue. The narrator’s general praise and condemnation are character commentary, not additional physical actions.'),
    scene('Dalan accuses Dinadan of his father’s death','dalan-breuse-flight-road',[
      ['dalan','Names himself in narration and demands revenge for his father.','his name was Dalan'],
      ['dinadan','Says the alleged killing may have happened in self-defense.','in my defence and at his request'],
    ],'This conditional admission and accusation do not supply a fully witnessed earlier duel or identify the dead father.'),
    scene('Dalan, Mordred and Agravaine unhorsed','dalan-breuse-flight-road',[
      ['dinadan','Throws Dalan and then both recently rescued knights.','in the same wise'],
      ['dalan','Falls with his neck nearly broken.','his neck was nigh broken'],
      ['mordred','Is unhorsed again, now by Dinadan.','Sir Mordred'],
      ['agravaine','Shares the answering defeat by Dinadan.','Sir Agravaine'],
    ],'All are defeated, not explicitly killed. Dalan’s near neck injury is not a confirmed death.'),
    scene('The narrator anticipates Dinadan’s murder','narrative-commentary',[],
      'The narrator anticipates the brothers’ later treacherous murder during the Grail quest. Dinadan remains alive in the next direct scene; do not activate this death at its proleptic mention.','prolepsis'),
    scene('Dinadan reports to Palomides at Beale-Valet','beale-valet-castle',[
      ['dinadan','Finds Palomides and reports Tristram’s return with Mark.','told Palomides all the tidings'],
      ['palomides','Still suffers Lamorak’s wound and becomes jealous of Tristram.','not yet whole of the wound'],
    ],'Beale-Valet is explicitly named. His conclusion that Tristram enjoys Isoud follows news and jealousy; it is not a witnessed Cornwall reunion. Do not declare his side wound healed.'),
  ]},
  {book:10,chapter:26,scenes:[
    scene('Fergus brings tidings from Tintagil','arthur-fergus-cornwall-report',[
      ['fergus','Returns from Cornwall with good news of Tristram at Tintagil.','his name was Fergus'],
      ['arthur','Receives the knight’s report.','told the king'],
      ['launcelot','Hears the good news with Arthur.','Sir Launcelot good tidings'],
    ],'Tristram is reported at Tintagil, not transported to Arthur’s court. The narrative leaves Dinadan and Palomides at Beale-Valet before later scenes relocate Dinadan.'),
    scene('The letters received and answered','arthur-cornwall-letter-reception',[
      ['tristram-own-letter-maiden','Brings letters and receives generous hospitality.','the damosel that brought goodly letters'],
      ['arthur','Receives letters and participates in replies.','unto King Arthur'],
      ['guenever','Welcomes the letter bearer.','the Queen Guenever'],
      ['launcelot','Receives and answers the correspondence.','unto Sir Launcelot'],
    ],'The maiden later identifies herself as Tristram’s longtime servant. Her name is not supplied; do not automatically substitute Bragwaine.'),
    scene('Launcelot’s warning about King Fox','launcelot-letter-warning-and-reception',[
      ['launcelot','Warns Tristram in his letters, calling Mark King Fox.','King Fox'],
      ['tristram','Receives the warning gratefully in his heart.','thanked Sir Launcelot'],
    ],'The men remain separated geographically. Written speech and its reception do not establish a physical meeting; Fox is an insulting epithet, not a new animal or character.'),
    scene('Isoud receives the replies','isoud-cornwall-reply-reception',[
      ['tristram-own-letter-maiden','Delivers replies and news to Isoud.','bare her letters'],
      ['isoud-ireland','Rejoices, asks about the friends and describes mutual suffering with Tristram.','God reward them'],
    ],'Arthur, Guenever and Launcelot remain absent message subjects. The report of the lovers’ joy does not erase Isoud’s own statement of pain.'),
    scene('Mark resents the warnings in his letters','mark-letter-reception',[
      ['tristram-own-letter-maiden','Brings Mark his letters.','brought letters to King Mark'],
      ['mark','Reads the warnings angrily and suspects Tristram sent the maiden.','he deemed treason by Sir Tristram'],
    ],'Mark’s suspicion is explicitly a conjecture, not proven authorship of the mission. The letters’ threats come from Arthur and Launcelot.'),
    scene('The promise to prepare a reply','mark-letter-reception',[
      ['mark','Asks the maiden to return tomorrow for his reply.','tomorn, and fetch your letters'],
      ['tristram-own-letter-maiden','Offers to carry the reply at his command.','I will be at your commandment'],
    ],'No reply has been handed over. The arrangement is later deliberately frustrated.'),
    scene('The lovers ask to inspect Mark’s letters','isoud-tristram-letter-plan',[
      ['tristram-own-letter-maiden','Reports the proposed journey and agrees to help her longtime lord.','long his own maiden'],
      ['isoud-ireland','Asks the maiden to show the confidential letters.','La Beale Isoud and Sir Tristram'],
      ['tristram','Joins Isoud’s request to inspect Mark’s reply.','we may see the privity'],
    ],'The lovers are physically together in this exchange. Intention to inspect is not an accomplished interception.'),
    scene('Mark withholds his reply from the maiden','mark-letter-reception',[
      ['tristram-own-letter-maiden','Returns next morning for letters.','on the morn the damosel went'],
      ['mark','Says he has decided not to send letters at present.','I am not avised'],
    ],'He withholds the expected packet; she cannot inspect or deliver an unreceived letter.'),
    scene('The secret varlet sent to Carlion','carlion-mass-secret-letter-arrival',[
      ['mark','Secretly sends separate letters to Arthur, Guenever and Launcelot.','privily and secretly he sent letters'],
      ['mark-secret-letter-varlet','Travels to Carlion and arrives during mass.','in Wales, at Carlion'],
      ['arthur','Is at mass in Carlion when the messenger arrives.','the king and the queen were at mass'],
      ['guenever','Attends mass with Arthur.','the varlet came with the letters'],
    ],'The span moves from Mark’s dispatch to Wales. Mark remains in Cornwall; the messenger is distinct from the bypassed maiden.'),
    scene('Arthur and Guenever read the hostile letters','carlion-private-letter-reading',[
      ['arthur','Reads the hostile letter privately after mass.','intermeddle with himself'],
      ['guenever','Opens her letter with Arthur in private.','opened the letters privily'],
    ],'Mark’s claim to govern his own wife is written assertion. Launcelot does not automatically share the private reading.'),
  ]},
  {book:10,chapter:27,scenes:[
    scene('Arthur weighs the accusation and rejects Morgan’s credibility','carlion-arthur-letter-reflection',[
      ['arthur','Considers Morgan’s allegations then discounts her as an enemy.','put all that out of his thought'],
    ],'Morgan, Guenever and Launcelot are subjects of reflection. This is Arthur’s reasoning, not proof of the allegation’s truth or a present interrogation.'),
    scene('Mark’s threat against Tristram','carlion-arthur-letter-reflection',[
      ['arthur','Rereads Mark’s declared hostility to Tristram and grows angry.','would be revenged of Sir Tristram'],
    ],'The letter makes the threat known; no physical attack occurs during reading.'),
    scene('Guenever sends her letter to Launcelot','guenever-private-letter-forwarding',[
      ['guenever','Angrily reads the accusation and secretly forwards it to Launcelot.','privily she sent the letter'],
    ],'The forwarding route and bearer are unnamed. Do not assume Arthur consents to this private transfer.'),
    scene('Launcelot sleeps and Dinadan reads the letter','launcelot-letter-bedchamber',[
      ['launcelot','Receives the letter’s meaning angrily and lies down to sleep.','laid him down on his bed'],
      ['dinadan','Takes the letter from his sleeping friend and reads it completely.','read it word by word'],
    ],'Dinadan is now with Launcelot after the earlier Beale-Valet scene, without a narrated travel sequence. The transfer is temporary, since Launcelot rereads it next.'),
    scene('Launcelot confides in Dinadan','launcelot-letter-window',[
      ['launcelot','Wakes, rereads at a window and agrees to confide in Dinadan.','a trusty knight'],
      ['dinadan','Offers loyal counsel and asks him to disclose his anger.','discover your heart to me'],
    ],'Dinadan already read the letter, but Launcelot now knowingly entrusts his counsel. These are distinct knowledge routes.'),
    scene('Dinadan proposes a satiric lay','launcelot-letter-window',[
      ['dinadan','Proposes answering Mark through a mocking song performed before him.','I will make a lay for him'],
    ],'The proposed performance has not occurred. Launcelot is the direct listener; no Mark appearance belongs in this planning exchange.'),
    scene('Eliot and the other harpers learn the lay','dinadan-eliot-lay-teaching',[
      ['dinadan','Composes the lay and teaches it to Eliot.','made it, and taught it'],
      ['eliot-harper','Learns it and teaches other harpers.','an harper that hight Eliot'],
    ],'The other harpers are unnamed. The historical source does not supply the full lyrics here, so no invented song text should be added to the manuscript.'),
    scene('The harpers sent to Wales and Cornwall','lay-harpers-dispatch-routes',[
      ['arthur','Approves the harpers’ mission.','of Arthur'],
      ['launcelot','Authorizes the song’s dissemination with the king.','by the will of Sir Launcelot'],
    ],'The harpers travel to Wales and Cornwall to sing. Authorization does not establish both patrons accompanying them or every performance already completed.'),
  ]},
  {book:10,chapter:28,scenes:[
    scene('Tristram wounded and resting with Dinas','dinas-cornwall-rest-castle',[
      ['tristram','Wins honours but receives spear and sword wounds and seeks rest.','sore hurt both with a spear and with a sword'],
      ['dinas-seneschal','Is the named lord of the chosen refuge.','Sir Dinas le Seneschal'],
    ],'These are new tournament injuries after the prior recovery. The specific tournament and exact wound sites are unnamed.'),
    scene('Elias’ army enters Cornwall','elias-sessoin-tintagil-approach',[
      ['elias-sessoin','Leads the invading army near Tintagil.','captain’s name was Elias'],
      ['mark','Learns of the invasion but hates sending for Tristram.','hated him deadly'],
    ],'Invader and king occupy opposing positions. Sessoin is the source’s origin name; do not replace it with unsupported precise modern borders.'),
    scene('Mark’s council insists on sending for Tristram','tintagil-invasion-council',[
      ['mark','Reluctantly accepts the council’s demand for Tristram.','need constrained him'],
    ],'The unnamed council unanimously urges reliance on the wounded knight. Their assessment is not an instant cure or a completed rescue.'),
    scene('The wounded knight comes on an ambler','mark-tristram-invasion-consultation',[
      ['tristram','Responds to the summons on a gentle riding horse.','a soft ambler'],
      ['mark','Explains the nearby enemy’s threat.','Here be come our enemies of Sessoin'],
    ],'The ambler is not automatically Passe-Brewel or a tournament remount. The king’s exact consultation room is unspecified.'),
    scene('Tristram asks eight days to heal','mark-tristram-invasion-consultation',[
      ['tristram','Says he cannot bear arms for eight days because his wounds remain open.','my wounds be not yet whole'],
      ['mark','Sends him back to recover and undertakes to meet the invaders.','go ye again and repose you'],
    ],'Eight days is a requested recovery period, not already elapsed. The knight’s service pledge does not make him fit for the immediate sortie.'),
    scene('The three Cornish divisions arrayed','tintagil-three-division-assembly',[
      ['mark','Returns to Tintagil and divides his army.','departed them in three'],
      ['dinas-seneschal','Commands the first division.','first part led Sir Dinas'],
      ['andret','Commands the second division.','Sir Andred led the second'],
      ['argius','Leads the third and is identified as Mark’s kin.','Sir Argius led the third'],
      ['tristram','Withdraws to rest separately from the army.','Sir Tristram went to repose him'],
    ],'Three enemy battles oppose the three Cornish divisions. Tristram’s resting endpoint is separate from the military assembly.'),
    scene('Dinas leads the sortie','tintagil-sessoin-battlefield',[
      ['mark','Sorties from Tintagil following his knights’ advice.','issued out of the Castle of Tintagil'],
      ['dinas-seneschal','Leads out, kills two knights and excels for Cornwall.','slew two knights with his own hands'],
    ],'The opposing armies suffer many losses. Final collective cast must carry Andred, Argius and their forces without inventing individual kill assignments.'),
    scene('The retreat to Tintagil and the portcullis','tintagil-gate-retreat',[
      ['mark','Retreats to the castle amid heavy losses.','withdrew them to the castle'],
      ['dinas-seneschal','Falls back with the king.','King Mark and Sir Dinas'],
    ],'Ten pursuers enter the gate and four die under the portcullis. Keep those exact reported counts without assigning unsupported fates to the other six.'),
    scene('The renewed call for the wounded knight','mark-tristram-rescue-varlet-route',[
      ['mark','Sends a varlet with news of the losses and receives the reply.','sent for Sir Tristram by a varlet'],
      ['tristram','Says he can only help once healed and sends the messenger back.','as soon as I am whole'],
      ['tintagil-rescue-varlet','Carries the request and refusal of premature service.','told him all the mortality'],
    ],'This is communication between separate locations, not Tristram standing at the besieged gate. His wound remains active.'),
    scene('Elias demands surrender','tintagil-siege-demand',[
      ['elias-sessoin','Demands that Tintagil surrender.','yield up the castle'],
      ['mark','Conditionally promises surrender if relief does not arrive soon.','if I be not soon rescued'],
    ],'The conditional answer is not a completed handover or entry by Elias.'),
    scene('Tristram gathers ten knights after healing','tristram-tintagil-relief-approach',[
      ['tristram','Now healed, brings ten Arthurian knights toward Tintagil.','By then Sir Tristram was whole'],
    ],'Actual recovery is finally explicit. The ten are unnamed; do not assume they are the earlier ten sworn searchers.'),
    scene('The approach through woods and ditches','tintagil-secret-relief-route',[
      ['tristram','Approaches the gate secretly using woods and ditches.','as secretly as he might'],
    ],'The ten relief knights accompany the route. Source terrain supports a route description without invented coordinates.'),
    scene('The guard slain and the relief party enters Tintagil','tintagil-relief-gate-entry',[
      ['tristram','Kills the first guard and three others to enter the castle.','so he served three more'],
    ],'Each of the ten companions kills one man-at-arms. Four explicit Tristram kills plus ten group kills should not be flattened into an ungrounded named casualty roster.'),
    scene('The welcome within the siege','tintagil-relief-welcome',[
      ['mark','Rejoices when he learns Tristram has entered.','glad of his coming'],
      ['tristram','Receives the garrison’s welcome inside Tintagil.','of him they made great joy'],
    ],'The ten relief knights are inside with him. The invasion remains unresolved despite the successful entry.'),
  ]},
  {book:10,chapter:29,scenes:[
    scene('Elias demands that Mark come out to battle','tintagil-elias-morning-demand',[
      ['elias-sessoin','Demands open battle now that Tristram has entered.','keep thy walls'],
      ['mark','Angrily consults Tristram instead of answering.','asked him his counsel'],
      ['tristram','Offers to give the response.','give him his answer'],
    ],'The following messenger dialogue mediates across the siege; do not place Elias inside Tintagil with the king.'),
    scene('The next day’s battle accepted','tintagil-elias-battle-message',[
      ['tristram','Names himself and accepts battle tomorrow in the open field.','tomorn in the plain field'],
      ['elias-battle-messenger','Carries the acceptance back to Elias.','told his lord Elias'],
    ],'The message’s sender and recipient have separate endpoints. No battle occurs until after the night preparations.'),
    scene('Tristram takes command of six divisions','tintagil-six-division-council',[
      ['tristram','Requests command and arranges six divisions with Dinas in the vanguard.','six parties'],
      ['mark','Grants command to his nephew.','I pray you take the rule'],
      ['dinas-seneschal','Is appointed to command the vanguard.','to have the foreward'],
    ],'This is a new six-part deployment after the earlier three divisions. Remaining commanders are unnamed.'),
    scene('The Sessoins’ ships burned','sessoin-fleet-night-burning',[
      ['tristram','Burns the invading fleet that same night.','burnt all the Sessoins’ ships'],
    ],'The act destroys the fleet, not every person aboard: the source gives no shipboard casualty count or named helpers.'),
    scene('Elias prepares four divisions for battle','sessoin-four-division-camp',[
      ['elias-sessoin','Attributes the burning to Tristram and urges his force to fight.','he casteth that we shall never escape'],
    ],'The invading army now forms four divisions. Elias’s despairing interpretation is not proof every possible escape route is physically blocked.'),
    scene('Dinas’ vanguard pressed back and Tristram enters','tintagil-next-day-battlefield',[
      ['dinas-seneschal','Fights strongly but his vanguard is pressed back.','put to the worse'],
      ['tristram','Enters, kills two with one spear and attacks on both sides.','slew two knights with one spear'],
    ],'The front shifts between the castle gates and a bowshot away. The source gives no measured coordinate or individually named victims.'),
    scene('Mark unhorsed and restored by Dinas','tintagil-next-day-battlefield',[
      ['elias-sessoin','Strikes Mark from the saddle.','hit King Mark so sore upon the helm'],
      ['mark','Falls but is mounted again.','avoid the saddle'],
      ['dinas-seneschal','Restores the king to horseback.','gat King Mark again to horseback'],
    ],'No death or specific remount identity is stated.'),
    scene('Elias unhorsed','tintagil-next-day-battlefield',[
      ['tristram','Strikes Elias heavily on the helm.','smote him so sore upon the helm'],
      ['elias-sessoin','Falls from the saddle under Tristram’s blow.','he avoided his saddle'],
    ],'The lion is a simile for Tristram. Elias survives to arrange a champion duel.'),
    scene('The two armies withdraw and count their losses','tintagil-night-battle-aftermath',[
      ['mark','Returns to Tintagil with a hundred knights missing.','he lacked of his knights an hundred'],
    ],'The enemy lacks two hundred and both sides tend wounded and deliberate. Keep the stated missing/loss counts distinct from a fabricated exact death census; their camps remain separate.'),
    scene('The offer of a single combat for tribute','elias-mark-tribute-challenge-route',[
      ['elias-sessoin','Sends a challenge staking annual Cornwall tribute against permanent release.','truage of Cornwall yearly'],
      ['elias-battle-messenger','Delivers the challenge to Mark.','the messenger departed unto King Mark'],
    ],'The proposal’s champion wording shifts between first person and “his knight”; later Elias fights personally. Do not invent a second named champion.'),
    scene('The Cornish barons prefer a champion to another battle','tintagil-champion-council',[
      ['mark','Keeps the messenger waiting and consults his barons.','called he all the baronage together'],
    ],'The council prefers single combat and credits Tristram for survival. No knight has yet volunteered and no tribute has been paid.'),
  ]},
  {book:10,chapter:30,scenes:[
    scene('No champion found among Mark’s knights','tintagil-champion-council',[
      ['mark','Laments finding no champion except his wounded nephew.','unless that my nephew Sir Tristram'],
    ],'The council reports Tristram resting in bed, weary and wounded again from yesterday. This does not undo the earlier healing before his relief mission; the battle has given fresh wounds.'),
    scene('Tristram comes from his bed in a long gown','tintagil-champion-council',[
      ['tristram','Gets up, dresses in a long gown and joins the council.','put on him a long gown'],
      ['mark','Explains that no champion is willing and acknowledges the nephew’s service.','yesterday ye saved all our lives'],
    ],'An unnamed messenger fetches him. The king and lords explicitly hesitate to ask further service; his arrival is not yet an acceptance.'),
    scene('The wounded knight offers the next day’s battle','tintagil-champion-council',[
      ['tristram','Volunteers despite green wounds, preferring tomorrow to the worse pain expected later.','as yet my wounds be green'],
    ],'His pledge risks death but does not establish it. The projected seven-night worsening is a prediction, not a narrated elapsed interval.'),
    scene('The answer and assurances sent to Elias','tintagil-champion-acceptance-message',[
      ['tristram','Names himself a Round Table knight and demands reciprocal assurance before combat.','make true assurance'],
      ['elias-battle-messenger','Examines him and returns the answer to Elias.','from the top to the toe'],
    ],'Terms require mounted combat while horses endure, then foot combat to the utterance. Elias is the absent recipient until the next field assembly.'),
    scene('Hostages exchanged and the armies assemble','tintagil-tribute-duel-field',[
      ['tristram','Is one of the only two armed men at the secured duel.','none but Sir Tristram and Sir Elias armed'],
      ['elias-sessoin','Assembles armed opposite Tristram.','both hosts assembled'],
    ],'Both sides supply unnamed hostages to guarantee terms. The surrounding armies watch unarmed; do not place every spectator in combat equipment.'),
    scene('The charge and the fall of both horses','tintagil-tribute-duel-field',[
      ['tristram','Charges and falls with horse and opponent.','both horses and knights went to the earth'],
      ['elias-sessoin','Shares the hard mutual fall.','either knight smote other so hard'],
    ],'Neither horse is explicitly killed. Both knights immediately rise for foot combat.'),
    scene('The sword battle and Tristram weakens','tintagil-tribute-duel-field',[
      ['tristram','Bleeds, weakens after about an hour and retreats under heavy blows.','waxed faint and forbled'],
      ['elias-sessoin','Presses the advantage and wounds him repeatedly.','twenty strokes against one'],
    ],'Both suffer fresh wounds and armour damage. Spectators’ belief that Tristram is overcome is not a completed surrender.'),
    scene('The two armies see Tristram driven back','tintagil-tribute-duel-field',[
      ['mark','Despairs while his side mourns and the invaders laugh.','we are ashamed and destroyed'],
    ],'The opposing crowds watch the same continuing duel. Launcelot is a narrator comparison, not a newly arrived combatant.'),
    scene('Isoud’s presence renews Tristram’s courage','tintagil-tribute-duel-field',[
      ['tristram','Sees or remembers Isoud watching, raises his shield and reverses the attack.','his lady, La Beale Isoud, that looked upon him'],
      ['isoud-ireland','Watches the duel.','that looked upon him'],
      ['elias-sessoin','Receives blows that break shield and hauberk.','all to brake his shield and his hauberk'],
    ],'Isoud is now explicitly a physical spectator. Inspiration changes Tristram’s effort, not an instantaneous healing of his bleeding wounds.'),
    scene('Elias offered surrender','tintagil-tribute-duel-field',[
      ['tristram','Repeatedly offers surrender and praises the staggering opponent.','Yield thee'],
      ['elias-sessoin','Staggers under the renewed attack.','staggering on the ground'],
      ['mark','Rejoices with the Cornish spectators.','King Mark to laugh'],
    ],'No spoken surrender is accepted before Elias’s death. Launcelot is again an absent comparison.'),
    scene('Elias dies and the battle ends','tintagil-tribute-duel-field',[
      ['elias-sessoin','Falls and dies.','there died'],
      ['tristram','Declares the battle ended and asks Mark what to do.','this battle is at an end'],
    ],'This is the explicit death event, distinct from the previous day’s unhorsing.'),
    scene('Prisoners taken and the enemy host dismissed','tintagil-sessoin-war-settlement',[
      ['mark','Takes prisoners as compensation and sends others home to ransom them.','to borrowe out their fellows'],
    ],'The living enemy remnant is not massacred. The promised release from tribute follows the secured duel terms; no new perpetual hostage identities are supplied.'),
    scene('Tristram healed while Mark’s hostility remains','tristram-post-elias-healing',[
      ['tristram','Is examined and healed but stays near Isoud despite warning signs.','searched and well healed'],
      ['mark','Still wishes to kill the nephew who saved Cornwall.','would fain have slain Sir Tristram'],
    ],'Healing is explicit after the duel. Mark’s murderous desire is not a completed killing and need not imply he stands at every treatment moment.'),
  ]},
  {book:10,chapter:31,scenes:[
    scene('Eliot brings Dinadan’s lay to the victory feast','tintagil-victory-feast-private-lay',[
      ['eliot-harper','Arrives at the victory feast and privately shows the satiric lay to Tristram.','secretly brought it unto Sir Tristram'],
      ['tristram','Hears the song’s provenance before the public performance.','told him the lay'],
    ],'Mark hosts the feast celebrating the invaders’ expulsion. Dinadan and Launcelot are absent commissioners, not accompanying performers.'),
    scene('Tristram promises the harper protection','tintagil-victory-feast-private-lay',[
      ['tristram','Praises the composition and guarantees Eliot’s safety.','I shall be thy warrant'],
      ['eliot-harper','Asks whether he dares sing it before Mark.','dare I sing this song'],
    ],'The promise precedes the public performance. Tristram did not compose or commission the already written lay in this dialogue.'),
    scene('The lay sung before Mark','tintagil-victory-feast-hall',[
      ['eliot-harper','Performs the entire insulting lay at the meal.','men heard him sing the same lay'],
    ],'Mark and diners hear the performance. The source summarizes the satire instead of supplying lyrics; do not invent quoted verses.'),
    scene('Mark challenges the harper','tintagil-victory-feast-hall',[
      ['mark','Angrily challenges Eliot’s daring after the song ends.','how durst thou be so bold'],
      ['eliot-harper','Explains his minstrel duty and names Dinadan as composer and commissioner.','Sir Dinadan, a knight of the Table Round, made this song'],
    ],'This explanation makes authorship known to Mark. It is not a confession that Tristram wrote it.'),
    scene('Eliot spared and dismissed','tintagil-victory-feast-hall',[
      ['mark','Spares the minstrel but orders him out of sight.','thou shalt go quit'],
    ],'Eliot is the direct addressee; no injury or imprisonment occurs.'),
    scene('The letters and escort from Cornwall','tristram-eliot-departure-letters',[
      ['eliot-harper','Reports the outcome to Tristram and receives an escort out of Cornwall.','told him how he had sped'],
      ['tristram','Writes replies for Launcelot and Dinadan and arranges safe departure.','let conduct the harper out of the country'],
    ],'The letters are prepared and entrusted to the departing mission; receipt by their addressees is not shown here.'),
    scene('Mark blames Tristram and plots against his friends','mark-post-lay-murderous-plan',[
      ['mark','Wrongly attributes the lay to Tristram’s counsel and plans wider murder.','he deemed that the lay'],
    ],'The suspicion is explicitly conjecture and contradicts the actual commissioning history. Intent against Tristram’s supporters is not a list of completed deaths.'),
  ]},
  {book:10,chapter:32,scenes:[
    scene('Boudwin’s response to the new landing','boudwin-cornwall-invasion-shore',[
      ['boudwin','Raises the country rapidly against a new landing after the Sessoins depart.','raised the country privily and hastily'],
    ],'Boudwin is Mark’s brother. The source labels this new force Saracens; do not merge it with Elias’s previous army.'),
    scene('The three fire ships and the dawn attack','boudwin-fire-ships-invasion-shore',[
      ['boudwin','Burns the invading fleet with three fire ships and attacks at dawn.','three of his own ships'],
    ],'The narrative claims forty thousand killed with none surviving. Retain that attributed source total without inventing individual victims, precise fleet size or a modern verified casualty estimate.'),
    scene('Mark’s jealousy of his brother','mark-boudwin-victory-news',[
      ['mark','Resents Boudwin’s popularity and support for Tristram and intends murder.','he thought to slay him'],
    ],'This is response to news, not Mark sharing the shore battle. Boudwin is still alive despite the planned killing.'),
    scene('The false invitation to Boudwin and his family','mark-boudwin-family-invitation',[
      ['mark','Summons Boudwin, Anglides and their child intending both father’s and son’s deaths.','to slay the child as well as his father'],
    ],'The invitation is deceptive. The narrator’s immediate death summary anticipates the explicit murder below; do not record two deaths or kill the child.'),
    scene('The dinner and Mark’s accusation','mark-boudwin-dinner-audience',[
      ['boudwin','Comes with his wife and explains why urgent defense precluded sending for Mark.','had destroyed my country'],
      ['anglides','Accompanies Boudwin to the apparently friendly meal.','with his wife Anglides'],
      ['mark','Welcomes them falsely, then accuses his brother of taking his honour.','I had had the honour and not you'],
    ],'The child was requested with the family and is later threatened, but precise silent placement at the post-dinner audience needs final cast review.'),
    scene('Mark kills Boudwin with a dagger','mark-boudwin-dinner-audience',[
      ['mark','Stabs his brother through the heart.','struck him to the heart with a dagger'],
      ['boudwin','Dies without speaking another word.','never after spake word'],
    ],'The killing weapon is explicitly a dagger, distinct from Mark’s later drawn sword while searching chambers. Anglides witnesses the act as next stated.'),
    scene('Anglides’ grief and the burial','boudwin-murder-burial-aftermath',[
      ['anglides','Mourns and swoons after seeing her husband killed.','slain afore her face'],
    ],'Boudwin’s body is stripped and taken for burial. No named grave or officiant is supplied; his corpse must remain distinct from an active cast member.'),
    scene('The bloodied garments kept','anglides-boudwin-garments-custody',[
      ['anglides','Secretly takes and keeps Boudwin’s bloody doublet and shirt.','her husband’s doublet and his shirt'],
      ['tristram','Mourns the beloved prince.','great dole made Sir Tristram'],
      ['dinas-seneschal','Shares the mourning.','Sir Dinas'],
      ['fergus','Is named among the grieving knights.','Sir Fergus'],
    ],'The garments become persistent evidence in Anglides’s custody. The span groups secret retrieval with wider mourning; do not imply the knights witness her concealment.'),
    scene('Isoud’s warning and the flight with Alisander','anglides-alisander-cornwall-flight',[
      ['isoud-ireland','Sends a warning that the child will be killed unless they flee.','bad her avoid lightly'],
      ['anglides','Takes horse and child and escapes with poor supporters.','her horse and her child'],
      ['alisander-orphelin','Is named as the threatened son who escapes alive.','Alisander le Orphelin'],
    ],'Isoud communicates from elsewhere; she is not said to ride in the escape party. The child survives Mark’s intention.'),
  ]},
  {book:10,chapter:33,scenes:[
    scene('Mark searches the chambers and sends Sadok','mark-anglides-chamber-search',[
      ['mark','Searches armed with a sword and orders Sadok to retrieve the fugitives on pain of death.','from chamber to chamber'],
      ['sadok','Accepts the forced pursuit mission and departs.','rode after Anglides'],
    ],'Anglides and Alisander have already escaped. The new sword in Mark’s hand is not automatically the murder dagger.'),
    scene('Sadok overtakes Anglides','sadok-anglides-ten-mile-road',[
      ['sadok','Overtakes the fugitives within ten miles and demands their return.','within ten mile'],
      ['anglides','Pleads that returning would kill her son and herself.','what shall ye win by my son’s death'],
    ],'Alisander is with his mother, alive. Her prediction of death is not a new killing.'),
    scene('The promise to raise Alisander for vengeance','sadok-anglides-ten-mile-road',[
      ['sadok','Lets them escape if the son is raised to avenge Boudwin.','I suffer you to depart'],
      ['anglides','Promises to give her future knight the bloody garments and charge.','the bloody marks'],
    ],'The retained garments are still hers; transfer to Alisander remains future. Sadok parts peacefully rather than capturing or drowning the child.'),
    scene('Sadok falsely reports Alisander drowned','mark-sadok-false-drowning-report',[
      ['sadok','Returns and falsely claims he drowned the son.','he had drowned young Alisander'],
      ['mark','Is pleased by the false report.','King Mark was full glad'],
    ],'The adverb faithfully describes his presentation, not objective truth: the preceding escape proves the drowning claim false. Alisander remains alive offstage.'),
    scene('The journey out of Cornwall to Magouns','anglides-magouns-arundel-arrival',[
      ['anglides','Travels with little rest until reaching Magouns, identified as Arundel in Sussex.','now it is called Arundel'],
    ],'Alisander remains her travelling child. Preserve the narrated southward/seaside itinerary without fabricating modern exact coordinates or rewriting its direction.'),
    scene('Bellangere recognizes Anglides’ inheritance','magouns-arundel-castle',[
      ['bellangere-arundel','Welcomes Anglides and recognizes her inherited ownership.','hers by right inheritance'],
      ['anglides','Receives refuge in her own inherited castle.','welcome to her own castle'],
    ],'Bellangere’s wife is Anglides’s near cousin but is not given a direct action in this exchange. Keep this Bellangere separate from similarly named Round Table knights pending evidence.'),
    scene('Alisander grows strong at Arundel','magouns-arundel-years',[
      ['anglides','Raises her son through years and winters.','endured years and winters'],
      ['alisander-orphelin','Grows exceptionally strong.','Alisander was big and strong'],
    ],'This is a long interval in the Alisander story. Do not silently advance every parallel Arthurian thread by a calculated number of years or invent an exact age.'),
  ]},
  {book:10,chapter:34,scenes:[
    scene('Bellangere proposes Alisander’s knighting','arundel-alisander-knighting-plan',[
      ['bellangere-arundel','Says the strong young man is ready for knighthood.','time my lord Alisander were made knight'],
      ['anglides','Agrees but foresees a grave charge for her son.','the most charge'],
    ],'Alisander is discussed, not yet knighted. Bellangere is the constable arranging the event, not automatically the eventual dubbing knight.'),
    scene('Lady Day in Lent appointed','arundel-alisander-knighting-plan',[
      ['anglides','Approves Lady Day in Lent and asks preparations.','Be it so, said Anglides'],
    ],'The feast date is given without a calendar year. The preceding constable remains the other planning speaker; do not invent a modern exact date.'),
    scene('Alisander receives the promised day','arundel-alisander-knighting-news',[
      ['bellangere-arundel','Tells Alisander the scheduled day.','the constable to Alisander'],
      ['alisander-orphelin','Receives the news joyfully.','the best tidings that ever came to me'],
    ],'This communication precedes the ceremony. His future knighthood is not active yet.'),
    scene('The twenty companions selected','arundel-twenty-knighting-companions',[
      ['bellangere-arundel','Selects twenty well-born young men to be knighted with Alisander.','ordained twenty'],
    ],'The companions are unnamed; twenty plus Alisander gives twenty-one planned recipients. The source supplies no personal biographies.'),
    scene('Anglides approaches at the offering of the mass','arundel-knighting-mass',[
      ['alisander-orphelin','Is knighted with twenty companions that day.','Alisander and his twenty fellows were made knights'],
      ['anglides','Addresses her newly knighted son at the mass offering.','upon my blessing'],
    ],'The officiant and dubbing agent are not named. The twenty companions are physical ceremonial attendees needing final collective cast completion.'),
    scene('The bloodied clothes shown to Alisander','arundel-knighting-mass',[
      ['anglides','Produces the old bloodstained doublet and shirt.','old blood'],
      ['alisander-orphelin','Recoils, turns pale and asks their meaning.','waxed pale'],
    ],'These are Boudwin’s preserved garments, not newly bloodied clothes or wounds on Alisander. Their custody has remained with his mother.'),
    scene('Anglides recounts Boudwin’s murder','arundel-knighting-mass',[
      ['anglides','Identifies the garments and recounts Mark’s dagger murder she witnessed.','afore mine own eyen'],
    ],'Alisander hears the explanation. Boudwin and Mark are past actors in her testimony, not present ceremony participants. The explicit charge follows next chapter.'),
  ]},
  {book:10,chapter:35,scenes:[
    scene('The charge of vengeance and Alisander’s promise','arundel-knighting-mass',[
      ['anglides','Charges her son to avenge Boudwin, then swoons.','revenged upon King Mark'],
      ['alisander-orphelin','Supports his mother and promises vengeance when able.','took her up in his arms'],
    ],'This directly continues the garment testimony. The oath does not kill Mark or establish an immediate journey.'),
    scene('Alisander equipped and the twenty companions unhorsed','arundel-post-knighting-jousts',[
      ['bellangere-arundel','Arranges Alisander’s horse and armour with Anglides’s advice.','well horsed and harnessed'],
      ['alisander-orphelin','Unhorses all twenty newly knighted companions.','overthrew all those twenty'],
    ],'The twenty survive as defeated jousters, including the later informant. No death is specified.'),
    scene('The informant reports Alisander alive','mark-alisander-survival-report',[
      ['alisander-knighting-informant','Travels to Mark and reports the knighting and revenge charge.','one of those knights departed'],
      ['mark','Learns his supposed dead nephew lives and fears betrayal.','I weened that young traitor had been dead'],
    ],'This corrects Mark’s belief from Sadok’s false drowning report. Alisander is not physically brought before him.'),
    scene('Mark seeks to kill Sadok','mark-sadok-chamber-search',[
      ['mark','Draws a sword and searches the chambers to kill Sadok.','sought Sir Sadok from chamber to chamber'],
    ],'The intent and search precede the confrontation. No successful wound is narrated.'),
    scene('Sadok defies Mark and admits saving Alisander','mark-sadok-chamber-confrontation',[
      ['sadok','Admits rescuing Alisander, condemns Boudwin’s murder and warns Mark.','I saved Alisander his life'],
      ['mark','Denounces the defiance as treason.','a traitor say so afore me'],
    ],'Mark now has direct confirmation of the rescue. Sadok’s wish for future vengeance is not an accomplished attack on the king.'),
    scene('Sadok kills the four attackers and escapes','mark-sadok-chamber-escape',[
      ['sadok','Kills four attacking knights, collects horse and armour and rides away.','Sir Sadok slew them all'],
      ['mark','Witnesses the deaths and remains intent on destroying both fugitives.','in King Mark’s presence'],
    ],'The four unnamed deaths are explicit. Tristram, Dinas and Fergus are said to bear Sadok no ill will, which does not by itself establish each man physically witnessing this chamber fight.'),
    scene('Tristram sends counsel to seek Arthur and Launcelot','tristram-alisander-counsel-letter',[
      ['tristram','Sends Alisander a letter directing him to Arthur and Launcelot.','he sent him a letter'],
      ['alisander-orphelin','Intends to follow the received cousin’s advice.','do after his commandment'],
    ],'Writer and recipient are separated. Arthur and Launcelot are intended patrons, not participants in the letter’s dispatch or receipt.'),
    scene('The informant rewarded with promised lands','mark-alisander-informant-audience',[
      ['mark','Offers double lands if the informer remains in Cornwall.','double as much lands'],
      ['alisander-knighting-informant','Says he cannot safely return to his own country.','in my own country I dare not come'],
    ],'The land grant is promised, not recorded as surveyed or transferred. His country of origin is not specified.'),
    scene('Sadok kills the informant','sadok-informant-killing-road',[
      ['sadok','Meets and kills the informer soon afterward.','Sir Sadok met with that false knight, and slew him'],
      ['alisander-knighting-informant','Dies at Sadok’s hands.','slew him'],
      ['mark','Becomes furious at news of the death.','wroth out of measure'],
    ],'The king’s reaction is offstage news, not evidence he stood at the killing. Final endpoint review must separate reaction from encounter.'),
    scene('The letters seeking Alisander’s capture or death','mark-enchantress-murder-letters',[
      ['mark','Requests Morgan and North Wales’s queen to deploy enchantresses and dangerous knights against Alisander.','either he should be taken or slain'],
    ],'Morgan, the North Wales queen, Malgrin and Breuse are intended agents in letters. The commission does not itself put them together or complete the capture.'),
  ]},
  {book:10,chapter:36,scenes:[
    scene('The bloodied shirt carried on the road to London','alisander-london-departure',[
      ['anglides','Gives Alisander his father’s bloody shirt at departure.','his mother took with him his father’s bloody shirt'],
      ['alisander-orphelin','Takes the shirt and intends London to find Launcelot.','purposed to ride to London'],
    ],'The shirt now transfers from mother to son. Lifelong carrying is proleptic, not current death; the doublet’s simultaneous transfer is not explicitly repeated.'),
    scene('The victory at Carados’ tournament','alisander-carados-coastal-tournament',[
      ['alisander-orphelin','Takes a wrong coastal route and wins Carados’s tournament.','rode wrong'],
      ['carados-alisander-tournament-king','Is unhorsed with twenty of his knights.','smote down King Carados'],
      ['safere','Also falls to Alisander and is identified as Palomides’s brother.','also Sir Safere'],
    ],'King Carados’s identity needs comparison with the Scottish king; no qualifier is supplied here. The twenty, king and Safere are not named dead.'),
    scene('The maiden reports the jousts to Morgan','alisander-tournament-report-morgan',[
      ['alisander-tournament-report-maiden','Observes the jousts and reports the young knight’s prowess.','All this saw a damosel'],
      ['morgan','Says she wishes to see him.','I would fain see'],
    ],'The observed defeated knights swear not to wear armour for a year and a day. Narration compresses observation and report; do not place Morgan physically at every earlier joust.'),
    scene('The four defeated knights come to Morgan’s pavilion','morgan-alisander-road-pavilion',[
      ['morgan','Rides and rests in her pavilion.','rested her in her pavilion'],
      ['elias-gomeret','Arrives armed and names himself.','Elias de Gomeret'],
      ['cari-gomeret','Is the other armed visitor.','Cari de Gomeret'],
      ['guy-camiliard','Arrives unarmed as Guenever’s cousin.','Guy'],
      ['garaunt-camiliard','Is the second unarmed Camiliard cousin.','Garaunt'],
    ],'Elias de Gomeret is distinct from the dead Sessoin commander. Their different armed states must be individual, not flattened into one party status.'),
    scene('The young knight’s prowess reported','morgan-alisander-road-pavilion',[
      ['morgan','Predicts she will meet the formidable young knight.','I shall meet that knight'],
    ],'All four visitors recount defeat before a castle and the castle maiden’s account of recent knighthood. Their comparisons to Tristram, Launcelot and Lamorak do not identify any of those men as present.'),
    scene('The maiden asks Alisander to confront Malgrin','alisander-malgrin-maiden-castle',[
      ['malgrin-castle-maiden','Asks Alisander to fight the oppressive neighbour preventing her marriage.','His name is Malgrin'],
      ['alisander-orphelin','Promises to risk himself if Malgrin comes while he is there.','my poor body for your sake'],
    ],'This returns to the castle after the four visitors’ defeat. Do not automatically merge the castle maiden with Morgan’s earlier reporting maiden without a documented identity decision.'),
    scene('Malgrin summoned and unhorsed','alisander-malgrin-castle-field',[
      ['malgrin-castle-maiden','Sends for Malgrin, who is at her command.','she sent for him'],
      ['malgrin','Breaks his spear and falls in the joust.','Malgrin brised his spear'],
      ['alisander-orphelin','Unhorses the challenger.','bare him quite from his saddle'],
    ],'Malgrin is alive after the fall. His readiness to answer her summons coexists with her report of oppression; preserve both.'),
    scene('The challenge to fight on foot','alisander-malgrin-castle-field',[
      ['malgrin','Rises with shield and sword and demands foot combat.','endure like a knight on foot'],
      ['alisander-orphelin','Dismounts and gives his horse to his varlet.','betook him to his varlet'],
    ],'The varlet holds the horse rather than losing it; he later returns with it after the fight.'),
    scene('The three-hour battle and Morgan’s arrival','alisander-malgrin-castle-field',[
      ['alisander-orphelin','Fights Malgrin for three hours without a clear advantage.','the space of three hours'],
      ['malgrin','Shares the prolonged even fight.','which was the better knight'],
      ['morgan','Arrives and watches beside the castle maiden.','came Morgan le Fay'],
      ['malgrin-castle-maiden','Watches the battle with Morgan.','they beheld the battle'],
    ],'The boars are a simile. Morgan’s arrival is explicit here, later than her pavilion discussion.'),
    scene('Alisander’s wounds and the veteran’s skill','alisander-malgrin-castle-field',[
      ['malgrin','Uses veteran foot-fighting skill and waits for chances to kill.','an old roted knight'],
      ['alisander-orphelin','Fights wildly and bleeds heavily under repeated wounds.','fought wildly, and not wittily'],
    ],'Both sometimes fall in shield clashes. The boar and ram comparisons are figurative; weakness is not a completed death.'),
    scene('Malgrin confesses his killings','alisander-malgrin-castle-field',[
      ['malgrin','Asks a pause and admits twenty killings in two stated groups.','I have slain ten good knights'],
      ['alisander-orphelin','Withholds his name and demands Malgrin’s explanation.','I will not'],
    ],'The twenty victims are reported past and unnamed. A confession here is spoken admission, not necessarily sacramental absolution.'),
    scene('Alisander refuses to spare Malgrin','alisander-malgrin-castle-field',[
      ['alisander-orphelin','Condemns the confession and vows one must die.','either thou shalt slay me or else I shall slay thee'],
    ],'Malgrin remains the direct opponent. The declared refusal of mercy precedes the explicit killing.'),
    scene('Malgrin beheaded','alisander-malgrin-castle-field',[
      ['alisander-orphelin','Throws Malgrin down, removes his helm and beheads him.','smote off his head'],
      ['malgrin','Dies by beheading after the foot battle.','raced off his helm'],
    ],'This is actual death, distinct from the first unhorsing. Morgan and the maiden continue watching unless later movement is supplied.'),
    scene('The wounded Alisander unable to mount','alisander-malgrin-castle-field',[
      ['alisander-orphelin','Calls for his horse and attempts to mount despite severe wounds.','would have mounted'],
      ['alisander-malgrin-varlet','Brings the retained mount.','brought him his horse'],
    ],'The attempt does not prove he can ride; the next span explicitly requires a litter.'),
    scene('Alisander carried into the castle with sixteen wounds','malgrin-maiden-castle-sickroom',[
      ['alisander-orphelin','Is carried by horse litter with sixteen major wounds, one potentially fatal.','sixteen great wounds'],
    ],'The source says “she” put him in the litter without securely naming which watching woman in this span; retain that agent uncertainty. He cannot stand and has not died.'),
  ]},
  {book:10,chapter:37,scenes:[
    scene('Morgan’s harmful ointment and the later relief','malgrin-maiden-castle-sickroom',[
      ['morgan','Applies an initially harmful ointment, then relieving ointments next morning.','put other ointments upon him'],
      ['alisander-orphelin','Complains of pain before the second treatment relieves it.','out of his pain'],
    ],'The first treatment threatens death but he survives. Relief from pain is not yet the later full healing.'),
    scene('The maiden asks Morgan to arrange a marriage','malgrin-maiden-castle-sickroom',[
      ['malgrin-castle-maiden','Asks Morgan to secure marriage to the knight who won her.','this knight might wed me'],
      ['morgan','Offers to speak to him.','what I shall say'],
    ],'The maiden’s request is not an accepted proposal or completed marriage.'),
    scene('Morgan counsels refusal','malgrin-maiden-castle-sickroom',[
      ['morgan','Privately urges Alisander to refuse the maiden.','she is not for you'],
    ],'Alisander is the addressee. The maiden is discussed in her absence; do not grant her knowledge of this contrary advice.'),
    scene('Alisander declines the maiden’s proposal','malgrin-maiden-castle-sickroom',[
      ['malgrin-castle-maiden','Asks Alisander to marry her.','desired of him marriage'],
      ['alisander-orphelin','Politely refuses marriage in this country for now.','as yet I cast me not to marry'],
    ],'His refusal is explicit and comes after Morgan’s counsel. It does not establish a vow never to marry anyone.'),
    scene('The marriage to Gerine le Grose arranged','malgrin-maiden-castle-marriage',[
      ['malgrin-castle-maiden','Requests marriage to her longtime loving friend instead.','a knight of this country'],
      ['alisander-orphelin','Consents and arranges their union.','I will assent thereto'],
      ['gerine-le-grose','Is summoned and married to the maiden.','his name was Gerine le Grose'],
    ],'Handfasting and wedding are stated. The compressed “he” does not identify a priest or require Alisander personally to perform a clerical rite.'),
    scene('The sleeping drink and the journey to La Beale Regard','morgan-la-beale-regard-litter-route',[
      ['morgan','Gives a sleeping drink and transports Alisander by litter to her castle.','three days and three nights'],
      ['alisander-orphelin','Sleeps throughout the three-day-and-night transfer.','he waked never'],
    ],'This is enforced drugged sleep, not death or voluntary mounted travel. La Beale Regard is explicitly named as the destination.'),
    scene('The year-and-day promise made for healing','la-beale-regard-healing-oath',[
      ['morgan','Offers prompt healing in exchange for remaining within the castle compass for a year and day.','not pass the compass of this castle'],
      ['alisander-orphelin','Assents and is soon fully healed.','then was he soon whole'],
    ],'Full healing is explicit here. The year-and-day restriction is an oath beginning now, not elapsed time; its exact geographic compass matters in the following escape.'),
    scene('The healed knight regrets his confinement','la-beale-regard-alisander-bedchamber',[
      ['alisander-orphelin','Regrets the oath because it delays revenge on Mark.','repented him of his oath'],
    ],'He is physically healed but constrained by his promise; regret does not automatically void it.'),
    scene('The rightful heiress finds Alisander','la-beale-regard-alisander-bedchamber',[
      ['la-beale-regard-heiress','Enters her inherited castle and finds the sad knight.','should have been hers by true inheritance'],
      ['alisander-orphelin','Lies on his bed in sorrow.','passing heavy and all sad'],
    ],'The heiress is cousin to Morgan and the Earl of Pase. She is distinct from the newly married castle maiden; her personal name is not given yet.'),
  ]},
  {book:10,chapter:38,scenes:[
    scene('The heiress explains Morgan’s purpose','la-beale-regard-alisander-bedchamber',[
      ['la-beale-regard-heiress','Warns that Morgan intends to keep him for sexual pleasure.','to do her pleasure with you'],
      ['alisander-orphelin','Rejects that prospect in emphatic terms.','I had liefer cut away my hangers'],
    ],'The intended coercion is the heiress’s report, not a completed sexual act by Morgan. Alisander’s threatened self-mutilation is rhetorical, not an inflicted injury.'),
    scene('The offer of release and love','la-beale-regard-alisander-bedchamber',[
      ['la-beale-regard-heiress','Offers honourable release in exchange for love and following her advice.','make your deliverance with your worship'],
      ['alisander-orphelin','Promises love if shown the means.','ye shall have my love'],
    ],'This consensual bargain is distinct from Morgan’s reported coercive purpose. No escape has yet happened.'),
    scene('The plan to ask the Earl of Pase to burn the castle','la-beale-regard-alisander-bedchamber',[
      ['la-beale-regard-heiress','Plans to call her uncle to burn the castle and prepare a postern escape with equipment.','a privy postern'],
      ['alisander-orphelin','Approves the proposed means.','Ye say well'],
    ],'The earl is now explicitly her uncle, refining the earlier cousin wording. He remains absent until the appointed attack.'),
    scene('The promise kept within the castle’s bounds','la-beale-regard-alisander-bedchamber',[
      ['la-beale-regard-heiress','Explains that remaining on the site preserves the year-and-day oath.','keep the room of this castle'],
      ['alisander-orphelin','Accepts the interpretation.','ye say sooth'],
    ],'The plan changes the building, not the oath’s spatial bounds. It does not simply dissolve his promise.'),
    scene('The lovers’ agreement and the letter to the earl','la-beale-regard-private-agreement',[
      ['alisander-orphelin','Kisses the heiress and shares consensual intimacy.','he kissed her'],
      ['la-beale-regard-heiress','Shares the affection and sends the destruction request to her uncle.','she sent unto her uncle'],
    ],'Her previous protection had restrained the earl. The message’s composition and delivery are compressed; no named courier is supplied.'),
    scene('The appointed day and the garden postern','la-beale-regard-garden-postern',[
      ['earl-pase','Sends a promised date for the destruction.','he sent her word again'],
      ['la-beale-regard-heiress','Shows Alisander the postern and the planned garden refuge.','flee into a garden'],
      ['alisander-orphelin','Is directed to his waiting horse and armour.','his armour and his horse'],
    ],'The earl remains an absent correspondent before his arrival. His earlier preparations are not a physical meeting inside the castle.'),
    scene('The castle destroyed by fire','la-beale-regard-burning-and-garden',[
      ['earl-pase','Arrives with four hundred knights and burns the castle completely.','four hundred knights'],
      ['alisander-orphelin','Stays in the garden throughout the burning.','he abode in the garden'],
    ],'The attack group and garden refuge have different endpoints. The source supplies no casualties or Morgan’s presence during the destruction; do not kill her or the inhabitants by inference.'),
    scene('Alisander declares the defence of the ruined site','la-beale-regard-ruined-ground',[
      ['alisander-orphelin','Proclaims defense of the castle ground for a year and day.','keep that piece of earth'],
    ],'The ruined site remains the oath’s place. The proclamation does not restore the castle building or establish the exact elapsed part of the original term.'),
    scene('Ansirus and Alice la Beale Pilgrim introduced','narrative-commentary',[],
      'Genealogical introduction names Duke Ansirus, his recurring Jerusalem pilgrimage and daughter Alice. Her epithet derives from his travel; no present pilgrimage or physical journey by Alice is narrated here.'),
    scene('Alice announces her marriage prize at court','arthur-alice-challenge-announcement',[
      ['alice-beale-pilgrim','Offers herself and her lands to whoever defeats the site defender.','shall have me and all my lands'],
    ],'Many court knights hear, then announcements spread through towns and castles. Alisander is the absent challenge target; the offer is not an accomplished marriage or land transfer.'),
    scene('Alice’s pavilion and Sagramore’s fall','la-beale-regard-alice-pavilion-field',[
      ['alice-beale-pilgrim','Sets her pavilion beside the defended ground.','dressed her pavilion'],
      ['sagramore','Challenges, breaks his spear and falls.','Sagramore le Desirous brised his spear'],
      ['alisander-orphelin','Unhorses the challenger.','he avoided his saddle'],
    ],'Sagramore survives the fall; Alice’s nearby pavilion establishes her as a witness rather than an absent advertised prize.'),
    scene('Alice takes the bridle and asks to see Alisander’s face','la-beale-regard-alice-pavilion-field',[
      ['alice-beale-pilgrim','Takes his horse’s bridle, sees his unhelmed face and declares exclusive love.','took Sir Alisander by the bridle'],
      ['alisander-orphelin','Removes his helm and asks to see her face.','Then show me your visage'],
    ],'She admires the rider before their names are exchanged. Her holding the bridle is temporary control, not ownership transfer of the horse.'),
  ]},
  {book:10,chapter:39,scenes:[
    scene('Alice and Alisander exchange names and pledges','la-beale-regard-alice-pavilion-field',[
      ['alice-beale-pilgrim','Unveils her face and gives her name.','Alice la Beale Pilgrim'],
      ['alisander-orphelin','Declares exclusive devotion and names himself.','Alisander le Orphelin'],
    ],'Lineage disclosure is deferred. His new exclusive pledge follows the earlier intimacy with the heiress; preserve both without silently merging the two women.'),
    scene('Harsouse unhorsed','la-beale-regard-challenge-ground',[
      ['harsouse-berbuse','Asks a joust and falls at the first encounter.','Harsouse le Berbuse'],
      ['alisander-orphelin','Throws Harsouse over his horse’s croup.','at the first'],
    ],'No death or explicit wound is supplied. Alice remains a nearby observer from their interrupted conversation.'),
    scene('Hewgon defeated on horse and foot','la-beale-regard-challenge-ground',[
      ['hewgon','Falls, challenges on foot and yields under threat of death.','had he not yielded him'],
      ['alisander-orphelin','Wins the foot fight in three strokes and spares the yielding man.','with three strokes'],
    ],'The threatened killing is prevented by surrender. Hewgon is distinct from Hew de la Montaine unless further source evidence links them.'),
    scene('The oath to lay aside armour','la-beale-regard-challenge-ground',[
      ['alisander-orphelin','Makes both defeated knights swear off armour for a year and day.','both those knights'],
    ],'Harsouse and Hewgon are living oath takers. The restriction is temporary future conduct, not present death or permanent renunciation of knighthood.'),
    scene('The rescuer recounts the escape to Alice','la-beale-regard-alice-pavilion',[
      ['la-beale-regard-heiress','Playfully tells Alice how she freed the knight.','she got him out of prison'],
      ['alice-beale-pilgrim','Says he owes much to the rescuer.','much beholding to this maiden'],
      ['alisander-orphelin','Rests and acknowledges the debt.','That is truth'],
    ],'This explicitly places both women together and proves they are distinct. Their shared presence should not be erased to simplify the romance.'),
    scene('The lovers exchange their lineage','la-beale-regard-alice-pavilion',[
      ['alice-beale-pilgrim','Identifies her descent from King Ban’s blood.','the blood of King Ban'],
      ['alisander-orphelin','Recalls his mother’s account of royal paternity and kinship with Tristram.','nigh cousin unto Sir Tristram'],
    ],'Ban, Launcelot, Anglides and Tristram are absent genealogical referents. No newly named father replaces Boudwin.'),
    scene('Vains, Harvis and Perin unhorsed with one spear','la-beale-regard-challenge-ground',[
      ['vains','Arrives and falls in the three-man challenge.','Vains'],
      ['harvis-marches','Is unhorsed beside the other two.','Harvis de les Marches'],
      ['perin-montaine','Falls and declines foot combat with his companions.','Perin de la Montaine'],
      ['alisander-orphelin','Throws all three with one spear and imposes an armour oath.','smote them down all three'],
    ],'This oath says a twelvemonth, omitting the additional day used elsewhere. Preserve that wording without silently extending the promise.'),
    scene('Alisander lost in contemplation of Alice','la-beale-regard-alice-pavilion',[
      ['alisander-orphelin','Becomes oblivious to his own posture while gazing at Alice.','he wist not whether'],
      ['alice-beale-pilgrim','Is the object of his absorbed gaze.','his lady Alice'],
    ],'The source places him at the pavilion and immediately gives horse-bridle movement next. Do not force a precise dismount/remount sequence into this deliberately oblivious description.'),
    scene('Mordred tries to lead Alisander from the appointed ground','la-beale-regard-oath-boundary',[
      ['mordred','Takes the horse’s bridle and tries to lead the entranced knight out to shame him.','led him here and there'],
      ['alisander-orphelin','Is led while distracted by Alice.','assotted upon his lady'],
    ],'The goal is breach of the spatial oath, not a completed departure beyond the boundary.'),
    scene('The rescuer arms herself and strikes Alisander awake','la-beale-regard-oath-boundary',[
      ['la-beale-regard-heiress','Arms, mounts and strikes Alisander hard to wake his awareness.','she let arm her'],
      ['alisander-orphelin','Receives the helmet blow that breaks his trance.','fire flew out of his eyen'],
    ],'The source’s “his horse” gives uncertain mount allocation while he is being led; retain that ambiguity. The blow is her rescue intervention, not Mordred inflicting it or a supernatural eye fire.'),
    scene('Mordred escapes and the rescuer returns to the pavilion','la-beale-regard-alice-pavilion',[
      ['alisander-orphelin','Draws his sword, recognizes the attempted shame and regrets Mordred’s escape.','drew his sword'],
      ['mordred','Flees into the forest.','Mordred into the forest'],
      ['la-beale-regard-heiress','Escapes into the pavilion after the rescuing blow.','the damosel fled into the pavilion'],
      ['alice-beale-pilgrim','Laughs with Alisander over the maiden’s vigorous blow.','Alisander and Alice had good game'],
    ],'Split endpoints: Mordred is away in the forest, the others at the pavilion. No retaliation wound or death is narrated.'),
    scene('The remaining year of challenges','la-beale-regard-year-of-defense',[
      ['alisander-orphelin','Defends the site daily against many challengers without defeat.','within that twelvemonth'],
    ],'This is a compressed interval, not hundreds of individually named invented duels. The source explicitly declines exhaustive battle narration.'),
    scene('The journey to Benoye with Alice and the rescuer','alisander-alice-heiress-benoye',[
      ['alisander-orphelin','Leaves at the year’s end with Alice and the rescuer.','at the twelvemonth’s end'],
      ['alice-beale-pilgrim','Travels with her lover to Benoye.','with his lady, Alice'],
      ['la-beale-regard-heiress','Refuses to leave him and accompanies the pair.','would never go from him'],
    ],'The source here says year’s end after year-and-day language elsewhere; do not fabricate an exact extra-day itinerary. All three are alive in Benoye at this endpoint.'),
  ]},
  {book:10,chapter:40,scenes:[
    scene('The later fate of Alisander and his son recalled','narrative-commentary',[],
      'Future summary says Mark kills Alisander and Tristram treacherously, while Alisander and Alice’s son Bellengerus le Beuse later avenges his father. Do not apply either hero’s death to the parallel current court scenes or create the son as an already present adult.','prolepsis'),
    scene('The narrator closes Alisander’s tale','narrative-commentary',[],
      'Closing appraisal says Alisander never reaches Arthur’s court and imagines what might have followed under Launcelot’s guidance. It does not narrate an actual court admission or another death.'),
    scene('Galahalt proposes the Surluse tournament','arthur-galahalt-surluse-proposal',[
      ['galahault-surluse','Comes as the haut prince and asks leave for a Surluse tournament.','Sir Galahalt, the haut prince'],
      ['arthur','Receives the proposal from his territorial lord.','came to Arthur’s court'],
    ],'This explicit haut-prince identity is secure, unlike the earlier mountain host with only a similar name. The narrative resumes the court thread without imposing Alisander’s full elapsed years on every other participant.'),
    scene('Arthur remains behind and Guenever asks to attend','arthur-guenever-surluse-permission',[
      ['arthur','Authorizes the tournament but says he cannot attend.','I may not be there'],
      ['guenever','Asks and receives permission to attend under Galahalt’s protection.','give me leave'],
      ['galahault-surluse','Accepts responsibility for the queen and selected knights.','shall have you in governance'],
    ],'Arthur remains behind; his approval does not put him at the later tournament.'),
    scene('The queen’s knights chosen','guenever-surluse-company-order',[
      ['guenever','Orders Launcelot to prepare suitable knights.','she commanded Sir Launcelot'],
      ['launcelot','Receives the selection and preparation duty.','such knights as he thought best'],
    ],'No exhaustive named roster is supplied at this point. Do not populate every Round Table knight as her escort.'),
    scene('The eight-day tournament proclaimed','narrative-commentary',[],
      'Proclamations invite all challengers to eight days of jousting in Surluse against Galahalt and the queen’s knights. This broad announcement is not a single physical gathering of all towns and castles.'),
    scene('The gathering and Dinadan’s disguised arrival','surluse-tournament-opening',[
      ['dinadan','Arrives disguised and performs notable deeds at the opening.','Sir Dinadan disguised'],
    ],'Kings and nobles prepare and gather collectively. His disguise’s exact appearance is not specified here; reader naming must respect later recognition.'),
  ]},
  {book:10,chapter:41,scenes:[
    scene('Launcelot enters the first day in disguise','surluse-first-day-field',[
      ['guenever','Requests Launcelot’s participation.','request of Queen Guenever'],
      ['bagdemagus','Joins the queen’s request.','of King Bagdemagus'],
      ['launcelot','Enters disguised so few recognize him.','few folk knew him'],
    ],'The disguising gear is not described. Arthur remains absent under the earlier explicit plan.'),
    scene('Ector unhorsed after the second spear','surluse-first-day-field',[
      ['launcelot','Breaks a first spear and unhorses his brother with the second.','gat another spear'],
      ['ector-de-maris','Breaks his spear and falls in the second encounter.','his own brother'],
    ],'Two courses occur; no fatal injury is supplied. The narrator’s kinship does not prove Ector recognized the disguise.'),
    scene('Bleoberis struck from his saddle','surluse-first-day-field',[
      ['bleoberis','Strikes Launcelot hard, then falls under two answering blows.','he avoided his saddle'],
      ['launcelot','Recovers from the buffet and rides into the press after defeating Bleoberis.','thrust forth to the thickest'],
    ],'Disorientation is temporary. Neither named knight dies.'),
    scene('Northgalis unhorsed and restored','surluse-first-day-field',[
      ['north-wales-king','Breaks a spear on Launcelot, falls to his sword and remounts.','the king was horsed again'],
      ['launcelot','Unhorses the opposing king with a helmet blow.','with his sword'],
    ],'Ector and Bleoberis are explicitly on the North Wales side. The new horse is unnamed and does not imply the previous mount died.'),
    scene('Launcelot turns the press for Surluse','surluse-first-day-field',[
      ['launcelot','Charges into the stronger enemy press, throwing knights and removing helms.','raced off their helms'],
      ['bagdemagus','Has a party fighting against North Wales.','King Bagdemagus’'],
    ],'The collective melee has no enumerated deaths. Final cast must preserve both parties without treating every unhelmeted rider as dead.'),
    scene('Meliagaunce asks for Launcelot’s horse to be killed','surluse-first-day-field',[
      ['meliagrance','Recognizes Launcelot, assumes the disguise concerns himself and commissions an attack on the mount.','to slay Sir Launcelot’s horse'],
    ],'His interpretation of motive is personal knowledge, not a confirmed narrator explanation. The horse-killing is requested, not completed.'),
    scene('Bagdemagus sends Sauseise against his son','surluse-first-day-field',[
      ['bagdemagus','Asks Sauseise to beat Meliagaunce out of the field.','my son Meliagaunce'],
      ['sauseise','Receives the king’s request.','a knight that hight Sauseise'],
    ],'The instruction seeks defeat, not explicitly death. Meliagaunce is the absent target of this spoken request before the encounter.'),
    scene('Meliagaunce rescued from Sauseise','surluse-first-day-field',[
      ['sauseise','Shares a mutual fall and nearly wins the foot fight.','had won Sir Meliagaunce'],
      ['meliagrance','Falls and is saved from defeat by intervention.','had there not come rescues'],
    ],'The rescuers are unnamed. No completed surrender, capture or death is stated.'),
    scene('The first day closes and the landless maiden appeals','surluse-first-night-feast',[
      ['galahault-surluse','Ends the day’s combat and receives a land grievance.','the haut prince blew to lodging'],
      ['goneries-land-claim-maiden','Accuses Goneries of withholding all her lands.','withheld her all her lands'],
    ],'The knights unarm and feast. The legal claim is a complaint awaiting trial, not a new map ownership assignment already adjudicated.'),
    scene('Goneries casts his glove','surluse-first-night-feast',[
      ['goneries','Appears and casts a glove challenging a champion.','cast his glove'],
      ['goneries-land-claim-maiden','Takes the glove sadly without a defender.','took up the glove'],
    ],'Goneries is physically present, unlike earlier merely reported land-holding. The glove becomes the challenge token in the maiden’s custody.'),
    scene('The maiden directed to Palomides’ hermitage','surluse-palomides-hermitage-direction',[
      ['palomides-hermitage-referral-varlet','Directs the maiden to the nearby Questing Beast follower.','lieth here beside in an hermitage'],
      ['goneries-land-claim-maiden','Welcomes the advice.','Full fain'],
    ],'Palomides is reported at the hermitage, not yet in the feast hall. The varlet’s certainty of acceptance is a prediction.'),
    scene('Palomides accepts the maiden’s cause','palomides-hermitage-to-surluse',[
      ['goneries-land-claim-maiden','Finds Palomides, requests aid and obtains the prince’s permission.','ask leave for her knight'],
      ['palomides','Arms and accompanies her.','he armed him and rode with her'],
      ['galahault-surluse','Permits the combat.','I will well'],
    ],'The span travels from hermitage to the prince. Palomides’s earlier wound is not explicitly cleared, but active arming and travel are now narrated.'),
    scene('Goneries defeated and beheaded','surluse-goneries-duel-field',[
      ['palomides','Breaks a spear in the joust, throws Goneries with his sword and beheads him.','smote off his head'],
      ['goneries','Dies after the sword defeat.','smote Sir Goneries down'],
    ],'This is an actual killing after the land dispute, not a nonfatal tournament fall. The source does not separately describe a deed transferring the lands.'),
    scene('The maiden’s love and the new beast-emblazoned disguise','surluse-palomides-supper-disguise',[
      ['goneries-land-claim-maiden','Loves Palomides as paramour while the narrator also calls her his kin.','she was of his kin'],
      ['palomides','Adopts the Questing Beast on shield and trappings after supper.','in all his trappings'],
    ],'Retain both love and unspecified kinship without inventing a degree or merging her with Isoud. The new shield appearance differs from earlier silver lions’ heads.'),
    scene('Palomides admitted with Launcelot excluded from his opponents','surluse-palomides-tournament-terms',[
      ['palomides','Requests entry while fearing Launcelot.','adoubted of Sir Launcelot'],
      ['galahault-surluse','Admits him, excludes Launcelot from the match and proclaims the maiden as prize.','Sir Launcelot should not joust with him'],
    ],'The terms are communicated through messages. Launcelot is an excluded potential opponent, not a combatant in this negotiation.'),
  ]},
  {book:10,chapter:42,scenes:[
    scene('The second day’s charge between Galahalt and Palomides','surluse-second-day-field',[
      ['palomides','Meets the prince and bends back without losing his stirrups.','he lost not his stirrups'],
      ['galahault-surluse','Meets him with a shattering spear stroke.','their spears all to shivered'],
    ],'This first course does not unhorse Palomides despite his displacement.'),
    scene('The sword stroke that kills Palomides’ horse','surluse-second-day-field',[
      ['galahault-surluse','Delivers a slipping helmet stroke that beheads Palomides’s horse.','smote off the head of the horse'],
      ['palomides','Is protected by his helmet but loses his mount.','the helm was so hard'],
    ],'The horse’s death is explicit; do not restore the same mount after this accident or record Palomides as beheaded.'),
    scene('Galahalt gives his own horse in amends','surluse-second-day-field',[
      ['galahault-surluse','Dismounts, apologizes and gifts his horse, then receives another.','take that horse of his gift'],
      ['palomides','Accepts the apology and mounts the gifted horse.','mounted upon that horse'],
    ],'Two mount changes are distinct: the prince’s gift to Palomides and the prince’s own fresh remount.'),
    scene('The claim to the maiden released','surluse-second-day-field',[
      ['galahault-surluse','Releases his claim to the maiden and resumes fighting.','I release to you that maiden'],
      ['palomides','Thanks the prince with himself and the maiden at his command.','at your commandment'],
    ],'The challenged prize arrangement ends courteously; no new wedding or physical handover of the woman is narrated.'),
    scene('Dinadan encounters the haut prince','surluse-second-day-field',[
      ['dinadan','Challenges expecting a wearier opponent and breaks his spear.','more weary than he was'],
      ['galahault-surluse','Meets Dinadan in a mutually spear-breaking course.','their spears brake'],
    ],'Dinadan remains unidentified to the prince during the encounter.'),
    scene('Dinadan requests an end to the encounter','surluse-second-day-field',[
      ['dinadan','After hard sword blows asks the prince to leave him for another opponent.','take another'],
      ['galahault-surluse','Grants the courteous request without recognizing him.','knew not Dinadan'],
    ],'No surrender or death is required for their separation.'),
    scene('Dinadan’s identity revealed and the pursuit declined','surluse-second-day-field',[
      ['galahault-surluse','Learns Dinadan’s name and pursues for another encounter.','Abide, Dinadan'],
      ['dinadan','Refuses to meet him again that day.','we meet no more together this day'],
    ],'An unnamed informant supplies the name. The prince regrets future mockery; the pursuit does not compel a second duel.'),
    scene('Meliagaunce struck in the throat','surluse-second-day-field',[
      ['galahault-surluse','Strikes Meliagaunce’s throat and unhorses another knight with the same spear.','with the same spear'],
      ['meliagrance','Receives the dangerous blow but does not have a confirmed broken neck.','an he had fallen his neck had broken'],
    ],'The neck-breaking is counterfactual; it must not become actual death. The other unhorsed knight is unnamed.'),
    scene('The pressure on Surluse','surluse-second-day-field',[
      ['galahault-surluse','Has many opponents while North Wales and strangers press his party.','ever much in hand'],
    ],'The collective attack threatens defeat but the field remains undecided.'),
    scene('Semound’s forty drive the attackers back','surluse-second-day-field',[
      ['semound-valiant','Arrives with forty knights and reverses the pressure.','Semound the Valiant'],
    ],'The forty are a source-supported group with no named individual roster here. Driving back does not prove all enemies die.'),
    scene('The second day ends','surluse-second-night-feast',[
      ['guenever','Orders the lodging signal with Launcelot.','Queen Guenever'],
      ['launcelot','Shares the order ending the day.','Sir Launcelot let blow'],
    ],'The knights unarm and prepare to feast. This is day two’s end, distinct from the later post-dinner judicial combat.'),
  ]},
  {book:10,chapter:43,scenes:[
    scene('Palomides and the maiden given lodging','surluse-palomides-maiden-lodging',[
      ['palomides','Unarms and asks lodging for himself and the maiden.','lodging for himself and the damosel'],
      ['galahault-surluse','Orders them accommodated.','commanded them to lodging'],
    ],'The maiden remains his companion, not the dead Goneries. The prince’s order and lodging destination are spatially distinct steps.'),
    scene('Archade appeals for his brother’s death','surluse-palomides-maiden-lodging',[
      ['archade','Arrives accusing Palomides over his brother Goneries’s death.','brother unto Goneries'],
      ['palomides','Agrees to answer subject to the prince’s permission.','I shall answer thee'],
    ],'The treason accusation is Archade’s claim, not an independently adjudicated fact. Goneries remains dead.'),
    scene('The combat appointed after dinner','surluse-archade-duel-appointment',[
      ['galahault-surluse','Orders dinner first and combat afterward.','as soon as ye have dined'],
    ],'Both disputants are the direct addressees. The timing is explicit; do not insert an unsupported additional tournament day.'),
    scene('The judges watch Archade unhorsed','surluse-archade-duel-field',[
      ['palomides','Unhorses Archade with a spear.','bare Archade on his spear'],
      ['archade','Falls over his horse’s tail.','over his horse’s tail'],
      ['guenever','Sits to watch the combat.','the queen'],
      ['galahault-surluse','Watches with the other two named observers.','the prince'],
      ['launcelot','Is seated among the observers.','Sir Launcelot'],
    ],'Both combatants arm and mount after dinner. The three observers are physically present, with no claim that Arthur attends.'),
    scene('Archade beheaded','surluse-archade-duel-field',[
      ['palomides','Dismounts, removes the fallen man’s helm and kills him.','smote off his head'],
      ['archade','Cannot rise and is beheaded.','might not arise'],
    ],'This is an execution of the disabled opponent, not a mutual mounted fall. The watching judges remain for final silent-cast continuity review.'),
    scene('Bagdemagus sends Meliagaunce away','surluse-post-archade-supper',[
      ['galahault-surluse','Goes to supper with Guenever.','the haut prince and Queen Guenever went'],
      ['guenever','Leaves the field for supper.','unto supper'],
      ['bagdemagus','Sends his son away to prevent a meeting with Launcelot.','sent away his son'],
      ['meliagrance','Is dismissed because of his concealed hatred of Launcelot.','he hated Sir Launcelot'],
    ],'Separate movements are compressed together. Launcelot is not said to know Meliagaunce’s hatred; the final pronoun should not be used to grant him that concealed knowledge.'),
  ]},
  {book:10,chapter:44,scenes:[
    scene('The third day opens with Bagdemagus and Marsil','surluse-third-day-field',[
      ['bagdemagus','Unhorses Marsil at the opening.','King Marsil had such a buffet'],
      ['marsil-pomitain','Falls in the first encounter.','King Marsil of Pomitain'],
    ],'Pomitain is the island granted by Galahalt. The grant is background, not a new land transfer during the joust.'),
    scene('Marsil’s knight unhorsed','surluse-third-day-field',[
      ['bagdemagus','Throws Marsil’s unnamed avenger with his horse.','horse and man'],
    ],'Marsil’s knight is a physical challenger but not named. No death is specified.'),
    scene('Pomitain and Northgalis join the press','surluse-third-day-field',[
      ['arrouse','Arrives with Breuse and a hundred Pomitain knights.','an earl that hight Arrouse'],
      ['breuse-pomitain-roster','Is named beside the earl in the opposing force.','Sir Breuse'],
      ['north-wales-king','Joins the force against Surluse.','the king of Northgalis was with them'],
      ['bagdemagus','Continues excelling in the melee.','ever he held on'],
    ],'This unqualified Breuse requires identity review before merging with Breuse Saunce Pité. Many falls under horses are not individually narrated deaths.'),
    scene('Bagdemagus unhorses Gaheris','surluse-third-day-field',[
      ['gaheris','Strikes repeatedly at Bagdemagus’s face and is unhorsed.','Gaheris, Gawaine’s brother'],
      ['bagdemagus','Throws Gaheris and his horse.','hurtled down Gaheris'],
    ],'Gaheris appears active after the earlier expulsion from court; no return or pardon is narrated here.'),
    scene('Blamore gravely hurt but later recovered','surluse-third-day-field',[
      ['palomides','Shares a mutual horse-and-rider fall with Blamore.','both their horses and knights fell'],
      ['blamore','Suffers a near neck break and heavy bleeding; later recovers under surgeons.','recovered well by good surgeons'],
    ],'The recovery is a forward summary and must not immediately clear the fresh injury at the fall. Almost broken is not a confirmed broken neck or death.'),
    scene('Elis unhorsed and Chaleins enters the battle','surluse-third-day-field',[
      ['chaleins-clarance','Arrives late and performs notably.','Duke Chaleins of Clarance'],
      ['elis-la-noire','Is unhorsed while under Chaleins’s command.','Elis la Noire'],
      ['bagdemagus','Throws Elis and eventually takes the day’s prize.','the prize was given that day'],
    ],'Palomides is named as another outstanding fighter in the comparative appraisal. No fatal injury to Elis is supplied.'),
    scene('Bagdemagus receives the prize and Dinadan jests','surluse-third-night-feast',[
      ['dinadan','Jests with the honoured king at the feast.','mocked and japed'],
      ['bagdemagus','Is the subject of Dinadan’s friendly teasing.','King Bagdemagus'],
    ],'The field has closed and combatants unarm. Collective laughter is not an additional named cast roster.'),
    scene('The four spears and the stranger’s challenge','surluse-lamorak-palomides-challenge',[
      ['lamorak-palomides-spear-varlet','Brings four spears and asks Palomides to take half for a private joust.','bearing four spears'],
      ['palomides','Accepts the unnamed knight’s challenge.','I will not fail him'],
      ['galahault-surluse','Orders Palomides to prepare on learning of the challenge.','make him ready'],
    ],'The challenger is Lamorak as later recognized. Four spears and repeated larger replacements should be retained without inventing an exact exhaustive equipment inventory.'),
    scene('The first two courses of the private joust','surluse-private-joust-scaffolds',[
      ['guenever','Sits on the judging scaffold.','Queen Guenever'],
      ['galahault-surluse','Judges beside the queen and Launcelot.','the haut prince'],
      ['launcelot','Watches as a judge.','to give the judgment'],
      ['palomides','Breaks spears in the first two courses.','either of them took a great spear'],
      ['lamorak','Meets Palomides as the unnamed stranger.','the strange knight'],
    ],'Neither falls in these two courses. Lamorak’s identity is still concealed from the judges.'),
    scene('Palomides falls and the stranger’s horse stumbles upon him','surluse-private-joust-field',[
      ['lamorak','Throws Palomides, then falls when his own horse stumbles.','horse stumbled'],
      ['palomides','Falls with his mount and is fallen upon by the other horse.','fell down upon Palomides'],
    ],'The two horse falls have different causes. Neither mount is explicitly killed.'),
    scene('The long sword fight stopped by Galahalt','surluse-private-joust-field',[
      ['lamorak','Drives Palomides back in the sword fight.','doubled his strokes'],
      ['palomides','Continues fighting until the halt.','lashed together wonderly sore'],
      ['galahault-surluse','Calls a halt.','cried: Ho'],
      ['launcelot','Praises the combat with the prince.','never two knights fight better'],
    ],'Guenever remains a judge. The prince’s halt prevents an assumed lethal conclusion; both go to lodging.'),
    scene('Lamorak recognized and welcomed','surluse-lamorak-unarming-welcome',[
      ['lamorak','Is recognized after unarming.','they knew it was'],
      ['launcelot','Receives him with exceptional affection.','made much of him'],
      ['guenever','Commends the newly recognized knight.','Queen Guenever commended him'],
    ],'Gawaine’s brothers are exceptions to the general welcome. The passage’s ranking of Launcelot’s love is a source statement, not a reason to rewrite earlier rankings.'),
    scene('Launcelot promises to spare Arthur’s kin in the jousts','surluse-guenever-launcelot-promise',[
      ['guenever','Asks Launcelot to avoid jousting Arthur’s blood.','none of the blood of my lord Arthur'],
      ['launcelot','Agrees for the present.','he promised he would not'],
    ],'The promise is time-qualified and applies to future jousts; it does not undo earlier falls or permanently forbid all later encounters.'),
  ]},
  {book:10,chapter:45,scenes:[
    scene('The fourth day and Safere’s family tidings','surluse-fourth-day-field',[
      ['hundred-knights-king','Enters the fourth day’s field.','king with the hundred knights'],
      ['north-wales-king','Is represented with the North Welsh force.','all they of Northgalis'],
      ['chaleins-clarance','Returns with the opposing leaders.','Duke Chaleins of Clarance'],
      ['marsil-pomitain','Is active after his earlier fall.','King Marsil of Pomitain'],
      ['safere','Brings Palomides family news and a claim of killing an earl in open battle.','I slew him in plain battle'],
      ['palomides','Receives his brother’s tidings.','told him tidings of his mother'],
    ],'The Earl passage has tangled antecedents. Preserve Safere’s reported family war and the unspecified earl without inventing a name or killing the living mother by inference.'),
    scene('The paired encounters of the brothers','surluse-fourth-day-field',[
      ['palomides','Shares a mutual fall and foot fight with Bleoberis.','encountered with Sir Bleoberis'],
      ['bleoberis','Fights Palomides after both fall.','either smote other down'],
      ['safere','Fights Ector in the parallel pairing.','Sir Safere and Sir Ector'],
      ['ector-de-maris','Shares Safere’s fall and foot duel.','two couples did battle on foot'],
      ['goneries-land-claim-maiden','Accompanies the brothers onto the field.','the damosel with them'],
    ],'Two simultaneous pairs persist through the day until separated. The maiden is an accompanying spectator, not a fifth swordsman.'),
    scene('Lamorak unhorses the kings and thirty knights','surluse-fourth-day-field',[
      ['lamorak','Throws three kings and thirty knights with spear and sword.','thirty knights'],
      ['hundred-knights-king','Falls to Lamorak.','over his horse’s tail'],
      ['north-wales-king','Is unhorsed in the same fashion.','served the king of Northgalis'],
      ['marsil-pomitain','Also falls in the sequence.','smote down King Marsil'],
    ],'The source lists the kings and then thirty knights; preserve the wording without making a named thirty-three-person casualty census.'),
    scene('Chaleins forbids his men to attack Lamorak','surluse-fourth-day-field',[
      ['chaleins-clarance','Orders his knights not to touch Lamorak under pain of death.','none of you touch him'],
    ],'The order’s threatened punishment is not a performed execution. Lamorak’s prowess earns restraint from this opposing commander.'),
    scene('Lamorak surrounded by the kings’ forces','surluse-fourth-day-field',[
      ['lamorak','Continues resisting the gathered royal forces.','raced off many helms'],
      ['galahault-surluse','Praises the resistance with Guenever.','the haut prince and Queen Guenever'],
      ['guenever','Watches and admires the riding combat.','such deeds of arms on horseback'],
    ],'Two kings gather forces though three were unhorsed before; their exact pair is not specified. Final cast review must preserve uncertainty rather than silently select them.'),
    scene('Launcelot and Bagdemagus ride to the rescue','surluse-fourth-day-field',[
      ['launcelot','Decides to arm and rescue Lamorak.','help Sir Lamorak'],
      ['bagdemagus','Agrees to accompany him and mounts.','I will ride with you'],
      ['lamorak','Holds out surrounded by thirty knights.','stood among thirty knights'],
    ],'The thirty surrounding opponents are not automatically the same thirty earlier thrown. The rescue begins after the named watchers decide to intervene.'),
    scene('Mador unhorsed and the kings driven back','surluse-fourth-day-field',[
      ['launcelot','Throws Mador and others using the broken spear shaft.','the truncheon of that spear'],
      ['mador-porte','Falls in the rescuing charge.','Sir Mador de la Porte'],
      ['bagdemagus','Fights effectively alongside the rescue.','marvellously well'],
    ],'Three kings retreat collectively; no royal death is supplied. The broken spear’s remaining shaft is still used, not an intact new spear.'),
    scene('The prize to Lamorak and the four swordsmen separated','surluse-fourth-day-close',[
      ['galahault-surluse','Ends the day while heralds award Lamorak the prize.','let blow to lodging'],
      ['palomides','Has continued fighting Bleoberis until the separation.','all this while fought Palomides'],
      ['bleoberis','Leaves the evenly matched foot duel at the halt.','Sir Bleoberis'],
      ['safere','Is still fighting in the parallel pair.','Sir Safere'],
      ['ector-de-maris','Shares the four-man separation and return to lodging.','Sir Ector on foot'],
    ],'The four unarm and feast. Lamorak is the named prize recipient; no victor is assigned in either prolonged paired duel.'),
    scene('The welcome at the fourth day’s feast','surluse-fourth-night-feast',[
      ['lamorak','Returns to a warm collective welcome.','come into the court'],
      ['guenever','Embraces and praises the winner.','took him in her arms'],
      ['galahault-surluse','Shares the celebration.','great joy'],
      ['dinadan','Weeps with joy for his friend.','he wept for joy'],
      ['launcelot','Expresses extraordinary happiness over Lamorak.','the joy that Sir Launcelot made'],
    ],'After rest, the prince signals the next morning’s field. The emotional embrace is not a new marriage or an additional romantic affair.'),
  ]},
  {book:10,chapter:46,scenes:[
    scene('Palomides jousts beside Arthur’s castle on the fifth morning','arthur-near-surluse-castle-jousts',[
      ['palomides','Appears by a castle near Surluse and throws Arthur’s uncle.','there as King Arthur was'],
      ['arthur','Is now explicitly at the nearby castle.','King Arthur was in a castle'],
      ['arthur-uncle-surluse-duke','Falls to Palomides.','this duke was uncle unto King Arthur'],
    ],'Arthur’s earlier intention not to attend does not override this actual presence. His arrival is unreported; this nearby castle is not automatically the main tournament scaffold.'),
    scene('Elise and Uwaine unhorsed','arthur-near-surluse-castle-jousts',[
      ['elise-son-surluse-knight','Rides against Palomides and falls.','Sir Elise’s son'],
      ['uwaine-morgan-son','Angrily challenges next and falls with his horse.','he went to the earth, horse and man'],
      ['palomides','Defeats both successive challengers.','served Elise in the same wise'],
    ],'The wording shifts from Elise’s son to Elise; retain the uncertain naming instead of inventing a father-son pair of falls. Uwaine’s exact qualifier is absent here and needs final identity confirmation.'),
    scene('Gawaine’s three brothers fall and Arthur prepares','arthur-near-surluse-castle-jousts',[
      ['mordred','Is thrown with his two named brothers.','Mordred'],
      ['gaheris','Falls against Palomides.','Gaheris'],
      ['agravaine','Completes the three brothers defeated.','Agravaine'],
      ['palomides','Defeats the three of Arthur’s blood.','smote down three brethren'],
      ['arthur','Angrily prepares to joust himself.','thought to have made him ready'],
    ],'Arthur’s intention is interrupted by Lamorak’s intervention. The three falls are not deaths.'),
    scene('Lamorak challenges Palomides','arthur-near-surluse-castle-jousts',[
      ['lamorak','Sees Arthur’s kin defeated and offers a challenge.','asked Palomides'],
      ['palomides','Accepts and breaks a spear against him.','brake their spears'],
    ],'This is a new encounter at the nearby castle, separate from day three’s private duel.'),
    scene('Palomides driven back upon his saddle','arthur-near-surluse-castle-jousts',[
      ['lamorak','Keeps his spear intact in the second course.','Sir Lamorak’s did hold'],
      ['palomides','Breaks his spear and loses stirrups but remains on the horse.','lay upright on his horse’s back'],
    ],'Loss of stirrups is not an explicit fall to the ground; preserve the stated posture rather than replacing it with an unhorsing.'),
    scene('Palomides leaves with the maiden','palomides-maiden-near-castle-departure',[
      ['palomides','Returns to his maiden and leaves the encounter.','took his damosel'],
      ['safere','Takes his own way.','Sir Safere returned his way'],
    ],'The maiden remains his companion. Safere’s separate route is not specified or automatically identical to his brother’s.'),
    scene('Arthur recognizes Lamorak and promises protection','arthur-near-surluse-lamorak-audience',[
      ['arthur','Thanks and identifies Lamorak, offering protection against the brothers.','now wot I well'],
      ['lamorak','Offers service but refuses to remain among enemies.','mine enemies many about me'],
    ],'Recognition is explicit despite the earlier court introductions. The safety promise does not establish that his enemies have abandoned their plot.'),
    scene('Morgawse’s death and the vow of revenge','arthur-near-surluse-lamorak-audience',[
      ['arthur','Condemns his sister’s murder and says marriage would have been preferable.','my sister'],
      ['lamorak','Vows revenge but says respect for Arthur restrains immediate action.','at the reverence of your highness'],
    ],'Morgawse’s death is recalled, not repeated. Arthur’s broad “they” must coexist with the explicit earlier Gaheris killing; it does not add other hands to the beheading.'),
    scene('Lamorak declines to stay and returns towards Surluse','lamorak-return-surluse-road',[
      ['arthur','Offers reconciliation.','I will make you at accord'],
      ['lamorak','Declines to remain and says he must reach Launcelot and Galahalt’s jousts.','where is Sir Launcelot'],
    ],'This confirms a distinction between Arthur’s nearby castle and the main tournament. The offered accord is not an accomplished reconciliation.'),
    scene('Corsabrin’s coercion of Bandes’ daughter','narrative-commentary',[],
      'Introduces King Bandes’s unnamed daughter and Corsabrin’s coercive obstruction of her marriage through claims that she is out of her mind. The allegation is his tactic, not a verified diagnosis; no specific shared present location is supplied.'),
  ]},
  {book:10,chapter:47,scenes:[
    scene('The pennon and challenge sent to Palomides and Corsabrin','bandes-daughter-pennon-messages',[
      ['bandes-daughter','Sends Palomides her pennon and offers marriage and inheritance to the victor.','she sent to him a pensel'],
    ],'Two messages go separately to the rivals. Promised future lands are not an immediate transfer; this maiden is distinct from Goneries’s land claimant.'),
    scene('The duel appointed after dinner','surluse-corsabrin-duel-appointment',[
      ['corsabrin','Arrives angry and challenges Palomides.','rode unto Surluse'],
      ['palomides','Has the pennon and agrees to the battle.','the which had the pensel'],
      ['galahault-surluse','Schedules their fight after the main jousts and dinner.','at after dinner'],
    ],'The pennon is now explicitly in Palomides’s possession. Appointment precedes actual combat.'),
    scene('Dinadan unhorses Gerin and four others','surluse-fifth-day-main-field',[
      ['dinadan','Unhorses Gerin and four additional knights.','four knights more'],
      ['gerin-surluse','Falls to Dinadan in the joust.','Sir Gerin'],
    ],'Do not automatically merge this Gerin with Gerine le Grose. The narrator’s broad mutual-love claim coexists with the earlier named enemies and must not erase their hostility.'),
    scene('Galahalt asks Launcelot to bring Dinadan before him','surluse-dinadan-prank-order',[
      ['galahault-surluse','Sends Launcelot an instruction to unhorse Dinadan and bring him before the queen.','bring him afore me'],
    ],'Launcelot is the message recipient rather than necessarily standing beside the prince. The prank has not happened yet.'),
    scene('Launcelot and Lamorak ride together','surluse-fifth-day-main-field',[
      ['launcelot','Returns to the field under the prince’s request.','did as he was required'],
      ['lamorak','Fights alongside him, throwing knights and removing helms.','Sir Lamorak and he'],
    ],'Lamorak has reached the main jousts after leaving Arthur’s nearby castle. No physical Arthur arrival here is supplied.'),
    scene('Dinadan unhorsed and brought to the laughing court','surluse-dinadan-prank-audience',[
      ['launcelot','Throws Dinadan and has attendants remove his armour.','made his men to unarm him'],
      ['dinadan','Is brought before the laughing audience and names his conqueror.','Sir Launcelot, smote me down'],
      ['guenever','Laughs with the prince at the brought-in knight.','the queen and the haut prince'],
      ['galahault-surluse','Receives the result of his prank.','they might not stand'],
    ],'Unnamed attendants carry out the unarming; Dinadan is alive and joking, not executed or formally imprisoned.'),
    scene('The pennon set in the field for the private combat','surluse-corsabrin-duel-field',[
      ['palomides','Plants the maiden’s pennon after dinner.','pyght his pensel'],
    ],'Spectators assemble for the appointed duel. The pennon’s temporary field position differs from personal carriage.'),
    scene('The charge and the sword battle','surluse-corsabrin-duel-field',[
      ['palomides','Falls in the spear encounter and fights on with sword and shield.','either smote other to the earth'],
      ['corsabrin','Shares the fall and fierce sword fight.','lashed together mightily'],
    ],'Both armour sets suffer. A mutual fall is not a death and no mount casualty is specified.'),
    scene('Corsabrin refuses to release his claim','surluse-corsabrin-duel-field',[
      ['palomides','Asks Corsabrin to release the maiden and pennon.','wilt thou release me'],
      ['corsabrin','Answers with a blow forcing Palomides to one knee.','he kneeled on his knee'],
    ],'No release or surrender occurs. Kneeling under impact is not a voluntary submission.'),
    scene('Corsabrin defeated and refuses to yield','surluse-corsabrin-duel-field',[
      ['palomides','Rises, throws Corsabrin and offers life for yielding.','yield thee or else thou shalt die'],
      ['corsabrin','Refuses mercy defiantly.','do thy worst'],
    ],'The refusal precedes the fatal act. His helm is removed before the beheading.'),
    scene('Corsabrin slain and buried in the wood','corsabrin-wood-burial',[
      ['palomides','Beheads Corsabrin.','he smote off his head'],
      ['corsabrin','Dies and is carried to woodland burial.','the corpse had away'],
    ],'The narrative attributes an unbearable smell to the departing soul and explains burial through its religious outlook. Preserve that source attribution without presenting it as a general fact about non-Christians.'),
    scene('The court asks Palomides to accept baptism','surluse-palomides-baptism-request',[
      ['palomides','Unarms and comes before the queen, prince and Launcelot.','Palomides was unarmed'],
      ['guenever','Is present in the addressed group.','Queen Guenever'],
      ['galahault-surluse','Urges baptism using his interpretation of Corsabrin’s death.','take the baptism upon you'],
      ['launcelot','Is named among those receiving Palomides.','Sir Launcelot'],
    ],'This is a request for conversion, not a performed baptism. The prince’s claim of a miracle is his interpretation of the reported smell.'),
    scene('Palomides explains his seven-battle vow','surluse-palomides-baptism-request',[
      ['palomides','States intent to convert after fulfilling seven true battles for Jesus.','seven true battles'],
    ],'He calls himself Christian in heart but explicitly delays the rite. Do not count every prior joust automatically toward seven or activate a completed baptism here.'),
    scene('The supper with Palomides','surluse-palomides-supper',[
      ['palomides','Invites the queen and prince to supper.','sup with him'],
      ['guenever','Accepts the hospitality.','Queen Guenever and the haut prince'],
      ['galahault-surluse','Shares the meal with the queen.','so they did'],
      ['launcelot','Attends supper with the others.','Sir Launcelot'],
      ['lamorak','Is explicitly included among the guests.','Sir Lamorak'],
    ],'Other good knights attend collectively. Mass and the next field opening follow the overnight interval.'),
  ]},
  {book:10,chapter:48,scenes:[
    scene('The sixth day opens with Gaheris and Ossaise','surluse-sixth-day-field',[
      ['gaheris','Unhorses Ossaise in the opening encounter.','smote him over his horse’s croup'],
      ['ossaise-surluse','Falls before the wider melee begins.','Sir Ossaise of Surluse'],
    ],'Broken spears and many collective falls are narrated without named deaths.'),
    scene('Lamorak’s two brothers and their opponents fall','surluse-sixth-day-field',[
      ['dornar','Jousts as Dornard beside Aglavale and falls.','Sir Dornard'],
      ['aglavale','Shares the mutual four-rider fall.','Sir Aglovale'],
    ],'The two are explicitly Lamorak’s brothers, supporting spelling-variant linkage to the earlier genealogy. Their unnamed opponents and all four horses also fall.'),
    scene('Lamorak unhorses four and breaks his spear','surluse-sixth-day-field',[
      ['lamorak','Angrily avenges his brothers with four falls before his spear breaks.','then his spear brake'],
    ],'The four victims are not individually named or declared dead. His brothers remain down until the later remounting.'),
    scene('Lamorak’s sword work clears the press','surluse-sixth-day-field',[
      ['lamorak','Draws his sword, strips helms and drives knights away.','many knights fled'],
    ],'Flight is not death or capture. The weapon changes explicitly from broken spear to sword.'),
    scene('The rebuke to his rehorsed brothers','surluse-sixth-day-field',[
      ['lamorak','Rehorses both brothers and scolds their falls.','horsed his brethren again'],
    ],'Dornar and Aglavale receive mounts and hear the rebuke. Lamorak’s dismissal of foot fighting is his opinion, not a rule erasing his own earlier foot duels.'),
    scene('Chaleins and Ulbawes fall and are rehorsed','surluse-sixth-day-field',[
      ['chaleins-clarance','Shares a mutual fall with Ulbawes and is rehorsed.','either of them smote other down'],
      ['ulbawes-surluse','Falls against the duke and receives a mount.','Earl Ulbawes of Surluse'],
      ['ector-de-maris','Waits on foot with the duke’s party.','Sir Ector and Bleoberis were on foot'],
      ['bleoberis','Supports Chaleins while on foot.','waiting on the Duke Chaleins'],
      ['hundred-knights-king','Is on the earl’s side.','with the Earl of Ulbawes'],
    ],'Both parties remount their respective lords. Do not place Ector and Bleoberis on horseback merely because the nobles receive horses.'),
    scene('Chaleins separates Gaheris and the king','surluse-sixth-day-field',[
      ['gaheris','Trades blows with the hundred-knights king.','lashed to the King'],
      ['hundred-knights-king','Answers Gaheris’s attack.','he to him again'],
      ['chaleins-clarance','Separates the two combatants.','departed them'],
    ],'No victor or death is given before the intervention.'),
    scene('The sixth day’s dinner','surluse-sixth-day-dinner',[],
      'The signal ends combat and the knights unarm for dinner. This transition’s physical collective needs final cast completion, without inventing a named roster from every earlier tournament day.'),
    scene('Dinadan sees Galahalt’s dislike of fish','surluse-sixth-day-dinner',[
      ['dinadan','Enters mid-meal, jokes and notices the prince’s displeasure.','in came Dinadan'],
      ['galahault-surluse','Is unhappy at being served fish, which he dislikes.','he loved no fish'],
    ],'Dislike of a food is not an allergy or medical diagnosis.'),
    scene('The great-headed fish and the wolf jest','surluse-sixth-day-dinner',[
      ['dinadan','Serves the large-headed fish between dishes and compares the prince to a wolf.','a fish with a great head'],
      ['galahault-surluse','Laughs at the comparison.','laughed at his words'],
    ],'The wolf is a jest, not a present animal. Serving the fish does not prove the prince eats it.'),
    scene('The exchange of jests with Launcelot','surluse-sixth-day-dinner',[
      ['dinadan','Teases Launcelot for denying lesser knights honour.','no mean knights win no worship'],
      ['launcelot','Jokes about fearing Dinadan’s spear and body.','make good watch ever'],
    ],'The professed fear is playful dialogue, not a historical report that Dinadan repeatedly defeated Launcelot.'),
    scene('The feast and preparations for the seventh day','surluse-seventh-day-judging-assembly',[
      ['guenever','Laughs at dinner and sits with the estates next morning.','Queen Guenever and all the estates were set'],
      ['galahault-surluse','Shares the preceding laughter.','laughed the queen and the haut prince'],
    ],'The span crosses overnight rest and morning mass. Judges are armed with shields; do not apply dinner’s unarmed status to the next day’s official judging posture.'),
  ]},
  {book:10,chapter:49,scenes:[
    scene('The seventh day opens with Cambines and Aristance','surluse-seventh-day-field',[
      ['cambines-duke','Shares a mutual fall with Aristance.','Duke Cambines'],
      ['aristance','Falls with horse and opponent.','Sir Aristance'],
    ],'Both riders and horses fall. No death is stated.'),
    scene('Lambaile and Ossaise enter the press','surluse-seventh-day-field',[
      ['lambaile-earl','Rehorses Cambines, then is thrown by Ossaise.','helped the duke again to horse'],
      ['ossaise-surluse','Unhorses Lambaile and joins the melee.','smote the Earl Lambaile down'],
    ],'Ossaise is active after his sixth-day fall. Broken spears and collective falls do not supply a death roster.'),
    scene('The royal encounter before the judges','surluse-seventh-day-field',[
      ['north-wales-king','Meets Ulbawes with a seemingly deadly impact.','King of Northgalis'],
      ['ulbawes-surluse','Shares the alarming encounter.','Earl Ulbawes'],
    ],'The judges think it like mortal death; neither actual death nor a specific injury is stated.'),
    scene('Dinadan persuaded to enter the field','surluse-seventh-day-judges-to-field',[
      ['guenever','Joins the persuasion to make Dinadan compete.','Queen Guenever'],
      ['galahault-surluse','Points to their seated judging shields as reassurance.','sit here as judges'],
      ['launcelot','Helps persuade him while seated with the judges.','Sir Launcelot'],
      ['dinadan','Fears a prank but rides out and performs well.','did passing well'],
    ],'Dinadan leaves the judging party for the field. The reassurance is exploited by the disguise immediately following.'),
    scene('Launcelot puts a maiden’s garment over his armour','surluse-launcelot-maiden-disguise',[
      ['launcelot','Adds a maiden’s garment over his armour.','upon his armour a maiden’s garment'],
      ['galihodin','Leads the disguised knight through the range.','Sir Galihodin to lead him'],
    ],'This Galihodin needs final alias review against Galiodin; keep the stated name instead of automatically merging him with Galihud. Spectators’ mistake does not create an actual maiden character.'),
    scene('The disguised Launcelot unhorses Dinadan','surluse-seventh-day-prank-field',[
      ['launcelot','Takes Galihodin’s spear and charges Dinadan in the disguise.','gat Galihodin’s spear'],
      ['dinadan','Sees a substitute at the judging seat, suspects the disguise too late and falls.','he dread perils'],
    ],'The seated substitute is unnamed. The borrowed spear and disguise explain the false visual cues without moving the real Launcelot into two simultaneous places.'),
    scene('Dinadan brought back in a woman’s garment','surluse-prank-forest-to-field',[
      ['dinadan','Is taken to the nearby forest, stripped to his shirt and dressed for the public joke.','put upon him a woman’s garment'],
    ],'The prank’s agents are collective and unnamed in this span. The female clothing is a temporary costume, not a new identity or a permanent change to his armour ownership.'),
    scene('The laughter and the final prizes','surluse-seventh-day-final-feast',[
      ['dinadan','Returns publicly and accuses Launcelot of being impossible to guard against.','thou art so false'],
      ['guenever','Laughs so hard she falls.','she fell down'],
      ['launcelot','Receives first prize.','Sir Launcelot the prize'],
      ['lamorak','Is ranked second.','the next was Sir Lamorak'],
      ['palomides','Receives third place.','the third was Sir Palomides'],
      ['bagdemagus','Is awarded fourth.','the fourth was King Bagdemagus'],
    ],'The tournament was advertised for eight days but the detailed sequence ends after the seventh with final prizes. Preserve that count discrepancy without inventing an eighth day.'),
    scene('Lamorak refuses to return with the queen','surluse-return-departure-morning',[
      ['guenever','Sets out toward Arthur the next morning.','Queen Guenever and Sir Launcelot departed'],
      ['launcelot','Urges Lamorak to join under promised royal protection.','King Arthur shall charge'],
      ['lamorak','Refuses to accompany them.','would not go with them'],
    ],'Arthur is their destination, not already at the farewell. The future protective order is Launcelot’s offer, not a newly delivered command.'),
    scene('Lamorak explains his mistrust and bids farewell','surluse-lamorak-launcelot-farewell',[
      ['lamorak','Refuses to trust Gawaine’s brothers and sends service to Arthur and the fellowship.','that shall I never'],
    ],'Launcelot is the addressee. The recent rescue of Arthur’s kin is recalled as evidence of loyalty, not replayed in the farewell scene.'),
    scene('The two knights part in tears','surluse-lamorak-launcelot-parting',[
      ['lamorak','Separates from his friend weeping.','Sir Lamorak departed'],
      ['launcelot','Shares the tearful farewell.','either wept'],
    ],'Their routes diverge; Lamorak’s destination remains unstated. This is not yet the murder anticipated by the court’s warnings.'),
  ]},
  {book:10,chapter:50,scenes:[
    scene('The new tournament arranged against Launcelot','cornwall-anti-launcelot-tournament-plan',[
      ['galahault-surluse','Organizes a tournament intended to destroy or shame Launcelot.','done by Sir Galahalt the haut prince'],
      ['bagdemagus','Joins the hostile plan.','and King Bagdemagus'],
      ['mark','Learns their secret counsel and welcomes it.','he was full glad'],
    ],'Preserve this hostile plan beside the same men’s earlier friendship; do not rewrite their motives into harmless sport. Launcelot is the intended absent target.'),
    scene('Tristram sent in disguise as the intended victim','mark-tristram-tournament-substitution-plan',[
      ['mark','Plans to send Tristram disguised so he will be mistaken for Launcelot.','should ween that Sir Tristram were Sir Launcelot'],
    ],'This is the deceptive substitution’s intention. No actual transformation of identity occurs.'),
    scene('The assault upon the knight mistaken for Launcelot','cornwall-substitution-tournament-field',[
      ['tristram','Enters disguised and is attacked as the presumed Launcelot.','came in Sir Tristram'],
      ['mark','Explicitly lies that the disguised knight is Launcelot.','said it was Sir Launcelot plainly'],
      ['bagdemagus','Attacks with the prince and their company.','both King Bagdemagus'],
      ['galahault-surluse','Joins the assault on the mistaken target.','the haut prince, and their knights'],
    ],'The narrator explicitly excludes Launcelot from attendance. All state and reader naming must retain the difference between target, impersonated identity and actual victim.'),
    scene('Tristram wins but is gravely hurt','cornwall-substitution-tournament-field',[
      ['tristram','Wins despite severe wounds and gives many opponents wounds and bruises.','won the degree'],
    ],'Success does not clear injury. Unnamed wounded opponents require collective representation without invented deaths.'),
    scene('Tristram recognized and Mark feigns concern','cornwall-substitution-tournament-aftermath',[
      ['tristram','Is recognized after the jousts and thanks Mark’s apparent sympathy.','Gramercy my lord'],
      ['mark','Feigns regret for his nephew’s wounds.','I am sorry of your hurts'],
    ],'Mark’s party rejoices in the injury while others grieve. Public recognition now corrects the mistaken Launcelot identity.'),
    scene('The horse bier and the first castle','mark-tristram-first-castle-bier-route',[
      ['mark','Poses as physician and brings Tristram by horse bier to a first castle in daylight.','I shall be your leech myself'],
      ['tristram','Is transported wounded and fed at the castle.','made Sir Tristram to eat'],
    ],'A bier supports the living wounded man; it is not proof of death. This first castle differs from the later secret prison.'),
    scene('The sleeping drink and secret transfer to prison','tristram-second-castle-secret-prison',[
      ['mark','Gives a sleeping drink and orders night transport to another castle’s prison.','carried to another castle'],
      ['tristram','Sleeps through the secret transfer and remains confined a long time.','fell on sleep'],
    ],'One unnamed man and one woman provide food and drink. They are distinct living attendants needing final cast entries, not named torturers. His disappearance is unknown outside the plot.'),
    scene('Isoud asks Sadok to investigate','isoud-sadok-missing-tristram-appeal',[
      ['isoud-ireland','Privately asks Sadok to find the missing knight.','prayed him to espy'],
      ['sadok','Receives the search request.','unto Sir Sadok'],
    ],'Her knowledge begins as disappearance, not the exact prison location or a witnessed kidnapping.'),
    scene('Sadok and his cousins lie in ambush','sadok-tintagil-ambush',[
      ['sadok','Discovers the imprisonment and waits armed with two cousins near Tintagil.','two of his cousins'],
      ['mark','Rides past with four nephews and Magouns traitors.','four of his nephews'],
    ],'The Magouns traitors’ connection to the earlier Magouns/Arundel refuge requires source care; do not equate their collective with Anglides or Bellangere solely from the place name.'),
    scene('Mark escapes and his four nephews are slain','sadok-tintagil-ambush',[
      ['sadok','Attacks and kills all four of Mark’s nephews.','slew all the four nephews'],
      ['mark','Recognizes the ambusher and flees.','he fled as fast as he might'],
    ],'The four dead nephews are unnamed. Do not assign them identities of other living royal kin.'),
    scene('The death of Sadok’s cousin and a traitor','sadok-tintagil-ambush',[
      ['sadok','Kills the opponent after a cousin receives a fatal neck wound.','smote the other to the death'],
    ],'One of Sadok’s two cousins dies and one Magouns traitor dies; the surviving cousin’s individual route is not given. The next burial confirms the traitor casualty.'),
    scene('The rally at Liones and Arbray','sadok-liones-arbray-rally-route',[
      ['sadok','Rides through Castle Liones, gathers supporters and reaches Arbray.','a castle that hight Arbray'],
      ['dinas-seneschal','Is found in the town of Arbray.','they found Sir Dinas'],
    ],'Castle, town and region names must remain distinct map scopes. The source route does not supply exact coordinates or prove this is every earlier Liones castle.'),
    scene('Dinas renounces Mark and prepares the country','liones-dinas-sadok-uprising',[
      ['dinas-seneschal','Renounces Mark’s service and lands and organizes defense.','give up his lands'],
      ['sadok','Shares counsel for fortifying Liones.','of Sir Sadok’s'],
    ],'The local knights and population join the mobilization. Renunciation is a political action, not an instantaneous cadastral transfer of every holding.'),
  ]},
  {book:10,chapter:51,scenes:[
    scene('Mark returns to Tintagil and buries his kinsmen','tintagil-mark-mobilization-burial',[
      ['mark','Returns, summons arms and has the four relatives and traitor buried in a chapel.','inter them in a chapel'],
    ],'The four earlier nephews are now called cousins. Preserve the kin-term variation while retaining the same four bodies; do not double the death count.'),
    scene('The first forged papal letter devised','mark-forged-papal-letter-plan',[
      ['mark','Counterfeits a papal summons to a Jerusalem campaign and arranges a clerk to present it.','counterfeit letters from the Pope'],
    ],'The pope is impersonated in writing, not an authentic sender or physical participant. The planned crusade is a stratagem, not a completed departure.'),
    scene('The offer of release for a crusade','tristram-prison-first-forgery-message',[
      ['mark','Sends the forged packet with an offer of release and forces for war.','he should be had out of prison'],
    ],'The clerk carries the offer to Tristram’s separate prison. Dispatch is not release or acceptance.'),
    scene('Tristram refuses Mark’s command','tristram-prison-first-forgery-message',[
      ['tristram','Refuses the mission and tells Mark to obey the supposed summons himself.','I will not go at his commandment'],
      ['mark-forgery-clerk','Hears the refusal and returns it to Mark.','returned unto King Mark'],
    ],'Tristram remains imprisoned. His reply uses the purported summons without proving he has accepted its authenticity.'),
    scene('The second forged letter sent and recognized','tristram-prison-second-forgery-message',[
      ['mark','Creates another letter now purporting to summon Tristram personally.','the Pope desired Sir Tristram'],
      ['mark-forgery-clerk','Delivers the second forgery and returns again.','came to King Mark again'],
      ['tristram','Recognizes Mark’s counterfeiting immediately.','espied they were of King Mark’s counterfeiting'],
    ],'This explicit recognition establishes his knowledge of forgery. Mark’s dispatch room and Tristram’s cell remain separate endpoints.'),
    scene('The wounded knights warn of the uprising','tintagil-four-wounded-warning',[
      ['mark','Receives four severely injured men warning that the country has risen.','King Mark wroth out of measure'],
    ],'Four distinct injuries are listed: near-broken neck, amputated arm, spear penetration and broken teeth. Do not apply all injuries to each knight or silently identify them with the four dead nephews.'),
    scene('Percivale frees Tristram','tristram-prison-percivale-rescue',[
      ['percivale','Arrives seeking Tristram and secures his release by knightly means.','made clearly the deliverance'],
      ['tristram','Is freed and rejoices with his rescuer.','great joy of Sir Percivale'],
    ],'The text does not detail a siege, killed jailers or exact escape mechanics; do not invent them.'),
    scene('Percivale declines to stay in Cornwall','tristram-percivale-post-release-parting',[
      ['tristram','Offers companionship if Percivale stays.','I will ride with you'],
      ['percivale','Declines because he must go to Wales.','I must needs into Wales'],
    ],'Wales is his intended destination, not already reached in this dialogue.'),
    scene('Percivale rebukes Mark and receives a promise','mark-percivale-rebuke-audience',[
      ['percivale','Reports the release, rebukes the imprisonment and denies dishonour in Tristram’s love.','fie for shame'],
      ['mark','Admits jealousy and promises not to hurt Tristram while still planning treason.','never by no manner of means to hurt Sir Tristram'],
    ],'Percivale’s defense is his stated belief, not narrator proof that the lovers have no affair. The promise does not last; he departs without witnessing its breach.'),
    scene('The false crusade promise ends Dinas’ mobilization','mark-dinas-demobilization-message',[
      ['mark','Sends an oath promising to undertake the crusade himself to halt resistance.','go himself unto the Pope of Rome'],
      ['dinas-seneschal','Trusts the promise and dismisses his raised people.','put down all the people'],
    ],'The army disbands to homes; Mark does not actually depart for Rome or Jerusalem. The communicated oath operates across locations.'),
    scene('Tristram captured again','mark-tristram-isoud-recapture',[
      ['mark','Finds Tristram with Isoud and has him treacherously imprisoned again.','contrary to his promise'],
      ['tristram','Is recaptured after the earlier genuine release.','let take him and put him in prison'],
      ['isoud-ireland','Grieves when she learns of the new imprisonment.','as great sorrow'],
    ],'This is a second captivity, not failure of Percivale’s first rescue. Isoud’s presence with Tristram precedes her later news and grief; final endpoints must distinguish those moments.'),
    scene('The letters planning the sea escape','tristram-isoud-prison-escape-correspondence',[
      ['tristram','Sends a letter proposing joint escape by vessel to Logris.','make a vessel ready'],
      ['isoud-ireland','Replies promising the vessel and necessary preparations.','she would do make the vessel ready'],
    ],'The lovers communicate from separate places. Planned sailing is not a completed sea journey yet.'),
    scene('Isoud asks that Mark be imprisoned','isoud-dinas-sadok-countercapture-messages',[
      ['isoud-ireland','Asks Dinas and Sadok to confine Mark until the escape is complete.','take King Mark, and put him in prison'],
      ['dinas-seneschal','Promises through a reply that Mark will be held.','sent her word'],
    ],'Sadok is a requested partner rather than explicitly a speaking participant. The message exchange precedes the enacted capture.'),
    scene('Mark confined and Tristram released for departure','cornwall-countercapture-and-escape-council',[
      ['mark','Is confined as the agreed plan is carried out.','as they devised it so it was done'],
      ['tristram','Is released and plans the departure party with Isoud.','delivered out of prison'],
      ['isoud-ireland','Joins the final preparations.','took their counsel'],
    ],'The inferred capture follows the explicit prior plan and its stated execution. Mark’s prison and the lovers’ council are separate locations; no killing of the king occurs.'),
  ]},
  {book:10,chapter:52,scenes:[
    scene('Tristram and Isoud sail into Logris','tristram-isoud-logris-sea-arrival',[
      ['tristram','Sails with Isoud into Logris.','took their vessel'],
      ['isoud-ireland','Makes the joint sea escape.','came by water'],
    ],'The planned vessel is now used. Mark is left confined; no release or pursuit by him is narrated here.'),
    scene('The disguised couple comes to a tournament','logris-lovers-disguised-tournament',[
      ['tristram','Hears Arthur’s tournament proclamation within four days and disguises both lovers.','disguised himself, and La Beale Isoud'],
      ['isoud-ireland','Travels disguised to the tournament.','rode unto that tournament'],
    ],'The disguise’s visual details are unspecified. Arthur commissions the tournament but this sentence alone does not locate him on its field.'),
    scene('Fourteen knights unhorsed','logris-lovers-disguised-tournament',[
      ['tristram','Throws fourteen Round Table knights.','fourteen knights of the Round Table'],
    ],'No individual opponents are named and no deaths stated. Isoud watches nearby as next explicitly confirmed.'),
    scene('Isoud sends the ring to prevent the encounter','logris-isoud-ring-recognition',[
      ['launcelot','Prepares to challenge, then declines on recognizing the message.','would not joust'],
      ['isoud-ireland','Sends a ring and the disguised knight’s name.','sent unto Sir Launcelot a ring'],
    ],'The ring is an identifying token with no stated magical properties. Its unnamed courier and eventual return are not supplied.'),
    scene('The friends reunite','logris-tristram-launcelot-reunion',[
      ['launcelot','Follows Tristram and greets him gladly.','after him he rode'],
      ['tristram','Shares the joyful recognition.','either made of other great joy'],
    ],'The avoided joust never occurs. Isoud remains the travelling companion and token sender.'),
    scene('The lovers received at Joyous Gard','joyous-gard-lovers-residence',[
      ['launcelot','Brings the couple to his own castle and orders his household to honour them.','his own castle'],
      ['tristram','Receives use of the furnished residence with Isoud.','to welde for their own'],
      ['isoud-ireland','Settles with Tristram under Launcelot’s hospitality.','unto Joyous Gard'],
    ],'Use of the castle is entrusted to the couple without an explicit permanent deed transferring Launcelot’s ownership. His unnamed household remains responsible for their care.'),
    scene('Guenever and Arthur hear of the escape','arthur-court-joyous-gard-report',[
      ['launcelot','Returns to Arthur’s court and tells Guenever the identities and escape.','told Queen Guenever'],
      ['guenever','Relays the news to Arthur.','told all this unto King Arthur'],
      ['arthur','Learns the lovers escaped Mark and rejoices.','passing glad'],
    ],'The news is relayed in sequence. The couple remain at Joyous Gard rather than travelling with the report.'),
    scene('The May Day tournament at Lonazep proclaimed','arthur-lonazep-mayday-proclamation',[
      ['arthur','Proclaims a May Day tournament near Joyous Gard with specified regional sides.','before the castle of Lonazep'],
    ],'The date lacks a year. The regional list defines planned sides, not proof every resident or ruler attends; preserve Cornwall, North Wales and the other Welsh groupings distinctly.'),
    scene('Launcelot warns of the risks of the chosen parties','arthur-launcelot-lonazep-risk-discussion',[
      ['launcelot','Warns that envy makes the proposed sides dangerous.','great jeopardy'],
      ['arthur','Insists the contest will prove prowess.','who shall be best of his hands'],
    ],'Danger is anticipated, not a currently fought battle. Arthur’s determination does not guarantee a safe outcome.'),
    scene('The secret place prepared for Isoud to watch','lonazep-isoud-viewing-preparation',[
      ['launcelot','Arranges a discreet viewing place suitable to Isoud’s rank.','a secret place'],
    ],'Isoud is the intended future spectator. Preparation does not yet move her out of Joyous Gard or reveal an exact map coordinate.'),
    scene('The lovers’ life at Joyous Gard','joyous-gard-lovers-residence',[
      ['tristram','Lives joyfully with Isoud.','great joy daily together'],
      ['isoud-ireland','Shares the residence and daily pleasures.','all manner of mirths'],
    ],'This summarizes ongoing life between adventures rather than a single dated feast or new marriage ceremony.'),
    scene('The narrator’s account of Tristram’s hunting terms','narrative-commentary',[],
      'The narrator praises Tristram’s daily hunting and attributes technical vocabulary and horn measures to him. Preserve it as the source’s origin tradition, not independently verified history or a new death merely because readers are asked to pray for his soul.'),
  ]},
  {book:10,chapter:53,scenes:[
    scene('Isoud counsels Tristram to hunt in armour','joyous-gard-hunting-safety-counsel',[
      ['isoud-ireland','Warns Tristram about dangerous knights and Mark’s treachery.','hunt unarmed'],
      ['tristram','Agrees and thereafter hunts armed with attendants carrying shield and spear.','I will no more do so'],
    ],'The behavioral change follows the warning. His men’s equipment carrying does not make them owners of the arms.'),
    scene('The hart and the well','tristram-questing-beast-hunting-well',[
      ['tristram','Chases a hart shortly before May and stops unhelmed for water.','a little afore the month of May'],
    ],'The hart passes the well; no kill is narrated. Unhelming for water is distinct from returning to wholly unarmed hunting.'),
    scene('The beast arrives and Tristram puts on his helm','tristram-questing-beast-hunting-well',[
      ['tristram','Sees the Questing Beast and helmets expecting Palomides.','he put on his helm'],
    ],'The beast is actually present here, unlike previous heraldic depictions or explanatory mentions. Palomides is still an expected arrival.'),
    scene('Breuse joins Tristram at the well','tristram-questing-beast-hunting-well',[
      ['breuse-saunce-pite','Arrives armed on a noble courser and speaks courteously.','this knight’s name was Breuse'],
      ['tristram','Exchanges greetings and conversation with the visitor.','they spake of many things'],
    ],'Narrator naming does not prove Tristram currently recognizes his companion. The dangerous knight is temporarily civil.'),
    scene('Palomides brings news of Mark’s imprisonment','tristram-questing-beast-hunting-well',[
      ['palomides','Arrives, exchanges greetings and recounts the escape and Mark’s confinement.','there came unto them'],
      ['tristram','Hears news of his own escape while unnamed among the companions.','said those knights'],
      ['breuse-saunce-pite','Participates in the courteous news exchange.','either saluted other'],
    ],'The text assigns both the report and “Is this truth?” to Palomides, creating a speaker ambiguity; do not silently reassign dialogue. Preserve his explicit profession of love for Isoud without granting knowledge that the listener is Tristram.'),
    scene('The approaching knight prepares to joust','bleoberis-hunting-well-approach',[
      ['bleoberis','Approaches with two men carrying shield and spear, then takes the equipment.','one of his men bare his shield'],
      ['tristram','Recognizes the approaching rider as Arthurian but does not name him.','he is of the court of King Arthur'],
      ['palomides','Says he never refuses a willing jouster on his quest.','I never refused him'],
    ],'Two separate attendants carry two items; final cast must preserve them. The rider is named only in the later encounter.'),
    scene('The challenge over the Questing Beast','tristram-questing-beast-hunting-well',[
      ['breuse-saunce-pite','Claims equal right to follow the beast.','As well may I'],
      ['palomides','Threatens battle over the competing claim.','do battle with me'],
    ],'The immediate actual joust is with Bleoberis instead; do not invent a Palomides–Breuse duel.'),
    scene('Bleoberis unhorses Palomides','bleoberis-hunting-well-joust',[
      ['bleoberis','Meets and throws Palomides with horse and all.','Sir Bleoberis'],
      ['palomides','Falls in the encounter.','horse and all'],
    ],'Neither is declared dead. Tristram remains near the well while the following pursuit carries Breuse and Bleoberis elsewhere.'),
    scene('Breuse flees from Bleoberis','bleoberis-breuse-forest-pursuit',[
      ['bleoberis','Names and challenges Breuse for past betrayals, then pursues.','I will have ado with thee'],
      ['breuse-saunce-pite','Fears the named pursuer and flees.','fled his way'],
    ],'Bleoberis knows Breuse’s identity; the next encountered group does not. The chase leaves Palomides and Tristram behind.'),
    scene('Breuse meets Ector, Percivale and Harry','breuse-three-knights-refuge-road',[
      ['breuse-saunce-pite','Appeals to three Arthurian riders for rescue.','prayed them of rescues'],
      ['ector-de-maris','Asks the fugitive’s need.','What need have ye?'],
      ['percivale','Is named in the arriving trio.','Sir Percivale de Galis'],
      ['harry-fise-lake','Rides with Ector and Percivale.','Sir Harry le Fise Lake'],
    ],'Percivale’s prowess appraisal is narrative commentary, not a new separate arrival.'),
    scene('The false identification of the pursuer','breuse-three-knights-refuge-road',[
      ['breuse-saunce-pite','Falsely names the pursuing Bleoberis as Breuse Saunce Pité.','his name is Breuse Saunce Pité'],
      ['percivale','Offers protection based on the deceptive report.','we shall warrant you'],
    ],'This deliberate identity inversion must not merge the real Breuse with Bleoberis. Ector and Harry remain present witnesses to the request.'),
    scene('Ector prepares to defend the supposed victim','breuse-three-knights-refuge-road',[
      ['ector-de-maris','Rides forward to joust in defense of the pretended victim.','put himself forth'],
      ['bleoberis','Sees four opponents and continues to uphold his oath.','he but himself'],
    ],'The four are Ector, Percivale, Harry and Breuse. Bleoberis does not turn back despite unequal numbers.'),
    scene('Ector and Percivale unhorsed','bleoberis-deceived-defenders-jousts',[
      ['bleoberis','Throws Ector then Percivale in successive encounters.','Sir Ector fell'],
      ['ector-de-maris','Falls in the first defensive joust.','Sir Ector dressed his spear'],
      ['percivale','Falls with his horse on challenging next.','horse and man fell'],
    ],'Neither defender dies; both take further action after the deception is exposed.'),
    scene('Harry and Bleoberis fall together','bleoberis-deceived-defenders-jousts',[
      ['harry-fise-lake','Doubts the Breuse identification from the opponent’s prowess and jousts.','Never was Breuse of such prowess'],
      ['bleoberis','Shares the mutual fall, with his horse recovering first.','horse began to recover again'],
    ],'Harry’s doubt is not yet full personal identification. Both riders and mounts fall without explicit mount deaths.'),
    scene('Harry prevents the attack on the fallen Bleoberis','breuse-fallen-bleoberis-attack',[
      ['breuse-saunce-pite','Attacks Bleoberis on the ground and is temporarily restrained.','would have slain him as he lay'],
      ['harry-fise-lake','Takes Breuse’s bridle and condemns striking a fallen worthy knight.','took the bridle'],
      ['bleoberis','Remains the fallen target of the attempted killing.','thereas he lieth on the ground'],
    ],'Harry protects the man he just fought. Breuse’s fair speech secures temporary release but does not establish reformed behavior.'),
    scene('Breuse renews the attack and strikes Harry as he mounts','breuse-fallen-bleoberis-attack',[
      ['breuse-saunce-pite','Tramples Bleoberis again and throws Harry during a half-mounted response.','as he was half upon his horse'],
      ['bleoberis','Suffers the renewed trampling without a stated death.','run over Sir Bleoberis'],
      ['harry-fise-lake','Is struck down and nearly killed while trying to intervene.','had near slain Sir Harry'],
    ],'Both victims remain alive. The half-mounted timing matters; do not recast this as an equal prepared joust.'),
    scene('Breuse escapes the pursuit','percivale-harry-breuse-chase',[
      ['percivale','Remounts and pursues the treacherous attacker.','upon his horse'],
      ['harry-fise-lake','Joins the chase despite his near-fatal fall.','Sir Harry followed after'],
      ['breuse-saunce-pite','Escapes faster than his pursuers.','the farther were they behind'],
    ],'No recovery interval is stated for Harry’s renewed riding. Ector and Bleoberis remain behind; no successful capture occurs.'),
    scene('The four knights discover the deception and exchange names','four-knights-bleoberis-reconciliation',[
      ['bleoberis','Condemns the rescued villain and gives his name.','My name is Sir Bleoberis'],
      ['ector-de-maris','Recognizes his cousin after the disclosure and apologizes.','I am Sir Ector de Maris'],
      ['percivale','Returns and rejoices at identifying Bleoberis.','Sir Percivale and Sir Harry made great joy'],
      ['harry-fise-lake','Recognizes the deceit and shares regret over the escape.','what knight is he?'],
    ],'Breuse is absent after escaping. All four are alive despite earlier falls and blows; their name exchange corrects the false identity.'),
  ]},
  {book:10,chapter:54,scenes:[
    scene('Palomides challenges the owner of Bleoberis’ shield','palomides-four-knights-foot-challenge',[
      ['palomides','Arrives, recognizes the shield and demands foot combat over his fall.','shield of Bleoberis lie on the earth'],
      ['bleoberis','Admits the deed and names himself.','it was I'],
    ],'Ector, Percivale and Harry remain in the company from the preceding chapter. The shield lies on the ground; possession is not transferred by its recognition.'),
    scene('Ector warns against a quarrel with his blood','palomides-four-knights-foot-challenge',[
      ['ector-de-maris','Threatens collective vengeance and directs Palomides toward stronger rivals.','any of our blood'],
      ['palomides','Admits he has gained no honour against Launcelot or Tristram.','never no worship of them'],
    ],'The threats are conditional and the two named rivals absent. No actual foot duel is narrated before the discussion changes.'),
    scene('Palomides praises Lamorak and reports his murder','palomides-lamorak-death-report',[
      ['ector-de-maris','Asks whether anyone else matched Palomides.','Was there never'],
      ['palomides','Praises Lamorak and reports his killing by Gawaine’s brothers after a tournament.','slew him feloniously'],
    ],'This is the first explicit death news in this thread, not a physically witnessed murder scene. Keep report source, discovery time and earlier living farewell distinct; the fuller account follows later.'),
    scene('Percivale grieves for Lamorak','palomides-lamorak-death-report',[
      ['percivale','Hears his brother’s death, swoons over the mane and mourns both brother and father.','fell over his horse’s mane'],
    ],'Lamorak and Pellinore are dead reported relatives, not present bodies. Percivale regains awareness and speaks; his own swoon is not death.'),
    scene('The news of the Lonazep tournament','four-knights-lonazep-news',[
      ['lonazep-court-news-varlet','Arrives from Arthur’s court with tournament news.','a varlet from the court'],
    ],'The existing company hears the message. The regional-side summary is narrower than the earlier full proclamation; do not replace the complete earlier list with a contradiction invented from abbreviation.'),
  ]},
  {book:10,chapter:55,scenes:[
    scene('Dinadan meets the unnamed Tristram on the hunt','tristram-dinadan-epinegris-hunt-road',[
      ['tristram','Meets Dinadan while hunting and withholds his own name.','would not tell him his name'],
      ['dinadan','Names himself and complains of another silent lover found at a well.','he was a lover'],
    ],'The well-side lover is later identified as Epinegris. Do not confuse him with the present Tristram or covered-shield Launcelot from an earlier well.'),
    scene('The argument about love and prowess','tristram-dinadan-epinegris-hunt-road',[
      ['dinadan','Denounces love and threatens battle over the withheld name.','I will fight with thee'],
      ['tristram','Defends love as necessary to prowess but refuses compelled combat.','I will not do battle'],
    ],'Their opposed maxims are opinions. No duel between them takes place.'),
    scene('Epinegris identified by Tristram','tristram-dinadan-epinegris-hunt-road',[
      ['tristram','Names the approaching lover and his royal origin.','his name is Epinegris'],
      ['dinadan','Recognizes him as the silent man by the well.','the same doted knight'],
      ['epinegris','Approaches with a covered azure shield.','covered shield of azure'],
    ],'The Northumberland king and Welsh princess are absent family/love referents. The shield’s colour is known despite its description as covered; preserve the wording.'),
    scene('Dinadan challenges the lover','tristram-dinadan-epinegris-hunt-road',[
      ['dinadan','Insists on a joust under claimed errant custom.','make thee ready'],
      ['epinegris','Questions whether the custom permits forcing unwilling combat.','will he or nill'],
    ],'Epinegris’s objection does not prevent the ensuing actual joust.'),
    scene('Dinadan unhorsed','epinegris-dinadan-joust',[
      ['epinegris','Unhorses Dinadan.','Epinegris smote down'],
      ['dinadan','Falls in the encounter.','Sir Dinadan'],
    ],'No death or serious wound is specified.'),
    scene('Tristram refuses the request for revenge','epinegris-dinadan-joust-aftermath',[
      ['tristram','Mocks the result, refuses revenge and urges departure.','I will not joust as at this time'],
      ['dinadan','Asks revenge then curses his companion’s company.','revenge me'],
    ],'Tristram does not attack Epinegris. The reported departure begins the pair’s separation rather than another contest.'),
    scene('The friends part without Dinadan recognizing Tristram','tristram-dinadan-unnamed-parting',[
      ['tristram','Hints he knows news of Tristram and predicts another meeting.','I could tell you tidings'],
      ['dinadan','Rejects the unnamed companion without recognizing his friend.','Sir Tristram were mickle the worse'],
    ],'The deliberate concealed identity persists at parting. Dinadan’s insult does not reflect informed hostility toward the real Tristram.'),
    scene('The town reports a murdered knight','joyous-gard-murder-news-town',[
      ['tristram','Returns to town and hears a resident knight was killed over praise of Launcelot.','a better knight than Sir Gawaine'],
    ],'Townspeople are present informants. The unnamed dead knight’s body is not expressly located in this span; Launcelot is absent and invoked as a hoped-for avenger.'),
    scene('The two killers overtaken and unhorsed','tristram-two-killers-pursuit-road',[
      ['tristram','Fetches shield and spear, catches the two and throws each.','served the other knight'],
      ['agravaine','Is one of the two unnamed opponents later identified.','the one knight'],
      ['gaheris','Is the other opponent in the sequential jousts.','the other knight'],
    ],'The narrative does not map first versus second fall to the two later names. These participant rows are provisional group membership, not approved individual action ordering.'),
    scene('Tristram demands their names before the foot battle','tristram-two-killers-pursuit-road',[
      ['tristram','Pauses before a lethal foot fight to ask names and origin.','what be your names'],
    ],'Both brothers prepare shields and swords. Their identities may decide mercy; no foot blows are narrated before disclosure.'),
    scene('Agravaine and Gaheris named and spared for Arthur','tristram-two-killers-pursuit-road',[
      ['agravaine','Gives his name and royal kinship.','my name is Sir Agravaine'],
      ['gaheris','Names himself as the second brother.','my name is Gaheris'],
      ['tristram','Spares them for Arthur’s sake.','I shall let you pass'],
    ],'This identifies both without resolving the earlier joust order. Their sparing is not approval of the murder or absolution of all later actions.'),
    scene('The rebuke over Lamorak’s murder','tristram-two-killers-pursuit-road',[
      ['tristram','Rebukes the brothers using news he has heard of Lamorak’s murder.','as I heard say'],
      ['gaheris','Threatens that Tristram would have shared Lamorak’s fate.','gone the same way'],
    ],'The route by which Tristram learned the report is unrecorded. His wish to have been there is counterfactual; no physical presence at the murder should be invented.'),
    scene('The brothers decide to follow for revenge','tristram-two-killers-joyous-gard-road',[
      ['tristram','Leaves toward Joyous Gard.','toward Joyous Gard'],
      ['agravaine','Joins his brother’s revenge plan after remounting.','they took their horses'],
      ['gaheris','Shares the intention to overtake the departing knight.','We will overtake him'],
    ],'The next pursuit is planned here, not completed. Neither brother has explicitly learned the unnamed victor is Tristram.'),
  ]},
  {book:10,chapter:56,scenes:[
    scene('The brothers overtake Tristram','agravaine-gaheris-tristram-renewed-pursuit',[
      ['agravaine','Overtakes the knight and calls him traitor.','Turn, traitor knight'],
      ['tristram','Rejects the insult.','That is evil said'],
    ],'Gaheris accompanies his brother from the preceding revenge plan. Neither has explicitly named the opponent Tristram yet.'),
    scene('Agravaine wounded and Gaheris unhorsed','agravaine-gaheris-tristram-renewed-pursuit',[
      ['tristram','Strikes both pursuers from the saddle with his sword.','his sword and his helm together'],
      ['agravaine','Falls unconscious with a grave wound.','he had a grievous wound'],
      ['gaheris','Falls under a heavy helmet-and-sword blow.','Gaheris fell out of his saddle'],
    ],'Agravaine’s wound is explicit; no corresponding specific wound is supplied for Gaheris. Neither is declared dead.'),
    scene('The return and report to Isoud','joyous-gard-tristram-hunt-return',[
      ['tristram','Returns, unarms and recounts his adventure.','alit and unarmed him'],
      ['isoud-ireland','Hears his account at Joyous Gard.','told La Beale Isoud'],
    ],'The two defeated pursuers are left behind. Reporting their actions does not bring them into the castle.'),
    scene('Isoud wishes to meet Dinadan','joyous-gard-dinadan-visit-plan',[
      ['isoud-ireland','Recognizes the satiric composer’s name and wishes he had been brought.','made the song by King Mark'],
      ['tristram','Praises Dinadan and says he is searching nearby.','he will not away'],
    ],'His prediction of Dinadan’s persistence is not a new encounter. Isoud learns the friend’s anti-lover views through the report.'),
    scene('Dinadan’s arrival in town reported','joyous-gard-dinadan-arrival-report',[
      ['joyous-gard-dinadan-news-varlet','Reports a newly arrived knight by his shield colours.','such colours upon his shield'],
      ['tristram','Receives the local arrival report.','told Sir Tristram'],
    ],'Dinadan is in town, not yet inside the castle. The source does not actually enumerate his colours here.'),
    scene('The plan for Tristram to remain unseen','joyous-gard-dinadan-visit-plan',[
      ['tristram','Identifies Dinadan and asks Isoud to entertain him while he stays unseen.','I will not be seen'],
    ],'Isoud is the addressed partner in the prank. Hidden attendance during the ensuing conversation is not explicitly narrated; do not assume a particular eavesdropping spot.'),
    scene('Dinadan invited into the castle','joyous-gard-dinadan-reception',[
      ['isoud-ireland','Sends the invitation to rest with a lady.','sent into the town'],
      ['dinadan','Accepts, rides into the castle, dismounts and unarms.','With a good will'],
    ],'The unnamed messenger mediates the invitation. The host’s personal identity is not necessarily known to Dinadan on entry.'),
    scene('Isoud and Dinadan exchange greetings','joyous-gard-isoud-dinadan-conversation',[
      ['isoud-ireland','Asks his origin and falsely denies knowing Tristram’s whereabouts.','I am not ware of him'],
      ['dinadan','Names himself and explains his search.','my name is Sir Dinadan'],
    ],'Isoud’s denial is playful concealment contradicted by the immediately prior scene. Tristram is not visible in this greeting.'),
    scene('The argument about lovers’ joys and sorrow','joyous-gard-isoud-dinadan-conversation',[
      ['dinadan','Argues that love’s brief joy brings prolonged sorrow.','dureth over long'],
      ['isoud-ireland','Defends love through a reported Bleoberis rescue.','fought with three knights at once'],
    ],'Bleoberis, Launcelot and Northumberland’s king are absent examples. The reported three-knight rescue is not an in-room fight.'),
    scene('Isoud’s imagined three-knight challenge','joyous-gard-isoud-dinadan-conversation',[
      ['isoud-ireland','Tests whether he would fight three wrongdoers for her love.','three knights that do me great wrong'],
      ['dinadan','Praises her beauty but refuses the odds.','I will not fight for you'],
    ],'The challenge is part of their banter; no three physically present assailants or actual new offense is supplied.'),
    scene('Dinadan lodged for the night','joyous-gard-dinadan-night-lodging',[
      ['isoud-ireland','Laughs and gives Dinadan generous hospitality.','had good game'],
      ['dinadan','Stays overnight in the castle.','all that night'],
    ],'Lodging is now actual, not merely invited. No explicit disclosure of the hidden Tristram occurs that night.'),
    scene('Isoud gives Tristram a helm before the Lonazep journey','joyous-gard-tristram-lonazep-preparation',[
      ['isoud-ireland','Gives Tristram a good helmet.','gave him a good helm'],
      ['tristram','Arms next morning and promises to meet Dinadan and arrange her view of the tournament.','ride together into Lonazep'],
    ],'The helm is an explicit gift, with no magical property stated. Isoud’s future journey and viewing place are not yet enacted here.'),
    scene('Tristram leaves with shield and spears borne behind him','tristram-two-squires-lonazep-road',[
      ['tristram','Leaves with two squires carrying his long spears and shield.','two squires'],
    ],'The two attendants are unnamed and require final individual or supported collective cast records. Dinadan follows separately in the next chapter.'),
  ]},
  {book:10,chapter:57,scenes:[
    scene('Dinadan catches the knight he mocked yesterday','dinadan-tristram-lonazep-road',[
      ['dinadan','Overtakes and recognizes yesterday’s apparently cowardly companion.','that coward knight that I met'],
      ['tristram','Continues withholding his identity and professes reluctance to joust.','I am loath to joust'],
    ],'“Knew him” means recognition of the prior unnamed encounter, not yet discovery of the name Tristram; the later explicit revelation governs.'),
    scene('Tristram deliberately misses and refuses the sword fight','dinadan-tristram-lonazep-road',[
      ['tristram','Intentionally misses, refuses foot combat and asks for Dinadan’s protection.','missed of him apurpose'],
      ['dinadan','Breaks his spear on Tristram and renews the coward accusation.','brake a spear'],
    ],'This is an actual joust played deceptively by Tristram; it does not prove inability. No sword fight follows.'),
    scene('The jests about Tristram’s great spears','dinadan-tristram-lonazep-road',[
      ['dinadan','Questions why the seeming coward carries large spears.','those great spears'],
      ['tristram','Offers them to a worthy tournament performer, possibly Dinadan.','I shall give them to you'],
    ],'The gift is conditional and future, not a completed transfer from the squires’ custody.'),
    scene('Dinadan urged to meet another knight','gareth-dinadan-lonazep-road',[
      ['tristram','Points out an approaching jouster and urges Dinadan forward.','yonder is one will joust'],
      ['dinadan','Reluctantly agrees to challenge.','Then shall I'],
    ],'The newcomer is Gareth as later disclosed. Tristram’s refusal to take the match continues the prank.'),
    scene('Dinadan unhorsed and challenges on foot','gareth-dinadan-lonazep-road',[
      ['gareth','Unhorses Dinadan and asks whether the offered foot battle is friendly.','Whether in love or in wrath?'],
      ['dinadan','Falls, draws his sword and requests a friendly encounter.','in love'],
      ['tristram','Comments on the avoidable fall.','it had been better ye had left'],
    ],'No foot blows occur before the name exchange. The fall is not fatal.'),
    scene('Gareth and Dinadan exchange names','gareth-dinadan-lonazep-road',[
      ['gareth','Names himself Gawaine’s youngest brother and welcomes Dinadan.','my name is Gareth'],
      ['dinadan','Names himself and joins friendly conversation.','my name is Sir Dinadan'],
      ['tristram','Overhears their criticism of his apparent cowardice and laughs.','heard and laughed them to scorn'],
    ],'Gareth’s identity is now known to Dinadan. Tristram remains unnamed to both in the continuing prank; their remark about him is not informed hostility to their friend.'),
    scene('The second approaching knight','palomides-gareth-tristram-road',[
      ['tristram','Points out another armed rider and declines the challenge.','I will not have ado'],
    ],'Gareth and Dinadan remain beside him; the newcomer is Palomides as later named, not the just-introduced Gareth.'),
    scene('Gareth unhorsed','palomides-gareth-tristram-road',[
      ['gareth','Accepts and falls to the stranger.','Then shall I'],
      ['palomides','Throws Gareth over his horse’s croup.','that knight smote down Sir Gareth'],
    ],'Palomides’s personal name is still unrevealed in this encounter. Gareth survives to join the following conversation.'),
    scene('Dinadan declines to avenge Gareth','palomides-gareth-tristram-road',[
      ['dinadan','Refuses to face the knight who defeated the stronger Gareth.','a much bigger knight than I am'],
      ['tristram','Challenges Dinadan’s courage and announces his own intervention.','see what I shall do'],
    ],'The refusal transfers the next joust to Tristram; no additional Dinadan fall occurs here.'),
    scene('Tristram unhorses Palomides and Dinadan suspects the truth','palomides-gareth-tristram-road',[
      ['tristram','Throws the newcomer from his horse.','quite from his horse'],
      ['palomides','Falls to Tristram.','that knight'],
      ['dinadan','Infers that the seeming coward is Tristram.','deemed that it was Sir Tristram'],
    ],'Dinadan’s suspicion precedes confirmation. The feat does not instantly make the name known to every observer.'),
    scene('Palomides names himself and his enemy','palomides-gareth-tristram-road',[
      ['palomides','Draws his sword, names himself and declares hatred of Tristram.','my name is Sir Palomides'],
      ['tristram','Asks the fallen knight’s name and greatest enemy.','What knight hate ye most?'],
    ],'Palomides speaks without recognizing his opponent. His one-must-die prediction is not an actual death or a binding outcome.'),
    scene('Tristram reveals himself','palomides-gareth-tristram-road',[
      ['tristram','Openly gives his name and invites Palomides’s response.','I am Sir Tristram de Liones'],
    ],'This resolves the concealed identity for Palomides, Dinadan and Gareth within hearing. Earlier anonymous reader state must not be retroactively overwritten.'),
    scene('Palomides asks forgiveness and offers service','palomides-tristram-new-service-pledge',[
      ['palomides','Expresses regret, asks forgiveness and pledges knightly service.','I will do you knightly service'],
      ['tristram','Offers a chance to settle enmity but accepts the promised service.','so I will take you'],
    ],'No foot duel occurs. The new pledge supersedes his stated present hostility, without erasing earlier rivalry or assuming it can never return.'),
    scene('Dinadan learns the truth of Tristram’s lodging','four-knights-lonazep-road',[
      ['dinadan','Complains that Launcelot withheld the search destination.','would not Sir Launcelot tell me'],
      ['tristram','Explains that he lived in Launcelot’s own castle.','his own castle'],
    ],'Gareth and Palomides ride with them. This reports Joyous Gard’s hospitality without physically returning the company there.'),
  ]},
  {book:10,chapter:58,scenes:[
    scene('The four knights see Lonazep’s encampment','lonazep-four-hundred-tents-approach',[
      ['tristram','Sees the castle and admires its great encampment.','four hundred tents and pavilions'],
    ],'Dinadan, Gareth and Palomides remain the travelling company. Four hundred tents is not an individual occupant count or a georeferenced map survey.'),
    scene('The comparison with the earlier tournaments','four-knights-lonazep-road',[
      ['palomides','Compares Castle of Maidens and recalls Tristram’s thirty overthrows.','forjousted thirty knights'],
      ['dinadan','Compares the seven-day Surluse gathering.','dured seven days'],
    ],'This confirms the narrated seven-day duration beside the original eight-day advertisement. Both prior tournaments are reported history, not replayed scenes.'),
    scene('The Surluse prize recalled','four-knights-lonazep-road',[
      ['tristram','Asks the winner and praises Lamorak’s strength while mourning him.','it was over great pity'],
    ],'The preceding answer names Launcelot and Lamorak without an explicit speaker tag in this cut. Keep that attribution uncertain; do not create a new physically present Lamorak.'),
    scene('Tristram speaks of Lamorak’s murder','four-knights-lonazep-road',[
      ['tristram','Says respect for Arthur’s kin restrains vengeance and makes court dangerous.','unto Gareth'],
      ['gareth','Is the directly addressed brother.','I will that ye wit it'],
    ],'His revenge remains conditional. The warning does not implicate Gareth as a participant in the murder.'),
    scene('Gareth disavows his brothers’ deeds','four-knights-lonazep-road',[
      ['gareth','Names his four brothers and rejects their murderous company.','I meddle not of their matters'],
      ['tristram','Approves Gareth’s wish to have defended Lamorak.','it is well said'],
    ],'Gareth expressly excludes himself. Both men’s wish to have been there is counterfactual, not physical eyewitness evidence.'),
    scene('Palomides recounts the squire’s testimony','four-knights-lamorak-squire-report',[
      ['palomides','Reports a squire’s account: horse killed, prolonged four-on-one foot assault, Mordred’s fatal back wound.','one of his squires told me that saw it'],
    ],'The eyewitness is an absent unnamed squire; Palomides is a report recipient, not an eyewitness to the murder. The four named attackers are Gawaine, Agravaine, Gaheris and Mordred; Lamorak’s horse dies in the reported event. More than three hours is the source’s duration.'),
    scene('Tristram and Gareth grieve at the account','four-knights-lamorak-squire-report',[
      ['tristram','Is deeply distressed by the treachery.','it killeth my heart'],
      ['gareth','Renounces his brothers’ fellowship for the deed.','never love them'],
      ['palomides','Asks to change the subject because the dead cannot be restored.','his life ye may not get again'],
    ],'Tristram’s expression is figurative anguish, not a physical heart injury or death.'),
    scene('Dinadan explains the enmity towards Launcelot’s kin','four-knights-lonazep-road',[
      ['dinadan','Describes the brothers’ concealed enmity and Launcelot’s protective kin group.','except you Sir Gareth'],
    ],'The brothers’ alleged hatred is Dinadan’s analysis. Launcelot is absent but said to know the danger; no new private council is witnessed here.'),
  ]},
  {book:10,chapter:59,scenes:[
    scene('Palomides proposes that the four stand against all comers','four-knights-lonazep-party-discussion',[
      ['palomides','Proposes the four stand together against all challengers.','let us four hold together'],
    ],'Tristram, Gareth and Dinadan are the other three. This proposal does not yet assign their final tournament side.'),
    scene('Tristram argues for wisdom with valour','four-knights-lonazep-party-discussion',[
      ['tristram','Rejects the plan because numbers can overcome even great prowess.','medled with wisdom'],
    ],'His estimate of four hundred knights comes from the pavilions, not an independently enumerated roster. No refusal of all tournament participation follows.'),
    scene('The red-covered vessel comes ashore','humber-red-vessel-landing',[
      ['tristram','Reaches Humber bank with the company as a red-silk-covered vessel lands.','Humber bank'],
    ],'All four riders hear the mourning. The vessel’s red covering is material description, not proof it belongs to a previously named faction.'),
    scene('The dead knight seen upon the bed','hermance-funeral-vessel',[
      ['tristram','Boards first and sees the dead armed knight on a rich bed.','entered into that vessel'],
      ['hermance','Lies dead with a bloodied wounded head.','a dead seemly knight'],
    ],'The king’s name is disclosed in the letter next. The corpse is physically present; final model must distinguish corpse location from active person presence. The companions dismount and follow, with exact boarding positions needing final review.'),
    scene('The mariners require a promise of vengeance','hermance-funeral-vessel',[
      ['tristram','Asks about the letter and undertakes that one of the company will avenge the death.','his death shall be revenged'],
    ],'Mariners condition access on a worthy knight’s promise. The letter remains in the corpse’s hand until taken next; no named individual captain is supplied.'),
    scene('The letter of Hermance of the Red City','hermance-funeral-vessel',[
      ['tristram','Takes the letter and reads the dead king’s appeal.','took the letter out'],
    ],'The letter names Hermance, two fostered killers and the promised city/castles as reward. First-person writing does not make the corpse speak or transfer the lands before the undertaking is achieved.'),
    scene('The mariners commend their slain lord','hermance-funeral-vessel',[],
      'The unnamed mariners praise Hermance’s generosity and affection for errant knights. Tristram and the corpse remain nearby; the dead king’s former conduct is retrospective.'),
    scene('Tristram explains his obligation to Lonazep','hermance-funeral-vessel',[
      ['tristram','Explains that his promised tournament attendance prevents taking the quest himself.','I have made such a promise'],
    ],'Arthur and anticipated spectators are absent references. Tristram does not deny the grievance; the obstacle is his existing obligation.'),
    scene('Palomides accepts the enterprise and the seven-day return','hermance-funeral-vessel',[
      ['palomides','Accepts the revenge quest and promises return in seven days unless killed or maimed.','if I be unslain or unmaimed'],
      ['tristram','Assigns the undertaking subject to joining him at the tournament.','this day seven night'],
    ],'The appointment is a week ahead, not elapsed time. The mariners’ promise is now assigned to a named champion; no successful vengeance has occurred.'),
  ]},
  {book:10,chapter:60,scenes:[
    scene('Palomides sails along Humber and the three knights watch','humber-palomides-separation',[
      ['palomides','Remains aboard as the vessel sails out of sight.','left Sir Palomides in the vessel'],
      ['tristram','Watches the departure then remounts.','beheld the mariners'],
      ['gareth','Leaves the ship with Tristram and Dinadan.','Gareth'],
      ['dinadan','Stays with the shore party.','Sir Dinadan'],
    ],'The party splits: Palomides travels by water, the other three by land. Hermance’s corpse remains in the vessel unless a later transfer is stated.'),
    scene('The unarmed host offers his castle','three-knights-unnamed-host-road',[
      ['three-knights-hospitable-host','Approaches without armour but wearing a sword and invites the travellers.','nothing about him but a sword'],
    ],'All three guests exchange greetings. Unarmed here means without armour, not lacking every weapon; the sword is explicit.'),
    scene('The host recognizes Tristram at table','three-knights-unnamed-host-hall',[
      ['three-knights-hospitable-host','Recognizes the unarmed guest and grows pale and angry.','anon he knew him'],
      ['tristram','Notices the change and asks its cause.','what cheer make you'],
    ],'Gareth and Dinadan have entered and unarmed with him. Hospitality and recognition are physical events, not yet a combat.'),
    scene('The host accuses Tristram of killing his brother','three-knights-unnamed-host-hall',[
      ['three-knights-hospitable-host','Accuses the guest of fratricidal loss and threatens a later killing.','thou slewest my brother'],
      ['tristram','Does not recall the incident but offers amends if true.','I am never advised'],
    ],'The host and brother remain unnamed. Do not merge them with Persides or Darras from the shared grievance pattern.'),
    scene('The guests depart and the host follows without a shield','three-knights-host-pursuit-road',[
      ['tristram','Rearms after dinner and prepares for the following challenger.','Let him come'],
      ['dinadan','Identifies the approaching armed but shieldless rider as their host.','without shield'],
      ['three-knights-hospitable-host','Follows on a good horse with armour but no shield.','your host that will have ado'],
    ],'Gareth remains the third traveller. The host has changed from unarmoured hospitality to armed pursuit.'),
    scene('The host unhorsed','three-knights-host-pursuit-road',[
      ['three-knights-hospitable-host','Calls the challenge and is thrown over his horse’s croup.','cried and bad him abide'],
      ['tristram','Unhorses his recent host.','bare him over his horse’s croup'],
    ],'The first fall is not fatal; he rises immediately in the next span.'),
    scene('Tristram forbears the renewed attack for hospitality’s sake','three-knights-host-pursuit-road',[
      ['three-knights-hospitable-host','Remounts and strikes Tristram’s helm twice.','smote him twice hard'],
      ['tristram','Asks him to stop because he has just eaten the host’s food.','your meat and your drink within my body'],
    ],'Forbearance precedes the later answering blow. It does not mean no attack is happening.'),
    scene('The host struck down and left presumed dead','three-knights-host-pursuit-road',[
      ['tristram','Finally strikes heavily, regrets it and supposes the fallen host dead.','as I suppose he is dead'],
      ['three-knights-hospitable-host','Lies still and bleeding, apparently dead.','likely to be dead'],
    ],'Death is presumed, not explicitly certified. Retain the unresolved outcome rather than converting Tristram’s supposition into confirmed death.'),
    scene('Berrant and Segwarides approach','berrant-segwarides-three-knights-road',[
      ['hundred-knights-king','Approaches and is explicitly named Berrant le Apres.','called the King with the Hundred Knights'],
      ['segwarides-road-companion','Rides beside Berrant with servants.','the other was Sir Segwarides'],
    ],'Berrant’s alias links the existing king identity. This unqualified Segwarides needs review against the Cornwall husband and Palomides’s brother; no automatic merge is approved.'),
    scene('The history of Tristram’s gifted helm','berrant-segwarides-three-knights-road',[
      ['hundred-knights-king','Recognizes the helmet previously owned by his beloved North Wales queen.','the king had seen to fore'],
      ['dinadan','Currently carries Tristram’s helmet on his shoulder.','upon his shoulder'],
    ],'The narrated chain is North Wales queen to Isoud to Tristram, with Dinadan now carrying it. The earlier gift from Isoud is explicit; the intervening loan to Dinadan is not narrated. Distinguish bearer from owner.'),
    scene('Berrant challenges Dinadan for the helm','berrant-dinadan-helmet-challenge',[
      ['hundred-knights-king','Challenges over the helmet for its former owner’s love.','love of her that owed that helm'],
      ['dinadan','Asks why the rider wants to know its origin.','What would ye?'],
    ],'The North Wales queen is absent. Recognition of her former possession does not establish Berrant owns it now.'),
    scene('Dinadan unhorsed and the varlet tries to take the helm','berrant-dinadan-helmet-joust',[
      ['hundred-knights-king','Throws Dinadan and orders the helmet seized.','keep it'],
      ['dinadan','Falls with his horse under the challenge.','horse and all'],
      ['berrant-helmet-varlet','Begins to unbuckle the helmet on command.','went to unbuckle his helm'],
    ],'The attempted taking is interrupted next. The text shifts from carrying the helmet on a shoulder to unbuckling it; do not invent a narrated arming step.'),
    scene('Tristram refuses to surrender the helm','berrant-tristram-helmet-dispute',[
      ['tristram','Stops the servant and asserts the helmet will not leave him cheaply.','leave that helm'],
      ['hundred-knights-king','Challenges Tristram’s intervention and demands readiness.','make you ready'],
    ],'No completed seizure or gift back to Berrant occurs. Dinadan remains the fallen companion nearby.'),
    scene('Berrant twice struck down','berrant-tristram-helmet-joust',[
      ['tristram','Throws Berrant, then stuns him with a helmet blow after the king remounts.','sore stonied'],
      ['hundred-knights-king','Remounts angrily after one fall and falls again.','gat his horse lightly again'],
      ['dinadan','Jests over both their helmet-related falls.','unhappy to us twain'],
    ],'Two separate Berrant falls, not a fatal head wound. The disputed helmet remains with Tristram’s party.'),
    scene('Gareth takes the next challenge','segwarides-gareth-challenge',[
      ['segwarides-road-companion','Asks for a jousting opponent.','Who shall joust with me?'],
      ['gareth','Requests the match from Dinadan.','let me have this jousts'],
      ['dinadan','Declines the obligation despite Tristram’s protest.','I will not thereof'],
      ['tristram','Says the encounter should be Dinadan’s.','this jousts should be yours'],
    ],'Gareth takes the actual challenge; discussion does not create an extra Dinadan joust.'),
    scene('Gareth falls and Tristram unhorses Segwarides','segwarides-gareth-tristram-jousts',[
      ['gareth','Falls with his horse against Segwarides.','Gareth and his horse to the earth'],
      ['segwarides-road-companion','Throws Gareth then falls to Tristram.','gave him a fall'],
      ['dinadan','Again refuses the next match.','I will not thereof'],
      ['tristram','Answers the challenge and leaves the opponents on foot.','Then will I'],
    ],'Both Berrant and Segwarides are left dismounted, not dead. Gareth remains able to travel to the castle.'),
    scene('The welcome at Joyous Gard and Dinadan’s complaint','joyous-gard-three-knights-return',[
      ['tristram','Insists Gareth accept castle hospitality.','would not suffer him to depart'],
      ['gareth','Initially hesitates from courtesy, then enters and unarms.','would not of his courtesy'],
      ['dinadan','Complains to Isoud about carrying the troublesome helmet and being mocked.','ever he bare Sir Tristram’s helm'],
      ['isoud-ireland','Receives Dinadan’s account amid laughter.','afore La Beale Isoud'],
    ],'Palomides remains on his separate ship quest. The helmet’s detailed final storage is not supplied after the report.'),
  ]},
  {book:10,chapter:61,scenes:[
    scene('Palomides reaches the coastal castle before dawn','palomides-humber-seacoast-castle-arrival',[
      ['palomides','Sleeps aboard until the mariners wake him before dawn at a coastal castle.','early in the morning, afore day'],
    ],'The narrative resumes the voyage while the other three are at Joyous Gard. The mariners are living attendants and Hermance’s body remains aboard unless moved later.'),
    scene('The horn and the welcome from the walls','palomides-coastal-castle-gate',[
      ['palomides','Blows the mariners’ given horn and receives a wall-top welcome.','the mariners had given him'],
    ],'The horn passes to Palomides as a signal object. Many unnamed knights stand on the walls; their welcome does not put them all outside the gate.'),
    scene('The meal and the daily mourning','palomides-coastal-castle-hall',[
      ['palomides','Enters at daylight, receives food and asks about the surrounding mourning.','What may this mean?'],
    ],'The collective sorrow is heard physically in the castle. No new death occurs during his meal.'),
    scene('Ebel praises Hermance’s generosity','palomides-ebel-hermance-account',[
      ['ebel','Introduces himself in narration and explains the daily mourning for Hermance.','Sir Ebel'],
    ],'Palomides is the direct listener. The dead king’s generosity and sports are retrospective; he does not appear alive in the hall.'),
    scene('The warning about the king’s estranged kin','palomides-ebel-hermance-account',[
      ['ebel','Argues that neglecting his own kin left the king vulnerable.','cherished them of his blood'],
    ],'This political explanation is Ebel’s appraisal, not a new punishment or proof every relative shared the same grievance.'),
    scene('The two favoured knights’ rise recounted','palomides-ebel-hermance-account',[
      ['palomides','Asks how and by whom the king was killed.','in what manner was your lord slain'],
      ['ebel','Describes two fostered men monopolizing rule and excluding royal kin.','brought up of children two men'],
    ],'The two favoured knights are retrospective actors. Their names and exact family origins are not both supplied yet.'),
    scene('The excluded kinsmen and the usurpation plot','palomides-ebel-hermance-account',[
      ['ebel','Explains the plot through a warning about entrusting power to lowborn favourites.','Give a churl rule'],
    ],'Retain the class prejudice as the speaker/source’s outlook rather than endorsing it as a general truth. No new usurpation is physically enacted in the hall.'),
    scene('The hunt and Helius’ attack at the well','palomides-ebel-hermance-account',[
      ['ebel','Reports Helius’s sudden spear attack on the dismounted drinking king.','that one that hight Helius'],
    ],'The killing attack is reported here, with a body wound distinct from the earlier description of the corpse’s head wounds. Do not invent a witnessed extra attack to reconcile them; both accomplices are blamed for the plan.'),
    scene('Ebel finds the wounded king and brings him to the ship','palomides-ebel-hermance-account',[
      ['ebel','Reports finding Hermance alive but mortally wounded and placing him aboard.','in that same ship I put him alive'],
    ],'Ebel directly witnessed the aftermath, not necessarily Helius striking. Hermance’s later corpse state follows a period of survival for the dictated letter.'),
    scene('Hermance dictates the letter','palomides-ebel-hermance-account',[
      ['ebel','Recounts the dying king’s request that he write the appeal.','for to write a letter'],
    ],'The letter’s scribe is now identified as Ebel. The first-person recollection does not move Palomides into the past shipboard dictation scene.'),
  ]},
  {book:10,chapter:62,scenes:[
    scene('The dictated letter of Hermance','palomides-ebel-hermance-account',[],
      'Retained text of the dead king’s dictated appeal offers lands and rents to the avenger. Ebel recounts it to Palomides; the first-person letter is not a resurrected speaker or a present royal grant ceremony.'),
    scene('The king’s final instructions for the ship','palomides-ebel-hermance-account',[
      ['ebel','Explains writing the letter, Hermance’s communion and the directions for the vessel.','I wrote by my lord’s commandment'],
    ],'The tense around death and “he commanded” is compressed recollection, not a claim the corpse issued new orders. Preserve the source wording and the directed route down Humber toward Logris.'),
    scene('Ebel asks Palomides to avenge the king','palomides-ebel-hermance-account',[
      ['ebel','Asks vengeance and promises the people will accept a victorious champion as lord.','take you for their lord'],
    ],'Palomides is the direct addressee; the lordship remains conditional on defeating the killers.'),
    scene('Palomides explains Tristram’s part in the enterprise','palomides-ebel-hermance-account',[
      ['palomides','Explains the letter-reading and delegated quest, asking where to find the traitors.','by his commandment I came hither'],
    ],'Tristram is described as a foremost knight without a present appearance in the castle. Palomides’s emotion does not delay his declared undertaking.'),
    scene('The route to the Delectable Isle and the threatened castle','palomides-ebel-route-instructions',[
      ['ebel','Directs Palomides by ship to the Delectable Isle near Red City.','unto the Delectable Isle'],
    ],'Ebel’s castle remains held against threats and is promised with the successful lordship. Proximity does not justify identical markers for island, city and castle.'),
    scene('The charge to hold the castle and the promised avengers','palomides-ebel-route-instructions',[
      ['palomides','Orders the castle held and predicts Tristram or Launcelot would avenge his death if he falls.','look ye keep well this castle'],
    ],'His possible death is conditional. Neither named friend has promised or begun a rescue in this span.'),
    scene('The rival claimant to the quest comes from another ship','palomides-hermind-ship-landing',[
      ['palomides','Leaves Ebel’s castle and meets another armed claimant near the city.','departed from that castle'],
      ['hermind','Comes from a ship and claims prior right to the quest.','mine it was'],
    ],'The rival’s identity is disclosed next chapter. He arrives from another vessel, not as Ebel secretly following.'),
    scene('The dispute over the right to the enterprise','palomides-hermind-ship-landing',[
      ['palomides','Explains his pledge at the corpse and accepts a deciding duel.','I assent me'],
      ['hermind','Proposes the better fighter take the undertaking.','let him take the battle'],
    ],'Prior ownership of the quest is disputed, not independently established. The duel does not concern inherited ownership of every royal holding yet.'),
    scene('The hour-long sword battle','palomides-hermind-duel',[
      ['palomides','Fights over an hour and forces the other man to his knees.','more than an hour'],
      ['hermind','Is driven to kneel under a heavy stroke.','kneel upon his knees'],
    ],'Both use swords and shields. No horse charge or death is narrated.'),
    scene('The defeated knight yields the enterprise and asks a name','palomides-hermind-duel',[
      ['hermind','Asks a halt and concedes the quest to the stronger knight.','hold thy hand'],
      ['palomides','Stops and names himself an Arthurian Round Table knight.','of the Table Round'],
    ],'The self-description differs from the earlier denial of Arthur’s court; no admission ceremony is supplied in between. Retain the claim without fabricating induction or rewriting the earlier statement.'),
  ]},
  {book:10,chapter:63,scenes:[
    scene('Hermind reveals his kinship and name','palomides-hermind-post-duel',[
      ['hermind','Names himself Hermance’s brother and Lamorak’s near cousin.','my name is Sir Hermind'],
    ],'Palomides now learns the claimant is royal kin. His preference for Lamorak shows he has not heard the death news yet.'),
    scene('The charge to seek an avenger if Palomides dies','palomides-hermind-post-duel',[
      ['palomides','Directs Hermind to Launcelot or Tristram if he dies and hints Lamorak is gone.','never see in this world'],
    ],'The avenger request is conditional; no death or actual mission to either friend has occurred.'),
    scene('Hermind learns of Lamorak’s murder','palomides-hermind-lamorak-news',[
      ['hermind','Grieves and infers multiple attackers.','not one for one'],
      ['palomides','Names the four killers and explicitly excludes absent Gareth.','Gareth, the fifth brother was away'],
    ],'The report is repeated to a new listener. It does not create another murder or implicate Gareth through kinship alone.'),
    scene('Palomides and Hermind sail to different landings','delectable-isle-red-city-split-landings',[
      ['palomides','Sails and lands at the Delectable Isle.','arrived up at the Delectable Isle'],
      ['hermind','Lands separately at Red City and announces the champion.','arrived up at the Red City'],
    ],'Different endpoints are explicit. The following citizens hear Hermind’s report before Palomides personally reaches the city.'),
    scene('The Red City sends its challenge to the brothers','red-city-champion-challenge-dispatch',[],
      'The joyful citizens appoint an unnamed messenger to summon the two brothers to fight the new champion. Hermind’s report motivates the dispatch; no acceptance or battle occurs in this span.'),
    scene('Helius and Helake ask whether the champion is Launcelot’s kin','helius-helake-nearby-castle-message',[
      ['red-city-brothers-challenge-messenger','Reports the challenge and denies the champion belongs to Launcelot’s kin.','He is none of that blood'],
    ],'Both brothers hear and fear the Launcelot family specifically. Their personal names are disclosed below, and both need final cast entries; the nearby castle is distinct from Red City.'),
    scene('The brothers accept and appoint the day','helius-helake-nearby-castle-message',[
      ['red-city-brothers-challenge-messenger','Names Palomides and states he is unbaptized.','his name is Sir Palomides'],
    ],'The brothers threaten to prevent his baptism and appoint a meeting within two days. Their threat is not a death or proof Palomides never later converts.'),
    scene('The city receives Palomides','red-city-palomides-welcome',[
      ['palomides','Arrives to a warm welcome and public assessment of his strength.','unmaimed of his limbs'],
    ],'The source explicitly calls him physically intact here. Civic praise of his character does not complete baptism or erase his earlier admitted ambitions.'),
    scene('The two conditions of Palomides’ baptism vow','narrative-commentary',[],
      'Explains both completing the Questing Beast and seven listed battles as conditions before baptism. The earlier speech named only seven battles; preserve the fuller account without inventing a completed beast capture. Merlin’s prophecy is retrospective, not a present appearance.'),
    scene('Helius and Helake arrive with forty knights','red-city-brothers-lists-arrival',[
      ['helius','Arrives with his brother and forty supporting knights.','the one hight Helius'],
      ['helake','Is the second brother in the armed party.','the other hight Helake'],
    ],'The appointment was within two days and arrival is within the third; preserve the timing language without fabricating exact calendar dates. Their low birth is the narrator’s class description, separate from the stated fighting prowess.'),
    scene('The accusation and the brothers’ admission','red-city-hermance-vengeance-lists',[
      ['palomides','Formally accuses both brothers of murdering Hermance.','Be ye the two brethren'],
      ['helius','Admits the killing with Helake and threatens the challenger.','we are the same knights'],
      ['helake','Joins the explicit admission and threat.','Sir Helius and Sir Helake'],
    ],'The confession confirms their shared responsibility. Palomides’s wish not to die unbaptized is not a ritual performed in the lists.'),
  ]},
  {book:10,chapter:64,scenes:[
    scene('The charge and Helake’s mortal wound','red-city-hermance-vengeance-lists',[
      ['palomides','Charges the brothers and pierces Helake’s shield and breast.','through the breast'],
      ['helake','Receives the mortal spear wound and falls.','smote Helake'],
    ],'The heading confirms both brothers are slain, but Helake’s precise last breath is not separately narrated. Helius remains mounted and delays his own spear attack.'),
    scene('Helius unhorses and rides over Palomides','red-city-hermance-vengeance-lists',[
      ['helius','After seeing Helake helpless, unhorses and repeatedly rides over Palomides.','twice or thrice'],
      ['palomides','Falls under Helius’s spear attack and trampling.','quite from his saddle'],
    ],'The narrator attributes Helius’s initial restraint to pride, not mercy. Palomides remains alive to pull down the horse.'),
    scene('The horse pulled down by its bridle','red-city-hermance-vengeance-lists',[
      ['palomides','Grabs Helius’s bridle and helps pull the rearing horse over.','gat the horse of Sir Helius by the bridle'],
      ['helius','Falls with the horse.','they fell both to the earth'],
    ],'The horse is not explicitly killed. The action converts the fight to foot combat.'),
    scene('The sword battle on foot','red-city-hermance-vengeance-lists',[
      ['helius','Rises and strikes Palomides to one knee.','a great stroke upon the helm'],
      ['palomides','Continues the fierce foot fight with repeated mutual falls.','fell both grovelling'],
    ],'The boars are a simile. Neither kneeling nor falling proves surrender.'),
    scene('Palomides weakens and the citizens mourn','red-city-hermance-vengeance-lists',[
      ['palomides','Weakens after two uninterrupted hours.','faint and weary'],
      ['helius','Strengthens and drives his opponent across the field.','doubled his strokes'],
    ],'Citizens fear the champion will die while the opposing group rejoices. Their feared outcome is not an actual death.'),
    scene('The people’s grief renews Palomides’ strength','red-city-hermance-vengeance-lists',[
      ['palomides','Sees the people’s distress, rallies and answers with repeated helmet blows.','bare up his shield'],
      ['helius','Receives the renewed blows.','looked Sir Helius in the visage'],
    ],'The reported hundred strokes is the source’s count/rhetoric. Emotional resolve does not supply a magical healing or new weapon.'),
    scene('Helius beheaded and the city rejoices','red-city-hermance-vengeance-lists',[
      ['palomides','Throws Helius, removes his helm and beheads him.','departed his head from the body'],
      ['helius','Dies by the explicit beheading.','he fell to the earth grovelling'],
    ],'This completes the brothers’ defeat. The citizens’ celebration follows actual success rather than the earlier conditional hope.'),
    scene('The citizens offer homage','red-city-palomides-lodging-homage',[
      ['palomides','Is escorted to lodging and receives the people’s allegiance.','all the people became his men'],
    ],'The promised lordship is now accepted by the community. No individual citizen roster or private-property transfer beyond the source’s collective allegiance is invented.'),
    scene('Palomides explains his obligation to Lonazep','red-city-palomides-departure-counsel',[
      ['palomides','Asks the people to keep Hermance’s lordship while he fulfills his tournament promise.','I may not as at this time abide'],
    ],'His absence is temporary duty, not repudiation of every accepted obligation. Arthur is the future tournament patron, not in the city.'),
    scene('The offer of goods declined','red-city-palomides-departure-counsel',[
      ['palomides','Declines staying despite the offer of a third of the citizens’ goods.','would not abide'],
    ],'No one-third property seizure or payment is completed. The sorrowful offer remains conditional on his remaining.'),
    scene('The return by Ebel’s castle and Lonazep','palomides-ebel-lonazep-humber-return',[
      ['palomides','Visits Ebel’s castle, then Lonazep, and crosses Humber after finding Tristram absent.','took his way over Humber'],
    ],'The span compresses three route stages. Ebel is the named lieutenant but not assigned new dialogue; no unsupported geographic precision should be inferred.'),
    scene('Palomides’ arrival reported in Joyous Gard','joyous-gard-palomides-town-report',[
      ['joyous-gard-palomides-news-man','Reports a newly arrived goodly knight by his identifying signs.','all the tokens of him'],
      ['tristram','Receives the report under his standing arrival rule.','What manner of man'],
      ['dinadan','Identifies Palomides from the description.','That is Palomides'],
    ],'Palomides is in the town, not yet in this private discussion. Isoud is stated at Joyous Gard in the opening context, without necessarily speaking here.'),
    scene('Dinadan welcomes Palomides for the night','joyous-gard-dinadan-palomides-lodging',[
      ['tristram','Sends Dinadan to greet the arrival.','Go ye to him'],
      ['dinadan','Finds and welcomes his friend.','Dinadan went unto Sir Palomides'],
      ['palomides','Shares the joyful meeting and overnight lodging.','they lay together that night'],
    ],'Tristram remains the dispatcher, not explicitly a third overnight bedchamber occupant. Shared lodging is not by itself a new sexual relationship.'),
    scene('The four knights together at breakfast','joyous-gard-four-knights-breakfast',[
      ['tristram','Comes with Gareth early and finds the two in bed.','came Sir Tristram'],
      ['gareth','Joins the morning visit.','Sir Gareth'],
      ['dinadan','Rises with his companion for breakfast.','they arose'],
      ['palomides','Is present among the four at breakfast.','brake their fast'],
    ],'The four-man company is physically reunited. Isoud is not explicitly placed at this breakfast by the sentence alone.'),
  ]},
  {book:10,chapter:65,scenes:[
    scene('Tristram and Palomides ride unarmed into the woods','tristram-palomides-recreation-well',[
      ['tristram','Invites Palomides to recreation and rides with him to a well.','ride into the fields and woods'],
      ['palomides','Accompanies the agreed forest excursion.','they were accorded'],
    ],'The next dialogue explicitly calls them unarmed, despite the earlier armed-hunting precaution. Preserve the new circumstance rather than silently supplying armour.'),
    scene('The stranger demands their names','tristram-palomides-recreation-well',[
      ['breuse-saunce-pite','Arrives armed and threatens Tristram over withheld identities.','thou shalt die of my hands'],
      ['tristram','Declines to identify the Joyous Gard knights or the pair.','we list not to tell thee'],
    ],'The attacker’s name is disclosed by Epinogris later. Courtesy greeting becomes a threat; no instant recognition from earlier encounters should be assumed.'),
    scene('Palomides overturns the attacker’s horse','tristram-palomides-recreation-well',[
      ['palomides','Intercepts the spear attack by striking the horse sideways, then dismounts with sword.','smote his horse traverse'],
      ['breuse-saunce-pite','Falls with his mount before he can spear Tristram.','man and horse fell'],
    ],'Unarmed here does not mean lacking a sword. The horse’s fall is not an explicit death.'),
    scene('The attacker spared and his spear taken','tristram-palomides-recreation-well',[
      ['tristram','Stops the killing, orders the spear confiscated and permits departure.','take away his spear'],
    ],'Palomides is the commanded rescuer and Breuse the spared man. The spear is removed from the attacker; exact later storage is not given.'),
    scene('Tristram names himself and Palomides','tristram-palomides-recreation-well',[
      ['tristram','Gives both names to the recovering attacker.','this knight’s name is Sir Palomides'],
      ['breuse-saunce-pite','Remounts and flees before they can ask his name.','should not ask him his name'],
    ],'The two friends disclose themselves but do not learn the stranger’s identity from him.'),
    scene('Epinogris reveals the escaped knight’s identity','epinegris-breuse-recreation-well-pursuit',[
      ['epinegris','Arrives pursuing Breuse and names him for the pair.','his name is Breuse Saunce Pité'],
      ['tristram','Reports the red-covered shield left less than a quarter hour ago.','not a quarter of an hour'],
      ['palomides','Regrets sparing his hated enemy.','escaped mine hands'],
    ],'Epinogris/Epinegris is the earlier azure-shielded lover. He resumes pursuit; the report of a red shield case belongs to Breuse’s disguise, not a new identity.'),
    scene('The Red City adventure recounted','joyous-gard-red-city-report',[
      ['tristram','Returns with three fellows and praises Palomides’s successful battle.','his three fellows'],
      ['palomides','Recounts the Red City enterprise.','how he sped at the Red City'],
    ],'Gareth and Dinadan are now included in the three-fellow company, though only two riders began the excursion. Preserve their reappearance without inventing an unseen woodland reunion.'),
    scene('The two pavilions planned for Lonazep','joyous-gard-lonazep-pavilion-plan',[
      ['tristram','Orders two pavilions set beside Lonazep’s well for Isoud.','his two pavilions'],
      ['dinadan','Approves the arrangement.','It is well said'],
      ['palomides','Is inwardly overcome at news Isoud will be there but speaks little.','his heart was ravished'],
    ],'Isoud is an intended occupant until arrival. The passage’s arrival wording repeats after the preceding return summary; do not invent an extra round trip.'),
    scene('Palomides brought before Isoud','joyous-gard-palomides-isoud-meal',[
      ['tristram','Takes Palomides by the finger and persuades him into the castle.','took him by the finger'],
      ['palomides','Is almost speechless before Isoud and cannot eat.','Palomides might not eat'],
      ['isoud-ireland','Is present before the lovelorn visitor.','saw La Beale Isoud'],
    ],'His emotional reaction is not a medical diagnosis or proof she reciprocates. The meal supplies ample hospitality despite his inability to eat.'),
    scene('The richly dressed party departs','joyous-gard-lonazep-party-departure',[
      ['tristram','Leaves next morning with three squires.','three squires'],
      ['isoud-ireland','Travels richly dressed with three gentlewomen.','three gentlewomen'],
    ],'The four knights, queen, three squires, three gentlewomen and equipment-bearing varlets form the stated party. Do not collapse all attendants into the earlier two squires or add an unnamed army.'),
    scene('Galihodin and his twenty knights approach','galihodin-lonazep-party-road',[
      ['galihodin','Approaches with twenty knights and proposes taking the lady.','twenty knights with him'],
    ],'One companion urges a message first. This Galihodin’s later Surluse kingship and kinship refine identity, but should not automatically merge every earlier similar name.'),
    scene('The challenge for the lady','galihodin-lonazep-party-message',[
      ['galihodin-challenge-squire','Delivers a demand to joust or lose Isoud.','lose their lady'],
      ['tristram','Requires an equal-number challenge rather than accepting seizure.','as many as we be'],
    ],'Isoud is a threatened companion, not transferred property. The agreed four opponents are selected from a larger twenty-man party.'),
    scene('Palomides takes the four encounters','galihodin-lonazep-party-message',[
      ['palomides','Asks to face all four opponents.','undertake them all four'],
      ['tristram','Grants the request and sends the answer back.','at your pleasure'],
    ],'The squire is the messenger addressed at the end. No actual joust occurs until the next chapter.'),
  ]},
  {book:10,chapter:66,scenes:[
    scene('Palomides unhorses Galihodin and his three companions','galihodin-palomides-four-jousts',[
      ['palomides','Throws all four with his spear remaining intact.','always Sir Palomides’ spear was whole'],
      ['galihodin','Falls hard with his horse in the first joust.','both horse and man'],
    ],'The other three challengers are unnamed. No deaths are stated despite the first horrible fall.'),
    scene('Galihodin prevents further attack','galihodin-palomides-four-jousts',[
      ['galihodin','Stops six more followers seeking revenge.','none of you all meddle'],
      ['palomides','Remains ready while the further challenge is withdrawn.','ready to joust'],
    ],'Six additional men are ready, but no six extra jousts occur. The leader respects the opponent’s quality after defeat.'),
    scene('Palomides returns to Tristram','tristram-palomides-road-praise',[
      ['palomides','Returns after no further opponents step forward.','rode unto Sir Tristram'],
      ['tristram','Praises his successful defense.','Right well have ye done'],
    ],'The rest of the travelling party remains nearby. The praise creates no new formal title or transferred possession.'),
    scene('Galihodin’s title and kinship explained','narrative-commentary',[],
      'The narrator identifies Galihodin as a Surluse king and near cousin of the haut prince. Keep the two men distinct; this is identity background, not a present coronation.'),
    scene('Gawaine and his three companions appear','gawaine-four-knights-lonazep-road',[
      ['tristram','Travels with Palomides and Isoud into sight of four opponents.','Sir Tristram, Sir Palomides, and La Beale Isoud'],
      ['gawaine','Is the first opposing rider.','Sir Gawaine'],
      ['uwaine-morgan-son','Is named as the second rider.','Sir Uwaine'],
      ['sagramore','Is third in the spear-bearing company.','Sir Sagramore le Desirous'],
      ['dodinas','Completes the four opponents.','Dodinas le Savage'],
    ],'Uwaine lacks a qualifier and needs final identity confirmation. Gareth, Dinadan and the attendants remain in the broader travelling party even though this sentence singles out three principals.'),
    scene('Palomides requests the four encounters','gawaine-four-knights-lonazep-road',[
      ['palomides','Asks to face all four while he can remain mounted.','so long as he might hold him on horseback'],
      ['tristram','Agrees and promises support if he falls.','increase your worship'],
    ],'The fallback rescue is conditional. No party allegiance in the later main tournament is established by these roadside opponents.'),
    scene('The four knights unhorsed','gawaine-four-knights-lonazep-road',[
      ['palomides','Throws all four using multiple spears.','with divers spears'],
      ['gawaine','Falls with his horse.','Sir Gawaine to the earth'],
      ['uwaine-morgan-son','Is defeated in the same sequence.','served Uwaine'],
      ['dodinas','Falls among the four.','Sir Dodinas'],
      ['sagramore','Is likewise unhorsed.','and Sagramore'],
    ],'Different spears distinguish this series from the earlier single intact spear. Tristram’s party rides away; no named opponent dies.'),
    scene('The defeated parties compare the white-horsed knight','galihodin-gawaine-defeat-comparison',[
      ['galihodin','Returns with ten knights and recounts his defeat.','with his ten knights'],
      ['gawaine','Infers the white rider is Tristram or Palomides and identifies Isoud.','either he upon the white horse'],
    ],'The group was earlier twenty; only ten accompany this later meeting, with no deaths explaining the reduction. The actual victor was Palomides. Their inference stays uncertain until the later misleading sighting.'),
    scene('The party reaches the pavilions at the well','lonazep-well-two-pavilions',[
      ['tristram','Reaches the prepared pavilions and dismounts with his party.','his two pavilions were set'],
    ],'The ordered camp is now physically established beside the well, among many other pavilions. Final cast must carry the full travelling party and its attendants.'),
    scene('Tristram borrows the white horse to ride into Lonazep','lonazep-camp-to-castle-news-ride',[
      ['tristram','Borrows Palomides’s white horse for a news-gathering ride.','Sir Palomides’ white horse'],
      ['dinadan','Accompanies Tristram into Lonazep.','Sir Tristram and Sir Dinadan rode'],
      ['palomides','Stays at the pavilions with Gareth and Isoud.','left there Sir Palomides'],
      ['gareth','Remains in camp beside Isoud.','Sir Gareth with La Beale Isoud'],
      ['isoud-ireland','Stays at the well camp during the two-man visit.','La Beale Isoud'],
    ],'Mount lending explains the next chapter’s mistaken attribution. Do not automatically equate this white horse with the earlier gifted mount unless the source links them.'),
    scene('The horn summons the opposing kings’ council','lonazep-opposing-kings-council',[
      ['dinadan','Hears the horn within the castle.','heard a great horn blow'],
      ['tristram','Asks a knight why the leaders are gathering.','What meaneth the blast'],
      ['lonazep-council-explaining-knight','Names the opposing kings and their council.','hold against King Arthur'],
    ],'Ireland, Surluse, Listinoise, Northumberland and the best part of Wales are the named groups. Reported council membership needs individual identity resolution before final casts.'),
    scene('Marhalt proposes separate standards and mutual aid','lonazep-opposing-kings-council',[
      ['marhalt-ireland-king','Speaks as Ireland’s king and father of the dead Marhaus, urging separate standards.','whose name was Marhalt'],
      ['tristram','Overhears the plan for each lord to support his natural followers.','might hear it'],
    ],'Marhalt is explicitly named; do not silently replace him with Anguish or retroactively settle every earlier unnamed Irish king. Marhaus is an absent dead son, not the living speaker.'),
    scene('Tristram rides to hear Arthur’s plans','lonazep-arthur-council-approach',[
      ['tristram','Leaves the rival council and rides to Arthur to hear his strategy.','rode unto King Arthur'],
    ],'Dinadan’s individual continuation from the shared visit is not stated here. The source supplies no covert theft of written plans.'),
  ]},
  {book:10,chapter:67,scenes:[
    scene('Gawaine and Galihodin mistake the rider of the white horse','lonazep-arthur-white-horse-misidentification',[
      ['gawaine','Tells Arthur the green rider on the white horse defeated them.','That same green knight'],
      ['galihodin','Joins the mistaken attribution of the earlier falls.','Sir Gawaine and Sir Galihodin'],
      ['arthur','Hears the claim.','Well, said Arthur'],
      ['tristram','Is the now white-mounted rider mistaken for the earlier victor.','Sir Tristram was not so soon come'],
    ],'Palomides caused the falls; Tristram now borrows his mount. Their shared green equipment compounds the error without making the report factually true.'),
    scene('Tristram declines to give Arthur his name','lonazep-arthur-anonymous-interview',[
      ['arthur','Calls the rider and asks his name.','what was his name'],
      ['tristram','Refuses the name and rides away.','ye shall not wit my name'],
    ],'The king’s earlier acquaintance does not override this narrated failure of recognition in current equipment.'),
    scene('Griflet sent to request a private audience','lonazep-griflet-tristram-message',[
      ['arthur','Sends Griflet for a private conversation with the stranger.','speak with me betwixt us'],
      ['griflet','Overtakes Tristram and relays the invitation.','secretly apart'],
    ],'The private audience is requested, not yet held. Griflet remains messenger rather than a substitute impersonating the anonymous rider.'),
    scene('The condition for returning to Arthur','lonazep-arthur-anonymous-interview',[
      ['tristram','Agrees to return if his name is not pressed and continues to conceal it.','without a cause I will not hide my name'],
      ['griflet','Assures him the king will not greatly insist.','I shall undertake'],
      ['arthur','Again asks why the name is hidden.','what is the cause'],
    ],'The assurance is qualified and the king does ask why, not directly extracting a name. Keep the subtle dialogue without inventing a disclosure.'),
    scene('Tristram leaves his tournament allegiance undecided','lonazep-arthur-anonymous-interview',[
      ['arthur','Asks which side the knight will support.','Upon what party'],
      ['tristram','Defers the decision until the field and returns to his pavilions.','I wot not yet'],
    ],'His audience with Arthur does not already commit him to Arthur’s party. Tomorrow’s action will establish the choice.'),
    scene('The young knights begin the preliminary jousts','lonazep-preliminary-day-field',[
      ['tristram','Arms in green with the company and enters the field.','armed them all in green'],
    ],'Young knights begin preliminary jousts, distinct from the following main tournament day. The whole four-man company’s colour is now explicit.'),
    scene('Gareth asks leave to break a spear','lonazep-preliminary-day-field',[
      ['gareth','Asks permission to joust rather than return with an unused spear.','bear his spear whole again'],
      ['tristram','Laughs and grants leave.','do your best'],
    ],'Only Gareth elects this preliminary match. His companions’ abstention does not mean they are absent.'),
    scene('Gareth and Selises fall together','lonazep-preliminary-day-field',[
      ['gareth','Shares a severe horse-and-rider fall.','both bruised and hurt'],
      ['selises','Is identified as the hundred-knights king’s nephew and falls with Gareth.','his name was Selises'],
    ],'Both are hurt but alive. The king’s kinship is explicit; do not merge Selises with Sauseise from similar names alone.'),
    scene('The two knights helped up by their companions','lonazep-preliminary-day-field',[
      ['hundred-knights-king','Helps Selises up.','halp Selises up'],
      ['tristram','Helps Gareth with Palomides.','Sir Tristram and Sir Palomides'],
      ['palomides','Assists the fallen Gareth.','halp up Gareth again'],
    ],'The two injured jousters remain physical recipients. Recovery from the ground is not full healing of the bruises.'),
    scene('Isoud sees Gareth’s bruised face','lonazep-well-pavilions-gareth-care',[
      ['gareth','Returns, is unhelmed and complains that none rescued him.','I had a great buffet'],
      ['isoud-ireland','Sees his bruised face and asks what happened.','bruised in the face'],
    ],'Tristram and Palomides escort him. Gareth’s rescue complaint refers to combat support, not a denial that the two just helped him up.'),
    scene('Palomides counsels rest until the main jousts','lonazep-well-pavilions-gareth-care',[
      ['palomides','Explains the preliminary context and advises recovery before tomorrow.','refresh yourself'],
      ['gareth','Promises to compete if able to mount.','an I may bestride mine horse'],
    ],'The promise is expressly conditioned on physical ability. Do not clear his injuries automatically or count the preliminary as the first main day.'),
  ]},
  {book:10,chapter:68,scenes:[
    scene('The four knights choose to oppose Arthur’s party','lonazep-four-knights-night-counsel',[
      ['tristram','Asks the best side and accepts Palomides’s advice.','so will we do'],
      ['palomides','Chooses opposition to Arthur because stronger opponents offer more honour.','against King Arthur'],
    ],'Gareth and Dinadan assent with the four. This now fixes the previously deferred choice; Launcelot’s kin are projected opponents, not present council members.'),
    scene('The green equipment and Isoud’s veiled place at the window','lonazep-isoud-bay-window-arrival',[
      ['tristram','Arms in green with the four-knight company.','green trappours, shields and spears'],
      ['isoud-ireland','Wears green, keeps her face veiled and takes the viewing window.','she was wimpled'],
    ],'Her three damsels wear the same colour and accompany her. The four escort her before riding to battle; final endpoints must separate window spectators from field riders.'),
    scene('Arthur and Launcelot speculate about the green company','lonazep-arthur-green-company-speculation',[
      ['arthur','Asks Launcelot who the knights and queen are.','what were these knights'],
      ['launcelot','Infers Tristram, Palomides and Isoud but says he cannot be certain.','I cannot say you in certain'],
    ],'The prose says three knights ride to the Scottish side after four entered; preserve that count wording without deleting a companion. Knowledge remains conjectural.'),
    scene('The empty Round Table seats inspected','lonazep-round-table-absence-check',[
      ['arthur','Orders Kay to check the named empty seats.','how many knights'],
      ['kay','Reports ten absent knights but supplies nine names.','there lacked ten knights'],
    ],'The list is Tristram, Palomides, Percivale, Gaheris, Epinogris, Mordred, Dinadan, La Cote Male Taile and Pelleas. Retain the ten-versus-nine discrepancy. Written seat vacancy is not physical proof each person is absent from the entire tournament region.'),
    scene('Edward and Sadok request the opening jousts','lonazep-arthur-opening-joust-request',[
      ['edward-orkney','Asks opening honours with his brother.','Sir Edward'],
      ['sadok-orkney','Is Edward’s brother and Gawaine’s cousin from Orkney.','Sir Sadok'],
      ['arthur','Grants the request.','I am pleased'],
    ],'This explicitly Orkney Sadok is not automatically the Cornwall rescuer Sadok. Their brotherhood and cousin relation must remain source-specific.'),
    scene('The two kings unhorsed','lonazep-main-first-day-field',[
      ['edward-orkney','Throws the Scottish king.','smote the king of Scots'],
      ['scots-lonazep-king','Falls from his horse in the opening.','quite from his horse'],
      ['sadok-orkney','Unhorses North Wales’s king.','smote down the king of North Wales'],
      ['north-wales-king','Receives a heavy fall.','a wonder great fall'],
      ['palomides','Is angered by Arthur’s party’s acclaim.','passing wroth'],
    ],'Tristram and Palomides are on the Scottish side. No explicit name for the Scottish king is supplied here.'),
    scene('Palomides unhorses Edward and Sadok','lonazep-main-first-day-field',[
      ['palomides','Throws both Orkney brothers with one spear.','with the same spear'],
      ['edward-orkney','Falls with his horse under the first strike.','his horse might not stand'],
      ['sadok-orkney','Falls over his mount’s croup next.','Sir Sadok over his horse’s croup'],
    ],'Neither opponent is named dead. This spear remains intact for the second strike.'),
    scene('Gawaine praises the knight on the white horse','lonazep-arthur-gawaine-observation',[
      ['arthur','Marvels at the green knight’s strength.','what knight is that'],
      ['gawaine','Predicts more prowess and recalls his own earlier defeat.','within these two days'],
    ],'His reference to four cousins conflicts with the immediately narrated two named opening falls. Keep the speech rather than inventing two missing jousts or silently changing the number.'),
    scene('Tristram on the black horse and his companions’ victories','lonazep-main-first-day-field',[
      ['tristram','Now rides black and throws four Orkney knights with one spear.','upon a black horse'],
      ['gareth','Unhorses one good knight despite yesterday’s bruises.','Sir Gareth and Sir Dinadan'],
      ['dinadan','Also wins one joust.','every each of them'],
      ['arthur','Praises the black-mounted fighter.','mightily and marvellously well'],
      ['gawaine','Says the knight has only begun.','began not yet'],
    ],'Tristram no longer rides the borrowed white horse; the return of that mount to Palomides is implicit in the stated new positions, not a fabricated handoff scene.'),
    scene('The kings rehorsed and Tristram enters the press','lonazep-main-first-day-field',[
      ['tristram','Has the two fallen kings remounted and then attacks the Orkney press.','horse again the two kings'],
    ],'The Scottish and North Welsh kings are recipients. Tristram strips shields and helms amid many falls; no exhaustive named casualty list is supplied.'),
    scene('The four green knights press the attack','lonazep-main-first-day-field',[
      ['palomides','Fights strongly on the other side of the press.','failed not upon the other side'],
      ['arthur','Compares Tristram, Palomides and the other two to fierce animals.','eager wolves'],
    ],'Tristram is black-mounted, Palomides white-mounted, Gareth and Dinadan active beside them. Lion, leopard and wolves are comparisons, not physical beasts present in the tournament.'),
    scene('The standards and the withdrawal of Orkney’s knights','lonazep-main-first-day-orkney-withdrawal',[
      ['tristram','Presses Orkney’s knights until they withdraw into Lonazep.','withdrew them unto Lonazep'],
    ],'The standards’ mutual-help practice differs from the cooperative aid proposed in the earlier council. Preserve stated organization and actual withdrawal without inventing a universal alliance rule.'),
  ]},
  {book:10,chapter:69,scenes:[
    scene('The heralds count the green knights’ victories','lonazep-main-first-day-herald-count',[
      ['tristram','Is credited with thirty overthrows from the black horse.','thirty knights'],
      ['palomides','Is credited with twenty overthrows.','twenty knights'],
    ],'These are heralds’ counts, not fifty deaths. Most opponents belong to Arthur’s household, with no complete individual roster.'),
    scene('Arthur insists upon four matched encounters','lonazep-arthur-four-man-response',[
      ['arthur','Orders a four-man challenge despite Launcelot’s objection about exhaustion.','I will be avenged'],
      ['launcelot','Objects, then agrees to ride with Arthur, Ector and Bleoberis.','sore travailed'],
      ['ector-de-maris','Prepares as Launcelot’s named brother.','my brother Sir Ector'],
      ['bleoberis','Joins as the named cousin.','my cousin Sir Bleoberis'],
    ],'The four green knights are the targets. Launcelot’s ethical objection is overcome by the king’s command, not a claim their opponents are fresh.'),
    scene('The four opponents allotted by horse and colour','lonazep-arthur-four-man-response',[
      ['launcelot','Selects black-mounted Tristram as his opponent.','upon the black horse'],
      ['bleoberis','Is assigned Palomides on a white horse.','my cousin Sir Bleoberis'],
      ['ector-de-maris','Is assigned Gareth, also on a white horse.','my brother Sir Ector'],
      ['arthur','Takes Dinadan on the grey horse.','the grisled horse'],
    ],'Narrator identifications explain the pairings; Launcelot’s actual mistaken belief is stated next. Two distinct white horses are present, not a shared single mount.'),
    scene('Launcelot unhorses Tristram while mistaking his identity','lonazep-main-first-day-four-pair-jousts',[
      ['launcelot','Throws Tristram while believing him Palomides.','weened that it had been Sir Palomides'],
      ['tristram','Falls with his horse under the shield stroke.','horse and man to the earth'],
    ],'The mistake is explicit despite the narrator’s earlier names. No horse death is supplied.'),
    scene('Palomides, Gareth and Dinadan unhorsed','lonazep-main-first-day-four-pair-jousts',[
      ['bleoberis','Throws Palomides and his mount.','Sir Bleoberis encountered'],
      ['palomides','Falls with the white horse.','his white horse rustled'],
      ['ector-de-maris','Unhorses Gareth.','Sir Ector de Maris smote'],
      ['gareth','Falls from his horse.','down he fell'],
      ['arthur','Throws Dinadan from the saddle.','encountered with Sir Dinadan'],
      ['dinadan','Falls in the royal encounter.','quite from his saddle'],
    ],'The crowd’s “slain down” language describes falls; all four green knights remain alive in subsequent action.'),
    scene('The rule of captivity and the king’s decision to help','lonazep-main-first-day-remount-rule',[
      ['north-wales-king','Sees Tristram’s fall and prepares aid.','made ready many knights'],
    ],'Unhorsed men become prisoners for the day only if unable to remount through their own or companions’ help. Do not activate unconditional permanent captivity at every earlier fall.'),
    scene('The king gives Tristram his own horse','lonazep-main-first-day-remount-aid',[
      ['north-wales-king','Dismounts and gives his mount to the unknown great knight.','betook Sir Tristram his horse'],
      ['tristram','Accepts and promises another mount if he can win one.','win you another horse'],
    ],'The king explicitly does not know Tristram’s country. A voluntary mount gift restores Tristram’s mobility; it is distinct from his earlier black horse.'),
    scene('Arthur unhorsed and his mount given to Northgalis','lonazep-main-first-day-arthur-fall',[
      ['tristram','Strikes Arthur from the saddle and supplies his horse to the helping king.','King Arthur’s horse'],
      ['arthur','Cannot remain mounted under the helmet blow.','no power to keep his saddle'],
      ['north-wales-king','Receives Arthur’s captured mount.','gave the king of Northgalis'],
    ],'Track the two exchanged mount origins separately: North Wales’s former mount under Tristram, Arthur’s former mount under North Wales.'),
    scene('Palomides prevents Arthur’s remounting','lonazep-main-first-day-arthur-remount-struggle',[
      ['palomides','Fights to stop the king being remounted.','would not suffer King Arthur'],
      ['arthur','Is the fallen king whose followers seek a new mount.','horse him again'],
    ],'Palomides is still on foot as the next span confirms. The crowd’s attempt is not a completed remount here.'),
    scene('Tristram leaves for the pavilions and changes to red','lonazep-tristram-red-disguise-change',[
      ['tristram','Fights clear, returns to camp and changes both horse and equipment to red.','disguised himself all in red'],
      ['palomides','Is left fighting on foot.','left Sir Palomides on foot'],
    ],'Separate endpoints are explicit. The red horse is another mount, not a magical recolouring of the same horse; the text says he changes it.'),
  ]},
  {book:10,chapter:70,scenes:[
    scene('Isoud mourns until she sees Tristram return in red','lonazep-isoud-window-red-return',[
      ['isoud-ireland','Weeps after his fall while unsure where he went, then sees the return.','she wist not where he was'],
      ['tristram','Returns ready into the field in red equipment.','came dashing lightly into the field'],
    ],'The viewing window and battlefield are separate positions. Her sighting does not make the red disguise known to every other knight.'),
    scene('The red knight unhorses five with one spear','lonazep-red-knight-five-jousts',[
      ['tristram','Throws five knights with one large spear.','five knights'],
    ],'The opponents are unnamed and not declared dead. Do not add five new personal identities from an aggregate count.'),
    scene('Launcelot recognizes Tristram and retires briefly','lonazep-launcelot-recognition-rest',[
      ['launcelot','Recognizes Tristram, regrets the earlier fall and briefly leaves to rest.','repented him'],
    ],'Recognition corrects his Palomides mistake. The narration anticipates his return, while the next rescue explicitly occurs during his absence.'),
    scene('The three companions rehorsed without knowing their helper','lonazep-red-knight-companion-rescue',[
      ['tristram','Provides mounts for all three companions and stays close to help.','put Sir Palomides upon his horse'],
      ['palomides','Remounts without recognizing the disguised rescuer.','knew not who had holpen'],
      ['gareth','Receives mounted restoration with the others.','Sir Gareth'],
      ['dinadan','Is remounted as the third rescued companion.','Sir Dinadan'],
    ],'Launcelot is expressly away. Their ignorance of the red helper explains why they do not reciprocate his close support.'),
    scene('Isoud rejoices and Palomides sees her smile','lonazep-window-palomides-inspired-fighting',[
      ['isoud-ireland','Rejoices at Tristram being mounted again.','she laughed and made good cheer'],
      ['palomides','Sees her happiness, fights with renewed fervour and wishes to face Tristram before her.','wished that with his worship'],
    ],'Her smile is caused by Tristram’s safety, not reciprocated love for Palomides. His imagined superiority to two heroes is narrative comparison and aspiration, not an actual two-on-one victory.'),
    scene('Palomides redoubles his efforts','lonazep-main-first-day-field',[
      ['palomides','Continues inspired fighting while watching Isoud.','no man withstand him'],
    ],'The lion is figurative. No new mount or weapon transfer is narrated in this short continuation.'),
    scene('Tristram praises Palomides while Dinadan conceals the motive','lonazep-tristram-dinadan-palomides-observation',[
      ['tristram','Praises Palomides’s exceptional endurance and unprecedented deeds.','a well enduring'],
      ['dinadan','Publicly calls it his day but privately understands the Isoud motive.','to himself he said'],
    ],'Dinadan does not disclose the jealousy-provoking motive to Tristram. His internal prediction is not a new argument actually spoken between rivals.'),
    scene('The crowd praises Palomides’ day','lonazep-main-first-day-palomides-acclaim',[
      ['tristram','Regrets that Palomides is unbaptized.','not christened'],
      ['arthur','Shares the praise and regret from the tournament audience.','So said King Arthur'],
      ['dinadan','Privately credits Isoud for the performance.','to himself'],
    ],'The crowd awards Palomides preeminence so far. His actual baptism has not occurred; applause does not perform it or end all remaining tournament action.'),
    scene('Launcelot rides against Palomides','lonazep-launcelot-palomides-spear-approach',[
      ['launcelot','Returns, hears the praise and charges with a long spear.','a great mighty spear'],
    ],'This is the return after his rest. The intent to unhorse Palomides is not the later actual result.'),
    scene('Launcelot’s spear cut in two','lonazep-launcelot-palomides-spear-clash',[
      ['palomides','Deflects and cuts Launcelot’s incoming spear with his sword.','smote it atwo'],
      ['launcelot','Has his spear destroyed before the intended strike lands.','should have stricken him'],
    ],'The weapon becomes broken; no successful spear wound to Palomides is narrated.'),
    scene('The blow to Launcelot’s horse','lonazep-palomides-launcelot-horse-killing',[
      ['palomides','Intentionally strikes the horse’s neck to shame Launcelot.','thought to have put him to a shame'],
      ['launcelot','Falls when his mount is struck.','fell to the earth'],
    ],'The following condemnation explicitly confirms the horse is killed wilfully. Do not equate this with Galahalt’s earlier accidental slipping stroke.'),
    scene('The knights condemn the blow against the horse','lonazep-palomides-horse-killing-condemnation',[],
      'Many knights condemn deliberately killing a horse in tournament while distinguishing lethal battle. This is the crowd’s stated chivalric judgment, not a new combat or proof the fallen Launcelot died. Palomides and Launcelot remain on the field for final cast continuity.'),
  ]},
  {book:10,chapter:71,scenes:[
    scene('Ector unhorses Palomides and Tristram answers','lonazep-ector-palomides-tristram-falls',[
      ['ector-de-maris','Throws Palomides in anger over Launcelot’s lost mount.','bare him quite from his horse'],
      ['palomides','Falls to Ector’s answering joust.','ran against Sir Palomides'],
      ['tristram','Throws Ector while still in red.','in red harness'],
    ],'Launcelot remains on foot after his horse’s death. These new falls do not reverse the prior completed remounts.'),
    scene('Launcelot challenges Palomides on foot','lonazep-launcelot-palomides-foot-confrontation',[
      ['launcelot','Approaches with sword drawn and demands vengeance for the insult.','I will be avenged upon thee'],
    ],'Palomides is the dismounted addressee. No sword exchange has occurred yet.'),
    scene('Palomides asks that his day’s honour be spared','lonazep-launcelot-palomides-foot-confrontation',[
      ['palomides','Asks mercy, admits exhaustion and pledges lasting service.','forgive me mine unkindly deeds'],
    ],'His appeal seeks protection of honour, not a claim he is physically incapable of every later action. He has not died or been captured permanently.'),
    scene('Launcelot grants mercy and warns about Isoud','lonazep-launcelot-palomides-foot-confrontation',[
      ['launcelot','Spares Palomides, recognizes love’s motive and warns him against Tristram discovering it.','beware your love be not discovered'],
    ],'Launcelot explicitly says his own lady is absent. Do not place Guenever at this encounter from her attendance at earlier tournaments. The spared knight departs without a foot duel.'),
    scene('Launcelot obtains a horse and returns to the press','lonazep-launcelot-remount-renewed-field',[
      ['launcelot','Gains a horse against twenty knights and resumes fighting.','gat his own horse'],
      ['tristram','Continues the melee with the other leading fighters.','so did Sir Tristram'],
      ['palomides','Is active again after the mercy.','in like wise'],
    ],'The source calls the obtained mount “his own” after explicitly killing his previous horse. Preserve this custody gap without reviving the dead animal or inventing an unseen named replacement.'),
    scene('Dinadan and the kings unhorsed','lonazep-launcelot-five-falls',[
      ['launcelot','Throws Dinadan and four kings with a spear before his company adds many falls.','well a forty knights'],
      ['dinadan','Falls to Launcelot.','Sir Dinadan'],
      ['scots-lonazep-king','Is named among the defeated kings.','king of Scotland'],
      ['wales-lonazep-king','Falls in the same series.','king of Wales'],
      ['northumberland-lonazep-king','Is unhorsed with the others.','king of Northumberland'],
      ['listinoise-lonazep-king','Completes the named royal opponents.','king of Listinoise'],
    ],'Wales’s unqualified king is not automatically North Wales’s king. Forty is the company’s aggregate, not forty additional named deaths.'),
    scene('The kings come to Tristram and Palomides’ aid','lonazep-ireland-straight-marches-rescue',[
      ['marhalt-ireland-king','Joins the rescue as the current Irish king.','king of Ireland'],
      ['straight-marches-king','Comes to aid the two leading companions.','king of the Straight Marches'],
      ['tristram','Fights while mutually sparing Launcelot.','he spared him'],
      ['launcelot','Continues refusing to target Tristram.','spared Sir Tristram'],
      ['palomides','Avoids renewed combat with Launcelot.','would not meddle'],
    ],'Ireland’s explicit recent Marhalt identification supports a provisional continuation, subject to final king-identity audit. The battle includes many unnamed falls but no stated mass death.'),
    scene('The final press before lodging','lonazep-main-first-day-final-press',[
      ['arthur','Sends more Round Table knights into the field.','sent out many knights'],
      ['palomides','Stays in the foremost front.','foremost front'],
      ['tristram','Performs strongly before the king’s view.','all other had marvel'],
    ],'Dispatch of the king’s reinforcements does not individually identify every absent-seat knight as present.'),
    scene('Palomides awarded the day’s honour','lonazep-main-first-day-close',[
      ['arthur','Ends the day and joins the royal judges awarding Palomides the prize.','let blow to lodging'],
      ['palomides','Wins for beginning first and remaining active without rest.','never he went nor rode out'],
    ],'This is the day’s final formal award, distinct from earlier crowd acclaim before the horse-killing episode.'),
    scene('Isoud brought back to the pavilions','lonazep-isoud-window-to-well-pavilions',[
      ['tristram','Orders Dinadan to bring Isoud to the well camp.','fetch the Queen'],
      ['dinadan','Carries out the escort.','did as he was commanded'],
      ['isoud-ireland','Returns to the two pavilions.','bring her to his two pavilions'],
    ],'The earlier bay-window viewing endpoint is superseded by the completed escort. The exact building containing the window remains to be resolved with the later priory wording.'),
    scene('The companions learn who rode in red','lonazep-green-company-red-disguise-reveal',[
      ['palomides','Learns the red rescuer was Tristram and rejoices.','understood and wist'],
      ['gareth','Shares the new recognition and relief.','so was Sir Gareth'],
      ['dinadan','Learns the disguise after believing his friend captured.','Sir Dinadan'],
    ],'Their prior belief that Tristram was a prisoner was mistaken. Do not treat it as actual captivity or retrospectively known rescue identity.'),
    scene('The court debates the day’s prize','lonazep-arthur-launcelot-prize-debate',[
      ['arthur','Discusses the leading performers with his court.','King Arthur and every knight spake'],
      ['launcelot','Supports Palomides for endurance while predicting another is superior.','a better knight than he'],
    ],'Launcelot phrases Palomides’s identification conditionally. The promised later proof is not a completed new duel or revocation of the current prize.'),
    scene('Dinadan provokes Tristram with praise of Palomides','lonazep-dinadan-tristram-evening-taunt',[
      ['dinadan','Mocks Tristram by praising Palomides’s unflagging strength.','What the devil is upon thee'],
      ['tristram','Is the target of the provoking comparison.','with Sir Tristram'],
    ],'The narrative has switched from the royal court to the companions’ discussion; do not co-locate every prior speaker merely because the debates are juxtaposed.'),
  ]},
  {book:10,chapter:72,scenes:[
    scene('Dinadan’s taunt and Tristram’s defence of Launcelot','lonazep-dinadan-tristram-evening-taunt',[
      ['dinadan','Calls Tristram asleep and cowardly to provoke him.','I call thee coward'],
      ['tristram','Defends his fall against peerless Launcelot and grows angry.','in manner wroth'],
    ],'His claim never to have been called coward sits beside Dinadan’s repeated earlier teasing; retain the dialogue rather than deleting its inconsistency. Praise of Launcelot is not a new physical appearance by him.'),
    scene('The narrator explains Dinadan’s purpose','narrative-commentary',[],
      'Explains the taunts are intended to stir Tristram into outperforming Palomides tomorrow. This grants motive to the reader without asserting the predicted prize result has happened.'),
    scene('Palomides acknowledges Launcelot’s courtesy','lonazep-palomides-evening-courtesy-pledge',[
      ['palomides','Admits his own unknightly conduct and renews lifelong service to Launcelot.','I did full uncourteously'],
    ],'This openly acknowledges the horse-killing wrong and mercy. The surrounding companions can hear, but Launcelot is not explicitly a participant in this particular speech.'),
    scene('The general praise of Launcelot and Tristram','narrative-commentary',[],
      'The narrator places such talk across royal lodgings and gives a broad appraisal of the two knights’ prowess, courtesy and completed quests. It is not a literal gathering of every past knight or a set of new quests to generate.'),
  ]},
  {book:10,chapter:73,scenes:[
    scene('The green company rides while Dinadan sleeps','lonazep-green-company-forest-morning',[
      ['tristram','Rides out in green with Isoud, Palomides and Gareth.','rode all in green'],
      ['isoud-ireland','Joins the fresh morning ride.','La Beale Isoud'],
      ['palomides','Rides in the four-person outing.','Sir Palomides'],
      ['gareth','Accompanies the forest party.','Sir Gareth'],
      ['dinadan','Remains asleep in bed.','sleeping in his bed'],
    ],'Split endpoints are explicit. Launcelot’s departure in the opening is followed by his presence beside Arthur in the next window scene, not proof he rides in this green company.'),
    scene('Arthur sees Isoud from the window','lonazep-arthur-launcelot-viewing-window',[
      ['arthur','Sees the riders and resolves to visit Isoud.','I will see her'],
      ['launcelot','Identifies Isoud while excepting Guenever in his beauty praise.','it is Queen Isoud'],
    ],'Guenever is an absent comparison. The observers’ window and forest party remain separate locations until they arm and follow.'),
    scene('Launcelot warns Arthur against a sudden approach','arthur-launcelot-forest-approach',[
      ['arthur','Arms, mounts and insists on approaching regardless of offense.','I take no force whom I grieve'],
      ['launcelot','Accompanies him armed and warns of danger.','be not too hasty'],
    ],'Both carry spears. The warning anticipates the misunderstanding without making either green rider already hostile.'),
    scene('Arthur greets and regards Isoud','arthur-isoud-forest-greeting',[
      ['arthur','Rides directly to Isoud, greets and admires her.','God you save'],
      ['isoud-ireland','Welcomes the unidentified visitor courteously.','ye are welcome'],
    ],'Her welcome does not by itself establish she recognizes him as king. Tristram, Palomides and Gareth remain the surrounding escort.'),
    scene('Palomides warns Arthur away','arthur-palomides-forest-warning',[
      ['palomides','Calls the sudden approach discourteous and demands withdrawal.','withdraw thee'],
      ['arthur','Ignores the warning while looking at Isoud.','took none heed'],
    ],'Palomides has not recognized Arthur. The confrontation develops from the unwanted approach, not an informed rebellion against a named king.'),
    scene('Arthur unhorsed by Palomides','arthur-palomides-forest-joust',[
      ['palomides','Angrily charges and unhorses Arthur with a spear.','smote him down with a spear'],
      ['arthur','Falls in the sudden attack.','King Arthur'],
    ],'The king is alive. This is a separate morning incident, not one of yesterday’s tournament falls.'),
    scene('Launcelot resolves to defend his lord','launcelot-forest-rescue-deliberation',[
      ['launcelot','Decides duty requires revenge despite risking a fight with both friends.','needs must I revenge my lord'],
    ],'His projected two-opponent battle is deliberation, not an actual completed combat against Tristram and Palomides together.'),
    scene('Launcelot unhorses Palomides','launcelot-palomides-forest-joust',[
      ['launcelot','Challenges and throws Palomides.','Keep thee from me'],
      ['palomides','Falls heavily in the answering joust.','a great fall'],
    ],'Neither named rider dies. Arthur remains the prior fallen lord while Tristram responds next.'),
    scene('Tristram challenges Launcelot','tristram-launcelot-forest-challenge',[
      ['tristram','Challenges the knight who threw his companion.','I must joust with thee'],
      ['launcelot','Is directly addressed before recognition.','Sir knight, keep thee'],
    ],'This is intent to joust, not an actual third charge; recognition interrupts it.'),
    scene('Launcelot explains his duty to his lord','tristram-launcelot-forest-challenge',[
      ['launcelot','Explains loyalty to the fallen lord and reluctance to face Tristram.','my special lord'],
    ],'He does not explicitly name Arthur in this explanation. Tristram infers identity from manner and words in the following span.'),
    scene('Recognition prevents another fight','forest-arthur-launcelot-recognition-remounts',[
      ['tristram','Recognizes Launcelot, infers Arthur, puts away his spear and remounts Palomides.','put his spear from him'],
      ['palomides','Receives help back onto a horse.','put Sir Palomides again on horseback'],
      ['launcelot','Remounts Arthur and leaves with him.','put King Arthur on horseback'],
      ['arthur','Leaves mounted after the incident.','so departed'],
    ],'The intended Tristram–Launcelot joust never occurs. The king’s identity is Tristram’s strong inference, then stated to Palomides after the visitors leave.'),
    scene('Tristram rebukes Palomides and identifies the visitors','tristram-palomides-post-visitor-rebuke',[
      ['tristram','Condemns the sudden attack and names Arthur and Launcelot.','was King Arthur'],
      ['palomides','Receives the identity explanation and rebuke.','unto Palomides'],
    ],'The five-hundred-knights claim is praise, not a new army. The departed visitors do not stand hearing this subsequent analysis.'),
    scene('Palomides doubts the king would ride privately','tristram-palomides-post-visitor-rebuke',[
      ['palomides','Questions that a king would ride like an ordinary errant knight.','I may never believe'],
      ['tristram','Insists Arthur exemplifies knighthood and urges regret.','ye know not my lord Arthur'],
    ],'Palomides’s doubt does not reverse narrator identification. His acknowledgment that deeds cannot be undone is not an apology accepted by Arthur in person.'),
    scene('Isoud returns to her place to watch','lonazep-priory-isoud-viewing',[
      ['tristram','Sends Isoud back to her priory lodging to watch the tournament.','sent Queen Isoud'],
      ['isoud-ireland','Returns to the priory viewing place.','her lodging in the priory'],
    ],'The priory is now explicitly named. Final map review must link this with the earlier window and well camp only to the extent the source supports, not assume all are one room.'),
  ]},
  {book:10,chapter:74,scenes:[
    scene('The second day’s horn and the opening encounters','lonazep-main-second-day-opening',[
      ['uwaine-morgan-son','Opens as Uriens’s son and unhorses the Scottish prince.','king’s son Urien'],
      ['lucan','Fights as Lucanere de Buttelere and shares a fall with Wales’s king.','Sir Lucanere de Buttelere'],
      ['scottish-lonazep-prince','Falls to Uwaine.','king’s son of Scots'],
      ['wales-lonazep-king','Breaks spears and falls against Lucan.','both fell to the earth'],
    ],'Lucan’s office supports the spelling-variant link, subject to final identity review. Orkney’s men rehorse him; the Scottish prince is not the earlier Scottish king.'),
    scene('The three green knights’ opening victories','lonazep-main-second-day-field',[
      ['tristram','Unhorses Uwaine and Lucan.','smote down Sir Uwaine and Sir Lucanere'],
      ['palomides','Throws two other knights.','other two knights'],
      ['gareth','Also throws two opponents.','Sir Gareth smote down'],
    ],'Dinadan remains asleep in camp, as later confirmed. The two newly defeated named openers are alive; no deaths are stated.'),
    scene('Arthur and Launcelot watch Tristram’s beginning','lonazep-second-day-arthur-launcelot-observation',[
      ['arthur','Praises the three green riders.','three knights do passingly well'],
      ['launcelot','Predicts Tristram has still more to show.','began not yet'],
    ],'This is spectators’ commentary before their later entry, not a new shared attack on the three.'),
    scene('Orkney’s company enters','lonazep-main-second-day-field',[
      ['orkney-duke-son','Enters with the Orkney company.','the duke’s son of Orkney'],
    ],'The duke’s son is unnamed and must not be assigned Gawaine or one of his brothers from regional affiliation alone.'),
    scene('Palomides claims to be too weary to help','lonazep-tristram-palomides-feigned-fatigue',[
      ['tristram','Asks whether his companion can repeat yesterday’s effort.','How feel ye yourself?'],
      ['palomides','Falsely pleads exhaustion to deceive him.','for to beguile Sir Tristram'],
    ],'The narrator expressly marks the claimed inability as deceptive. Do not create a reliable incapacity state from the speech while ignoring his immediately vigorous fighting.'),
    scene('Tristram asks Gareth to remain near him','lonazep-tristram-gareth-support-request',[
      ['tristram','Asks Gareth to stay close for rescue.','be not far from me'],
      ['gareth','Promises support within his power.','I shall not fail you'],
    ],'The rescue pledge responds to Palomides’s claimed withdrawal of support; it is not proof Gareth must always share the same exact coordinates.'),
    scene('Palomides rides apart and displays his strength','lonazep-palomides-separate-charge',[
      ['palomides','Rides alone into the Orkney press in rivalry to Tristram.','in despite of Sir Tristram'],
    ],'The heading announces an opposing-party change, while the immediate wording describes separate fighting among Orkney’s men. Preserve the staged evidence instead of assigning an unsupported exact switch moment.'),
    scene('Tristram wonders at the change','lonazep-tristram-palomides-observation',[
      ['tristram','Watches in surprise and interprets the behavior as weariness of his company.','He is weary of my company'],
    ],'His interpretation is a thought, not a confession by Palomides. Tristram does little while watching, without leaving the field.'),
    scene('Gareth recalls Dinadan’s intent and urges Tristram on','lonazep-gareth-tristram-provocation',[
      ['gareth','Explains Dinadan’s taunts and urges Tristram to show his strength.','all that he said was for your worship'],
      ['tristram','Accepts the competitive challenge on understanding the envy.','I understand his evil will'],
    ],'Dinadan is an absent reported speaker. Tristram’s conclusion about motive is strengthened by the source’s explicit earlier deception, but remains distinct from hearing Palomides admit it.'),
    scene('Tristram wins the crowd’s acclaim','lonazep-main-second-day-tristram-charge',[
      ['tristram','Attacks vigorously and displaces Palomides as the crowd’s focus.','all the people cried upon Sir Tristram'],
    ],'The claim of double the deeds is source appraisal, not an exact new kill count. Orkney’s opponents lose helms and shields without universal death.'),
    scene('Launcelot names Tristram to Arthur','lonazep-second-day-arthur-launcelot-observation',[
      ['launcelot','Explicitly names the outstanding knight as Tristram.','that noble knight Sir Tristram'],
      ['arthur','Accepts the identification and superiority in the current display.','I may right well believe it'],
    ],'This is current green-equipment recognition, before the later black change conceals him from Launcelot again.'),
    scene('Palomides withdraws in jealousy','lonazep-palomides-side-of-field',[
      ['palomides','Rides aside and weeps with resentment at losing the acclaim.','wept passingly sore for despite'],
    ],'He stands off rather than becomes physically unable to fight. His pessimism about the day’s honour is not yet the final judging decision.'),
  ]},
  {book:10,chapter:75,scenes:[
    scene('Launcelot and his kinsmen drive back the kings','lonazep-main-second-day-launcelot-entry',[
      ['arthur','Enters with the main company.','Then came King Arthur'],
      ['north-wales-king','Arrives in the stated opening group.','king of Northgalis'],
      ['launcelot','Fights with three kinsmen and forces two kings back.','with the three knights of his kin'],
      ['bleoberis','Joins Launcelot’s three-man kin group.','Sir Bleoberis'],
      ['bors-younger','Enters with the kinsmen.','Sir Bors de Ganis'],
      ['ector-de-maris','Is the third named companion.','Sir Ector de Maris'],
    ],'Wales’s and Scotland’s kings withdraw from the field. Northgalis’s proximity in the entry sentence does not alone prove a lasting allegiance switch from yesterday.'),
    scene('Tristram and Gareth endure the press','lonazep-main-second-day-field',[
      ['tristram','Remains resisting all comers.','abode still in the field'],
      ['gareth','Holds beside Tristram.','Sir Tristram and Sir Gareth'],
      ['launcelot','Orders his three kinsmen to spare Tristram.','by the commandment'],
    ],'The three named kinsmen continue under the restraint. This does not mean Tristram receives no blows from any other knight.'),
    scene('Launcelot explains who continues and who stands aside','lonazep-arthur-launcelot-palomides-judgment',[
      ['arthur','Mistakes the enduring knight for Palomides and condemns jealousy in an ally.','Is that Sir Palomides'],
      ['launcelot','Corrects the identification to Tristram and points out Palomides standing inactive.','doth little or nought'],
      ['palomides','Hovers aside in visible distress.','as though he were in a dream'],
    ],'Dream is a comparison, not actual sleep. Arthur’s conditional judgment does not supply an enacted expulsion or trial.'),
    scene('Tristram leaves the field unseen except by Isoud and Palomides','lonazep-tristram-secret-camp-return',[
      ['tristram','Slips out of the press toward camp.','rode privily out'],
      ['isoud-ireland','Keeps her eyes on him and sees the exit.','La Beale Isoud and Sir Palomides'],
      ['palomides','Also observes the hidden departure.','they two would not let off their eyes'],
    ],'Their observation occurs from different positions; it is not a three-person meeting or universal knowledge at the royal judging place.'),
    scene('Dinadan awakened and ordered to arm','lonazep-well-pavilions-dinadan-bed',[
      ['tristram','Finds Dinadan asleep, wakes him and orders him to ride out.','Awake'],
      ['dinadan','Rises and asks what to do.','arose lightly'],
    ],'This confirms Dinadan missed the morning action. His sleep is not a wound or unconsciousness caused by battle.'),
    scene('Dinadan considers the blows upon Tristram’s harness','lonazep-well-pavilions-arming',[
      ['dinadan','Arms, inspects the battered equipment and jokes he avoided a beating by sleeping.','so many strokes'],
    ],'Tristram is present as the equipment’s wearer. Damage is physical evidence of the day’s exertion; the hypothetical Dinadan wounds are not actual.'),
    scene('Tristram changes into black','lonazep-tristram-black-disguise-change',[
      ['tristram','Changes to black armour and urges haste.','arrayed in black harness'],
      ['dinadan','Comments on his newly fierce spirit.','wilder than ye were yesterday'],
    ],'This is a second-day black disguise after first-day green-to-red. Do not collapse all dark armour into one continuous known identity.'),
    scene('Dinadan charged to follow and help if needed','lonazep-tristram-dinadan-support-plan',[
      ['tristram','Orders Dinadan to remain behind him and help if he is overmatched.','ever behind me'],
    ],'Dinadan receives an actual support instruction, unlike the earlier joking request for protection during concealed identity.'),
    scene('The two depart under Palomides’ and Isoud’s observation','lonazep-black-knight-camp-to-field',[
      ['tristram','Mounts and rides back with Dinadan.','took their horses'],
      ['dinadan','Accompanies the black-armoured knight.','Sir Tristram and Sir Dinadan'],
      ['palomides','Watches both their going and return.','both their going and their coming'],
      ['isoud-ireland','Recognizes and watches Tristram throughout.','she knew Sir Tristram above all other'],
    ],'The two observers remain geographically separate from the riders and each other. Their continuous recognition is explicit, unlike Launcelot’s later ignorance.'),
  ]},
  {book:10,chapter:76,scenes:[
    scene('Palomides seeks a disguise from the wounded knight','lonazep-palomides-wounded-knight-armour-loan',[
      ['palomides','Requests an armour-and-shield exchange to conceal himself and shame Tristram.','lend me your armour and your shield'],
      ['palomides-wounded-armour-lender','Consents while resting wounded away from the field.','if they may do you any avail'],
    ],'The exchange is a loan, not a killing or permanent purchase. The knight’s identity and specific injuries are not supplied.'),
    scene('The silver shield enters the field unknown','lonazep-palomides-silver-disguise-entry',[
      ['palomides','Arms in the borrowed gear and enters with a shining silver-like shield.','neither Sir Tristram nor none'],
    ],'Tristram and Arthur’s party do not recognize him. Isoud is the explicit exception later because she watches the exchange.'),
    scene('Tristram unhorses three before meeting the disguised rival','lonazep-black-knight-three-falls',[
      ['tristram','Throws three knights in Palomides’s sight.','smote down three knights'],
      ['palomides','Sees the three falls before attacking.','in the sight of Sir Palomides'],
    ],'The three opponents are unnamed and not declared dead.'),
    scene('The two rivals clash without Tristram knowing his opponent','lonazep-black-silver-rival-duel',[
      ['palomides','Challenges Tristram under the concealed silver shield.','rode against Sir Tristram'],
      ['tristram','Breaks spears then fights fiercely, unsure of the strong opponent’s name.','had marvel what knight'],
    ],'Both spears break and swords follow. The onlookers also do not identify the silver knight; their curiosity is not proof of a new person.'),
    scene('Isoud sees the deception and swoons','lonazep-isoud-window-silver-disguise-knowledge',[
      ['isoud-ireland','Recognizes the armour exchange, weeps at the treachery and swoons.','she espied all in her window'],
    ],'She is an eyewitness to the disguise, unlike the combatants and royal party. Her swoon is not death and does not grant the fighters access to her knowledge.'),
    scene('Launcelot asked to take the silver knight’s battle','lonazep-launcelot-intervention-request',[
      ['launcelot','Arrives with Orkney’s knights and is asked to fight the black knight.','came in Sir Launcelot'],
    ],'Unnamed knights identify targets by armour and say the silver fighter is nearly beaten. Their narrator parentheticals naming Tristram and Palomides are not an audible name disclosure to Launcelot.'),
    scene('Palomides yields his place to Launcelot','lonazep-launcelot-silver-knight-substitution',[
      ['launcelot','Interposes and asks to take over from the tired silver knight.','let me have the battle'],
      ['palomides','Recognizes Launcelot and gladly yields, hoping he will shame Tristram.','he hoped'],
      ['tristram','Recognizes Launcelot while remaining unidentified to him.','so did Sir Tristram'],
    ],'Knowledge is asymmetric in three directions. Palomides’s hope is malicious intention, not proof Launcelot knowingly attacks his friend.'),
    scene('Launcelot fights the unrecognized Tristram','lonazep-launcelot-black-knight-duel',[
      ['launcelot','Fights hard without recognizing Tristram.','knew not Sir Tristram'],
      ['tristram','Knows his opponent and continues the prolonged fight.','knew well Sir Launcelot'],
      ['isoud-ireland','Suffers intense distress watching.','out of her mind for sorrow'],
    ],'Isoud’s phrase expresses anguish rather than a verified lasting mental illness. No named fighter dies.'),
    scene('Dinadan and Gareth decide to intervene','lonazep-dinadan-gareth-rescue-counsel',[
      ['dinadan','Identifies Tristram to Gareth and fears exhaustion will decide the fight.','knight in the black harness was Sir Tristram'],
      ['gareth','Proposes striking Launcelot down to prevent shame.','let us smite him down'],
    ],'The silver knight waits to attack if needed. Their planned intervention is independent of Tristram’s consent, which he denies in the subsequent rebuke.'),
    scene('Gareth strikes Launcelot and Dinadan unhorses him','lonazep-two-man-launcelot-intervention',[
      ['gareth','Stuns Launcelot with a helmet blow.','he was astonied'],
      ['dinadan','Follows with a spear stroke throwing horse and rider.','horse and all fell'],
      ['launcelot','Falls under the coordinated intervention.','smote Sir Launcelot such a buffet'],
    ],'The two different attacks are sequential. The horse is not declared dead.'),
    scene('Tristram condemns their intervention','lonazep-tristram-intervention-rebuke',[
      ['tristram','Rebukes both companions for shaming themselves by interrupting his duel.','why did ye smite down'],
      ['gareth','Receives the joint rebuke.','to Sir Gareth and Sir Dinadan'],
      ['dinadan','Is reproached despite intending rescue.','though ye had not holpen me'],
    ],'Tristram claims he was holding his own; do not convert his companions’ fear into an established inevitable defeat.'),
    scene('Palomides unhorses Dinadan and Launcelot attacks him','lonazep-palomides-dinadan-launcelot-sequence',[
      ['palomides','Throws Dinadan under the continued silver disguise.','smote down Sir Dinadan'],
      ['dinadan','Falls then defends against Launcelot on foot.','defended him mightily'],
      ['launcelot','Assails Dinadan over the earlier spear blow.','assailed Sir Dinadan'],
      ['tristram','Fears Dinadan cannot endure his stronger opponent.','Sir Tristram was sorry'],
    ],'Launcelot’s new target is Dinadan, not the silver knight. Keep the separate sources of the fall and subsequent attack.'),
    scene('Tristram pulls Palomides down to reach Dinadan','lonazep-tristram-silver-knight-grapple',[
      ['palomides','Freshly attacks Tristram while he wants to aid Dinadan.','fresh upon Sir Tristram'],
      ['tristram','Strikes, grapples both men down, rises and leaves the disguised opponent.','pulled him down underneath him'],
    ],'Both fall but Tristram rises quickly. No beheading, death or recognition of Palomides is supplied in this span.'),
    scene('Tristram interposes before Launcelot','lonazep-tristram-launcelot-second-foot-fight',[
      ['tristram','Steps between Launcelot and Dinadan and resumes combat.','went betwixt'],
      ['launcelot','Begins fighting the interposed black knight.','they began to do battle'],
    ],'Dinadan is relieved of immediate pressure, while Palomides has been left behind after the grapple.'),
    scene('Dinadan’s call reveals Tristram’s name','lonazep-dinadan-tristram-name-reveal',[
      ['dinadan','Gets Tristram’s horse and deliberately calls his name within Launcelot’s hearing.','My lord Sir Tristram'],
    ],'The horse is regained after the grapple; ownership is stated as Tristram’s without supplying an additional new mount. The audible name now corrects Launcelot’s ignorance.'),
    scene('Launcelot apologizes and both remount','lonazep-launcelot-tristram-recognition-peace',[
      ['launcelot','Stops on hearing the name, apologizes and asks pardon.','an I had known you'],
      ['tristram','Responds with thanks for Launcelot’s repeated kindness.','not the first kindness'],
    ],'Both are mounted again. No healing of all accumulated wounds or permanent sword ownership exchange is implied.'),
    scene('The disputed prize and Launcelot’s decision for Tristram','lonazep-second-day-final-prize',[
      ['launcelot','Rejects one party’s acclaim and urges everyone to honour Tristram’s greater endurance.','I am not worthy'],
      ['tristram','Receives the united final award.','proved the best knight'],
    ],'The two initially competing crowd judgments converge through Launcelot’s endorsement. This is day two’s award, not a retrospective change to Palomides’s day-one prize.'),
  ]},
  {book:10,chapter:77,scenes:[
    scene('Isoud returns angry to the pavilions','lonazep-second-night-isoud-pavilions',[
      ['isoud-ireland','Returns furious at the treachery she alone has fully witnessed.','she saw all his treason'],
    ],'Tristram, Gareth and Dinadan explicitly do not yet know Palomides’s deliberate deception. The anticipated later quarrel is not enacted here.'),
    scene('The silver-shield knight follows the company','lonazep-second-night-party-return',[
      ['tristram','Rides with Gareth, Dinadan and Isoud to camp.','Sir Tristram, Gareth, and Dinadan'],
      ['palomides','Follows still wearing his disguise.','disguised as he was'],
    ],'The whole companion group is present on the return, but most do not identify the silver follower. Isoud’s knowing anger differs from their ignorance.'),
    scene('Tristram asks the stranger to leave','lonazep-second-night-silver-knight-dismissal',[
      ['tristram','Recognizes the formidable silver opponent’s equipment and asks him to leave.','none that hath need of your fellowship'],
    ],'He recognizes the day’s opponent, not yet the personal name. The request is not an accomplished departure.'),
    scene('Palomides’ claim to promised fellowship reveals his identity','lonazep-second-night-palomides-recognition',[
      ['palomides','Feigns not recognizing Tristram and invokes his service commitment.','as though he had not known'],
      ['tristram','Infers the speaker is Palomides from that claim.','knew that it was Sir Palomides'],
    ],'Recognition comes through speech. Palomides does not explicitly remove his borrowed armour to reveal himself here.'),
    scene('Tristram accuses Palomides of ungentleness','lonazep-second-night-palomides-rebuke',[
      ['tristram','Accuses his companion of nearly causing his death through the combined attacks.','almost brought me unto my death'],
    ],'The near death is retrospective appraisal, not a new physical wound or fatal event. Launcelot is absent after the field separates.'),
    scene('Palomides’ false excuse about the King of Ireland','lonazep-second-night-palomides-excuse',[
      ['palomides','Falsely denies recognition and says he thought Tristram the Irish king.','I weened that ye had been the king of Ireland'],
      ['tristram','Rejects the feigned ignorance before hearing the excuse.','that ye know well enough'],
    ],'The narrator’s prior account proves deliberate knowledge and disguise. Do not promote the excuse into objective mistaken identity.'),
    scene('The arms won from Marhaus recalled','lonazep-second-night-marhaus-arms-recollection',[
      ['tristram','Acknowledges bearing the arms and recalls winning them from Marhaus.','His arms I bare'],
    ],'His claim that Marhaus died through false physicians differs from the earlier narrated fatal head wound. Keep it as recollection without rewriting the source or inventing a second death. Marhaus never surrendered, according to this speech.'),
    scene('Tristram accepts the excuse','lonazep-second-night-first-pardon',[
      ['palomides','Says he switched sides because he thought Tristram joined Launcelot.','caused me to turn'],
      ['tristram','Accepts the account and forgives.','I forgive you'],
    ],'The reported motive is false, but forgiveness is actual. Do not erase the earlier deliberate betrayal to make the pardon consistent.'),
    scene('The company unarms and sits to eat','lonazep-second-night-pavilion-table',[
      ['tristram','Enters with the company, unarms and washes before the meal.','washed their faces and hands'],
    ],'Palomides, Gareth, Dinadan and Isoud are the continuing party; final exhaustive cast must retain them. The meal begins after the roadside exchange, not while all remain mounted.'),
    scene('Isoud’s anger observed','lonazep-second-night-pavilion-table',[
      ['isoud-ireland','Changes colour and struggles to speak in anger at Palomides.','for wrath she might not speak'],
      ['tristram','Notices her expression and asks why.','for what cause'],
    ],'Palomides is physically at the table as next confirmed. Isoud’s anger is about witnessed treachery, not evidence of a new illness.'),
    scene('Isoud tells Tristram what she witnessed','lonazep-second-night-isoud-eyewitness-account',[
      ['isoud-ireland','Describes watching Palomides track Tristram, swap armour and attack knowingly.','I saw him with mine eyes'],
    ],'Tristram now receives the detailed eyewitness evidence. She distinguishes limited fear of Palomides from greater fear of Launcelot, who truly did not recognize him.'),
    scene('Palomides denies knowledge and Tristram pardons him','lonazep-second-night-final-pardon',[
      ['palomides','Repeats the false denial of recognition.','I knew not Sir Tristram'],
      ['tristram','Accepts the excuse formally and grants full pardon.','all is pardoned on my part'],
      ['isoud-ireland','Lowers her head and falls silent.','said no more'],
    ],'Pardon does not make the denial true or imply Isoud agrees. All three retain different knowledge and emotions at this endpoint.'),
  ]},
  {book:10,chapter:78,scenes:[
    scene('The two armoured visitors arrive at supper','lonazep-second-night-pavilion-visitors',[
      ['arthur','Arrives armed with Launcelot and dismounts.','two knights armed'],
      ['launcelot','Enters in full armour beside the king.','came in armed at all pieces'],
    ],'Their personal identities are initially hidden from the diners. These are friendly visitors, not an actual surprise assault.'),
    scene('Tristram questions the manner of their arrival','lonazep-second-night-pavilion-visitors',[
      ['tristram','Reproaches armed arrival during a meal.','while we are at our meat'],
      ['launcelot','Explains friendship and that one comes for Tristram, the other for Isoud.','as your friends'],
    ],'Dinadan next identifies Launcelot as the first speaker. The second visitor remains Arthur; the motive does not imply a threatened duel.'),
    scene('Dinadan identifies Launcelot and Arthur','lonazep-second-night-visitor-unhelming',[
      ['tristram','Requests unhelming and begins to recognize the men.','do off your helms'],
      ['dinadan','Privately names Launcelot and Arthur for him.','the other is my lord King Arthur'],
      ['launcelot','Unhelms with the king at the host’s request.','their helms were off'],
      ['arthur','Is revealed as the second visitor.','my lord King Arthur'],
    ],'This is another explicit current recognition, not proof the initial arrival was knowingly hostile.'),
    scene('The greetings and the visitors unarm','lonazep-second-night-pavilion-greetings',[
      ['tristram','Asks Isoud to rise and embraces Launcelot.','braced either other in arms'],
      ['isoud-ireland','Greets Arthur and requests the visitors unarm.','at the request of La Beale Isoud'],
      ['arthur','Exchanges a greeting kiss and removes armour.','the king and the queen kissed'],
      ['launcelot','Embraces his friend and unarms for conversation.','were unarmed'],
    ],'The greeting kiss is social hospitality, not a newly established affair. Gareth, Dinadan and Palomides remain the meal’s company.'),
    scene('Arthur praises Isoud and Tristram','lonazep-second-night-pavilion-conversation',[
      ['arthur','Praises Isoud’s beauty and the lovers’ suitability.','well beset together'],
      ['tristram','Thanks the king with Isoud.','Sir Tristram, and Isoud'],
      ['isoud-ireland','Shares the response to Arthur’s kindness.','your great goodness'],
    ],'The king’s approving description does not create a marriage, annul Isoud’s existing marriage, or supply a legal judgment absent from the text.'),
    scene('The discussion of the opposing tournament party','lonazep-second-night-party-blame-jest',[
      ['arthur','Asks why a Round Table knight opposed him.','against us'],
      ['tristram','Jokingly blames Dinadan and Gareth.','caused me to be against you'],
      ['gareth','Accepts blame but attributes the deeds to Tristram.','own deeds'],
      ['dinadan','Jests about the buffets the venture caused them.','many great buffets'],
      ['launcelot','Laughs with the king.','the king and Launcelot laughed'],
    ],'The earlier actual council credited Palomides’s advice; retain this playful blame exchange without overwriting the source’s decision history.'),
    scene('Arthur learns who bore the silver shield','lonazep-second-night-silver-identity-disclosure',[
      ['arthur','Asks the silver opponent’s name and learns it is Palomides.','was it Sir Palomides?'],
      ['tristram','Points to the present diner.','here he sitteth'],
      ['isoud-ireland','Confirms the identity.','it was he'],
    ],'Palomides is physically seated at the table, with his hidden identity now disclosed to Arthur. The unarming does not yet narrate return of the loaned equipment.'),
    scene('Palomides repeats his excuse','lonazep-second-night-arthur-palomides-rebuke',[
      ['arthur','Condemns the conduct as unknightly.','unknightly done'],
      ['palomides','Again claims not recognizing the disguise.','I knew not Sir Tristram'],
      ['launcelot','Allows that disguise can deceive, since he was genuinely deceived.','I knew not Sir Tristram'],
    ],'The final “same cause” reply is tagged Launcelot in the source despite the side-switch question; preserve the attribution tension rather than silently editing it to Palomides.'),
    scene('Tristram asks that the matter rest','lonazep-second-night-fellowship-retained',[
      ['tristram','Reaffirms pardon and wishes to keep Palomides’s company.','loth to leave his fellowship'],
    ],'The group changes topic. This is a decision to continue fellowship, not proof all suspicion or jealousy has disappeared.'),
    scene('Palomides’ sleepless night','lonazep-second-night-palomides-bedchamber',[
      ['arthur','Leaves for his lodging with Launcelot.','departed unto their lodging'],
      ['launcelot','Returns to his own quarters with the king.','King Arthur and Sir Launcelot'],
      ['palomides','Lies awake weeping from continued envy.','never rest in his bed'],
    ],'The visitors’ lodging and Palomides’s chamber are separate. His private envy persists despite the public pardon.'),
    scene('The three find Palomides asleep and leave him unrebuked','lonazep-third-morning-palomides-chamber',[
      ['tristram','Visits early and tells the others not to disturb the tearful sleeper.','Say nothing'],
      ['gareth','Accompanies the morning visit.','Gareth'],
      ['dinadan','Goes with the two to Palomides’s chamber.','Dinadan arose early'],
      ['palomides','Finally sleeps after the sleepless night, with tears visible on his cheeks.','found him fast on sleep'],
    ],'Tristram attributes the distress to rebuke; the narrator specified envy. Preserve both explanation levels without treating the host’s inference as full access to Palomides’s motives.'),
  ]},
  {book:10,chapter:79,scenes:[
    scene('The red company takes Isoud to her lodging','lonazep-third-day-red-party-priory',[
      ['tristram','Calls Palomides to arm and leads the whole red-clad party out.','clothed all in red'],
      ['palomides','Is summoned from sleep and joins the prepared company.','bad him make him ready'],
      ['isoud-ireland','Is escorted through the field to her priory lodging.','into the priory'],
    ],'Gareth, Dinadan and the attendants continue with the party. All-red company attire differs from Tristram’s solitary red disguise on day one; current names are no longer concealed in the same way.'),
    scene('Palomides unhorses Kainus and another knight','lonazep-main-third-day-opening',[
      ['palomides','Throws Kainus then another knight, breaks his spear and draws his sword.','brake then his spear'],
      ['kainus-strange','Falls in the opening match as a Round Table knight.','Sir Kainus le Strange'],
      ['arthur','Praises Palomides’s beginning.','a passing good knight'],
    ],'Three blasts signal the field. No death is specified and the second victim is unnamed.'),
    scene('Tristram unhorses Kay and three more','lonazep-main-third-day-tristram-entry',[
      ['tristram','Throws Kay and three others with one spear, then draws his sword.','that same spear'],
      ['kay','Falls to Tristram’s opening charge.','Sir Kay the Seneschal'],
    ],'The crowd’s acclaim shifts away from Palomides. This is four nonfatal stated falls, not four confirmed kills.'),
    scene('Launcelot interprets Palomides’ envy','lonazep-third-day-royal-envy-observation',[
      ['launcelot','Explains Palomides’s hidden competitive motive and Tristram’s unawareness.','privy envy'],
      ['arthur','Predicts great deeds by both riders.','do this day wonders'],
    ],'This analysis reaches Arthur but is not told to Tristram within the exchange.'),
    scene('The green knights’ companions hold together in red','lonazep-main-third-day-field',[
      ['gareth','Fights impressively with Dinadan.','Sir Gareth and Dinadan'],
      ['dinadan','Shares the strong performance in their cohesive party.','held them truly together'],
      ['arthur','Praises the two companions.','great honour and worship'],
    ],'The exact inherited cut title refers to the former green company; actual current clothing is red as explicitly stated at the chapter’s start.'),
    scene('Arthur unhorsed and Launcelot pulled down','lonazep-third-day-arthur-launcelot-falls',[
      ['arthur','Enters the press and falls to an unaware Tristram.','unknowing smote down King Arthur'],
      ['tristram','Unhorses Arthur without knowing his identity at the strike.','Sir Tristram unknowing'],
      ['launcelot','Attempts rescue but is pulled from his horse by a crowd.','pulled him down'],
    ],'The two dismountings have different causes. Neither king nor knight is declared dead.'),
    scene('The kings attempt to secure their prisoners','lonazep-third-day-prisoner-struggle',[
      ['marhalt-ireland-king','Joins Scotland’s king trying to take Arthur and Launcelot.','king of Ireland'],
      ['scots-lonazep-king','Attempts capture with his knights.','king of Scots'],
      ['launcelot','Resists fiercely so opponents dare not approach.','no knight durst nigh him'],
    ],'Arthur is the other fallen target. Capture is attempted, not yet secured; the lion is a comparison.'),
    scene('Ector pulls Palomides from his horse','lonazep-third-day-ector-palomides-fall',[
      ['ector-de-maris','Breaks a spear, strikes with sword and pulls Palomides under his feet.','pulled down Sir Palomides'],
      ['palomides','Bends under the sword blow then falls.','stooped down upon his saddle bow'],
    ],'The sequence uses spear, sword and bodily pulling. No death or completed permanent captivity is narrated.'),
    scene('Palomides takes the horse intended for Launcelot','lonazep-third-day-diverted-remount',[
      ['ector-de-maris','Brings a horse for Launcelot.','brought it to him'],
      ['palomides','Seizes the bridle and mounts first.','leapt into the saddle'],
      ['launcelot','Responds courteously that Palomides is more worthy of it.','better worthy'],
    ],'The intended gift is diverted before Launcelot mounts. Do not temporarily assign him actual possession of this first replacement.'),
    scene('Launcelot remounts and supplies Arthur a horse','lonazep-third-day-launcelot-arthur-remounts',[
      ['ector-de-maris','Provides Launcelot a second horse.','another horse'],
      ['launcelot','Remounts, throws four and brings one captured horse to Arthur.','one of the best of the four horses'],
      ['arthur','Receives the supplied mount.','brought to King Arthur'],
    ],'Keep the second Ector-supplied horse distinct from the captured mount passed on to Arthur. The four defeated riders are unnamed.'),
    scene('The small fellowship pressed by the opposing party','lonazep-third-day-outnumbered-arthur-party',[
      ['launcelot','Accounts for thirty throws and pulls while fighting with Arthur and kin.','thirty knights'],
      ['arthur','Fights with a small kin-supported group under heavy pressure.','were overmatched'],
    ],'Thirty is an aggregate of falls, not a death list. The specific few kinsmen are not exhaustively enumerated in this span.'),
    scene('Tristram observes Launcelot’s labour','lonazep-third-day-tristram-observes-arthur',[
      ['tristram','Marvels at Arthur’s effort and especially Launcelot’s deeds.','he marvelled greatly'],
    ],'He is watching their current combat, not yet acting on the admiration. Any intervention belongs to the following chapter.'),
  ]},
  {book:10,chapter:80,scenes:[
    scene('Tristram proposes to aid Arthur’s outnumbered party','lonazep-tristram-party-change-counsel',[
      ['tristram','Proposes switching to defend Arthur and Launcelot’s outnumbered force.','I will turn unto King Arthur’s party'],
    ],'Palomides, Gareth and Dinadan are explicitly summoned listeners. This change is now proposed, distinct from merely observing their effort in the prior chapter.'),
    scene('Palomides refuses to change sides','lonazep-tristram-party-change-counsel',[
      ['gareth','Agrees to the intervention with Dinadan.','well done'],
      ['dinadan','Supports Tristram’s proposed change.','Sir Gareth and Sir Dinadan'],
      ['palomides','Refuses to switch and leaves them.','I will not change my party'],
      ['tristram','Interprets the refusal as personal opposition.','for my sake'],
    ],'The split is explicit. It should not be flattened into the source’s later differing account that Palomides switched sides first.'),
    scene('The kings unhorsed and the opposition driven back','lonazep-third-day-changed-party-charge',[
      ['tristram','Joins Launcelot’s side with Gareth and Dinadan and overthrows opponents.','turned with Sir Launcelot'],
      ['gareth','Fights for the newly chosen side.','did there as noble knights'],
      ['dinadan','Joins the effective charge.','Sir Gareth and Sir Dinadan did'],
      ['launcelot','Throws Ireland’s, Scotland’s and Wales’s kings.','king of Ireland quite from his horse'],
      ['arthur','Unhorses Palomides.','smote him quite from his horse'],
      ['palomides','Falls to Arthur on the opposed side.','ran unto Sir Palomides'],
    ],'The three named kings fall and the opposition retreats. Final cast must include those living royal recipients individually; no deaths are stated.'),
    scene('Palomides withdraws to a well in grief','palomides-post-lonazep-grief-well',[
      ['palomides','Withdraws weeping, lets his horse go and removes armour.','put his horse from him'],
    ],'The route from his fall to regained horse is compressed but later possession explicit. The mount is released nearby, not killed; the kings recover it below.'),
    scene('The prize shared by Launcelot and Tristram','lonazep-third-day-shared-prize',[
      ['tristram','Declines sole honour in favour of Launcelot.','give Sir Launcelot my voice'],
      ['launcelot','Refuses sole credit so both share the prize.','betwixt them both'],
    ],'This direct shared award differs from the later report naming Launcelot alone for day three. Preserve both source levels.'),
    scene('Ector and Bleoberis join Tristram’s company','lonazep-third-night-well-pavilions',[
      ['bleoberis','Rides to the lovers’ pavilions.','Sir Bleoberis and Sir Ector rode'],
      ['ector-de-maris','Joins the evening party with his kinsman.','with Sir Tristram'],
      ['tristram','Returns to his pavilions with the visitors.','unto their pavilions'],
      ['isoud-ireland','Is part of the returning company.','La Beale Isoud'],
    ],'Other knights disperse to lodgings. The two newcomers are actual guests, not merely message subjects.'),
    scene('The two kings find and rearm Palomides','palomides-post-lonazep-grief-well',[
      ['wales-lonazep-king','Finds the grieving rider and helps recover his horse and armour.','kings of Wales and of Scotland'],
      ['scots-lonazep-king','Shares the encouragement and mounted escort.','those kings gat'],
      ['palomides','Rearms and rides away with the two kings.','mount upon his horse'],
    ],'The source names Wales here; the later departure passage introduces Ireland instead. Keep the shifting royal references visible rather than silently choosing one identity.'),
    scene('Palomides calls Tristram out after nightfall','lonazep-pavilions-palomides-night-call',[
      ['palomides','Asks the two kings to wait and calls Tristram from the pavilion entrance.','Where art thou'],
      ['dinadan','Recognizes the caller and invites him in.','will ye not come in'],
    ],'The waiting kings are nearby outside, not seated among the guests. The caller has not accepted hospitality.'),
    scene('The threat and Tristram’s warning in reply','lonazep-pavilions-palomides-night-threat',[
      ['palomides','Threatens to kill Tristram at a future opportunity and leaves.','thou shalt die'],
      ['tristram','Rejects blame and promises vigilance after the warning.','I shall be well ware'],
    ],'Night prevents the threatened immediate fight; no actual attack, wound or death occurs. The former service pledge is now displaced by expressed hostility.'),
    scene('Isoud brought to Joyous Gard for a week’s rest','joyous-gard-post-lonazep-week',[
      ['tristram','Returns with the company by mixed land and water routes.','what by water and what by land'],
      ['bleoberis','Accompanies the return.','Bleoberis'],
      ['ector-de-maris','Travels with the guests to Joyous Gard.','Sir Ector de Maris'],
      ['gareth','Remains with the lovers’ party.','Sir Gareth'],
      ['dinadan','Shares the return and seven-night rest.','Sir Dinadan'],
      ['isoud-ireland','Is escorted home and rests with them.','reposed them a seven night'],
    ],'The source does not assign each person to land or water. Preserve that uncertainty instead of inventing individual boat passages.'),
    scene('The parties disperse and Palomides mourns the lost friendship','post-lonazep-parallel-departures',[
      ['arthur','Returns toward Camelot with his knights.','drew unto Camelot'],
      ['palomides','Travels with the kings, mourning both Isoud and lost Tristram fellowship.','depart from the fellowship'],
    ],'These are separate routes from the lovers’ Joyous Gard return. The two kings’ identities require the adjacent-source ambiguity audit; grief is not a death state.'),
  ]},
  {book:10,chapter:81,scenes:[
    scene('Ector and Bleoberis depart after the week’s rest','joyous-gard-guest-departure',[
      ['bleoberis','Leaves after seven nights with generous gifts.','great gifts'],
      ['ector-de-maris','Departs with Bleoberis.','these two good knights'],
      ['gareth','Remains at Joyous Gard.','Sir Gareth and Sir Dinadan abode'],
      ['dinadan','Stays with Tristram after the guests leave.','with Sir Tristram'],
    ],'Tristram and Isoud are the farewell hosts. The gifts are unspecified; no invented named weapons or lands should be added.'),
    scene('Guenever receives them after her illness','guenever-recovered-seaside-castle',[
      ['bleoberis','Reaches Guenever’s seaside castle.','Sir Bleoberis and Sir Ector were come'],
      ['ector-de-maris','Arrives with the report from Joyous Gard.','from Sir Tristram'],
      ['guenever','Has recovered from illness and asks their origin.','recovered of her malady'],
    ],'Her illness explains the earlier absence at Lonazep. The seaside castle is unnamed and not automatically Camelot, Joyous Gard or the tournament priory.'),
    scene('The report of Tristram and Isoud’s welfare','guenever-recovered-seaside-castle',[
      ['guenever','Asks about the lovers.','How doth Sir Tristram'],
      ['bleoberis','Joins the paired reply praising their welfare and Isoud.','those two knights'],
      ['ector-de-maris','Shares the report of peerless beauty and kindness.','we saw never her match'],
    ],'The lovers are absent subjects. Praise is the travellers’ assessment, not a measurable universal beauty ranking.'),
    scene('Guenever regrets missing the assembly','guenever-recovered-seaside-castle',[
      ['guenever','Regrets illness kept her from the great tournament.','my sickness while that tournament endured'],
    ],'The regret is retrospective. Do not place her at Lonazep because she attended the distinct Surluse event.'),
    scene('The three days’ prizes recounted','guenever-lonazep-prize-report',[
      ['bleoberis','Reports the three days’ winners with Ector.','the knights told her'],
      ['ector-de-maris','Shares the assessment that Launcelot and Tristram had least dishonour.','these knights'],
      ['guenever','Asks who performed best overall.','all these three days'],
    ],'The report gives Palomides day one, Tristram day two and Launcelot day three, whereas the direct final award was shared. Preserve the differing summary without rewriting either.'),
    scene('The discussion of envy and courtesy','guenever-lonazep-envy-discussion',[
      ['bleoberis','Shares the account blaming Palomides’s party change for lost honour.','he turned against the party'],
      ['ector-de-maris','Joins the reported judgment of envy.','passing envious'],
      ['guenever','Responds with a general warning against envy and praise of courtesy.','Then shall he never win worship'],
    ],'The report attributes a change to Palomides, while the direct final sequence had Tristram switch and Palomides remain. Preserve that source tension; the queen’s future maxim is not a guarantee of all later outcomes.'),
  ]},
  {book:10,chapter:82,scenes:[
    scene('Palomides leaves the kings after receiving gifts','palomides-two-kings-gift-departure',[
      ['palomides','Refuses to stay and rides away near noon despite gifts.','in no wise he would abide'],
      ['marhalt-ireland-king','Sends a great courser through a servant.','king of Ireland sent a man'],
      ['scots-lonazep-king','Provides generous gifts.','king of Scotland gave'],
    ],'The earlier escort was Wales and Scotland, now Ireland and Scotland. The courser is a new gifted mount; the displaced previous horse’s fate is unspecified.'),
    scene('The wounded knight found lamenting','palomides-epinegris-forest-well',[
      ['palomides','Finds a wounded lamenting knight by a well with horse tied nearby.','a fair wounded knight'],
      ['epinegris','Weeps and sighs in great distress.','as though he would die'],
    ],'The stranger is named later. The grief simile is not a completed death; he is physically wounded as well as sorrowful.'),
    scene('The offer to share their sorrows','palomides-epinegris-forest-well',[
      ['palomides','Offers to lie and lament together, claiming far greater sorrow.','let me lie down'],
    ],'The hundredfold comparison is emotional rhetoric, not a quantitative measure. The wounded man remains the addressee.'),
    scene('The names and Palomides’ family disclosed','palomides-epinegris-forest-well',[
      ['palomides','Names himself Astlabor’s heir and distinguishes his unbaptized state from his two baptized brothers.','son and heir unto King Astlabor'],
      ['epinegris','Names himself Northumberland’s prince on learning the identity.','my name is Epinogris'],
    ],'Astlabor, Safere and Segwarides are absent family referents. The brothers’ baptism is a direct reported status, not Palomides’s own completed conversion.'),
    scene('Palomides tells of his love for Isoud','palomides-epinegris-forest-well',[
      ['epinegris','Invites them to sit and compare woes.','let us either complain'],
      ['palomides','Names Isoud, Mark’s wife, as his beloved.','La Beale Isoud, King Mark’s wife'],
    ],'Isoud remains absent. The declared love does not establish mutual affection.'),
    scene('Epinogris questions the rivalry with Tristram','palomides-epinegris-forest-well',[
      ['epinegris','Calls loving Isoud folly given Tristram’s rivalry.','great folly'],
      ['palomides','Reports a month’s companionship and despairs of ever seeing her or his friend again.','this month'],
    ],'The month is his retrospective estimate, not an exact calendar anchor for every preceding adventure. “For ever” is his despairing prediction, not an approved permanent story endpoint.'),
    scene('Palomides admits that Isoud never returned his love','palomides-epinegris-forest-well',[
      ['epinegris','Asks whether Isoud ever showed reciprocal love or intimacy.','loved she you ever again'],
      ['palomides','Explicitly denies any returned love or pleasure and recalls her rebuke.','never had I pleasure with her'],
    ],'This directly limits the romance state: his passion and inspiration do not imply an affair with Isoud. Her rebuke is past, not a new present confrontation.'),
    scene('Palomides regrets the lost fellowship','palomides-epinegris-forest-well',[
      ['palomides','Admits deserving the rebuke and mourns lost companionship and prowess.','I well deserved that rebuke'],
    ],'Remorse is explicit after his earlier threats. His forecast that he will never regain such honour must remain belief, not an enforced future state.'),
  ]},
  {book:10,chapter:83,scenes:[
    scene('Epinogris recounts how he won the lady','palomides-epinegris-forest-well',[
      ['epinegris','Reports killing the lady’s father and one escort after Lonazep to win her.','I slew the earl'],
    ],'The third knight fled. The report does not establish that the unnamed lady consented to her father’s killing; do not sanitize the conquest or turn the past victims into present living cast.'),
    scene('Helior’s attack and the loss of the lady recalled','palomides-epinegris-forest-well',[
      ['epinegris','Reports being left for dead by Helior, who took the lady after their horse and foot duel.','Sir Helior wounded me'],
    ],'His surviving speech proves “left for dead” is not actual death. This supplies the cause of his current wounds without reenacting the reported fight.'),
    scene('Palomides promises to seek the lady','palomides-epinegris-forest-well',[
      ['palomides','Promises to recover the lady if he can find Helior.','get you your lady again'],
    ],'The pledge is conditional on encounter. The lady remains absent until she actually appears below.'),
    scene('Epinogris brought to a hermitage','epinegris-recovery-hermitage',[
      ['palomides','Helps the wounded man mount and escorts him to rest.','take his horse'],
      ['epinegris','Rests at the hermitage.','rested him'],
    ],'The hermitage is unnamed. No instant healing or new named hermit is supplied.'),
    scene('The knight with Ector’s shield and his ten men seen','palomides-safere-hermitage-leaves',[
      ['palomides','Walks outside and sees a knight bearing Ector’s former shield.','seen Sir Ector de Maris bear beforehand'],
      ['safere','Rides with ten following knights resting under leaves in the heat.','a ten knights'],
    ],'Safere is not named to Palomides yet. The shield’s earlier use by Ector does not make this rider Ector or supply the missing transfer route.'),
    scene('Helior appears with the lady','helior-lady-hermitage-road',[
      ['helior-preuse','Arrives with a green shield bearing a white lion.','a green shield'],
      ['epinegris-lady','Is led on a palfrey.','leading a lady upon a palfrey'],
    ],'The next span links the rider to Epinogris’s assailant. The lady’s personal name remains undisclosed.'),
    scene('The two knights clash over the lady','safere-helior-hermitage-road-duel',[
      ['safere','Challenges Helior, shares a mutual fall and fights on foot over an hour.','more than an hour'],
      ['helior-preuse','Promises defense and meets the challenge.','unto my power'],
    ],'This cut also calls the challenging master green-shielded after identifying his Ector shield; retain the confused shield descriptions without inventing a third fighter.'),
    scene('Helior yields his life and the lady','safere-helior-hermitage-road-duel',[
      ['safere','Throws Helior, unhelms him and threatens beheading.','unlaced his helm'],
      ['helior-preuse','Begs life and yields the lady.','prayed him to save his life'],
      ['palomides','Observes and rises to fulfill the promise of help.','All this Sir Palomides saw'],
    ],'The beheading is not carried out. The lady remains physically nearby on the road.'),
    scene('The lady learns Epinogris is alive','palomides-epinegris-lady-recognition',[
      ['palomides','Takes the lady’s hand and tells her Epinogris is at the hermitage.','here is Epinogris'],
      ['epinegris-lady','Rejoices at news of survival after believing him lost.','and he be on live'],
    ],'Her words disclose grief for lost honour and his presumed death; they do not erase the earlier violence by either claimant.'),
    scene('The new victor challenges Palomides’ intervention','palomides-safere-lady-dispute',[
      ['safere','Challenges Palomides’s taking the lady after watching his tiring duel.','Whither wilt thou'],
      ['palomides','Insists on proceeding.','what me list'],
    ],'Safere names leading knights including Palomides as comparisons while unaware he faces that very man. No physical appearance of Launcelot or Tristram follows from their names.'),
    scene('The brothers fight without recognition','palomides-safere-unknown-brothers-duel',[
      ['palomides','Fights his unidentified brother on foot and is wounded.','either wounded other'],
      ['safere','Shares the hour-plus bloody fight.','more than an hour'],
    ],'Neither recognizes the family relationship during combat. The wounds are actual but no death is stated.'),
    scene('Safere and Palomides exchange names','palomides-safere-brothers-recognition',[
      ['palomides','Asks the strong knight’s name and identifies himself in return.','my name is Sir Palomides'],
      ['safere','Names himself and Astlabor’s family.','my name is Safere'],
    ],'Segwarides and Astlabor are absent kin. The exchange explicitly resolves Ector’s shield wearer to Safere.'),
    scene('The brothers reconcile','palomides-safere-brothers-reconciliation',[
      ['safere','Kneels and asks mercy.','prayed him of mercy'],
      ['palomides','Shares the unhelmed tearful embrace and kiss.','either kissed other weeping'],
    ],'The hostile duel ends in recognized kinship. No instantaneous healing of their mutual wounds is narrated.'),
    scene('Epinogris prepares to help Palomides','epinegris-recovery-hermitage',[
      ['epinegris','Gets out of bed, hears fighting and arms to aid Palomides if needed.','he armed him'],
    ],'His preparation is simultaneous with the nearby battle and reconciliation. He does not actually strike either brother in this span.'),
  ]},
  {book:10,chapter:84,scenes:[
    scene('The lady restored to Epinogris','epinegris-hermitage-reunion',[
      ['palomides','Brings the lady to Epinogris.','brought her to Sir Epinogris'],
      ['epinegris','Rejoices, swoons and thanks both brothers.','either swooned for joy'],
      ['epinegris-lady','Shares the emotional reunion alive.','great joy betwixt them'],
      ['safere','Blesses the reunited couple.','Jesu send you joy'],
    ],'The paired swoons are not deaths. The reunion does not retrospectively justify every prior killing in the competition over her.'),
    scene('The wounded knight and lady escorted to their castle','epinegris-castle-escort-arrival',[
      ['epinegris','Asks protection while still sorely wounded and rides a soft ambler.','sore wounded'],
      ['epinegris-lady','Rides behind him on the same ambler.','his lady behind him'],
      ['palomides','Agrees to escort and receives warm hospitality.','ready to conduct you'],
      ['safere','Accompanies his brother and the pair to their castle.','Sir Safere, his brother'],
    ],'Shared mount seating is explicit. The castle is Epinogris’s but unnamed; the wound is not cleared by the joyful arrival.'),
    scene('The brothers ride until they hear mourning','palomides-safere-next-day-manor-road',[
      ['palomides','Leaves next morning and rides until afternoon with Safere.','all that day until afternoon'],
      ['safere','Suggests investigating the manor’s loud grief.','let us wit what noise'],
    ],'The restored couple stays behind. A new household’s mourning must not be assumed to concern Epinogris.'),
    scene('The old man at the manor gate','palomides-safere-mourning-manor-gate',[
      ['mourning-manor-old-praying-man','Sits at the gate saying prayers and beads.','an old man'],
    ],'Both brothers approach physically. The praying man’s office and name are unspecified; do not automatically turn him into a hermit or the dead lord’s father.'),
    scene('The grieving household seen within','palomides-safere-mourning-manor-interior',[
      ['palomides','Dismounts, enters and asks the cause of grief.','wherefore weep ye'],
      ['safere','Leaves his horse and enters beside his brother.','Sir Palomides and Sir Safere alit'],
    ],'Many unnamed goodly men weep inside. The horses remain outside the gate, relevant to the subsequent capture.'),
    scene('Palomides recognized as the lord’s slayer','mourning-manor-palomides-recognition',[
      ['mourning-manor-recognizing-knight','Identifies Palomides to the household as their lord’s killer at Lonazep.','for I know him well'],
    ],'The dead lord is unnamed; this report supplies a death not individually narrated among earlier tournament falls. Do not retroactively assign a known fallen knight as the victim without evidence.'),
    scene('The sixty men arm against the visitors','mourning-manor-sixty-man-attack',[
      ['palomides','Is openly challenged as the accused killer.','thou art known'],
      ['safere','Is attacked alongside his brother.','upon Sir Safere'],
    ],'Sixty arm, some mounted and some on foot. Their claim that the prisoner must die is an accusation and intended outcome, not yet a sentence or completed execution.'),
    scene('The two-hour defence and capture','mourning-manor-brothers-capture',[
      ['palomides','Fights back-to-back with Safere before surrender and confinement.','put in a strong prison'],
      ['safere','Shares the nearly two-hour defense and capture.','the one set his back to the other'],
    ],'Opposition is twenty knights plus forty gentlemen and yeomen. Both give and receive blows; no exact injury ledger or named battle deaths are supplied.'),
    scene('Palomides condemned and Safere acquitted','mourning-manor-twelve-knight-judgment',[
      ['palomides','Is found guilty by twelve knights within three days.','Sir Palomides guilty'],
      ['safere','Is found not guilty of the lord’s death.','Sir Safere not guilty'],
    ],'The verdict concerns this local tribunal. Acquittal authorizes release; Palomides’s death sentence is not yet executed.'),
    scene('The brothers’ sorrowful parting','mourning-manor-safere-release',[
      ['safere','Leaves grieving after acquittal.','Sir Safere departed'],
      ['palomides','Accepts possible shameful death but regrets surrendering.','I should never have been yolden'],
    ],'Safere is released and Palomides remains confined. His conditional acceptance is not a present death or proof of a just conviction.'),
    scene('Palomides bound for transfer to Pelownes','palomides-twelve-escort-pelownes-transfer',[
      ['palomides','Is bound beneath an old horse’s belly for transfer under twelve knights.','bound his legs'],
    ],'Pelownes is the seaside destination where the victim’s father will judge him. The escort’s plan and route do not mean completed arrival or execution.'),
    scene('A friend recognizes Palomides on the road','joyous-gard-palomides-bound-road-sighting',[
      ['palomides-rescue-report-knight','Rides out from Joyous Gard, recognizes the bound man and asks the cause.','one that knew Sir Palomides'],
      ['palomides','Is seen tied on the poor mount.','bounden upon a crooked courser'],
    ],'The friend is unnamed and distinct from Tristram, who remains to receive the report. The twelve escort knights are present and do not stop this exchange in the text.'),
    scene('The request for forgiveness and farewell','joyous-gard-palomides-bound-road-sighting',[
      ['palomides','Explains the sentence and asks forgiveness and farewell conveyed to Tristram, Isoud and the fellowship.','I ask them forgiveness'],
    ],'All named addressees are absent recipients of a requested message. The condemned man’s fear of death is not an actual death announcement.'),
    scene('The messenger rides to Tristram','joyous-gard-palomides-rescue-report',[
      ['palomides-rescue-report-knight','Returns urgently and tells Tristram the whole plight through tears.','there he told him all'],
      ['tristram','Receives the news at Joyous Gard.','went unto Sir Tristram'],
    ],'Palomides continues separately under escort. The messenger’s tears are a response to danger, not evidence he witnessed an execution.'),
  ]},
  {book:10,chapter:85,scenes:[
    scene('Tristram resolves to rescue Palomides despite their quarrel','joyous-gard-tristram-rescue-resolution',[
      ['tristram','Decides not to let his enemy-companion die shamefully.','yet will not I suffer him'],
    ],'Anger persists alongside active mercy. The resolution precedes the ride and is not itself a completed rescue.'),
    scene('Tristram rides towards Pelownes','tristram-two-squires-pelownes-road',[
      ['tristram','Arms and rides fast with two squires toward the sentence’s destination.','two squires with him'],
    ],'No Isoud departure is supplied. The two attendants travel with him and require final cast entries.'),
    scene('Launcelot sees the bound prisoner','launcelot-well-palomides-escort-sighting',[
      ['launcelot','Is dismounted drinking at a well, helmets as the escort passes and notices Palomides.','put on his helm'],
      ['palomides','Passes bound under twelve knights toward the threatened death.','led shamefully'],
    ],'Launcelot is on an independent route, not Tristram in disguise. His horse is tied nearby before he remounts.'),
    scene('Launcelot resolves to intervene','launcelot-well-rescue-resolution',[
      ['launcelot','Decides to rescue Palomides even at risk of his own life.','I will help him'],
    ],'The conditional self-sacrifice does not become a death state. The prisoner is still alive ahead on the road.'),
    scene('The demand for Palomides’ release','launcelot-twelve-knights-release-demand',[
      ['launcelot','Mounts, takes his spear and questions the escort.','whither lead ye that knight'],
    ],'All twelve guards and Palomides are physical addressees/nearby participants. The request comes before attack, not as a report after violence.'),
    scene('The escort refuses and Launcelot gives warning','launcelot-twelve-knights-release-demand',[
      ['launcelot','Cannot secure release peacefully and warns he will rescue by force.','borrow him with fairness'],
    ],'The twelve defend their sentence and turn to confront him. Their claim of deserved death is not a final narrator judgment of guilt.'),
    scene('Four unhorsed with one spear','launcelot-palomides-escort-rescue-battle',[
      ['launcelot','Throws the first four guards before the spear breaks.','three more with one spear'],
    ],'Four of twelve are down; the action continues with a sword. Neither horse nor rider is explicitly killed.'),
    scene('The rest defeated and Palomides given a captured horse','launcelot-palomides-escort-rescue-battle',[
      ['launcelot','Throws the remaining guards, unbinds Palomides and provides the best captured mount.','loosed Sir Palomides'],
      ['palomides','Is released and set on the captured horse.','set him upon that horse'],
    ],'All twelve are defeated and most badly wounded, without explicit deaths. The new good mount replaces the bound old steed; the latter’s later fate is not supplied.'),
    scene('Tristram meets the gold-shielded rescuer','launcelot-palomides-tristram-return-road',[
      ['palomides','Sees Tristram coming as the rescued pair return toward Joyous Gard.','ware of Sir Tristram'],
      ['launcelot','Recognizes Tristram while carrying a golden shield.','a golden shield'],
      ['tristram','Does not recognize Launcelot because of that shield.','knew him not'],
    ],'The three are now physically together on the road. The two squires remain with Tristram unless later separated.'),
    scene('Palomides prevents a mistaken encounter','launcelot-palomides-tristram-return-road',[
      ['launcelot','Prepares a joust to maintain his disguise.','made him ready to joust'],
      ['palomides','Warns Tristram off because this knight saved him.','joust not with this knight'],
    ],'No charge or actual blow occurs. Palomides identifies his rescuer’s deed, not yet his personal name to Tristram.'),
    scene('Palomides thanks Tristram and recounts the rescue','three-knights-rescue-gratitude-road',[
      ['tristram','Approaches slowly after the warning.','a soft trotting pace'],
      ['palomides','Thanks him for attempting rescue despite his own past offenses, then recounts Launcelot’s victory.','undeserved'],
    ],'Launcelot remains the unnamed rescued-party companion. The twelve defeated guards are reported, not brought to Joyous Gard as a new retinue.'),
  ]},
  {book:10,chapter:86,scenes:[
    scene('The gold-shielded knight refuses his name','three-knights-gold-shield-road-interview',[
      ['tristram','Asks the rescuer’s origin and name.','of whence be ye?'],
      ['launcelot','Calls himself errant and withholds his name.','I will not tell you'],
    ],'Palomides remains the rescued companion. The reader knows Launcelot, but Tristram’s current recognition is explicitly incomplete.'),
    scene('Tristram presses his rescuer to visit','three-knights-joyous-gard-invitation',[
      ['launcelot','Proposes leaving for other business.','I will depart from you'],
      ['tristram','Insists on at least one night’s hospitality.','play you with me this night'],
    ],'The accepted invitation follows; no permanent residence promise is made.'),
    scene('The narrator explains Launcelot’s intended visit','narrative-commentary',[],
      'Launcelot agrees, and the narrator reveals visiting Tristram was his actual purpose all along. This interior motive does not mean Tristram had already identified the visitor on the road.'),
    scene('Launcelot recognized when unhelmed','joyous-gard-gold-shield-visitor-recognition',[
      ['launcelot','Dismounts, stables his horse and unarms, revealing his identity.','Sir Launcelot was unhelmed'],
      ['tristram','Recognizes and embraces him.','took Sir Launcelot in arms'],
      ['isoud-ireland','Shares the embrace and welcome.','so did La Beale Isoud'],
      ['palomides','Recognizes the unhelmed rescuer and kneels in thanks.','thanked Sir Launcelot'],
    ],'This explicit recognition includes Palomides, despite his prior familiarity with the rescuer’s actions. Horses are led to a stable by unnamed attendants, not abandoned on the road.'),
    scene('Launcelot raises and welcomes Palomides','joyous-gard-rescuer-thanks',[
      ['launcelot','Raises Palomides and affirms the duty to rescue a renowned knight.','lightly took him up'],
      ['palomides','Receives the welcome but grows sadder when seeing Isoud.','heavier he waxed day by day'],
    ],'The later daily decline is a compressed interval, not a single instantaneous wound. Isoud’s mere presence is not consent to his love.'),
    scene('Launcelot and Ector leave while Palomides remains','joyous-gard-two-month-stay',[
      ['launcelot','Leaves after three or four days.','three or four days departed'],
      ['ector-de-maris','Rides away with Launcelot.','with him rode Sir Ector'],
      ['dinadan','Stays with Tristram for more than two months.','a two months and more'],
      ['palomides','Remains and visibly wastes through mourning.','faded and mourned'],
      ['tristram','Hosts the prolonged stay.','left with Sir Tristram'],
    ],'Ector reappears without a narrated arrival after his earlier departure to Guenever. Do not invent a journey or assume the three/four-day and two-month spans are simultaneous endpoints for every person.'),
    scene('Palomides sees his altered face in the well','palomides-reflection-forest-well',[
      ['palomides','Rides alone at dawn, sees his changed reflection and resolves to stop wasting over impossible love.','his own visage'],
    ],'Reflection is not another person. Emotional wasting is narrated without a medical diagnosis or an exact quantified weight change.'),
    scene('The song for Isoud begun','palomides-isoud-song-well',[
      ['palomides','Lies by the well and composes a rhyme about himself and Isoud.','make a rhyme'],
    ],'The source summarizes the song instead of supplying full lyrics. Isoud is absent; no new love letter is delivered.'),
    scene('Tristram hears the song while hunting','tristram-armed-hunt-song-approach',[
      ['tristram','Hunts armed after the Breuse incident and approaches the unknown singer.','never more unarmed'],
      ['palomides','Sings loudly by the well.','heard one sing'],
    ],'The renewed armed-hunting rule is explicitly linked to the later Breuse encounter. The hart of greese is a hunting target, not a guaranteed kill.'),
    scene('Tristram dismounts to listen unseen','tristram-overhears-palomides-song',[
      ['tristram','Ties his horse and listens on foot to the entire complaint.','from the beginning to the ending'],
      ['palomides','Sings Isoud’s praises without knowing the listener is present.','sang loud and merrily'],
    ],'Tristram now obtains direct evidence of the love through overhearing. The singer’s melodic merriment coexists with the sorrowful content.'),
    scene('Anger restrained for the unarmed knight’s sake','tristram-overhears-palomides-song',[
      ['tristram','Considers killing the unarmed singer but restrains himself for honour.','restraint of his anger'],
      ['palomides','Remains unarmed and exposed by the well.','Sir Palomides was unarmed'],
    ],'The contemplated killing is explicitly withheld. No wound or death occurs in this moment.'),
    scene('Tristram accuses Palomides of treason','tristram-palomides-song-confrontation',[
      ['tristram','Approaches and demands an answer for love he interprets as treachery.','how thou wilt acquit thee'],
    ],'The accusation and threat are spoken, not an adjudicated universal rule that unrequited love is treason. Palomides responds with a contrary argument.'),
    scene('Palomides admits his love and recalls Kehydius’ fate','tristram-palomides-song-confrontation',[
      ['palomides','Admits lifelong unrewarded devotion and compares himself with the dead Kehydius.','never reward nor bounte'],
    ],'Kehydius’s death is now recalled as past, whereas the earlier narrative anticipated it. No witnessed deathbed or date is supplied. Palomides’s willingness to die is despairing speech, not a completed suicide.'),
    scene('Palomides denies that unrequited love is treason','tristram-palomides-song-confrontation',[
      ['tristram','Repeats the charge of treason.','uttered your treason'],
      ['palomides','Defends freedom to love and acknowledges Tristram alone enjoys Isoud.','love is free for all men'],
    ],'The argument does not establish returned affection or an affair for Palomides. His lifelong vow and prediction are intentions, not reader-state proof of every future outcome.'),
  ]},
  {book:10,chapter:87,scenes:[
    scene('The duel proposed over Isoud','tristram-palomides-song-duel-proposal',[
      ['tristram','Demands a fight to the uttermost.','I will fight with you'],
      ['palomides','Accepts while voicing indifference between life and death.','as good will to die'],
    ],'No immediate fight occurs, since Palomides is unarmed and requests a date. His despair is not an actual death.'),
    scene('The fifteen-day appointment at Joyous Gard','tristram-palomides-fifteen-day-appointment',[
      ['palomides','Proposes fifteen days hence in the meadow below Joyous Gard.','This day fifteen days'],
      ['tristram','Objects and wants tomorrow.','fight to-morn'],
    ],'The meadow is a source-supported relative location, not a surveyed coordinate. The disagreement is resolved next.'),
    scene('Palomides asks time to recover strength','tristram-palomides-fifteen-day-appointment',[
      ['palomides','Requests rest because he is thin and long lovesick.','I am meagre'],
      ['tristram','Agrees to the fifteen-day well appointment.','promised faithfully'],
    ],'The shared appointment mentions a well after the meadow; final geography must preserve both related anchors without inventing distance. Time is scheduled, not elapsed.'),
    scene('The missed appointment at Merlin’s peron recalled','tristram-palomides-prior-appointment-dispute',[
      ['tristram','Recalls Palomides’s previous nonappearance and complains the quarrel would have been resolved.','ye brake me once a promise'],
      ['palomides','Repeats imprisonment as the reason he could not attend.','I was at that day in prison'],
    ],'This reaffirms the supplied explanation, not a new capture or admission of cowardice. The nine-knights-plus-Breuse recollection remains distinct from the initial numerical description.'),
    scene('Palomides goes to Arthur’s court for witnesses','palomides-four-knights-four-sergeants-route',[
      ['palomides','Fetches four knights and four sergeants from Arthur’s court and rides back.','four knights and four sergeants-of-arms'],
    ],'Arthur is the court’s owner but not explicitly a speaking witness recruiter. The exact identities of all eight escorts are not given.'),
    scene('The accidental arrow wounds Tristram and kills his horse','tristram-pre-duel-hunting-arrow-accident',[
      ['tristram','Is struck through the thigh by an arrow shot at a hart three days before the duel.','in the thick of the thigh'],
      ['tristram-hunting-accident-archer','Shoots at the hart and accidentally hits the rider and kills his horse.','by misfortune'],
    ],'The narrator explicitly describes accident, not Palomides’s plot. The horse’s death is stated; neither hart’s death nor the archer’s identity is supplied.'),
    scene('Tristram returns on another horse','joyous-gard-tristram-arrow-wound-return',[
      ['tristram','Bleeds heavily, takes a replacement horse and returns distressed over missing the duel.','took another horse'],
    ],'The dead hunting mount is not revived. New horse provenance is unspecified, so no invented gift or theft should be added.'),
    scene('Tristram suspects Palomides and cannot be comforted','joyous-gard-tristram-arrow-wound-bed',[
      ['tristram','Falsely suspects Palomides arranged the wound to prevent their battle.','ever he deemed'],
      ['isoud-ireland','Cannot comfort him among the other attendants.','neither Queen La Beale Isoud'],
    ],'His suspicion conflicts with the narrated accident and is rejected by his knights next chapter. Distress is not reliable evidence of conspiracy.'),
  ]},
  {book:10,chapter:88,scenes:[
    scene('Tristram’s companions reject his suspicion','joyous-gard-tristram-arrow-wound-bed',[
      ['tristram','Is surrounded by knights who do not believe his accusation.','about Sir Tristram'],
    ],'The companions deny Palomides’s direct or indirect responsibility. Their response supports the narrator’s accident account; no new investigation or confession occurs.'),
    scene('Palomides arrives with the witnesses','joyous-gard-duel-well-witnesses',[
      ['palomides','Keeps the date with four knights and three equipment-bearing sergeants.','three sergeants-of-arms'],
    ],'This arrival lists three sergeants after the earlier four recruited. Their separate burdens are helm, spear and sword; preserve the number change without inventing a death or departure for a fourth.'),
    scene('The two-hour wait and the squire sent','joyous-gard-duel-well-witnesses',[
      ['palomides','Waits nearly two hours then sends a squire for Tristram.','nigh two hours'],
    ],'The appointed challenger is physically absent. Waiting is not proof Tristram broke the appointment out of fear.'),
    scene('The messenger admitted to Tristram’s bedside','joyous-gard-tristram-wound-messenger-audience',[
      ['palomides-duel-inquiry-squire','Comes to the bed and asks if Tristram will fight.','whether ye would do battle'],
      ['tristram','Orders the visitor admitted while confined in bed.','thereas he lay in his bed'],
    ],'Palomides remains at the well. The bedside encounter is a message relay, not a physical confrontation between rivals.'),
    scene('Tristram shows the wound and promises to seek Palomides','joyous-gard-tristram-wound-messenger-audience',[
      ['tristram','Shows a six-inch-deep thigh wound and promises a later duel after healing.','six inches deep'],
    ],'The squire now has direct visual evidence of incapacity. The intended later search is not an actual current journey or proof the wound is feigned.'),
    scene('Palomides receives the report with relief','joyous-gard-duel-well-report-return',[
      ['palomides-duel-inquiry-squire','Returns with the wound report.','the squire departed'],
      ['palomides','Is relieved to avoid likely defeat against the formidable rival.','he was glad'],
    ],'His relief is not evidence he caused the accident. His forecast of losing remains a hypothetical outcome of an unfought duel.'),
    scene('Tristram healed within a month','tristram-month-healing-palomides-separation',[
      ['palomides','Leaves on an unspecified adventure route.','whereas fortune led him'],
      ['tristram','Recovers from the thigh wound within a month.','whole of his hurt'],
    ],'Different locations and intervals apply to each man. Recovery is now explicit, allowing later mounted search.'),
    scene('The summer search for Palomides','tristram-summer-palomides-search',[
      ['tristram','Searches country to country through a quarter of summer without meeting Palomides.','could never meet'],
    ],'The many successful adventures are summarized, not enumerated scene licenses for invented fights. The quarter-summer duration lacks an exact calendar year.'),
    scene('Tristram’s fame provokes Launcelot’s kin','launcelot-kin-tristram-envy-plan',[],
      'As Tristram’s reputation rises, Launcelot’s unnamed brothers and kinsmen want to kill him from envy. This is a collective hostile intention, not a completed murder or proof every named relative shares the plan.'),
    scene('Launcelot forbids any treachery against Tristram','launcelot-kin-tristram-protection-order',[
      ['launcelot','Openly threatens any kinsman who harms Tristram and condemns their envy.','I shall slay the best of you'],
    ],'His warning prevents treating his relatives’ hostility as his own. No relative is actually killed in this span; the addressees remain an unspecified kin group.'),
    scene('The letters and gifts from Liones','liones-tristram-reputation-support',[],
      'Cornwall and Liones hear the fame, and Liones sends letters and substantial gifts to maintain Tristram’s rank. Senders and gifts are unnamed; do not invent named patrons, weapons or mapped land grants.'),
    scene('Tristram’s returns to Isoud','joyous-gard-tristram-intermittent-returns',[
      ['tristram','Returns intermittently to Joyous Gard during his travels.','resorted unto Joyous Gard'],
      ['isoud-ireland','Remains there and loves him deeply.','loved him as her life'],
    ],'Repeated visits are a narrative summary, not a single final retirement or current death. The narrative then changes focus to Launcelot.'),
    scene('The transition to Launcelot’s book','narrative-commentary',[],
      'Retained colophon closes Book X’s Tristram narrative and announces Book XI on Launcelot. It changes narrative focus without moving the characters or ending their lives.'),
  ]},
]
