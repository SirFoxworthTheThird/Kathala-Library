// Explicit source review after Bedegraine. Null endpoints preserve unstated
// locations; prophecy and retrospective identifications do not create cast.
const p=(id,state,quote,place=null)=>[id,'person',state,place,quote]
const g=(id,state,quote,place=null)=>[id,'collective',state,place,quote]
const rulers=['duke-cambenet','brandegoris-stranggore','clariance-northumberland','hundred-knights-king','lot','uriens','idres-cornwall','cradelmas','agwisance-ireland','nentres','king-carados']
const eleven=(state,quote,place)=>rulers.map((id,i)=>p(id,`${state} (${i+1} of eleven).`,quote,place))
export const finalBook1LaterReviews=[{book:1,chapter:18,scenes:[
  ['The journey to Cameliard','summary',[
    p('arthur','Arrives in Cameliard within six days.','King Arthur','cameliard-country'),
    p('ban','Travels with Arthur to relieve Cameliard.','King Ban','cameliard-country'),
    p('bors-king','Completes the journey with the allied host.','King Bors','cameliard-country'),
    g('cameliard-relief-twenty-thousand','Accompanies the three kings on the six-day journey.','a twenty thousand','cameliard-country'),
  ],'This is the kings’ actual subsequent departure, not proof they went to Benwick in the preceding compressed ordinance. The twenty thousand is the combined travelling force.'],
  ['Leodegrance’s relief','summary',[
    ...['arthur','ban','bors-king'].map((id,i)=>p(id,`Shares the relief of Leodegrance (${i+1} of three allied kings).`,'rescued King Leodegrance','cameliard-relief-battlefield')),
    p('leodegrance','Is relieved by the three allied kings.','King Leodegrance','cameliard-relief-battlefield'),
    p('rience','Is put to flight after the loss of ten thousand men.','put him to flight',null),
    g('cameliard-relief-twenty-thousand','Defeats Rience’s force in the relief action.','slew there much people','cameliard-relief-battlefield'),
    ['rience-ten-thousand-cameliard-dead','body','Numbers ten thousand men slain in the relief.', 'cameliard-relief-battlefield','ten thousand men'],
  ],'The continuing plural subject is the immediately preceding three kings and host. Rience flees to an unstated endpoint; casualties are not individually named.'],
  ['Leodegrance’s hospitality','direct',[
    p('leodegrance','Thanks and entertains the three rescuing kings.','King Leodegrance','cameliard-royal-court'),
    ...['arthur','ban','bors-king'].map((id,i)=>p(id,`Receives Leodegrance’s thanks and hospitality (${i+1} of three).`,'these three kings great cheer','cameliard-royal-court')),
  ],'The court is in Cameliard but no named castle or room is specified. His enemies are the subject of thanks, not guests.'],
  ['Guenever at Cameliard','direct',[
    p('arthur','Sees Guenever for the first time and begins loving her.','Arthur the first sight of Guenever','cameliard-royal-court'),
    p('guenever','Is first seen by Arthur as the king’s daughter.','Guenever','cameliard-royal-court'),
  ],'The marriage sentence is proleptic. They are not yet married here; her father is mentioned by kinship, not separately staged in this cut.'],
  ['The allies take leave','direct',[
    p('arthur','Offers to accompany his allies but accepts their departure without him.','said Arthur'),
    p('ban','Declines Arthur’s offer and promises reciprocal aid.','said the kings'),
    p('bors-king','Plans to hire knights with the gifts and oppose Claudas.','we shall wage good knights'),
  ],'Ban and Bors are the returning kings, while Arthur has work remaining in his own lands. Claudas’s destruction is reported offstage. No exact farewell location or arrival abroad is supplied.'],
  ['Merlin’s forecast','direct',[
    p('merlin','Predicts Arthur will aid his allies and the eleven will die through Balin and Balan.','said Merlin'),
    p('arthur','Hears the forecast of his future aid to the allies.','King Arthur may not be long from you'),
    p('ban','Is addressed as one of the two kings who will need Arthur.','these two kings'),
    p('bors-king','Receives the promise of future retaliation against his enemies.','ye shall have great need'),
  ],'Balin and Balan are named in a prophecy, not present. All eleven dying in one day must remain a source claim for continuity review, not an applied death state now or an automatic later reconciliation.'],
  ['The wounded kings at Sorhaute','summary',[
    ...eleven('Returns wounded to Sorhaute for examination and recovery','the eleven kings that returned','sorhaute-city'),
    g('sorhaute-treating-leeches','Examines the returning kings’ wounds.','made leeches search their wounds','sorhaute-city'),
  ],'Sorhaute lies in Uriens’s territory in the text. Treatment and refreshment do not explicitly heal every wound or contradict the kings’ survival.'],
  ['News of Wandesborow','direct',[
    p('sorhaute-wandesborow-messenger','Reports forty thousand lawless raiders and the Wandesborow siege.','there came a messenger','sorhaute-city'),
    ...eleven('Laments the new invasion and the missed possibility of Arthur’s aid','said the eleven kings','sorhaute-city'),
  ],'The raiders and siege are reported elsewhere. Leodegrance, Rience and Arthur are discussed allies or enemies, not additional people in the receiving council.'],
  ['The frontier dispositions','direct',[
    ...eleven('Agrees to guard the western and northern marches','they consented together','sorhaute-city'),
  ],'The pronoun continues the eleven’s immediate council. Agreement does not place each ruler simultaneously in Cornwall, Wales and the North.'],
  ['The watch at Nauntes','summary',[
    p('idres-cornwall','Is stationed at Nauntes to watch land and water.','King Idres','nauntes-city'),
    g('idres-nauntes-four-thousand','Keeps the land and water watch with Idres.','four thousand men of arms','nauntes-city'),
  ],'Nauntes is stated to be in Britain in this text. Do not silently normalize it to continental Nantes or move every council member there.'],
  ['The watch at Windesan','summary',[
    p('nentres','Is stationed at Windesan as king of Garlot.','King Nentres of Garlot','windesan-city'),
    g('nentres-windesan-four-thousand','Watches land and water from Windesan.','four thousand knights','windesan-city'),
  ],'A distinct four-thousand force is assigned to Nentres, not the same men stationed with Idres. Windesan’s modern identity remains unresolved.'],
  ['The marches fortified','summary',[
    g('cornwall-additional-eight-thousand','Fortifies the Cornwall frontier strongholds.','more than eight thousand','cornwall-marches'),
    g('wales-additional-frontier-knights','Reinforces the Welsh marches over the prolonged defensive period.','all the marches of Wales','wales-marches'),
    g('scotland-additional-frontier-knights','Helps maintain the Scottish frontier defences.','and Scotland','scotland-marches'),
  ],'The three-year span is summarized rather than one instant with all named rulers together. Additional forces are not proven to be replacements for each earlier casualty.'],
  ['The continuing alliance','summary',[
    p('rience','Joins the continuing northern alliance.','King Rience of North Wales'),
    p('nero','Allies himself with the coalition as a powerful leader.','Nero'),
    g('northern-continuing-war-alliance','Accumulates men, provisions and equipment for revenge.','they furnished them and garnished them'),
  ],'No meeting place is named. Rience’s North Wales title is not evidence that he is Cradelment. The future revenge adventures are announced, not enacted here.'],
]},{book:1,chapter:19,scenes:[
  ['Arthur returns to Carlion','summary',[
    p('arthur','Rides to Carlion after his allies depart.','King Arthur rode into Carlion','carlion-city'),
  ],'Ban and Bors have departed; naming their departure does not put them in Arthur’s arriving court.'],
  ['The visitors from Orkney','direct',[
    p('margawse','Comes ostensibly on a message but secretly to spy on Arthur’s court.',"King Lot's wife",'carlion-royal-court'),
    p('arthur','Receives Lot’s wife and her visiting party.','came to him','carlion-royal-court'),
    ...[['gawaine','Gawaine'],['gaheris','Gaheris'],['agravaine','Agravine'],['gareth','Gareth']].map(([id,name])=>p(id,`Accompanies his mother in the Orkney visit as ${name}.`,name,'carlion-royal-court')),
    g('orkney-visiting-knights-ladies','Accompanies the queen and her four sons.','many other knights and ladies','carlion-royal-court'),
  ],'Lot is an absent husband, not a member of this visit. The mission’s hidden spying purpose is narrator knowledge, not automatically Arthur’s or every child’s knowledge.'],
  ['Arthur and the visiting queen','summary',[
    p('arthur','Has intercourse with the visiting queen without knowing she is his sister.','he begat upon her Mordred','carlion-royal-court'),
    p('margawse','Agrees to Arthur’s desire and conceives Mordred.','so they were agreed','carlion-royal-court'),
  ],'Mordred is conceived, not a born infant at this boundary. The narrator states maternal half-sibling kinship through Igraine; the later explicit ignorance statement controls Arthur’s knowledge. The visiting sons are not witnesses to the sexual encounter.'],
  ['The month’s visit ends','summary',[
    p('margawse','Leaves after a month’s stay.','at the last departed'),
  ],'Her destination and the timing of each companion’s departure are unstated; do not fabricate an Orkney arrival or carry the entire party into Arthur’s following dream.'],
  ['Arthur’s dream','vision',[
    p('arthur','Dreams of defeating griffins and serpents after being badly wounded.','the king dreamed a marvellous dream','carlion-royal-court'),
  ],'The dream wounds and devastation are not waking injuries or real land destruction. Dream creatures belong to narrated imagery, not physical animal records. Arthur still does not know the queen is his sister.'],
  ['The hunting party','direct',[
    p('arthur','Wakes distressed and prepares a hunt to distract himself.','When the king awaked','carlion-royal-court'),
    g('arthur-carlion-hunting-knights','Prepares to ride hunting with Arthur.','many knights to ride a-hunting','carlion-royal-court'),
  ],'The named Orkney sons are not supplied as members of this anonymous hunting party. The next cut establishes entry into the forest.'],
  ['The great hart','direct',[
    p('arthur','Pursues the hart hard through the forest.','rode after long','carlion-hunting-forest'),
    ['arthur-great-hart','animal','Flees Arthur’s prolonged mounted chase.','carlion-hunting-forest','a great hart afore him'],
  ],'The other hunters are not stated to keep up with the long chase. The hart is threatened but not struck or killed.'],
  ['The exhausted horse','direct',[
    p('arthur','Loses his exhausted hunting mount during the chase.','his horse lost his breath','carlion-hunting-forest'),
    p('arthur-hunt-remount-yeoman','Goes to fetch another horse for the king.','a yeoman fetched the king another horse',null),
    ['arthur-exhausted-hunting-horse','body','Falls dead from the prolonged chase.','carlion-hunting-forest','fell down dead'],
  ],'Fetching is subsequently shown as an errand completed when the horse arrives. The replacement is not yet placed beside Arthur at this boundary.'],
  ['The fountain','direct',[
    p('arthur','Sits by a fountain in deep thought after losing the hart.','he set him down by a fountain','carlion-forest-fountain'),
    ['arthur-exhausted-hunting-horse','body','Remains dead near the end of the chase.','carlion-forest-fountain','his horse dead'],
  ],'The hart is concealed rather than confirmed caught. The body and fountain are associated by the immediate resting action; the live remount has not arrived.'],
  ['The strange sound','direct',[
    p('arthur','Hears hound-like noise and sees the strange beast approach.','the king saw coming toward him','carlion-forest-fountain'),
    ['questing-beast','animal','Approaches the well and drinks with hound-like sounds in its belly.','carlion-forest-fountain',"noise was in the beast's belly"],
  ],'The sound is in one beast, not proof thirty or sixty real hounds stand nearby. The differing thirty versus thirty-couple comparisons remain in the text.'],
  ['The beast at the water','direct',[
    p('arthur','Marvels as the beast leaves after drinking.','the king had great marvel','carlion-forest-fountain'),
    ['questing-beast','animal','Is silent while drinking, then departs noisily.',null,'the beast departed with a great noise'],
  ],'Its departure endpoint is unknown. A repeated well/fountain refers to the current water source, not an invented second location.'],
  ['Arthur falls asleep','direct',[
    p('arthur','Falls asleep while thinking beside the fountain.','he fell asleep','carlion-forest-fountain'),
  ],'The beast has left; it is not sleeping beside Arthur. No additional dream is supplied in this cut.'],
  ['The knight following the beast','direct',[
    p('arthur','Answers the walking knight’s question about the beast.','said King Arthur','carlion-forest-fountain'),
    p('pellinore','Arrives on foot and explains that he has lost his horse pursuing the quest.','there came a knight afoot','carlion-forest-fountain'),
  ],'Pellinore is identified by the later narrator, while Arthur has not yet learned his name. The knight’s killed horse and the beast two miles away are offstage reports.'],
  ['The replacement horse arrives','direct',[
    p('arthur','Is asked to surrender the horse brought for him.','the king to give him the horse','carlion-forest-fountain'),
    p('pellinore','Requests the remount to continue his year-long quest.','he prayed the king','carlion-forest-fountain'),
    p('arthur-hunt-remount-yeoman','Arrives bringing the king’s replacement horse.',"came one with the king's horse",'carlion-forest-fountain'),
    ['arthur-quest-remount','animal','Is brought to Arthur and requested by the questing knight.','carlion-forest-fountain',"the king's horse"],
  ],'The carrier completes the immediately established fetching errand; this is not a new named courtier. The horse is requested, not yet formally given.'],
  ['The quest’s pursuer named','commentary',[],
    'Narrator identifies the present quester as Pellinore and anticipates Palamides after Pellinore’s death. It neither kills Pellinore now nor physically introduces Palamides.'],
]},{book:1,chapter:20,scenes:[
  ['Arthur asks for the quest','direct',[
    p('arthur','Asks to take over pursuit of the beast for a year.','said the king','carlion-forest-fountain'),
    p('pellinore','Refuses, claiming the quest belongs to him or his next kin.','said the knight unto Arthur','carlion-forest-fountain'),
  ],'The reply continues the immediately preceding fountain exchange, despite the intervening narrator identification. Palamides is not yet physically here.'],
  ['Pellinore takes the horse','direct',[
    p('pellinore','Mounts Arthur’s replacement horse and rides away without leave.','mounted into the saddle'),
    p('arthur','Protests the taking of his horse by force.','take my horse by force','carlion-forest-fountain'),
    ['arthur-quest-remount','animal','Carries Pellinore away after he claims it.',null,'so passed on his way'],
  ],'Arthur explicitly describes force; Gramercy is not proof of an agreed gift. Pellinore gives a future meeting area near the well, not his final current endpoint.'],
  ['The king waits at the well','direct',[
    p('arthur','Sits thinking and orders another horse fetched.','bade his men fetch his horse','carlion-forest-fountain'),
    g('arthur-fountain-horse-fetchers','Receives the urgent order to fetch a horse.','his men','carlion-forest-fountain'),
  ],'This plural group need not be identical to the single previous carrier. The new horse has not yet arrived.'],
  ['The young traveller','direct',[
    p('merlin','Appears as a fourteen-year-old and challenges Arthur’s brooding.','Merlin like a child of fourteen year','carlion-forest-fountain'),
    p('arthur','Explains that the strange sight has troubled him.','said the king','carlion-forest-fountain'),
  ],'The child is a likeness of Merlin, not a new minor or actual rejuvenation. Arthur has not recognized him; Merlin’s asserted access to thoughts is his claim.'],
  ['The traveller’s account of Arthur','direct',[
    p('merlin','Tells Arthur that Uther begot him on Igraine.','said Merlin','carlion-forest-fountain'),
    p('arthur','Rejects the young-looking stranger’s account of his parentage.','I will not believe thee','carlion-forest-fountain'),
  ],'Being told a fact is not equivalent to believing or publicly confirming it. Uther and Igraine are subjects of this account, not present listeners.'],
  ['The old traveller','direct',[
    p('merlin','Returns appearing eighty and reveals the incest and predicted destruction.','likeness of an old man of fourscore year','carlion-forest-fountain'),
    p('arthur','Welcomes the apparently wise elder and recounts the child’s words.','the king was right glad','carlion-forest-fountain'),
  ],'One Merlin leaves and returns in a second likeness. The warning first gives Arthur the half-sibling revelation; the destructive child is unborn here. Divine displeasure is the speaker’s interpretation, not a separate narrator-approved cause of an injury.'],
  ['Merlin names himself','direct',[
    p('merlin','Identifies both disguises as himself and predicts his own living burial.','I am Merlin','carlion-forest-fountain'),
    p('arthur','Recognizes the speaker and questions the prophecy of his death.','said King Arthur','carlion-forest-fountain'),
  ],'Predicted deaths are not current death events. Merlin’s own word shameful is preserved as a speech judgment; his body is not buried at this point.'],
  ['The ride back to Carlion','summary',[
    p('arthur','Mounts the newly brought horse and returns to Carlion.','the king mounted on his horse','carlion-city'),
    p('merlin','Rides another horse back with Arthur.','Merlin on another','carlion-city'),
    p('arthur-second-hunt-horse-carrier','Brings the new horse before the two riders leave.',"came one with the king's horse",null),
    ['arthur-second-hunt-remount','animal','Carries Arthur on the return ride.','carlion-city','the king mounted on his horse'],
    ['merlin-carlion-return-horse','animal','Carries Merlin on the shared return.','carlion-city','Merlin on another'],
  ],'The carrier’s final location is unstated. Neither new mount is automatically Pellinore’s captured horse or Merlin’s earlier black battlefield horse.'],
  ['Ector and Ulfius questioned','direct',[
    p('arthur','Asks his foster father and Ulfius how he was begotten.','the king asked Ector and Ulfius','carlion-royal-court'),
    p('ector-foster','Confirms Uther and Igraine as Arthur’s parents.','Ector','carlion-royal-court'),
    p('ulfius','Joins the confirmation of Arthur’s parentage.','Ulfius','carlion-royal-court'),
  ],'Their testimony follows Merlin’s account but Arthur next seeks Igraine’s own confirmation. Uther is not resurrected into the audience.'],
  ['Igraine summoned','direct',[
    p('arthur','Orders his mother summoned and reserves belief until she confirms.','I will that my mother be sent for','carlion-royal-court'),
    p('merlin','Receives Arthur’s request to summon Igraine.','he said to Merlin','carlion-royal-court'),
  ],'The queen is absent at the order, and no specific messenger is physically introduced.'],
  ['Igraine and Morgan arrive','direct',[
    p('igraine','Comes at the summons with her daughter Morgan.','the queen was sent for, and she came','carlion-royal-court'),
    p('morgan','Accompanies her mother to Arthur’s court.','Morgan le Fay','carlion-royal-court'),
    p('arthur','Welcomes Igraine with honour.','the king welcomed Igraine','carlion-royal-court'),
  ],'Morgan is physically explicit here; that does not justify carrying her into each later private exchange without evidence. Their relationship is known to the narrator before Arthur’s public acknowledgment.'],
]},{book:1,chapter:21,scenes:[
  ['Ulfius’s accusation','direct',[
    p('ulfius','Publicly accuses Igraine and offers his glove to defend the charge.','came Ulfius','carlion-royal-court'),
    p('arthur','Warns Ulfius about the gravity of the accusation.','Beware, said Arthur','carlion-royal-court'),
    p('igraine','Is publicly accused of concealing Arthur’s birth.','this Queen Igraine','carlion-royal-court'),
    g('carlion-feast-accusation-audience','Hears Ulfius’s open challenge.','all might hear that were feasted that day','carlion-royal-court'),
  ],'Treason and responsibility for the wars are Ulfius’s charges, not established guilt. The offered glove does not itself begin a duel. Morgan’s prior arrival alone does not prove she belongs in this audience.'],
  ['Igraine’s answer','direct',[
    p('igraine','Explains the disguised conception, later marriage and removal of her infant.','Then spake Igraine','carlion-royal-court'),
    p('ulfius','Hears Igraine appeal to his knowledge of Uther’s deception.','ye Sir Ulfius','carlion-royal-court'),
    p('arthur','Remains the king whose birth and concealment are being answered.',{from:'Ulfius’s accusation',text:'Beware, said Arthur',reason:'Igraine immediately answers the open charge in Arthur’s hearing; no audience break or departure occurs.'},'carlion-royal-court'),
  ],'Her account explicitly says Uther came in her dead husband’s likeness. Do not describe that deception as informed consent. She has not knowingly identified her lost child before Merlin’s ensuing explanation. Merlin is invoked as a witness but not newly staged by his name alone.'],
  ['Ulfius revises his charge','direct',[
    p('ulfius','Shifts greater blame from Igraine to Merlin.','Ulfius said to the queen','carlion-royal-court'),
    p('igraine','States that she does not know where her child has gone.','said the queen','carlion-royal-court'),
    p('arthur','Continues hearing the revised accusation and his mother’s uncertainty.',{from:'Igraine’s answer',text:'Then spake Igraine',reason:'The same immediate public exchange continues in the king’s hearing without a new venue or departure.'},'carlion-royal-court'),
  ],'A shift of blame does not establish a legal verdict. Merlin is the subject of blame; his actual participation begins in the following cut.'],
  ['Mother and son acknowledged','direct',[
    p('merlin','Takes Arthur’s hand and identifies Igraine as his mother.','Merlin took the king by the hand','carlion-royal-court'),
    p('ector-foster','Bears witness to raising Arthur under Uther’s order.','Sir Ector bare witness','carlion-royal-court'),
    p('arthur','Embraces and kisses Igraine with shared tears.','King Arthur took his mother','carlion-royal-court'),
    p('igraine','Is acknowledged by her son and weeps with him.','either wept upon other','carlion-royal-court'),
  ],'This is actual mutual acknowledgment, after the testimony and earlier uncertainty. Uther’s historical instruction does not make him a present participant. Ulfius is not separately restaged by this short reconciliation.'],
  ['The eight-day feast','summary',[
    p('arthur','Orders a feast lasting eight days.','the king let make a feast','carlion-royal-court'),
    g('carlion-eight-day-feast-company','Participates in the prolonged feast.','a feast that lasted eight days','carlion-royal-court'),
  ],'The feast is enacted but its guest list is not enumerated. Do not turn eight days into a single private meal for every previously named person.'],
  ['The squire and Miles','direct',[
    p('miles-squire','Brings his mortally wounded master and requests burial and revenge.','a squire on horseback','carlion-royal-court'),
    ['miles','body','Is brought as the master whose death the squire reports.','carlion-royal-court','hath slain my master'],
  ],'The arrival first says wounded to the death, then the squire and court explicitly treat Miles as dead. His killer remains by a pavilion in the forest, not physically in court. The addressed recipient is not individually named in this cut.'],
  ['The court considers the appeal','direct',[
    g('carlion-miles-appeal-court','Debates the reported death and offers advice.','every man said his advice','carlion-royal-court'),
  ],'The court’s reaction is collective. No particular adviser or disposal of Miles’s body is described.'],
  ['Griflet’s request','direct',[
    p('griflet','Asks for knighthood as a young squire of Arthur’s age.','Griflet that was but a squire','carlion-royal-court'),
    p('arthur','Receives Griflet’s request for the knightly order.','he besought the king','carlion-royal-court'),
  ],'Earlier battlefield Sir/knight language does not authorize deleting this explicit present squire status and subsequent dubbing. Preserve the title chronology tension for canonical state review.'],
]},{book:1,chapter:22,scenes:[
  ['Griflet presses his request','direct',[
    p('arthur','Warns Griflet that he is very young for knighthood.','said Arthur','carlion-royal-court'),
    p('griflet','Repeats his plea to be made a knight.','said Griflet','carlion-royal-court'),
  ],'This is the immediately continued petition, not an accomplished dubbing.'],
  ['Merlin’s warning','direct',[
    p('merlin','Warns that Griflet might not return from the fountain knight.','said Merlin','carlion-royal-court'),
    p('arthur','Hears Merlin’s warning and briefly replies.','said Arthur','carlion-royal-court'),
    p('griflet','Remains the petitioner while Merlin argues against the dangerous venture.',{from:'Griflet presses his request',text:'I beseech you make me knight',reason:'Merlin answers within the same unresolved petition, immediately before Arthur grants Griflet’s request.'},'carlion-royal-court'),
  ],'Griflet’s future prowess and service are predictions, not a present lifelong-service accomplishment. The fountain knight is offstage.'],
  ['The order of knighthood','direct',[
    p('arthur','Grants Griflet the order of knighthood.','the king made him knight','carlion-royal-court'),
    p('griflet','Is actually made a knight at his request.','at the desire of Griflet','carlion-royal-court'),
  ],'This is the explicit status-changing ceremony, despite earlier anticipatory titles. Merlin’s preceding speech alone does not require a separate ceremonial snapshot for him.'],
  ['The promise to return','direct',[
    p('arthur','Requires Griflet to return after one joust without further dispute.','said Arthur unto Sir Griflet','carlion-royal-court'),
    p('griflet','Promises to return whether mounted or on foot.','I will promise you','carlion-royal-court'),
  ],'The promised encounter has not happened yet. The condition limits further combat rather than forbidding the first joust.'],
  ['The ride to the fountain','summary',[
    p('griflet','Arms, rides rapidly and reaches the pavilion beside the fountain.','till he came to the fountain','carlion-forest-fountain'),
    ['fountain-knight-pavilion-horse','animal','Stands saddled and bridled under a cloth beside the pavilion.','carlion-forest-fountain','a fair horse well saddled and bridled'],
  ],'The shield and spear hang at the tree as objects, not evidence their owner is yet outside. The unnamed fountain continues the local adventure, with no precise modern coordinates.'],
  ['The shield on the tree','direct',[
    p('griflet','Knocks the hanging shield to the ground with his spear butt.','Griflet smote on the shield','carlion-forest-fountain'),
  ],'A deliberate challenge via equipment, not a wound to an unseen knight. The tree’s owner has not yet emerged.'],
  ['The pavilion’s knight','direct',[
    p('pellinore','Comes out and reluctantly agrees to joust with the novice.','the knight came out of the pavilion','carlion-forest-fountain'),
    p('griflet','Insists on jousting and identifies himself as of Arthur’s court.','said Griflet','carlion-forest-fountain'),
  ],'The continued fountain quester is Pellinore; neither Griflet nor Arthur has learned the later explicit name yet. His warning is not consent to be killed or evidence Griflet has already earned equal prowess.'],
  ['The encounter at the fountain','direct',[
    p('griflet','Falls with a broken spear fragment lodged through his left side.','the truncheon stuck in his body','carlion-forest-fountain'),
    p('pellinore','Pierces Griflet’s shield and left side in the first joust.','he smote Griflet through the shield','carlion-forest-fountain'),
  ],'Griflet is severely wounded, not explicitly dead. His own spear shatters; the lodged truncheon comes from the opponent’s broken spear. Horse and rider fall without an explicit horse death.'],
]},{book:1,chapter:23,scenes:[
  ['The fallen Griflet','direct',[
    p('pellinore','Dismounts, loosens Griflet’s helm and remounts him with the spear fragment still lodged.','he unlaced his helm','carlion-forest-fountain'),
    p('griflet','Is revived with air and put on horseback despite his severe wound.','he set him on his horse','carlion-forest-fountain'),
  ],'Pellinore thinks he has killed Griflet but is mistaken. The truncheon is not removed in this cut; there is no resurrection.'],
  ['Griflet returns to court','summary',[
    p('griflet','Rides back to court, causing great distress.','Sir Griflet rode to the court','carlion-royal-court'),
    g('carlion-griflet-return-court','Grieves at Griflet’s wounded return.','great dole was made for him','carlion-royal-court'),
  ],'He fulfils the promised return without a second joust. No individual named greeter is supplied.'],
  ['The leeches tend Griflet','summary',[
    p('griflet','Is healed and saved through medical care.','he was healed and saved','carlion-royal-court'),
    g('griflet-court-leeches','Successfully treats the returning knight.','good leeches','carlion-royal-court'),
  ],'Actual healing is explicit here, unlike earlier treatment without an outcome. Its duration is not given.'],
  ['The Roman embassy','direct',[
    g('roman-twelve-aged-envoys','Demands tribute on the emperor’s behalf and threatens invasion.','twelve knights','carlion-royal-court'),
    p('arthur','Refuses tribute and promises armed resistance while respecting the envoys’ role.','said King Arthur','carlion-royal-court'),
  ],'The emperor is offstage and unnamed in this cut. Arthur does not kill the protected messengers. Uther is invoked in an oath, not physically present.'],
  ['The envoys leave','direct',[
    g('roman-twelve-aged-envoys','Departs angrily after Arthur’s refusal.','the messengers departed'),
    p('arthur','Remains angry at the embassy and Griflet’s injury.','King Arthur as wroth','carlion-royal-court'),
  ],'The envoys’ destination is not narrated. Arthur’s continuing anger does not undo the preceding explicit healing.'],
  ['The private order','direct',[
    p('arthur','Privately orders his best horse and armour placed outside before dawn.','he commanded a privy man','carlion-royal-court'),
    p('arthur-private-chamberlain','Receives the covert equipment order.','a privy man of his chamber','carlion-royal-court'),
  ],'The outside-city placement is an instruction, not yet the servant’s final endpoint. No wider court knows the plan by this sentence alone.'],
  ['Before day outside the city','direct',[
    p('arthur','Meets the servant outside, arms and mounts before daylight.','he met with his man and his horse','carlion-outside-city'),
    p('arthur-private-chamberlain','Delivers the equipment and is told to wait.','bade his chamberlain tarry there','carlion-outside-city'),
    ['arthur-best-pellinore-duel-horse','animal','Carries the newly equipped king.','carlion-outside-city','so mounted up'],
  ],'The chamberlain is the previous private servant, now identified by office. He is ordered to stay rather than accompany the king.'],
  ['Three men chase Merlin','direct',[
    p('arthur','Sees three men pursuing Merlin as daylight comes.','Arthur rode a soft pace','carlion-forest-road'),
    p('merlin','Is pursued by three men intent on killing him.','chasing Merlin','carlion-forest-road'),
    g('merlin-three-pursuers','Chases Merlin with lethal intent.','three churls','carlion-forest-road'),
  ],'The three are anonymous pursuers, not an established faction or confirmed successful killers.'],
  ['Arthur intervenes','direct',[
    p('arthur','Orders the pursuers to flee.','the king rode unto them','carlion-forest-road'),
    g('merlin-three-pursuers','Flees in fear on seeing the armed rider.','were they afeard when they saw a knight, and fled'),
    p('merlin','Remains the rescued target during Arthur’s intervention.',{from:'Three men chase Merlin',text:'chasing Merlin',reason:'Arthur intervenes directly in the still-running pursuit; Merlin has not left the scene.'},'carlion-forest-road'),
  ],'The men escape to an unknown destination. No killing or capture is narrated.'],
  ['Merlin’s answer on the road','direct',[
    p('arthur','Claims Merlin would have died without his help.','said Arthur','carlion-forest-road'),
    p('merlin','Claims he could save himself and warns Arthur of mortal danger.','said Merlin','carlion-forest-road'),
  ],'The competing claims are speech, not proof Merlin was helpless or Arthur already mortally wounded.'],
  ['The chair by the pavilion','direct',[
    p('arthur','Challenges the knight’s compulsory-joust custom.','said Arthur','carlion-forest-fountain'),
    p('pellinore','Sits armed by the pavilion and defends his custom.','a knight armed in a chair','carlion-forest-fountain'),
    p('merlin','Accompanies Arthur on reaching the fountain.','as they went thus talking','carlion-forest-fountain'),
  ],'The travelling pair is explicit. Pellinore’s identity is canonical to the reader but is not yet disclosed to Arthur in this dialogue.'],
  ['The first course','direct',[
    p('arthur','Meets the knight in a joust that shatters both spears.','they met so hard','carlion-forest-fountain'),
    p('pellinore','Breaks his spear in the first mounted course.','all to-shivered their spears','carlion-forest-fountain'),
  ],'No unhorsing or wound is specified in the first course. Merlin is not individually restaged by the combat-only clause.'],
  ['A further course proposed','direct',[
    p('arthur','Draws his sword but accepts another joust if a spear is supplied.','Arthur pulled out his sword','carlion-forest-fountain'),
    p('pellinore','Proposes more spear courses and offers fresh weapons.','I have enow','carlion-forest-fountain'),
  ],'The drawn sword has not yet struck. No second course occurs until replacement spears arrive.'],
  ['Two fresh spears','direct',[
    p('pellinore-pavilion-squire','Brings two good spears for the riders.','there came a squire','carlion-forest-fountain'),
    p('arthur','Chooses one of the fresh spears.','Arthur chose one','carlion-forest-fountain'),
    p('pellinore','Takes the other replacement spear.','he another','carlion-forest-fountain'),
  ],'An actual two-weapon delivery is shown. The squire is not Griflet or Miles’s servant.'],
  ['The second course','direct',[
    p('arthur','Breaks his second spear down to his hands.','either brake their spears to their hands','carlion-forest-fountain'),
    p('pellinore','Shatters his replacement spear in the second pass.','came together with all their mights','carlion-forest-fountain'),
  ],'Both remain mounted; no bodily injury is stated.'],
  ['The third course proposed','direct',[
    p('arthur','Again reaches for his sword but assents to a third joust.','I assent me, said Arthur','carlion-forest-fountain'),
    p('pellinore','Praises Arthur’s jousting and requests another pass.','let us joust once again','carlion-forest-fountain'),
  ],'The third pass remains a proposal in this exchange.'],
  ['The third course','direct',[
    p('arthur','Shatters his spear and falls with his horse under the opposing blow.','Arthur’s spear all to-shivered','carlion-forest-fountain'),
    p('pellinore','Strikes Arthur’s shield hard enough to unhorse him.','horse and man fell to the earth','carlion-forest-fountain'),
  ],'Two fresh spears arrive passively, without an identified carrier. Arthur’s horse falls but is not explicitly killed.'],
  ['Arthur challenges on foot','direct',[
    p('arthur','Draws his sword on foot after losing the mounted contest.','I will assay thee, sir knight, on foot','carlion-forest-fountain'),
    p('pellinore','Initially insists on remaining mounted.','I will be on horseback','carlion-forest-fountain'),
  ],'Arthur’s lost honour is his assessment of the joust, not a completed defeat by sword.'],
  ['The knight dismounts','direct',[
    p('pellinore','Dismounts to avoid an unfair mounted advantage.','so he alighted','carlion-forest-fountain'),
    p('arthur','Faces the now-dismounted opponent with shield ready.','dressed his shield unto Arthur','carlion-forest-fountain'),
  ],'The voluntary dismount is not another fall or a lost horse.'],
  ['The sword combat','direct',[
    p('arthur','Fights on foot and bleeds heavily from the sword exchange.','much blood they bled both','carlion-forest-fountain'),
    p('pellinore','Trades severe blows and also bleeds in the long combat.','hewed with their swords','carlion-forest-fountain'),
  ],'Both are injured, with no side or wound count specified. Flying fragments are equipment damage, not severed named limbs.'],
  ['A pause and renewed combat','direct',[
    p('arthur','Rests briefly, resumes and falls in the mutual collision.','either fell to the earth','carlion-forest-fountain'),
    p('pellinore','Resumes after rest and falls together with Arthur.','hurtled together like two rams','carlion-forest-fountain'),
  ],'A pause is not a cure. The ram simile does not create real animals.'],
  ['The swords meet','direct',[
    p('arthur','Loses his sword when the opposing blade breaks it in two.','King Arthur\'s sword in two pieces','carlion-forest-fountain'),
    p('pellinore','Breaks Arthur’s blade in the meeting stroke.','the sword of the knight','carlion-forest-fountain'),
  ],'The early sword has already been called Excalibur, yet the lake sword follows as another acquisition. Preserve the source tension rather than teleporting the later sword back into this breakage.'],
  ['A demand for submission','direct',[
    p('pellinore','Demands that Arthur yield as overcome or face death.','Thou art in my daunger','carlion-forest-fountain'),
    p('arthur','Chooses risk of death over yielding as recreant.','said King Arthur','carlion-forest-fountain'),
  ],'The death is threatened, not executed here.'],
  ['Arthur wrestles Pellinore down','direct',[
    p('arthur','Seizes Pellinore at the waist and removes his helm after throwing him.','took him by the middle','carlion-forest-fountain'),
    p('pellinore','Is thrown down and unhelmed by Arthur.','the king leapt unto Pellinore','carlion-forest-fountain'),
  ],'The narrator supplies Pellinore’s name; Arthur’s learning of it is still to come. No sword is required for this wrestling reversal.'],
  ['Pellinore reverses the hold','direct',[
    p('pellinore','Pins Arthur, removes his helm and prepares to behead him.','he brought Arthur under him','carlion-forest-fountain'),
    p('arthur','Is pinned and unhelmed under the threatened fatal stroke.','rased off his helm','carlion-forest-fountain'),
  ],'The stroke is imminent but interrupted next chapter; Arthur remains alive.'],
]},{book:1,chapter:24,scenes:[
  ['Merlin checks the sword','direct',[
    p('merlin','Interrupts the threatened killing and warns of damage to the realm.','came Merlin','carlion-forest-fountain'),
    p('pellinore','Stops to ask the threatened knight’s identity.','said the knight','carlion-forest-fountain'),
    p('arthur','Remains pinned under the interrupted threat.',{section:'book-1-chapter-23',from:'Pellinore reverses the hold',text:'he brought Arthur under him',reason:'Merlin intervenes in the immediately preceding imminent beheading; Arthur has not escaped or moved.'},'carlion-forest-fountain'),
  ],'Merlin’s intervention is explicit, without inferring uninterrupted attendance throughout every combat cut.'],
  ['The king identified','direct',[
    p('merlin','Reveals that the threatened knight is King Arthur.','It is King Arthur','carlion-forest-fountain'),
    p('pellinore','Raises his sword again from fear of Arthur’s vengeance.','heaved up his sword','carlion-forest-fountain'),
    p('arthur','Is identified to Pellinore while still under threat.','King Arthur','carlion-forest-fountain'),
  ],'Pellinore now learns Arthur’s royal identity. Renewed lethal intent remains unfulfilled.'],
  ['The sleeping knight','direct',[
    p('merlin','Enchants Pellinore into a deep sleep.','Merlin cast an enchantment','carlion-forest-fountain'),
    p('pellinore','Falls asleep under Merlin’s spell rather than dying.','he fell to the earth in a great sleep','carlion-forest-fountain'),
    p('arthur','Is saved from the raised sword by the immediate enchantment.',{from:'The king identified',text:'heaved up his sword',reason:'The spell directly interrupts the stroke aimed at Arthur; no intervening departure occurs.'},'carlion-forest-fountain'),
  ],'Enchanted sleep is an explicit living state, not death.'],
  ['Merlin carries Arthur away','summary',[
    p('merlin','Lifts Arthur and rides away on Pellinore’s horse.','rode forth on the knight’s horse'),
    p('arthur','Laments what he mistakenly believes is Pellinore’s death.','hast thou slain this good knight'),
  ],'Pellinore remains asleep behind them; his horse is taken for the escape. Arthur’s mistaken question must not overwrite the actual sleep state. The next destination is not yet given.'],
  ['Merlin explains the sleep','direct',[
    p('merlin','Assures Arthur that Pellinore is healthier and will wake within three hours.','he is but a-sleep'),
    p('arthur','Hears the correction to his belief that the knight was killed.','wholer than ye'),
  ],'The predicted waking is not an observed new scene. The departed sleeper is absent from the travelling conversation.'],
  ['Merlin speaks of Pellinore','direct',[
    p('merlin','Names Pellinore and predicts service from him and his sons.','his name is Pellinore'),
    p('arthur','Learns his opponent’s name and receives further family prophecies.','do you right good service'),
  ],'Percivale, Lamerake and Arthur’s destructive son are named or anticipated offstage, not present as children or adults. Pellinore’s future service has not yet begun.'],
]},{book:1,chapter:25,scenes:[
  ['The hermit’s care','direct',[
    p('arthur','Reaches a hermit who examines and salves his wounds.','searched all his wounds','arthur-first-healing-hermitage'),
    p('merlin','Accompanies the wounded king to the hermit.','the king and he departed','arthur-first-healing-hermitage'),
    p('arthur-first-healing-hermit','Examines Arthur and applies healing salves.','an hermit that was a good man and a great leech','arthur-first-healing-hermitage'),
  ],'The travelling companion is Merlin. The hermit is not automatically any later surgeon or religious host with a different name. Treatment precedes the stated recovery interval.'],
  ['Three days with the hermit','summary',[
    p('arthur','Improves enough to ride and walk after three days, then departs.','his wounds well amended that he might ride and go'),
  ],'Improved mobility is explicit; perfect healing is not. No return destination or final endpoint for the hermit is given.'],
  ['The road from the hermit','direct',[
    p('arthur','Tells Merlin he has no sword.','Arthur said, I have no sword'),
    p('merlin','Promises a nearby sword if he can obtain it.','said Merlin'),
  ],'The broken sword remains lost as a usable weapon. Merlin’s promise has not yet conferred the lake sword.'],
  ['The arm above the lake','direct',[
    p('arthur','Sees a white-samite arm holding a sword above the broad lake.','Arthur was ware of an arm','sword-lake-shore'),
    p('merlin','Points out the sword he had promised.','said Merlin','sword-lake-shore'),
    ['sword-lake-unidentified-arm','apparition','Holds the sword above the water, its owner unidentified.','sword-lake-water','an arm clothed in white samite'],
  ],'The visible limb is real within the narrative but its unseen owner is not named. Do not assign it to Nimue or the approaching Lady without evidence. Apparition records the isolated manifestation rather than a complete invented body.'],
  ['The Lady on the water','direct',[
    p('arthur','Asks who the woman walking on the lake is.','said Arthur','sword-lake-shore'),
    p('merlin','Identifies the Lady and describes a richly furnished place within the lake.','said Merlin','sword-lake-shore'),
    p('sword-lady-of-lake','Walks over the lake toward the waiting pair.','a damosel going upon the lake','sword-lake-water'),
  ],'The rock and interior dwelling are described, not visited. This first Lady must not be merged automatically with the later Nimue. The arm’s unseen owner remains unresolved.'],
  ['The Lady’s bargain','direct',[
    p('sword-lady-of-lake','Claims ownership of the sword and asks a future gift in exchange.','that sword is mine','sword-lake-shore'),
    p('arthur','Promises the requested future gift and is told to take sword and scabbard.','I will give you what gift ye will ask','sword-lake-shore'),
    ['sword-lake-unidentified-arm','apparition','Still holds the offered sword out over the water.','sword-lake-water','the arm holdeth above the water'],
  ],'The promise creates a future obligation, not payment already made. Merlin’s prior presence is not required as an extra silent participant in the two-person bargain. The barge is the means proposed for retrieval.'],
  ['The horses tied to the trees','direct',[
    p('arthur','Dismounts and ties his horse to a tree.','Sir Arthur and Merlin alit','sword-lake-shore'),
    p('merlin','Ties his mount before boarding the barge.','tied their horses to two trees','sword-lake-shore'),
    ['sword-lake-tethered-mounts','animal','Waits tied to two shore trees.','sword-lake-shore','their horses to two trees'],
  ],'Two mounts are explicit although Merlin earlier carried Arthur on Pellinore’s horse; the intervening provision of a second mount is omitted. Do not duplicate the same horse into two or claim the dead horse recovered.'],
  ['The barge on the lake','direct',[
    p('arthur','Boards with Merlin and reaches the sword-bearing hand.','they went into the ship','sword-lake-barge'),
    p('merlin','Accompanies Arthur in the boat toward the sword.','when they came to the sword','sword-lake-barge'),
    ['sword-lake-unidentified-arm','apparition','Holds the sword as the boat arrives.','sword-lake-water','the hand held'],
  ],'They continues Arthur and Merlin immediately after dismounting. The Lady is not stated to board with them. Ship and barge designate the retrieval vessel, not two separate craft.'],
  ['The sword taken from the hand','direct',[
    p('arthur','Actually takes the offered sword by its handles.','Sir Arthur took it up by the handles','sword-lake-barge'),
    p('merlin','Remains in the same retrieval boat.',{from:'The barge on the lake',text:'they went into the ship',reason:'Arthur takes the sword immediately after the shared approach; Merlin has no departure or separate shore return.'},'sword-lake-barge'),
  ],'This is actual sword acquisition. The scabbard was offered and is explicitly in Arthur’s possession in the later comparison, although this short clause names only the sword.'],
  ['The hand sinks','direct',[
    ['sword-lake-unidentified-arm','apparition','Withdraws below the water after the sword is taken.', 'sword-lake-underwater','the arm and the hand went under the water'],
  ],'The manifestation vanishes below the surface, not a confirmed drowning or death. Arthur and Merlin are not individually restaged by this one-clause focus.'],
  ['The return to shore','summary',[
    p('arthur','Returns to land and resumes riding with the sword.','they came unto the land and rode forth'),
    p('merlin','Returns with Arthur and continues the journey.','they came unto the land'),
  ],'The travelling pair resumes after the boat retrieval; the mounts were left tied on shore. The next destination is not yet reached.'],
  ['The empty pavilion','direct',[
    p('arthur','Sees the pavilion and asks its meaning.','Sir Arthur saw a rich pavilion','carlion-forest-fountain'),
    p('merlin','Reports Pellinore absent after chasing Egglame to Carlion.','said Merlin','carlion-forest-fountain'),
  ],'The pavilion belongs to Pellinore, but neither he nor Egglame is present. Their fight, escape and pursuit are reported offstage. Expected meeting on the road is future.'],
  ['Arthur proposes another encounter','direct',[
    p('arthur','Proposes revenge now that he has a sword, then accepts Merlin’s advice.','said Arthur','carlion-forest-fountain'),
    p('merlin','Discourages fighting the tired Pellinore and predicts future kinship and service.','said Merlin','carlion-forest-fountain'),
  ],'No rematch occurs here. The proposed marriage of Arthur’s sister to Pellinore is prophetic and requires continuity review, not an immediate relationship update.'],
  ['The sword and scabbard','direct',[
    p('arthur','Admires his new sword more than its scabbard.','Me liketh better the sword'),
    p('merlin','Explains that wearing the scabbard prevents blood loss.','the scabbard is worth ten of the swords'),
  ],'Both objects are now in the possession context. The protective claim applies while the scabbard is worn; it is not a retroactive cure of earlier wounds. The road endpoint remains unspecified.'],
  ['Pellinore on the highway','direct',[
    p('arthur','Passes Pellinore without being seen under Merlin’s craft.','Pellinore saw not Arthur','carlion-highway'),
    p('merlin','Conceals Arthur from the passing knight.','Merlin had done such a craft','carlion-highway'),
    p('pellinore','Passes without perceiving Arthur or exchanging words.','passed by without any words',null),
  ],'A real crossing with asymmetric perception: physical presence is not mutual recognition. The destination is not yet reached by the first two, and Pellinore’s onward endpoint is unknown.'],
  ['Merlin explains the passing','direct',[
    p('arthur','Wonders why Pellinore did not speak.','said Arthur','carlion-highway'),
    p('merlin','Explains that the knight did not see Arthur.','he saw you not','carlion-highway'),
  ],'Pellinore has passed and is only the subject of this explanation.'],
  ['Return to Arthur’s knights','summary',[
    p('arthur','Returns to Carlion and recounts his dangerous adventure.','they came unto Carlion','carlion-royal-court'),
    p('merlin','Completes the shared return to Carlion.','they came unto Carlion','carlion-royal-court'),
    g('carlion-return-adventure-knights','Welcomes the king and marvels at his risk.','his knights were passing glad','carlion-royal-court'),
  ],'The plural continues the travelling pair. The court praises the risk; it does not independently witness the forest combat or identify every anonymous past opponent.'],
]},{book:1,chapter:26,scenes:[
  ['Rience’s messenger','direct',[
    p('rience-beard-demand-messenger','Arrives from Rience bearing his message.','came a messenger from King Rience','carlion-royal-court'),
  ],'Rience’s titles now include Ireland and many isles; these are source claims, not grounds for merging him with Anguish or Agwisance. Rience is offstage.'],
  ['The demand for the beard','direct',[
    p('rience-beard-demand-messenger','Demands Arthur’s beard and threatens Rience’s invasion.','the messenger came for King Arthur’s beard','carlion-royal-court'),
    p('arthur','Receives the insulting beard demand.','greeting well King Arthur','carlion-royal-court'),
  ],'Eleven kings’ flayed beards and homage are messenger claims, not eleven physically present wounded rulers. Do not identify them automatically with the Bedegraine eleven. The mantle remains with offstage Rience.'],
  ['Arthur’s answer','direct',[
    p('arthur','Rejects homage and threatens Rience unless he submits.','said Arthur','carlion-royal-court'),
    p('rience-beard-demand-messenger','Receives Arthur’s answer to take to Rience.','tell thou thy king this','carlion-royal-court'),
  ],'Arthur’s threatened beheading is not an accomplished killing. His youthful beard is not cut or delivered.'],
  ['The messenger leaves','direct',[
    p('rience-beard-demand-messenger','Departs carrying Arthur’s answer.','the messenger departed'),
  ],'Arrival at Rience occurs in the final chapter, not at the instant of this departure.'],
  ['Naram describes Rience','direct',[
    p('arthur','Asks who knows Rience and resolves to prepare.','said Arthur','carlion-royal-court'),
    p('naram','Describes Rience as strong and proud, expecting a powerful invasion.','a knight that hight Naram','carlion-royal-court'),
  ],'Naram is an actual responding knight. His account does not introduce Rience’s army into Carlion.'],
]},{book:1,chapter:27,scenes:[
  ['The May-day summons','summary',[
    p('arthur','Orders noble-born May-day children brought to him on pain of death.','King Arthur let send for all the children'),
    p('merlin','Supplies the prediction motivating Arthur’s order.','Merlin told King Arthur'),
  ],'The prophecy motivates a coercive order; it does not prove any infant has committed wrongdoing. No place is specified for the summarized report and decree.'],
  ['The children sent to the king','summary',[
    p('margawse','Sends Mordred in response to the summons.','Mordred sent by King Lot’s wife'),
    p('mordred','Is sent as a newborn with the other summoned sons.','so was Mordred sent'),
    g('may-day-summoned-noble-infants','Is brought to the king under the order.','all were sent unto the king'),
  ],'Mordred is now physically born, unlike the earlier conception. The mother’s act of sending does not prove she accompanies the transport. The narrative gives no named individual carrier or reception room.'],
  ['The infants’ ship','summary',[
    p('mordred','Is placed on the ship with the other young infants.','all were put in a ship','may-day-infants-ship'),
    g('may-day-summoned-noble-infants','Is put to sea at four weeks old or younger.','some were four weeks old, and some less','may-day-infants-ship'),
  ],'The collective includes Mordred as a member, not a second copy in counts. No crew is specified and no innocent child is labelled an enemy combatant.'],
  ['The ship driven ashore','summary',[
    p('mordred','Survives being cast ashore when the ship breaks.','Mordred was cast up','may-day-wreck-castle-shore'),
    ['may-day-wrecked-infant-victims','body','Forms the greater part destroyed in the wreck.','may-day-wreck-castle-shore','destroyed the most part'],
  ],'The ship drifts to an unnamed castle and is torn apart. The greater part die; do not assert an exact count or that every other infant certainly died. The wreck is not described as an ordinary successful voyage.'],
  ['The child found on shore','summary',[
    p('mordred','Is found and fostered until fourteen, then brought to court.','nourished him till he was fourteen year old'),
    p('mordred-shore-fosterer','Rescues the child and raises him before bringing him to court.','a good man found him'),
  ],'A long proleptic summary spans rescue, fostering and later court arrival. Unknown endpoint and unnamed fosterer avoid fabricating a fourteen-year-old at the original infant-wreck instant. Detailed year-by-year states require chronology handling.'],
  ['The bereaved households','summary',[
    g('may-day-bereaved-lords-barons','Grieves the lost children and suppresses protest through fear and love.','many lords and barons of this realm'),
  ],'Blaming Merlin more than Arthur is the households’ response, not absolution of Arthur’s order or proof Merlin personally launched the ship. The dispersed households have no single physical endpoint.'],
  ['The answer reaches Rience','direct',[
    p('rience-beard-demand-messenger','Returns to Rience with Arthur’s answer.','the messenger came to King Rience'),
    p('rience','Becomes enraged and prepares a large host.','he woode out of measure'),
  ],'The destination is Rience’s presence at an unnamed place. Balin’s ensuing sword adventure is a book transition, not current physical presence. Explicit Liber Primus is retained as the closing colophon.'],
]}]
