// Explicit final cast decisions. Narrated parentage and future honours are
// kept apart from physical attendance and completed ceremonies.
const p=(id,state,quote,place=null)=>[id,'person',state,place,quote]
const g=(id,state,quote,place=null)=>[id,'collective',state,place,quote]
const court='arthur-guenever-prewedding-court'
export const finalBook3Reviews=[{book:3,chapter:1,scenes:[
  ['The early wars recalled','commentary',[],
    'Retrospective explanation of disputed parentage, wars and Merlin’s counsel. No new physical council, death of Uther or instantaneous conquest is staged.'],
  ['Arthur consults Merlin','direct',[
    p('arthur','Asks Merlin’s advice on the barons’ pressure to marry.','King Arthur said unto Merlin'),
    p('merlin','Recommends marriage and asks whom Arthur loves.','said Merlin'),
  ],'The pressuring barons are reported rather than individually attending this consultation. The location is not specified.'],
  ['Arthur’s choice','direct',[
    p('arthur','Names Guenever and describes Leodegrance’s possession of Uther’s Round Table.','said King Arthur'),
    p('merlin','Acknowledges Guenever’s beauty while suggesting another match if Arthur were not set.','said Merlin'),
  ],'Guenever and Leodegrance are absent subjects. The table’s reported ownership is not a current delivery or evidence that all earlier Round Table references can be deleted.'],
  ['Merlin’s warning','direct',[
    p('merlin','Privately warns that Guenever and Launcelot will love each other.','Merlin warned the king covertly'),
    p('arthur','Receives the warning before the marriage arrangement.','warned the king'),
  ],'The future affair and Grail adventures do not physically introduce Launcelot or make the marriage already take place. Covert warning is restricted knowledge, not a proclamation to every baron.'],
  ['The embassy arranged','direct',[
    p('merlin','Requests men to accompany the marriage enquiry.','Merlin desired of the king'),
    p('arthur','Grants the escort for Merlin’s mission.','the king granted him'),
  ],'Requested men are not yet individually staged or counted. Guenever remains the absent object of the enquiry.'],
  ['Merlin in Cameliard','direct',[
    p('merlin','Reaches Leodegrance and conveys Arthur’s marriage wish.','Merlin went forth unto King Leodegrance','cameliard-royal-court'),
    p('leodegrance','Receives the proposal for his daughter.','King Leodegrance of Cameliard','cameliard-royal-court'),
  ],'The embassy has arrived. The unnamed granted men are not automatically a separate named council or evidence Arthur travelled with Merlin.'],
  ['Leodegrance’s answer','direct',[
    p('leodegrance','Welcomes the match and offers the Round Table with one hundred knights.','said King Leodegrance','cameliard-royal-court'),
    p('merlin','Hears the father’s answer and intended gift.',{from:'Merlin in Cameliard',text:'told him of the desire of the king',reason:'Leodegrance immediately answers Merlin’s delivered proposal without a new speaker or departure.'},'cameliard-royal-court'),
  ],'The full table has 150 places; fifty knights are said to have died. That historical loss is not fifty new bodies at the proposal. The table is promised before actual delivery.'],
  ['Guenever and the Round Table depart','summary',[
    p('leodegrance','Entrusts his daughter and the table to Merlin before their departure.','Leodegrance delivered his daughter','cameliard-royal-court'),
    p('guenever','Travels with Merlin and the hundred knights to near London.','his daughter Guenever unto Merlin','london-approach'),
    p('merlin','Conducts Guenever and the gift by land and water.','they rode freshly','london-approach'),
    g('leodegrance-hundred-round-table-knights','Travels with Guenever and the Round Table.','with the hundred knights','london-approach'),
  ],'Leodegrance’s final location is separated from the travelling party. The route mixes water and land but supplies no named ports. Near London is not yet a completed wedding.'],
]},{book:3,chapter:2,scenes:[
  ['News of Guenever’s approach','direct',[
    p('arthur','Rejoices on hearing Guenever and the table are coming.','King Arthur heard of the coming',court),
  ],'His welcome is spoken on news of the approach, not evidence Guenever stands in front of him yet. The informant is unnamed.'],
  ['The wedding preparations','summary',[
    p('arthur','Orders arrangements for marriage and coronation.','the king let ordain for the marriage',court),
  ],'Preparation is not the actual marriage or coronation ceremony. No individual officiant or guest is named here.'],
  ['The search for fifty knights','direct',[
    p('arthur','Orders Merlin to find fifty worthy knights for the table.','said King Arthur',court),
    p('merlin','Receives the knight-finding commission.','Now, Merlin',court),
  ],'The fifty are sought, not already found or physically attending the order.'],
  ['The twenty-eight chosen knights','summary',[
    p('merlin','Finds only twenty-eight suitable knights in the allotted search.','Merlin had found such knights',null),
    g('merlin-twenty-eight-table-candidates','Is selected for the new table places.','twenty and eight knights',null),
  ],'Search is dispersed with no single meeting endpoint. Do not invent twenty-two additional successful candidates to reach the requested fifty.'],
  ['The seats blessed','direct',[
    p('canterbury-table-blessing-bishop','Blesses the seats with ceremony and devotion.','Bishop of Canterbury',court),
    g('merlin-twenty-eight-table-candidates','Is seated after the blessing.','set the eight and twenty knights',court),
  ],'The office is explicit but the individual is unnamed; automatic identity with every earlier or later Canterbury prelate is not approved. This is actual seating.'],
  ['The knights do homage','direct',[
    p('merlin','Calls the seated knights to rise and do homage to Arthur.','Merlin said',court),
    g('merlin-twenty-eight-table-candidates','Rises and performs homage.','did their homage',court),
    p('arthur','Receives the instructed homage from the new knights.','come to King Arthur',court),
  ],'The command is actually carried out, not only proposed. No distinct individual names are given for the twenty-eight.'],
  ['The golden seat names','direct',[
    p('merlin','Finds golden names on the seats after the knights leave.','Merlin found in every sieges',court),
  ],'The seated men have gone from the table. Two void seats is the text’s statement despite the earlier hundred plus twenty-eight against a full 150; preserve the arithmetic/description tension rather than filling the difference.'],
  ['Gawaine’s request','direct',[
    p('gawaine','Asks to be knighted on Arthur’s wedding day.','young Gawaine',court),
    p('arthur','Promises the knighting and acknowledges Gawaine as his sister’s son.','said King Arthur',court),
  ],'The promise is not yet the ceremony. His earlier battlefield prowess does not eliminate this explicit prospective knighting.'],
]},{book:3,chapter:3,scenes:[
  ['The man and the young rider','direct',[
    p('aries','Comes to court and asks where to find Arthur.','there came a poor man',court),
    p('tor','Arrives eighteen years old on a lean mare.','a fair young man of eighteen years',court),
    g('aries-directing-court-knights','Points the petitioner toward the king.','said the knights',court),
    ['tor-lean-mare','animal','Carries the young Tor to court. ',court,'a lean mare'],
  ],'The cowherd’s and son’s names are disclosed in later questions. The introductory poor man riding wording does not justify creating a second mare without a specified count.'],
  ['The petition before Arthur','direct',[
    p('aries','Asks Arthur to knight the son he has brought.','make my son here a knight',court),
    p('arthur','Confirms the gift proclamation subject to preserving realm and estate.','said the king',court),
    p('tor','Is presented in person as the son for whom knighthood is requested.','my son here',court),
  ],'Arthur calls the request great but has not refused or performed the knighting. The offer is expressly limited against unreasonable harm.'],
  ['The cowherd names himself','direct',[
    p('arthur','Asks the petitioner’s name.','said the king to the poor man',court),
    p('aries','Identifies himself as Aries the cowherd.','my name is Aries the cowherd',court),
  ],'Naming changes what the court knows; it is the same man who brought Tor. No separate younger Aries appears.'],
  ['Aries describes his household','direct',[
    p('arthur','Asks whether father or son wants the knighthood.','said the king',court),
    p('aries','Explains his thirteen sons’ labour and Tor’s persistent martial interests.','said Aries',court),
  ],'The wife and other sons are reported household members, not present merely because he describes them. Tor’s dislike of farm work is not proof of a moral crime.'],
  ['Tor names himself','direct',[
    p('arthur','Asks the young man’s name and studies his appearance.','the king unto the young man',court),
    p('tor','Names himself and is observed by Arthur.','my name is Tor',court),
  ],'Arthur’s visual approval does not yet establish parentage or formal table membership.'],
  ['The other sons fetched','direct',[
    p('arthur','Requests the other sons and compares them with Tor.','said King Arthur unto Aries',court),
    p('aries','Fetches his sons in response to Arthur’s request.','the poor man did',court),
    p('tor','Appears larger and unlike the other sons.','Tor was not like none of them',court),
    g('aries-other-sons','Is brought before Arthur and resembles the cowherd.','all were shaped much like the poor man',court),
  ],'The household count and Tor’s foster relationship need not be reconciled by inventing a fourteenth birth. The anonymous other sons remain a bounded cohort without assigned names.'],
  ['The sword for knighthood','direct',[
    p('arthur','Asks for the sword and instructs Tor to draw it and petition.','said King Arthur',court),
    p('aries','Is addressed about the knighting sword.','unto the cowherd',court),
    p('tor','Produces the sword he has brought.','It is here, said Tor',court),
  ],'This ordinary presented sword is not automatically Arthur’s Excalibur or Balin’s weapon. No ceremonial blow has yet occurred.'],
  ['Tor kneels before Arthur','direct',[
    p('tor','Dismounts, draws his sword and kneels asking knighthood and table membership.','Tor alit off his mare',court),
    p('arthur','Receives Tor’s kneeling petition.','requiring the king',court),
  ],'Both requests are made, but the next reply grants knighthood while reserving table membership as conditional.'],
  ['Tor receives knighthood','direct',[
    p('arthur','Dubs Tor with the sword and makes table admission conditional on worth.','smote him in the neck with the sword',court),
    p('tor','Receives the knightly order before any guaranteed Round Table place.','a knight I will make you',court),
  ],'The ceremonial neck blow is a dubbing, not a decapitation or reported wound. Table admission is prospective.'],
  ['Merlin speaks of Tor’s parentage','direct',[
    p('arthur','Asks Merlin to judge Tor’s future knighthood.','said Arthur',court),
    p('merlin','Names Pellinore as Tor’s father and denies blood kinship to Aries.','said Merlin',court),
    p('aries','Doubts Merlin’s parentage claim.','said the cowherd',court),
    p('tor','Remains the newly dubbed knight whose parentage is discussed.',{from:'Tor receives knighthood',text:'a knight I will make you',reason:'Arthur immediately asks Merlin about the newly dubbed Tor; no departure of Tor is narrated.'},court),
  ],'Pellinore is an absent named father, not physically attending this revelation. Foster care and biological kinship remain distinct.'],
  ['Tor’s mother summoned','direct',[
    p('merlin','Orders Aries to bring his wife to confirm the account.','said Merlin',court),
    p('aries','Receives the order to fetch his wife.','Fetch thy wife afore me',court),
  ],'The wife has not arrived at the instruction. Merlin’s confidence is not her testimony yet.'],
  ['The mother’s account','direct',[
    p('tor-mother','Arrives and describes forced intercourse before marriage and the taking of her greyhound.','Anon the wife was fetched',court),
    p('arthur','Hears the mother’s account directly.','told the king and Merlin',court),
    p('merlin','Hears the confirming account of Tor’s conception.','the king and Merlin',court),
    p('aries','Accepts the explanation after hearing his wife.','said the cowherd',court),
  ],'Her half by force must retain the coercion; Merlin’s later praise of lineage cannot retroactively make it consensual. The stern knight and greyhound are historical subjects, not present in court.'],
  ['Tor defends his mother’s honour','direct',[
    p('tor','Asks Merlin not to dishonour his mother.','said Tor unto Merlin',court),
    p('merlin','Frames the royal parentage as an advancement and notes the conception preceded marriage.','said Merlin',court),
    p('tor-mother','Confirms the timing before her marriage.','said the wife',court),
    p('aries','Says the explanation is less grievous to him.','said the cowherd',court),
  ],'Merlin’s social valuation is his speech, not endorsement of the coercion. Tor’s mother is a person defending her account, not just an object of pedigree.'],
]},{book:3,chapter:4,scenes:[
  ['Pellinore comes to court','direct',[
    p('pellinore','Arrives the next morning and hears that Tor is his newly knighted son.','King Pellinore came to the court',court),
    p('arthur','Welcomes Pellinore and tells him of Tor’s knighting and parentage.','told him of Tor',court),
  ],'This is Pellinore’s actual arrival after earlier offstage parentage claims. Tor is the subject of the greeting, not yet separately seen in this cut.'],
  ['Pellinore sees Tor','direct',[
    p('pellinore','Looks on Tor with pleasure.','Pellinore beheld Tor',court),
    p('tor','Is seen and approved by his biological father.','he pleased him much',court),
  ],'Pellinore’s approval does not erase Aries’s upbringing or the mother’s account of coercion.'],
  ['Gawaine receives knighthood','direct',[
    p('arthur','Dubs Gawaine after having knighted Tor first at the feast.','the king made Gawaine knight',court),
    p('gawaine','Receives knighthood as promised.','made Gawaine knight',court),
  ],'Tor’s precedence is recalled, not a second dubbing. Gaheris remains a squire when he speaks below.'],
  ['The special seats explained','direct',[
    p('arthur','Asks about the two empty places.','said King Arthur',court),
    p('merlin','Explains the reserved places and sole qualified occupant of the Siege Perilous.','said Merlin',court),
  ],'The Siege Perilous is an object/place with a future restriction, not a living participant or an actual current victim. Two places and the special siege must be modelled without silently repairing earlier seat arithmetic.'],
  ['Pellinore’s seat','direct',[
    p('merlin','Leads Pellinore by the hand and publicly assigns his place.','Merlin took King Pellinore by the hand',court),
    p('pellinore','Receives a place beside the reserved seats.','This is your place',court),
    g('pellinore-seat-public-audience','Hears Merlin’s public praise and placement.','in open audience',court),
  ],'The source’s spatial wording is retained rather than mapped to an invented numerical seat. The assignment does not make Pellinore the Siege Perilous occupant.'],
  ['Gawaine speaks to Gaheris','direct',[
    p('gawaine','Enviously threatens to kill Pellinore for Lot’s death.','said Gawaine',court),
    p('gaheris','Hears his brother’s plan against their father’s killer.','told Gaheris his brother',court),
  ],'Pellinore is the visible object of resentment but not part of the brothers’ private conversation. The threatened killing has not happened.'],
  ['Gaheris counsels delay','direct',[
    p('gaheris','Urges postponing vengeance until he is knighted and Pellinore is outside court.','said Gaheris',court),
    p('gawaine','Agrees to defer the proposed attack.','said Gawaine',court),
  ],'Explicit squire status governs Gaheris now. Deferral prevents trouble at the feast; it does not cancel the feud or enact a later death.'],
]},{book:3,chapter:5,scenes:[
  ['The wedding at Saint Stephen’s','direct',[
    p('arthur','Marries Guenever with solemnity at Camelot.','the king was wedded','camelot-saint-stephens'),
    p('guenever','Marries Arthur in Saint Stephen’s church.','unto Dame Guenever','camelot-saint-stephens'),
  ],'The actual wedding is explicitly at Camelot, unlike the earlier approach near London. No named officiating bishop is supplied by this sentence.'],
  ['The wedding hall','direct',[
    p('merlin','Orders every Round Table knight to stay seated for an adventure.','Merlin went to all the knights','camelot-wedding-hall'),
    g('wedding-round-table-seated-knights','Receives the command to remain seated.','bad them sit still','camelot-wedding-hall'),
    g('wedding-hall-ranked-company','Is seated according to rank.','every man was set after his degree','camelot-wedding-hall'),
  ],'The Round Table knights are part of the wider hall audience, not additional people in headcounts. The church-to-hall transition is explicit in the following entry, without an invented floor plan.'],
  ['The hart and the hounds','direct',[
    ['wedding-white-hart','animal','Runs through the hall around the Round Table.','camelot-wedding-hall','a white hart into the hall'],
    ['wedding-white-brachet','animal','Pursues close behind the hart.','camelot-wedding-hall','a white brachet next him'],
    ['wedding-sixty-black-hounds','animal','Pours into the hall in thirty couples with a loud cry.','camelot-wedding-hall','thirty couple of black running hounds'],
    g('wedding-round-table-seated-knights','Remains seated as the animals circle the table.','as they sat','camelot-wedding-hall'),
  ],'Unlike the earlier Questing Beast’s belly noise, these are actual hounds. Thirty couples is sixty, plus the separate white brachet. The white hart is not automatically Arthur’s earlier great hart.'],
  ['The brachet and the startled hart','direct',[
    ['wedding-white-brachet','animal','Bites a piece from the hart’s buttock.','camelot-wedding-hall','bit him by the buttock'],
    ['wedding-white-hart','animal','Leaps from the bite and knocks a knight over.','camelot-wedding-hall','the hart leapt a great leap'],
    p('wedding-brachet-taking-knight','Is knocked down from his place beside the board.','overthrew a knight','camelot-wedding-hall'),
  ],'The hart has an actual bite wound; it is not dead. The knocked-down knight is the one who takes the brachet in the next cut, not automatically a known named courtier.'],
  ['The brachet carried away','direct',[
    p('wedding-brachet-taking-knight','Rises, takes the brachet and rides away from the hall.','rode his way with the brachet',null),
    ['wedding-white-brachet','animal','Is carried away by the departing knight.',null,'took up the brachet'],
  ],'Custody moves to the anonymous knight. The hart and other hounds are not stated to accompany this particular rider.'],
  ['The lady asks for her brachet','direct',[
    p('wedding-brachet-claiming-lady','Rides in on a white palfrey and claims the taken dog.','a lady on a white palfrey','camelot-wedding-hall'),
    p('arthur','Declines to intervene in the brachet’s removal.','said the king','camelot-wedding-hall'),
  ],'The dog is already gone and is only claimed in speech. The lady is not Guenever or the dead Lake Lady.'],
  ['The lady carried from the hall','direct',[
    p('wedding-lady-abductor','Rides in armed and carries the lady away by force.','a knight riding all armed',null),
    p('wedding-brachet-claiming-lady','Is abducted while crying and lamenting.','took the lady away with him with force',null),
  ],'The abductor is a second anonymous knight, not assumed to be the departing dog-taker. The victim’s protest is explicit and should not be recast as a voluntary romantic ride.'],
  ['Merlin calls for pursuit','direct',[
    p('arthur','Initially welcomes the silence, then accepts Merlin’s direction.','said the king','camelot-wedding-hall'),
    p('merlin','Insists the adventures must be recovered to preserve honour.','said Merlin','camelot-wedding-hall'),
  ],'The abducted lady has gone. This consultation is about pursuit, not proof her rescue is already accomplished.'],
  ['The three commissions','direct',[
    p('merlin','Assigns Gawaine the hart, Tor the dog and knight, and Pellinore the lady and abductor.','said Merlin','camelot-wedding-hall'),
    p('arthur','Receives the advice to summon the three questers.','Also, sir','camelot-wedding-hall'),
  ],'The three are to be called and become explicitly present in the next cut. Conditional killing of the opposing knights is a commission, not an actual casualty.'],
  ['The three knights prepare','direct',[
    p('gawaine','Accepts the hart quest and arms as the first requester.','Sir Gawaine had the first request','camelot-wedding-hall'),
    p('tor','Takes the brachet commission and prepares his armour.','called all three','camelot-wedding-hall'),
    p('pellinore','Accepts the lady’s rescue quest and arms.','every each of them took his charge','camelot-wedding-hall'),
  ],'All three are actually summoned and accept. Their later routes separate; this is not evidence the three ride the same quest together.'],
]},{book:3,chapter:6,scenes:[
  ['Gawaine and his squire ride','summary',[
    p('gawaine','Rides swiftly on the hart quest.','Sir Gawaine rode more than a pace',null),
    p('gaheris','Accompanies his brother as serving squire.','Gaheris his brother',null),
  ],'Tor and Pellinore are on separate commissions and are not carried into this party. Gaheris is still a squire.'],
  ['The fighting brothers','direct',[
    p('gawaine','Rides between two fighting brothers and asks the cause.','Sir Gawaine and his brother rode betwixt them','gawaine-forest-brothers-meeting'),
    p('gaheris','Intervenes beside Gawaine between the mounted fighters.','his brother rode betwixt them','gawaine-forest-brothers-meeting'),
    p('sorlouse-forest','Fights his younger brother in the mounted dispute.','two knights fight on horseback','gawaine-forest-brothers-meeting'),
    p('brian-forest','Is the younger of the two same-parent brothers in the fight.','we two be two brethren','gawaine-forest-brothers-meeting'),
  ],'Later names identify the elder as Sorlouse and younger as Brian. They are not Balin and Balan, already dead, or any unqualified Briant automatically.'],
  ['The brothers’ account of the hart','direct',[
    p('sorlouse-forest','Explains the dispute over which brother should pursue the hart for honour.','said the elder','gawaine-forest-brothers-meeting'),
    p('gawaine','Hears the explanation of the brothers’ rivalry.','Sir, said the elder','gawaine-forest-brothers-meeting'),
    p('brian-forest','Remains the younger disputant described by his brother.','here my younger brother','gawaine-forest-brothers-meeting'),
  ],'The hart, brachet and hounds passed earlier; this report does not place them stationary beside the conversation. The report of the brachet may overlap the earlier hall sequence and should not generate a duplicate dog.'],
  ['Gawaine requires submission','direct',[
    p('gawaine','Threatens combat unless both brothers submit and go to Arthur.','said Sir Gawaine','gawaine-forest-brothers-meeting'),
    p('sorlouse-forest','Agrees to submit while exhausted and bleeding.','said the two brethren','gawaine-forest-brothers-meeting'),
    p('brian-forest','Joins the agreement and asks by whose authority to report.','We will agree to fulfil your will','gawaine-forest-brothers-meeting'),
  ],'Submission is accepted without a new fight. Their wounds are from their mutual combat, not blows delivered by Gawaine. Arthur is the future recipient, absent here.'],
  ['Sorlouse and Brian named','direct',[
    p('gawaine','Asks the brothers to identify themselves.','said Gawaine','gawaine-forest-brothers-meeting'),
    p('sorlouse-forest','Names himself as the elder Sorlouse of the Forest.','Sorlouse of the Forest','gawaine-forest-brothers-meeting'),
    p('brian-forest','Names himself as Brian of the Forest.','Brian of the Forest','gawaine-forest-brothers-meeting'),
  ],'The same two disputants acquire names, not additional arrivals. Neither name should be merged with a similarly spelled territorial knight without explicit evidence.'],
  ['The quests part','summary',[
    p('sorlouse-forest','Leaves toward Arthur’s court under the agreement.','went to the king’s court',null),
    p('brian-forest','Departs with his elder brother for the court.','they departed',null),
    p('gawaine','Continues the hart quest separately.','Sir Gawaine on his quest',null),
  ],'The two routes diverge. Court-directed departure is not a detailed arrival audience; Gaheris’s continuing travel is established again at the combat conclusion.'],
  ['The hart at the river','direct',[
    p('gawaine','Follows the hounds’ cry to a great river.','Gawaine followed the hart','gawaine-hart-river-near-bank'),
    ['wedding-white-hart','animal','Swims across the river ahead of the pursuer.','gawaine-hart-river-far-bank','the hart swam over'],
    ['wedding-sixty-black-hounds','animal','Is heard in the continuing chase.',null,'the cry of the hounds'],
  ],'The hound sound does not specify every animal’s current bank. The white brachet has a separate custody quest and is not automatically reattached to this pack.'],
  ['The challenge from the far bank','direct',[
    p('gawaine','Accepts the challenge rather than abandoning his quest.','said Sir Gawaine','gawaine-hart-river-near-bank'),
    p('allardin-isles','Challenges any pursuit from across the river.','a knight over the other side','gawaine-hart-river-far-bank'),
  ],'The two speak across the river before Gawaine crosses. The challenger’s name is disclosed below.'],
  ['The river crossed','direct',[
    p('gawaine','Makes his horse swim across the water.','made his horse to swim','gawaine-hart-river-far-bank'),
    ['gawaine-hart-quest-horse','animal','Carries Gawaine across the river by swimming.','gawaine-hart-river-far-bank','horse to swim over the water'],
  ],'No bridge or ford is supplied. Gaheris’s own crossing is omitted, not grounds to invent a boat or carry him on the same mount.'],
  ['The mounted encounter','direct',[
    p('gawaine','Unhorses the challenger and demands his surrender.','Sir Gawaine smote him off his horse','gawaine-hart-river-far-bank'),
    p('allardin-isles','Falls from his horse in the first encounter.','bade him yield him','gawaine-hart-river-far-bank'),
  ],'Unhorsing does not yet kill Allardin or prove his horse dead.'],
  ['The challenge on foot','direct',[
    p('allardin-isles','Refuses surrender and asks for a sword fight on foot.','said the knight','gawaine-hart-river-far-bank'),
    p('gawaine','Receives the request to dismount and continue.','alight afoot','gawaine-hart-river-far-bank'),
  ],'Gawaine’s mounted advantage is acknowledged, but the foot fight has not yet begun.'],
  ['Allardin names himself','direct',[
    p('gawaine','Asks his opponent’s name before the foot combat.','said Sir Gawaine','gawaine-hart-river-far-bank'),
    p('allardin-isles','Identifies himself as Allardin of the Isles.','Allardin of the Isles','gawaine-hart-river-far-bank'),
  ],'The name identifies the same challenger; no other Allardin arrives.'],
  ['The foot combat','direct',[
    p('gawaine','Kills Allardin with a sword blow through the helm to the brain.','Sir Gawaine smote him so hard','gawaine-hart-river-far-bank'),
    ['allardin-isles','body','Falls dead under Gawaine’s stroke.','gawaine-hart-river-far-bank','the knight fell down dead'],
    p('gaheris','Witnesses the killing and praises the young knight’s stroke.','said Gaheris','gawaine-hart-river-far-bank'),
  ],'Gaheris is explicitly present again despite the omitted crossing. Allardin’s death is actual, unlike his earlier unhorsing.'],
]},{book:3,chapter:7,scenes:[
  ['The hart chased toward the castle','summary',[
    p('gawaine','Follows the hart and releases greyhounds with Gaheris.','Gawaine and Gaheris rode','ablamar-castle-approach'),
    p('gaheris','Rides after the hart with his brother.','Gaheris rode more than a pace','ablamar-castle-approach'),
    ['wedding-white-hart','animal','Is chased into the castle.','ablamar-castle-chief-place','chased the hart into a castle'],
    ['gawaine-six-greyhounds','animal','Pursues the hart into the castle after release.','ablamar-castle-chief-place','three couple of greyhounds'],
  ],'Six greyhounds are newly specified; they are not silently equated with the sixty black hall hounds. The riders follow behind the leading animals.'],
  ['The hart in the castle’s chief place','direct',[
    ['wedding-white-hart','body','Is killed by the pursuing hounds in the castle.','ablamar-castle-chief-place','they slew the hart'],
    ['gawaine-six-greyhounds','animal','Kills the hart before the riders follow in.','ablamar-castle-chief-place','in the chief place of the castle'],
    p('gawaine','Follows the hounds into the castle after the kill.','Sir Gawaine and Gaheris followed','ablamar-castle-chief-place'),
    p('gaheris','Arrives behind the animals with Gawaine.','Gaheris followed after','ablamar-castle-chief-place'),
  ],'The animal antecedent and riders following distinguish the hounds’ kill from a sword blow personally delivered by Gawaine.'],
  ['The knight strikes the hounds','direct',[
    p('ablamar','Emerges with a drawn sword, kills two greyhounds and drives the others out.','came a knight out of a chamber','ablamar-castle-chief-place'),
    p('gawaine','Witnesses the two hounds being killed.','in the sight of Sir Gawaine','ablamar-castle-chief-place'),
    ['gawaine-two-slain-greyhounds','body','Lies killed by the hart’s owner.','ablamar-castle-chief-place','slew two of the greyhounds'],
    ['gawaine-four-surviving-greyhounds','animal','Is chased outside the castle by the sword-bearing knight.','ablamar-castle-outside','the remnant he chased'],
  ],'The knight is later named Ablamar. Two deaths from six leave four fleeing; the two bodies later carried to Arthur are not living remounts or the white brachet.'],
  ['The knight mourns the hart','direct',[
    p('ablamar','Returns and mourns the hart given him by his lady.','when he came again','ablamar-castle-chief-place'),
    ['wedding-white-hart','body','Remains dead as its owner laments it.','ablamar-castle-chief-place','O my white hart'],
  ],'His lady’s earlier gift is reported, not a current handoff. The threatened costly revenge is future.'],
  ['The knight arms himself','direct',[
    p('ablamar','Arms in his chamber and returns to face Gawaine.','he went into his chamber and armed him','ablamar-castle-chief-place'),
    p('gawaine','Meets the newly armoured challenger.','met he with Sir Gawaine','ablamar-castle-chief-place'),
  ],'He was previously sword-armed but now puts on full fighting equipment. No passage of a night or new knight is implied.'],
  ['The knights’ dispute','direct',[
    p('gawaine','Condemns killing his hounds and says the anger should have been directed at him.','said Sir Gawaine','ablamar-castle-chief-place'),
    p('ablamar','Admits revenge on the hounds and threatens it against Gawaine.','said the knight','ablamar-castle-chief-place'),
  ],'The hounds and hart have already been killed; their descriptions in the quarrel do not enact new animal deaths.'],
  ['The combat on foot','direct',[
    p('gawaine','Dismounts and exchanges damaging sword blows, bleeding heavily.','Sir Gawaine alit afoot','ablamar-castle-chief-place'),
    p('ablamar','Fights Gawaine on foot and suffers armour damage and bleeding.','blood ran down to their feet','ablamar-castle-chief-place'),
  ],'Both suffer unspecified wounds; no exact side or count can be supplied. Gaheris does not intervene in this duel.'],
  ['The knight asks mercy','direct',[
    p('gawaine','Knocks his opponent down and refuses mercy over the hounds.','Thou shalt die, said Sir Gawaine','ablamar-castle-chief-place'),
    p('ablamar','Yields, asks for life and offers amends.','he cried mercy, and yielded him','ablamar-castle-chief-place'),
  ],'Actual submission precedes the threatened execution. The knight remains alive and his offer is not an already paid sum.'],
  ['The helm unlaced','direct',[
    p('gawaine','Unlaces the yielded knight’s helm intending to behead him.','unlaced his helm','ablamar-castle-chief-place'),
    p('ablamar','Is unhelmed under Gawaine’s refused mercy.','to have stricken off his head','ablamar-castle-chief-place'),
  ],'The possessive helm belongs to the threatened opponent, as the intended beheading and next intervention make clear. The head has not yet been cut off.'],
  ['The lady interposes','direct',[
    p('gawaine','Accidentally strikes the intervening lady instead of the knight.','he smote off her head by misadventure','ablamar-castle-chief-place'),
    p('ablamar','Is covered by his lady and survives the intended stroke.','fell over him','ablamar-castle-chief-place'),
    ['ablamar-lady','body','Is beheaded after throwing herself over the yielded knight.','ablamar-castle-chief-place','his lady out of a chamber'],
  ],'The target error is explicit; so is Gawaine’s earlier intent to kill a yielded man. Do not convert the actual woman’s death into Ablamar’s death or a consensual sacrifice.'],
  ['Gaheris rebukes Gawaine','direct',[
    p('gaheris','Condemns the killing and refusal of mercy.','said Gaheris','ablamar-castle-chief-place'),
    p('gawaine','Receives his brother’s rebuke for the shameful act.','that shame shall never from you','ablamar-castle-chief-place'),
  ],'Gaheris is explicitly present again as witness, without claiming he fought the preceding duel. His rebuke is a moral judgment, not another injury.'],
  ['Gawaine offers mercy','direct',[
    p('gawaine','Offers belated mercy and orders the knight to report the adventure to Arthur.','Sir Gawaine was so stonied','ablamar-castle-chief-place'),
    p('ablamar','Rejects the value of mercy after losing his beloved.','said the knight','ablamar-castle-chief-place'),
  ],'Stonied here describes shock and bewilderment, not a new enchanted petrification. The knight’s indifference to life is not an actual self-killing.'],
  ['The journey to Arthur required','direct',[
    p('gawaine','Compels the defeated knight to carry the two dead greyhounds to court.','he made him to bear one greyhound','ablamar-castle-chief-place'),
    p('ablamar','Swears from fear of death and loads the hounds on his horse.','for dread of death he swore','ablamar-castle-chief-place'),
    ['gawaine-two-slain-greyhounds','body','Is loaded one before and one behind Ablamar for the court journey.','ablamar-castle-chief-place','one greyhound before him on his horse, and another behind him'],
  ],'These are the two hounds killed earlier, not newly slain dogs. The demanded journey and cargo differ from Gawaine’s later return with the dead lady.'],
  ['Ablamar names himself','direct',[
    p('gawaine','Asks the defeated knight’s name before they part.','said Sir Gawaine','ablamar-castle-chief-place'),
    p('ablamar','Identifies himself as Ablamar of the Marsh.','Ablamar of the Marsh','ablamar-castle-chief-place'),
  ],'The same hart owner acquires his explicit name; no new opponent arrives.'],
  ['Ablamar departs','summary',[
    p('ablamar','Leaves toward Camelot under the imposed oath.','he departed toward Camelot',null),
  ],'The wording gives a direction, not a detailed arrival before Arthur. The dead hounds remain his assigned cargo; no reported handoff is invented.'],
]},{book:3,chapter:8,scenes:[
  ['The proposed night lodging','direct',[
    p('gawaine','Plans to stay overnight and begins preparing to unarm.','Sir Gawaine went into the castle','ablamar-castle-lodging'),
    p('gaheris','Warns against unarming among possible enemies.','said Gaheris','ablamar-castle-lodging'),
  ],'The plan is interrupted before a peaceful night. Gawaine’s preceding wounds are not explicitly healed.'],
  ['The four knights’ attack','direct',[
    g('gawaine-four-rebuking-castle-knights','Assails Gawaine and condemns his killing and lack of mercy.','four knights well armed','ablamar-castle-lodging'),
    p('gawaine','Is nearly felled and fights in mortal danger.','nigh he fell to the earth','ablamar-castle-lodging'),
    p('gaheris','Strikes back in his brother’s defence and shares the danger.','Gaheris smote him again sore','ablamar-castle-lodging'),
  ],'Gaheris fights while still a squire. The four attackers are not automatically the same named knights encountered on another quest.'],
  ['Gawaine wounded in the arm','direct',[
    p('gawaine','Suffers a painful arrow wound through the arm.','through the arm','ablamar-castle-lodging'),
    p('gawaine-castle-arm-wounding-archer','Shoots Gawaine with a bow.','one with a bow, an archer','ablamar-castle-lodging'),
  ],'The archer is not securely identified as one of the four armed knights or a fifth named man. The arm’s side is not specified.'],
  ['The four ladies intervene','direct',[
    g('gawaine-four-interceding-castle-ladies','Pleads successfully for the brothers’ lives.','four fair ladies','ablamar-castle-lodging'),
    g('gawaine-four-rebuking-castle-knights','Spare both brothers but require submission as prisoners.','made them to yield them as prisoners','ablamar-castle-lodging'),
    p('gawaine','Is spared through the women’s intercession and becomes a prisoner.','gave Sir Gawaine and Gaheris their lives','ablamar-castle-lodging'),
    p('gaheris','Shares the conditional mercy and captivity.','Sir Gawaine and Gaheris','ablamar-castle-lodging'),
  ],'The chapter heading’s overcome must not reverse the narrative outcome: the brothers are the defeated prisoners, spared by request. No execution takes place.'],
  ['The two prisoners','direct',[
    p('gawaine','Laments severe arm pain and fears permanent maiming.','mine arm grieveth me sore','ablamar-castle-prisoner-lodging'),
    p('gaheris','Shares the prisoners’ grief.','Gawaine and Gaheris made great dole','ablamar-castle-prisoner-lodging'),
  ],'Likely maiming is his fear, not an explicit permanent disability or healed wound. No separate dungeon architecture is supplied.'],
  ['The morning visitor','direct',[
    p('gawaine-interceding-lady-spokeswoman','Visits in the morning and asks whether Gawaine is Arthur’s kin.','one of the four ladies','ablamar-castle-prisoner-lodging'),
    p('gawaine','Admits kinship after complaining of his condition.','said Sir Gawaine','ablamar-castle-prisoner-lodging'),
  ],'The woman is one member of the existing four-lady group, not an additional fifth. Gaheris is not expressly in the morning interview.'],
  ['Gawaine identifies himself','direct',[
    p('gawaine','Names himself and identifies his parents and kinship to Arthur.','My name is Gawaine','ablamar-castle-prisoner-lodging'),
    p('gawaine-interceding-lady-spokeswoman','Promises to seek safe-conduct because he is Arthur’s nephew.','said the lady','ablamar-castle-prisoner-lodging'),
  ],'She learns his name here. Lot and Margawse are mentioned parents, not physically attending the captivity.'],
  ['The lady speaks for release','direct',[
    p('gawaine-interceding-lady-spokeswoman','Leaves Gawaine and tells his captors his identity.','she departed and told the four knights','ablamar-castle-captors-meeting'),
    g('gawaine-four-rebuking-castle-knights','Learns the prisoner is Arthur’s nephew.','the four knights','ablamar-castle-captors-meeting'),
  ],'Gawaine remains absent from this mediation report until the next handoff. The conversation does not itself perform the release.'],
  ['The hart’s head delivered','direct',[
    g('gawaine-four-rebuking-castle-knights','Gives Gawaine the hart’s head for his quest.','they gave him the hart’s head','ablamar-castle-prisoner-lodging'),
    p('gawaine','Receives the head as the recovered quest object.','because it was in his quest','ablamar-castle-prisoner-lodging'),
  ],'The animal is already dead; this is a body-part custody handoff, not a second killing or live hart capture. Exact room is unstated within the captivity setting.'],
  ['The condition of release','direct',[
    g('gawaine-four-rebuking-castle-knights','Releases Gawaine on condition that he carry the dead lady.','they delivered Sir Gawaine','ablamar-castle-release'),
    p('gawaine','Accepts release with the woman’s head hung at his neck and body across the horse.','the head of her was hanged about his neck','ablamar-castle-release'),
    ['ablamar-lady','body','Is placed with Gawaine for the return as head and trunk.','ablamar-castle-release','the whole body of her lay before him'],
  ],'The corpse belongs to the woman he accidentally beheaded. Gaheris’s precise release is omitted; do not invent a second bargain. This conditional humiliation does not heal Gawaine’s arm.'],
  ['The return with the dead lady','summary',[
    p('gawaine','Rides back to Camelot with the required body.','rode he forth unto Camelot','camelot-wedding-court'),
  ],'The next cut confirms arrival. The corpse remains his assigned cargo with no intervening disposal; Gaheris is not explicitly reintroduced at the court report.'],
  ['Gawaine recounts his quest','direct',[
    p('gawaine','Returns and is required to tell all, including his refusal of mercy and killing.','Sir Gawaine should be sworn','camelot-wedding-court'),
    p('merlin','Asks that the quester swear to disclose the whole adventure.','Merlin desired of King Arthur','camelot-wedding-court'),
    p('arthur','Is displeased at the lady’s killing.','the king and the queen','camelot-wedding-court'),
    p('guenever','Shares the displeasure at Gawaine’s conduct.','the queen were greatly displeased','camelot-wedding-court'),
  ],'This report supplies the court’s knowledge after the forest events, not beforehand. The dead lady is its subject; no new killing is staged here.'],
  ['The ladies’ judgement','direct',[
    p('guenever','Orders a panel of ladies to judge Gawaine.','by ordinance of the queen','camelot-wedding-court'),
    g('gawaine-ladies-judging-panel','Requires service to women, courtesy and mercy.','a quest of ladies','camelot-wedding-court'),
    p('gawaine','Receives the lifelong obligations imposed by the panel.','they judged him','camelot-wedding-court'),
  ],'The panel need not be the same four women who spared him at the castle. The lifelong rule is a present obligation, not proof he always obeys it later.'],
  ['Gawaine’s oath','direct',[
    p('gawaine','Swears on the four Evangelists to the rule concerning women and their quarrels.','Gawaine sworn upon the four Evangelists','camelot-wedding-court'),
  ],'The Evangelists here denotes the oath’s sacred text, not four physically present biblical people. The stated exception for opposed lady-sponsored quarrels remains part of the oath.'],
]},{book:3,chapter:9,scenes:[
  ['Tor’s pursuit begins','summary',[
    p('tor','Mounts and pursues the knight carrying the brachet.','Sir Tor was ready',null),
  ],'Narrative returns to Tor’s parallel departure. Do not force this after the completion of every day in Gawaine’s quest merely because it is read later.'],
  ['The dwarf and his staff','direct',[
    p('tor','Meets the dwarf and asks why his horse was struck.','said Sir Tor','tor-first-pavilions-road'),
    p('tor-pavilion-dwarf','Hits the horse and forbids passage without jousting.','a dwarf suddenly','tor-first-pavilions-road'),
    ['tor-brachet-quest-horse','animal','Rears or moves back a spear-length after the head blow.','tor-first-pavilions-road','smote his horse on the head'],
  ],'No fatal horse injury is stated. This dwarf is not the earlier mourner at Lanceor’s grave. Tor’s mount is not automatically the lean mare of his court arrival after new equipment and knighting.'],
  ['The first pair of pavilions','direct',[
    p('tor','Sees two pavilions with shields and spears and protests the delay.','Tor ware where two pavilions','tor-first-pavilions-road'),
    p('tor-pavilion-dwarf','Hears Tor’s refusal to abandon his urgent quest.',{from:'The dwarf and his staff',text:'thou shalt not pass this way',reason:'Tor immediately answers the dwarf’s obstruction while seeing the indicated pavilions.'},'tor-first-pavilions-road'),
  ],'Visible equipment does not yet establish two men standing outside the tents. The next horn summons one of them.'],
  ['The dwarf’s horn','direct',[
    p('tor-pavilion-dwarf','Insists on blocking passage and blows his horn.','he blew his horn','tor-first-pavilions-road'),
    p('tor','Receives the renewed refusal before the summoned challenge.','Thou shalt not pass','tor-first-pavilions-road'),
  ],'This horn’s actual blower is explicit, unlike the mysterious earlier island warning blast.'],
  ['The first pavilion knight','direct',[
    p('tor','Unhorses the first challenger and accepts his surrender.','Tor bare him from his horse','tor-first-pavilions-road'),
    p('tor-first-pavilion-knight','Yields and warns that his fellow will also fight.','the knight yielded him to his mercy','tor-first-pavilions-road'),
  ],'The later names are given without securely ordering Felot versus Petipase. Keep provisional first/second roles pending explicit alias resolution, rather than arbitrary name assignment.'],
  ['The second pavilion knight','direct',[
    p('tor','Pierces the second knight’s shield and side without killing him.','Sir Tor smote him through the shield','tor-first-pavilions-road'),
    p('tor-second-pavilion-knight','Breaks his spear and suffers a nonfatal penetrating wound.','the stroke slew him not','tor-first-pavilions-road'),
  ],'Nondeath is explicit. The coost is the side, with no left/right specified; blood loss and later activity must retain the injury.'],
  ['The second knight yields','direct',[
    p('tor','Dismounts, strikes the helm and grants mercy on submission to Arthur.','Sir Tor alit','tor-first-pavilions-road'),
    p('tor-second-pavilion-knight','Yields and asks by whose title to report at court.','the knight yielded him','tor-first-pavilions-road'),
    p('tor-first-pavilion-knight','Is included in the instruction that both surrender to Arthur.','thou and thy fellow','tor-first-pavilions-road'),
  ],'The previously surrendered fellow is addressed as part of the two-prisoner instruction and named in the next exchange, not an absent ally in a distant location.'],
  ['Felot and Petipase named','direct',[
    p('tor','Asks both defeated knights for their names.','said Sir Tor','tor-first-pavilions-road'),
    p('felot-langduk','Names himself as Felot of Langduk.','Sir Felot of Langduk','tor-first-pavilions-road'),
    p('petipase-winchelsea','Names himself as Petipase of Winchelsea.','Sir Petipase of Winchelsea','tor-first-pavilions-road'),
  ],'These two are the earlier first and second challengers, but the mapping of name to combat wound is not explicit. Canonical review must preserve that uncertainty instead of assigning one arbitrarily.'],
  ['The two sent to Arthur','direct',[
    p('tor','Dismisses both defeated knights toward Arthur.','said Sir Tor','tor-first-pavilions-road'),
    p('felot-langduk','Receives the instruction to go on.','Now go ye forth','tor-first-pavilions-road'),
    p('petipase-winchelsea','Is sent with his fellow under the surrender agreement.','God speed you and me','tor-first-pavilions-road'),
  ],'The command gives departure intent without a completed arrival audience. Neither knight is killed for yielding.'],
  ['The dwarf asks to serve Tor','direct',[
    p('tor-pavilion-dwarf','Requests service with Tor and offers to locate the brachet’s taker.','said the dwarf','tor-first-pavilions-road'),
    p('tor','Accepts the dwarf and directs him to take a horse.','said Sir Tor','tor-first-pavilions-road'),
  ],'The former obstructer becomes a guide; this is one person changing allegiance, not a new servant. Recreant is his judgment of the defeated knights.'],
  ['The pavilions by the priory','summary',[
    p('tor','Rides through the forest with his new guide to the priory-side tents.','they rode throughout a forest','tor-priory-pavilions'),
    p('tor-pavilion-dwarf','Leads or accompanies Tor to the two shielded pavilions.','they were ware of two pavilions','tor-priory-pavilions'),
  ],'A new pair of tents has white and red shields. Do not automatically reuse the surrendered first pair of knights or treat the priory as their original location.'],
]},{book:3,chapter:10,scenes:[
  ['Tor dismounts by the pavilions','direct',[
    p('tor','Dismounts and hands his glaive to the dwarf.','Sir Tor alit','tor-priory-pavilions'),
    p('tor-pavilion-dwarf','Receives Tor’s glaive while he enters the tents.','took the dwarf his glaive','tor-priory-pavilions'),
  ],'The servant is the newly recruited guide. This is an equipment handoff, not the dwarf attacking Tor with his own weapon.'],
  ['The three sleeping maidens','direct',[
    p('tor','Enters the white pavilion and sees three sleeping women.','he came to the white pavilion','tor-priory-white-pavilion'),
    g('tor-priory-three-sleeping-maidens','Sleeps together on a pallet.','three damosels lie in it','tor-priory-white-pavilion'),
  ],'No maiden is named or awakened in this cut. The dwarf stays outside the focused search rather than automatically following inside.'],
  ['The lady and the barking brachet','direct',[
    p('tor','Finds the lady and dog in the other pavilion.','he went to the other pavilion','tor-priory-other-pavilion'),
    p('tor-priory-brachet-keeping-lady','Wakes and goes outside with her maidens.','the lady yede out of the pavilion','tor-priory-pavilions'),
    g('tor-priory-three-sleeping-maidens','Goes outside with the lady after the barking.','all her damosels','tor-priory-pavilions'),
    ['wedding-white-brachet','animal','Barks at the sleeping lady.','tor-priory-other-pavilion','the white brachet that bayed at her fast'],
  ],'The brachet is present after an unreported handoff from its court taker to this lady. Do not invent their prior route or identify this woman as the abducted claimant without evidence.'],
  ['The brachet given to the dwarf','direct',[
    p('tor','Takes the dog by force and hands it to his guide.','he took her by force','tor-priory-pavilions'),
    p('tor-pavilion-dwarf','Receives the captured brachet from Tor.','took her to the dwarf','tor-priory-pavilions'),
    ['wedding-white-brachet','animal','Passes into the dwarf’s custody.','tor-priory-pavilions','Sir Tor espied the white brachet'],
  ],'The feminine her refers to the dog, not an abduction of the pavilion lady. The taking itself is explicitly forceful.'],
  ['The lady protests','direct',[
    p('tor-priory-brachet-keeping-lady','Claims the brachet and warns Tor he will be challenged.','said the lady','tor-priory-pavilions'),
    p('tor','Defends the taking as his court quest and accepts the coming risk.','said Sir Tor','tor-priory-pavilions'),
  ],'Conflicting ownership assertions are preserved; the quest does not establish every prior transfer as rightful. The threatened meeting has not yet occurred.'],
  ['Tor rides toward Camelot','summary',[
    p('tor','Mounts and rides toward Camelot but stops short as night approaches.','way toward Camelot',null),
  ],'Toward is not arrival. The dwarf’s continued travel is explicit in the ensuing lodging exchange.'],
  ['The dwarf proposes a hermitage','direct',[
    p('tor','Asks his guide where they can lodge.','said Tor',null),
    p('tor-pavilion-dwarf','Suggests the nearby hermitage as the only lodging he knows.','said the dwarf',null),
  ],'The hermit has not yet appeared, and no named village or road coordinate is given.'],
  ['Lodging at the hermitage','summary',[
    p('tor','Reaches the hermitage and has a poor supper.','they came to the hermitage','tor-priory-road-hermitage'),
    p('tor-pavilion-dwarf','Shares the lodging and hard meal.','took lodging','tor-priory-road-hermitage'),
    ['tor-hermitage-travelling-horses','animal','Receives grass, oats and bread at the lodging.','tor-priory-road-hermitage','for their horses'],
  ],'Plural horses confirms the guide obtained a mount after Tor’s earlier instruction. No named stable servant is provided.'],
  ['The hermitage morning','direct',[
    p('tor','Hears mass and asks the hermit to pray for him before leaving.','Sir Tor prayed the hermit','tor-priory-road-hermitage'),
    p('tor-pavilion-dwarf','Shares the overnight rest and morning observance.','they rested them all night','tor-priory-road-hermitage'),
    p('tor-priory-road-hermit','Promises to pray for the departing knight.','He said he would','tor-priory-road-hermitage'),
  ],'The local hermit is explicit now. The text does not name him or equate him with Arthur’s healer, Perin’s burial helper or a later religious host.'],
  ['The road toward Camelot','summary',[
    p('tor','Rides toward Camelot for a long while after the lodging.','rode towards Camelot',null),
    p('tor-pavilion-dwarf','Continues the shared mounted journey.','mounted upon horseback',null),
  ],'The next plural they confirms the travelling pair. The dog remains in the dwarf’s assigned custody with no contrary handoff, but no distinct animal action is described here.'],
  ['The pursuing knight','direct',[
    p('tor','Turns to inspect the armed pursuer demanding the dog.','Sir Tor returned again','tor-abelleus-road-encounter'),
    p('abelleus','Catches up and demands the brachet taken from his lady.','a knight call loud','tor-abelleus-road-encounter'),
    p('tor-pavilion-dwarf','Hears the pursuer’s demand while travelling with Tor.','they heard a knight call loud','tor-abelleus-road-encounter'),
  ],'The next refusal names Abelleus. III.11 later identifies him as the court’s dog-taker; retain that alias linkage separately from the uncertain lady identities.'],
  ['The mounted collision','direct',[
    p('tor','Meets the fierce charge and falls with his mount.','smote both horse and man to the earth','tor-abelleus-road-encounter'),
    p('abelleus','Charges Tor fiercely in the spear encounter.','the other came fiercely upon him','tor-abelleus-road-encounter'),
  ],'The following both arising may compress a mutual fall, but this clause does not securely assign a second unhorsing or an actual horse death.'],
  ['The fight on foot','direct',[
    p('tor','Rises and trades sword blows, suffering many wounds and exhaustion.','both they had many wounds','tor-abelleus-road-encounter'),
    p('abelleus','Fights on foot with damaged shield, helm and mail and heavy bleeding.','passing weary','tor-abelleus-road-encounter'),
  ],'Both are explicitly fighting on foot; the unspecific wounds should not acquire invented sides or limb amputations. The lion comparison is figurative.'],
  ['Tor presses the weary knight','direct',[
    p('tor','Intensifies his blows, drives the weakening opponent down and demands surrender.','Sir Tor espied that the other knight fainted','tor-abelleus-road-encounter'),
    p('abelleus','Weakens under Tor’s doubled strokes and is forced to ground.','garte him go to the earth','tor-abelleus-road-encounter'),
  ],'Fainting describes weakening here; the knight remains able to refuse the demand. He is not yet dead.'],
  ['Abelleus’s refusal','direct',[
    p('abelleus','Refuses to yield unless the dog is restored.','said Abelleus','tor-abelleus-road-encounter'),
    p('tor','Refuses to give up the brachet because of his commission.','said Sir Tor','tor-abelleus-road-encounter'),
  ],'No surrender is accepted yet. The later unconditional plea comes after another woman’s head demand and must remain distinct.'],
]},{book:3,chapter:11,scenes:[
  ['The maiden riding up','direct',[
    p('abelleus-vengeance-lady','Rides up and asks Tor to promise her a gift.','a damosel riding on a palfrey','tor-abelleus-road-encounter'),
    p('tor','Promises a gift before learning what she will demand.','said Tor','tor-abelleus-road-encounter'),
  ],'This is a new woman, not automatically the pavilion lady or abducted claimant. Abelleus is the defeated opponent nearby but is not separately named as listener in this first request.'],
  ['The requested gift','direct',[
    p('abelleus-vengeance-lady','Demands Abelleus’s head and accuses him of murder.','the head of the false knight Abelleus','tor-abelleus-road-encounter'),
    p('tor','Regrets the promise and asks whether amends could suffice.','said Sir Tor','tor-abelleus-road-encounter'),
  ],'The accusation is her claim, not a new murder witnessed here. Tor initially resists fulfilling the lethal demand.'],
  ['The maiden’s account of her brother','direct',[
    p('abelleus-vengeance-lady','Reports Abelleus beheaded her brother despite her plea and demands the promised gift.','he slew mine own brother','tor-abelleus-road-encounter'),
    p('tor','Receives the account and threat of shame for refusing his promise.','I require thee','tor-abelleus-road-encounter'),
  ],'The past brother and half-hour plea are reported, not reenacted. The story does not specify his name or prove he is any earlier named casualty.'],
  ['Abelleus asks mercy','direct',[
    p('abelleus','Now yields unconditionally and asks for mercy in fear.','yielded him and asked mercy','tor-abelleus-road-encounter'),
    p('tor','Refuses, citing his promise and the earlier conditional refusal to yield.','said Sir Tor','tor-abelleus-road-encounter'),
  ],'This actual plea precedes the execution. Do not erase it to force consistency with Merlin’s later praise of Tor as never outrageous.'],
  ['Abelleus flees','direct',[
    p('abelleus','Removes his helm, rises and tries to flee.','he arose and fled',null),
  ],'He remains alive in flight. The final endpoint of the attempted escape is not a named safe refuge.'],
  ['Tor follows Abelleus','direct',[
    p('tor','Pursues the fleeing man and beheads him.','Sir Tor after him','tor-abelleus-road-encounter'),
    ['abelleus','body','Is killed by Tor’s beheading after asking mercy.','tor-abelleus-road-encounter','smote off his head quite'],
  ],'Actual killing follows surrender refusal and flight; no fresh reciprocal duel is narrated. The head’s separate delivery to the requesting lady is not explicitly described.'],
  ['The maiden offers lodging','direct',[
    p('abelleus-vengeance-lady','Offers nearby lodging as night approaches.','said the damosel','tor-abelleus-road-encounter'),
    p('tor','Accepts because he and his horse have fared poorly.','said Sir Tor','tor-abelleus-road-encounter'),
  ],'The offer does not itself heal his combat wounds or show arrival at her house. The dwarf’s whereabouts after the duel are not explicitly supplied.'],
  ['The maiden’s house','summary',[
    p('tor','Rides with the woman to her home and receives hospitality.','he rode with her','abelleus-vengeance-lady-house'),
    p('abelleus-vengeance-lady','Hosts Tor after the road encounter.','good cheer with her','abelleus-vengeance-lady-house'),
  ],'She has an established home, not an assumed roadside pavilion. No named household or modern address is supplied.'],
  ['The old knight’s hospitality','direct',[
    p('abelleus-vengeance-lady-husband','Welcomes Tor and cares for him and his horse.','old knight to her husband','abelleus-vengeance-lady-house'),
    p('tor','Receives rest and good treatment from the woman’s husband.','well eased both his horse and him','abelleus-vengeance-lady-house'),
  ],'Her marriage is explicit. Hospitality is not necessarily a complete medical cure of Tor’s many wounds.'],
  ['The morning leave-taking','direct',[
    p('tor','Hears mass, breakfasts and reveals his name before departure.','my name is Sir Tor','abelleus-vengeance-lady-house'),
    p('abelleus-vengeance-lady','Asks his name and offers future lodging.','said the lady and her husband','abelleus-vengeance-lady-house'),
    p('abelleus-vengeance-lady-husband','Joins his wife’s continuing offer of hospitality.','the lady and her husband','abelleus-vengeance-lady-house'),
  ],'Tor identifies Abelleus as the knight who took the court’s brachet. This supports the anonymous dog-taker alias, not an identity merger of all women associated with the dog.'],
  ['Tor’s return by noon','summary',[
    p('tor','Returns to Camelot on the third day by noon.','came to Camelot on the third day by noon','camelot-wedding-court'),
    p('arthur','Welcomes Tor’s return with joy.','the king and the queen','camelot-wedding-court'),
    p('guenever','Shares the court’s pleasure at Tor’s return.','the queen and all the court','camelot-wedding-court'),
    g('camelot-tor-return-court','Celebrates the quester’s arrival.','all the court was passing fain','camelot-wedding-court'),
  ],'The day count belongs to Tor’s quest sequence; it need not be a calendar reconciliation with Gawaine’s parallel narrated adventures. No explicit dwarf or dog delivery occurs in this sentence.'],
  ['The earlier equipment recalled','report',[],
    'Retrospective backfill: Pellinore gave Tor an old courser and Arthur gave armour and a sword before the quest. This explains why the quest mount need not be the lean mare, but does not deliver the equipment a second time now.'],
  ['Tor recounts his quest','direct',[
    p('tor','Swears and recounts the adventures with proofs of his deeds.','he told and made proofs','camelot-wedding-court'),
    p('arthur','Requires the sworn account and rejoices at it.','the king and the queen','camelot-wedding-court'),
    p('guenever','Joins the requirement and welcome of the account.','the queen by Merlin’s advice','camelot-wedding-court'),
    p('merlin','Advises the sworn disclosure.','by Merlin’s advice','camelot-wedding-court'),
  ],'The source leaves the precise form of proofs unstated; do not invent a severed head presentation or explicit return of the dog beyond the actual custody statements.'],
  ['Merlin speaks of Tor','direct',[
    p('merlin','Predicts greater prowess and praises Tor’s gentleness and fidelity to promises.','said Merlin','camelot-wedding-court'),
  ],'Never shall outrage is Merlin’s forecast, not a reason to remove the preceding refusal of mercy and killing. His prediction should remain attributed rather than an immutable moral state.'],
  ['The grant of lands','direct',[
    p('arthur','Grants Tor an earldom prompted by Merlin’s praise.','King Arthur gave him an earldom','camelot-wedding-court'),
    p('tor','Receives the grant of lands.','gave him an earldom of lands','camelot-wedding-court'),
  ],'An actual reward occurs but the earldom has no name, boundaries or mapped capital in this passage. This is not a new knighting or explicit Round Table admission.'],
]},{book:3,chapter:12,scenes:[
  ['Pellinore’s quest begins','summary',[
    p('pellinore','Arms and rides after the abducted lady and knight.','King Pellinore armed him',null),
  ],'Narrative resumes his parallel wedding commission. This departure is not forced to take place after Tor has already returned in chronological time.'],
  ['The maiden and wounded knight by the well','direct',[
    p('pellinore','Sees and greets a woman holding a wounded knight.','Pellinore saluted her','pellinore-valley-well'),
    p('pellinore-well-maiden','Sits by the well supporting the wounded man.','a damosel sit by a well','pellinore-valley-well'),
    p('pellinore-well-wounded-knight','Lies wounded in the woman’s arms.','a wounded knight in her arms','pellinore-valley-well'),
  ],'Their names and relationship are not disclosed here. They are distinct from the already dead Colombe and Lanceor or Garnish’s garden victims.'],
  ['The appeal to Pellinore','direct',[
    p('pellinore-well-maiden','Cries repeatedly for Pellinore’s help.','Help me, knight','pellinore-valley-well'),
    p('pellinore','Refuses to stop because he is intent on his quest.','he would not tarry',null),
  ],'The refusal is actual, without assuming he recognizes the woman. Her repeated hundred cries is source emphasis, not a precisely timed recording. The wounded man is not newly struck in this cut.'],
  ['The maiden’s unanswered appeal','direct',[
    p('pellinore-well-maiden','Prays that Pellinore will experience equal need before his death.','she prayed unto God','pellinore-valley-well'),
  ],'The prayer is not a current death curse fulfilled on the road or proof divine assent. Pellinore has ridden on.'],
  ['The deaths by the well','summary',[
    ['pellinore-well-wounded-knight','body','Dies from his existing wound by the well.','pellinore-valley-well','the knight there died'],
    ['pellinore-well-maiden','body','Kills herself with the dead knight’s sword in grief.','pellinore-valley-well','the lady for pure sorrow slew herself'],
  ],'Both deaths are narrated after Pellinore’s departure; he does not witness them now. His refusal and their deaths remain connected without making him the literal sword-wielding killer.'],
  ['The labourer on the road','direct',[
    p('pellinore','Asks a labourer for news of the abducted lady.','said Pellinore','pellinore-valley-road'),
    p('pellinore-valley-labourer','Reports two knights fighting while squires keep the lady at pavilions.','said the man','pellinore-valley-road'),
  ],'The fighting men, woman and squires are reported further ahead. Conflicting force and cousin claims are recounted, not resolved as ownership rights over her.'],
  ['The pavilions in the valley','direct',[
    p('pellinore','Rides fast and sees the two knights fighting by the tents.','he had a sight','pellinore-rescue-valley-pavilions'),
    p('hontzlake','Fights the woman’s claimed cousin.','the two knights fighting','pellinore-rescue-valley-duel'),
    p('pellinore-rescued-lady-cousin','Combats the abductor in the valley.','two knights fighting','pellinore-rescue-valley-duel'),
  ],'Hontzlake’s name follows below. The two are visible in a separate fighting area, not in the pavilion with the lady.'],
  ['The lady and the two squires','direct',[
    p('pellinore','Finds his quest’s lady and demands her return to Arthur.','said King Pellinore','pellinore-rescue-valley-pavilions'),
    p('wedding-brachet-claiming-lady','Waits with two squires while the knights fight.','the lady that was his quest','pellinore-rescue-valley-pavilions'),
    g('pellinore-rescue-two-squires','Tells Pellinore to settle with the duelling knights.','the two squires that were with her','pellinore-rescue-valley-pavilions'),
  ],'His quest identifies the abducted wedding-hall claimant, not Tor’s pavilion lady. The squires’ at your pleasure language is their statement and does not establish the woman’s consent to every proposed escort.'],
  ['Pellinore parts the two knights','direct',[
    p('pellinore','Rides between the opponents and asks their quarrel.','he rode betwixt them','pellinore-rescue-valley-duel'),
    p('pellinore-rescued-lady-cousin','Claims the woman as his aunt’s daughter and says she protested abduction.','mine aunt’s daughter','pellinore-rescue-valley-duel'),
    p('hontzlake','Is separated from the cousin during their fight.','departed them','pellinore-rescue-valley-duel'),
  ],'The asserted cousin relation and her unwillingness are reported by one combatant. The woman remains at the pavilion, not silently moved into their duel.'],
  ['Hontzlake’s claim','direct',[
    p('hontzlake','Names himself and claims he won the woman by prowess at court.','Hontzlake of Wentland','pellinore-rescue-valley-duel'),
    p('pellinore','Hears the abductor’s account.',{from:'Pellinore parts the two knights',text:'asked them the causes why that they fought',reason:'Hontzlake is the second combatant answering Pellinore’s immediate question.'},'pellinore-rescue-valley-duel'),
  ],'The narrator’s earlier forceful hall abduction and Pellinore’s next reply contradict the claimed fair winning; preserve the claim as his speech.'],
  ['Pellinore states his charge','direct',[
    p('pellinore','Rejects the prowess claim and offers to defend his duty against either man.','said King Pellinore','pellinore-rescue-valley-duel'),
    p('hontzlake','Joins the challenge to assail Pellinore.','said the knights','pellinore-rescue-valley-duel'),
    p('pellinore-rescued-lady-cousin','Also agrees to fight Pellinore over the contested escort.','we shall assail you','pellinore-rescue-valley-duel'),
  ],'Arthur is absent commissioner and the lady is still at the tents. Pellinore’s promise to die before failing is conditional, not an actual fatal wound.'],
  ['Hontzlake strikes the horse','direct',[
    p('hontzlake','Runs Pellinore’s horse through with his sword.','Sir Hontzlake rove his horse','pellinore-rescue-valley-duel'),
    p('pellinore','Has his mount fatally struck while trying to turn away.','would have put his horse from them','pellinore-rescue-valley-duel'),
    ['pellinore-wedding-quest-horse','animal','Is pierced through by Hontzlake.','pellinore-rescue-valley-duel','his horse through with a sword'],
  ],'The next cut explicitly confirms the horse is dead. This is not an ordinary dismount or the mount he took from Arthur long before by assumed continuous identity.'],
  ['Pellinore dismounts','direct',[
    p('pellinore','Leaves his dead horse and prepares a retaliatory sword blow.','his horse was slain','pellinore-rescue-valley-duel'),
    p('hontzlake','Is warned to guard his head against the retaliation.','Knight, keep well thy head','pellinore-rescue-valley-duel'),
    ['pellinore-wedding-quest-horse','body','Lies slain after Hontzlake’s thrust.','pellinore-rescue-valley-duel','horse was slain'],
  ],'Pellinore is alive and fighting on foot. Neither the cousin nor the lady is said to strike or revive the horse.'],
  ['Pellinore’s stroke at Hontzlake','direct',[
    p('pellinore','Splits Hontzlake’s head to the chin with one blow.','King Pellinore gave him such a stroke','pellinore-rescue-valley-duel'),
    ['hontzlake','body','Falls dead from Pellinore’s stroke through the helm.','pellinore-rescue-valley-duel','he fell to the earth dead'],
  ],'The abductor’s actual death is explicit. The cousin survives this cut; no shared fate is inferred merely because both challenged Pellinore.'],
]},{book:3,chapter:13,scenes:[
  ['The surviving knight yields','direct',[
    p('pellinore','Turns to the surviving wounded cousin and promises the lady no harm.','said Pellinore','pellinore-rescue-valley-duel'),
    p('pellinore-rescued-lady-cousin','Declines combat and entrusts his cousin to Pellinore with a request for her safety.','kneeled down','pellinore-rescue-valley-duel'),
  ],'The surviving knight is already sore wounded from his earlier fight, not killed or healed by yielding. The lady remains at the nearby tents.'],
  ['The offer of a horse and lodging','direct',[
    p('pellinore','Proposes taking Hontzlake’s horse but accepts lodging and a better offered mount.','said Pellinore','pellinore-rescue-valley-duel'),
    p('pellinore-rescued-lady-cousin','Offers a horse if Pellinore stays for the night.','said the knight','pellinore-rescue-valley-duel'),
  ],'The proposed seizure of Hontzlake’s mount is superseded by the offer. Actual provision comes in the morning, not here.'],
  ['The night’s hospitality','summary',[
    p('pellinore','Receives wine, good food and a restful night with the cousin.','merry rest that night','meliot-valley-lodging'),
    p('pellinore-rescued-lady-cousin','Hosts the guest overnight.','with him right good cheer','meliot-valley-lodging'),
  ],'The location is an unnamed lodging in the valley, not a fabricated castle with mapped floors. The lady is not independently described at the meal.'],
  ['The morning and the bay courser','direct',[
    p('pellinore','Hears mass, dines and receives a bay courser saddled with his own saddle.','King Pellinore’s saddle set upon him','meliot-valley-lodging'),
    ['pellinore-bay-rescue-courser','animal','Is brought as the promised living replacement mount.','meliot-valley-lodging','a fair bay courser'],
  ],'Actual mount delivery replaces the horse Hontzlake killed; the dead animal is not revived. No individual stable worker is supplied.'],
  ['Pellinore names himself','direct',[
    p('pellinore','Names himself as king of the Isles and Round Table knight.','my name is King Pellinore','meliot-valley-lodging'),
    p('pellinore-rescued-lady-cousin','Welcomes learning his cousin’s escort is a noble king.','said the knight','meliot-valley-lodging'),
  ],'The host learns the name now; his prior trust was in a powerful unknown rescuer. The stated table membership follows Pellinore’s earlier public seating.'],
  ['Meliot, Nimue and Brian named','direct',[
    p('pellinore','Asks his host’s name and invites both sworn brothers to court.','said Pellinore','meliot-valley-lodging'),
    p('pellinore-rescued-lady-cousin','Names himself Meliot of Logurs and his cousin Nimue.','my name is Sir Meliot of Logurs','meliot-valley-lodging'),
  ],'The rescued wedding-hall claimant is explicitly Nimue: preserve that reveal on her existing identity rather than creating another woman. Brian of the Isles is described as the knight of the other pavilion, not physically joining this conversation. Meliot/Logurs/Logris and later names require canonical variant mapping; he is not Melot de la Roche.'],
  ['The departure toward Camelot','summary',[
    p('pellinore','Departs with Nimue for the return to Camelot.','he departed with the lady',null),
    p('wedding-brachet-claiming-lady','Leaves with Pellinore, now identified as Nimue.','with the lady',null),
  ],'Brought her to Camelot anticipates the completed journey; the next cuts resume its intervening valley accident. Do not place them at court before that injury and overnight stop.'],
  ['The fall among the stones','direct',[
    p('wedding-brachet-claiming-lady','Falls when her horse stumbles, badly bruising or dislocating her arm.','mine arm is out of lythe','nimue-stony-return-valley'),
    p('pellinore','Agrees to rest after Nimue’s painful fall.','said King Pellinore','nimue-stony-return-valley'),
    ['nimue-stumbling-return-horse','animal','Stumbles among the valley stones and throws its rider.','nimue-stony-return-valley','the lady’s horse stumbled'],
  ],'The arm’s side is not given and nearly swooning is not death. Her returning horse is not necessarily her original white court palfrey, whose intervening recovery is unreported.'],
  ['The rest beneath the tree','direct',[
    p('pellinore','Dismounts beneath a tree and sleeps until near night.','slept till it was nigh night','nimue-return-valley-tree'),
    ['pellinore-bay-rescue-courser','animal','Is left to the grass beside the resting king.','nimue-return-valley-tree','he put his horse thereto'],
    p('wedding-brachet-claiming-lady','Rests with the injured arm while the escort sleeps.',{from:'The fall among the stones',text:'I must needs rest me',reason:'Pellinore’s immediate response to Nimue’s requested rest is the tree stop; she speaks there when he wakes.'},'nimue-return-valley-tree'),
  ],'The sleep is Pellinore’s explicit act; the text does not say both sleep or that the arm is reset.'],
  ['The dark valley','direct',[
    p('pellinore','Wakes intending to ride but remains because it is too dark.','when he awoke','nimue-return-valley-tree'),
    p('wedding-brachet-claiming-lady','Urges staying rather than riding blindly in darkness.','said the lady','nimue-return-valley-tree'),
  ],'They actually decide on an overnight stop. Darkness is not magical concealment or proof of a precise moon phase.'],
  ['The night lodging','direct',[
    p('pellinore','Takes off his armour at the improvised lodging.','Sir Pellinore put off his armour','nimue-return-valley-tree'),
  ],'Unarming is actual equipment state before the subsequent sound; the next chapter explicitly rearms him. No permanent inn is created.'],
  ['The sound of a horse','direct',[
    p('pellinore','Hears approaching hoofbeats and tells Nimue to be quiet.','said King Pellinore','nimue-return-valley-tree'),
    p('wedding-brachet-claiming-lady','Hears the trotting horse shortly before midnight.','they heard the trotting','nimue-return-valley-tree'),
  ],'The rider is not yet visible or identified. The warning is to listen, not a journey or a fight.'],
]},{book:3,chapter:14,scenes:[
  ['Pellinore arms in the darkness','direct',[
    p('pellinore','Puts his armour back on after hearing the horse.','he armed him','nimue-return-valley-tree'),
  ],'The chapter continues the immediately preceding night sound. No new knight, daylight interval or departure occurs.'],
  ['The two knights meet','direct',[
    p('pellinore','Watches two riders meet in front of his resting place.','right even afore him','nimue-return-valley-tree'),
    p('arthur-court-spy-northbound','Reports spying on Arthur’s strong fellowship and rides north with the intelligence.','espied the court of King Arthur','nimue-return-valley-overheard-road'),
    p('arthur-poison-plot-courier','Meets the northbound spy while coming from the north.','the other from the north','nimue-return-valley-overheard-road'),
  ],'The two riders are not speaking with Pellinore; he overhears. The northern chieftains and Arthur’s fellowship are reported offstage. Their intelligence does not identify each court member.'],
  ['The poison plot overheard','direct',[
    p('arthur-poison-plot-courier','Claims to carry poison for an insider paid to kill Arthur.','I have brought a remedy with me','nimue-return-valley-overheard-road'),
    p('arthur-court-spy-northbound','Warns the other rider that Merlin may discover the plot.','Beware, said the other knight','nimue-return-valley-overheard-road'),
    p('pellinore','Continues listening to the same nearby meeting.',{from:'The two knights meet',text:'right even afore him',reason:'The plot is the next uninterrupted exchange by the same two riders in front of Pellinore’s concealed rest.'},'nimue-return-valley-tree'),
  ],'The supposed court accomplice is unnamed and absent; no actual poisoning is performed. Devil’s craft is the spy’s characterization of Merlin, not a verified origin of his knowledge.'],
  ['The knights part','summary',[
    p('arthur-court-spy-northbound','Leaves separately after exchanging intelligence.','they departed asunder',null),
    p('arthur-poison-plot-courier','Continues his separate journey after the plotted delivery discussion.','departed asunder',null),
  ],'Their intended opposite directions were given earlier; neither arrival at court nor a completed betrayal is narrated.'],
  ['The road toward Camelot','summary',[
    p('pellinore','Makes ready and continues toward Camelot.','Pellinore made him ready',null),
    p('wedding-brachet-claiming-lady','Resumes the journey with Pellinore despite the injured arm.','and his lady',null),
  ],'His lady is the escorted Nimue, not a newly stated wife. No overnight miracle cure is explicit.'],
  ['The bodies by the well','direct',[
    p('pellinore','Finds the dead pair and regrets not stopping to help.','he found the knight','pellinore-valley-well'),
    p('wedding-brachet-claiming-lady','Reaches the well with Pellinore on the return route.','as they came by the well','pellinore-valley-well'),
    ['pellinore-well-wounded-knight','body','Lies dead where he was earlier wounded.','pellinore-valley-well','there he found the knight'],
    ['pellinore-well-maiden','body','Has been eaten except for her head after her death.','pellinore-valley-well','the lady eaten with lions or wild beasts'],
  ],'The species is uncertain and the scavengers are not physically seen now. The woman’s death was earlier narrated; this is the discovery of remains, not a second killing by animals.'],
  ['Pellinore’s grief','direct',[
    p('wedding-brachet-claiming-lady','Asks why Pellinore mourns so deeply.','said the lady','pellinore-valley-well'),
    p('pellinore','Says he does not know why his heart grieves so for the young woman.','said Pellinore','pellinore-valley-well'),
  ],'He has not yet learned the dead woman is his daughter. Grief does not establish conscious recognition or foreknowledge of her name.'],
  ['Nimue’s counsel','direct',[
    p('wedding-brachet-claiming-lady','Advises taking the knight to a hermitage and the woman’s head to Arthur.','said the lady','pellinore-valley-well'),
    p('pellinore','Receives the proposed burial and transport plan.','will ye do by mine advice','pellinore-valley-well'),
  ],'These are proposed separate destinations for body and head. The advice does not yet perform either handoff.'],
  ['The corpse entrusted to the hermit','direct',[
    p('pellinore','Carries the dead knight to a hermitage and offers his armour for burial service.','King Pellinore took this dead knight','pellinore-well-burial-hermitage'),
    p('pellinore-well-burying-hermit','Accepts the corpse and promises the required service.','said the hermit','pellinore-well-burial-hermitage'),
    ['pellinore-well-wounded-knight','body','Passes into the hermit’s custody for burial rites.','pellinore-well-burial-hermitage','charged the hermit with the corpse'],
  ],'The harness offered is the dead knight’s equipment by context. Service is promised; an exact completed interment time is not supplied. The woman’s head remains at the well until the next return.'],
]},{book:3,chapter:15,scenes:[
  ['The head with the yellow hair','direct',[
    p('pellinore','Returns to the woman’s head and is deeply affected by her face.','grieved King Pellinore','pellinore-valley-well'),
    p('wedding-brachet-claiming-lady','Returns with the king to the remaining head.','they departed, and came','pellinore-valley-well'),
    ['pellinore-well-maiden','body','Remains as the yellow-haired head by the well.','pellinore-valley-well','the head of the lady lay'],
  ],'The immediately travelling pair is Pellinore and Nimue; the hermit is left with the man’s body. The mother/daughter relationship is still unrevealed to the grieving king.'],
  ['Pellinore and Nimue at court','summary',[
    p('pellinore','Reaches Camelot by noon after the return journey.','they came to Camelot','camelot-wedding-court'),
    p('wedding-brachet-claiming-lady','Is brought back to court as the recovered quest’s lady.','they came to Camelot','camelot-wedding-court'),
    p('arthur','Welcomes Pellinore’s return.','the king and the queen','camelot-wedding-court'),
    p('guenever','Shares the joy at the king’s arrival.','the queen were passing fain','camelot-wedding-court'),
  ],'The head’s intended transport follows Nimue’s advice but no separate delivery verb is supplied here. The rescued Nimue is alive; the carried or recalled head is a different woman.'],
  ['Pellinore recounts the quest','direct',[
    p('pellinore','Swears on the Evangelists to give a truthful account of the whole quest.','he was made to swear','camelot-wedding-court'),
  ],'The oath is an actual disclosure requirement, not four biblical men physically present. The next reaction shows the court hears of his failure to help.'],
  ['Guenever reproaches Pellinore','direct',[
    p('guenever','Blames Pellinore for not saving the woman at the well.','said Queen Guenever','camelot-wedding-court'),
    p('pellinore','Admits his furious pursuit prevented him stopping and expresses lifelong regret.','said Pellinore','camelot-wedding-court'),
  ],'The king’s regret follows disclosure and does not resurrect either victim. He still has not heard the relationship revealed next.'],
  ['Merlin identifies the maiden and knight','direct',[
    p('merlin','Identifies Eleine as Pellinore’s daughter and Miles as her intended husband, killed by Loraine.','said Merlin','camelot-wedding-court'),
    p('pellinore','Learns that the dead woman he failed to help was his daughter.','your own daughter','camelot-wedding-court'),
  ],'Eleine is the dead well maiden, distinct from Elaine of Astolat or Pelles’s daughter. Miles of the Launds is the buried well knight, not automatically the earlier Miles at Arthur’s court. Loraine and the lady of the Rule are reported absent figures. None is newly staged alive by Merlin’s account.'],
  ['Merlin’s warning to Pellinore','direct',[
    p('merlin','Predicts Pellinore’s trusted friend will fail him in his own fatal need.','he that ye shall most trust','camelot-wedding-court'),
    p('pellinore','Regrets the predicted fate while allowing God might avert it.','said King Pellinore','camelot-wedding-court'),
  ],'The divine penance interpretation is Merlin’s. The unnamed future deserter is not identified automatically as any current friend; Pellinore remains alive.'],
  ['The three quests concluded','commentary',[],
    'Narrator closes the three parallel wedding quests. This recapitulation does not newly assemble Gawaine, Tor, Pellinore and every quest participant in one physical scene.'],
  ['The fellowship’s obligations','direct',[
    p('arthur','Grants lands where needed and charges his knights to avoid murder, treason, cruelty and wrongful quarrels.','the king stablished all his knights','camelot-wedding-court'),
    g('arthur-fellowship-obligation-knights','Receives the standards of mercy and aid to women, with stated penalties.','charged them never to do outrageousity','camelot-wedding-court'),
  ],'The rules are normative obligations, not proof all past or future actions satisfy them. Grants are to poorer landed knights with no individual land names supplied. Death penalties are threatened sanctions, not executions now.'],
  ['The Pentecost oath','summary',[
    g('round-table-pentecost-oath-knights','Swears the fellowship rules, with annual renewal at Pentecost.','all the knights sworn of the Table Round','camelot-wedding-court'),
  ],'Both old and young swear. Annual repetition is summarized rather than a claim every future cohort is physically present at this first oath. The two closing colophons remain retained source.'],
]}]
