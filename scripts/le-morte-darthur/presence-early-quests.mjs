const scene=(title,place,cast,findings)=>[title,cast.map(([id,status,evidence])=>[id,status,place,evidence]),findings]
export const presenceEarlyQuests = [
  {book:1,chapter:18,scenes:[
    scene('The journey to Cameliard','cameliard-approach',[
      ['arthur','Travels with twenty thousand toward Cameliard over six days.','King Arthur, and King Ban, and King Bors'],
      ['ban','Accompanies Arthur’s army on the six-day journey.','came within six days'],
      ['bors-king','Travels with the allied fellowship to Cameliard.','a twenty thousand'],
    ],'The six days are an explicit journey interval. No unnamed stops or exact route are supplied.'),
    scene('Leodegrance’s relief','cameliard-battle',[
      ['arthur','Helps relieve Leodegrance and drive Rience away.','rescued King Leodegrance'],
      ['ban','Joins the relief of Cameliard.','rescued King Leodegrance'],
      ['bors-king','Takes part in defeating Rience’s people.','slew there much people of King Rience'],
      ['leodegrance','Is rescued from the attack upon his country.','rescued King Leodegrance'],
      ['rience','Is put to flight after the loss of ten thousand men.','put him to flight'],
    ],'The count refers to Rience’s unnamed men. Rience himself survives.'),
    scene('Leodegrance’s hospitality','cameliard-royal-place-unknown',[
      ['leodegrance','Thanks the three kings and entertains them.','great cheer of King Leodegrance'],
      ['arthur','Receives Leodegrance’s thanks for the relief.','these three kings'],
      ['ban','Shares the hospitality after the victory.','thanked them of their great goodness'],
      ['bors-king','Is welcomed among Leodegrance’s rescuers.','these three kings'],
    ],'No exact hall or castle is named in this welcome.'),
    scene('Guenever at Cameliard','cameliard-royal-place-unknown',[
      ['arthur','Sees Guenever for the first time and loves her.','Arthur the first sight of Guenever'],
      ['guenever','Is seen as Leodegrance’s daughter at Cameliard.','the king'],
    ],'The later marriage is anticipated, not performed here. Leodegrance’s fatherhood does not itself establish he stands beside her at the first sight.'),
    scene('The allies take leave','cameliard-departure',[
      ['arthur','Offers to accompany Ban and Bors to their threatened countries.','I will go with you'],
      ['ban','Declines Arthur’s immediate help and promises reciprocal aid when needed.','Nay, said the kings'],
      ['bors-king','Plans to hire knights with the gifts and resist Claudas at home.','we shall wage good knights'],
    ],'Claudas’ devastation is a report. The dialogue is a farewell, not already arrival in France.'),
    scene('Merlin’s forecast','cameliard-departure',[
      ['merlin','Foretells Arthur’s aid abroad and the eleven kings’ deaths through Balin and Balan.','It shall not, said Merlin'],
      ['arthur','Hears the forecast that he will be needed abroad within a year or two.','King Arthur may not be long from you'],
      ['ban','Receives Merlin’s assurance that the allies will not need to return for another war.','these two kings come again'],
      ['bors-king','Hears that Arthur will avenge the allies on their enemies.','as ye have done on his'],
    ],'Balin and Balan are named in prophecy, not present. The eleven kings are not killed by this speech.'),
    scene('The wounded kings at Sorhaute','sorhaute',[],
      'The narrative moves to all eleven kings in a city within Uriens’ dominions. They refresh themselves, receive treatment and mourn their losses. Final individual roster snapshots must preserve their known wounds rather than mark them healed solely because leeches attend.'),
    scene('News of Wandesborow','sorhaute',[],
      'An unnamed messenger reports forty thousand lawless invaders, described as Saracens, burning the lands and besieging Wandesborow. The eleven kings lament and discuss Arthur, Leodegrance and Rience, all absent subjects of their speech.'),
    scene('The frontier dispositions','sorhaute',[],
      'The confederates agree to defend Cornwall, Wales and the north. The ensuing posting scenes are actual assignments; the decision does not put all eleven simultaneously in every frontier town.'),
    scene('The watch at Nauntes','nauntes-britain',[
      ['idres','Is posted at Nauntes with four thousand men to watch land and water.','King Idres in the City of Nauntes in Britain'],
    ],'The source specifies Britain here. A modern place identification is not assumed from the spelling alone.'),
    scene('The watch at Windesan','windesan',[
      ['nentres','Is stationed with four thousand knights to watch land and water.','King Nentres of Garlot'],
    ],'The city is Windesan in the source, not automatically Windsor. The four thousand at Nauntes belong to a different posting.'),
    scene('The marches fortified','frontier-fortresses-unresolved',[],
      'More than eight thousand further men fortify Cornwall and other knights guard Wales and Scotland. The defence continues three years. No individual ruler’s travel to every fortress is supplied.'),
    scene('The continuing alliance','alliance-location-unknown',[
      ['rience','Joins the rulers’ alliance during its extended preparation.','King Rience of North Wales'],
      ['nero','Adds his powerful following to the confederacy.','Nero that was a mighty man of men'],
    ],'This is a narrated accession to the alliance, not a named-room conference. Preparation for vengeance spans time; Arthur does not attend.'),
  ]},
  {book:1,chapter:19,scenes:[
    scene('Arthur returns to Carlion','carlion',[
      ['arthur','Returns to Carlion after Ban and Bors leave.','King Arthur rode into Carlion'],
    ],'Ban and Bors depart for their own lands; they do not accompany the new visitors from Orkney.'),
    scene('The visitors from Orkney','carlion-court',[
      ['margawse','Comes in the guise of an embassy while secretly spying on Arthur’s court.','King Lot'],
      ['gawaine','Accompanies his mother to Arthur’s court.','Gawaine'],
      ['gaheris','Arrives with the visiting queen and his brothers.','Gaheris'],
      ['agravaine','Travels with the Orkney party.','Agravine'],
      ['gareth','Is among the four sons accompanying their mother.','Gareth'],
    ],'Lot is named as her husband, not an accompanying visitor. Many other knights and ladies are unnamed. Her sons’ ages and knighthood are not supplied here.'),
    scene('Arthur and the visiting queen','carlion-private-place-unknown',[
      ['arthur','Desires the visiting queen and conceives Mordred with her, unaware she is his half-sister.','the king cast great love unto her'],
      ['margawse','Agrees to the intimacy with Arthur and conceives his child.','so they were agreed'],
    ],'The narrator tells the reader their maternal relationship and the child’s name. Arthur’s knowledge explicitly differs. Mordred is conceived, not physically born in the scene.'),
    scene('The month’s visit ends','carlion-departure',[
      ['margawse','Ends a month’s stay and departs.','she rested her a month'],
    ],'The four sons’ departure is not individually narrated. Do not leave them permanently at court or assign a return route without further evidence.'),
    scene('Arthur’s dream','arthur-sleeping-place-unknown',[
      ['arthur','Dreams of destructive griffins and serpents, wounds and a final victory.','the king dreamed a marvellous dream'],
    ],'The dream’s slain people and Arthur’s wounds are not waking states. The narrator repeats that he does not know the queen was his sister.'),
    scene('The hunting party','carlion-hunt-departure',[
      ['arthur','Wakes troubled and prepares to hunt with many knights.','When the king awaked'],
    ],'The accompanying knights are unnamed; do not populate the party with all men who served in the preceding battle.'),
    scene('The great hart','hunting-forest-unknown',[
      ['arthur','Chooses a great hart and pursues it hard through the forest.','This hart will I chase'],
    ],'The animal escapes into cover later; it is not killed in this chase.'),
    scene('The exhausted horse','hunting-forest-unknown',[
      ['arthur','Loses his ridden horse to exhaustion after the prolonged chase.','his horse lost his breath, and fell down dead'],
    ],'An unnamed yeoman goes for another mount. This death is distinct from the horse killed beneath Arthur at Carlion.'),
    scene('The fountain','questing-beast-fountain',[
      ['arthur','Sits by a fountain while the hart remains hidden and his horse lies dead.','he set him down by a fountain'],
    ],'The replacement horse has not arrived. The exact forest and water are not named.'),
    scene('The strange sound','questing-beast-fountain',[
      ['arthur','Hears what seems like hounds and sees the strange beast approach to drink.','the strangest beast that ever he saw'],
    ],'The noise comes from the beast’s belly. Do not create thirty or sixty actual dogs beside the fountain. The beast’s unusual sound is a witnessed marvel.'),
    scene('The beast at the water','questing-beast-fountain',[
      ['arthur','Observes the beast fall silent while drinking and then leave noisily.','the king had great marvel'],
    ],'The beast is a direct animal presence, not an unidentified human. Final entity modeling may use an animal character or a source-specific creature; it must not become a pack of hounds.'),
    scene('Arthur falls asleep','questing-beast-fountain',[
      ['arthur','Falls asleep in deep thought after the beast leaves.','therewith he fell asleep'],
    ],'The beast has departed and no pursuer is present yet.'),
    scene('The knight following the beast','questing-beast-fountain',[
      ['pellinore','Arrives on foot and asks whether the strange beast passed.','there came a knight afoot'],
      ['arthur','Reports seeing the beast and asks the stranger’s purpose.','Such one saw I'],
    ],'The narrator names this knight only at the chapter’s end. The identity key is internal; his displayed name must remain the unknown pursuer until the reveal. His own horse is reported dead, not present as a live mount.'),
    scene('The replacement horse arrives','questing-beast-fountain',[
      ['arthur','Receives a replacement horse brought by an attendant.','came one with the king'],
      ['pellinore','Asks for Arthur’s fresh horse to continue the year-long quest.','he prayed the king to give him the horse'],
    ],'The attendant is unnamed. The requester has not yet taken the horse in this span.'),
    scene('The quest’s pursuer named','narrative-commentary',[],
      'The narrator identifies the pursuer as King Pellinore and anticipates Palamides’ succession after his death. This is a reader-facing identity reveal and future report, not Pellinore dying or Palamides arriving at the fountain.'),
  ]},
  {book:1,chapter:20,scenes:[
    scene('Arthur asks for the quest','questing-beast-fountain',[
      ['arthur','Asks to take over the pursuit for another year.','suffer me to have it'],
      ['pellinore','Refuses, claiming only he or his next kin can achieve it.','by me, or my next kin'],
    ],'The stranger is now named to the reader, but Arthur has not received his name in dialogue. No transfer of the quest is agreed.'),
    scene('Pellinore takes the horse','questing-beast-fountain',[
      ['pellinore','Mounts Arthur’s replacement horse and rides away with a challenge to meet him again.','mounted into the saddle'],
      ['arthur','Protests the taking of his horse but cannot challenge on equal mounted terms.','take my horse by force'],
    ],'The horse passes to Pellinore; Arthur remains on foot. A future joust is proposed, not yet fought.'),
    scene('The king waits at the well','questing-beast-fountain',[
      ['arthur','Remains in thought and orders another horse fetched.','bade his men fetch his horse'],
    ],'Pellinore has departed. The men sent for a new mount are unnamed.'),
    scene('The young traveller','questing-beast-fountain',[
      ['merlin','Approaches in the likeness of a fourteen-year-old and questions Arthur’s sadness.','Merlin like a child of fourteen year'],
      ['arthur','Tells the apparent child of his troubled thoughts.','I may well be pensive'],
    ],'The narrator openly identifies Merlin, while Arthur does not know him. The apparent age is disguise, not Merlin’s birth date.'),
    scene('The traveller’s account of Arthur','questing-beast-fountain',[
      ['merlin','Names Uther and Igraine as Arthur’s parents.','King Uther Pendragon was thy father'],
      ['arthur','Rejects the apparent child’s knowledge of his father.','I will not believe thee'],
    ],'The parents are absent. Arthur’s disbelief must remain distinct from the narrator’s established parentage.'),
    scene('The old traveller','questing-beast-fountain',[
      ['merlin','Returns in an eighty-year-old likeness and foretells the child by Arthur’s sister will destroy the realm.','likeness of an old man of fourscore year'],
      ['arthur','Welcomes the apparently wise old man and hears the disturbing explanation.','the king was right glad'],
    ],'Arthur’s sister and unborn son are discussed, not physically present. The destruction is prophecy, not a current death state.'),
    scene('Merlin names himself','questing-beast-fountain',[
      ['merlin','Identifies himself and foretells his own live burial and Arthur’s battle death.','I am Merlin'],
      ['arthur','Learns the old man and child were Merlin and questions his predicted end.','I must die in battle'],
    ],'Neither foretold death occurs here. Merlin’s imprisonment must not later be represented as a corpse merely because this speech calls it death.'),
    scene('The ride back to Carlion','carlion-approach',[
      ['arthur','Mounts the newly fetched horse and returns to Carlion.','the king mounted on his horse'],
      ['merlin','Rides another horse beside Arthur.','Merlin on another'],
    ],'These are two distinct living mounts; neither is the dead hunting horse nor the replacement taken by Pellinore.'),
    scene('Ector and Ulfius questioned','carlion-court',[
      ['arthur','Asks Ector and Ulfius to confirm his birth.','the king asked Ector and Ulfius'],
      ['ector-foster','Confirms Uther and Igraine as Arthur’s parents.','Uther Pendragon was his father'],
      ['ulfius','Joins the confirmation of Igraine’s motherhood.','Queen Igraine his mother'],
    ],'Merlin arrived with Arthur and speaks again in the following span; his silent continuing attendance needs explicit final resolution.'),
    scene('Igraine summoned','carlion-court',[
      ['arthur','Orders his mother summoned so he can hear her own account.','I will that my mother be sent for'],
      ['merlin','Receives Arthur’s instruction to bring Igraine.','he said to Merlin'],
    ],'Igraine is not present until the next span. Ector and Ulfius’ continuation in the reception is not separately staged.'),
    scene('Igraine and Morgan arrive','carlion-court',[
      ['igraine','Comes in answer to the summons with her daughter Morgan.','the queen was sent for, and she came'],
      ['morgan','Accompanies Igraine to Arthur’s court.','Morgan le Fay, her daughter'],
      ['arthur','Welcomes Igraine warmly before their recognition conversation.','the king welcomed Igraine'],
    ],'The narrator’s praise of Morgan’s beauty supplies no later magical act or hostility in this arrival.'),
  ]},
  {book:1,chapter:21,scenes:[
    scene('Ulfius’s accusation','carlion-feast',[
      ['ulfius','Publicly accuses Igraine of causing the wars by concealing Arthur’s birth and offers his glove.','Right so came Ulfius'],
      ['arthur','Warns Ulfius about the gravity of his accusation.','Beware, said Arthur'],
      ['igraine','Faces a public charge concerning the child taken from her.','this Queen Igraine'],
    ],'The glove is a challenge; no duel is fought. Uther is recalled, not alive at the feast.'),
    scene('Igraine’s answer','carlion-feast',[
      ['igraine','Explains the disguised visit, later marriage and loss of her child to Merlin’s care.','Then spake Igraine'],
      ['ulfius','Is addressed as someone who knows how Uther came in disguise.','ye Sir Ulfius'],
      ['arthur','Hears his mother say she does not know her child’s name or whereabouts.','nor wot not what is his name'],
    ],'Igraine’s account does not put the real Brastias and Jordans in the earlier bedroom. She has not yet recognized Arthur as that child.'),
    scene('Ulfius revises his charge','carlion-feast',[
      ['ulfius','Says Merlin deserves more blame than Igraine.','Merlin is more to blame than ye'],
      ['igraine','Repeats that she bore Uther’s child but does not know where he is.','I wot not where he is become'],
    ],'Arthur is the silent subject present in the continuing audience, but final cast continuity must include him rather than infer he left during this brief exchange.'),
    scene('Mother and son acknowledged','carlion-feast',[
      ['merlin','Takes Arthur’s hand and identifies Igraine as his mother.','Merlin took the king by the hand'],
      ['ector-foster','Testifies that he fostered Arthur at Uther’s command.','Sir Ector bare witness'],
      ['arthur','Embraces and kisses Igraine as both weep.','King Arthur took his mother'],
      ['igraine','Recognizes and embraces the son she had lost.','either wept upon other'],
    ],'This is mutual recognition, not Arthur’s birth or Ector’s first foster-care undertaking. Morgan and Ulfius’ silent attendance remains to be resolved from the continuous feast context.'),
    scene('The eight-day feast','carlion',[
      ['arthur','Orders an eight-day celebration after the recognition.','the king let make a feast'],
    ],'An extended feast is not evidence that each named guest stays in one room continuously for eight days.'),
    scene('The squire and Miles','carlion-court',[],
      'An unnamed mounted squire brings the mortally wounded Miles and reports that a knight by a forest well has slain his master, requesting burial and vengeance. Miles is treated as a death report and remains, not given a living active snapshot. The forest challenger is absent and unnamed in the report.'),
    scene('The court considers the appeal','carlion-court',[],
      'The court reacts to Miles’ death and unnamed people offer advice. No individual counsellor is named in this short span; the corpse is not a speaker.'),
    scene('Griflet’s request','carlion-court',[
      ['griflet','Asks Arthur for knighthood as a young squire of the king’s age.','Griflet that was but a squire'],
      ['arthur','Receives Griflet’s request for the order of knighthood.','he besought the king'],
    ],'This squire status conflicts with earlier Sir and knight narration for Griflet. Preserve the source contradiction rather than invent a second Griflet without evidence.'),
  ]},
  {book:1,chapter:22,scenes:[
    scene('Griflet presses his request','carlion-court',[
      ['arthur','Objects that Griflet is too young for knighthood.','Thou art full young and tender of age'],
      ['griflet','Insists that Arthur make him a knight.','I beseech you make me knight'],
    ],'This request follows the report of Miles’ death. It is not the completed ceremony yet.'),
    scene('Merlin’s warning','carlion-court',[
      ['merlin','Warns that Griflet may not return alive from the fountain knight.','said Merlin'],
      ['arthur','Hears the warning before agreeing to the request.','Well, said Arthur'],
    ],'Griflet is still in the same audience but silent. His future prowess is a prediction and the unnamed fountain challenger is absent.'),
    scene('The order of knighthood','carlion-court',[
      ['arthur','Confers knighthood on Griflet at his request.','the king made him knight'],
      ['griflet','Receives the order of knighthood.','at the desire of Griflet'],
    ],'The earlier Sir Griflet passages remain a source chronology inconsistency. Do not model this as a different man or silently remove the ceremony.'),
    scene('The promise to return','carlion-court',[
      ['arthur','Requires Griflet to return after the joust without further dispute.','without making any more debate'],
      ['griflet','Promises to return whether left on foot or horseback.','I will promise you'],
    ],'This is a binding intention, not an actual completed return.'),
    scene('The ride to the fountain','forest-fountain-pavilion',[
      ['griflet','Rides armed to the fountain and sees a pavilion, saddled horse, shield and spear.','Then took Griflet his horse'],
    ],'The horse and equipment belong to the pavilion’s knight, who has not yet come out. No lake sword is involved.'),
    scene('The shield on the tree','forest-fountain-pavilion',[
      ['griflet','Strikes the hanging shield down with his spear butt.','Griflet smote on the shield'],
    ],'This challenges its owner; Griflet does not take the shield into his own inventory.'),
    scene('The pavilion’s knight','forest-fountain-pavilion',[
      ['fountain-knight','Comes out, warns the young challenger, then reluctantly agrees to joust.','the knight came out of the pavilion'],
      ['griflet','Demands the joust and identifies himself with Arthur’s court.','Sir, I am of Arthur'],
    ],'The knight is unnamed in this episode. The later narrative identification with Pellinore must not be prematurely displayed merely because the internal plot is known.'),
    scene('The encounter at the fountain','forest-fountain-pavilion',[
      ['griflet','Breaks his spear and is pierced through the shield and left side, falling with the broken lance in him.','Griflet'],
      ['fountain-knight','Wounds and unhorses Griflet in the mounted encounter.','the truncheon stuck in his body'],
    ],'Griflet’s death is not stated. The embedded lance fragment remains until the later recovery; do not discard it at the fall.'),
  ]},
  {book:1,chapter:23,scenes:[
    scene('The fallen Griflet','forest-fountain-pavilion',[
      ['fountain-knight','Dismounts in alarm, loosens Griflet’s helmet and remounts him with the lance fragment still embedded.','he weened he had slain him'],
      ['griflet','Receives air and help back onto his horse while grievously wounded.','with the truncheon he set him on his horse'],
    ],'The belief that Griflet is dead is explicitly mistaken. The challenger predicts his future prowess if he lives.'),
    scene('Griflet returns to court','carlion-court',[
      ['griflet','Rides back to Arthur’s court and is met with grief.','Sir Griflet rode to the court'],
    ],'The return fulfils his promise to break off after one encounter. The embedded fragment was not removed at the fountain.'),
    scene('The leeches tend Griflet','carlion-court',[
      ['griflet','Is healed and saved by skilled leeches.','he was healed and saved'],
    ],'The healers are unnamed. The text provides no precise recovery duration or medical procedure to invent.'),
    scene('The Roman embassy','carlion-court',[
      ['roman-envoys','Demand tribute for Rome on threat of destruction.','twelve knights, and were aged men'],
      ['arthur','Refuses tribute and promises to answer the emperor with weapons in the field.','I owe the emperor no truage'],
    ],'The twelve elderly knights are one explicitly collective embassy; the emperor remains absent. Uther’s soul is invoked, not an appearance.'),
    scene('The envoys leave','carlion-court',[
      ['roman-envoys','Depart angry after Arthur’s refusal.','the messengers departed passingly wroth'],
      ['arthur','Remains angry over the threat and Griflet’s hurt.','King Arthur as wroth'],
    ],'The embassy does not launch an immediate Roman battle inside the court.'),
    scene('The private order','carlion-court',[
      ['arthur','Orders his best horse and armour secretly outside the city before dawn.','he commanded a privy man'],
      ['arthur-private-attendant','Receives the order to prepare the king’s departure.','a privy man of his chamber'],
    ],'The man is called chamberlain next; do not identify him automatically as Ulfius merely from the office.'),
    scene('Before day outside the city','carlion-outskirts',[
      ['arthur','Meets his attendant, mounts and arms, ordering the man to wait.','mounted up and dressed his shield'],
      ['arthur-private-attendant','Brings the king’s mount and equipment and stays behind.','bade his chamberlain tarry there'],
    ],'The king’s departure is deliberately private. No accompanying court knight is named.'),
    scene('Three men chase Merlin','forest-road-unknown',[
      ['arthur','Rides slowly until daylight and sees Merlin pursued.','Arthur rode a soft pace'],
      ['merlin','Is chased by three men who intend to kill him.','three churls chasing Merlin'],
    ],'The three pursuers are unnamed. This is a waking threat, not Merlin’s earlier burial prophecy.'),
    scene('Arthur intervenes','forest-road-unknown',[
      ['arthur','Orders the three pursuers to flee.','Flee, churls!'],
      ['merlin','Is freed from the immediate pursuit when the men scatter.','then were they afeard'],
    ],'The men flee alive; Arthur does not kill them in this rescue.'),
    scene('Merlin’s answer on the road','forest-road-unknown',[
      ['arthur','Claims Merlin would have died without his intervention.','here hadst thou been slain'],
      ['merlin','Says he could have saved himself and warns that Arthur faces greater danger.','thou art more near thy death'],
    ],'The exchange does not prove Merlin powerless or Arthur already mortally wounded.'),
    scene('The chair by the pavilion','forest-fountain-pavilion',[
      ['arthur','Reaches the fountain and challenges the knight’s compulsory jousting custom.','came to the fountain'],
      ['merlin','Arrives with Arthur while their conversation continues.','as they went thus talking'],
      ['fountain-knight','Defends his custom and prepares to meet Arthur.','sat a knight armed in a chair'],
    ],'The challenger is not yet explicitly named in this sequence. Merlin remains an observer in the subsequent continuous fight; do not invent a narrated departure just because he next acts in chapter XXIV.'),
    scene('The first course','forest-fountain-pavilion',[
      ['arthur','Meets the challenger in a charge that breaks both spears.','they met so hard'],
      ['fountain-knight','Runs against Arthur with mounted shield and spear.','Anon he took his horse'],
    ],'Merlin is a continuing nearby observer from the preceding arrival; final snapshot approval must preserve him without pretending he participates as a combatant.'),
    scene('A further course proposed','forest-fountain-pavilion',[
      ['arthur','Draws his sword but agrees to another spear course if supplied a weapon.','Arthur pulled out his sword'],
      ['fountain-knight','Offers fresh spears for a further mounted encounter.','I have enow'],
    ],'The sword is drawn but no sword blow occurs yet. The knight’s identity remains undisclosed in the narration.'),
    scene('Two fresh spears','forest-fountain-pavilion',[
      ['arthur','Chooses one of two fresh spears supplied by a squire.','Arthur chose one'],
      ['fountain-knight','Takes the other spear for the renewed charge.','and he another'],
    ],'The anonymous squire supplies two weapons. Neither is the broken spear fragment still associated with Griflet’s injury.'),
    scene('The second course','forest-fountain-pavilion',[
      ['arthur','Breaks his fresh spear in the second clash.','either brake their spears'],
      ['fountain-knight','Meets Arthur again and also shatters his spear.','to their hands'],
    ],'Both remain mounted after this course; no horse death is stated.'),
    scene('The third course proposed','forest-fountain-pavilion',[
      ['arthur','Again reaches for his sword but consents to a final joust.','I assent me'],
      ['fountain-knight','Praises Arthur’s jousting and asks for one more course.','let us joust once again'],
    ],'The proposed third course is distinct from the previous two. Merlin has not been shown departing the immediate setting.'),
    scene('The third course','forest-fountain-pavilion',[
      ['arthur','Shatters his spear and is thrown down with his horse.','Arthur'],
      ['fountain-knight','Strikes Arthur in the shield hard enough to unhorse him.','horse and man fell to the earth'],
    ],'Arthur’s horse is fallen, not explicitly dead. The challenger’s spear is not said to break in this third clash.'),
    scene('Arthur challenges on foot','forest-fountain-pavilion',[
      ['arthur','Draws his sword and demands foot combat after losing the mounted honour.','I will assay thee, sir knight, on foot'],
      ['fountain-knight','Initially refuses to leave his horse.','I will be on horseback'],
    ],'The unequal advantage is explicitly challenged. Arthur is not yet disarmed or pinned.'),
    scene('The knight dismounts','forest-fountain-pavilion',[
      ['fountain-knight','Dismounts rather than exploit his mounted advantage over Arthur.','he alit'],
      ['arthur','Faces the now dismounted knight with sword and shield.','dressed his shield unto Arthur'],
    ],'The knight’s choice changes the terms of combat without implying surrender.'),
    scene('The sword combat','forest-fountain-pavilion',[
      ['arthur','Fights long with his sword and bleeds heavily.','much blood they bled both'],
      ['fountain-knight','Trades great sword strokes with Arthur.','hewed with their swords'],
    ],'Both are wounded. No wound side, precise depth or new named weapon is supplied.'),
    scene('A pause and renewed combat','forest-fountain-pavilion',[
      ['arthur','Rests, renews the fight and falls in the collision.','they fought long and rested them'],
      ['fountain-knight','Resumes battle and falls with Arthur in the forceful clash.','either fell to the earth'],
    ],'The falls are not deaths, and the contest resumes with both still able to fight.'),
    scene('The swords meet','forest-fountain-pavilion',[
      ['arthur','Loses his sword when the opposing blade breaks it in two.','King Arthur'],
      ['fountain-knight','Cuts Arthur’s blade apart with his own sword.','sword in two pieces'],
    ],'This destroys the first sword’s usable blade; the later lake sword is a separate acquisition. The surviving blade belongs to the challenger.'),
    scene('A demand for submission','forest-fountain-pavilion',[
      ['fountain-knight','Demands that Arthur yield as overcome or die.','but thou yield thee'],
      ['arthur','Refuses to submit as recreant even at risk of death.','I had liefer die'],
    ],'The threatened killing has not happened. The refusal does not restore Arthur’s broken sword.'),
    scene('Arthur wrestles Pellinore down','forest-fountain-pavilion',[
      ['arthur','Grapples Pellinore, throws him down and tears off his helmet.','the king leapt unto Pellinore'],
      ['pellinore','Is thrown down and loses his helmet under Arthur’s attack.','rased off his helm'],
    ],'This is the narrator’s explicit identification of the fountain challenger as Pellinore. Reader identity may be linked here; Arthur is not told the name until Merlin’s explanation in the next chapter.'),
    scene('Pellinore reverses the hold','forest-fountain-pavilion',[
      ['pellinore','Reverses Arthur beneath him, removes his helmet and prepares to behead him.','he brought Arthur under him'],
      ['arthur','Is pinned and unhelmed in imminent danger of beheading.','would have smitten off his head'],
    ],'The beheading is intended, not completed. Merlin has remained in the setting and intervenes next.'),
  ]},
  {book:1,chapter:24,scenes:[
    scene('Merlin checks the sword','forest-fountain-pavilion',[
      ['merlin','Intervenes to stop the threatened beheading.','Knight, hold thy hand'],
      ['pellinore','Pauses to ask the threatened knight’s identity.','Why, who is he?'],
      ['arthur','Remains exposed beneath Pellinore as Merlin intervenes.','an thou slay that knight'],
    ],'The rescue is direct. Arthur has not been killed or restored by resurrection.'),
    scene('The king identified','forest-fountain-pavilion',[
      ['merlin','Discloses that the unhelmed knight is King Arthur.','It is King Arthur'],
      ['pellinore','Raises his sword again from fear of Arthur’s wrath.','heaved up his sword'],
      ['arthur','Faces renewed danger after his identity is revealed.','dread of his wrath'],
    ],'Pellinore’s fear is given by the narrator. Arthur’s broken sword is not repaired by recognition.'),
    scene('The sleeping knight','forest-fountain-pavilion',[
      ['merlin','Enchants Pellinore into a deep sleep.','Merlin cast an enchantment'],
      ['pellinore','Falls asleep under the enchantment.','a great sleep'],
    ],'The fall is magical sleep, not death. Arthur is still the injured rescued man in the same immediate scene.'),
    scene('Merlin carries Arthur away','forest-retreat-route',[
      ['merlin','Lifts Arthur and carries him away on the other knight’s horse.','took up King Arthur'],
      ['arthur','Fears Merlin has killed the worthy knight by magic.','hast thou slain this good knight'],
    ],'The used horse is Pellinore’s current mount. Whether it is the earlier mount taken from Arthur requires custody reconciliation; do not invent an additional simultaneous rider. Pellinore stays asleep at the pavilion.'),
    scene('Merlin explains the sleep','forest-retreat-route',[
      ['merlin','Assures Arthur that Pellinore is alive and will wake within three hours.','he is but a-sleep'],
      ['arthur','Learns that the knight he feared dead is less hurt than himself.','he is wholer than ye'],
    ],'The three hours are a predicted sleep duration, not a narrated later awakening in this scene.'),
    scene('Merlin speaks of Pellinore','forest-retreat-route',[
      ['merlin','Names Pellinore and foretells his service and sons Percivale and Lamerake.','his name is Pellinore'],
      ['arthur','Receives Pellinore’s name and the forecast concerning his own destructive son.','your own son begotten of your sister'],
    ],'Pellinore is absent asleep; the named sons and Mordred are predictions or reported kin, not physically present. Arthur’s knowledge now catches up with the narrator’s identification.'),
  ]},
  {book:1,chapter:25,scenes:[
    scene('The hermit’s care','hermit-first-duel',[
      ['arthur','Reaches a healing hermit with his wounds from the duel.','went unto an hermit'],
      ['merlin','Brings Arthur away from the fountain to receive care.','the king and he departed'],
      ['hermit-first-duel','Examines Arthur’s wounds and applies salves.','the hermit searched all his wounds'],
    ],'This hermit is unnamed. Do not identify him automatically with Baudwin or Brasias from later books.'),
    scene('Three days with the hermit','hermit-first-duel',[
      ['arthur','Recovers enough after three days to ride and walk again.','his wounds well amended'],
    ],'Improvement permits departure; the passage does not prove every wound is completely erased. The hermit’s attendance throughout the stay is implied by the care, not a new named identity.'),
    scene('The road from the hermit','lake-approach-unknown',[
      ['arthur','Says he has no sword after the broken-blade duel.','I have no sword'],
      ['merlin','Promises a nearby sword if he can obtain it for Arthur.','hereby is a sword'],
    ],'The old blade remains broken; this promise concerns a new object. No completed acquisition occurs on the road.'),
    scene('The arm above the lake','sword-lake-shore',[
      ['arthur','Sees a white-samite-clad arm holding a sword in the middle of the lake.','Arthur was ware of an arm'],
      ['merlin','Identifies the held sword as the one he promised.','said Merlin'],
    ],'The visible arm is a direct marvel with no supplied human identity. Do not claim it is the Lady’s own arm or the same arm as at the final sword-return scene.'),
    scene('The Lady on the water','sword-lake-shore',[
      ['arthur','Asks who the woman walking on the lake is.','What damosel is that?'],
      ['merlin','Names her the Lady of the Lake and describes the place within a rock.','That is the Lady of the Lake'],
      ['first-lake-lady','Approaches across the water.','a damosel going upon the lake'],
    ],'The rock dwelling is described, not visited. This Lady must remain distinct from Nimue and other similarly titled women until source evidence establishes identity.'),
    scene('The Lady’s bargain','sword-lake-shore',[
      ['first-lake-lady','Claims the sword as hers and grants it in return for a future gift.','that sword is mine'],
      ['arthur','Promises the requested future gift and receives instructions to take sword and scabbard.','I will give you what gift ye will ask'],
    ],'The Lady says to row to the hand; she does not physically hand Arthur the weapon at the shore. Merlin’s silent nearby attendance requires explicit final review.'),
    scene('The horses tied to the trees','sword-lake-shore',[
      ['arthur','Dismounts and ties his horse before boarding.','Sir Arthur and Merlin alit'],
      ['merlin','Ties his separate horse to a second tree.','tied their horses to two trees'],
    ],'The horses remain ashore. The Lady’s precise position after the bargain is not given.'),
    scene('The barge on the lake','sword-lake-barge',[
      ['arthur','Boards the barge and rows toward the held sword.','they went into the ship'],
      ['merlin','Goes with Arthur to the sword in the lake.','when they came to the sword'],
    ],'The two riders have left both horses tied ashore; no horse is loaded into the barge.'),
    scene('The sword taken from the hand','sword-lake-barge',[
      ['arthur','Takes the lake sword by its handle and brings it with him.','Sir Arthur took it up by the handles'],
      ['merlin','Remains with Arthur aboard during the taking.',{from:'The barge on the lake',text:'they went into the ship',reason:'The same two-person boat journey continues through the immediate handoff.'}],
    ],'The instruction also grants the scabbard, whose possession is explicit in the ensuing discussion. The hand’s owner is not identified; custody passes to Arthur, not jointly to Merlin.'),
    scene('The hand sinks','sword-lake-barge',[
      ['arthur','Remains aboard after taking the sword as the arm sinks.',{from:'The sword taken from the hand',text:'Sir Arthur took it up by the handles',reason:'This is the next clause of the same handoff; the boat has not returned to shore.'}],
      ['merlin','Stays in the barge while the visible hand disappears.',{from:'The sword taken from the hand',text:'Sir Arthur took it up by the handles',reason:'No separate movement occurs before the pair’s return in the following span.'}],
    ],'The arm goes beneath the water. This does not establish the death of any named Lady.'),
    scene('The return to shore','lake-departure-road',[
      ['arthur','Returns to shore and rides away with his new sword and scabbard.','they came unto the land and rode forth'],
      ['merlin','Returns with Arthur and resumes the road journey.','they came unto the land'],
    ],'Recovery of their tied horses is implied by riding away. The Lady’s departure is not separately narrated, so do not invent a shore farewell.'),
    scene('The empty pavilion','forest-pavilion-view',[
      ['arthur','Sees a rich pavilion and asks about it.','Sir Arthur saw a rich pavilion'],
      ['merlin','Identifies Pellinore’s pavilion and reports his pursuit of Egglame.','he is out, he is not there'],
    ],'Pellinore and Egglame are both absent. Their duel and chase to Carlion are Merlin’s report, not actions staged beside the empty tent.'),
    scene('Arthur proposes another encounter','forest-road-unknown',[
      ['arthur','Wants revenge now that he has a sword, then accepts Merlin’s advice to let Pellinore pass.','now will I wage battle with him'],
      ['merlin','Counsels against attacking the tired Pellinore and predicts future service and marriage.','Sir, you shall not so'],
    ],'The proposed duel is not fought. The sister’s future marriage and the sons’ service are forecasts, not current relationships or physical cast.'),
    scene('The sword and scabbard','forest-road-unknown',[
      ['arthur','Admires the new blade more than its sheath.','Me liketh better the sword'],
      ['merlin','Explains that wearing the scabbard prevents blood loss and urges Arthur to keep it.','the scabbard is worth ten of the swords'],
    ],'The protective property is revealed here. Do not apply it retroactively to the preceding wounds or confuse the true scabbard with the later counterfeit.'),
    scene('Pellinore on the highway','carlion-highway',[
      ['arthur','Passes Pellinore unseen under Merlin’s craft.','Pellinore saw not Arthur'],
      ['merlin','Conceals Arthur from Pellinore during their encounter on the road.','Merlin had done such a craft'],
      ['pellinore','Passes without seeing or speaking to Arthur.','he passed by without any words'],
    ],'The perception is asymmetric: Arthur can see Pellinore. No mutual greeting, challenge or new fight occurs.'),
    scene('Merlin explains the passing','carlion-highway',[
      ['arthur','Wonders why Pellinore did not speak.','the knight would not speak'],
      ['merlin','Explains that Pellinore could not see Arthur.','he saw you not'],
    ],'Pellinore has already passed and is not a listener to this explanation.'),
    scene('Return to Arthur’s knights','carlion-court',[
      ['arthur','Returns and tells of the dangers of his private adventure.','they came unto Carlion'],
      ['merlin','Comes back to Carlion with Arthur.','they came unto Carlion'],
    ],'The welcoming knights are unnamed in this span. Their praise does not identify every earlier officer as present.'),
  ]},
  {book:1,chapter:26,scenes:[
    scene('Rience’s messenger','carlion-court',[
      ['rience-messenger','Arrives with a demand from Rience.','came a messenger from King Rience'],
    ],'Rience’s dominions are described; he is not present with his envoy.'),
    scene('The demand for the beard','carlion-court',[
      ['rience-messenger','Demands Arthur’s beard for Rience’s mantle and threatens invasion.','the messenger came for King Arthur'],
      ['arthur','Hears the threatening demand for his beard and submission.','greeting well King Arthur'],
    ],'The mantle and eleven conquered kings are reported, not physically in the messenger’s hands or audience. They are not automatically the same eleven rulers who fought at Bedegraine.'),
    scene('Arthur’s answer','carlion-court',[
      ['arthur','Refuses homage and threatens Rience with submission or loss of his head.','I owe him none homage'],
      ['rience-messenger','Receives Arthur’s defiant reply to carry back.','tell thou thy king this'],
    ],'The envoy is not killed. Both threatened decapitations concern possible future conflict, not current deaths.'),
    scene('The messenger leaves','carlion-departure',[
      ['rience-messenger','Departs with Arthur’s answer.','Then the messenger departed'],
    ],'Arthur remains at court and does not accompany the embassy home.'),
    scene('Naram describes Rience','carlion-court',[
      ['arthur','Asks who knows Rience and promises to prepare for him.','knoweth King Rience?'],
      ['naram','Warns of Rience’s bodily prowess, pride and military power.','a knight that hight Naram'],
    ],'Rience remains an absent described opponent. Naram is not conflated with Nero or another similar name.'),
  ]},
  {book:1,chapter:27,scenes:[
    scene('The May-day summons','royal-orders-place-unknown',[
      ['arthur','Orders noble-born May-day children sent to him under threat of death.','King Arthur let send for all the children'],
    ],'Merlin’s earlier warning is recalled as motive, not evidence he personally issues this order in the scene. The summons concerns children already born, unlike the earlier conception of Mordred.'),
    scene('The children sent to the king','royal-reception-unresolved',[
      ['mordred','Is sent among the infants by Lot’s wife.','Mordred sent by King Lot'],
      ['margawse','Sends Mordred in compliance with the summons.','sent by King Lot'],
    ],'Mother and child endpoints are not necessarily co-located with Arthur: her dispatch and the infants’ receipt are compressed in one narrative clause. The other children are unnamed lords’ sons; Mordred is an infant, not a knight.'),
    scene('The infants’ ship','infant-ship-at-sea',[
      ['mordred','Is put to sea with the other very young children.','all were put in a ship'],
    ],'The source says some are four weeks old and others younger, not that every infant shares an exact age. Arthur, Margawse and Merlin are not aboard.'),
    scene('The ship driven ashore','wreck-shore-unknown',[
      ['mordred','Survives the wreck and is cast ashore.','Mordred was cast up'],
    ],'Most of the children are destroyed. Do not claim every other child died; no full survivor list or named castle is supplied.'),
    scene('The child found on shore','mordred-foster-place-unknown',[
      ['mordred','Is found and fostered by a good man.','a good man found him'],
      ['mordred-fosterer','Rescues the child, raises him and later brings him to court.','nourished him till he was fourteen year old'],
    ],'The upbringing to fourteen and return to court are a proleptic summary. The main reading sequence does not necessarily jump fourteen years before Balin’s story. The fosterer is unnamed and not Ector merely by analogous role.'),
    scene('The bereaved households','realm-households-unresolved',[],
      'The lords and barons mourn lost children and often blame Merlin more than Arthur, but hold their peace through fear and love. This is reported public reaction, not a witnessed assembly of named rebels or proof that Merlin alone made the decision.'),
    scene('The answer reaches Rience','rience-court-unknown',[
      ['rience-messenger','Returns with Arthur’s defiant answer.','the messenger came to King Rience'],
      ['rience','Grows furious and prepares a great host.','was he woode out of measure'],
    ],'Arthur and the May-day victims are absent from Rience’s response. The closing colophon remains part of the source, not another physical event.'),
  ]},
]
