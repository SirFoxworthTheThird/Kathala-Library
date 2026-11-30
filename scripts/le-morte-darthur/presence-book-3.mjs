const scene=(title,place,cast,findings,mode=place==='narrative-commentary'?'commentary':'direct')=>[title,cast.map(([id,status,evidence])=>[id,status,place,evidence]),findings,mode]
export const presenceBookThree = [
  {book:3,chapter:1,scenes:[
    scene('The early wars recalled','narrative-commentary',[], 'The opening retrospect summarizes earlier wars and Uther’s parentage. It does not stage the dead Uther or every opposing lord.'),
    scene('Arthur consults Merlin','arthur-marriage-council',[
      ['arthur','Asks Merlin to advise his choice of wife.','King Arthur said unto Merlin'],
      ['merlin','Approves marriage and asks Arthur whom he loves.','Now is there any that ye love'],
    ],'The barons’ pressure is reported. Their attendance at this conversation is not stated.'),
    scene('Arthur’s choice','arthur-marriage-council',[
      ['arthur','Names Guenever as his chosen wife and recalls the Round Table’s ownership.','I love Guenever'],
      ['merlin','Recognizes Arthur’s attachment despite his reservations.','there as a man’s heart is set'],
    ],'Guenever and Leodegrance are absent subjects. Uther’s former gift establishes the Table’s history, not Uther’s survival.'),
    scene('Merlin’s warning','arthur-marriage-council',[
      ['merlin','Warns Arthur of Guenever’s future love for Launcelot and speaks of the Grail.','Merlin warned the king covertly'],
      ['arthur','Receives Merlin’s private warning about his proposed marriage.','warned him'],
    ],'The lovers’ future relationship is prophecy. Neither Launcelot nor Guenever is physically introduced here.'),
    scene('The embassy arranged','arthur-marriage-council',[
      ['merlin','Requests men to accompany his inquiry about Guenever.','desired of the king for to have men'],
      ['arthur','Grants Merlin’s requested embassy.','the king granted him'],
    ],'Permission to take companions does not identify the men or establish that they already stand in the council.'),
    scene('Merlin in Cameliard','cameliard-leodegrance-court',[
      ['merlin','Visits Leodegrance and conveys Arthur’s marriage proposal.','Merlin went forth unto King Leodegrance'],
      ['leodegrance','Receives the proposal concerning his daughter.','told him of the desire'],
    ],'Arthur remains the absent sender. The journey ends in Cameliard without a precise modern coordinate.'),
    scene('Leodegrance’s answer','cameliard-leodegrance-court',[
      ['leodegrance','Welcomes the match and offers the Round Table with one hundred knights.','I shall give him the Table Round'],
      ['merlin','Hears Leodegrance’s agreement and account of the missing fifty knights.','That is to me, said King Leodegrance'],
    ],'The Table holds 150 when full. Fifty earlier deaths are a retrospective collective report, not new deaths during this answer.'),
    scene('Guenever and the Round Table depart','approach-to-london',[
      ['guenever','Travels with Merlin after her father delivers her for the marriage.','delivered his daughter Guenever unto Merlin'],
      ['merlin','Escorts Guenever, the Table and one hundred knights toward London.','till that they came nigh unto London'],
    ],'The handover starts in Cameliard, followed by land and water travel. Endpoint is near London, not a completed wedding or an assumed castle room. Leodegrance is not said to accompany the party.'),
  ]},
  {book:3,chapter:2,scenes:[
    scene('News of Guenever’s approach','arthur-marriage-court',[
      ['arthur','Rejoices on hearing of Guenever’s approach with the Table and knights.','When King Arthur heard'],
    ],'Hearing of their approach does not prove Guenever or the whole travelling company stands before Arthur yet.'),
    scene('The wedding preparations','arthur-marriage-court',[
      ['arthur','Orders preparations for marriage and coronation.','the king let ordain'],
    ],'Preparation precedes the ceremony in III.5; Guenever is not crowned by this order alone.'),
    scene('The search for fifty knights','arthur-marriage-court',[
      ['arthur','Orders Merlin to seek fifty worthy knights.','Now, Merlin, said King Arthur'],
      ['merlin','Receives the instruction to search throughout the land.','go thou and espy me'],
    ],'The order does not itself assemble fifty candidates.'),
    scene('The twenty-eight chosen knights','round-table-selection',[
      ['merlin','Finds twenty-eight suitable knights after a short search.','Merlin had found such knights'],
    ],'Only twenty-eight are found. Their names and the search route are not supplied; do not fill the other places with later familiar knights.'),
    scene('The seats blessed','round-table-hall',[
      ['canterbury-bishop','Blesses the seats and seats the twenty-eight knights.','the Bishop of Canterbury was fetched'],
    ],'The twenty-eight are a present unnamed group. The title does not justify merging this bishop with every later Archbishop across the reign.'),
    scene('The knights do homage','arthur-marriage-court',[
      ['merlin','Directs the newly seated knights to do homage.','Merlin said, Fair sirs'],
      ['arthur','Receives the knights’ homage.','did their homage'],
    ],'The knights rise and go to Arthur; their movement does not establish that Arthur was in the seating room throughout the blessing.'),
    scene('The golden seat names','round-table-hall',[
      ['merlin','Finds golden names on the seats after the knights leave.','when they were gone Merlin found'],
    ],'Two seats are described as void. Do not infer the number of all other occupied seats from this sentence or populate the room with departed knights.'),
    scene('Gawaine’s request','arthur-marriage-court',[
      ['gawaine','Requests knighthood on Arthur’s wedding day.','came young Gawaine'],
      ['arthur','Promises to knight his nephew at the wedding.','I will do it with a good will'],
    ],'Gawaine remains unknighted at this promise. Guenever is mentioned as the future bride, not proved present by the request.'),
  ]},
  {book:3,chapter:3,scenes:[
    scene('The man and the young rider','arthur-marriage-court',[
      ['aries-cowherd','Enters court with a young rider and asks where Arthur is.','there came a poor man into the court'],
      ['tor','Arrives aged eighteen on a lean mare.','young man of eighteen years of age'],
    ],'Both newcomers are initially unnamed. Knights point out Arthur; internal identity keys must not expose the later spoken names in early reader labels.'),
    scene('The petition before Arthur','arthur-marriage-court',[
      ['aries-cowherd','Asks Arthur to knight the son he has brought.','make my son here a knight'],
      ['tor','Stands with his father as the subject of the petition.','my son here'],
      ['arthur','Confirms the marriage gifts and hears the petition.','It is a great thing thou askest'],
    ],'The request has not yet conferred knighthood or Round Table membership.'),
    scene('The cowherd names himself','arthur-marriage-court',[
      ['arthur','Asks the petitioner’s name.','What is thy name? said the king'],
      ['aries-cowherd','Names himself Aries the cowherd.','my name is Aries the cowherd'],
    ],'Tor remains beside the petitioner by uninterrupted audience continuity; final cast review must preserve that silent attendance.'),
    scene('Aries describes his household','arthur-marriage-court',[
      ['arthur','Asks whether father or son desires the knighthood.','Whether cometh this of thee or of thy son?'],
      ['aries-cowherd','Describes thirteen sons and this son’s interest in war rather than farm work.','I have thirteen sons'],
    ],'The other sons and wife are reported household members, not fetched to court yet. Tor continues the audience silently.'),
    scene('Tor names himself','arthur-marriage-court',[
      ['arthur','Asks the young man’s name and studies his appearance.','said the king unto the young man'],
      ['tor','Names himself to Arthur.','my name is Tor'],
    ],'Aries has not departed; a final continuous-audience cast must include him without inventing a new speech.'),
    scene('The other sons fetched','arthur-marriage-court',[
      ['arthur','Orders Aries to bring the other sons for comparison.','fetch all thy sons afore me'],
      ['aries-cowherd','Fetches the sons as ordered.','so the poor man did'],
      ['tor','Is distinguished from the other sons in size and appearance.','Tor was not like none of them all'],
    ],'The brothers enter only now as an unnamed group. The mother is fetched later; difference of appearance does not by itself prove paternity.'),
    scene('The sword for knighthood','arthur-marriage-court',[
      ['arthur','Asks for the sword and tells Tor to draw it for his request.','Take it out of the sheath'],
      ['tor','Says that the sword is ready.','It is here, said Tor'],
    ],'The cowherd is addressed and remains in the audience. The sword is Tor’s ordinary presented weapon, not an identified Excalibur.'),
    scene('Tor kneels before Arthur','arthur-marriage-court',[
      ['tor','Dismounts, draws his sword and kneels to request knighthood and a Round Table place.','Tor alit off his mare'],
      ['arthur','Receives Tor’s kneeling request.','requiring the king'],
    ],'Tor is now on foot; the lean mare is not a new warhorse. Round Table admission is still only requested.'),
    scene('Tor receives knighthood','arthur-marriage-court',[
      ['arthur','Knights Tor with the sword and makes Round Table membership conditional on proven worth.','smote him in the neck with the sword'],
      ['tor','Becomes a knight under Arthur’s charge to act worthily.','Be ye a good knight'],
    ],'The neck stroke is the ceremony, not an injury. No unconditional Round Table seat is granted here.'),
    scene('Merlin speaks of Tor’s parentage','arthur-marriage-court',[
      ['arthur','Asks Merlin to judge Tor’s prospects.','Now Merlin, said Arthur'],
      ['merlin','Reveals Pellinore as Tor’s biological father.','King Pellinore is his father'],
      ['aries-cowherd','Doubts Merlin’s claim about the child he raised.','I suppose nay, said the cowherd'],
    ],'Tor remains present at the revelation. Pellinore is an absent subject and is not at court until the next chapter.'),
    scene('Tor’s mother summoned','arthur-marriage-court',[
      ['merlin','Orders Aries to bring his wife to confirm the account.','Fetch thy wife afore me'],
    ],'Aries receives the summons but the wife has not yet arrived. This short order must not stage the remembered assault.'),
    scene('The mother’s account','arthur-marriage-court',[
      ['tor-mother','Arrives and recounts the knight’s assault and taking of her greyhound before her marriage.','Anon the wife was fetched'],
      ['arthur','Hears the mother’s testimony.','told the king and Merlin'],
      ['merlin','Hears her account of Tor’s conception.','answered Merlin full womanly'],
      ['aries-cowherd','Accepts that Tor’s unlike appearance supports the account.','Ah, said the cowherd'],
    ],'The mother remains unnamed. The past knight and greyhound are not currently in the court or automatically in an inventory. Preserve the coercion in the source; do not recast it as a knowing affair.'),
    scene('Tor defends his mother’s honour','arthur-marriage-court',[
      ['tor','Asks Merlin not to dishonour his mother.','dishonour not my mother'],
      ['merlin','Argues that the kingly father may advance mother and son.','your father is a good man and a king'],
      ['tor-mother','Confirms the conception preceded her wedding.','That is truth, said the wife'],
      ['aries-cowherd','Says that the timing lessens his grief.','It is the less grief unto me'],
    ],'Merlin’s social judgement is his speech, not an editorial endorsement of assault. Arthur continues to hear the audience; the source supplies no exit.'),
  ]},
  {book:3,chapter:4,scenes:[
    scene('Pellinore comes to court','arthur-marriage-court',[
      ['pellinore','Arrives the next morning and hears Arthur’s account of Tor’s knighting.','on the morn King Pellinore came'],
      ['arthur','Welcomes Pellinore and tells him of Tor.','told him of Tor'],
    ],'The court visit occurs after the paternity revelation. Pellinore did not attend the mother’s testimony merely because Arthur now repeats the result.'),
    scene('Pellinore sees Tor','arthur-marriage-court',[
      ['pellinore','Sees Tor and is pleased by him.','When Pellinore beheld Tor'],
      ['tor','Is seen and approved by Pellinore.','he pleased him much'],
    ],'This sighting supplies their present encounter; it does not re-enact the conception or fetch the mother again.'),
    scene('Gawaine receives knighthood','arthur-marriage-court',[
      ['arthur','Knights Gawaine after Tor’s earlier ceremony.','the king made Gawaine knight'],
      ['gawaine','Receives the knighthood promised for the feast.','made Gawaine knight'],
    ],'Tor’s precedence is retrospective comparison. Gaheris has not received knighthood.'),
    scene('The special seats explained','round-table-hall',[
      ['arthur','Asks why two seats are empty.','What is the cause, said King Arthur'],
      ['merlin','Explains the reserved seats and danger of the Siege Perilous.','in the Siege Perilous'],
    ],'The unique future occupant is not physically present. Do not seat Galahad or create a death for an unattempted intrusion.'),
    scene('Pellinore’s seat','round-table-hall',[
      ['merlin','Takes Pellinore by the hand and indicates his honoured place.','Merlin took King Pellinore by the hand'],
      ['pellinore','Is assigned a seat near the reserved seats.','This is your place'],
    ],'Pellinore is placed next to the special seats, not in the Siege Perilous. The audience is open but unnamed in this span.'),
    scene('Gawaine speaks to Gaheris','round-table-hall',[
      ['gawaine','Privately tells his brother of jealousy and an intention to kill their father’s killer.','sat Sir Gawaine in great envy'],
      ['gaheris','Hears Gawaine’s threat against Pellinore.','told Gaheris his brother'],
    ],'Pellinore is the visible honoured knight across the hall, not party to this private conversation. Lot remains dead; the sharp sword is possessed by Gawaine but not used here.'),
    scene('Gaheris counsels delay','round-table-hall',[
      ['gaheris','Says he is still a squire and urges a later revenge outside court.','at this time I am but a squire'],
      ['gawaine','Agrees to postpone the attack.','I will well, said Gawaine'],
    ],'No attack or death occurs. Gaheris’s hope of later knighthood must not prematurely change his rank.'),
  ]},
  {book:3,chapter:5,scenes:[
    scene('The wedding at Saint Stephen’s','camelot-saint-stephens',[
      ['arthur','Marries Guenever at Saint Stephen’s in Camelot.','the king was wedded at Camelot'],
      ['guenever','Marries Arthur in the church.','unto Dame Guenever'],
    ],'The wedding location is explicit despite the earlier approach to London. Do not silently identify both locations or invent a journey route between them.'),
    scene('The wedding hall','camelot-wedding-hall',[
      ['merlin','Orders the Round Table knights to remain seated for an adventure.','Merlin went to all the knights'],
    ],'The feast moves from church to hall. Arthur and Guenever’s continuing attendance requires the final court cast; no individual knight is named in this instruction.'),
    scene('The hart and the hounds','camelot-wedding-hall',[],
      'A white hart enters, followed by a white brachet and sixty black running hounds. Keep the three animal identities/groups distinct. The seated court remains watching; no new human speaker is named.'),
    scene('The brachet and the startled hart','camelot-wedding-hall',[
      ['brachet-taking-knight','Is knocked over when the bitten white hart leaps.','overthrew a knight that sat at the board side'],
    ],'The brachet bites a piece from the hart’s buttock; it does not bite the knight. The animal action does not prove a fatal wound to the hart.'),
    scene('The brachet carried away','camelot-hall-to-road',[
      ['brachet-taking-knight','Takes the white brachet, leaves the hall and rides away with it.','took up the brachet'],
    ],'This unnamed knight is distinct from the later abductor of the lady. The dog’s custody changes here; do not leave it with the hart.'),
    scene('The lady asks for her brachet','camelot-wedding-hall',[
      ['nimue','Enters on a white palfrey and asks Arthur to recover her dog.','came in a lady on a white palfrey'],
      ['arthur','Answers that he cannot help with the lost brachet.','I may not do therewith'],
    ],'The source has not yet supplied the lady’s name. Use an unrevealed label at this boundary, and keep her distinct from the beheaded first Lady of the Lake.'),
    scene('The lady carried from the hall','camelot-hall-to-road',[
      ['nimue','Is taken from the hall by force and cries out.','took the lady away with him with force'],
      ['nimue-abductor','Rides armed into the hall and abducts the protesting lady.','a knight riding all armed on a great horse'],
    ],'The knight is unnamed here; do not reveal his later identity in the display name. This is a second departure, not the earlier brachet-taking knight repeating his exit.'),
    scene('Merlin calls for pursuit','camelot-wedding-hall',[
      ['arthur','Is relieved at the quiet but accepts Merlin’s advice to pursue the adventures.','the king was glad'],
      ['merlin','Says the adventures must be resolved to preserve the feast’s honour.','ye may not leave these adventures so lightly'],
    ],'The abducted lady and both departing knights are now offstage. Relief at the quiet is Arthur’s response, not consent by the lady.'),
    scene('The three commissions','camelot-wedding-hall',[
      ['merlin','Assigns the hart, brachet and abducted lady to three separate quests.','let call Sir Gawaine'],
    ],'Gawaine, Tor and Pellinore are summoned rather than proved present by their names in the instruction. The three objects of pursuit must remain separate.'),
    scene('The three knights prepare','camelot-wedding-hall',[
      ['gawaine','Takes the commission concerning the white hart and arms himself.','called all three'],
      ['tor','Takes the commission concerning the brachet and its taker and arms himself.','every each of them took his charge'],
      ['pellinore','Takes the commission concerning the abducted lady and arms himself.','armed them surely'],
    ],'The narrative now follows Gawaine first. The three quests overlap in time; they are not a single travelling party.'),
  ]},
  {book:3,chapter:6,scenes:[
    scene('Gawaine and his squire ride','white-hart-quest-road',[
      ['gawaine','Rides in pursuit of the white hart.','Sir Gawaine rode more than a pace'],
      ['gaheris','Accompanies his brother as a squire.','instead of a squire to do him service'],
    ],'Gaheris’s service is explicit, and subsequent fighting does not confer knighthood.'),
    scene('The fighting brothers','forest-brothers-encounter',[
      ['gawaine','Rides between two fighting knights and asks their cause.','Sir Gawaine and his brother rode betwixt them'],
      ['gaheris','Helps interrupt the two mounted brothers.','his brother rode betwixt them'],
      ['sorlouse-forest','Fights his younger brother over the adventure.','two knights fight on horseback'],
      ['brian-forest','Fights his elder brother over who should pursue the hart.','two brethren born'],
    ],'The combatants are not named until a later exchange; internal identity keys must retain anonymous labels until then.'),
    scene('The brothers’ account of the hart','forest-brothers-encounter',[
      ['sorlouse-forest','Explains the quarrel over pursuing the hart for Arthur’s feast.','said the elder'],
    ],'The younger brother, Gawaine and Gaheris remain in the interrupted encounter. The hart and brachet appear only in the elder’s recollection here, not as present animals.'),
    scene('Gawaine requires submission','forest-brothers-encounter',[
      ['gawaine','Requires both brothers to submit and go to Arthur.','ye shall yield you unto me'],
      ['sorlouse-forest','Agrees with his brother rather than fight again while exhausted.','we are forfoughten'],
      ['brian-forest','Accepts the command with his elder brother.','said the two brethren'],
    ],'Both brothers have lost blood but are alive. Gaheris remains the accompanying squire; no new wound to him is stated.'),
    scene('Sorlouse and Brian named','forest-brothers-encounter',[
      ['gawaine','Asks the brothers’ names.','Now what is your name? said Gawaine'],
      ['sorlouse-forest','Identifies himself as Sorlouse of the Forest.','Sorlouse of the Forest'],
      ['brian-forest','Identifies himself as Brian of the Forest.','Brian of the Forest'],
    ],'Brian of the Forest is not Brian of the Isles from Pellinore’s later quest. Gaheris continues beside Gawaine.'),
    scene('The quests part','forest-quest-fork',[
      ['sorlouse-forest','Departs for Arthur’s court under submission.','they departed and went to the king’s court'],
      ['brian-forest','Leaves with his brother for Arthur.','they departed'],
      ['gawaine','Continues his own quest instead of accompanying the brothers.','Sir Gawaine on his quest'],
    ],'The sentence has divergent endpoints. Court arrival is not shown; Gaheris’s continued travel with Gawaine follows the established service and later speech.'),
    scene('The hart at the river','white-hart-river-near-bank',[
      ['gawaine','Follows the hounds to a river where the hart swims across.','Gawaine followed the hart'],
    ],'The white hart crosses independently. The earlier brothers’ account does not establish that the white brachet still runs with it.'),
    scene('The challenge from the far bank','white-hart-river-opposite-banks',[
      ['gawaine','Accepts a joust as the condition of following the hart.','I will not fail as for that'],
      ['allardin-isles','Challenges Gawaine from across the river.','there stood a knight over the other side'],
    ],'The knight’s name is not disclosed yet. They speak across the river and must not be placed on one bank prematurely.'),
    scene('The river crossed','white-hart-river-far-bank',[
      ['gawaine','Makes his horse swim across the river.','made his horse to swim over the water'],
    ],'This is Gawaine’s crossing, not a bridge. Gaheris accompanies the quest but his crossing method is not separately narrated.'),
    scene('The mounted encounter','white-hart-river-far-bank',[
      ['gawaine','Unhorses the challenging knight and demands submission.','Sir Gawaine smote him off his horse'],
      ['allardin-isles','Is unhorsed in the joust but remains alive.','smote him off his horse'],
    ],'The fall is not the fatal stroke. The white hart has moved ahead; its presence on the fighting ground is not asserted.'),
    scene('The challenge on foot','white-hart-river-far-bank',[
      ['allardin-isles','Refuses to yield and asks Gawaine to dismount for sword combat.','alight afoot'],
    ],'Gawaine is addressed and remains his opponent. No second mounted joust occurs in this request.'),
    scene('Allardin names himself','white-hart-river-far-bank',[
      ['gawaine','Asks his opponent’s name.','What is your name? said Sir Gawaine'],
      ['allardin-isles','Identifies himself as Allardin of the Isles.','Allardin of the Isles'],
    ],'This is the first spoken name at the encounter; do not equate the earlier anonymous challenge with prior reader knowledge.'),
    scene('The foot combat','white-hart-river-far-bank',[
      ['gawaine','Strikes through Allardin’s helm and kills him.','through the helm that it went to the brains'],
      ['allardin-isles','Falls dead from Gawaine’s sword stroke.','the knight fell down dead'],
      ['gaheris','Praises his brother’s powerful stroke.','Ah! said Gaheris'],
    ],'Death is now explicit. Gaheris’s witnessing confirms his continued attendance at the quest’s river episode; it is not an arrival after the killing.'),
  ]},
  {book:3,chapter:7,scenes:[
    scene('The hart chased toward the castle','white-hart-castle-approach',[
      ['gawaine','Pursues the hart and releases six greyhounds with Gaheris.','Gawaine and Gaheris rode'],
      ['gaheris','Rides with Gawaine and helps release the greyhounds.','three couple of greyhounds'],
    ],'These six greyhounds differ from the feast’s sixty black hounds and the white brachet.'),
    scene('The hart in the castle’s chief place','white-hart-castle-chief-place',[
      ['gawaine','Follows the greyhounds into the castle after they kill the hart.','Sir Gawaine and Gaheris followed after'],
      ['gaheris','Enters the castle with his brother after the hounds.','Gaheris followed after'],
    ],'The greyhounds kill the hart. Do not credit a sword stroke by Gawaine or leave the hart alive after this boundary.'),
    scene('The knight strikes the hounds','white-hart-castle-chief-place',[
      ['ablamar-marsh','Comes from a chamber, kills two greyhounds and drives the rest out.','slew two of the greyhounds'],
      ['gawaine','Sees the knight kill his hounds.','in the sight of Sir Gawaine'],
    ],'The knight is still unnamed. Four surviving hounds flee; the two dead hounds remain available for the later journey.'),
    scene('The knight mourns the hart','white-hart-castle-chief-place',[
      ['ablamar-marsh','Returns and laments the hart his lady gave him.','O my white hart'],
    ],'His lady’s gift is earlier history; she has not yet left her chamber. Both questing brothers continue to witness the confrontation.'),
    scene('The knight arms himself','white-hart-castle-chamber-to-chief-place',[
      ['ablamar-marsh','Enters his chamber to arm and returns to meet Gawaine.','went into his chamber and armed him'],
      ['gawaine','Meets the newly armed castle knight.','met he with Sir Gawaine'],
    ],'The private chamber is a temporary movement by the castle knight, not an entrance by all observers.'),
    scene('The knights’ dispute','white-hart-castle-chief-place',[
      ['gawaine','Rebukes the knight for killing the hounds rather than challenging him.','Why have ye slain my hounds?'],
      ['ablamar-marsh','Threatens to avenge himself on Gawaine as well.','so I will on thee'],
    ],'Gaheris remains with his brother. Neither disputant has been killed or taken prisoner.'),
    scene('The combat on foot','white-hart-castle-chief-place',[
      ['gawaine','Dismounts and fights until both armour and bodies are cut.','Sir Gawaine alit afoot'],
      ['ablamar-marsh','Fights Gawaine and suffers bleeding wounds.','the blood ran down to their feet'],
    ],'Both are wounded; no precise wound inventory or healing is supplied. Gaheris watches rather than joining this duel.'),
    scene('The knight asks mercy','white-hart-castle-chief-place',[
      ['gawaine','Knocks the knight down and refuses his plea for life.','Thou shalt die'],
      ['ablamar-marsh','Yields and offers amends to save his life.','cried mercy, and yielded him'],
    ],'The knight is alive and surrendering. The later fatal stroke must not be assigned to him.'),
    scene('The helm unlaced','white-hart-castle-chief-place',[
      ['gawaine','Unlaces the fallen knight’s helm intending to behead him.','unlaced his helm'],
      ['ablamar-marsh','Lies exposed beneath Gawaine’s intended execution stroke.','his head'],
    ],'Intention precedes the interposition. Do not mark the knight dead or the beheading already completed.'),
    scene('The lady interposes','white-hart-castle-chief-place',[
      ['ablamar-lady','Leaves her chamber, falls over the knight and is accidentally beheaded.','came his lady out of a chamber'],
      ['gawaine','Kills the interposing lady while aiming at the knight.','smote off her head by misadventure'],
      ['ablamar-marsh','Is shielded by the lady who falls over him.','fell over him'],
    ],'The lady is unnamed. The source calls the killing accidental but does not erase the preceding refusal of mercy.'),
    scene('Gaheris rebukes Gawaine','white-hart-castle-chief-place',[
      ['gaheris','Condemns both the lady’s death and Gawaine’s refusal of mercy.','Alas, said Gaheris'],
    ],'The rebuke is addressed to Gawaine at the same encounter; the wounded knight and dead lady remain there.'),
    scene('Gawaine offers mercy','white-hart-castle-chief-place',[
      ['gawaine','Is stunned, grants mercy and orders the knight to report to Arthur.','Arise, I will give thee mercy'],
      ['ablamar-marsh','Rejects consolation after the death of his beloved.','thou hast slain my love and my lady'],
    ],'Gawaine acknowledges that he meant to strike the knight. The lady’s death is not undone by the late offer.'),
    scene('The journey to Arthur required','white-hart-castle-chief-place',[
      ['ablamar-marsh','Swears to go to Arthur and is made to carry the two dead hounds on his horse.','for dread of death he swore'],
    ],'The burdens are the greyhounds, one before and one behind. He does not take the lady’s body on this departure.'),
    scene('Ablamar names himself','white-hart-castle-chief-place',[
      ['gawaine','Asks the departing knight’s name.','What is your name? said Sir Gawaine'],
      ['ablamar-marsh','Names himself Ablamar of the Marsh.','Ablamar of the Marsh'],
    ],'This disclosure supplies his reader-facing name for later scenes; earlier anonymous labels remain necessary.'),
    scene('Ablamar departs','road-toward-camelot',[
      ['ablamar-marsh','Leaves toward Camelot under Gawaine’s imposed report.','departed toward Camelot'],
    ],'Departure is shown; arrival is not. Gawaine and Gaheris stay at the castle for the next episode.'),
  ]},
  {book:3,chapter:8,scenes:[
    scene('The proposed night lodging','white-hart-castle',[
      ['gawaine','Prepares to lodge and considers removing his armour.','would have unarmed him'],
      ['gaheris','Warns his brother that enemies may be nearby.','What will ye do, said Gaheris'],
    ],'The warning interrupts an intention. Gawaine is not proved fully unarmed before the attack.'),
    scene('The four knights’ attack','white-hart-castle',[
      ['gawaine','Is attacked and nearly knocked down by four armed knights.','assailed Sir Gawaine hard'],
      ['gaheris','Strikes back in defence of his brother.','Gaheris smote him again sore'],
    ],'Four unnamed knights condemn the merciless killing. Keep the attackers as a group unless individual distinctions become necessary.'),
    scene('Gawaine wounded in the arm','white-hart-castle',[
      ['gawaine','Receives an arrow through his arm and is in grave danger.','smote Sir Gawaine through the arm'],
      ['castle-archer','Shoots Gawaine during the attack.','one with a bow, an archer'],
    ],'The text adds an archer without securely distinguishing him from the four attackers. Do not invent a fifth named knight.'),
    scene('The four ladies intervene','white-hart-castle',[
      ['gawaine','Is spared and made a prisoner at the ladies’ request.','gave Sir Gawaine and Gaheris their lives'],
      ['gaheris','Is spared with his brother and yields as a prisoner.','made them to yield them as prisoners'],
    ],'Four ladies intervene with the armed knights. Their first visitor is not yet individually distinguished; Gawaine’s arm wound persists.'),
    scene('The two prisoners','white-hart-castle-prison-lodging',[
      ['gawaine','Laments his injured arm and fears permanent disability.','mine arm grieveth me sore'],
      ['gaheris','Shares his brother’s distress while held prisoner.','Gawaine and Gaheris made great dole'],
    ],'Fear of maiming is not a confirmed permanent disability. No recovery is narrated during the night.'),
    scene('The morning visitor','white-hart-castle-prison-lodging',[
      ['gawaine','Tells the visiting lady his condition is poor and confirms his royal kinship.','Not good, said he'],
      ['gawaine-release-lady','Visits next morning and rebukes the killing before asking his kinship.','one of the four ladies'],
    ],'Only one of the four ladies visits now. Gaheris is still a fellow prisoner but is not the person being questioned.'),
    scene('Gawaine identifies himself','white-hart-castle-prison-lodging',[
      ['gawaine','Identifies himself as Lot’s son and Arthur’s nephew.','My name is Gawaine'],
      ['gawaine-release-lady','Promises to seek safe conduct out of regard for Arthur.','I shall so speak for you'],
    ],'Her knowledge of his name and kinship changes here; do not give it to her at her initial intervention.'),
    scene('The lady speaks for release','white-hart-castle-knights',[
      ['gawaine-release-lady','Leaves the prisoner and tells the four knights whom they hold.','she departed and told the four knights'],
    ],'The lady moves to the knights; Gawaine does not accompany her to make this appeal himself.'),
    scene('The hart’s head delivered','white-hart-castle-release',[
      ['gawaine','Receives the hart’s head as the object of his quest.','they gave him the hart’s head'],
    ],'The head is delivered, not the living hart. Its earlier killing remains attributed to the hounds.'),
    scene('The condition of release','white-hart-castle-release',[
      ['gawaine','Is released under a promise to carry the lady’s head at his neck and body before him.','delivered Sir Gawaine under this promise'],
    ],'The corpse is the lady killed in III.7. These burdens differ from the greyhounds sent with Ablamar.'),
    scene('The return with the dead lady','camelot-arrival',[
      ['gawaine','Rides to Camelot under the imposed condition.','rode he forth unto Camelot'],
    ],'No healing of the arm is stated. Gaheris’s return is not separately narrated; do not invent a scene in which he leaves his brother.'),
    scene('Gawaine recounts his quest','camelot-court',[
      ['gawaine','Is required to tell the full truth of his quest and the lady’s death.','Sir Gawaine should be sworn'],
      ['merlin','Asks Arthur to require the sworn account.','Merlin desired of King Arthur'],
      ['arthur','Is displeased by Gawaine’s killing of the lady.','the king and the queen were greatly displeased'],
      ['guenever','Shares Arthur’s displeasure at the killing.','the queen were greatly displeased'],
    ],'Earlier combat appears in sworn retrospective testimony, not repeated physical action in court.'),
    scene('The ladies’ judgement','camelot-court',[
      ['guenever','Orders a jury of ladies to judge Gawaine.','by ordinance of the queen'],
      ['gawaine','Is bound to defend ladies, act courteously and grant requested mercy.','they judged him for ever'],
    ],'The jury is a newly described group, not automatically the four castle ladies.'),
    scene('Gawaine’s oath','camelot-court',[
      ['gawaine','Swears on the four Evangelists to the imposed obligations toward women.','Gawaine sworn upon the four Evangelists'],
    ],'The oath concludes his wedding quest. The narrator’s Amen is commentary, not a new person or action.'),
  ]},
  {book:3,chapter:9,scenes:[
    scene('Tor’s pursuit begins','brachet-quest-road',[
      ['tor','Mounts and rides after the brachet-taking knight.','he mounted upon his horseback'],
    ],'This returns to Tor’s parallel wedding departure, before Gawaine’s completed return in elapsed time.'),
    scene('The dwarf and his staff','first-pavilions-road',[
      ['tor','Is stopped by a blow to his horse and a demand to joust.','Why dost thou so? said Sir Tor'],
      ['tor-dwarf','Strikes Tor’s horse with a staff to enforce the challenge.','a dwarf suddenly that smote his horse'],
    ],'The dwarf remains unnamed; his stature is not a moral classification or a reason for caricature in art.'),
    scene('The first pair of pavilions','first-pavilions-road',[
      ['tor','Sees two pavilions and explains the urgency of his quest.','I may not tarry'],
    ],'The dwarf continues the conversation. These pavilions differ from the later pair beside the priory.'),
    scene('The dwarf’s horn','first-pavilions-road',[
      ['tor-dwarf','Refuses passage and sounds his horn.','he blew his horn'],
    ],'The horn summons an opponent; it does not place both knights outside their pavilions yet.'),
    scene('The first pavilion knight','first-pavilions-road',[
      ['tor','Unhorses the first knight and receives his surrender.','Tor bare him from his horse'],
      ['tor-first-pavilion-knight','Is unhorsed and yields to Tor.','the knight yielded him to his mercy'],
    ],'The later pair of names does not securely assign Felot or Petipase to first versus second jouster. Keep positional identity provisional.'),
    scene('The second pavilion knight','first-pavilions-road',[
      ['tor','Survives a broken spear and wounds the second knight through the shield.','Sir Tor smote him through the shield'],
      ['tor-second-pavilion-knight','Attacks and is wounded but not killed.','the stroke slew him not'],
    ],'The first opponent stays yielded. Do not turn the explicit survival of the second into a death.'),
    scene('The second knight yields','first-pavilions-road',[
      ['tor','Dismounts, strikes the knight’s helm and sends both prisoners to Arthur.','Sir Tor alit'],
      ['tor-second-pavilion-knight','Yields and asks mercy after the helm blow.','besought him of mercy'],
    ],'Tor grants mercy on the condition of going to Arthur. The first knight is included in the command to the pair.'),
    scene('Felot and Petipase named','first-pavilions-road',[
      ['tor','Asks the defeated knights’ names.','what be your two names?'],
      ['felot-langduk','Is named as one of the two defeated knights.','Sir Felot of Langduk'],
      ['petipase-winchelsea','Is named as the other defeated knight.','Sir Petipase of Winchelsea'],
    ],'Both names are explicit, but their mapping to first and second remains uncertain. Final records must represent that uncertainty rather than invent two extra people.'),
    scene('The two sent to Arthur','road-to-arthur',[
      ['tor','Sends the pair onward with a blessing.','Now go ye forth'],
    ],'The order is not their shown court arrival. They do not continue as Tor’s travelling companions.'),
    scene('The dwarf asks to serve Tor','first-pavilions-road',[
      ['tor-dwarf','Offers service and guidance to the brachet knight’s lodging.','I will serve no more recreant knights'],
      ['tor','Accepts and tells the dwarf to take a horse.','Take an horse'],
    ],'The dwarf changes service and becomes a mounted companion. The source does not identify a horse owner or narrate a theft.'),
    scene('The pavilions by the priory','priory-pavilions-approach',[
      ['tor','Rides with his guide through the forest to new pavilions.','they rode throughout a forest'],
      ['tor-dwarf','Accompanies Tor to the pair beside a priory.','two pavilions even by a priory'],
    ],'The new shields are white and red; keep this site separate from the first challenge pavilions.'),
  ]},
  {book:3,chapter:10,scenes:[
    scene('Tor dismounts by the pavilions','priory-pavilions-exterior',[
      ['tor','Dismounts and hands his glaive to the dwarf.','Tor alit and took the dwarf his glaive'],
      ['tor-dwarf','Receives Tor’s glaive outside the pavilions.','took the dwarf his glaive'],
    ],'The dwarf is not carried into every sleeping chamber by continuity of service.'),
    scene('The three sleeping maidens','priory-white-pavilion',[
      ['tor','Enters the white pavilion and sees three maidens sleeping on one pallet.','saw three damosels lie in it'],
    ],'The unnamed sleeping group differs from the lady in the other pavilion.'),
    scene('The lady and the barking brachet','priory-other-pavilion',[
      ['tor','Finds a sleeping lady and the barking white brachet.','went to the other pavilion'],
      ['abelleus-lady','Leaves the pavilion with the maidens as the dog barks.','the lady yede out of the pavilion'],
    ],'This claimant differs from Nimue in Pellinore’s quest. No maiden receives an invented name.'),
    scene('The brachet given to the dwarf','priory-pavilions-exterior',[
      ['tor','Takes the dog by force and hands it to the dwarf.','took her to the dwarf'],
      ['tor-dwarf','Receives the white brachet from Tor.','to the dwarf'],
    ],'The female dog changes custody. The pronoun does not describe Tor abducting the lady.'),
    scene('The lady protests','priory-pavilions-exterior',[
      ['abelleus-lady','Protests the dog’s removal and warns of pursuit.','take my brachet from me?'],
      ['tor','Explains that he has pursued the dog from Arthur’s court.','this brachet have I sought'],
    ],'The dwarf remains outside with dog and glaive. The lady’s possessive claim does not identify her as the feast’s original dog owner.'),
    scene('Tor rides toward Camelot','brachet-return-road',[
      ['tor','Mounts and rides toward Camelot near nightfall.','mounted upon his horse'],
    ],'The claimant stays behind. The dwarf continues as guide; no return of the dog is narrated.'),
    scene('The dwarf proposes a hermitage','brachet-return-road',[
      ['tor','Asks where to find lodging.','Know ye any lodging?'],
      ['tor-dwarf','Suggests a nearby hermitage.','here beside is an hermitage'],
    ],'The proposed lodging precedes arrival.'),
    scene('Lodging at the hermitage','tor-hermitage',[
      ['tor','Takes lodging and feed for the horses.','they came to the hermitage'],
      ['tor-dwarf','Shares Tor’s lodging at the hermitage.','took lodging'],
    ],'A hard supper and horse feed are explicit. This unnamed hermitage is not merged with other hermitages.'),
    scene('The hermitage morning','tor-hermitage',[
      ['tor','Hears mass and asks the hermit’s prayers before departure.','Sir Tor prayed the hermit'],
      ['tor-dwarf','Shares the night’s rest and morning departure.','they rested them all night'],
      ['tor-hermit','Promises prayer and commends Tor to God.','He said he would'],
    ],'No transfer of the dog to the hermit is stated.'),
    scene('The road toward Camelot','brachet-return-road',[
      ['tor','Resumes the long ride toward Camelot.','rode towards Camelot a long while'],
      ['tor-dwarf','Continues the return journey.','mounted upon horseback'],
    ],'The plural journey continues their shared departure; court is not reached yet.'),
    scene('The pursuing knight','brachet-return-road',[
      ['tor','Turns to face the knight demanding the dog.','Sir Tor returned again'],
      ['brachet-taking-knight','Rides after Tor and demands his lady’s brachet.','yield my brachet'],
    ],'The pursuer is anonymous until named Abelleus. III.11 confirms his identity as the original brachet taker.'),
    scene('The mounted collision','brachet-return-road',[
      ['tor','Readies his spear and is struck down with his horse.','smote both horse and man to the earth'],
      ['brachet-taking-knight','Charges and brings down Tor and his mount.','the other came fiercely upon him'],
    ],'The fall does not explicitly kill either horse. The dwarf is not a duellist.'),
    scene('The fight on foot','brachet-return-road',[
      ['tor','Fights with sword until wounded and weary.','both they had many wounds'],
      ['brachet-taking-knight','Loses blood and suffers damaged armour in the duel.','hot blood ran to the earth'],
    ],'Both remain alive. The dog does not change custody during the fight.'),
    scene('Tor presses the weary knight','brachet-return-road',[
      ['tor','Presses the fainting opponent to the ground and demands surrender.','Sir Tor espied that the other knight fainted'],
      ['brachet-taking-knight','Is driven to the ground.','garte him go to the earth'],
    ],'The demand is not an accepted surrender; refusal follows.'),
    scene('Abelleus’s refusal','brachet-return-road',[
      ['brachet-taking-knight','Is named Abelleus and refuses surrender without the brachet.','said Abelleus'],
      ['tor','Refuses to abandon the quest and return the dog.','That will I not do, said Sir Tor'],
    ],'Reveal Abelleus’s name here. His refusal is conditional, unlike his later unconditional plea for mercy.'),
  ]},
  {book:3,chapter:11,scenes:[
    scene('The maiden riding up','brachet-return-road',[
      ['tor','Offers the arriving maiden a gift.','ask a gift and I will give it you'],
      ['abelleus-vengeance-lady','Rides up and requests an unspecified gift.','a damosel riding on a palfrey'],
    ],'Abelleus is still alive at the same encounter. This maiden differs from his lady at the pavilions.'),
    scene('The requested gift','brachet-return-road',[
      ['abelleus-vengeance-lady','Asks for Abelleus’s head.','I ask the head of the false knight Abelleus'],
      ['tor','Regrets the promise and proposes amends instead.','let him make amends'],
    ],'The requested gift is not a completed killing; Abelleus hears the discussion.'),
    scene('The maiden’s account of her brother','brachet-return-road',[
      ['abelleus-vengeance-lady','Reports that Abelleus beheaded her brother despite her plea.','he slew mine own brother'],
    ],'The brother’s death and half-hour plea are earlier events, not new present action.'),
    scene('Abelleus asks mercy','brachet-return-road',[
      ['brachet-taking-knight','Yields and asks mercy after hearing the accusation.','Abelleus heard this'],
      ['tor','Refuses because of his promise and the earlier refusal to yield.','I may not now'],
    ],'Tor’s justification is his speech. Do not replace the explicit plea with continued refusal.'),
    scene('Abelleus flees','brachet-return-road',[
      ['brachet-taking-knight','Rises and flees after the helm is removed.','he arose and fled'],
    ],'Do not expand the helm-removal pronoun into an invented voluntary handoff. He remains alive for the flight.'),
    scene('Tor follows Abelleus','brachet-return-road',[
      ['tor','Pursues and beheads Abelleus.','Sir Tor after him'],
      ['brachet-taking-knight','Is beheaded while fleeing.','smote off his head quite'],
    ],'The actual killing follows a mercy request; later praise does not erase it.'),
    scene('The maiden offers lodging','brachet-return-road',[
      ['abelleus-vengeance-lady','Invites Tor to lodge nearby as night approaches.','come and lodge with me'],
      ['tor','Accepts shelter after hardship to himself and his horse.','I will well, said Sir Tor'],
    ],'The dwarf’s service and dog custody are not explicitly ended. The host’s husband has not appeared yet.'),
    scene('The maiden’s house','vengeance-lady-house',[
      ['tor','Rides home with the lady and is warmly entertained.','he rode with her'],
      ['abelleus-vengeance-lady','Accompanies Tor home and welcomes him.','good cheer with her'],
    ],'This house differs from the pavilions and hermitage. Hospitality does not prove instant healing.'),
    scene('The old knight’s hospitality','vengeance-lady-house',[
      ['tor','Receives care for himself and his horse.','well eased both his horse and him'],
      ['vengeance-lady-husband','Welcomes Tor as the lady’s elderly husband.','old knight to her husband'],
    ],'The unnamed husband first appears here. He is distinct from the murdered brother.'),
    scene('The morning leave-taking','vengeance-lady-house',[
      ['tor','Hears mass, eats and gives his name and quest before leaving.','my name is Sir Tor'],
      ['abelleus-vengeance-lady','Offers continuing hospitality with her husband.','said the lady and her husband'],
      ['vengeance-lady-husband','Joins his wife’s standing offer.','our poor lodging'],
    ],'The hosts learn Tor’s name now. His account confirms Abelleus as the original taker at Arthur’s feast.'),
    scene('Tor’s return by noon','camelot-court',[
      ['tor','Returns on the third day by noon.','came to Camelot on the third day by noon'],
      ['arthur','Welcomes Tor with joy.','the king and the queen'],
      ['guenever','Rejoices with the court at Tor’s return.','passing fain of his coming'],
    ],'Preserve the third-day wording without forcing parallel quests into a sequential calendar. No dog handover to Nimue is narrated.'),
    scene('The earlier equipment recalled','narrative-commentary',[],
      'Retrospect: Pellinore supplied an old courser and Arthur armour and a sword before Tor left alone. These are earlier gifts, not new return-time transfers. The courser differs from his first lean mare.'),
    scene('Tor recounts his quest','camelot-court',[
      ['tor','Swears and recounts his deeds with proofs.','made him to swear'],
      ['arthur','Requires and favourably receives the sworn account.','the king and the queen'],
      ['guenever','Joins the favourable reception of Tor’s account.','made great joy'],
      ['merlin','Advises requiring the sworn recital.','by Merlin’s advice'],
    ],'Earlier combatants remain subjects of testimony, not present at court. Keep the narrated killing alongside the favourable reception.'),
    scene('Merlin speaks of Tor','camelot-court',[
      ['merlin','Predicts Tor’s future prowess, courtesy and fidelity.','Nay, nay, said Merlin'],
    ],'Merlin’s prediction is speech, not a new deed by Tor or cancellation of the mercy refusal.'),
    scene('The grant of lands','camelot-court',[
      ['arthur','Grants Tor an earldom following Merlin’s words.','King Arthur gave him an earldom'],
      ['tor','Receives the grant of lands.','gave him an earldom of lands'],
    ],'The earldom is unnamed and unlocated. The closing fatherhood reference is not a new revelation.'),
  ]},
  {book:3,chapter:12,scenes:[
    scene('Pellinore’s quest begins','lady-quest-departure',[
      ['pellinore','Arms, mounts and follows the abducted lady.','King Pellinore armed him'],
    ],'This restarts the third parallel wedding quest, before Tor’s completed return in elapsed time.'),
    scene('The maiden and wounded knight by the well','forest-valley-well',[
      ['pellinore','Sees and greets the maiden holding a wounded knight.','Pellinore saluted her'],
      ['eleine-pellinore-daughter','Sits by the well holding the wounded man.','a damosel sit by a well'],
      ['miles-launds','Lies wounded in the maiden’s arms.','a wounded knight in her arms'],
    ],'Both strangers are unnamed here. Internal keys must not expose identities or paternity. This Miles differs from the earlier Miles of I.21.'),
    scene('The appeal to Pellinore','forest-valley-well',[
      ['eleine-pellinore-daughter','Calls Pellinore by name and repeatedly begs help.','Help me, knight'],
      ['pellinore','Refuses to stop because of his eagerness for the quest.','he would not tarry'],
    ],'Her knowledge of his name does not make him recognize his daughter. The wounded knight remains with her.'),
    scene('The maiden’s unanswered appeal','forest-valley-well',[
      ['eleine-pellinore-daughter','Prays Pellinore will feel the same need for help before death.','she prayed unto God'],
    ],'Pellinore leaves without helping. Her prayer is not his actual future abandonment, and he does not witness the subsequent deaths.'),
    scene('The deaths by the well','forest-valley-well',[
      ['miles-launds','Dies of the wound after Pellinore leaves.','the knight there died'],
      ['eleine-pellinore-daughter','Kills herself with the knight’s sword in grief.','slew herself with his sword'],
    ],'The narrator shows these deaths away from Pellinore. No new attacker or other witness is introduced.'),
    scene('The labourer on the road','lady-quest-valley-road',[
      ['pellinore','Asks a labourer where the abductor and lady have gone.','met with a poor man, a labourer'],
      ['pellinore-labourer','Reports knights fighting over the lady near two pavilions.','I saw that knight'],
    ],'The fight, lady and squires are subjects of the labourer’s report, not participants in this roadside conversation.'),
    scene('The pavilions in the valley','lady-quest-pavilions-approach',[
      ['pellinore','Rides fast and sees the two knights fighting.','he rode a wallop'],
      ['meliot-logurs','Is seen fighting the abductor.','two knights fighting'],
      ['nimue-abductor','Fights the lady’s cousin near the pavilions.','two knights fighting'],
    ],'Both knights remain unnamed in this view. This site differs from Tor’s pavilion encounters.'),
    scene('The lady and the two squires','lady-quest-pavilions',[
      ['pellinore','Finds the lady and says he must take her to Arthur.','ye must go with me'],
      ['nimue','Is found at the pavilions with two squires.','saw the lady that was his quest'],
    ],'The two unnamed squires tell Pellinore to settle with the fighting knights first. Nimue remains unnamed and differs from Tor’s protesting dog claimant.'),
    scene('Pellinore parts the two knights','lady-quest-combat-ground',[
      ['pellinore','Rides between the knights and asks their cause.','rode betwixt them'],
      ['meliot-logurs','Explains that the lady is his aunt’s daughter and is held unwillingly.','mine aunt’s daughter'],
      ['nimue-abductor','Is separated from the lady’s defending cousin.','departed them'],
    ],'The cousin’s protective claim differs from the abductor’s claim of possession. The lady and squires need not stand amid the fighting.'),
    scene('Hontzlake’s claim','lady-quest-combat-ground',[
      ['nimue-abductor','Is named Hontzlake of Wentland and claims the lady by prowess.','Hontzlake of Wentland'],
    ],'The reader may learn his name here. Pellinore contests the claimed right in the next exchange.'),
    scene('Pellinore states his charge','lady-quest-combat-ground',[
      ['pellinore','Rejects the claim and challenges either man who would prevent his rescue.','That is untruly said'],
      ['meliot-logurs','Joins the initial threat to assail Pellinore.','said the knights'],
      ['nimue-abductor','Accepts the challenge with the other knight.','we shall assail you'],
    ],'The recalled wedding abduction is not physically repeated at this combat ground.'),
    scene('Hontzlake strikes the horse','lady-quest-combat-ground',[
      ['pellinore','Has his horse struck through while trying to move it away.','would have put his horse from them'],
      ['nimue-abductor','Kills Pellinore’s horse with his sword.','rove his horse through with a sword'],
    ],'The mount is lost here. It differs from the old courser Pellinore had earlier given Tor.'),
    scene('Pellinore dismounts','lady-quest-combat-ground',[
      ['pellinore','Leaps from his dead horse and readies sword and shield.','his horse was slain'],
    ],'Hontzlake remains the living opponent. The retaliatory threat precedes the fatal stroke.'),
    scene('Pellinore’s stroke at Hontzlake','lady-quest-combat-ground',[
      ['pellinore','Strikes through Hontzlake’s helm and head.','King Pellinore gave him such a stroke'],
      ['nimue-abductor','Falls dead from Pellinore’s blow.','he fell to the earth dead'],
    ],'Hontzlake is explicitly dead. The other knight remains alive and wounded.'),
  ]},
  {book:3,chapter:13,scenes:[
    scene('The surviving knight yields','lady-quest-combat-ground',[
      ['pellinore','Accepts the cousin’s refusal to fight and promises the lady’s safety.','I promise you she shall have no villainy'],
      ['meliot-logurs','Kneels, yields his cousin’s custody and asks that she not be shamed.','Take my cousin the lady with you'],
    ],'The knight is already sore wounded; Pellinore does not newly wound him here. Nimue remains near the pavilions.'),
    scene('The offer of a horse and lodging','lady-quest-combat-ground',[
      ['pellinore','Proposes taking Hontzlake’s horse but accepts hospitality instead.','I will have Hontzlake’s horse'],
      ['meliot-logurs','Offers a horse if Pellinore will lodge with him.','I shall give you such an horse'],
    ],'The proposed taking is not completed. The actual replacement is the bay courser supplied next morning.'),
    scene('The night’s hospitality','meliot-lodging',[
      ['pellinore','Enjoys the hospitality and rests overnight.','merry rest that night'],
      ['meliot-logurs','Entertains his guest with good food and wine.','there he had with him right good cheer'],
    ],'No precise castle is named and no complete cure of the host’s wounds is stated.'),
    scene('The morning and the bay courser','meliot-lodging',[
      ['pellinore','Hears mass, eats and receives a bay courser carrying his own saddle.','King Pellinore’s saddle set upon him'],
    ],'This completes the replacement-mount supply. The original horse stays dead; the saddle continues on the new mount.'),
    scene('Pellinore names himself','meliot-lodging',[
      ['meliot-logurs','Asks his guest’s name and welcomes the answer.','what shall I call you?'],
      ['pellinore','Names himself as king of the Isles and Round Table knight.','my name is King Pellinore of the Isles'],
    ],'The host learns the identity here, although the reader already knows it.'),
    scene('Meliot, Nimue and Brian named','meliot-lodging',[
      ['pellinore','Asks his host’s name and invites him and his sworn brother to court.','what is your name? said Pellinore'],
      ['meliot-logurs','Names himself, Nimue and Brian of the Isles.','my name is Sir Meliot of Logurs'],
    ],'Nimue’s identity is disclosed now. Brian is described from the other pavilion, not shown speaking here; he differs from Brian of the Forest.'),
    scene('The departure toward Camelot','road-toward-camelot',[
      ['pellinore','Departs with the rescued lady.','he departed with the lady'],
      ['nimue','Leaves with Pellinore for Camelot.','with the lady'],
    ],'The clause saying he brought her to Camelot anticipates the result. The following fall, rest and night still precede the actual III.15 arrival.'),
    scene('The fall among the stones','stony-valley-road',[
      ['nimue','Falls from her stumbling horse and injures her arm.','mine arm is out of lythe'],
      ['pellinore','Agrees to stop for her rest.','Ye shall well'],
    ],'The arm is bruised and out of joint, not explicitly broken. No horse death or instant cure is stated.'),
    scene('The rest beneath the tree','stony-valley-tree',[
      ['pellinore','Dismounts, puts his horse to grass and sleeps until near night.','slept till it was nigh night'],
    ],'Nimue rests after her fall but is not said to sleep. The bay courser remains alive and grazing.'),
    scene('The dark valley','stony-valley-tree',[
      ['pellinore','Wakes and wants to ride onward.','when he awoke'],
      ['nimue','Points out the darkness, so they stay.','it is so dark'],
    ],'They remain on the road to Camelot; the earlier anticipatory clause did not end this journey.'),
    scene('The night lodging','stony-valley-tree',[
      ['pellinore','Removes his armour to lodge for the night.','Pellinore put off his armour'],
    ],'Nimue stays as his injured companion. Taking armour off is not giving it away.'),
    scene('The sound of a horse','stony-valley-tree',[
      ['pellinore','Hears a horse near midnight and tells Nimue to stay still.','Be ye still'],
      ['nimue','Hears the approaching horse with Pellinore.','they heard the trotting of an horse'],
    ],'No rider is identified yet. The listeners stay concealed rather than joining the approaching party.'),
  ]},
  {book:3,chapter:14,scenes:[
    scene('Pellinore arms in the darkness','stony-valley-tree',[
      ['pellinore','Puts his armour on again after hearing the horse.','he armed him'],
    ],'Nimue remains nearby from the previous chapter. Arming is not a challenge to the riders.'),
    scene('The two knights meet','night-road-near-valley-tree',[
      ['camelot-spy-knight','Reports spying on Arthur’s court to a rider from the north.','I been and espied the court'],
      ['northern-poison-knight','Asks the spy for news of Camelot.','What tidings at Camelot?'],
    ],'The unnamed men meet before the concealed listeners. The court fellowship is an absent subject of their report.'),
    scene('The poison plot overheard','night-road-near-valley-tree',[
      ['northern-poison-knight','Claims to carry poison for an unnamed friend close to Arthur.','greatest poison'],
      ['camelot-spy-knight','Warns about Merlin’s knowledge of the plot.','Beware, said the other knight'],
    ],'Pellinore and Nimue overhear without joining. Arthur is neither present nor poisoned here. The friend is not identified; the claim about Merlin’s craft belongs to the speaker.'),
    scene('The knights part','diverging-night-roads',[
      ['camelot-spy-knight','Separates to continue his stated northern mission.','they departed asunder'],
      ['northern-poison-knight','Parts after announcing his intended Camelot mission.','departed asunder'],
    ],'Intended destinations do not prove either arrival or the execution of the plot.'),
    scene('The road toward Camelot','pellinore-return-road',[
      ['pellinore','Readies himself and resumes the journey with Nimue.','Pellinore made him ready'],
      ['nimue','Rides toward Camelot with Pellinore.','his lady, and rode toward Camelot'],
    ],'Her arm injury is not explicitly cured. Both retain the information overheard during the night.'),
    scene('The bodies by the well','forest-valley-well',[
      ['pellinore','Finds the dead pair and regrets refusing help.','her life might I have saved'],
      ['miles-launds','Is found dead where he had lain wounded.','there he found the knight'],
      ['eleine-pellinore-daughter','Is found consumed except for her head.','all save the head'],
    ],'They remain unnamed to Pellinore. The narrator says lions or wild beasts; no attack is witnessed and no precise predator is identified.'),
    scene('Pellinore’s grief','forest-valley-well',[
      ['nimue','Asks why Pellinore grieves so much.','Wherefore make ye such dole?'],
      ['pellinore','Cannot explain why the young lady’s death moves him so deeply.','my heart mourneth sore'],
    ],'His feeling does not establish recognition of his daughter before Merlin’s revelation.'),
    scene('Nimue’s counsel','forest-valley-well',[
      ['nimue','Recommends burial for the knight and taking the lady’s head to Arthur.','take this knight and let him be buried'],
    ],'Advice is not completion. The head is collected next chapter; burial is entrusted rather than witnessed.'),
    scene('The corpse entrusted to the hermit','well-nearby-hermitage',[
      ['pellinore','Carries the corpse to a hermit and offers the harness for burial service.','took this dead knight on his shoulders'],
      ['miles-launds','Is carried as a corpse and entrusted for burial.','charged the hermit with the corpse'],
      ['well-burial-hermit','Accepts the charge to perform the service.','It shall be done'],
    ],'The dead knight’s harness is the stated payment. Burial is promised, not shown. Do not merge this hermit with Tor’s host without evidence.'),
  ]},
  {book:3,chapter:15,scenes:[
    scene('The head with the yellow hair','forest-valley-well',[
      ['pellinore','Returns to the head and is deeply troubled by the face.','grieved King Pellinore passingly sore'],
      ['nimue','Accompanies Pellinore back to the well.','they departed, and came there'],
      ['eleine-pellinore-daughter','Her severed head is found where they return.','head of the lady lay'],
    ],'Pellinore still does not know her identity. The onward journey implies taking the head as advised, but the pickup is not separately described.'),
    scene('Pellinore and Nimue at court','camelot-court',[
      ['pellinore','Reaches Camelot by noon with the rescued lady.','by noon they came to Camelot'],
      ['nimue','Arrives with Pellinore at Camelot.','they came to Camelot'],
      ['arthur','Welcomes Pellinore’s return.','the king and the queen'],
      ['guenever','Rejoices at Pellinore’s arrival.','passing fain of his coming'],
    ],'This is the actual arrival after the fall and overnight stop. The plotters and dead strangers are not living members of the party.'),
    scene('Pellinore recounts the quest','camelot-court',[
      ['pellinore','Swears on the four Evangelists to tell the full quest.','made to swear upon the Four Evangelists'],
    ],'The sworn report does not restage the deaths or poison plot as new action in court.'),
    scene('Guenever reproaches Pellinore','camelot-court',[
      ['guenever','Rebukes Pellinore for failing to save the lady at the well.','ye saved not this lady’s life'],
      ['pellinore','Admits his eagerness and lifelong regret at not stopping.','that repenteth me'],
    ],'The dead lady differs from Nimue, whom Pellinore did rescue.'),
    scene('Merlin identifies the maiden and knight','camelot-court',[
      ['merlin','Names Eleine as Pellinore’s daughter and identifies Miles and Loraine.','her name was Eleine'],
    ],'The Lady of the Rule is the absent mother, Miles of the Launds the dead lover, and Loraine le Savage the reported earlier attacker. Reveal those names and paternity now; do not place them alive in court.'),
    scene('Merlin’s warning to Pellinore','camelot-court',[
      ['merlin','Predicts abandonment by Pellinore’s trusted friend in mortal danger.','ye shall see your best friend fail you'],
      ['pellinore','Regrets the fate but says God may undo destiny.','God may fordo well destiny'],
    ],'The prophecy is neither Pellinore’s current death nor an identified friend’s current betrayal.'),
    scene('The three quests concluded','narrative-commentary',[],
      'The narrator gathers the parallel quests as concluded. Naming Gawaine and Tor here does not prove they attend Pellinore’s testimony.'),
    scene('The fellowship’s obligations','camelot-fellowship-assembly',[
      ['arthur','Establishes the knights, grants lands and commands justice, mercy and aid to women.','the king stablished all his knights'],
    ],'The knights form an unnamed collective. Do not admit every later knight retrospectively or locate unnamed land grants precisely.'),
    scene('The Pentecost oath','narrative-commentary',[],
      'The knights swear, then the narrator describes annual Pentecost renewal. A recurring institution is not a single assembly of every knight across the reign. Retain both printed closing colophons.'),
  ]},
]
