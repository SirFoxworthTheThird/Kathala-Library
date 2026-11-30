// Explicit source-read cast decisions for La Cote Male Taile and later strands.
const p=(id,state,quote,place=null)=>[id,'person',state,place,quote]
const g=(id,state,quote,place=null)=>[id,'collective',state,place,quote]
export const finalBook9Reviews=[{book:9,chapter:1,scenes:[
  ['Breunor asks knighthood at Arthur’s court','direct',[
    p('la-cote-male-taile','Arrives in a rich ill-fitting coat and gives his birth name Breunor le Noire.','my name is Breunor le Noire','arthur-la-cote-arrival-court'),
    p('arthur','Asks the young petitioner’s name.','What is your name','arthur-la-cote-arrival-court'),
    p('kay','Mocks the coat and supplies the La Cote Male Taile nickname.','in mockage ye shall be called','arthur-la-cote-arrival-court'),
  ],'This living new petitioner is not Breunor of Pluere, whose beheading was explicit. The coat’s shape is not a physical deformity of the wearer. No current knighting has happened yet.'],
  ['The story of the murdered father and the torn coat','direct',[
    p('arthur','Asks why the youth wears the damaged rich coat.','for what cause wearest thou that rich coat','arthur-la-cote-arrival-court'),
    p('la-cote-male-taile','Reports his father’s murder and vows to retain the cut coat until avenged.','this same coat had my father on','arthur-la-cote-arrival-court'),
    p('kay','Remains at the immediate explanation of his mockery’s target.',{from:'Breunor asks knighthood at Arthur’s court',text:'in mockage ye shall be called',reason:'Arthur’s question directly continues the youth’s initial reception in the same court before any dismissal.'},'arthur-la-cote-arrival-court'),
  ],'The dead father and sleeping-hunt killer are reported past participants, not physically present. The torn cloth is an actual memorial item, not new wounds inflicted on the son. The father’s identity is not supplied here.'],
  ['Lamorak and Gaheris commend the youth','direct',[
    p('lamorak','Recommends knighting the promising youth, comparing Launcelot’s arrival.','Sir Lamorak and Sir Gaheris','arthur-la-cote-arrival-court'),
    p('gaheris','Joins the recommendation and praise of Launcelot.','it were well done to make him knight','arthur-la-cote-arrival-court'),
    p('arthur','Promises to knight the youth tomorrow at their request.','to-morrow at your request','arthur-la-cote-arrival-court'),
    p('la-cote-male-taile','Receives support for his petition.','him beseemeth well of person','arthur-la-cote-arrival-court'),
    p('kay','Stays through the immediate court discussion.',{from:'The story of the murdered father and the torn coat',text:'this same coat had my father on',reason:'The recommendations directly answer the youth’s explanation during the same reception.'},'arthur-la-cote-arrival-court'),
  ],'Launcelot’s former arrival and current global praise are reported comparisons, not his witnessed presence. The knighting remains a promise until the king returns from the hunt.'],
  ['Arthur departs to hunt','direct',[
    p('arthur','Rides with knights to pursue a hart the next morning.','thither rode King Arthur','arthur-la-cote-hunting-grounds'),
    g('arthur-la-cote-hunt-company','Accompanies the king on the hunt.','a company of his knights','arthur-la-cote-hunting-grounds'),
    ['arthur-la-cote-hunt-hart','animal','Is found and pursued, with no confirmed death yet.','arthur-la-cote-hunting-grounds','an hart found'],
    p('la-cote-male-taile','Stays behind with Guenever rather than joining the hunt.','was there left behind','arthur-la-cote-queen-household'),
    p('guenever','Remains with the youth during Arthur’s absence.','with Queen Guenever','arthur-la-cote-queen-household'),
  ],'No knighting is inserted before the departure. The huntsmen and queen’s remaining knights are distinct current parties, not every named adviser automatically in both.'],
  ['The lion escapes its tower','direct',[
    ['la-cote-escaped-lion','animal','Breaks out of the stone tower and charges before the queen.','arthur-la-cote-queen-household','he at that time brake loose'],
    p('guenever','Cries, flees and asks her knights for rescue.','she cried and fled',null),
    g('guenever-lion-twelve-remaining-knights','Remains when the other attending knights flee.','but twelve that abode','arthur-la-cote-queen-household'),
    g('guenever-lion-fleeing-knights','Flees from the loose lion.','all the other fled',null),
    p('la-cote-male-taile','Remains at the household as the danger erupts.',{from:'Arthur departs to hunt',text:'was there left behind',reason:'The sudden escape interrupts the same morning with the youth expressly left with the queen, before he immediately draws on the lion.'},'arthur-la-cote-queen-household'),
  ],'The original knightly group splits into twelve staying and an unspecified remainder fleeing. The lion is physical, not a metaphor or a conjuration inferred without evidence.'],
  ['The youth kills the lion','direct',[
    p('la-cote-male-taile','Draws, confronts the lion and splits its head with the sword.','clave his head in sunder','arthur-la-cote-queen-household'),
    ['la-cote-escaped-lion','body','Is killed by the head-cleaving blow.','arthur-la-cote-queen-household','dashed to the earth'],
    p('guenever','Receives news the young man killed the lion.','told the queen','guenever-lion-flight-refuge'),
    g('guenever-lion-twelve-remaining-knights','Stays through the youth’s defence.',{from:'The lion escapes its tower',text:'but twelve that abode',reason:'The youth immediately meets the beast after their decision to stay, with no further flight narrated.'},'arthur-la-cote-queen-household'),
  ],'The queen hears a report after her flight, not necessarily witnesses every stroke at close range. The boy’s coward-knights taunt is his judgment, not proof the twelve remaining knights fled too.'],
  ['Arthur returns and makes him knight','direct',[
    p('arthur','Returns, hears the queen’s account and actually knights the youth.','forthwithal made him knight','arthur-la-cote-return-court'),
    p('guenever','Tells the returning king the lion adventure.','the queen told him','arthur-la-cote-return-court'),
    p('la-cote-male-taile','Receives the promised order after the rescue.','he shall prove a noble man','arthur-la-cote-return-court'),
  ],'This performs the knighting, distinct from yesterday’s promise. The king’s future confidence in fidelity is not an already achieved lifetime record.'],
  ['The new knight accepts Kay’s name','direct',[
    p('la-cote-male-taile','Requests exclusive use of the nickname Kay gave.','call me by none other name','arthur-la-cote-return-court'),
    p('arthur','Agrees to the chosen public name.','I assent me well thereto','arthur-la-cote-return-court'),
    g('la-cote-nickname-court-knights','Is addressed by the young knight’s naming request.','all the knights of your court','arthur-la-cote-return-court'),
    p('guenever','Remains after her report and the knighting.',{from:'Arthur returns and makes him knight',text:'the queen told him',reason:'The nickname request directly follows the ceremony in the same returning court reception.'},'arthur-la-cote-return-court'),
  ],'The self-adopted name now differs from Kay’s original mockery. The naming does not create another Breunor or prove Kay personally attends the returning ceremony.'],
]},{book:9,chapter:2,scenes:[
  ['The messenger brings the black shield','direct',[
    p('maledisant','Arrives bearing a black shield with a white hand holding a sword.','there came a damosel into the court','arthur-la-cote-return-court'),
    p('arthur','Asks the visitor’s origin and purpose.','he asked her from whence she came','arthur-la-cote-return-court'),
  ],'The hand and sword are painted device, not a severed physical hand or an additional carried weapon. The maiden is named Maledisant later; the internal key must not disclose that prematurely.'],
  ['The wounded owner’s unfinished quest','direct',[
    p('maledisant','Explains the mortally wounded shield owner’s command to seek a successor.','he commanded me to bear this shield','arthur-la-cote-return-court'),
    p('arthur','Hears the unfinished quest’s account.','to the court of King Arthur','arthur-la-cote-return-court'),
  ],'The two former combatants are absent reported people. The owner believed he must die, but this does not supply a witnessed death, exact current place or known personal name. A drawn duel is not a secret clear victory.'],
  ['Arthur offers the adventure','direct',[
    p('arthur','Invites a volunteer to undertake the shield quest.','will take upon him to welde this shield','arthur-la-cote-return-court'),
    g('la-cote-shield-quest-silent-court','Initially gives no answer to the invitation.','not one that would speak one word','arthur-la-cote-return-court'),
    p('maledisant','Waits with the shield through the king’s invitation.',{from:'The wounded owner’s unfinished quest',text:'he commanded me to bear this shield',reason:'The king directly offers the adventure just explained, before Kay takes up the shield.'},'arthur-la-cote-return-court'),
  ],'The silence is temporary, not proof no one ever accepts. The messenger is physically still present, while the prior owner is not.'],
  ['Kay handles the shield and refuses the quest','direct',[
    p('kay','Takes the shield to examine it but refuses the undertaking.','not to that intent','arthur-la-cote-return-court'),
    p('maledisant','Questions his name and rejects him as insufficient for the quest.','lay down that shield','arthur-la-cote-return-court'),
    p('arthur','Remains at the public offer while Kay examines the shield.',{from:'Arthur offers the adventure',text:'will take upon him to welde this shield',reason:'Kay’s handling directly answers the king’s offer in the same court without the king departing.'},'arthur-la-cote-return-court'),
  ],'Handling is not acceptance of the quest or permanent possession. Her judgment of Kay’s prowess is a character’s claim. The shield is not Kay’s own arms.'],
  ['La Cote Male Taile accepts the shield','direct',[
    p('la-cote-male-taile','Volunteers for his first adventure if he can learn its direction.','I will take the shield','arthur-la-cote-return-court'),
    p('maledisant','Inspects the waiting knights and receives the new volunteer.','beheld many of those knights','arthur-la-cote-return-court'),
    g('la-cote-shield-quest-silent-court','Remains under the maiden’s inspection before the youth speaks.','many of those knights','arthur-la-cote-return-court'),
    p('arthur','Stays through the response to his invitation.',{from:'Kay handles the shield and refuses the quest',text:'not to that intent',reason:'The volunteering follows Kay’s refusal before the king’s later express warning.'},'arthur-la-cote-return-court'),
    p('kay','Remains after his refusal while the youth volunteers.',{from:'Kay handles the shield and refuses the quest',text:'not to that intent',reason:'The maiden stands still before the next volunteer in the same court, and Kay has not departed.'},'arthur-la-cote-return-court'),
  ],'The volunteer takes the obligation rather than receiving a new knighthood. The narration has not yet supplied the remote destination or a completed physical armour change.'],
  ['The messenger warns the new knight','direct',[
    p('maledisant','Learns the nickname and threatens that his skin will be cut like his coat.','thy skin shall be as well hewn','arthur-la-cote-return-court'),
    p('la-cote-male-taile','Names himself and accepts the risk without seeking her salve.','I will ask you no salve','arthur-la-cote-return-court'),
    ...[['arthur','Continues overseeing the accepted first adventure.'],['kay','Hears the exchange following his own rejected handling of the shield.']].map(([id,state])=>p(id,state,{from:'La Cote Male Taile accepts the shield',text:'I will take the shield',reason:'The naming and warning immediately answer the same court volunteer before departure.'},'arthur-la-cote-return-court')),
  ],'The threatened cutting is not an actual new wound. The salve answer is bravado, not a later medical refusal to be imposed universally.'],
  ['The horses and equipment brought','direct',[
    p('la-cote-male-taile','Receives his horses and equipment, arms and takes leave.','anon he was armed and took his leave','arthur-la-cote-return-court'),
    g('la-cote-two-equipping-squires','Brings the youth’s horses, armour and spears.','two squires','arthur-la-cote-return-court'),
    ...[['maledisant','Waits for the armed volunteer to accompany her.'],['arthur','Stays to give the departing knight a final warning.'],['kay','Remains through the preparation after the public exchange.']].map(([id,state])=>p(id,state,{from:'The messenger warns the new knight',text:'I will ask you no salve',reason:'Forthwithal marks the equipment arriving into this uninterrupted court exchange.'},'arthur-la-cote-return-court')),
  ],'Great horses is plural without an exact count or colour. The two squires are not automatically Gareth’s earlier two introducing attendants.'],
  ['The departure despite Arthur’s warning','direct',[
    p('arthur','Warns against the hard quest before the youth departs.','that hard adventure','arthur-la-cote-return-court'),
    p('la-cote-male-taile','Insists on following his first adventure, catches the maiden and receives insults.','he overtook the damosel','la-cote-first-adventure-road'),
    p('maledisant','Leaves and insults the pursuing companion.','missaid him in the foulest manner','la-cote-first-adventure-road'),
  ],'The king remains behind while the pair travels. The equipping squires’ departure with them is not stated. Her later courier is not yet silently assigned to one of these squires.'],
]},{book:9,chapter:3,scenes:[
  ['Kay sends Dagonet after the new knight','direct',[
    p('kay','Equips Dagonet and sends him to challenge the novice.','Sir Kay ordained Sir Dagonet','arthur-la-cote-return-court'),
    p('dagonet','Rides armed after the pair and calls for a joust.','cried and bad him make him ready','la-cote-first-adventure-road'),
    p('la-cote-male-taile','Receives the pursuing challenger’s call.','when he saw La Cote Male Taile','la-cote-first-adventure-road'),
  ],'The dispatch and road encounter have different endpoints. King’s fool is Dagonet’s office, not permission to infer a diagnosis or a second fool character.'],
  ['Dagonet unhorsed and the messenger’s mockery','direct',[
    p('la-cote-male-taile','Throws Dagonet over the horse’s croup.','smote Sir Dagonet over his horse’s croup','la-cote-first-adventure-road'),
    p('dagonet','Falls in the novice’s first joust, without a stated death.','Sir Dagonet','la-cote-first-adventure-road'),
    p('maledisant','Mocks the status of his opponent and continues reproaching him on the ride.','thus she rode long, and chid','la-cote-first-adventure-road'),
  ],'The insult describes her reaction, not an objective loss of the accomplished joust. Dagonet is not a companion automatically carried into the subsequent long ride.'],
  ['Bleoberis unhorses La Cote Male Taile','direct',[
    p('bleoberis','Arrives and throws the youth horse and man.','Sir Bleoberis smote him so sore','la-cote-bleoberis-road'),
    p('la-cote-male-taile','Falls with his horse in the course.','horse and all fell to the earth','la-cote-bleoberis-road'),
    p('maledisant','Travels with the novice at the next encounter.',{from:'Dagonet unhorsed and the messenger’s mockery',text:'thus she rode long, and chid',reason:'The ensuing course interrupts their shared ride and she immediately rebukes the fallen companion.'},'la-cote-bleoberis-road'),
  ],'The horse’s fall is not a confirmed fatality. No mounted defeat itself ends the accepted quest.'],
  ['The refused challenge on foot','direct',[
    p('la-cote-male-taile','Rises, draws sword and requests a foot fight, then defends his dignity after refusal.','dressed his shield, and drew his sword','la-cote-bleoberis-road'),
    p('bleoberis','Declines foot combat at this time.','I will not fight upon foot','la-cote-bleoberis-road'),
    p('maledisant','Is named and abuses the young knight after the fall.','the damosel Maledisant','la-cote-bleoberis-road'),
  ],'The mare’s-son language concerns the horse and does not establish it dead. Maledisant’s name is now available. No full sword battle occurs despite the novice’s desire.'],
  ['Palomides gives the young knight another fall','direct',[
    p('palamides','Meets the pair after two days and unhorses the youth, declining foot combat.','Sir Palomides and encountered with him','la-cote-palomides-road'),
    p('la-cote-male-taile','Accepts the fall without considering himself dishonoured by a renowned opponent.','a fall of Sir Palomides','la-cote-palomides-road'),
    p('maledisant','Mocks his inability to stay mounted and interprets the refusal as disdain.','disdain and scorn','la-cote-palomides-road'),
  ],'Palomides is the source spelling of Palamides, pending canonical alias consolidation. The same-wise wording reprises a fall, not Bleoberis still present. No death or actual further wound is stated.'],
  ['Mordred joins Maledisant’s company','direct',[
    p('mordred','Joins the maiden’s travelling company as Gawaine’s brother.','there came Sir Mordred','la-cote-mordred-shared-road'),
    p('maledisant','Receives the new knight into the company.','fellowship with the damosel Maledisant','la-cote-mordred-shared-road'),
    p('la-cote-male-taile','Continues following the maiden when Mordred joins.',{from:'Palomides gives the young knight another fall',text:'a fall of Sir Palomides',reason:'The meanwhile arrival joins the established travelling pair; there is no dismissal of the quest’s accepted knight.'},'la-cote-mordred-shared-road'),
  ],'Gawaine is an absent relative, not a fourth rider. Joining this company is not new kinship or moral rehabilitation by the narrator.'],
  ['The castle’s custom and the two guardians','direct',[
    p('la-cote-male-taile','Reaches Castle Orgulous with the company.','they came afore the Castle Orgulous','castle-orgulous-approach'),
    p('mordred','Arrives before the compulsory challenge.','they came afore','castle-orgulous-approach'),
    p('maledisant','Travels to the castle approach with the knights.','against them','castle-orgulous-approach'),
    p('orgulous-first-guardian','Comes out as the first of two castle challengers.','two knights against them','castle-orgulous-approach'),
    p('orgulous-second-guardian','Comes out as the second guardian.','there came out two knights','castle-orgulous-approach'),
  ],'The custom is compulsory joust, captivity or loss of equipment, not proof the whole travelling party is imprisoned now. Castle Orgulous is not automatically Belliance le Orgulus’s dwelling.'],
  ['Mordred falls and the second pair exchange horses','direct',[
    p('mordred','Is unhorsed by the foremost guardian.','smote Sir Mordred down','castle-orgulous-approach'),
    p('orgulous-first-guardian','Throws Mordred in the first course.','that knight of the castle','castle-orgulous-approach'),
    p('la-cote-male-taile','Falls with the second guardian and mounts that opponent’s horse.','either of them took other’s horses','castle-orgulous-approach'),
    p('orgulous-second-guardian','Falls with the novice and takes his horse in the exchange.','horse and all, to the earth','castle-orgulous-approach'),
    p('maledisant','Watches her companions’ courses.',{from:'The castle’s custom and the two guardians',text:'they came afore the Castle Orgulous',reason:'The two courses directly meet the arriving three-person company, without departure by the guide.'},'castle-orgulous-approach'),
  ],'The horses are exchanged in actual possession, not both killed in their falls. The youth’s next mount is the second guardian’s, a custody detail that must survive later references to his horse.'],
  ['The first guardian grievously wounded','direct',[
    p('la-cote-male-taile','Charges the first guardian and throws him with severe wounds.','wounded him passing sore','castle-orgulous-approach'),
    p('orgulous-first-guardian','Falls deathlike after the novice’s attack.','as he had been dead','castle-orgulous-approach'),
    ...[['orgulous-second-guardian','Remains mounted nearby before fleeing next.'],['mordred','Stays after his earlier fall as the novice avenges it.'],['maledisant','Continues observing the roadside challenge.']].map(([id,state])=>p(id,state,{from:'Mordred falls and the second pair exchange horses',text:'either of them took other’s horses',reason:'The new course directly continues this same two-guardian encounter, without a departure yet.'},'castle-orgulous-approach')),
  ],'As dead is not a confirmed death. This first guardian must not automatically become the second, whose ensuing killing is explicit.'],
  ['The second guardian pursued and slain in the castle','direct',[
    p('la-cote-male-taile','Pursues the fleeing second guardian inside and kills him.','rode after him into the Castle Orgulous','castle-orgulous-interior'),
    ['orgulous-second-guardian','body','Flees into the castle and is killed there.','castle-orgulous-interior','La Cote Male Taile slew him'],
  ],'Mordred and Maledisant remain outside in the later waiting scene; they are not carried inside with the pursuit. The slain guardian had taken the novice’s original horse, while the pursuer rides the exchanged mount.'],
]},{book:9,chapter:4,scenes:[
  ['The hundred knights close around La Cote Male Taile','direct',[
    p('la-cote-male-taile','Is surrounded and attacked inside the castle.','assailed him','castle-orgulous-interior'),
    g('orgulous-hundred-assailing-knights','Closes around the intruder in a hundred-knight force.','an hundred knights about him','castle-orgulous-interior'),
  ],'The hundred are an attacking force, not the king titled with a hundred knights. The previously slain guardian is not living in this new cohort.'],
  ['The horse sent out of the gate','direct',[
    p('la-cote-male-taile','Dismounts to save the horse, sends it through the gate and fights with his back to a chamber wall.','his back unto a lady’s chamber-wall','castle-orgulous-chamber-wall-outside'),
    ['la-cote-orgulous-exchanged-guardian-horse','animal','Is sent alive out of the gate before attackers can kill it.','castle-orgulous-gate-outside','put him out of the gate'],
    g('orgulous-hundred-assailing-knights','Presses the defender after he dismounts.','he hurled in among them','castle-orgulous-chamber-wall-outside'),
  ],'Should be slain is danger averted, not death. This horse is the exchanged second guardian’s mount, now called the youth’s by current possession. The lady whose chamber adjoins the fight is introduced directly next.'],
  ['The lady ties the horse at her postern','direct',[
    p('orgulous-escape-helping-lady','Slips through her postern, secures the horse and returns to watch the fight.','went unto her chamber slily again','castle-orgulous-helping-lady-chamber'),
    ['la-cote-orgulous-exchanged-guardian-horse','animal','Is found outside and tied to the postern for escape.','castle-orgulous-helping-lady-postern','tied him to the postern'],
    p('la-cote-male-taile','Continues fighting at the adjoining wall.','as he stood and fought','castle-orgulous-chamber-wall-outside'),
    g('orgulous-hundred-assailing-knights','Continues the massed assault.','one knight fought against an hundred knights','castle-orgulous-chamber-wall-outside'),
  ],'The lady is a new helper distinct from Maledisant waiting outside with Mordred. The postern is a real physical escape route, not a teleported horse.'],
  ['The lady offers a way of escape','direct',[
    p('orgulous-escape-helping-lady','Calls from the window and explains the horse waits at the postern.','a window behind his back','castle-orgulous-helping-lady-window'),
    p('la-cote-male-taile','Hears the route out while defending himself.','Thou knight, thou fightest wonderly well','castle-orgulous-chamber-wall-outside'),
    g('orgulous-hundred-assailing-knights','Continues pressing the defender below the window.',{from:'The lady ties the horse at her postern',text:'one knight fought against an hundred knights',reason:'The window advice is given during this ongoing fight without the attackers dispersing.'},'castle-orgulous-chamber-wall-outside'),
  ],'The prediction of death if he stays is a warning, not an actual fatality. The horse’s tied endpoint remains the postern rather than the lady’s window.'],
  ['The charge through the press to the postern','direct',[
    p('la-cote-male-taile','Advances through the thick press with sword and shield.','through the thickest press he thrulled','castle-orgulous-postern-approach'),
    g('orgulous-hundred-assailing-knights','Is forced back as the defender pushes through.','through them','castle-orgulous-chamber-wall-outside'),
    p('orgulous-escape-helping-lady','Remains at the window during the escape she directs.',{from:'The lady offers a way of escape',text:'a window behind his back',reason:'His charge immediately answers her window advice, with no departure by the watching helper.'},'castle-orgulous-helping-lady-window'),
  ],'The action supplies no individual dead attackers yet in this cut. Moving through the press is physical travel toward the postern, not already a completed mounted escape.'],
  ['Two gate guards slain and the escape','direct',[
    p('la-cote-male-taile','Kills two gate defenders, remounts and rides away.','he won his horse and rode from them',null),
    ['orgulous-two-slain-postern-guards','body','Is killed at the postern in the first two strokes.','castle-orgulous-helping-lady-postern','he slew two of the knights'],
    g('orgulous-two-fleeing-postern-guards','Flees from the four-person gate force.','the other fled',null),
    ['la-cote-orgulous-exchanged-guardian-horse','animal','Carries the knight out from the tied postern position.',null,'won his horse'],
  ],'Four gate defenders split into two dead and two fleeing and may overlap the hundred. The later Arthurian report totals twelve killed within the castle; this is a reported total, not ten additional visible bodies or proof the first outside guardian died.'],
  ['The companions see him return','direct',[
    p('maledisant','Assumes the missing companion dead or captured, then sees him returning.','I ween my foolish knight','castle-orgulous-outside-waiting-companions'),
    p('mordred','Waits with the maiden and sees the returning rider.','said to Sir Mordred','castle-orgulous-outside-waiting-companions'),
    p('la-cote-male-taile','Rides back alive to the waiting pair.','where he came riding','castle-orgulous-outside-waiting-companions'),
  ],'The prior pessimistic assumption is disproved by his actual arrival. Mordred did not share the intruder’s interior battle.'],
  ['Maledisant rejects his account','direct',[
    p('la-cote-male-taile','Reports his escape and offers that it can be verified.','That may ye prove','castle-orgulous-outside-waiting-companions'),
    p('maledisant','Calls the account false and claims he was let pass as contemptible.','Thou liest falsely','castle-orgulous-outside-waiting-companions'),
    p('mordred','Remains with the returned companion during the dispute.',{from:'The companions see him return',text:'said to Sir Mordred',reason:'The report immediately follows the arrival at the same waiting pair before the courier is sent.'},'castle-orgulous-outside-waiting-companions'),
  ],'The accusation is contradicted by the following independent report and must not become an objective coward status. The dead knights are only mentioned here, not corpses in the waiting scene.'],
  ['The courier investigates the castle','direct',[
    p('maledisant-courier','Goes back to the castle and asks about the escape.','a courier of hers that rode alway with her','castle-orgulous-investigation-place'),
    g('orgulous-surviving-reporting-knights','Curses the escaped man and reports twelve of its best slain.','he hath slain here twelve of our best knights','castle-orgulous-investigation-place'),
    p('maledisant','Sends her courier and waits outside for verification.','she sent a courier of hers','castle-orgulous-outside-waiting-companions'),
    ...[['mordred','Waits with the maiden while her courier investigates.'],['la-cote-male-taile','Remains outside with the company while his account is checked.']].map(([id,state])=>p(id,state,{from:'Maledisant rejects his account',text:'That may ye prove',reason:'The courier is sent to verify the just-disputed account; no departure by the waiting companions occurs before he returns to them.'},'castle-orgulous-outside-waiting-companions')),
  ],'The courier’s prior habitual attendance is disclosed now; do not retroactively certify every earlier scene’s full cast from it. The survivors may overlap original assailants and gate defenders, not a brand-new whole force. Launcelot and Tristram are absent comparisons.'],
  ['The report silences Maledisant','direct',[
    p('maledisant-courier','Returns and confirms the feat.','told her all how Sir La Cote Male Taile had sped','castle-orgulous-outside-waiting-companions'),
    p('maledisant','Lowers her head and falls mostly silent.','said little','castle-orgulous-outside-waiting-companions'),
    ...[['mordred','Waits for the report before defending the novice.'],['la-cote-male-taile','Remains with the pair while his account is checked.']].map(([id,state])=>p(id,state,{from:'The courier investigates the castle',text:'she sent a courier of hers',reason:'The courier’s round trip verifies the just-disputed account; the waiting company has not departed or changed membership.'},'castle-orgulous-outside-waiting-companions')),
  ],'The returning courier rejoins the waiting party rather than moving the companions inside the castle. Lowering the head is embarrassment, not unconsciousness.'],
  ['Mordred defends the young knight’s promise','direct',[
    p('mordred','Explains that youthful riding needs practice while praising the novice’s sword prowess.','he is a good knight','la-cote-post-orgulous-road'),
    p('maledisant','Receives the rebuke for her treatment of the companion.','Sir Mordred to the damosel','la-cote-post-orgulous-road'),
    p('la-cote-male-taile','Continues riding with the now-defended company.','Thus they rode sure talking by the way together','la-cote-post-orgulous-road'),
    p('maledisant-courier','Continues with the maiden after delivering the report.',{from:'The report silences Maledisant',text:'told her all how Sir La Cote Male Taile had sped',reason:'The company resumes the shared ride and the courier has just been explicitly described as habitually riding with her.'},'la-cote-post-orgulous-road'),
  ],'Mordred’s explanation of past Launcelot and young knights is reported general argument, not new present deaths or Bleoberis and Palamides accompanying this ride. The youth’s riding weakness is a current skill judgment, not permanent incapacity.'],
  ['The turn to Launcelot','commentary',[],
    'The narrator changes strands without moving Launcelot physically into the travelling company or ending the shield quest.'],
]},{book:9,chapter:5,scenes:[
  ['Launcelot hears of the black-shield quest','direct',[
    p('launcelot','Arrives at Arthur’s court and hears of the lion rescue and shield undertaking.','he was come to the court of King Arthur','arthur-launcelot-black-shield-news-court'),
  ],'No individual teller or physical presence of Arthur is supplied. The lion and departed youth are absent subjects of the report.'],
  ['The recalled rescue of Maledisant’s shield','direct',[
    p('launcelot','Blames allowing the novice to go and recalls Tristram rescuing this shield from Breuse.','said Sir Launcelot unto many of his fellows','arthur-launcelot-black-shield-news-court'),
    g('launcelot-black-shield-court-fellows','Hears the explanation and regrets the departure.','many knights were sorry','arthur-launcelot-black-shield-news-court'),
  ],'This retrospective shield rescue differs from the earlier fair-child rescue before the Blamore trial; preserve both printed readings and the continuity finding rather than silently replacing the child with equipment. Maledisant, Breuse, Tristram and Blamore are absent.'],
  ['Launcelot overtakes the company and Mordred leaves','direct',[
    p('launcelot','Overtakes within seven days and defends the abused novice during a day’s ride.','Sir Launcelot rode with them all a day','la-cote-launcelot-shared-road'),
    p('la-cote-male-taile','Receives Launcelot’s support while continuing the quest.','saluted him and the damosel','la-cote-launcelot-shared-road'),
    p('maledisant','Rebukes the novice and then the newcomer who defends him.','rebuked Sir Launcelot','la-cote-launcelot-shared-road'),
    p('mordred','Recognizes Launcelot and leaves the company.','he left their fellowship',null),
    p('maledisant-courier','Continues accompanying the maiden on the shared ride.','with them all a day','la-cote-launcelot-shared-road'),
  ],'The courier’s stated habitual attendance and no prior dismissal support the travelling company, but do not reveal Launcelot’s name to the maiden. Mordred recognizes the newcomer; her later surprise shows she does not. The narrator’s name is not a public introduction.'],
  ['Tristram’s letter about his marriage','summary',[
    p('tristram','Sends a courteous explanation that the Breton marriage is unconsummated.','Sir Tristram sent by a damosel a letter',null),
    p('tristram-launcelot-marriage-letter-maiden','Carries the letter seeking renewed friendship.','by a damosel a letter',null),
  ],'The letter reports intimate conduct and promises future meetings, rather than physically bringing either Isoud into the travelling party. Its sender’s precise writing place and the courier’s delivery route remain unstated.'],
  ['Launcelot withdraws to read and reply','direct',[
    p('launcelot','Leaves the travelling pair to read and write a response.','departed from the damosel and from Sir La Cote Male Taile',null),
    p('maledisant','Is left with the quest’s young knight.','from the damosel','la-cote-launcelot-parting-road'),
    p('la-cote-male-taile','Continues the shield journey while the helper handles the letter.','from Sir La Cote Male Taile','la-cote-launcelot-parting-road'),
  ],'The departure is temporary and deliberate. The letter maiden’s continued waiting until the next morning is shown later, with no exact room or lodging supplied here.'],
  ['The six knights at Pendragon','direct',[
    p('la-cote-male-taile','Reaches Pendragon and unhorses its first challenger.','smote him over his horse’s croup','pendragon-castle-approach'),
    p('maledisant','Travels with the youth to the new castle.','rode with the damosel','pendragon-castle-approach'),
    p('pendragon-first-la-cote-challenger','Is thrown in the first single course.','one of them proffered to joust','pendragon-castle-approach'),
    g('pendragon-other-five-la-cote-guards','Waits with the first challenger as the remaining five of six.','six knights stood afore him','pendragon-castle-approach'),
  ],'The first guardian’s fall is not a death. This Pendragon is a castle name, not Uther appearing alive. The next five-on-one attack is a separate action after the initial course.'],
  ['La Cote Male Taile taken prisoner','direct',[
    p('la-cote-male-taile','Is thrown by five simultaneous spears, seized and led into captivity.','kept him as prisoner','pendragon-prison'),
    g('pendragon-other-five-la-cote-guards','Overwhelms the lone rider and leads him into the castle.','the five knights set upon him all at once','pendragon-prison'),
    p('maledisant','Remains with the defeated quest party at the capture.',{from:'The six knights at Pendragon',text:'rode with the damosel',reason:'The massed attack immediately follows the pair’s arrival; the later equipment recovery explicitly includes finding her at this castle.'},null),
  ],'Capture is actual and alive, not a fatal fall. The maiden’s exact room and whether she too was imprisoned are not specified. The first fallen knight is not asserted to have joined the five.'],
  ['The reply sent and the bridge encounter','direct',[
    p('launcelot','Sends the letter maiden back and defeats a bridge challenger mounted and on foot.','upon his hands and his knees','launcelot-nerovens-bridge'),
    p('tristram-launcelot-marriage-letter-maiden','Departs with the reply for Tristram next morning.','delivered the damosel with letters unto Sir Tristram',null),
    p('nerovens-lile','Challenges at the bridge and is brought to hands and knees after the foot battle.','there was a knight proffered Sir Launcelot to joust','launcelot-nerovens-bridge'),
  ],'The knight is named later. The reply’s contents and delivery completion are not supplied. Neither the fall nor kneeling is death.'],
  ['The defeated knight yields','direct',[
    p('nerovens-lile','Yields alive and asks the victor’s name.','that knight yielded him','launcelot-nerovens-bridge'),
    p('launcelot','Receives him courteously but requires a reciprocal name disclosure.','unless then that ye tell me your name','launcelot-nerovens-bridge'),
  ],'The victor is still unnamed to this opponent. Acceptance of surrender does not confer new knighthood.'],
  ['Nerovens and Launcelot recognize one another','direct',[
    p('nerovens-lile','Names himself as a man knighted by Launcelot and kneels on recognizing him.','my name is Sir Nerovens','launcelot-nerovens-bridge'),
    p('launcelot','Discloses his identity and prevents the attempted foot-kissing.','would not let him','launcelot-nerovens-bridge'),
  ],'Nerovens/Nerovens de Lile are one explicit person. Would have kissed is prevented; their mutual joy does not prove all battle injuries completely healed.'],
  ['The warning of Pendragon’s prisoner','direct',[
    p('nerovens-lile','Warns of Pendragon and a knight captured the previous day with a maiden.','he should not go by the Castle of Pendragon','launcelot-nerovens-bridge'),
    p('launcelot','Hears the report that will prompt his rescue attempt.','told Sir Launcelot','launcelot-nerovens-bridge'),
  ],'The prisoner’s Round Table status is what the informants say, not an actual admission performed for the newly knighted youth. Pendragon’s lord and men are absent subjects, not surrounding this bridge.'],
]},{book:9,chapter:6,scenes:[
  ['Launcelot rides to rescue his fellow','direct',[
    p('launcelot','Identifies the captive as his companion and rides to Pendragon.','came before the Castle of Pendragon','pendragon-launcelot-rescue-approach'),
  ],'The life-risk vow is not a fatality. Nerovens does not accompany him expressly; he later sends a separate messenger to learn the outcome.'],
  ['The six guardians attack together','direct',[
    p('launcelot','Meets six charging knights and breaks the foremost man’s back.','he brake his back insunder','pendragon-launcelot-rescue-approach'),
    p('pendragon-launcelot-first-back-broken-knight','Suffers a broken back in the first impact.','the foremost','pendragon-launcelot-rescue-approach'),
    g('pendragon-launcelot-five-other-guards','Joins the first knight’s simultaneous attack.','three of them hit and three failed','pendragon-launcelot-rescue-approach'),
  ],'The six may overlap the prior six who captured the youth, but no one-to-one mapping is given. The first knight’s catastrophic injury has no explicit death statement here; do not later heal him merely because unnamed guards appear. Three hits and three misses partition the six attempts, not six more men.'],
  ['The second charge and the breaking spear','direct',[
    p('launcelot','Turns back, pierces a second knight and breaks the spear.','therewithal his spear brake','pendragon-launcelot-rescue-approach'),
    p('pendragon-launcelot-second-pierced-knight','Is pierced through breast and back more than an ell.','through the breast and throughout the back','pendragon-launcelot-rescue-approach'),
    g('pendragon-launcelot-four-remaining-guards','Remains as the four still contesting the assault.','another knight','pendragon-launcelot-rescue-approach'),
  ],'The second severe penetration is not given an explicit death time. The active four are the remainder of six after two incapacitations, not a new extra four-knight army.'],
  ['The remaining four unhorsed','direct',[
    p('launcelot','Unhorses the remaining four with separate sword blows and rides inside.','rode hurling into that castle','pendragon-castle-interior'),
    g('pendragon-launcelot-four-remaining-guards','Falls with severe wounds after attacking with swords.','passing sore wounded','pendragon-launcelot-rescue-approach'),
  ],'Four serious wounds are not four explicitly recorded deaths. The knight still rides; no fresh horse death is supplied.'],
  ['Brian de les Isles arms and rides out','direct',[
    p('brian-des-isles','Arms and mounts as Pendragon’s lord and Arthur’s enemy.','Sir Brian de les Isles','pendragon-castle-interior'),
    p('launcelot','Is inside after overcoming the guards.',{from:'The remaining four unhorsed',text:'rode hurling into that castle',reason:'The lord’s immediate arming responds to the intruder just entering his castle.'},'pendragon-castle-interior'),
  ],'Brian is the same source-named de les Isles role pending canonical spelling consolidation, not another automatic lord from a title. The heading’s rides out does not supply a detailed new exterior location beyond the narrated mounting.'],
  ['The battle with Brian','direct',[
    p('launcelot','Falls with his mount and engages the lord on foot.','they avoided their saddles','pendragon-brian-duel-place'),
    p('brian-des-isles','Is thrown horse and man and exchanges sword strokes.','both their horses rashed to the earth','pendragon-brian-duel-place'),
  ],'The local duel is at the castle without a precise yard or gateway specified. Falling mounts are not confirmed killed.'],
  ['Brian yields','direct',[
    p('launcelot','Strikes Brian to his knees and pulls the helm off.','pulled off his helm','pendragon-brian-duel-place'),
    p('brian-des-isles','Yields fearing death and places himself in the victor’s mercy.','he yielded him','pendragon-brian-duel-place'),
  ],'Unhelming is not beheading. The fear he should be slain is averted by submission and does not kill the yielding lord.'],
  ['The prisoners of Pendragon released','direct',[
    p('launcelot','Compels release, finds thirty Arthurian knights and forty ladies, then departs.','then he rode his way',null),
    p('brian-des-isles','Is made to release all the captives.','made him to deliver all his prisoners','pendragon-prison-release'),
    g('pendragon-thirty-freed-arthurian-knights','Is freed among the thirty knights found inside.','Arthur’s knights thirty','pendragon-prison-release'),
    g('pendragon-forty-freed-ladies','Is released with the male prisoners.','forty ladies','pendragon-prison-release'),
  ],'The totals may include the youth and his guide rather than being seventy additional people. No named roster or completed Round Table admission is created by the Arthur’s-knights description. The rescuer’s departure precedes the castle’s later name revelation.'],
  ['La Cote Male Taile regains his equipment','direct',[
    p('la-cote-male-taile','Recovers horse, harness and contact with his guide after release.','he gat his horse, and his harness','pendragon-prison-release'),
    p('maledisant','Rejoins the freed knight for the quest.','his Damosel Maledisant','pendragon-prison-release'),
  ],'His-guide language does not make the woman an owned object. The recovered mount is not automatically a new horse; the prior exchanged-horse custody remains relevant.'],
  ['Nerovens’ messenger reveals Launcelot’s name','direct',[
    p('nerovens-pendragon-inquiring-maiden','Comes to learn the outcome and names Launcelot to the castle company.','it was Sir Launcelot','pendragon-prison-release'),
    p('brian-des-isles','Is glad the victor was a knight of such renown.','Sir Brian full glad','pendragon-prison-release'),
    p('brian-des-isles-wife','Shares the glad response to the name.','so was his lady','pendragon-prison-release'),
    g('brian-pendragon-surviving-knights','Marvels at the rescue and welcomes the victor’s identity.','all his knights','pendragon-prison-release'),
  ],'Nerovens is the absent sender, not travelling inside this reception. The active knights may overlap surviving wounded guards without proving the two catastrophic injuries healed. The lord’s wife is newly explicit and distinct from Maledisant and the earlier Orgulous helper.'],
  ['Maledisant learns whom she rebuked','direct',[
    p('maledisant','Learns the travelling defender’s identity and regrets having called him coward.','then was she passing heavy','pendragon-prison-release'),
    p('la-cote-male-taile','Shares the new knowledge that their former companion was Launcelot.','La Cote Male Taile understood','pendragon-prison-release'),
    p('nerovens-pendragon-inquiring-maiden','Remains as the source of the immediately received revelation.',{from:'Nerovens’ messenger reveals Launcelot’s name',text:'it was Sir Launcelot',reason:'The pair’s reaction directly follows her disclosure at the same castle release, before they ride after the rescuer.'},'pendragon-prison-release'),
  ],'This explicitly times their recognition after Launcelot has left. Narrator naming earlier did not mean he introduced himself to them on the road. Regret is not yet the spoken apology next chapter.'],
]},{book:9,chapter:7,scenes:[
  ['The companions overtake Launcelot','direct',[
    p('la-cote-male-taile','Rides after the rescuer and thanks him on catching up within two miles.','within two mile they overtook him','pendragon-launcelot-rejoining-road'),
    p('maledisant','Apologizes and recalls seeking both famous knights and Tristram’s shield rescue.','cried Sir Launcelot mercy','pendragon-launcelot-rejoining-road'),
    p('launcelot','Receives the pursuing pair’s thanks and the maiden’s apology.','saluted him, and thanked him','pendragon-launcelot-rejoining-road'),
  ],'Her shield recollection preserves the child-versus-shield continuity conflict rather than correcting the earlier narrative. Her comparative praise does not physically bring Tristram into the company. The courier’s return ride is not separately stated here.'],
  ['The source of Launcelot’s disclosed name','direct',[
    p('launcelot','Asks who disclosed the name and blames the breach.','who told you my name','pendragon-launcelot-rejoining-road'),
    p('maledisant','Names the messenger sent by the bridge opponent as her source.','a damosel from a knight','pendragon-launcelot-rejoining-road'),
    p('la-cote-male-taile','Remains with the pair during the name-source discussion.',{from:'The companions overtake Launcelot',text:'within two mile they overtook him',reason:'The question directly follows the pair’s thanks at the same overtaking meeting.'},'pendragon-launcelot-rejoining-road'),
  ],'Nerovens’s role in telling his messenger is Launcelot’s inference, not another witnessed conversation. Neither Nerovens nor his messenger is physically in this exchange.'],
  ['Launcelot requires an end to the rebukes','direct',[
    p('launcelot','Agrees to ride only if the maiden stops abusing the novice.','not rebuke this knight','pendragon-launcelot-rejoining-road'),
    p('maledisant','Receives the condition for renewed companionship.','upon this covenant','pendragon-launcelot-rejoining-road'),
    p('la-cote-male-taile','Is defended as a promising knight worthy of rescue.','he is a good knight','pendragon-launcelot-rejoining-road'),
  ],'Launcelot explains his protective motive without saying the youth was dead or that every adventure is completed. The condition is not a magical enforced personality change.'],
  ['Maledisant explains her concern','direct',[
    p('maledisant','Claims love and fear for the youth’s life motivated the insults intended to drive him away.','never for no hate','pendragon-launcelot-rejoining-road'),
    p('launcelot','Hears the motive offered to both men.','unto you and to him both','pendragon-launcelot-rejoining-road'),
    p('la-cote-male-taile','Receives the explanation that she feared his youth and risk.','jealousy that I had of his life','pendragon-launcelot-rejoining-road'),
  ],'This is her own account of motives, not proof the earlier abuse was harmless or welcomed. The prediction that a young knight cannot finish is not an achieved failure.'],
  ['The name Bienpensant bestowed','direct',[
    p('launcelot','Calls the maiden Bienpensant in response to her explanation.','I will call you the Damosel Bienpensant','pendragon-launcelot-rejoining-road'),
    p('maledisant','Receives a new appreciative name while remaining the same woman.','Damosel Maledisant','pendragon-launcelot-rejoining-road'),
    p('la-cote-male-taile','Remains at the resolution of the rebukes.',{from:'Maledisant explains her concern',text:'unto you and to him both',reason:'The new name directly responds to the explanation given to both men, without the youth leaving.'},'pendragon-launcelot-rejoining-road'),
  ],'Bienpensant is a new alias, not a second companion or a retroactive erasure of Maledisant’s initial name.'],
  ['The fortified bridge on Surluse’s border','direct',[
    p('launcelot','Arrives with the company at the fortified border bridge.','Sir Launcelot and they were at the bridge','surluse-first-fortified-bridge-outside'),
    p('la-cote-male-taile','Carries the challenge shield that triggers restricted entry.','one of you bear','surluse-first-fortified-bridge-outside'),
    p('maledisant','Travels with the knights to the checkpoint.','they rode forth a great while','surluse-first-fortified-bridge-outside'),
    g('surluse-bridge-gentlemen-yeomen','Bars collective passage because of the black shield and permits only one entrant.','gentlemen and yeomen many','surluse-first-fortified-bridge-outside'),
  ],'Surluse’s border is a story region without forced modern coordinates. The shield’s device prompts the custom; the painted hand is not a current physical person or detachable limb.'],
  ['La Cote Male Taile asks to enter alone','direct',[
    p('launcelot','Offers to go first but reluctantly permits the younger knight’s request.','Now go your way','surluse-first-fortified-bridge-outside'),
    p('la-cote-male-taile','Asks to attempt the trial alone and reserves rescue if imprisoned.','let me enter within this fortress','surluse-first-fortified-bridge-outside'),
    p('maledisant','Remains with the companions at the restricted entry.',{from:'The fortified bridge on Surluse’s border',text:'they rode forth a great while',reason:'The choice of entrant immediately follows the gatekeepers’ rule in the same gathered company.'},'surluse-first-fortified-bridge-outside'),
    g('surluse-bridge-gentlemen-yeomen','Stays at the checkpoint while one entrant is selected.',{from:'The fortified bridge on Surluse’s border',text:'gentlemen and yeomen many',reason:'The dialogue decides the permitted entry under the rule just announced; no dispersal is given.'},'surluse-first-fortified-bridge-outside'),
  ],'The conditional death and capture scenarios have not happened. The youth expressly requests the risk rather than being sent against his will.'],
  ['Plaine de Force and Plaine de Amours unhorsed','direct',[
    p('la-cote-male-taile','Enters and throws both brothers in succession.','first La Cote Male Taile smote down','surluse-first-fortified-bridge-inside'),
    p('plaine-force','Is unhorsed in the first course.','Sir Plaine de Force','surluse-first-fortified-bridge-inside'),
    p('plaine-amours','Falls in the second course against the entrant.','Sir Plaine de Amours','surluse-first-fortified-bridge-inside'),
  ],'Launcelot and the maiden stay outside the entry restriction and observe explicitly later; they are not inside fighting these brothers. Neither brother is dead.'],
  ['The wounded knight fights both brothers on foot','direct',[
    p('la-cote-male-taile','Dismounts, suffers wounds to head, breast and shoulders and keeps both attackers before him.','great wounds they gave him','surluse-first-fortified-bridge-inside'),
    p('plaine-force','Joins his brother’s two-sided sword attack.','the two brethren traced and traversed','surluse-first-fortified-bridge-inside'),
    p('plaine-amours','Attempts to flank with the other brother.','to be of both hands','surluse-first-fortified-bridge-inside'),
  ],'These are actual significant wounds, not mockery or a mere near miss. The novice actively prevents being surrounded, without a magical shield effect asserted.'],
  ['The two brothers yield','direct',[
    p('la-cote-male-taile','Redoubles his blows and spares the fallen brothers when they submit.','would have slain them had they not yielded','surluse-first-fortified-bridge-inside'),
    p('plaine-force','Falls wounded and yields alive.','felled them to the earth','surluse-first-fortified-bridge-inside'),
    p('plaine-amours','Submits with his brother to avoid being killed.','yielded them','surluse-first-fortified-bridge-inside'),
  ],'The threatened killing is averted. Surrender does not heal the victor’s existing wounds or establish permanent custody of every brother’s horse.'],
  ['The second bridge and Plenorius','direct',[
    p('la-cote-male-taile','Chooses the best of three horses, rides to the second bridge and fights the third brother.','took the best horse that there was of them three','surluse-plenorius-second-bridge'),
    p('plenorius','Meets the wounded entrant, falls horse and man and contests on foot.','Sir Plenorius','surluse-plenorius-second-bridge'),
    ['la-cote-three-horse-choice-mount','animal','Is selected from the three available horses for the next stage.','surluse-plenorius-second-bridge','the best horse'],
  ],'The selected mount may be his existing horse or either defeated brother’s; no unsupported new ownership identity is fixed. Both later fall without stated mount death. The wounded youth does not receive a cure between bridges.'],
  ['Launcelot and Bienpensant watch the long battle','direct',[
    p('la-cote-male-taile','Continues fighting beyond two hours despite the prior wounds.','two hours and more','surluse-plenorius-second-bridge'),
    p('plenorius','Contests the prolonged duel without rest.','never rested','surluse-plenorius-second-bridge'),
    p('launcelot','Watches and praises the injured novice’s endurance.','ever Sir Launcelot and the damosel beheld them','surluse-second-bridge-observation-place'),
    p('maledisant','Watches with concern at the length and severity.','my knight fighteth passing sore','surluse-second-bridge-observation-place'),
  ],'The two companions can see the second bridge, but no exact route through the restricted first bridge is supplied. Distinct observation and combat positions avoid turning them into active helpers in the duel.'],
]},{book:9,chapter:8,scenes:[
  ['La Cote Male Taile collapses from his wounds','direct',[
    p('la-cote-male-taile','Collapses unable to stand from wounds and blood loss.','what forwounded and what forbled','surluse-plenorius-second-bridge'),
    p('plenorius','Acknowledges the unequal conditions and promises kindness to the fallen novice.','had ye been fresh','surluse-plenorius-second-bridge'),
    ...[['launcelot','Continues watching the exhausted companion’s collapse.'],['maledisant','Remains beside Launcelot during the collapse she feared.']].map(([id,state])=>p(id,state,{section:'book-9-chapter-7',from:'Launcelot and Bienpensant watch the long battle',text:'ever Sir Launcelot and the damosel beheld them',reason:'This meanwhile directly continues the same witnessed fight at the moment the wounded youth falls.'},'surluse-second-bridge-observation-place')),
  ],'Collapse is not death. Plenorius explicitly admits the fresh-versus-wounded disadvantage, rather than claiming an equal-strength victory.'],
  ['Plenorius carries him to the tower for care','direct',[
    p('plenorius','Carries the wounded opponent into his tower and orders wine and treatment.','took him up in his arms','plenorius-tower-treatment-place'),
    p('la-cote-male-taile','Is carried in alive for wound examination and staunching.','to stop his bleeding wounds','plenorius-tower-treatment-place'),
  ],'Kindness and custody coexist: the next challenge calls him a prisoner. Passive treatment orders do not supply named physicians or prove the wound fully healed. The watching companions remain outside, not in the treatment room.'],
  ['The warning of the knight behind','direct',[
    p('la-cote-male-taile','Warns the host a greater knight follows but keeps Launcelot’s name secret.','Ye shall not know for me','plenorius-tower-treatment-place'),
    p('plenorius','Asks the name and vows to meet the unknown follower regardless.','he shall be encountered withal','plenorius-tower-treatment-place'),
  ],'The youth knows the name since Pendragon but deliberately withholds it. This is secrecy, not loss of memory or a new unknown identity for the reader.'],
  ['Launcelot demands the prisoner’s release','direct',[
    p('launcelot','Calls for the prisoner’s release or combat with the tower’s lord.','deliver me the prisoner','surluse-plenorius-second-bridge'),
    p('plenorius','Hears the challenge addressed to him from outside.','Sir Plenorius heard a knight call','plenorius-tower-treatment-place'),
    p('la-cote-male-taile','Remains in the tower after the warning.',{from:'The warning of the knight behind',text:'Ye shall not know for me',reason:'The external call interrupts the continuing tower conversation before Plenorius rides out.'},'plenorius-tower-treatment-place'),
  ],'The distant call bridges two locations; Launcelot does not magically enter the room. Maledisant’s precise position is not supplied in this cut.'],
  ['The charge and the sword battle','direct',[
    p('plenorius','Rides out, falls with his horse and is steadily driven back toward the tower gate on foot.','till he came nigh his tower gate','plenorius-tower-gate-duel'),
    p('launcelot','Falls in the course then gains ground in sword combat.','Sir Launcelot recovered ground upon him','plenorius-tower-gate-duel'),
  ],'The bulls comparison adds no animals to cast. Both horses fall without explicit deaths. The captive youth remains in treatment, not an active second rescuer.'],
  ['Plenorius refuses the first demand to yield','direct',[
    p('launcelot','Demands submission and the prisoner’s release.','yield thee to me, and thy prisoner','plenorius-tower-gate-duel'),
    p('plenorius','Answers with a mighty helm blow instead of words.','struck mightily upon Sir Launcelot’s helm','plenorius-tower-gate-duel'),
  ],'The fire-springing-from-eyes phrase describes impact, not a literal fire injury or new magical attack. Yielding is demanded but not achieved in this first exchange.'],
  ['Plenorius yields the tower and prisoners','direct',[
    p('launcelot','Forces the lord down, receives surrender and takes his pledge.','received him and took his troth','plenorius-tower-gate-duel'),
    p('plenorius','Yields himself, the tower and all its captives.','yielded him, and his tower, and all his prisoners','plenorius-tower-gate-duel'),
  ],'The lord lives and submits. Yielding control is not yet the physically completed release of every captive, nor an automatic eviction from his livelihood.'],
  ['The other three brothers defeated','direct',[
    p('launcelot','Rides to the other bridge and defeats three further brothers mounted and on foot.','made them to yield them unto him','surluse-other-three-brothers-bridge'),
    ...[['pillounes','Pillounes'],['pellogris','Pellogris'],['pellandris','Sir Pellandris']].map(([id,q])=>p(id,`Is unhorsed, beaten on foot and yields alive under the name ${q}.`,q,'surluse-other-three-brothers-bridge')),
  ],'These are three explicitly new brothers, distinct from Plaine de Force, Plaine de Amours and Plenorius. Together they account for Plenorius’s later five brethren. The defeats do not kill them.'],
  ['King Carados and the other prisoners released','direct',[
    p('launcelot','Returns to the tower and releases the captives.','all they were delivered','plenorius-prison-release'),
    p('king-carados','Is found captive and freed, explicitly styled King Carados of Scotland.','King Carados of Scotland','plenorius-prison-release'),
    g('plenorius-other-freed-knights','Is freed with the king from the tower prison.','many other knights','plenorius-prison-release'),
  ],'The king is not the beheaded Carados of the Dolorous Tower. His renewed Scottish title preserves the earlier two-judge tension. No exact capture date or entire named prisoner roster is supplied.'],
  ['La Cote Male Taile refuses the fortresses','direct',[
    p('launcelot','Offers the captured fortresses and bridges to the recovering novice.','would have given him all these fortresses','plenorius-post-release-court'),
    p('la-cote-male-taile','Refuses to deprive Plenorius and asks Arthurian service instead.','I will not have Sir Plenorius’ livelihood','plenorius-post-release-court'),
  ],'The conditional alternative is discussed before the lord explicitly answers next. The gift is refused, so these do not become the novice’s permanent possessions. His ability to speak and approach does not mean wounds fully cured already.'],
  ['The terms of service and conditional Round Table promise','direct',[
    p('launcelot','Requires the lord and five brothers to become Arthur’s men and offers conditional fellowship.','so there be a place voided','plenorius-post-release-court'),
    p('plenorius','Promises attendance and obedience at the next Pentecost.','at the next feast of Pentecost','plenorius-post-release-court'),
    p('la-cote-male-taile','Remains during acceptance of his requested clemency.',{from:'La Cote Male Taile refuses the fortresses',text:'I will not have Sir Plenorius’ livelihood',reason:'Launcelot’s terms directly answer the novice’s refusal before the joint rest period.'},'plenorius-post-release-court'),
  ],'The five brothers are absent intended co-servants rather than all physically confirmed in this conversation. Round Table membership depends on a vacancy and later feast; it has not been conferred now.'],
  ['Rest until the wounds are healed','summary',[
    p('launcelot','Stays for rest and good cheer until his companion recovers.','Sir Launcelot and Sir La Cote Male Taile reposed','plenorius-recovery-lodging'),
    p('la-cote-male-taile','Remains until fully healed of the multiple wounds.','was whole of his wounds','plenorius-recovery-lodging'),
    g('plenorius-recovery-hosting-ladies','Attends the cheerful household during the recovery stay.','many fair ladies','plenorius-recovery-lodging'),
  ],'This is the explicit complete healing, after earlier staunching and collapse. No exact stay length, named healer or new romance with each hosting lady is supplied.'],
]},{book:9,chapter:9,scenes:[
  ['Kay and Brandiles join the company','summary',[
    p('kay','Arrives and joins the companions before their departure within ten days.','Sir Kay, the Seneschal',null),
    p('brandiles','Fellowships with the recovery party and leaves with the Arthurian knights.','Sir Brandiles',null),
    p('launcelot','Leaves the fortresses after the shared rest.','those knights of Arthur’s court',null),
    p('la-cote-male-taile','Departs with his fellow Arthurian knights after recovery.','departed those knights',null),
  ],'The rest ended only after the novice was whole; the ten days is the stated subsequent departure window, not necessarily the total healing time. The maiden’s precise travel is not restated in this collective departure.'],
  ['Brian dispossessed and Pendragon granted to La Cote Male Taile','direct',[
    p('launcelot','Dispossesses Brian for refusing Arthurian service and grants Pendragon to the novice.','he put Sir Brian de les Isles from his lands','pendragon-lordship-transfer'),
    p('brian-des-isles','Loses the Pendragon lands because he will not be retained by Arthur.','would never be withhold with King Arthur',null),
    p('la-cote-male-taile','Receives the castle and its lands.','he gave to Sir La Cote Male Taile','pendragon-lordship-transfer'),
  ],'This completed grant differs from the refused Plenorius livelihood. Brian is dispossessed, not killed. His exact physical departure and destination are not narrated.'],
  ['Nerovens appointed to govern','direct',[
    p('launcelot','Summons Nerovens and appoints him to govern under the new lord.','he made him to have all the rule','pendragon-lordship-transfer'),
    p('nerovens-lile','Receives delegated governance beneath La Cote Male Taile.','under La Cote Male Taile','pendragon-lordship-transfer'),
    p('la-cote-male-taile','Retains the superior lordship while rule is delegated.',{from:'Brian dispossessed and Pendragon granted to La Cote Male Taile',text:'he gave to Sir La Cote Male Taile',reason:'The appointment immediately administers the grant to the travelling companion, without his departure.'},'pendragon-lordship-transfer'),
  ],'The summon-and-appointment sequence is compressed with no exact audience room. Delegated rule is not an independent grant stripping the newly installed lord of ownership.'],
  ['The return and Pentecost admissions','summary',[
    p('launcelot','Returns with the fellowship to Arthur’s court.','they rode to Arthur’s court all wholly together','arthur-la-cote-pentecost-court'),
    p('la-cote-male-taile','Is admitted to the Round Table under the explicit Breunor le Noire identity.','both made Knights of the Table Round','arthur-la-cote-pentecost-court'),
    p('plenorius','Comes for the following Pentecost and receives actual fellowship.','Sir Plenorius and Sir La Cote Male Taile','arthur-la-cote-pentecost-court'),
    p('arthur','Grants great lands to the admitted knights.','King Arthur gave them','arthur-la-cote-pentecost-court'),
  ],'This completes the earlier vacancy-dependent promise to Plenorius and is the novice’s actual admission, separate from his first knighting. The collective return does not supply an exact complete travelling roster for every previously seen knight.'],
  ['The marriage and the name Beauvivante','direct',[
    p('la-cote-male-taile','Marries Maledisant and generally retains his own nickname.','Breunor le Noire wedded','arthur-la-cote-pentecost-court'),
    p('maledisant','Marries the young knight and subsequently is called Beauvivante.','after she was called Beauvivante','arthur-la-cote-pentecost-court'),
  ],'Maledisant, Bienpensant and Beauvivante are successive names for one woman, not three wives. No named officiant or consummation scene is supplied.'],
  ['The later service and vengeance recalled','prolepsis',[],
    'The narrator summarizes later prowess, Launcelot service, Arthurian service by Plenorius’s brothers and the father’s avenged death. No dated vengeance encounter, culprit identity, new corpse or present shared lifetime tableau is supplied.'],
]},{book:9,chapter:10,scenes:[
  ['Bragwaine brings Isoud’s invitation to Brittany','summary',[
    p('isoud-fair','Sends letters inviting Tristram and White Hands to her court.','she sent to him by her maiden Bragwaine','tintagil-isoud-invitation-writing'),
    p('bragwaine','Carries the piteous invitation to Brittany.','by her maiden Bragwaine','brittany-tristram-isoud-invitation'),
    p('tristram','Receives the invitation while in Brittany.','Sir Tristram de Liones that was in Brittany','brittany-tristram-isoud-invitation'),
  ],'The narrator restates Isoud learning of the marriage despite prior letters and renewed grief: do not reset her knowledge. Her offer includes White Hands, but no acceptance or presence of the wife is supplied in this invitation scene.'],
  ['The secret voyage prepared','direct',[
    p('tristram','Asks Kehydius to travel secretly and boards the small vessel with the named company.','therein they went','tristram-kehydius-secret-voyage'),
    p('kehydius','Accepts the secret journey to Cornwall.','ready at all times','tristram-kehydius-secret-voyage'),
    p('bragwaine','Travels on the vessel with the two knights.','Dame Bragwaine','tristram-kehydius-secret-voyage'),
    p('gouvernail','Joins as Tristram’s squire.','Gouvernail, Sir Tristram’s squire','tristram-kehydius-secret-voyage'),
  ],'White Hands is absent from the explicit boarding list despite the invitation. No unnamed crew count or invented arrangement for the wife is supplied.'],
  ['The landing in North Wales','summary',[
    ...[['tristram','Is driven off course to North Wales.'],['kehydius','Arrives with his companion on the Welsh coast.'],['bragwaine','Remains in the off-course ship company.'],['gouvernail','Reaches the Welsh landing with his master.']].map(([id,state])=>p(id,state,'a contrarious wind blew them','north-wales-castle-perilous-landing')),
  ],'The they is the four explicitly aboard the prior vessel. Castle Perilous near this Welsh coast is not automatically Liones’s castle, Chapel Perilous or the slain Breunor’s Pluere. The wind is contrary weather, not proof of deliberate sorcery.'],
  ['The ten-day instructions to the ship’s company','direct',[
    p('tristram','Orders the company to wait ten days, then continue to Cornwall if he has not returned.','Here shall ye abide me these ten days','north-wales-castle-perilous-landing'),
    p('bragwaine','Receives the waiting and onward travel instructions.','with you','north-wales-castle-perilous-landing'),
    p('gouvernail','Is expressly told to remain with the waiting company.','Gouvernail, my squire, with you','north-wales-castle-perilous-landing'),
    p('kehydius','Stays with the group until departing with Tristram next.',{from:'The landing in North Wales',text:'a contrarious wind blew them',reason:'The instructions immediately follow the four-person arrival, before the two knights ride away.'},'north-wales-castle-perilous-landing'),
  ],'The ten-day contingency has not elapsed. Tristram plans adventure before rejoining, but no disappearance or death is established by the instruction.'],
  ['The grieving knight beside the well','direct',[
    p('tristram','Rides over a mile with Kehydius and sees the despondent stranger.','Sir Tristram and Kehydius took their horses','north-wales-lamorak-grieving-well'),
    p('kehydius','Accompanies the forest ride and sighting.','departed from their fellowship','north-wales-lamorak-grieving-well'),
    p('lamorak','Sits armed and sorrowful at the well, not yet named or recognized.','a likely knight armed sitting by a well','north-wales-lamorak-grieving-well'),
    p('lamorak-grieving-well-squire','Rides nearby leading a horse loaded with spears.','a man hoving and riding by him','north-wales-lamorak-grieving-well'),
    ['lamorak-grieving-well-warhorse','animal','Stands tied to an oak near the seated knight.','north-wales-lamorak-grieving-well','a strong mighty horse'],
    ['lamorak-grieving-well-spear-horse','animal','Carries the spear load while led by the attendant.','north-wales-lamorak-grieving-well','an horse laden with spears'],
  ],'The seated knight’s identity is disclosed next chapter; internal Lamorak keys must not reveal it early. His sorrow’s cause is not supplied. Gouvernail and Bragwaine remain at the vessel.'],
  ['The unknown knight challenged','direct',[
    p('tristram','Challenges the stranger to joust against one or both visitors.','with one of us, or with both','north-wales-lamorak-grieving-well'),
    p('lamorak','Answers silently by taking shield, mounting and accepting a spear.','took a great spear of his squire','north-wales-lamorak-grieving-well'),
    p('lamorak-grieving-well-squire','Supplies the mounted knight’s spear.','of his squire','north-wales-lamorak-grieving-well'),
    p('kehydius','Remains the offered second opponent.','both','north-wales-lamorak-grieving-well'),
    ['lamorak-grieving-well-warhorse','animal','Is mounted for the stranger’s answering course.','north-wales-lamorak-grieving-well','lightly he took his horse'],
  ],'A furlong separates preparation for the course, not a new departure from the whole encounter. The squire is explicitly the same nearby attendant, and no verbal identity is yet given.'],
  ['Kehydius wounded and unhorsed','direct',[
    p('kehydius','Takes the first course and suffers a serious wound above the breasts.','sore wounded on high above the paps','north-wales-lamorak-grieving-well'),
    p('lamorak','Overthrows the first visitor in the unnamed course.','Sir Kehydius had a fall','north-wales-lamorak-grieving-well'),
    p('tristram','Gives leave for his companion to joust first.','Do your best','north-wales-lamorak-grieving-well'),
    p('lamorak-grieving-well-squire','Stays beside the spear supply during the first course.',{from:'The unknown knight challenged',text:'took a great spear of his squire',reason:'The first charge immediately follows his equipment service, with no dismissal or departure.'},'north-wales-lamorak-grieving-well'),
  ],'The wound is actual but not fatal. The wounded companion remains physically near the following encounter and should not acquire an instantaneous cure.'],
  ['Tristram thrown from his horse','direct',[
    p('tristram','Is unhorsed, rises ashamed and draws his sword.','smote down Sir Tristram from his horse','north-wales-lamorak-grieving-well'),
    p('lamorak','Takes a larger spear and throws the second challenger.','took a greater spear','north-wales-lamorak-grieving-well'),
    ...[['kehydius','Remains wounded near the second course.'],['lamorak-grieving-well-squire','Stays at the continuing challenge with the spear equipment.']].map(([id,state])=>p(id,state,{from:'Kehydius wounded and unhorsed',text:'Sir Kehydius had a fall',reason:'The second visitor immediately follows the first course in the same encounter, without anyone departing.'},'north-wales-lamorak-grieving-well')),
  ],'The fall gives no explicit new puncture wound or mount death. The comparison with the earlier course does not erase Kehydius’s actual chest injury.'],
  ['The long duel on foot','direct',[
    p('tristram','Requests and contests a near-two-hour sword battle.','full nigh two hours','north-wales-lamorak-grieving-well'),
    p('lamorak','Dismounts and accepts the foot fight.','he alit upon foot','north-wales-lamorak-grieving-well'),
    ...[['kehydius','Stays wounded beside the prolonged duel.'],['lamorak-grieving-well-squire','Remains with his lord’s equipment as the knights fight.']].map(([id,state])=>p(id,state,{from:'Tristram thrown from his horse',text:'took a greater spear',reason:'The foot duel directly develops the same mounted challenge, without the nearby companion or attendant leaving.'},'north-wales-lamorak-grieving-well')),
  ],'The mounted opponents now fight on foot. No previously discarded ring, new enchanted weapon or named healer is introduced.'],
  ['The request to exchange names','direct',[
    p('tristram','Asks for a pause and the unknown opponent’s origin and name.','hold thine hand','north-wales-lamorak-grieving-well'),
    p('lamorak','Requires Tristram to identify himself first.','peradventure I will tell thee mine','north-wales-lamorak-grieving-well'),
    ...[['kehydius','Remains injured during the pause for names.'],['lamorak-grieving-well-squire','Waits with the equipment during the duel’s pause.']].map(([id,state])=>p(id,state,{from:'The long duel on foot',text:'full nigh two hours',reason:'The names exchange pauses the same fight without a dispersal of the nearby companion and servant.'},'north-wales-lamorak-grieving-well')),
  ],'Neither name has yet been spoken in this cut. Reader internal identities must remain distinct from the two combatants’ present recognition.'],
]},{book:9,chapter:11,scenes:[
  ['Tristram and Lamorak exchange names','direct',[
    p('tristram','Names himself to the opponent.','my name is Sir Tristram de Liones','north-wales-lamorak-grieving-well'),
    p('lamorak','Responds with his own name, completing recognition.','my name is Sir Lamorak de Galis','north-wales-lamorak-grieving-well'),
    ...[['kehydius','Hears the identity exchange while still wounded nearby.'],['lamorak-grieving-well-squire','Continues attendance as the concealed names are spoken.']].map(([id,state])=>p(id,state,{section:'book-9-chapter-10',from:'The request to exchange names',text:'peradventure I will tell thee mine',reason:'The chapter opens with the immediate answer to the paused duel, without any change in the surrounding party.'},'north-wales-lamorak-grieving-well')),
  ],'The two learn each other’s identities now despite earlier friendship. This does not make a duplicate Lamorak or a new Tristram.'],
  ['The horn grievance renewed','direct',[
    p('tristram','Renews the horn accusation and threatens a fight to the death.','the one of us shall die','north-wales-lamorak-grieving-well'),
    p('lamorak','Receives the charge over his earlier retaliation.','Ah, Sir Lamorak','north-wales-lamorak-grieving-well'),
    ...[['kehydius','Remains injured as his companion revives the grievance.'],['lamorak-grieving-well-squire','Stays beside the renewed hostile exchange.']].map(([id,state])=>p(id,state,{from:'Tristram and Lamorak exchange names',text:'my name is Sir Lamorak de Galis',reason:'The accusation immediately follows their recognition in the same roadside gathering.'},'north-wales-lamorak-grieving-well')),
  ],'The death vow is not fulfilled. Tristram’s claim of intent to kill or shame Isoud states his interpretation of the old horn act, not a new physical attack on the absent queen.'],
  ['Lamorak recalls their friendship on Servage','direct',[
    p('lamorak','Reminds Tristram of the friendship promised on Servage.','in the Isle of Servage','north-wales-lamorak-grieving-well'),
    p('tristram','Hears the reminder of their prior reconciliation.','ye promised me great friendship','north-wales-lamorak-grieving-well'),
    ...[['kehydius','Remains by the interrupted duel with his chest wound.'],['lamorak-grieving-well-squire','Waits as his lord invokes the earlier friendship.']].map(([id,state])=>p(id,state,{from:'The horn grievance renewed',text:'the one of us shall die',reason:'The reminder directly answers the death threat without any party departure.'},'north-wales-lamorak-grieving-well')),
  ],'The earlier reconciliation is explicitly acknowledged rather than deleted to smooth the renewed quarrel. Servage is a remembered location, not the current well suddenly moved onto the island.'],
  ['The fight resumes','direct',[
    p('tristram','Rejects delay and renews combat until both are weary.','lashed at Sir Lamorak','north-wales-lamorak-grieving-well'),
    p('lamorak','Fights the renewed duel to mutual exhaustion.','either were weary of other','north-wales-lamorak-grieving-well'),
    ...[['kehydius','Remains wounded near the renewed duel.'],['lamorak-grieving-well-squire','Stays at the same roadside combat.']].map(([id,state])=>p(id,state,{from:'Lamorak recalls their friendship on Servage',text:'ye promised me great friendship',reason:'Tristram immediately resumes the same paused combat before the established nearby witnesses.'},'north-wales-lamorak-grieving-well')),
  ],'Mutual weariness is not either death. Kehydius’s earlier serious wound remains, with no intervention or cure supplied by the fighters’ quarrel.'],
  ['The mutual offers to yield','direct',[
    p('tristram','Refuses Lamorak’s courteous surrender and offers his own sword in return.','as an overcome knight I yield me unto you','north-wales-lamorak-grieving-well'),
    p('lamorak','Offers his sword to grant the other the honour.','took the point of his sword to yield him','north-wales-lamorak-grieving-well'),
    ...[['kehydius','Waits near the exhausted combatants’ courteous exchange.'],['lamorak-grieving-well-squire','Remains during the reciprocal surrender offers.']].map(([id,state])=>p(id,state,{from:'The fight resumes',text:'either were weary of other',reason:'The reciprocal offers immediately stop the same resumed battle without dispersal.'},'north-wales-lamorak-grieving-well')),
  ],'Both offers are motivated by gentleness rather than a separately proved decisive victory. No completed permanent sword transfer is asserted from the reciprocal gestures.'],
  ['The oath never to fight one another','direct',[
    p('lamorak','Proposes a permanent mutual noncombat oath.','let us be sworn together','north-wales-lamorak-grieving-well'),
    p('tristram','Swears with Lamorak never to fight him for fortune or suffering.','Sir Tristram and Sir Lamorak sware','north-wales-lamorak-grieving-well'),
    ...[['kehydius','Remains injured through the reconciliation oath.'],['lamorak-grieving-well-squire','Stays at the close of his lord’s encounter.']].map(([id,state])=>p(id,state,{from:'The mutual offers to yield',text:'took the point of his sword to yield him',reason:'The oath immediately resolves the reciprocal surrender offers at the same well.'},'north-wales-lamorak-grieving-well')),
  ],'This is a new explicit oath after the renewed horn dispute, not a claim their previous friendship prevented this fight. No complete wound cure or departure is supplied in this closing cut.'],
]},{book:9,chapter:12,scenes:[
  ['Palomides pursues the Questing Beast','direct',[
    p('palamides','Pursues the composite Questing Beast as his continuing quest.','Sir Palomides, the good knight','north-wales-questing-beast-route'),
    ['questing-beast','animal','Runs with its composite form and houndlike internal noise.','north-wales-questing-beast-route','following the questing beast'],
  ],'The thirty couple of hounds is a sound comparison, not sixty actual dogs added to cast. The beast is a single extraordinary animal, not four separate creatures for its serpent, leopard, lion and hart features.'],
  ['The two knights unhorsed with one spear','direct',[
    p('palamides','Throws both friends with one spear and continues the beast pursuit instead of foot combat.','so he departed after the beast',null),
    p('tristram','Is overthrown and angered by the refusal to fight on foot.','Sir Tristram and Sir Lamorak both','north-wales-lamorak-grieving-well'),
    p('lamorak','Falls in the second course and shares the anger.','these two knights were passing wroth','north-wales-lamorak-grieving-well'),
    ['questing-beast','animal','Passes the well and continues ahead of its pursuer.',null,'it came by Sir Tristram'],
  ],'Galtisant is an explicit name for this Questing Beast. Neither fallen knight or horse is said dead. Kehydius is not actively present in this short beast-pursuit cut, but his later shield transport confirms he remains nearby injured.'],
  ['The narrator reflects on fortune in arms','commentary',[],
    'The narrator explains reversals in prowess and fortune. This is not a new assembly or proof that every victor is objectively superior in every circumstance.'],
  ['Kehydius carried to the forester’s lodge','summary',[
    p('tristram','Helps carry the wounded companion on a shield and stays three days.','Sir Tristram and Sir Lamorak gat Sir Kehydius','kehydius-wounded-forester-lodge'),
    p('lamorak','Shares the shield-bearing rescue and stay.','betwixt them both','kehydius-wounded-forester-lodge'),
    p('kehydius','Is carried alive to care after the chest wound.','led him to a forester’s lodge','kehydius-wounded-forester-lodge'),
    p('kehydius-caring-forester','Receives the wounded knight under a charge of care.','gave him in charge to keep him well','kehydius-wounded-forester-lodge'),
  ],'Three days of care does not explicitly cure the wound. The forester is not automatically the earlier keeper of Lambegus near Tintagil. No departure of the original ship company is inferred from this interval.'],
  ['The parting at the cross and the challenge for Palomides','direct',[
    p('tristram','Asks the friend to relay a challenge if they meet Palomides and rides near Kehydius’s refuge.','rode nigh there as was Sir Kehydius','kehydius-forester-lodge-nearby'),
    p('lamorak','Parts on a separate road with the conditional message.','either departed from other a sundry way',null),
  ],'The message is contingent, not delivered now, and the wound care remains offstage. The same-well rendezvous invokes the recent meeting place, without a new coordinate or a second promised duel already performed.'],
  ['Lamorak hears Meliagaunce’s complaint','direct',[
    p('lamorak','Comes to a chapel, pastures his horse and overhears the lament.','not ware of Sir Lamorak','lamorak-meliagaunce-chapel-listening-place'),
    p('meliaganus','Arrives unaware of the listener and laments his love for Guenever.','Sir Meliagaunce, that was King Bagdemagus’ son','lamorak-meliagaunce-chapel'),
  ],'The Bagdemagus-son identification explicitly supports Meliagaunce/Meliaganus alias merging. Guenever is an absent loved woman, not a consenting participant at the chapel. Two horses are pastured without individually distinctive identities required here.'],
  ['The two knights waiting in the wood','direct',[
    p('lamorak','Leaves next morning and challenges two waiting men to joust.','he met with two knights','lamorak-launcelot-ambushers-wood'),
    g('launcelot-two-brother-avengers','Says it waits to kill the man who slew its brother, declining the offered joust.','we lie here in await','lamorak-launcelot-ambushers-wood'),
  ],'The two waiting avengers form one pair with a reported dead third brother, not two current dead men. The brother’s killer is named in the next exchange.'],
  ['The threatened ambush of Launcelot','direct',[
    g('launcelot-two-brother-avengers','Names Launcelot and boasts each can defeat him.','Sir Launcelot that slew our brother','lamorak-launcelot-ambushers-wood'),
    p('lamorak','Rejects the boast and praises the intended victim’s prowess.','I will not believe that','lamorak-launcelot-ambushers-wood'),
  ],'Launcelot is an absent intended victim until his arrival next chapter. The alleged earlier killing and promised murder are not witnessed acts in this cut.'],
]},{book:9,chapter:13,scenes:[
  ['Launcelot passes the waiting knights','direct',[
    p('lamorak','Sees the arriving knight, salutes him and offers service.','Sir Lamorak saluted him','lamorak-launcelot-ambushers-wood'),
    p('launcelot','Rides toward the encounter and declines help for now.','Nay, said Sir Launcelot','lamorak-launcelot-ambushers-wood'),
    g('launcelot-two-brother-avengers','Is left near the wood as the two friends greet.',{section:'book-9-chapter-12',from:'The threatened ambush of Launcelot',text:'Sir Launcelot that slew our brother',reason:'Right so as they stood talking introduces Launcelot’s arrival directly into the just-established waiting encounter; the next cut finds the pair hiding.'},'lamorak-launcelot-ambushers-wood'),
  ],'The text does not show the pair attempting the promised ambush. Their exact moment of hiding is compressed, not an invented fight beaten off by Launcelot.'],
  ['Lamorak finds the would-be attackers hiding','direct',[
    p('lamorak','Returns after parting and rebukes the hidden pair for cowardice.','he found them hid','lamorak-launcelot-ambushers-wood'),
    g('launcelot-two-brother-avengers','Hides in the leafed wood instead of attacking its intended foe.','hid in the leaved wood','lamorak-launcelot-ambushers-wood'),
  ],'Launcelot has parted and is not a third speaker. The rebuke is Lamorak’s interpretation; no actual death or forced imprisonment of the hidden pair follows.'],
  ['Meliagaunce challenged over his love','direct',[
    p('lamorak','Meets the lamenting knight again and reveals he heard the chapel complaint.','not far from you when ye made your complaint','lamorak-meliagaunce-beauty-duel-road'),
    p('meliaganus','Affirms his love and offers to prove Guenever most beautiful.','I love Queen Guenever','lamorak-meliagaunce-beauty-duel-road'),
  ],'Guenever remains absent and her wishes are not disclosed by his love claim. The earlier listener now deliberately tells him of the overhearing.'],
  ['The rival praise of Guenever and Morgawse','direct',[
    p('lamorak','Counters with praise of Morgawse and accepts combat over the claim.','Queen Morgawse of Orkney','lamorak-meliagaunce-beauty-duel-road'),
    p('meliaganus','Disputes the comparison and offers to fight.','will I prove with my hands','lamorak-meliagaunce-beauty-duel-road'),
  ],'Neither queen is physically present. The redundant mother-to-Gawaine-and-his-mother phrasing is retained in the source without assigning Lamorak an invented parentage from the awkward pronoun. Beauty is a subjective dispute, not a measurable combat verdict.'],
  ['The joust and the sword fight','direct',[
    p('lamorak','Falls with his horse, fights on foot and drives the opponent back while wounded.','put him always aback','lamorak-meliagaunce-beauty-duel-road'),
    p('meliaganus','Is unhorsed and sustains serious wounds in the sword fight.','either had wounded other sore','lamorak-meliagaunce-beauty-duel-road'),
  ],'The boar comparison supplies no animal cast. Neither horse or rider is explicitly killed in the mutual fall.'],
  ['Launcelot and Bleoberis intervene','direct',[
    p('launcelot','Rides between the combatants and asks their cause.','Sir Launcelot rode betwixt them','lamorak-meliagaunce-beauty-duel-road'),
    p('bleoberis','Arrives with Launcelot at the interrupted fight.','Sir Launcelot and Sir Bleoberis riding','lamorak-meliagaunce-beauty-duel-road'),
    p('meliaganus','Explains the disagreement about the two queens.','I shall tell you for what cause','lamorak-meliagaunce-beauty-duel-road'),
    p('lamorak','Remains the other wounded combatant during the intervention.','Sir Lamorak said nay thereto','lamorak-meliagaunce-beauty-duel-road'),
  ],'Both are explicitly Arthurian knights, but that does not eliminate their wounds or establish the alleged beauty ranking as fact. The two queens are absent subjects.'],
  ['Launcelot offers a new challenge','direct',[
    p('launcelot','Dismounts and challenges Lamorak for what he treats as disrespect to the queen.','he alit on foot','lamorak-meliagaunce-beauty-duel-road'),
    p('lamorak','Explains each knight favours his own lady and reluctantly accepts if forced.','every man thinketh his own lady fairest','lamorak-meliagaunce-beauty-duel-road'),
    ...[['bleoberis','Stays beside the new threatened duel before speaking next.'],['meliaganus','Remains after explaining his own interrupted fight.']].map(([id,state])=>p(id,state,{from:'Launcelot and Bleoberis intervene',text:'Sir Launcelot rode betwixt them',reason:'The new challenge directly develops the four-knight intervention with no departure by the other two.'},'lamorak-meliagaunce-beauty-duel-road')),
  ],'The challenge is not performed before Bleoberis intervenes. Lamorak reveals his love of Morgawse through the comparison, without the queen’s presence or reciprocal response.'],
  ['Bleoberis argues for courtesy','direct',[
    p('bleoberis','Uses his own preference for his lady to argue the quarrel is unreasonable and urges peace.','I pray you be good friends','lamorak-meliagaunce-beauty-duel-road'),
    p('launcelot','Receives the rebuke for his proposed fight.','so misadvised as ye are now','lamorak-meliagaunce-beauty-duel-road'),
    ...[['lamorak','Stays during the defence of his subjective praise.'],['meliaganus','Remains as the original dispute is mediated.']].map(([id,state])=>p(id,state,{from:'Launcelot offers a new challenge',text:'every man thinketh his own lady fairest',reason:'Bleoberis directly answers the challenge in the same four-person exchange before their parting.'},'lamorak-meliagaunce-beauty-duel-road')),
  ],'Bleoberis’s lady is an unnamed absent woman, not a new fifth participant. His argument prevents a new Launcelot–Lamorak duel.'],
  ['Launcelot apologizes and the company parts','direct',[
    p('launcelot','Apologizes for ill will and departs with Bleoberis.','forgive me mine evil will',null),
    p('bleoberis','Leaves with his reconciled companion.','Sir Launcelot and Sir Bleoberis departed',null),
    p('lamorak','Accepts amends and takes a separate road.','the amends is soon made',null),
    p('meliaganus','Remounts and parts from Lamorak.','either departed from other',null),
  ],'Parting resolves the argument without establishing both previously wounded men fully healed. No transfer of either absent queen’s allegiance occurs.'],
  ['Arthur unhorses the unknowing Lamorak','direct',[
    p('arthur','Jousts with Lamorak, wounds him with the spear and rides away.','so he rode from him',null),
    p('lamorak','Is thrown and wounded, angry at refusal of foot combat without recognizing the king.','Sir Lamorak knew not King Arthur','arthur-lamorak-unrecognized-joust-road'),
  ],'The reader knows the rider is Arthur; Lamorak does not. This new wound follows his earlier beauty-duel wounds with no intervening cure asserted. Refusal of foot combat does not make the king a corpse or a disguised second knight.'],
]},{book:9,chapter:14,scenes:[
  ['Kay disparages Cornish knighthood','direct',[
    p('tristram','Gives Cornwall as his country and rebukes Kay’s insulting speech.','he was of the country of Cornwall','tristram-kay-cornish-insult-road'),
    p('kay','Names himself after insulting Cornish prowess.','my name is Sir Kay, the Seneschal','tristram-kay-cornish-insult-road'),
  ],'Tristram withholds his own personal name. Their exchanged assessments of tongue and prowess are character judgments, not automatic objective state labels.'],
  ['Tor unhorses Kay','direct',[
    p('tristram','Rides with Kay to the compulsory bridge challenge.','they rode together till they came to a bridge','tor-kay-challenge-bridge'),
    p('kay','Accepts the bridge joust and is thrown.','gave Sir Kay a fall','tor-kay-challenge-bridge'),
    p('tor','Defends the bridge and throws Kay, explicitly identified as Lamorak’s half-brother.','Sir Tor, Sir Lamorak’s half-brother','tor-kay-challenge-bridge'),
  ],'The half-brother statement supports the existing Tor’s Pellinore lineage without creating a new full sibling. Kay’s fall is not death or a broken thigh.'],
  ['The four knights at supper','direct',[
    p('tristram','Sits mostly silent without revealing his name.','he discovered not his name','tristram-kay-tor-brandiles-supper-lodging'),
    p('kay','Joins the supper and disparagement of Cornish knights.','these four knights, three of them spake','tristram-kay-tor-brandiles-supper-lodging'),
    p('brandiles','Is found at the lodging and takes part in the insults.','there they found Sir Brandiles','tristram-kay-tor-brandiles-supper-lodging'),
    p('tor','Arrives after the first pair and joins the supper talk.','Sir Tor came thither anon after','tristram-kay-tor-brandiles-supper-lodging'),
  ],'The three speaking exclude the explicitly silent Tristram. The companions do not acquire his true identity through narrator naming. No serving household or precise inn town is supplied.'],
  ['Brandiles and Tor unhorsed','direct',[
    p('tristram','Waits for the companions, throws two and rides away refusing Kay’s company.','he would not of his fellowship',null),
    p('brandiles','Is thrown horse and man in the first morning course.','Sir Brandiles proffered to joust','tristram-two-cornish-rebuke-jousts'),
    p('tor','Is overthrown in the second course.','Sir Tor le Fise de Vayshoure','tristram-two-cornish-rebuke-jousts'),
    p('kay','Follows the victor without his welcome.','Sir Kay followed him',null),
  ],'Two falls are not deaths or stated horse fatalities. Tor’s patronymic is another source identity label, not a new knight.'],
  ['The decision to ask the Cornish knight’s name','direct',[
    p('brandiles','Comes to Kay and expresses the wish to learn the stranger’s name.','what is that knight’s name','tristram-name-inquiry-road'),
    p('kay','Proposes approaching the rider together to ask.','we shall pray him to tell us his name','tristram-name-inquiry-road'),
  ],'Tor’s onward attendance is not stated and is not inferred from his earlier supper. The stranger remains an absent target of the proposed inquiry until caught next.'],
  ['The meeting at the well','direct',[
    p('tristram','Drinks with helm off, sees the two approaching and arms again expecting a joust.','laced on his helm lightly','tristram-kay-brandiles-name-well'),
    p('brandiles','Explains the visit seeks a name rather than another course.','we come not in that intent','tristram-kay-brandiles-name-well'),
    p('kay','Approaches the drinking rider with Brandiles.','they rode together till they came nigh him','tristram-kay-brandiles-name-well'),
  ],'This well is not automatically the prior Lamorak encounter well simply because both are wells. No further joust occurs at the offered challenge.'],
  ['Tristram reveals his name','direct',[
    p('tristram','Gives the requested name and relationship to Mark.','my name is Sir Tristram de Liones','tristram-kay-brandiles-name-well'),
    ...[['brandiles','Learns the hidden companion’s identity.'],['kay','Hears the Cornish knight identify himself.']].map(([id,state])=>p(id,state,'My fair knights','tristram-kay-brandiles-name-well')),
  ],'The revelation supplies their knowledge now, not at last night’s insults. Mark is an absent relation, not personally at this well.'],
  ['The invitation to Round Table fellowship','direct',[
    p('brandiles','Welcomes Tristram and conveys the Round Table’s desire for his company.','said Sir Brandiles','tristram-kay-brandiles-name-well'),
    p('tristram','Modestly says he does not yet feel worthy of joining.','I am unable to be of their fellowship','tristram-kay-brandiles-name-well'),
    p('kay','Stays during the invitation following the disclosure.',{from:'Tristram reveals his name',text:'My fair knights',reason:'The invitation immediately follows the answer addressed to both in the same meeting.'},'tristram-kay-brandiles-name-well'),
  ],'This is an invitation and modest reply, not actual admission. The whole Round Table is absent from the three-person conversation.'],
  ['Kay’s praise and the parting','direct',[
    p('kay','Praises the revealed knight’s prowess and truth, then parts.','Ah, said Sir Kay',null),
    p('tristram','Talks with the pair before taking a separate route.','they departed either from other',null),
    p('brandiles','Joins the conversation and subsequent separation.','such ways as them seemed best',null),
  ],'Kay’s absolute praise is his account, not an adjudication deleting the protagonist’s earlier troubling acts. Launcelot is an absent comparison. The routes after parting remain unknown.'],
]},{book:9,chapter:15,scenes:[
  ['Annowre draws Arthur from Cardiff into the forest','summary',[
    p('annowre','Induces Arthur to leave Cardiff for the North Welsh forest through promises, seeking a sexual liaison.','Her name was Annowre','annowre-forest-perilous-tower'),
    p('arthur','Travels with the sorceress away from his court.','ride with her into that Forest Perilous','annowre-forest-perilous-tower'),
    p('launcelot','Follows in search when the king is missed.','as Sir Launcelot',null),
    p('brandiles','Joins the search for the missing monarch.','Brandiles, and many other',null),
    g('arthur-annowre-searching-knights','Follows after the absent king.','many of his knights followed',null),
  ],'This explains Arthur’s prior forest presence retrospectively, not necessarily a new departure after the preceding scene. The named searchers overlap the collective. Desire for the king does not imply his consent to sex.'],
  ['Arthur refuses Annowre','direct',[
    p('annowre','Requests that Arthur lie with her at her tower.','she desired him to lie by her','annowre-forest-perilous-tower'),
    p('arthur','Refuses despite her craft, remembering Guenever.','would not lie by her','annowre-forest-perilous-tower'),
  ],'The refusal is explicit. The remembered queen is absent, and no sexual act, magical consent or successful seduction is invented.'],
  ['The plot to destroy Arthur','summary',[
    p('annowre','Tries to arrange the king’s death after failing to obtain him.','false means to have destroyed King Arthur','annowre-forest-perilous-tower'),
    p('arthur','Rides into the forest with his own knights under her repeated prompting.','with his own knights','annowre-forest-perilous-rides'),
    g('arthur-annowre-forest-ride-knights','Accompanies the king on the repeated rides.','his own knights','annowre-forest-perilous-rides'),
  ],'The eventual two attackers are not identified as these loyal riding knights. The repeated attempted setup spans days without proving an actual prior fatal attempt.'],
  ['Nimue seeks a knight to help the king','direct',[
    p('nimue','Uses her knowledge of the danger to seek Launcelot or Tristram in the forest.','that hight Nimue','annowre-forest-perilous-nimue-search'),
  ],'This Lady of the Lake is explicitly Nimue, not the first sword lady beheaded by Balin. Her prediction of Arthur’s death is conditional on lack of rescue, not a completed death. The two sought knights are absent targets.'],
  ['Nimue finds Tristram and warns of the danger','direct',[
    p('nimue','Recognizes Tristram, warns of the imminent attack and names Arthur as the threatened man.','the noble King Arthur himself','annowre-forest-perilous-rescue-road'),
    p('tristram','Agrees to follow urgently to the rescue.','I am ready to help','annowre-forest-perilous-rescue-road'),
  ],'Nimue knows the knight’s identity while he has not yet seen the victim. Within two hours is the warning’s horizon, not a stopwatch-certified elapsed duration.'],
  ['Arthur struck down beneath the tower','direct',[
    p('tristram','Arrives with Nimue and sees two men overpowering a lone fighter.','Sir Tristram beheld them','annowre-tower-rescue-approach'),
    p('nimue','Reaches the turret with the summoned rescuer.','they rode together a great pace','annowre-tower-rescue-approach'),
    p('arthur','Fights on foot, is thrown down and has his helm unlaced for a killing.','the two knights smote down the one knight','annowre-tower-battle-ground'),
    p('annowre-first-attacker','Helps overwhelm the king and prepare the intended execution.','one of them unlaced his helm','annowre-tower-battle-ground'),
    p('annowre-second-attacker','Joins the two-on-one attack on the king.','fighting with two knights','annowre-tower-battle-ground'),
  ],'The first/second roles are action labels rather than proved matching between the unhelmer and the later first slain. The king remains alive. No giant or turret garrison beyond the two is invented.'],
  ['Annowre takes the king’s sword','direct',[
    p('annowre','Takes Arthur’s sword to attempt his beheading.','gat King Arthur’s sword in her hand','annowre-tower-battle-ground'),
    p('arthur','Lies threatened by his own taken weapon.','to have stricken off his head','annowre-tower-battle-ground'),
    ...[['annowre-first-attacker','Remains at the king’s attempted execution.'],['annowre-second-attacker','Stays beside the fallen king.'],['tristram','Approaches the immediate killing attempt.'],['nimue','Remains alongside the approaching rescuer.']].map(([id,state])=>p(id,state,{from:'Arthur struck down beneath the tower',text:'the two knights smote down the one knight',reason:'Annowre’s seizure directly continues the overpowering just witnessed; no attacker or rescuer departs before the intervention.'},id==='tristram'||id==='nimue'?'annowre-tower-rescue-approach':'annowre-tower-battle-ground')),
  ],'The sword changes custody to Annowre, not permanently ownership. The intended head stroke is prevented and must not mark Arthur dead.'],
  ['Tristram kills the two attackers','direct',[
    p('tristram','Charges with a warning, kills one attacker outright and breaks the other’s back.','smote his back in sunder','annowre-tower-battle-ground'),
    ['annowre-first-attacker','body','Is pierced through the body and falls explicitly dead.','annowre-tower-battle-ground','he fell dead'],
    p('annowre-second-attacker','Suffers a catastrophic broken back in the second blow.','rushed to the other','annowre-tower-battle-ground'),
    ...[['arthur','Is freed from the immediate two-man assault.'],['annowre','Is interrupted while holding the king’s sword.'],['nimue','Remains present to direct the king’s response next.']].map(([id,state])=>p(id,state,{from:'Annowre takes the king’s sword',text:'gat King Arthur’s sword in her hand',reason:'The rescue directly interrupts the same execution attempt without a separate scene transition.'},'annowre-tower-battle-ground')),
  ],'The cut title summarizes both as killed, but the prose explicitly says dead only for the first and gives the other a broken back; retain that evidentiary distinction and never later cure the second from a vague collective appearance. The first/second ordering does not identify which initially unlaced the helm.'],
  ['Arthur kills Annowre and Nimue takes the head','direct',[
    p('nimue','Calls on Arthur to prevent escape, then carries away the severed head on the saddle-bow.','hung it up by the hair of her saddle-bow','annowre-tower-battle-ground'),
    p('arthur','Overtakes Annowre and beheads her with the same sword.','with the same sword he smote off her head','annowre-tower-battle-ground'),
    ['annowre','body','Is beheaded by the king, with the head then taken by Nimue.','annowre-tower-battle-ground','overtook her'],
    p('tristram','Remains at the immediate rescue before mounting the king next.',{from:'Tristram kills the two attackers',text:'smote his back in sunder',reason:'The king’s response and head-taking directly follow the rescuer’s blows, before his escort begins.'},'annowre-tower-battle-ground'),
  ],'Arthur regains effective custody of his sword without a separately described retrieval. The head and remaining body now have distinct custody paths; no duplicate Annowre or revival is implied. Nimue’s carrying the head is not her killing the woman.'],
  ['The anonymous rescuer escorts Arthur','direct',[
    p('tristram','Mounts Arthur, asks Nimue to conceal his name and escorts him anonymously.','would not tell him','arthur-tristram-post-rescue-road'),
    p('arthur','Thanks the helper and seeks his identity without obtaining it.','desired to wit his name','arthur-tristram-post-rescue-road'),
    p('nimue','Receives the rescuer’s confidentiality request.','charged the Lady of the Lake not to discover his name',null),
  ],'The king does not know his rescuer is Tristram, though Nimue does. The source supplies mounting without naming the mount’s origin or describing full medical recovery. Her onward accompaniment is not explicit.'],
  ['Ector challenges and is unhorsed','direct',[
    p('ector-de-maris','Challenges without recognizing either traveller and is thrown.','he knew not King Arthur nor Sir Tristram','arthur-tristram-ector-meeting-road'),
    p('tristram','Answers the challenge and throws Ector.','smote him from his horse','arthur-tristram-ector-meeting-road'),
    p('arthur','Is with the unknown escort at the challenge.','one of them','arthur-tristram-ector-meeting-road'),
  ],'Ector is de Maris and does not recognize his king in this encounter. The fall does not kill him; his subsequent company with Arthur is explicit.'],
  ['Arthur left in Ector’s company','direct',[
    p('tristram','Entrusts the king to his fellow knight, again refuses a name and departs.','So he departed',null),
    p('arthur','Still seeks the anonymous rescuer’s name and stays with Ector.','let me wit what ye are','arthur-tristram-ector-meeting-road'),
    p('ector-de-maris','Remains as the king’s new companion after the fall.','left King Arthur and Sir Ector together','arthur-tristram-ector-meeting-road'),
  ],'A future hope Arthur will understand the service is not the current revelation. Nimue is not silently retained in the final pair, and Ector’s actual fall has no new wound or full cure supplied.'],
]},{book:9,chapter:16,scenes:[
  ['The reunion at the well and the voyage to Cornwall','summary',[
    p('tristram','Meets Lamorak, collects the wounded companion and sails with the reunited party.','sailed into Cornwall all wholly together','tristram-kehydius-cornwall-return-landing'),
    p('lamorak','Rejoins Tristram and accompanies the reunited company.','Sir Tristram and Sir Lamorak met at the well','tristram-kehydius-cornwall-return-landing'),
    p('kehydius','Is collected from the forester and travels onward.','took Kehydius at the forester’s house','tristram-kehydius-cornwall-return-landing'),
    p('bragwaine','Is found at the waiting ship and sails with the knights.','left Dame Bragwaine and Gouvernail','tristram-kehydius-cornwall-return-landing'),
    p('gouvernail','Rejoins his master at the vessel and accompanies the voyage.','all wholly together','tristram-kehydius-cornwall-return-landing'),
  ],'The arranged day is not explicitly the original tenth day, and Kehydius’s collection is not an explicit complete cure. The friends’ former wounds are not automatically healed merely because they meet.'],
  ['The company comes to Dinas','direct',[
    ...[['tristram','Arrives under Bragwaine’s guidance at the friendly seneschal.'],['lamorak','Travels with the landed company to its reception.'],['kehydius','Continues with the party after collection from care.'],['bragwaine','Directs the party toward the trusted friend.'],['gouvernail','Accompanies his master’s landed company.']].map(([id,state])=>p(id,state,'when they were landed they rode unto Sir Dinas','dinas-tristram-secret-reception')),
    p('dinas-seneschal','Receives the party as a trusted friend of Tristram.','Sir Dinas, the Seneschal','dinas-tristram-secret-reception'),
  ],'The plural landed company continues the just-enumerated group. Dinas’s exact estate or room is not supplied. He is not a new man distinguished from the earlier seneschal by spelling.'],
  ['Isoud receives the news of Tristram','direct',[
    p('bragwaine','Goes with Dinas to tell the queen Tristram is nearby.','Dame Bragwaine and Sir Dinas rode','tintagil-isoud-tristram-news'),
    p('dinas-seneschal','Carries the secret news and receives the queen’s urgent request.','Gentle knight Seneschal','tintagil-isoud-tristram-news'),
    p('isoud-fair','Swoons from joy, recovers speech and begs to meet the returning lover.','when she might speak','tintagil-isoud-tristram-news'),
  ],'The queen’s swoon is not death and her heart-will-break fear is not a physical rupture. Tristram remains nearby offstage until the secret escort next. Mark is not witnessed at this private news exchange merely because it is his court.'],
  ['The secret reunion in Isoud’s chamber','direct',[
    p('dinas-seneschal','Conducts the two men privately to the arranged room.','Sir Dinas and Dame Bragwaine brought','tintagil-isoud-secret-reunion-chamber'),
    p('bragwaine','Helps bring the secret visitors to the queen.','privily unto the court','tintagil-isoud-secret-reunion-chamber'),
    p('tristram','Reunites joyfully with Isoud in her assigned chamber.','betwixt La Beale Isoud and Sir Tristram','tintagil-isoud-secret-reunion-chamber'),
    p('kehydius','Is brought with Tristram into the secret meeting.','Sir Tristram and Kehydius','tintagil-isoud-secret-reunion-chamber'),
    p('isoud-fair','Receives the returning men in the chamber she arranged.','La Beale Isoud had assigned it','tintagil-isoud-secret-reunion-chamber'),
  ],'Lamorak and Gouvernail are not named in the private escort and stay outside this certified room cast. The joy superlative does not describe a performed marriage or a newly specified sexual act.'],
  ['Kehydius’ love and the narrator’s forewarning','summary',[
    p('kehydius','Falls in love on first seeing the queen.','first time that ever Sir Kehydius saw','tintagil-isoud-secret-reunion-chamber'),
    p('isoud-fair','Is seen by the newly enamoured visitor.','La Beale Isoud','tintagil-isoud-secret-reunion-chamber'),
  ],'The French-book statement that Kehydius later dies of this love is proleptic, not a present death. His affection does not establish hers or a consummated affair. The inset narrows to the first-sight experience without a new full simultaneous household census.'],
  ['The letters and Isoud’s unwary reply','summary',[
    p('kehydius','Writes private letters and ballads expressing his love.','privily he wrote unto her letters',null),
    p('isoud-fair','Pities the complaint and writes an unwary comforting reply.','to comfort him withal',null),
  ],'The letters travel between writers; they are not necessarily composed in one room. Pity and comfort are explicit motives, not evidence of reciprocal sexual love merely because Tristram later accuses her. No messenger is named.'],
  ['Tristram’s hidden lodging','summary',[
    p('tristram','Stays hidden in the turret under the queen’s arrangement.','all this while in a turret','tintagil-tristram-hidden-turret'),
    p('isoud-fair','Visits the hidden lover when able.','when she might she came','tintagil-tristram-hidden-turret'),
  ],'This is repeated covert contact over time, not an unexplained new prisoner tower or proof Mark knows the hiding place. The queen’s visits do not place her permanently in the turret.'],
  ['The letters found above Mark’s window','direct',[
    p('mark','Plays chess below the room without knowledge of its hidden visitors.','under a chamber window','tintagil-mark-chess-place-below'),
    p('tristram','Finds both sides of the correspondence in the room above the king.','Sir Tristram found the letter','tintagil-kehydius-letter-discovery-chamber'),
    p('kehydius','Is in the room when Tristram discovers the letters.','Sir Tristram and Sir Kehydius were within','tintagil-kehydius-letter-discovery-chamber'),
    p('isoud-fair','Is present at the discovery in the same chamber.','in the same chamber','tintagil-kehydius-letter-discovery-chamber'),
  ],'The vertical separation is explicit and must be mapped as distinct positions. No chess opponent is identified by the solitary playing statement. Reading the letters changes Tristram’s knowledge, not necessarily revealing a genuine betrayal.'],
  ['Tristram accuses Isoud and Kehydius','direct',[
    p('tristram','Accuses the queen and her correspondent and threatens vengeance while asserting his marriage remains unconsummated.','I will revenge it upon thee','tintagil-kehydius-letter-discovery-chamber'),
    p('isoud-fair','Receives the accusation that she betrayed his love.','now ye are a traitress to me','tintagil-kehydius-letter-discovery-chamber'),
    p('kehydius','Is threatened for the secret correspondence.','But as for thee, Sir Kehydius','tintagil-kehydius-letter-discovery-chamber'),
    p('mark','Continues playing below during the private confrontation.',{from:'The letters found above Mark’s window',text:'under a chamber window',reason:'The accusation directly precedes Kehydius’s leap over the still-playing king, with no interval or king’s departure.'},'tintagil-mark-chess-place-below'),
  ],'Accusations are Tristram’s interpretation. The previous narration gave Isoud pity rather than a confirmed affair. Howel and White Hands are absent recalled people, and clean maiden is his claim concerning their marriage.'],
  ['Isoud swoons and Kehydius leaps from the window','direct',[
    p('tristram','Draws sword and advances on Kehydius.','drew out his sword','tintagil-kehydius-letter-discovery-chamber'),
    p('isoud-fair','Swoons at the threatened violence.','swooned to the earth','tintagil-kehydius-letter-discovery-chamber'),
    p('kehydius','Escapes through the bay window above Mark’s head.','leapt out at a bay-window','tintagil-mark-chess-place-below'),
    p('mark','Is still seated at chess under the escaping man.','sat King Mark playing at the chess','tintagil-mark-chess-place-below'),
  ],'The sword threat does not produce a stated cut. The leap has no narrated injury or death, and the queen’s swoon is not death. The two floors must not collapse into one physical room.'],
  ['Kehydius gives Mark a false explanation','direct',[
    p('mark','Asks why the man has fallen past his head.','what is the cause thou leapest','tintagil-mark-chess-place-below'),
    p('kehydius','Falsely claims he fell while asleep in the window.','as I slept I slumbered','tintagil-mark-chess-place-below'),
  ],'The cover story conceals the actual threat and secret visitors above. The source does not say Mark believes every detail or learns Tristram’s identity through this explanation.'],
]},{book:9,chapter:17,scenes:[
  ['Tristram arms and leaves Tintagil openly','direct',[
    p('tristram','Fears discovery, arms in the strong tower and rides out without resistance.','rode forth out of the castle openly','tintagil-tristram-public-exit'),
    p('gouvernail','Is sent for the horse and spear.','sent Gouvernail for his horse and his spear',null),
  ],'Sending for a spear does not guarantee it is in hand: next the rider explicitly has only a sword. No opponent is invented from would-withstand-him wording. The queen and Kehydius do not accompany this exit.'],
  ['Gingalin unhorsed and his horse killed','direct',[
    p('gingalin','Charges at the gate, breaks his spear and falls under the sword blow.','he fell down from his saddle','tintagil-gingalin-gate-joust'),
    p('tristram','Throws the challenger with a helm blow, kills the mount as the sword slides down and rides into the forest.','rode his way into the forest','tristram-kehydius-grief-forest'),
    ['gingalin-tintagil-gate-horse','body','Has its neck severed by the descending sword.','tintagil-gingalin-gate-joust','carved asunder his horse’s neck'],
    p('mark','Witnesses the whole encounter.','all this doing saw King Mark','tintagil-gingalin-gate-viewing-place'),
  ],'Gingalin is explicitly Gawaine’s son but not yet recognized by Mark. The rider survives; the horse is actually killed. Gouvernail’s exact attendance after the equipment errand is not repeated.'],
  ['Mark gives Gingalin another horse','direct',[
    p('mark','Summons the hurt rider, recognizes him and gives a replacement horse.','gave him an horse','tintagil-mark-court'),
    p('mark-gingalin-summoning-squire','Is sent to bring the wounded knight to the king.','sent a squire unto the hurt knight',null),
    p('gingalin','Comes, receives the horse and says he does not know the sorrowful opponent’s name.','I wot not what knight he was','tintagil-mark-court'),
    ['gingalin-mark-replacement-horse','animal','Is given by the king after the gate mount’s death.','tintagil-mark-court','gave him an horse'],
  ],'The new horse is distinct from the severed-neck body. Gingalin’s ignorance must not inherit the narrator’s identification of Tristram. Mark’s witnessing the fight does not itself explicitly say he recognized the departing rider.'],
  ['Fergus finds Tristram in sorrow','summary',[
    p('tristram','Meets his own knight, falls from the horse in a swoon and remains deeply distressed for three days and nights.','three days and three nights','tristram-fergus-grief-forest'),
    p('fergus-tristram-follower','Finds his master in overwhelming sorrow.','hight Sir Fergus','tristram-fergus-grief-forest'),
  ],'The swoon and prolonged distress are not death or a proven continuous three-day unconsciousness. Fergus is a new explicit follower, distinct from Lambegus and Sentraille.'],
  ['Fergus meets Palomides’ messenger','direct',[
    p('fergus-tristram-follower','Carries a news inquiry toward court and tells the searching maiden where the master is.','Then Sir Fergus told her','fergus-palomides-maiden-meeting-road'),
    p('palamides-tristram-grief-searching-maiden','Seeks Tristram for Palamides and receives directions.','a damosel that came from Sir Palomides','fergus-palomides-maiden-meeting-road'),
  ],'Almost out of his mind is Fergus’s report of distress, not a death. The absent sender is not physically at the road meeting, and Tristram’s summons does not move him into court.'],
  ['Fergus finds Isoud grieving','direct',[
    p('fergus-tristram-follower','Arrives and finds the queen sick and grieving.','Sir Fergus found Queen Isoud','tintagil-isoud-grief-bedchamber'),
    p('isoud-fair','Lies ill in bed with profound sorrow.','sick in her bed','tintagil-isoud-grief-bedchamber'),
  ],'The queen is alive after her prior swoon. The short cut does not narrate a completed report back to Tristram or give Mark’s presence.'],
  ['The messenger follows Tristram’s wanderings','summary',[
    p('palamides-tristram-grief-searching-maiden','Finds him, fails to comfort him, searches three days and brings refused food before losing him again.','she brought him meat and drink',null),
    p('tristram','Rides away twice, refusing food, and reaches the castle of the former Palamides rescue.','he would none','adtherp-castle-tristram-grief-nearby'),
  ],'The repeated finding and escape are separate movements, not a single fixed interview. The castle is explicitly identified by the earlier interrupted duel as Adtherp’s refuge. No new capture or voluntary starvation death is stated.'],
  ['Tristram found beside the earlier rescue castle','direct',[
    p('palamides-tristram-grief-searching-maiden','Finds him again and tells the castle lady of his plight.','told her of the misadventure','adtherp-castle-lady-message-reception'),
    p('adtherp-castle-grief-helping-lady','Offers food and speaks of a harp he previously used to teach her.','an harp I have of his','adtherp-castle-lady-message-reception'),
    p('tristram','Remains visibly distressed just outside the castle.','Right here by your castle','adtherp-castle-tristram-grief-nearby'),
  ],'The lady is newly explicit, not automatically Adtherp’s wife, Isoud or the former Orgulous helper. The past harp teaching is recalled without a separately narrated earlier lesson in this castle. The reported nearness distinguishes him from a remote absent subject.'],
  ['The lady offers food and the harp','direct',[
    p('adtherp-castle-grief-helping-lady','Brings food and drink with the maiden.','this lady and damosel brought him meat and drink','adtherp-castle-tristram-grief-nearby'),
    p('palamides-tristram-grief-searching-maiden','Assists the attempt to feed the distressed knight.','this lady and damosel','adtherp-castle-tristram-grief-nearby'),
    p('tristram','Eats little of the offered food.','he ate little thereof','adtherp-castle-tristram-grief-nearby'),
  ],'The cut title anticipates the harp, but this prose gives only food and drink. The next passage explicitly supplies the sent harp; do not fabricate a played tune here.'],
  ['Armour and horse set aside in the wilderness','summary',[
    p('tristram','Sends his horse away, removes armour and wanders, breaking branches and alternating harping and weeping.','unlaced his armour','adtherp-tristram-wilderness'),
  ],'Sending the horse away is not killing it. The lady’s sent harp has reached him in the wilderness, while no exact transfer scene or permanent place for the abandoned armour is supplied. The disordered behaviour is source-described without an invented diagnosis.'],
  ['The harp draws Tristram back','summary',[
    p('adtherp-castle-grief-helping-lady','Plays when she cannot locate him to draw him back.','she sit her down and play upon that harp','adtherp-tristram-harp-refuge'),
    p('tristram','Returns to listen and sometimes plays himself during a quarter-year stay.','a quarter of a year','adtherp-tristram-harp-refuge'),
  ],'This is repeated contact, not a continuous single performance or complete recovery. The harp’s alternating player does not prove a new owner each time.'],
  ['Tristram among the shepherds','summary',[
    p('tristram','Leaves unlocated, becomes thin and naked and lives among herdsmen who feed, beat and shear him.','naked and waxed lean','tristram-shepherd-forest-community'),
    g('tristram-feeding-abusing-shepherds','Shares food but also beats and clips the distressed stranger.','beat him with rods','tristram-shepherd-forest-community'),
  ],'The helpers’ violence and shearing are actual abuse, not a medical cure. Like a fool describes the appearance they impose; it does not replace his identity or establish a diagnostic category. The castle lady does not know his new whereabouts.'],
]},{book:9,chapter:18,scenes:[
  ['Dagonet and his squires stop at the well','direct',[
    p('dagonet','Travels into Cornwall, stops to drink and loses control of the horses.','Dagonet, King Arthur’s fool','tristram-dagonet-shepherd-well'),
    g('dagonet-two-cornwall-squires','Accompanies him and dismounts at the hot-weather stop.','two squires with him','tristram-dagonet-shepherd-well'),
    ['dagonet-squires-loose-horses','animal','Breaks loose while the three visitors drink.','tristram-dagonet-shepherd-well-nearby','their horses brake loose'],
  ],'The well is Tristram’s habitual place, but he arrives in the next cut. The horses form an unnumbered plural; do not force exactly three unless independently stated.'],
  ['The three visitors put in the water and their horses recovered','direct',[
    p('tristram','Dunks the visitors, retrieves the horses one by one and makes the wet riders leave.','brought them again one by one','tristram-dagonet-shepherd-well'),
    p('dagonet','Is put in the well and sent away alive and wet.','first he soused Sir Dagonet',null),
    g('dagonet-two-cornwall-squires','Is likewise dunked and sent off with the horses.','after his squires',null),
    g('tristram-feeding-abusing-shepherds','Laughs at the visitors’ treatment.','thereat laughed the shepherds','tristram-dagonet-shepherd-well'),
    ['dagonet-squires-loose-horses','animal','Is recovered alive and remounted by the wet company.',null,'made them leap up and ride their ways'],
  ],'The forced immersion is not drowning: all ride away. The later retaliatory return is told after an inset and does not make this departure permanent.'],
  ['The wilderness and the messenger’s report','summary',[
    p('tristram','Is described as spending half a year naked outside settlements.','an half year naked','tristram-shepherd-forest-community'),
    p('palamides-tristram-grief-searching-maiden','Returns to her sender and reports the prolonged distress.','she yede unto Sir Palomides','palamides-tristram-search-report-place'),
    p('palamides','Expresses pity and undertakes to seek and comfort his rival.','I will go and seek him','palamides-tristram-search-report-place'),
  ],'The half-year and former quarter-year may overlap; no automatic nine-month total is imposed. The report and continuing wilderness state occur apart. Palamides’s plan is not a completed cure.'],
  ['Kehydius and Palomides undertake the search','summary',[
    p('kehydius','After Isoud’s banishment meets Palamides and searches the forest three days and nights.','Sir Kehydius departed with a dolorous heart','tristram-kehydius-palamides-search-forest'),
    p('palamides','Shares his love complaint and proposes recovering Tristram.','let us prove whether we may recover him','tristram-kehydius-palamides-search-forest'),
  ],'The queen’s command is a retrospective explanation, not her physical presence. Three days of relentless search does not locate Tristram or state Kehydius’s prior wound fully healed.'],
  ['The two searchers meet Mark alone','direct',[
    p('mark','Has ridden away from his men and meets the armed searchers alone.','from his men all alone','mark-palamides-kehydius-forest-meeting'),
    p('palamides','Recognizes the king, blames him for Tristram’s plight and threatens combat.','Sir Palomides knew him','mark-palamides-kehydius-forest-meeting'),
    p('kehydius','Is with Palamides but does not recognize the king.','Sir Kehydius knew him not','mark-palamides-kehydius-forest-meeting'),
  ],'The nonrecognition conflicts with Kehydius’s recent chess-window conversation with Mark; preserve it without erasing that earlier meeting. The threatened death has not happened. The king’s men remain elsewhere.'],
  ['Mark avoids the challenge and the company parts','direct',[
    p('mark','Refuses the unequal armed challenge and blames the letters while denying his own role.','for as to me I did to him no displeasure',null),
    p('palamides','Proposes loaning his companion’s harness, then accepts the excuse but declines Tintagil and turns toward Logris.','turned unto the realm of Logris',null),
    p('kehydius','Declares he will go to Brittany.','he would go into Brittany',null),
  ],'The armour loan is proposed, not completed. Mark’s self-exculpation is his claim and does not erase the prior ambush, executions or confinement. Peace averts the fight; intended destinations do not prove arrival.'],
  ['Dagonet attacks the shepherds','direct',[
    p('dagonet','Returns to beat the shepherds, believing they sent the man who dunked him.','they rode unto the keepers of beasts','tristram-dagonet-shepherd-well'),
    g('dagonet-two-cornwall-squires','Joins the retaliatory beating.','all to beat them','tristram-dagonet-shepherd-well'),
    g('tristram-feeding-abusing-shepherds','Is beaten on an unproved accusation prompted by its laughter.','the shepherds had sent that fool','tristram-dagonet-shepherd-well'),
  ],'This returns to the earlier local encounter after the searcher inset. Dagonet’s belief is not proof the shepherds directed Tristram’s dunking. The keeper-of-beasts label does not add a separate population.'],
  ['Tristram takes Dagonet’s sword and kills a squire','direct',[
    p('tristram','Defends the feeders, throws Dagonet down, takes his sword, kills a squire and runs away armed.','that sword in his hand',null),
    p('dagonet','Is badly bruised and lies still after the fall.','he bruised him sore so that he lay still','tristram-dagonet-shepherd-well'),
    ['dagonet-first-beheaded-cornwall-squire','body','Is beheaded with Dagonet’s seized sword.','tristram-dagonet-shepherd-well','smote off his head'],
    p('dagonet-second-fleeing-cornwall-squire','Escapes as the other member of the original pair.','the other fled',null),
    g('tristram-feeding-abusing-shepherds','Is relieved of the retaliatory attack by the intervention.','that were wont to give him meat and drink','tristram-dagonet-shepherd-well'),
  ],'The two-squire collective now partitions into one dead and one fleeing. Dagonet’s motionlessness is not death, as his next report confirms. The sword’s actual custody passes from Dagonet to Tristram.'],
  ['Dagonet’s report and Mark’s mistaken identification','direct',[
    p('dagonet','Reaches Mark and warns of the naked man who nearly killed him.','Sir Dagonet rode to King Mark','tintagil-mark-court'),
    p('mark','Mistakenly identifies the forest man as Matto le Breune and recalls a separate lost lady.','that is Sir Matto le Breune','tintagil-mark-court'),
  ],'Mark’s identification is wrong, not a new alias proving Tristram is Matto. Matto and Gaheris’s older encounter are reported absent people. The prior deathlike fall did not kill the reporting Dagonet.'],
]},{book:9,chapter:19,scenes:[
  ['Andred’s false report of Tristram’s death','direct',[
    p('andred-tristram-cousin','Commissions his lover to fabricate death, burial and a succession request to obtain Tristram’s lands.','by cause he would have had Sir Tristram’s lands',null),
    p('andred-false-death-report-paramour','Carries the invented eyewitness and burial tale to court.','this tale she brought unto King Mark’s court','tintagil-mark-court'),
  ],'The death and grave by a well are explicitly fabricated. No body, actual burial, valid bequest or completed Liones kingship for Andred is created. The unnamed paramour is not a previously established truthful helper without evidence.'],
  ['The court mourns the false tidings','direct',[
    p('mark','Weeps on hearing the fabricated death report.','he wept and made great dole','tintagil-mark-court'),
    p('isoud-fair','Grieves intensely and later thinks of dying after the lover she believes dead.','she thought to slay herself','tintagil-isoud-false-death-grief-setting'),
  ],'Belief in a false report affects emotions and knowledge without killing Tristram. The queen’s thought is not yet a completed act or a narrated diagnosis.'],
  ['Isoud’s despair in the garden','direct',[
    p('isoud-fair','Takes a sword to the garden and prepares to run upon it in despair.','she would have run upon the sword','tintagil-isoud-garden-plum-tree'),
    p('mark','Sees the queen’s preparation and prayer before intervening.','all this espied King Mark','tintagil-isoud-garden-plum-tree'),
  ],'The intended self-killing is prevented in the next action. Her belief that Tristram died is false; the prayer supplies no actual apparition or renewed communication from him.'],
  ['Mark intervenes and places Isoud under care','direct',[
    p('mark','Takes her in his arms, removes the sword and puts her under close watch in a tower.','took up the sword','tintagil-isoud-watched-tower'),
    p('isoud-fair','Survives the interrupted attempt and lies seriously ill for a long time.','nigh at the point of death','tintagil-isoud-watched-tower'),
  ],'Near death is not an actual death, and no puncture wound is narrated. The safe removal of the sword changes custody to Mark. The keepers are ordered without individually identified attendants.'],
  ['The hermit removes Tristram’s sword and provides food','direct',[
    p('tristram','Comes naked and armed to the hermitage, lies down and sleeps.','laid him down and slept','tristram-sword-removing-hermitage'),
    p('tristram-sword-removing-hermit','Removes the sleeper’s sword and leaves food.','the hermit stole away his sword','tristram-sword-removing-hermitage'),
  ],'The sword is the one seized from Dagonet; removing it prevents continuing armed possession without killing the sleeper. This hermit is not automatically the earlier Servage religious host. The caretaker’s action has no stated completed cure.'],
  ['The return to the herdmen','summary',[
    p('tristram','Stays ten days, then leaves the hermitage and rejoins the herdmen.','came to the herdmen again','tristram-shepherd-forest-community'),
  ],'The sword is not said returned, and the later rescue uses Dinaunt’s separate weapon. Ten days of care does not establish full recovery from the prolonged distress.'],
  ['Tawleas believes the rumour and leaves his castle','summary',[
    p('tawleas-giant','Believes the false death rumour, ventures out of his castle and rests among the herdmen.','set him down to rest among them','tristram-shepherd-forest-community'),
    g('tristram-feeding-abusing-shepherds','Has the visiting giant in its company.','came to the herdmen','tristram-shepherd-forest-community'),
  ],'Tawleas/Tauleas are printed variants for this giant, distinct from the earlier slain Taulurd. The more-than-seven-years fear interval is his prior behaviour, not proof Tristram is actually dead. The present Tristram’s exact location within the community is not supplied until intervention.'],
  ['Dinaunt and the lady arrive at the well','direct',[
    p('dinaunt-cornwall','Arrives with a lady and dismounts to rest.','his name was Sir Dinaunt','tristram-dinaunt-rescue-well'),
    p('dinaunt-well-lady','Travels with the Cornish knight to the well.','led a lady with him','tristram-dinaunt-rescue-well'),
    p('tawleas-giant','Leaves the herdmen and hides beneath a tree at the approach.','hid him under a tree','tristram-dinaunt-well-hiding-tree'),
  ],'Dinaunt is not automatically Dinadan or Dinas. The lady has no given name or wife status. The giant’s concealment is physical, not magical invisibility.'],
  ['Tawleas takes Dinaunt and his horse','direct',[
    p('tawleas-giant','Takes the knight’s horse and lifts Dinaunt before him to threaten beheading.','pulled him afore him upon his horse','tristram-dinaunt-rescue-well'),
    p('dinaunt-cornwall','Is seized off foot by the mounted giant and faces the head-stroke threat.','would have stricken off his head','tristram-dinaunt-rescue-well'),
    ['dinaunt-tawleas-seized-horse','animal','Is taken and mounted by Tawleas with Dinaunt held before him.','tristram-dinaunt-rescue-well','took the horse and leapt upon him'],
    p('dinaunt-well-lady','Remains near the sudden seizure of her companion.',{from:'Dinaunt and the lady arrive at the well',text:'led a lady with him',reason:'The ambush immediately follows their shared arrival, with no departure or capture of the lady narrated.'},'tristram-dinaunt-rescue-well'),
  ],'The intended beheading has not happened. The stolen horse changes possession while remaining alive; Dinaunt’s accessible sword is introduced next.'],
  ['Tristram kills Tawleas with Dinaunt’s sword','direct',[
    p('tristram','Responds to the herdmen’s plea, takes the knight’s sword, beheads Tawleas and returns to the community.','he yede his way to the herdmen','tristram-shepherd-forest-community'),
    ['tawleas-giant','body','Is beheaded in the interrupted attack.','tristram-dinaunt-rescue-well','struck off Sir Tawleas’ head'],
    p('dinaunt-cornwall','Survives the giant’s interrupted beheading attempt.','Help yonder knight','tristram-dinaunt-rescue-well'),
    g('tristram-feeding-abusing-shepherds','Calls for rescue but admits it dares not intervene.','We dare not','tristram-shepherd-forest-community'),
    p('dinaunt-well-lady','Remains at the rescue of her companion.',{from:'Tawleas takes Dinaunt and his horse',text:'would have stricken off his head',reason:'The intervention immediately prevents the threatened killing before the same companion can depart.'},'tristram-dinaunt-rescue-well'),
  ],'The sword belongs to Dinaunt and is distinct from Dagonet’s weapon removed by the hermit. The giant actually dies while Dinaunt lives. Returning to the herdmen does not itself establish Tristram’s complete mental or physical recovery.'],
]},{book:9,chapter:20,scenes:[
  ['Dinaunt carries the giant’s head to Mark','direct',[
    p('dinaunt-cornwall','Carries Tawleas’s head to court and tells of the unknown naked rescuer.','Sir Dinaunt','tintagil-mark-court'),
    p('mark','Asks the location and resolves to see the man.','I will see that wild man','tintagil-mark-court'),
    ['tawleas-giant','body','Has the severed head carried to Mark as evidence of the killing.','tintagil-mark-court','the giant’s head'],
  ],'The head is only part of the giant’s dead body, not his living arrival. Dinaunt has not identified Tristram by name; the contemporary mad-man description remains a speaker’s account, not a new permanent identity.'],
  ['The search during the hunt','summary',[
    p('mark','Orders a hunt within a day or two and goes to the forest the next morning.','he went unto that forest','mark-tristram-forest-hunt'),
    g('mark-tristram-hunt-knights-hunters','Prepares and accompanies the ordered forest hunt.','his knights and his hunters','mark-tristram-forest-hunt'),
  ],'The time phrasing concerns preparation and departure rather than a precise summed chronology. The command does not already find the unknown man.'],
  ['The unknown man found beside the well','direct',[
    p('mark','Finds the naked man and signals his knights to bring him gently to the castle.','Take that naked man with fairness','tristram-dinaunt-rescue-well'),
    p('tristram','Lies naked beside the well with a sword.','a fair naked man, and a sword by him','tristram-dinaunt-rescue-well'),
    g('mark-tristram-hunt-knights-hunters','Responds to the horn and receives the gentle-handling order.','his knights came to him','tristram-dinaunt-rescue-well'),
  ],'The sword is consistent with Dinaunt’s weapon acquired after the hermit removed Dagonet’s. Mark does not recognize the man as Tristram yet; his earlier Matto guess remains unconfirmed. No animal kill follows the hunt signal.'],
  ['The mantles, bathing and recovery at Tintagil','summary',[
    p('tristram','Is covered, brought to Tintagil and regains remembrance through bathing, washing and warm nourishment.','well to his remembrance','tintagil-tristram-unrecognized-recovery'),
    g('mark-tristram-hunt-knights-hunters','Brings the man gently under mantles to the castle.','cast mantles upon Sir Tristram','tintagil-tristram-unrecognized-recovery'),
    g('tristram-tintagil-recovery-carers','Bathes, washes and feeds the patient without recognizing him.','there they bathed him, and washed him','tintagil-tristram-unrecognized-recovery'),
  ],'The carers may overlap the escort; they are not an independently counted staff. The source explicitly restores remembrance while saying no one recognizes him. No new sword handoff or permanent cure of every old injury is invented.'],
  ['Isoud and Bragwaine seek the recovered man','direct',[
    p('isoud-fair','Hears of the recovered stranger and goes to find him with her attendant.','we will go see this man','tintagil-tristram-recovery-inquiry'),
    p('bragwaine','Accompanies the queen’s inquiry.','called unto her Dame Bragwaine','tintagil-tristram-recovery-inquiry'),
    p('tristram-recovery-garden-informing-squire','Says the patient rests in the garden sun.','a squire told the queen','tintagil-tristram-recovery-inquiry'),
  ],'The patient is reported in the garden until seen next. The squire is not automatically either of Dagonet’s split pair. The queen has survived her earlier serious illness; no exact medical recovery interval is supplied.'],
  ['Recognition withheld in the garden','direct',[
    p('isoud-fair','Feels she has seen the stranger before but does not recognize him.','she was not remembered of him','tintagil-tristram-recognition-garden'),
    p('bragwaine','Hears the queen’s uncertainty at the garden encounter.','unto Dame Bragwaine','tintagil-tristram-recognition-garden'),
    p('tristram','Recognizes Isoud, turns away and weeps.','he knew her well enough','tintagil-tristram-recognition-garden'),
  ],'Recognition is asymmetric. His restored memory does not instantly restore the women’s identification of his altered appearance. The king and informing squire are not stated at this encounter.'],
  ['The brachet’s earlier history','commentary',[],
    'The narrator links the queen’s companion dog to the French princess’s earlier gift to Tristram and his first-Cornwall gift to Isoud. This is retrospective custody history, not a second puppy or a live princess joining the garden. The past gift to the queen was not earlier narrated as a separate scene and is disclosed here.'],
  ['The dog recognizes Tristram','direct',[
    ['tristram-french-princess-brachet','animal','Recognizes Tristram’s scent, leaps on him and licks and sniffs him.','tintagil-tristram-recognition-garden','this little brachet felt a savour of Sir Tristram'],
    p('tristram','Receives the dog’s unmistakable familiar greeting.','she leapt upon him','tintagil-tristram-recognition-garden'),
    p('isoud-fair','Is present with her constant dog at the discovery.','this little brachet','tintagil-tristram-recognition-garden'),
    p('bragwaine','Stays with the queen while the dog reveals the identity.','she leapt upon him','tintagil-tristram-recognition-garden'),
  ],'The same garden company is being observed through the dog’s action; the preceding inset explained rather than moved it. The dog is female in the source and a living witness by behaviour, not a talking narrator.'],
  ['Bragwaine and Isoud recognize him','direct',[
    p('bragwaine','Names the recovered man as Tristram.','it is mine own lord, Sir Tristram','tintagil-tristram-recognition-garden'),
    p('isoud-fair','Swoons on recognizing him and lies so a long while.','Isoud fell down in a swoon','tintagil-tristram-recognition-garden'),
    p('tristram','Is recognized alive by the two women.','mine own lord, Sir Tristram','tintagil-tristram-recognition-garden'),
    ['tristram-french-princess-brachet','animal','Remains by the recognized man after the revealing greeting.','tintagil-tristram-recognition-garden',{from:'The dog recognizes Tristram',text:'she leapt upon him',reason:'The recognition immediately answers the dog’s continuing greeting, and its refusal to leave is explicit next.'}],
  ],'The queen’s swoon is not death and her next speech proves recovery. Her false belief in his burial is corrected through actual recognition.'],
  ['Isoud warns of discovery and offers future help','direct',[
    p('isoud-fair','Recovers speech, warns of banishment or killing and proposes Arthur’s court with future contact.','as soon as my lord, King Mark, do know you','tintagil-tristram-recognition-garden'),
    p('tristram','Receives the warning and offer of continued fidelity.','grant King Mark his will','tintagil-tristram-recognition-garden'),
    ['tristram-french-princess-brachet','animal','Refuses to leave the man and threatens to disclose him publicly.','tintagil-tristram-recognition-garden','she will never leave you'],
    p('bragwaine','Remains with the queen through her revived speech.',{from:'Bragwaine and Isoud recognize him',text:'it is mine own lord, Sir Tristram',reason:'The warning follows the same recognition and swoon without a departure by the attendant.'},'tintagil-tristram-recognition-garden'),
  ],'The queen predicts Mark’s response but the king does not know yet. Future messages and visits are promises, not performed escapes or completed royal relocation.'],
  ['Tristram’s bitter answer','direct',[
    p('tristram','Asks Isoud to leave, blaming the dangers suffered for her love.','go from me','tintagil-tristram-recognition-garden'),
    p('isoud-fair','Receives the bitter rejection before departing next chapter.','O Madam','tintagil-tristram-recognition-garden'),
    p('bragwaine','Stays at the immediate answer to the queen’s offer.',{from:'Isoud warns of discovery and offers future help',text:'grant King Mark his will',reason:'The brief rejection directly answers the offer in the same garden gathering.'},'tintagil-tristram-recognition-garden'),
    ['tristram-french-princess-brachet','animal','Continues staying beside Tristram.','tintagil-tristram-recognition-garden',{from:'Isoud warns of discovery and offers future help',text:'she will never leave you',reason:'The reply does not remove the dog; its remaining after the queen’s departure is explicit next.'}],
  ],'The angry response does not itself undo the enchanted love or establish a new bodily injury. The actual queen’s departure is narrated next.'],
]},{book:9,chapter:21,scenes:[
  ['Andred recognizes Tristram by the brachet','direct',[
    p('isoud-fair','Leaves the recovered man at his request.','the queen departed',null),
    ['tristram-french-princess-brachet','animal','Stays by Tristram and barks at the arriving party.','tintagil-tristram-recognition-garden','bayed at them all'],
    p('tristram','Is approached while the dog keeps beside him.','the brachet would not from him','tintagil-tristram-recognition-garden'),
    p('mark','Arrives but initially doubts the identification.','I cannot suppose that','tintagil-tristram-recognition-garden'),
    p('andred-tristram-cousin','Identifies the man by the brachet despite his own previous fabricated death report.','this is Sir Tristram, I see by the brachet','tintagil-tristram-recognition-garden'),
  ],'The dog’s familiarity convinces Andred before Mark accepts it. No extra dead Tristram is created by the prior fraud. Bragwaine’s onward route is not stated in this departure.'],
  ['Tristram confirms his name','direct',[
    p('mark','Demands the true identity and regrets having restored him once he answers.','me repenteth of your recovery','tintagil-tristram-recognition-garden'),
    p('tristram','Confirms his real name and submits to the king’s disposition.','my name is Sir Tristram de Liones','tintagil-tristram-recognition-garden'),
    p('andred-tristram-cousin','Remains at confirmation of the identity he has just asserted.',{from:'Andred recognizes Tristram by the brachet',text:'this is Sir Tristram, I see by the brachet',reason:'The king’s inquiry immediately follows Andred’s identification at the same garden encounter.'},'tintagil-tristram-recognition-garden'),
    ['tristram-french-princess-brachet','animal','Stays beside its identified former master.','tintagil-tristram-recognition-garden',{from:'Andred recognizes Tristram by the brachet',text:'the brachet would not from him',reason:'The identification and answer follow the same barking encounter without the dog leaving.'}],
  ],'Mark’s knowledge now changes from doubt to the named confession. His regret is not an execution or a reversal of the restored memory.'],
  ['The barons refuse the death sentence','direct',[
    p('mark','Calls for his barons to judge the recovered knight to death.','judge Sir Tristram to the death','tintagil-tristram-banishment-council'),
    p('tristram','Faces the threatened sentence without a completed execution.','Sir Tristram','tintagil-tristram-banishment-council'),
    p('dinas-seneschal','Especially opposes assent to killing the knight.','in especial Sir Dinas','tintagil-tristram-banishment-council'),
    p('fergus-tristram-follower','Joins the strongest opposition to the death demand.','Sir Fergus','tintagil-tristram-banishment-council'),
    g('tristram-death-refusing-mark-barons','Refuses assent to execution.','many of his barons would not assent','tintagil-tristram-banishment-council'),
  ],'Dinas and Fergus overlap the resisting barons. The council is a new setting, so the dog and Andred are not automatically assigned permanent seats by their prior garden attendance.'],
  ['The ten-year banishment sworn','summary',[
    p('tristram','Swears the ten-year banishment on a book and is escorted toward the ship.','took his oath upon a book',null),
    p('mark','Presides over the oath before departure.','before the king and his barons','tintagil-tristram-banishment-council'),
    g('tristram-banishment-escorting-barons','Includes both friends and enemies in the escort to the ship.','some were his friends and some his foes','tristram-dinadan-banishment-embarkation'),
  ],'The term is ten years imposed now, not ten years already elapsed. The escort may overlap the council and cannot be counted as a wholly new baronial population. The next challenge occurs during the departure process.'],
  ['Dinadan challenges before departure','direct',[
    p('dinadan','Arrives seeking Tristram and asks a joust before he goes.','his name was Dinadan','tristram-dinadan-banishment-embarkation'),
    p('tristram','Agrees conditional on the escorting lords’ permission.','an these lords will give me leave','tristram-dinadan-banishment-embarkation'),
    g('tristram-banishment-escorting-barons','Is asked for leave to permit the departing knight’s course.','these lords','tristram-dinadan-banishment-embarkation'),
  ],'Dinadan already seeks the named knight; he is not another unknown enemy supplied by the nickname. No tournament, full court assembly or delay of ten years is implied.'],
  ['Dinadan unhorsed and joins Tristram','direct',[
    p('tristram','Throws Dinadan and welcomes the request for shared travel.','Ye shall be right welcome','tristram-dinadan-banishment-embarkation'),
    p('dinadan','Falls alive and asks to accompany the victor.','go in his fellowship','tristram-dinadan-banishment-embarkation'),
    g('tristram-banishment-escorting-barons','Grants leave for the joust.','the barons granted thereto','tristram-dinadan-banishment-embarkation'),
  ],'The fall does not kill the new companion or a mount. Shared travel is voluntary here, before Tristram’s later coercive threat during the thirty-knight rescue.'],
  ['Tristram’s message to Mark and his enemies','direct',[
    p('tristram','Boards with Dinadan and gives a bitter message recounting his services and promising a return.','Greet well King Mark and all mine enemies','tristram-dinadan-departure-vessel'),
    p('dinadan','Travels aboard with the exiled companion.','they took their horses and rode to their ships together','tristram-dinadan-departure-vessel'),
  ],'The retrospective list includes services not fully staged earlier, including the Hundred Knights and Northgalis kings’ threat to Cornwall. Do not fabricate earlier scenes or infer all named people physically aboard. The singular/plural ship and in-sea/next-departure wording compress embarkation; no extra voyage is invented. A recipient of the spoken message is not individually named.'],
  ['The sea departure','direct',[
    p('tristram','Takes the sea after the farewell message.','forthwithal he took the sea',null),
    p('dinadan','Continues with the seaborne companion he has joined.',{from:'Tristram’s message to Mark and his enemies',text:'they took their horses and rode to their ships together',reason:'The immediate sailing continues the just-established joint embarkation, with both landing together next chapter.'},null),
  ],'The sailing gives no final destination or completed return despite the earlier promise to come again. The queen’s dog is not expressly loaded aboard.'],
]},{book:9,chapter:22,scenes:[
  ['The bridge encounter with Ector and Bors','direct',[
    p('tristram','Lands with Dinadan and offers Bors a course that is refused.','Sir Tristram would have jousted','tristram-dinadan-next-landing-bridge'),
    p('dinadan','Is thrown horse and man by Ector.','smote him and his horse down','tristram-dinadan-next-landing-bridge'),
    p('ector-de-maris','Overthrows Dinadan at the coastal bridge.','Sir Ector jousted with Sir Dinadan','tristram-dinadan-next-landing-bridge'),
    p('bors-younger','Rejects jousting a Cornish knight with a general insult.','Sir Bors de Ganis','tristram-dinadan-next-landing-bridge'),
  ],'No horse or rider death is supplied. Bors does not yet know the personal identity, and his insult is not an editorial regional trait. The landing has no modern named port.'],
  ['Bleoberis unhorsed and the crowned trappings noticed','direct',[
    p('bleoberis','Arrives with Driant and is thrown by Tristram.','Sir Tristram smote down Sir Bleoberis','tristram-dinadan-next-landing-bridge'),
    p('driant','Arrives with the new challenger.','Sir Bleoberis and Sir Driant','tristram-dinadan-next-landing-bridge'),
    p('tristram','Wins the course while displaying crown-embroidered trappings.','trappours embroidered with crowns','tristram-dinadan-next-landing-bridge'),
    p('bors-younger','Revises his estimate on seeing the unknown knight’s prowess.','so great valour nor so valiant','tristram-dinadan-next-landing-bridge'),
    ...[['dinadan','Remains beside his fellow after the previous fall.'],['ector-de-maris','Stays for the next bridge course.']].map(([id,state])=>p(id,state,{from:'The bridge encounter with Ector and Bors',text:'smote him and his horse down',reason:'The newcomers arrive directly into the same ongoing six-knight bridge encounter.'},'tristram-dinadan-next-landing-bridge')),
  ],'The trappings are visible recognition marks, not proof of a disclosed personal name or an actual crown on the rider’s head. Bleoberis survives the fall.'],
  ['The messenger seeking help for Launcelot','direct',[
    p('tristram','Leaves the four and encounters the warning maiden in the forest.','Sir Tristram and Sir Dinadan departed','morgan-thirty-ambush-warning-forest'),
    p('dinadan','Travels with the exile to the messenger meeting.','into a forest','morgan-thirty-ambush-warning-forest'),
    p('morgan-ambush-warning-maiden','Seeks Arthurian rescuers because she knows Morgan’s plan for thirty knights.','there met them a damosel','morgan-thirty-ambush-warning-forest'),
  ],'Morgan’s arrangement and Launcelot’s expected next-day route are background intelligence, not a witnessed attack or the sorceress physically in this meeting. The maiden’s appearances are then narrated in an awkward reordered sequence, not automatically multiple different maidens.'],
  ['The four knights undertake to watch the ambush','direct',[
    p('morgan-ambush-warning-maiden','Warns the other four knights and obtains a rescue promise.','told them all four','morgan-ambush-four-watchers-warning-place'),
    ...[['bors-younger','Sir Bors'],['ector-de-maris','Sir Ector'],['driant','Sir Driant'],['bleoberis','all four']].map(([id,q])=>p(id,`Promises to watch and assist Launcelot as the member ${id}.`,q,'morgan-ambush-four-watchers-warning-place')),
  ],'The sentence names three men but says four; Bleoberis is supplied by the immediately preceding four-person group and the later explicit four-watcher roster. The scouting party is not a new uncounted army, and the warning’s chronology is compressed after the first meeting with Tristram.'],
  ['The plot told to Tristram and Dinadan','direct',[
    p('morgan-ambush-warning-maiden','Explains the planned attack to the pair and is asked to guide them.','told them all the treason','morgan-ambush-tristram-dinadan-warning-place'),
    p('tristram','Asks to be brought to the intended meeting site.','bring me to that same place','morgan-ambush-tristram-dinadan-warning-place'),
    p('dinadan','Hears the warning beside his companion.','with Sir Tristram and with Sir Dinadan','morgan-ambush-tristram-dinadan-warning-place'),
  ],'This restates their messenger encounter after the four-watcher inset. No extra identical courier or additional attack is created to regularize the narrative order. Launcelot remains absent.'],
  ['Dinadan disputes the odds','direct',[
    p('dinadan','Objects to fighting thirty and sarcastically asks for the Cornish shield.','if ye will lend me your shield','morgan-ambush-tristram-dinadan-warning-place'),
    p('tristram','Urges his companion to do a share of the fighting.','do but your part','morgan-ambush-tristram-dinadan-warning-place'),
    p('morgan-ambush-warning-maiden','Remains with the warned pair before guiding them.',{from:'The plot told to Tristram and Dinadan',text:'bring me to that same place',reason:'The odds argument immediately answers the rescue plan before an onward route is narrated.'},'morgan-ambush-tristram-dinadan-warning-place'),
  ],'Fifteen each is Dinadan’s proposed division of the thirty, not thirty extra knights. The regional-shield jibe is sarcasm, not a magical immunity property. The requested loan is not granted.'],
  ['The shield retained and Tristram’s threat','direct',[
    p('tristram','Keeps the shield for the giver’s sake and threatens to kill Dinadan unless he stays.','here I shall slay thee','morgan-ambush-tristram-dinadan-warning-place'),
    p('dinadan','Promises to watch and protect himself, regretting the company.','I promise you to look upon','morgan-ambush-tristram-dinadan-warning-place'),
    p('morgan-ambush-warning-maiden','Is present for the coerced rescue agreement.',{from:'Dinadan disputes the odds',text:'do but your part',reason:'The threat directly continues the same argument in the warning party, without her departure.'},'morgan-ambush-tristram-dinadan-warning-place'),
  ],'The threat is not executed. The shield stays with Tristram; its unnamed female giver is not automatically identified from another gift scene. Dinadan’s coerced stay is distinct from his earlier voluntary travel request.'],
  ['The thirty pass the four watching knights','direct',[
    g('morgan-thirty-ambush-knights','Passes the four watchers and comes upon Tristram and Dinadan.','the thirty knights passed on','tristram-dinadan-thirty-rescue-field'),
    ...[['bors-younger','Waits to see the ambushers’ intended action.'],['ector-de-maris','Lets the thirty pass under the rescue plan.'],['driant','Watches with the other three defenders.'],['bleoberis','Stays in the four-person scouting party.']].map(([id,state])=>p(id,state,'these four knights','morgan-ambush-four-watchers-place')),
    p('tristram','Is reached by the moving ambush force.','came by Sir Tristram','tristram-dinadan-thirty-rescue-field'),
    p('dinadan','Is with Tristram as the thirty approach.','by Sir Dinadan','tristram-dinadan-thirty-rescue-field'),
  ],'The two forces deliberately avoid an initial fight. The watchers’ exact distance from the later action is unstated. The maiden’s position after guiding is not narrated and is not automatically inside the battle.'],
  ['Tristram attacks the ambush party','direct',[
    p('tristram','Declares himself for Launcelot and kills two by spear and ten by sword.','two with one spear and ten with his sword','tristram-dinadan-thirty-rescue-field'),
    ['morgan-twelve-explicitly-slain-ambushers','body','Lies killed in the declared spear-and-sword sequence.','tristram-dinadan-thirty-rescue-field','there he slew two'],
    g('morgan-eighteen-remaining-ambushers','Remains after the twelve explicitly counted killings.','against you for the love of Sir Launcelot','tristram-dinadan-thirty-rescue-field'),
    p('dinadan','Stays at hand before joining the fight next.',{from:'The thirty pass the four watching knights',text:'by Sir Dinadan',reason:'The declared attack immediately begins at the pair’s position, before Dinadan’s explicit entry in the following cut.'},'tristram-dinadan-thirty-rescue-field'),
  ],'The twelve are part of the original thirty, not an extra attack wave. The four watchers are explicitly confirmed to see all the battle later, but no participation by them is invented. Launcelot is the absent cause.'],
  ['Dinadan joins and ten enemies flee','direct',[
    p('dinadan','Joins and fights effectively in the rescue.','he did passing well','tristram-dinadan-thirty-rescue-field'),
    p('tristram','Continues the successful rescue after his twelve explicit kills.',{from:'Tristram attacks the ambush party',text:'two with one spear and ten with his sword',reason:'Dinadan’s entry directly continues the same combat with no withdrawal by Tristram.'},'tristram-dinadan-thirty-rescue-field'),
    g('morgan-ten-fleeing-ambushers','Escapes as the stated ten who get away.','there went but ten away, and they fled',null),
    g('morgan-eight-other-nonfleeing-ambushers','Has no individually specified outcome beyond not being among the ten escaping.','of the thirty knights there went but ten away',null),
  ],'Thirty minus twelve explicit dead and ten escaping leaves eight whose exact fatal or incapacitated outcomes are not individually narrated. Do not invent eight named deaths or count the overlapping prior eighteen as extra survivors. Dinadan’s wounds are disclosed next chapter, not retroactively certified in detail here.'],
  ['The four thank the unknown rescuer','direct',[
    ...[['bors-younger','Sir Bors de Ganis'],['ector-de-maris','his three fellows'],['driant','all four knights'],['bleoberis','they all desired']].map(([id,q])=>p(id,`Thanks the unnamed rescuer as the watching knight ${id}.`,q,'tristram-dinadan-thirty-rescue-field')),
    p('tristram','Declines the lodging invitation and withholds his name.','I will not tell you my name','tristram-dinadan-thirty-rescue-field'),
    p('dinadan','Remains beside the rescuer after joining the fight.',{from:'Dinadan joins and ten enemies flee',text:'he did passing well',reason:'The thanks immediately conclude the same two-man rescue before the companions ride off together.'},'tristram-dinadan-thirty-rescue-field'),
  ],'The four identify the same bridge rider, not yet his personal name. They watched without fighting; their gratitude does not mean Launcelot was physically rescued from already present attackers on him.'],
]},{book:9,chapter:23,scenes:[
  ['The herdmen describe the castle’s lodging custom','direct',[
    p('tristram','Asks for lodging and urges his companion to undertake the required contest.','wherefore ye may not with your worship refuse','tristram-dinadan-lodging-herdmen-road'),
    p('dinadan','Objects that compulsory two-knight jousting makes poor hospitality.','There is shrewd harbour','tristram-dinadan-lodging-herdmen-road'),
    g('two-knight-lodging-informing-herdmen','Explains only winners obtain lodging at the nearby castle.','if ye beat them ye shall be well harboured','tristram-dinadan-lodging-herdmen-road'),
  ],'These herdmen near the new sea landing are not automatically Tristram’s former Cornish feeders. Dinadan’s Round Table status is explicit in the address, without making Tristram a member yet. The custom is reported before the actual visit.'],
  ['The two guardians defeated and lodging won','direct',[
    p('tristram','Overthrows a defender with his reluctant companion and enters for hospitality.','Sir Tristram and Sir Dinadan smote them down both','two-knight-custom-lodging-castle'),
    p('dinadan','Accepts the obligation and shares the successful courses.','as Sir Tristram required him','two-knight-custom-lodging-castle'),
    g('two-knight-lodging-castle-lords','Falls in the jousts and hosts the winners.','they entered into the castle and had good cheer','two-knight-custom-lodging-castle'),
  ],'The two opponents’ individual names and pairings are not given. Defeat does not kill them or transfer permanent ownership of the castle.'],
  ['Palomides and Gaheris demand the custom','direct',[
    p('palamides','Arrives at the gate requesting the lodging challenge.','Sir Palomides and Sir Gaheris','two-knight-custom-lodging-castle-gate'),
    p('gaheris','Joins the incoming challenge pair.','requiring to have the custom','two-knight-custom-lodging-castle-gate'),
    p('dinadan','Objects to being deprived of rest after disarming.','I would have my rest','two-knight-custom-lodging-castle'),
    p('tristram','Insists the winners must now defend the same custom.','now must we needs defend the custom','two-knight-custom-lodging-castle'),
  ],'Unarming is actual; rearming is required before the next courses. The request is a fresh pair, not the original unnamed hosts becoming named retroactively.'],
  ['The two opposed falls','direct',[
    p('tristram','Throws Gaheris in the first paired course.','Sir Gaheris had a fall','two-knight-custom-lodging-castle-field'),
    p('gaheris','Falls against Tristram.','Sir Gaheris encountered with Sir Tristram','two-knight-custom-lodging-castle-field'),
    p('palamides','Throws Dinadan in the second course.','Sir Palomides encountered with Sir Dinadan','two-knight-custom-lodging-castle-field'),
    p('dinadan','Falls and is bruised in the encounter.','Sir Dinadan had a fall','two-knight-custom-lodging-castle-field'),
  ],'Fall for fall gives opposing results, not two deaths. Dinadan’s injury is specified by his next explanation.'],
  ['Dinadan refuses another fight through injury','direct',[
    p('dinadan','Refuses foot combat because of bruising and prior wounds from the thirty knights.','I am sore wounded of the thirty knights','two-knight-custom-lodging-castle-field'),
    p('tristram','Unlaces the companion’s helm and asks for help.','unlaced Sir Dinadan’s helm','two-knight-custom-lodging-castle-field'),
    ...[['palamides','Waits for the proposed continuation on foot.'],['gaheris','Remains after his earlier fall while Dinadan objects.']].map(([id,state])=>p(id,state,{from:'The two opposed falls',text:'then was it fall for fall',reason:'The discussion directly follows the paired courses in the same four-person encounter.'},'two-knight-custom-lodging-castle-field')),
  ],'Dinadan’s comparison of his companion to a madman is a criticism of risk-taking, not evidence the former forest crisis has recurred. His quarter-year bed rest under Launcelot is a report of another past injury, not the duration of the current wound.'],
  ['Tristram offers to fight the pair','direct',[
    p('tristram','Offers to contest both opponents despite his companion’s refusal.','I will fight with them both','two-knight-custom-lodging-castle-field'),
    p('palamides','Prepares and begins the combined encounter.','Sir Palomides and Sir Gaheris dressed them','two-knight-custom-lodging-castle-field'),
    p('gaheris','Meets the beginning of the foot exchange.','smote at them both','two-knight-custom-lodging-castle-field'),
    p('dinadan','Strikes Gaheris once or twice and withdraws.','a stroke or two, and turned from him','two-knight-custom-lodging-castle-field'),
  ],'Dinadan’s brief participation does not cure his injuries or negate his stated reluctance. No fatal result is supplied in this opening exchange.'],
  ['Palomides chooses single combat','direct',[
    p('palamides','Rejects the unequal two-on-one and fights Tristram alone, eventually driven back.','too much shame for us two knights','two-knight-custom-lodging-castle-field'),
    p('tristram','Redoubles blows and forces Palamides back over three strides.','drove Sir Palomides aback','two-knight-custom-lodging-castle-field'),
    p('gaheris','Stands aside at the other knight’s direction.','bid Sir Gaheris stand aside','two-knight-custom-lodging-castle-field-edge'),
    p('dinadan','Stays aside with Gaheris, unwilling to continue fighting.','that knight that hath no list to fight','two-knight-custom-lodging-castle-field-edge'),
  ],'Rode together after the foot-combat setup is retained without inventing a remount sequence; the prose then describes strokes and ground gained. Neither fighter is declared dead or formally yielded.'],
  ['The duel separated and peace proposed','direct',[
    p('gaheris','Joins Dinadan in physically separating the combatants.','Sir Gaheris and Sir Dinadan went betwixt them','two-knight-custom-lodging-castle-field'),
    p('dinadan','Helps halt the duel.','departed them in sunder','two-knight-custom-lodging-castle-field'),
    p('tristram','Agrees to the proposal to lodge together.','by assent of Sir Tristram','two-knight-custom-lodging-castle-field'),
    p('palamides','Is separated from the ongoing contest.','departed them','two-knight-custom-lodging-castle-field'),
  ],'Separation averts a fatal outcome and no decisive winner is declared. A proposal for shared lodging is not accepted by Dinadan, whose refusal follows.'],
  ['Dinadan leaves the castle','direct',[
    p('dinadan','Refuses to stay, takes horse and armour and leaves in anger.','took his horse, and his harness, and departed',null),
    p('tristram','Remains at the parting before requesting a guide next.',{from:'The duel separated and peace proposed',text:'by assent of Sir Tristram',reason:'Dinadan’s refusal directly answers the lodging proposal with no prior departure by Tristram.'},'two-knight-custom-lodging-castle-field'),
    ...[['palamides','Remains after the stopped duel as the unwilling guest leaves.'],['gaheris','Stays after helping separate the combatants.']].map(([id,state])=>p(id,state,{from:'The duel separated and peace proposed',text:'departed them in sunder',reason:'Only Dinadan is narrated departing from the just-concluded four-knight encounter.'},'two-knight-custom-lodging-castle-field')),
  ],'Taking harness does not mean healing his bruises. The departure is not a new oath of permanent enmity or abandonment by the next guide.'],
  ['The two companions lodge at a priory','direct',[
    p('tristram','Obtains a guide, catches Dinadan and lodges two miles away.','overtook Sir Dinadan','tristram-dinadan-two-mile-priory'),
    p('dinadan','Is overtaken and shares the quieter priory lodging.','there they were well at ease','tristram-dinadan-two-mile-priory'),
    g('two-knight-lodging-castle-lords','Supplies the requested guide.','so they did','two-knight-custom-lodging-castle'),
    p('two-knight-castle-priory-guide','Conducts Tristram to the alternative lodging.','a man to bring him to a lodging','tristram-dinadan-two-mile-priory'),
    p('tristram-dinadan-priory-good-man','Hosts the pair in the priory.','with a good man in a priory','tristram-dinadan-two-mile-priory'),
  ],'The guide and host are distinct roles without an explicit identity link. At ease is rest, not an explicit complete wound cure. Palamides and Gaheris do not automatically accompany the departing pair.'],
  ['The four watchers meet Launcelot','direct',[
    ...[['bors-younger','Sir Bors'],['bleoberis','Sir Bleoberis'],['ector-de-maris','Sir Ector'],['driant','Sir Driant']].map(([id,q])=>p(id,`Remains at the rescue field and meets Launcelot as ${q}.`,q,'tristram-dinadan-thirty-rescue-field')),
    p('launcelot','Meets the four that night at the scene of the intercepted ambush.','there they met with Sir Launcelot','tristram-dinadan-thirty-rescue-field'),
  ],'Colgrevance is an absent promised host for the same night, not a sixth current arrival. This is Launcelot’s actual arrival after the rescue; he was not physically in Tristram’s earlier fight with the thirty.'],
]},{book:9,chapter:24,scenes:[
  ['Launcelot recognizes the Cornish shield in the report','direct',[
    p('launcelot','Infers the rescuer is Tristram from the reported shield and praises him.','wist he well that it was Sir Tristram','tristram-dinadan-thirty-rescue-field'),
    ...[['bors-younger','Remains as one of the four reporting watchers.'],['bleoberis','Hears Launcelot identify the absent rescuer.'],['ector-de-maris','Stays at the rescue field with his fellows.'],['driant','Continues the four-knight meeting with Launcelot.']].map(([id,state])=>p(id,state,{section:'book-9-chapter-23',from:'The four watchers meet Launcelot',text:'there they met with Sir Launcelot',reason:'But anon continues the same night’s meeting as Launcelot hears the shield description from the gathered watchers.'},'tristram-dinadan-thirty-rescue-field')),
  ],'Recognition is Launcelot’s inference from the emblem, not a new disclosure by Tristram himself. The champion remains absent at the separate priory.'],
  ['Pellinore questions Dinadan about the departed knight','direct',[
    p('pellinore-priory-name-challenger','Fails to learn the visitor’s name and threatens to force it by pursuit.','a knight in that priory that hight Pellinore','tristram-dinadan-two-mile-priory'),
    p('dinadan','Cannot ride because of bruising and warns the would-be pursuer.','so sore bruised that he might not ride','tristram-dinadan-two-mile-priory'),
    p('tristram','Leaves Dinadan to rest without disclosing his name to the priory knight.','Sir Tristram departed',null),
  ],'This unqualified knight Pellinore is not automatically the earlier King Pellinore, whose death is elsewhere in the narrative. The source-role key preserves the identity uncertainty. Dinadan is not fully recovered merely because the previous night was comfortable.'],
  ['Pellinore wounded in the shoulder','direct',[
    p('pellinore-priory-name-challenger','Pursues, demands a course and is thrown with a shoulder wound.','wounded him through the shoulder','tristram-priory-pellinore-pursuit-road'),
    p('tristram','Throws the pursuer and continues his route.','passed on his way',null),
  ],'The wound is actual, not a death. The encounter supplies neither the pursuer’s royal title nor an explicit cure of the defeated man.'],
  ['The Castle of Maidens tournament announced','direct',[
    p('tristram','Meets heraldic messengers the next day and plans to attend the tournament.','Sir Tristram met with pursuivants','castle-maidens-tournament-message-road'),
    g('castle-maidens-seeking-pursuivants','Reports the Scottish and North Welsh kings’ tournament and seeks renowned entrants.','these pursuivants sought all the country','castle-maidens-tournament-message-road'),
  ],'The kings and Launcelot are absent subjects of this announcement. Carados is again specifically Scottish; the earlier paired Scottish-king judge tension remains unresolved. A planned attendance is not a completed course or assigned tournament side.'],
  ['Kay provokes the unwilling Tristram','direct',[
    p('tristram','Tries to avoid bruising before the great tournament but faces a forced challenge.','by cause he would not be hurt nor bruised','tristram-kay-sagramore-pre-tournament-road'),
    p('kay','Insists on a joust or a recreant surrender from the Cornish rider.','joust with me, or else yield thee','tristram-kay-sagramore-pre-tournament-road'),
    p('sagramore','Travels with Kay at the encounter.','Sir Kay, the Seneschal, and Sir Sagramore','tristram-kay-sagramore-pre-tournament-road'),
    g('castle-maidens-seeking-pursuivants','Is part of the plural travelling encounter when the two knights are met.','by adventure they met with Sir Kay','tristram-kay-sagramore-pre-tournament-road'),
  ],'The source’s they continues the messenger encounter, but no permanent escort oath is inferred. Sagramore is active after the earlier thigh fracture, with elapsed healing and recovery unrecorded rather than a new invented cure.'],
  ['Kay turns back and is unhorsed','direct',[
    p('tristram','Turns on the insistent challenger, throws him and rides onward.','so he rode forth',null),
    p('kay','Initially turns away, then reluctantly faces the course and falls.','Sir Kay turned with evil will','tristram-kay-sagramore-pre-tournament-road'),
    p('sagramore','Remains at his companion’s defeat before following next.',{from:'Kay provokes the unwilling Tristram',text:'Sir Kay, the Seneschal, and Sir Sagramore',reason:'Kay’s course immediately develops the same two-knight challenge with no departure by his companion.'},'tristram-kay-sagramore-pre-tournament-road'),
  ],'The opponent’s back-turning changes his posture, not identity. No rider or horse death is given. The pursuivants’ further location is not narrated once the jousts take focus.'],
  ['Sagramore unhorsed','direct',[
    p('sagramore','Follows and compels a course, then is thrown.','smote down Sir Sagramore le Desirous','tristram-sagramore-following-joust-road'),
    p('tristram','Throws the second pursuer and again rides onward.','rode his way',null),
  ],'Kay remains behind rather than automatically taking part in this separate following challenge. Sagramore’s fall is not fatal and does not explicitly renew the prior thigh fracture.'],
  ['The promise of an adventurous knight','direct',[
    p('tristram','Accepts a maiden’s offer to seek honour against a harmful knight.','glad to go with her','tristram-morgan-lure-maiden-road'),
    p('morgan-tristram-lure-maiden','Promises the encounter while concealing the underlying ambush.','a damosel that told him','tristram-morgan-lure-maiden-road'),
  ],'Her affiliation and true purpose are not disclosed until Gawaine’s intervention. The promised harmful knight is a lure, not an independently witnessed new adversary.'],
  ['Gawaine recognizes Morgan’s messenger','direct',[
    p('tristram','Rides six miles with the guide and admits he does not know the destination.','as the damosel will lead me','tristram-gawaine-morgan-maiden-meeting'),
    p('morgan-tristram-lure-maiden','Is recognized by Gawaine as Morgan’s servant.','a damosel of Queen Morgan le Fay','tristram-gawaine-morgan-maiden-meeting'),
    p('gawaine','Recognizes the affiliation and warns the rider against following.','ye shall not ride with her','tristram-gawaine-morgan-maiden-meeting'),
  ],'Gawaine knows the maiden, not yet explicitly the unnamed Cornish companion. His blanket accusation of prior ill is a speaker’s judgment; Morgan remains absent at her castle.'],
  ['The messenger compelled to explain','direct',[
    p('gawaine','Draws sword and threatens death unless the purpose is confessed.','thou shalt die for it right anon','tristram-gawaine-morgan-maiden-meeting'),
    p('morgan-tristram-lure-maiden','Asks mercy and promises explanation for safe conduct.','if ye will save my life','tristram-gawaine-morgan-maiden-meeting'),
    p('tristram','Remains as the intended victim of the interrupted lure.',{from:'Gawaine recognizes Morgan’s messenger',text:'as the damosel will lead me',reason:'The compelled explanation directly follows Gawaine’s warning at the same three-person meeting.'},'tristram-gawaine-morgan-maiden-meeting'),
  ],'The confession is coerced. The threatened killing does not occur, and Tristram has not independently learned the details until the reply.'],
  ['The plot of the thirty ladies and thirty knights','direct',[
    p('morgan-tristram-lure-maiden','Explains thirty women assigned to lure either famous knight to a thirty-knight tower ambush.','thirty ladies to seek and espy','tristram-gawaine-morgan-maiden-meeting'),
    p('gawaine','Condemns the disclosed treason.','that ever such false treason should be wrought','tristram-gawaine-morgan-maiden-meeting'),
    p('tristram','Hears the plan targeting himself or Launcelot.','Sir Launcelot or Sir Tristram','tristram-gawaine-morgan-maiden-meeting'),
  ],'Thirty assigned women and thirty waiting knights are separate reported groups, not sixty people present in this conversation. The ambush may overlap or succeed the earlier thirty-knight plot; no unsupported full replacement roster or mass resurrection is asserted.'],
]},{book:9,chapter:25,scenes:[
  ['Gawaine and Tristram agree to confront the ambush','direct',[
    p('gawaine','Asks the Cornish knight to stand with him and increasingly suspects his identity.','deemed well that he was Sir Tristram','morgan-castle-gawaine-tristram-approach'),
    p('tristram','Agrees and cites his earlier two-man victory over thirty of Morgan’s company.','a fellow met with thirty knights','morgan-castle-gawaine-tristram-approach'),
  ],'Gawaine infers from the recent battle report, rather than having received a spoken name. The maiden’s continued escort is not stated. The former thirty are reported opponents, not every dead man alive again in the new challenge.'],
  ['Gawaine challenges Morgan and her thirty knights','direct',[
    p('gawaine','Calls outside the castle, exposes the plot and demands the knights come out.','send out your knights','morgan-thirty-knights-castle-outside'),
    p('tristram','Stands with the challenger at the castle front.','when they came afore the castle','morgan-thirty-knights-castle-outside'),
  ],'The demand addresses people inside, whose actual response and physical presence are given next. The awkward printed let-see-Sir-Gawaine wording is not an additional Gawaine issuing a third challenge.'],
  ['The knights refuse to come out','direct',[
    p('morgan','Answers with her knights and refuses to send them against the renowned companion.','the queen spake','morgan-thirty-knights-castle-inside'),
    g('morgan-thirty-refusing-castle-knights','Recognizes the Cornish champion’s prowess and declines the challenge.','all the thirty knights at once','morgan-thirty-knights-castle-inside'),
    p('gawaine','Hears the reply crediting his companion rather than himself.','Sir Gawaine, full well wottest thou','morgan-thirty-knights-castle-outside'),
    p('tristram','Remains outside as the recognized feared champion.','that good knight that is there with thee','morgan-thirty-knights-castle-outside'),
  ],'The castle threshold prevents an actual fight. Some knights’ familiarity may overlap surviving earlier ambushers, not justify mapping every one of the present thirty to previously slain men. Recognition by these enemies does not disclose the name publicly to every later traveller.'],
  ['Kay and Sagramore join the road company','summary',[
    p('gawaine','Rides a day or two with the Cornish knight and welcomes two familiar fellows.','glad of Sir Gawaine, and he of them','gawaine-tristram-kay-sagramore-road'),
    p('tristram','Continues with the enlarged company without a direct name disclosure.','they wist not what he was','gawaine-tristram-kay-sagramore-road'),
    p('kay','Joins and only guesses the Cornish rider’s identity.','Sir Kay and Sir Sagramore','gawaine-tristram-kay-sagramore-road'),
    p('sagramore','Travels with Kay and shares the uncertain recognition.','but by deeming','gawaine-tristram-kay-sagramore-road'),
  ],'The prior well disclosure to Kay conflicts with his renewed uncertainty; preserve the source-order knowledge tension, not a memory-loss event invented to repair it. Two day-or-two phrases need not be forced to an exact total.'],
  ['Breuse pursues a lady','direct',[
    p('breuse-saunce-pite','Chases a woman intending to kill her after killing her lover.','Sir Breuse Saunce Pité chasing a lady','breuse-gawaine-tristram-lady-pursuit'),
    p('breuse-pursued-bereaved-lady','Flees the man who has killed her paramour.','for to have slain her','breuse-gawaine-tristram-lady-pursuit'),
    ...[['gawaine','Sees the pursuit with the travelling company.'],['tristram','Witnesses the dangerous chase.'],['kay','Is with the group sighting Breuse.'],['sagramore','Sees the pursuit beside his companions.']].map(([id,state])=>p(id,state,'they were ware of Sir Breuse','breuse-gawaine-tristram-hidden-observers')),
  ],'The slain lover is an absent reported victim, not a body being carried in this chase. The woman is still alive. No named lady identity or earlier Breuse victim is automatically assigned.'],
  ['Gawaine orders the others to remain hidden','direct',[
    p('gawaine','Plans to intervene alone and tells the other three not to reveal themselves.','show none of you forth','breuse-gawaine-tristram-hidden-observers'),
    ...[['tristram','Stays hidden under Gawaine’s plan.'],['kay','Receives the order to remain out of sight.'],['sagramore','Waits with the other concealed companions.']].map(([id,state])=>p(id,state,'Hold you all still','breuse-gawaine-tristram-hidden-observers')),
  ],'The reason is Breuse’s fast horse and likely flight if he sees the group. The two people being pursued and pursuing remain elsewhere on the road, not members of the whispered planning conversation.'],
  ['Gawaine unhorsed and trampled','direct',[
    p('gawaine','Interposes, is overthrown and is ridden over repeatedly.','overthwart him twenty times','breuse-gawaine-tristram-lady-pursuit'),
    p('breuse-saunce-pite','Sees only Gawaine, unhorses him and tries to destroy him by trampling.','to have destroyed him','breuse-gawaine-tristram-lady-pursuit'),
    p('breuse-pursued-bereaved-lady','Is the person Gawaine interposes to protect.','betwixt Sir Breuse and the lady','breuse-gawaine-tristram-lady-pursuit'),
    ...[['tristram','Sees the hidden plan fail and prepares to intervene.'],['kay','Stays at the observation position during Gawaine’s fall.'],['sagramore','Remains with the hidden riders while the attack continues.']].map(([id,state])=>p(id,state,{from:'Gawaine orders the others to remain hidden',text:'Hold you all still',reason:'The solo intervention immediately follows the concealment instruction before Tristram breaks cover next.'},'breuse-gawaine-tristram-hidden-observers')),
  ],'The repeated trampling is serious actual violence, but the purpose to destroy is not an explicit death. The woman’s escape or continued route is not supplied.'],
  ['Tristram rides out and Breuse flees','direct',[
    p('tristram','Breaks cover and pursues the fleeing aggressor for a long time.','Sir Tristram followed him long',null),
    p('breuse-saunce-pite','Recognizes the Cornish shield and escapes on the faster horse.','went his way quite',null),
    p('gawaine','Is left at the scene after being trampled.',{from:'Gawaine unhorsed and trampled',text:'overthwart him twenty times',reason:'Tristram’s immediate intervention stops the repeated riding-over attack without a narrated transport of the injured man.'},'breuse-gawaine-tristram-lady-pursuit'),
    ...[['kay','Remains near the injured fellow after Tristram pursues alone.'],['sagramore','Stays at the prior hidden position when the two riders depart.']].map(([id,state])=>p(id,state,{from:'Gawaine unhorsed and trampled',text:'to have destroyed him',reason:'Only Tristram is narrated leaving the observing company to chase Breuse.'},'breuse-gawaine-tristram-hidden-observers')),
  ],'Breuse explicitly recognizes Tristram by this shield, unlike companions who still guess. The escape succeeds; no capture or revenge wound is invented. Gawaine’s subsequent recovery and the woman’s departure are not narrated here.'],
  ['Tristram rests beside a well','direct',[
    p('tristram','Ends the long chase to rest at a well and ties his horse to a tree.','thither he rode to repose him','tristram-bragwaine-passe-brewel-well'),
    ['passe-brewel','animal','Is tied beside the resting rider, with its name revealed next.','tristram-bragwaine-passe-brewel-well','tied his horse till a tree'],
  ],'This living mount is identified by the next chapter as Passe-Brewel. The key must not merge it with any explicitly killed horse simply because all were ridden by Tristram. No named well or return to the former encounter well is supplied.'],
]},{book:9,chapter:26,scenes:[
  ['Tristram sleeps after washing at the well','direct',[
    p('tristram','Removes his helm, washes face and hands and falls asleep.','so he fell on sleep','tristram-bragwaine-passe-brewel-well'),
    ['passe-brewel','animal','Remains tied to the tree while the rider sleeps.','tristram-bragwaine-passe-brewel-well',{section:'book-9-chapter-25',from:'Tristram rests beside a well',text:'tied his horse till a tree',reason:'The first cut directly continues the same resting stop; the next discovery identifies the waiting horse.'}],
  ],'Sleep after exertion is not a new deathlike wound or recurrence of the forest crisis. The washing gives no medical cure claim.'],
  ['Bragwaine recognizes Passe-Brewel','direct',[
    p('bragwaine','Finds the sleeper after a long search and identifies him through the familiar horse before remembering his face.','by his horse she knew him','tristram-bragwaine-passe-brewel-well'),
    p('tristram','Sleeps at the well when the messenger arrives.','she looked upon him','tristram-bragwaine-passe-brewel-well'),
    ['passe-brewel','animal','Is named as Tristram’s longstanding horse formerly kept by Fergus.','tristram-bragwaine-passe-brewel-well','that hight Passe-Brewel'],
  ],'Fergus’s custody during the forest crisis is retrospective and explains the horse’s survival, not his present attendance. The many-years association cannot revive dead duel or Pluere horses. Bragwaine’s delayed facial remembrance is retained rather than inventing another maiden.'],
  ['The letters from Isoud delivered','direct',[
    p('bragwaine','Waits for him to wake, exchanges greetings and delivers the queen’s letters.','letters from Queen La Beale Isoud','tristram-bragwaine-passe-brewel-well'),
    p('tristram','Wakes, recognizes the attendant and gladly reads the complaints.','Sir Tristram read them','tristram-bragwaine-passe-brewel-well'),
    ['passe-brewel','animal','Stays at the resting-place tree during the letter reading.','tristram-bragwaine-passe-brewel-well',{from:'Bragwaine recognizes Passe-Brewel',text:'that hight Passe-Brewel',reason:'The waking and greeting immediately follow the messenger’s arrival before the rider remounts next.'}],
  ],'The queen is an absent writer, not physically brought to this well by her letter. The delivered letters are new correspondence rather than the earlier Kehydius pair automatically.'],
  ['The plan to wait until after the tournament','direct',[
    p('tristram','Asks Bragwaine to stay through the Castle of Maidens tournament before carrying his reply.','till that tournament be done','tristram-bragwaine-passe-brewel-well'),
    p('bragwaine','Receives the plan to accompany him and later carry letters and news.','then shall bear letters and tidings','tristram-bragwaine-passe-brewel-well'),
    ['passe-brewel','animal','Remains at the same stop until departure for lodging.','tristram-bragwaine-passe-brewel-well',{from:'The letters from Isoud delivered',text:'Sir Tristram read them',reason:'The instruction immediately follows the reading before the next remount and lodging search.'}],
  ],'The tournament and return message have not happened. No new completed letter composition is asserted from the promise of one.'],
  ['The welcome of Pellounes and Gouvernail’s arrival','direct',[
    p('tristram','Seeks lodging and meets an elderly knight who discusses the tournament.','met with a good ancient knight','pellounes-castle-lodging'),
    p('pellounes-persides-father','Receives the lodging request and is named Pellounes.','this old knight’s name was Sir Pellounes','pellounes-castle-lodging'),
    p('gouvernail','Rejoins his master and welcomes the visiting attendant.','came Gouvernail unto Sir Tristram','pellounes-castle-lodging'),
    p('bragwaine','Accompanies the knight to the lodging and is welcomed by Gouvernail.','glad of that lady','pellounes-castle-lodging'),
  ],'The next chapter confirms this host is castle lord. He is not automatically the recently defeated Pillounes, Plenorius’s brother. Launcelot and his thirty-two kinsmen’s Cornish-shield preparations are narrator background, not thirty-three arrivals in this lodging.'],
  ['News of Persides’ return','direct',[
    p('pellounes-persides-father','Rejoices at news of the son unseen for two years.','in two years he had not seen his son','pellounes-castle-lodging'),
    p('pellounes-persides-return-messenger','Arrives with news that Persides is home.','there came one unto Sir Pellounes','pellounes-castle-lodging'),
    p('tristram','Says he knows the son as a good knight.','I know your son well enough','pellounes-castle-lodging'),
    ...[['gouvernail','Remains after rejoining his master at the lodging.'],['bragwaine','Stays during the host’s family news.']].map(([id,state])=>p(id,state,{from:'The welcome of Pellounes and Gouvernail’s arrival',text:'came Gouvernail unto Sir Tristram',reason:'Right so introduces the news directly into the just-established lodging reception, without a dispersal.'},'pellounes-castle-lodging')),
  ],'Persides’s homecoming is reported, not physically witnessed until the next lodging meeting. No gender or separate court office is supplied for the messenger.'],
  ['Persides recounts his grievance against Tristram','direct',[
    p('tristram','Meets the returned son, withholds his own name and tests the stated hostility.','now I understand that ye hate Sir Tristram','pellounes-castle-tristram-persides-room'),
    p('persides-bloise','Recognizes only Cornish affiliation and recounts Tristram overthrowing him and taking his lady.','Sir Persides came to their lodging','pellounes-castle-tristram-persides-room'),
  ],'On a time starts a new private two-knight meeting after the family news; the host and attendants are not automatically in this room. The earlier loss is Persides’s report without a new witnessed duel, identified lady or consent account. Tristram’s name remains concealed from the speaker.'],
  ['Palomides seen from the window','direct',[
    p('tristram','Sees the black-mounted rider and guesses Launcelot before being corrected.','Then is it Sir Launcelot','pellounes-castle-bay-window'),
    p('persides-bloise','Identifies the rider as unchristened Palamides.','it is Sir Palomides','pellounes-castle-bay-window'),
    p('palamides','Rides toward the tournament with black horse and covered shield.','riding upon a great black horse','castle-maidens-preliminary-road'),
    g('castle-maidens-passing-tournament-knights','Rides to and fro toward the gathering.','many knights riding to and fro','castle-maidens-preliminary-road'),
    ['palamides-castle-maidens-black-horse','animal','Carries the observed black-shield knight.','castle-maidens-preliminary-road','a great black horse'],
  ],'The observers and visible rider occupy distinct places. The horse and shield colour alone do not identify Launcelot; the correction matters. No baptism has occurred merely from the rival’s earlier willingness to convert.'],
]},{book:9,chapter:27,scenes:[
  ['Palomides’ thirteen falls reported','direct',[
    p('palamides','Is greeted by country people at the preliminary gathering.','salute Sir Palomides','castle-maidens-preliminary-road'),
    g('palamides-country-greeting-people','Salutes the passing knight.','much people of the country','castle-maidens-preliminary-road'),
    p('pellounes-thirteen-falls-reporting-squire','Reports thirteen overthrown knights to the castle lord.','a squire of the castle','pellounes-castle-lodging'),
    p('pellounes-persides-father','Receives news of the black-shield knight’s courses.','Sir Pellounes that was lord of that castle','pellounes-castle-lodging'),
    ...[['tristram','Watches the greetings from the castle with Persides.'],['persides-bloise','Remains beside the observer during the rider’s passage.']].map(([id,state])=>p(id,state,{section:'book-9-chapter-26',from:'Palomides seen from the window',text:'many knights riding to and fro',reason:'Then they saw continues the same two observers’ view from the bay window.'},'pellounes-castle-bay-window')),
  ],'The thirteen falls are reported, not thirteen confirmed deaths or physically certified participants in the host’s room. The report and greeting occupy different locations.'],
  ['The choice to ride armed to the preliminary jousts','direct',[
    p('tristram','Suggests watching in cloaks but follows Persides’s preference for riding armed.','So they armed them','castle-maidens-preliminary-jousts'),
    p('persides-bloise','Rejects pedestrian cloak-watching and rides equipped with the guest.','we will ride like men and good knights','castle-maidens-preliminary-jousts'),
  ],'Their clothing/status rhetoric is a character’s perspective, not a rule that watching on foot is shameful. The preliminary practice precedes the great next-day tournament.'],
  ['The challenge to the green shield','direct',[
    p('palamides','Sends a named challenge to Persides’s green shield with a gold lion.','my name is Sir Palomides','castle-maidens-preliminary-jousts'),
    p('palamides-persides-challenge-squire','Carries the challenge to the specifically marked rider.','sent a squire unto him','castle-maidens-preliminary-jousts'),
    p('persides-bloise','Is identified as the target by the green-and-gold device.','Sir Palomides saw Sir Persides','castle-maidens-preliminary-jousts'),
    p('tristram','Is with Persides at their shared arrival.',{from:'The choice to ride armed to the preliminary jousts',text:'So they armed them',reason:'The challenge immediately intercepts the pair that has just ridden to the practice field.'},'castle-maidens-preliminary-jousts'),
  ],'The lion is a shield image, not a living animal participant. This messenger is not automatically the castle squire who delivered the thirteen-fall report.'],
  ['Persides unhorsed','direct',[
    p('persides-bloise','Accepts the request and falls in the course.','Sir Persides had a fall','castle-maidens-preliminary-jousts'),
    p('palamides','Meets and overthrows the green-shield knight.','they met together','castle-maidens-preliminary-jousts'),
    p('tristram','Sees his lodging companion’s defeat before trying to avenge it.',{from:'The challenge to the green shield',text:'Sir Palomides saw Sir Persides',reason:'The immediate course follows the challenge at their joint arrival and directly provokes Tristram next.'},'castle-maidens-preliminary-jousts'),
  ],'The fall has no explicit death or named wound. The squire’s later attendance is not separately supplied.'],
  ['Tristram struck before he is ready','direct',[
    p('tristram','Is thrown before setting the spear, remounts and feels anger and shame.','when he had no spear in his rest','castle-maidens-preliminary-jousts'),
    p('palamides','Takes the unready challenger at an advantage.','took him at an advantage','castle-maidens-preliminary-jousts'),
    p('persides-bloise','Remains at the pair’s next encounter after his own fall.',{from:'Persides unhorsed',text:'Sir Persides had a fall',reason:'Tristram immediately seeks to avenge this course in the same practice sequence.'},'castle-maidens-preliminary-jousts'),
  ],'The disadvantage is explicitly narrated, not merely the defeated rider’s excuse. No killed horse or physical fracture is supplied by the fall.'],
  ['The rematch refused','direct',[
    p('tristram','Sends Gouvernail requesting another course.','sent unto Sir Palomides by Gouvernail','castle-maidens-preliminary-jousts'),
    p('gouvernail','Carries his master’s request.','by Gouvernail','castle-maidens-preliminary-jousts'),
    p('palamides','Refuses for now, revealing he knows the other knight, and points to tomorrow’s tournament.','I know him better than he weeneth','castle-maidens-preliminary-jousts'),
    p('persides-bloise','Remains with his companion after the unequal fall.',{from:'Tristram struck before he is ready',text:'when he had no spear in his rest',reason:'The request directly follows this fall without a departure by the lodging companion.'},'castle-maidens-preliminary-jousts'),
  ],'Gouvernail’s attendance is explicit now despite his ride to the practice field being compressed. Palamides’s knowledge is asymmetric; no mutual public name disclosure is supplied.'],
  ['Dinadan reflects on the fall','direct',[
    p('dinadan','Arrives, avoids jests at the angry rider and reflects on reversals.','With that came Sir Dinadan','castle-maidens-preliminary-jousts'),
    p('tristram','Vows revenge to both companions.','I will revenge me','castle-maidens-preliminary-jousts'),
    p('persides-bloise','Hears the angry promise.','to Sir Persides and to Sir Dinadan','castle-maidens-preliminary-jousts'),
    p('gouvernail','Stays after carrying the request.',{from:'The rematch refused',text:'sent unto Sir Palomides by Gouvernail',reason:'Dinadan arrives directly into the immediate reaction to the refused rematch, without dismissal of the messenger-servant.'},'castle-maidens-preliminary-jousts'),
  ],'Dinadan is riding again after the earlier inability, but no exact cure or elapsed recovery interval is narrated. His general reflection does not erase the specific unfair timing of this course.'],
  ['Briant of North Wales passes','direct',[
    p('briant-north-wales','Passes soberly in black shield among the Welsh knights.','Sir Briant of North Wales','castle-maidens-preliminary-jousts'),
    p('persides-bloise','Names the passing knight for Tristram.','I know him well','castle-maidens-preliminary-jousts'),
    p('tristram','Asks the rider’s identity.','What knight is that','castle-maidens-preliminary-jousts'),
    ...[['dinadan','Stays in the talking group as the rider passes.'],['gouvernail','Remains beside his master during the observation.']].map(([id,state])=>p(id,state,{from:'Dinadan reflects on the fall',text:'I will revenge me',reason:'Right so as they stood talking directly introduces the passing rider into the same gathered conversation.'},'castle-maidens-preliminary-jousts')),
    g('castle-maidens-north-wales-knights','Forms the company among which Briant passes.','other knights of North Wales','castle-maidens-preliminary-jousts'),
  ],'Briant of North Wales is not automatically Brian de les Isles, the dispossessed Pendragon lord. Shared black shield does not make him Palamides.'],
  ['The Cornish shield defeats Briant','direct',[
    p('launcelot','Enters under Cornish arms, sends a request and throws Briant.','Sir Launcelot smote down Sir Briant','castle-maidens-preliminary-jousts'),
    p('briant-north-wales','Accepts the request and falls heavily.','a great fall','castle-maidens-preliminary-jousts'),
    p('launcelot-briant-challenge-squire','Carries the challenge to the Welsh knight.','he sent a squire unto Sir Briant','castle-maidens-preliminary-jousts'),
    p('tristram','Observes the disguised course from the gathered group.',{from:'Briant of North Wales passes',text:'What knight is that',reason:'The next entrant immediately challenges the same rider the group has just identified, and Tristram reacts next.'},'castle-maidens-preliminary-jousts'),
    ...[['persides-bloise','Watches the course after identifying Briant.'],['dinadan','Stays beside Tristram while the Cornish-shield entrant performs.'],['gouvernail','Continues attending his master’s observation.']].map(([id,state])=>p(id,state,{from:'Briant of North Wales passes',text:'I know him well',reason:'The course directly follows the passing-rider discussion in the same practice field.'},'castle-maidens-preliminary-jousts')),
  ],'Launcelot’s name is known to the narrator, not the nearby speculative observers. Briant’s fall is not death. A Cornish shield no longer uniquely identifies Tristram because Launcelot’s company has adopted the same arms.'],
  ['The spectators speculate about the Cornish knight','direct',[
    p('tristram','Wonders who bears the Cornish shield.','marvelled what knight he was','castle-maidens-preliminary-jousts'),
    p('dinadan','Infers the rider belongs to Ban’s blood from prowess.','he is of King Ban’s blood','castle-maidens-preliminary-jousts'),
    ...[['persides-bloise','Remains with the two observing companions.'],['gouvernail','Stays with his master as the disguise prompts speculation.']].map(([id,state])=>p(id,state,{from:'The Cornish shield defeats Briant',text:'Sir Launcelot smote down Sir Briant',reason:'The speculation immediately reacts to the observed course, without dispersal of the spectators.'},'castle-maidens-preliminary-jousts')),
  ],'Dinadan’s inference is not a personal name revelation. Launcelot is an observed rider elsewhere, not a speaker in their conversation.'],
  ['Hew and Madok unhorsed with one spear','direct',[
    p('launcelot','Answers two challenges, throws both with one spear and rides away.','with one spear he smote them down both',null),
    p('hew-montaine','Challenges from Northgalis and falls over the horse’s croup.','Hew de la Montaine','castle-maidens-preliminary-jousts'),
    p('madok-montaine','Is likewise thrown in the second answering course.','Sir Madok de la Montaine','castle-maidens-preliminary-jousts'),
    p('tristram','Praises the anonymous Cornish-shield rider’s horsemanship.','he is a good knight that beareth the shield of Cornwall','castle-maidens-preliminary-jousts'),
    ...[['dinadan','Keeps watching beside the admirer.'],['persides-bloise','Remains in the observer group during the two courses.'],['gouvernail','Stays with his master through the next challenges.']].map(([id,state])=>p(id,state,{from:'The spectators speculate about the Cornish knight',text:'he is of King Ban’s blood',reason:'The next courses immediately continue the same watched practice, without an observer departure.'},'castle-maidens-preliminary-jousts')),
  ],'Two overthrown men are not two deaths. The source names the victor to the reader while Tristram continues to know him only by the Cornish emblem.'],
  ['The king requires Palomides to challenge','direct',[
    p('northgalis-king','Asks Palamides to avenge the Welsh defeats by challenging the Cornish-shield rider.','the King of Northgalis rode unto Sir Palomides','castle-maidens-preliminary-jousts'),
    p('palamides','Reluctantly agrees despite wanting to stay fresh for tomorrow.','I will joust at your request','castle-maidens-preliminary-jousts'),
  ],'The agreed challenge has not happened yet. Palamides’s warning about falls at one’s own request is a proverb, not a narrated fatal result. The other spectators are not automatically participants in the king’s separate request.'],
]},{book:9,chapter:28,scenes:[
  ['Palomides’ challenge reaches Launcelot','direct',[
    p('palamides','Sends a squire with the required challenge and prepares a great spear.','Sir Palomides sent unto Sir Launcelot a squire','castle-maidens-preliminary-jousts'),
    p('palamides-launcelot-challenge-squire','Names his lord to the anonymous opponent.','my lord’s name is Sir Palomides','castle-maidens-preliminary-jousts'),
    p('launcelot','Welcomes the named challenge and makes ready.','either knights made them ready','castle-maidens-preliminary-jousts'),
  ],'The seven-years expression is his eagerness superlative, not a claim no previous encounter occurred within a computed exact interval. Launcelot does not reveal his own name through this exchange.'],
  ['Tristram and Dinadan dispute the likely result','direct',[
    p('tristram','Predicts the Cornish-shield rider will overthrow Palamides.','shall give him a fall','castle-maidens-preliminary-jousts-observers'),
    p('dinadan','Expects Palamides to acquit himself well and disputes the prediction.','I believe it not','castle-maidens-preliminary-jousts-observers'),
  ],'This shifts to observer dialogue; the prior lodged companion and servant are not newly certified in this short two-person exchange. Predictions are not completed outcomes.'],
  ['Launcelot unhorses Palomides','direct',[
    p('launcelot','Stays unmoved by the broken opposing spear and overthrows Palamides through shield and hauberk.','he sat and moved not','castle-maidens-preliminary-jousts'),
    p('palamides','Falls, narrowly avoiding a lethal penetration.','had he not fallen he had been slain','castle-maidens-preliminary-jousts'),
    p('tristram','Comments that his assessment of the riding predicted the fall.','I wist well by the manner of their riding','castle-maidens-preliminary-jousts-observers'),
    p('dinadan','Hears his fellow’s answer to their just-made prediction.',{from:'Tristram and Dinadan dispute the likely result',text:'I believe it not',reason:'The course directly resolves their dispute and Tristram addresses the result without Dinadan leaving.'},'castle-maidens-preliminary-jousts-observers'),
  ],'The odd horse-to-avoid-the-saddle wording is retained without rewriting it into a horse death. The explicit counterfactual shows Palamides survives. Shield and hauberk are actually broken or pierced, not automatically restored next.'],
  ['The twelve follow Launcelot to the well','direct',[
    p('launcelot','Leaves to drink and rest at a well.','rode to a well to drink','launcelot-northgalis-twelve-ambush-well'),
    g('northgalis-twelve-following-ambushers','Follows to harm him before the next day’s tournament.','there followed him twelve knights','launcelot-northgalis-twelve-ambush-well'),
  ],'The twelve are a new identified pursuing cohort, not automatically Morgan’s prior thirty revived. Their motive concerns tournament victory, with no actual death yet.'],
  ['The ambush and the breaking spear','direct',[
    p('launcelot','Barely dons helm and mounts in time, then rides through and kills one with a broken spear.','brake a spear in his body','launcelot-northgalis-twelve-ambush-well'),
    ['northgalis-twelve-first-speared-knight','body','Is killed by the first rescuing course.','launcelot-northgalis-twelve-ambush-well','there he slew a knight'],
    g('northgalis-eleven-remaining-well-ambushers','Presses the sudden attack after the first fatality.','they came upon Sir Launcelot suddenly','launcelot-northgalis-twelve-ambush-well'),
  ],'One killed plus eleven remaining partitions the twelve, not an extra twelve beyond the dead rider. The spear remains broken in this victim, requiring the next sword phase.'],
  ['Three more attackers slain and the escape','direct',[
    p('launcelot','Kills three more, wounds those who remain and escapes the attackers.','Thus Sir Launcelot escaped',null),
    ['northgalis-twelve-three-more-slain','body','Lies killed by the sword phase.','launcelot-northgalis-twelve-ambush-well','slain other three knights'],
    g('northgalis-eight-other-well-ambushers','Includes those remaining and seriously wounded, with no individual roster or exact stay-versus-flee partition.','the remnant that abode he wounded them sore','launcelot-northgalis-twelve-ambush-well'),
  ],'Four confirmed deaths leave eight other original attackers; the text qualifies wounds to those who stayed. It does not explicitly kill all eight or say every one stayed. No survivors’ later cure is inferred.'],
  ['Launcelot rests and watches the first tournament day','summary',[
    p('launcelot','Lodges with a friend, then observes day one beside Arthur without jousting.','jousted not the first day','castle-maidens-royal-scaffold'),
    p('launcelot-pre-tournament-lodging-friend','Hosts the exhausted knight for the night.','till a friend','launcelot-pre-tournament-friend-lodging'),
    p('arthur','Sits high on the scaffold to judge the field.','set on high upon a scaffold','castle-maidens-royal-scaffold'),
  ],'The passage advances from private lodging to first-day observation. The unnamed host is not automatically Pellounes or Colgrevance. Launcelot’s rest does not mean he fights on the first day after all.'],
]},{book:9,chapter:29,scenes:[
  ['The unmarked black shield prepared','direct',[
    p('tristram','Orders a plain black shield with no further device.','a black shield with none other remembrance','tristram-castle-maidens-preparation'),
    p('gouvernail','Receives the equipment commission.','Gouvernail, his servant','tristram-castle-maidens-preparation'),
  ],'The new plain shield is not Maledisant’s black shield with the white hand, nor Palamides’s black covered shield. The former Cornish shield’s custody after this change is not separately narrated.'],
  ['The first day opens on Carados’ side','direct',[
    p('tristram','Leaves Pellounes, enters with Persides on Carados’s side and drives Northgalis back.','they put the king of Northgalis aback','castle-maidens-first-day-field'),
    p('persides-bloise','Shares the opening charge with the lodging guest.','Sir Persides and Sir Tristram','castle-maidens-first-day-field'),
    p('king-carados','Commands the Scottish tournament side the pair joins.','King Carados’ side, of Scotland','castle-maidens-first-day-field'),
    p('northgalis-king','Has his side forced back by the entrants.','king of Northgalis aback','castle-maidens-first-day-field'),
    g('castle-maidens-first-day-opposing-parties','Engages in the initial general melee.','knights began the field','castle-maidens-first-day-field'),
  ],'Pellounes is the departed host, not an active entrant confirmed in this charge. Side membership changes later must not overwrite this first-day alignment.'],
  ['Persides struck down and trampled','direct',[
    p('bleoberis','Enters for Northgalis and performs vigorously.','Sir Bleoberis de Ganis','castle-maidens-first-day-field'),
    p('gaheris','Fights effectively with Bleoberis for Northgalis.','Sir Gaheris failed him not','castle-maidens-first-day-field'),
    p('persides-bloise','Is thrown and nearly killed by over forty riders passing over him.','almost slain','castle-maidens-first-day-field'),
    g('persides-over-forty-trampling-horsemen','Rides over the fallen competitor.','more than forty horsemen went over him','castle-maidens-first-day-field'),
    p('tristram','Remains at the opening fight as his companion is overwhelmed.',{from:'The first day opens on Carados’ side',text:'Sir Persides and Sir Tristram',reason:'The two new opponents enter directly into the pair’s opening charge, and Tristram reacts next.'},'castle-maidens-first-day-field'),
  ],'Almost slain is not death, consistent with Persides’s later observation. The trampling cohort may overlap Northgalis entrants; no exact named perpetrator is assigned as the one who first struck him down.'],
  ['Tristram unhorses Gaheris and Bleoberis','direct',[
    p('tristram','Avenges his companion with successive throws of Gaheris and Bleoberis.','smote Sir Bleoberis from his horse','castle-maidens-first-day-field'),
    p('gaheris','Falls in the first avenging course.','smote him down from his horse','castle-maidens-first-day-field'),
    p('bleoberis','Angrily challenges and is overthrown in turn.','Sir Bleoberis wroth','castle-maidens-first-day-field'),
    p('persides-bloise','Remains at the field after the nearly fatal trampling.',{from:'Persides struck down and trampled',text:'almost slain',reason:'The avenging courses immediately respond to his fall with no narrated removal or death.'},'castle-maidens-first-day-field'),
  ],'Tristram marvels who these fighters are despite earlier narrated meetings; do not force recognition through internal keys. Neither fallen knight is dead or healed by the next remount.'],
  ['The two opponents rehorsed','direct',[
    p('hundred-knights-king','Provides remounts for the two fallen allies.','he horsed Sir Bleoberis and Sir Gaheris again','castle-maidens-first-day-field'),
    p('bleoberis','Remounts and continues pressing Tristram.','Sir Bleoberis was passing busy','castle-maidens-first-day-field'),
    p('gaheris','Is rehorsed by the king.','Sir Gaheris again','castle-maidens-first-day-field'),
    p('tristram','Continues checking the renewed opponents in the melee.','Sir Tristram held them passing short','castle-maidens-first-day-field'),
  ],'Rehorsing does not revive a mount explicitly killed earlier; none was called dead in these courses. The renewed melee does not prove Persides has recovered enough to join it.'],
  ['Dinadan struck and recognizes the black knight','direct',[
    p('dinadan','Receives a helm blow, swoons in the saddle, recovers and identifies the opponent before promising not to oppose him again.','he swooned in his saddle','castle-maidens-first-day-field'),
    p('tristram','Strikes the challenger and receives his recognition and noncombat promise.','I know thee better than thou weenest','castle-maidens-first-day-field'),
  ],'Swooning does not kill Dinadan; he immediately comes and speaks. The disguise conceals identity from many, but not all. His voluntary promise here is not the same as the earlier threat-forced rescue participation.'],
  ['Bleoberis pulled from his horse','direct',[
    p('tristram','Strikes Bleoberis and hauls him under the horse by his helm.','pulled him under his horse’s feet','castle-maidens-first-day-field'),
    p('bleoberis','Has his head knocked down and is dragged from the mount.','he caught him so sore by the helm','castle-maidens-first-day-field'),
    p('dinadan','Remains by the rider after making the promise.',{from:'Dinadan struck and recognizes the black knight',text:'I know thee better than thou weenest',reason:'With that brings Bleoberis directly into the same encounter before Dinadan rides out with Tristram next.'},'castle-maidens-first-day-field'),
  ],'No beheading, fatal trampling or final injury count is supplied for Bleoberis. This is another serious fall, not proof his earlier remount failed through a dead horse.'],
  ['The first day ends and the prize is awarded','summary',[
    p('arthur','Signals lodging and joins the judges in awarding the unknown black-shield knight the prize.','King Arthur blew to lodging','castle-maidens-royal-scaffold'),
    p('tristram','Leaves for his pavilion under the black-shield identity.','departed to his pavilion','tristram-castle-maidens-pavilion'),
    p('dinadan','Rides with the disguised winner to his pavilion.','Sir Dinadan rode with him','tristram-castle-maidens-pavilion'),
    p('persides-bloise','Is alive among those wondering about the rider.','Sir Persides and King Arthur','castle-maidens-first-day-field'),
    g('castle-maidens-royal-judges','Awards the prize without a public personal identification.','all the kings and lords that were judges','castle-maidens-royal-scaffold'),
    g('castle-maidens-first-day-knowing-observers','Includes people who recognize Tristram but deliberately keep silent.','some knew him for Sir Tristram','castle-maidens-first-day-observers'),
  ],'The unknown-to-judges result coexists with some silent recognition and Dinadan’s explicit knowledge. Persides survives his trampling, without a narrated full wound cure. The heraldic prize goes to this anonymous contestant, not to a new black-knight person.'],
]},{book:9,chapter:30,scenes:[
  ['Palomides changes to Arthur’s side','direct',[
    p('palamides','Leaves Northgalis for the Arthurian side on the second morning.','rode to King Arthur’s side','castle-maidens-second-day-arthur-party'),
    p('king-carados','Is present on the Arthurian side.','where was King Carados','castle-maidens-second-day-arthur-party'),
    p('ireland-king-castle-maidens-role','Attends under the unqualified Irish king title.','the king of Ireland','castle-maidens-second-day-arthur-party'),
    g('launcelot-castle-maidens-kin-company','Is arrayed on Arthur’s side.','Sir Launcelot’s kin','castle-maidens-second-day-arthur-party'),
    g('gawaine-castle-maidens-kin-company','Joins the same side’s forces.','Sir Gawaine’s kin','castle-maidens-second-day-arthur-party'),
  ],'The Irish title is not automatically Anguish or Agwisance without canonical evidence. The two kin groups may overlap named entrants, not extra armies. Palamides’s side changes, not his identity or religion.'],
  ['Tristram refuses his name and declares the opposing side','direct',[
    p('palamides-tristram-grief-searching-maiden','Carries Palamides’s inquiry and reports his chosen side.','that he sent to seek him when he was out of his mind','tristram-castle-maidens-second-day-preparation'),
    p('tristram','Withholds his name and chooses Northgalis solely to oppose his rival.','then will I be with the king of Northgalis','tristram-castle-maidens-second-day-preparation'),
  ],'The messenger is explicitly the former forest seeker. Her prior knowledge does not force Tristram’s current requested name disclosure, and Palamides’s identification by the recent fall is not a public announcement. The challenge to break two spears is a promise, not completed now.'],
  ['The second day begins and Carados falls','direct',[
    p('arthur','Arrives as the second-day signal is blown.','when King Arthur was come','castle-maidens-second-day-royal-place'),
    p('king-carados','Falls against the Hundred Knights king.','King Carados had a fall','castle-maidens-second-day-field'),
    p('hundred-knights-king','Overthrows the Scottish ruler in the opening course.','jousted with the king of the hundred knights','castle-maidens-second-day-field'),
    g('castle-maidens-second-day-arthur-knights','Presses Northgalis’s knights back.','knights of King Arthur’s','castle-maidens-second-day-field'),
    g('castle-maidens-second-day-northgalis-knights','Gives ground in the opening melee.','the king of Northgalis’ knights','castle-maidens-second-day-field'),
  ],'The king’s arrival does not mean he personally jousts on day two; he later promises to enter on day three. Carados’s fall is nonfatal.'],
  ['Tristram’s charge for Northgalis','direct',[
    p('tristram','Enters vigorously for the side he has chosen and sustains a long attack.','thus Sir Tristram dured long','castle-maidens-second-day-field'),
    g('tristram-second-day-opposing-knights','Cannot initially withstand the entrant’s charge.','none might withstand him','castle-maidens-second-day-field'),
  ],'The broad opposition is not a set of individually killed men. Duration and prowess do not confer immunity from the near-overwhelming that follows.'],
  ['The king rescues Tristram from the knights of Ban','direct',[
    p('tristram','Fights Ban’s kinsmen but needs the Hundred Knights king’s rescue from pressure.','brought him away from those knights','castle-maidens-second-day-field'),
    ...[['bors-younger','Sir Bors de Ganis'],['ector-de-maris','Sir Ector de Maris'],['blamore','Sir Blamore de Ganis']].map(([id,q])=>p(id,`Presses the lone champion as the named kinsman ${q}.`,q,'castle-maidens-second-day-field')),
    g('launcelot-second-day-additional-attacking-kin','Joins the named attackers under Cornish shields.','many other knights','castle-maidens-second-day-field'),
    p('hundred-knights-king','Brings aid to extract the champion from the superior pressure.','came with his fellowship and rescued','castle-maidens-second-day-field'),
    g('hundred-knights-king-second-day-rescuers','Helps remove Tristram from the Cornish-shield opponents.','with his fellowship','castle-maidens-second-day-field'),
    g('tristram-second-day-admiring-lords-ladies','Praises the champion’s deeds from the viewing places.','all lords and ladies spake','castle-maidens-second-day-observers'),
  ],'The cohorts overlap the established sides and do not create new kingdoms or revive King Ban. The rescue averts defeat without a confirmed death or full healing. Cornish shields are now the opponents’ disguise, not proof they are all Cornish-born.'],
  ['Tristram rides into Kay’s forty','direct',[
    p('tristram','Charges the forty-knight band and unhorses its leader.','smote down Sir Kay from his horse','castle-maidens-second-day-field'),
    p('kay','Commands the band and is overthrown.','Sir Kay, the Seneschal, was their governor','castle-maidens-second-day-field'),
    g('kay-second-day-forty','Is scattered by the charger.','a forty knights together','castle-maidens-second-day-field'),
  ],'Kay may be included within the forty rather than added as a forty-first. Greyhound and rabbits are comparison, not animals physically on the field. No death is stated.'],
  ['Launcelot hears of the black shield’s strokes','direct',[
    p('launcelot','Finds a head-wounded competitor and asks who hurt him.','who wounded you so sore','castle-maidens-second-day-wounded-knight-place'),
    p('black-shield-head-wounded-informant','Reports being wounded by the black-shield knight.','sore wounded upon the head','castle-maidens-second-day-wounded-knight-place'),
  ],'The wounded man is alive and speaking; devil and no man is his hyperbole, not a supernatural identity. His previous side and exact place are unknown.'],
  ['Launcelot seeks Tristram and puts up his sword','direct',[
    p('launcelot','Seeks the admired champion with drawn sword but then refuses to rob his honour and sheathes it.','Sir Launcelot put up his sword','castle-maidens-second-day-field'),
    p('tristram','Continues striking through the field under observation.','how he hurled here and there','castle-maidens-second-day-field'),
    p('arthur','Marvels at the deeds from his royal observation.','said the king','castle-maidens-second-day-royal-place'),
  ],'The king’s embedded exclamation is kept as printed without making Launcelot a king. The desired encounter does not become an actual duel. The narrator identifies Tristram while the wider court still calls him the black-shield knight.'],
  ['Two hundred surround twenty kinsmen of Launcelot','direct',[
    p('hundred-knights-king','Leads the superior attack against the tight kin group.','the king with the hundred knights','castle-maidens-second-day-twenty-kin-stand'),
    g('northgalis-two-hundred-attacking-force','Sets upon the twenty as the combined two-hundred force.','an hundred more of North Wales','castle-maidens-second-day-twenty-kin-stand'),
    g('launcelot-twenty-second-day-outnumbered-kin','Holds together and refuses to abandon companions.','they twenty knights held them ever together','castle-maidens-second-day-twenty-kin-stand'),
  ],'The next passage explicitly gives two hundred against twenty, resolving the force count beyond the king’s title. The twenty may include named kin in earlier exchanges; no unsupported complete roster or twenty additional new cousins is created. Wild swine is comparison, not transformed bodies.'],
  ['Tristram admires the outnumbered fellowship','direct',[
    p('tristram','Watches the stand and feels shame at the unequal numbers attacking Launcelot’s kin.','thought shame to see two hundred knights','castle-maidens-second-day-twenty-kin-stand'),
    g('launcelot-twenty-second-day-outnumbered-kin','Keeps its formation under the unequal assault.','the noblesse of these twenty knights','castle-maidens-second-day-twenty-kin-stand'),
    g('northgalis-two-hundred-attacking-force','Continues battering the twenty.','battering upon twenty knights','castle-maidens-second-day-twenty-kin-stand'),
    p('hundred-knights-king','Remains with the attack Tristram next addresses.',{from:'Two hundred surround twenty kinsmen of Launcelot',text:'the king with the hundred knights',reason:'The admiration directly observes the ongoing assault under the same leader before Tristram rides to him.'},'castle-maidens-second-day-twenty-kin-stand'),
  ],'The kin’s death-before-flight resolve is Tristram’s reading of their conduct, not actual twenty deaths. Launcelot is the referred leader, not necessarily physically inside this twenty-person formation.'],
  ['Tristram asks the king to end the unequal fight','direct',[
    p('tristram','Asks the king to stop and threatens to help the twenty if he will not.','help them with all my might','castle-maidens-second-day-twenty-kin-stand'),
    p('hundred-knights-king','Receives the appeal against unfair force.','leave your fighting with those twenty knights','castle-maidens-second-day-twenty-kin-stand'),
    ...[['launcelot-twenty-second-day-outnumbered-kin','Remains under attack while mercy is sought.'],['northgalis-two-hundred-attacking-force','Continues the unequal contest before its leader’s reply.']].map(([id,state])=>g(id,state,{from:'Tristram admires the outnumbered fellowship',text:'battering upon twenty knights',reason:'The appeal directly interrupts the ongoing public attack without a halt until the king agrees next.'},'castle-maidens-second-day-twenty-kin-stand')),
  ],'Tristram proposes changing sides locally to help the outnumbered, but does not actually strike his current allies in this cut. The warning about slaying is hypothetical, not new fatalities.'],
  ['The king withdraws his knights','direct',[
    p('hundred-knights-king','Agrees to withdraw rather than force Tristram to oppose him.','I will withdraw my knights','castle-maidens-second-day-twenty-kin-stand'),
    p('tristram','Receives the promised end of the disproportionate assault.','for your pleasure','castle-maidens-second-day-twenty-kin-stand'),
    ...[['launcelot-twenty-second-day-outnumbered-kin','Is to be relieved by the agreed withdrawal.'],['northgalis-two-hundred-attacking-force','Receives the leader’s intended withdrawal.']].map(([id,state])=>g(id,state,{from:'Tristram asks the king to end the unequal fight',text:'leave your fighting with those twenty knights',reason:'The answer directly addresses the still-assembled two forces; actual withdrawal opens the next chapter.'},'castle-maidens-second-day-twenty-kin-stand')),
  ],'The promised withdrawal is actually performed next, not a fresh victory by killing the twenty. Courtesy changes the immediate plan without erasing the prior attack.'],
]},{book:9,chapter:31,scenes:[
  ['Tristram leaves and Northgalis receives the second day’s prize','summary',[
    p('hundred-knights-king','Withdraws his company as promised.','withdrew his knights','castle-maidens-second-day-twenty-kin-stand'),
    g('northgalis-two-hundred-attacking-force','Withdraws from the twenty under the king’s order.','withdrew his knights','castle-maidens-second-day-twenty-kin-stand'),
    p('launcelot','Watches for a chance to join Tristram but loses him at the departure.','a very purpose to have fellowshipped','castle-maidens-second-day-field'),
    ...[['tristram','Leaves unnoticed into the forest after the second-day feats.'],['dinadan','Rides away with the champion.'],['gouvernail','Accompanies his master out of the tournament.']].map(([id,state])=>p(id,state,'Sir Tristram, Sir Dinadan, and Gouvernail','tristram-castle-maidens-second-night-forest')),
    p('arthur','Signals lodging and awards the prize to Northgalis for Tristram’s side.','gave the king of Northgalis the prize','castle-maidens-second-day-royal-place'),
    p('northgalis-king','Receives the second-day prize because the unknown champion fought for him.','because Sir Tristram was upon his side','castle-maidens-second-day-royal-place'),
  ],'The prize goes to the king rather than being the same anonymous first-day personal award. The departing three-person group is explicit; their unnoticed route is not proof of invisibility. The twenty’s survival was threatened, not negated by a fabricated massacre.'],
  ['Launcelot and Arthur regret the unknown knight’s departure','direct',[
    p('launcelot','Searches unsuccessfully, then returns to Arthur.','returned unto King Arthur','castle-maidens-second-day-royal-place'),
    p('arthur','Regrets the missed opportunity to receive the black-shield victor courteously.','where is that knight become','castle-maidens-second-day-royal-place'),
    g('castle-maidens-black-shield-cheering-lords-ladies','Cries that the black-shield knight won the field.','The knight with the black shield hath won the field','castle-maidens-second-day-field'),
  ],'The lion comparison describes Launcelot’s frustrated search and adds no animal. Noise audible two miles is a narrator comparison of volume, not a surveyed map radius. Arthur still does not learn the name here.'],
  ['Arthur promises to enter the third day','direct',[
    p('arthur','Comforts the disappointed side and promises to fight with it tomorrow.','to-morn I will be in the field','castle-maidens-second-night-arthur-camp'),
    g('arthur-second-night-mixed-wounded-knights','Includes both wounded and unhurt men resting after the lost day.','many were hurt and sore wounded, and many were whole','castle-maidens-second-night-arthur-camp'),
  ],'Whole applies to some men, not a collective cure of all previously wounded knights. The king’s promise explains his third-day entry but does not move it into this night.'],
  ['Bragwaine conceals her errand from Guenever','summary',[
    p('bragwaine','Stays with Guenever during the tournament and falsely says she came only to ask after her welfare.','in no wise she would not tell','guenever-castle-maidens-bragwaine-lodging'),
    p('guenever','Questions the attendant repeatedly about the visit’s purpose.','ever the queen asked her','guenever-castle-maidens-bragwaine-lodging'),
  ],'The narrator discloses that Bragwaine’s real mission concerns Tristram; her cover answer does not remove that knowledge. Isoud is an absent sender. Bragwaine is not in every combat scene while staying with the queen.'],
  ['The cry heard in the forest','direct',[
    p('bragwaine','Leaves Guenever to seek Tristram and sends her squire to investigate a cry.','commanded her squire to go','bragwaine-palomides-cry-forest-road'),
    p('bragwaine-palomides-investigating-squire','Is sent to learn the source of the noise.','her squire','bragwaine-palomides-cry-forest-road'),
  ],'The squire is a newly explicit attendant, not Gouvernail automatically. The crying person is heard, not yet physically identified to Bragwaine.'],
  ['The squire threatened by the bound knight','direct',[
    p('bragwaine-palomides-investigating-squire','Finds the bound man, flees his sword threat and reports back.','told her of his adventure','bragwaine-palomides-cry-forest-road'),
    p('palamides','Is found tied to a tree, breaks loose and attempts to attack the squire.','brake himself loose','palamides-second-night-fountain'),
    p('bragwaine','Receives the frightened investigator’s account.','unto Dame Bragwaine','bragwaine-palomides-cry-forest-road'),
  ],'The identity is disclosed by the later lament, not to the investigating squire in this cut. The tying agent is not supplied. Attempted killing is averted by the squire’s mounted flight; his horse is distinct from the bound knight’s standing mount.'],
  ['Bragwaine reports the encounter','direct',[
    p('bragwaine','Reaches Tristram’s pavilion and reports the forest encounter.','rode unto Sir Tristram’s pavilion','tristram-castle-maidens-pavilion'),
    p('tristram','Infers a good knight is in distress and prepares to help.','some good knight at mischief','tristram-castle-maidens-pavilion'),
  ],'The report does not physically bring Palamides into the pavilion or yet tell Tristram a known name. The squire’s onward attendance is not restated.'],
  ['Tristram finds Palomides lamenting','direct',[
    p('tristram','Rides out with sword and hears the named knight’s complaint.','there he heard how the knight complained','palamides-second-night-fountain'),
    p('palamides','Names himself and blames Bors and Ector for his humiliation.','I, woful knight Sir Palomides','palamides-second-night-fountain'),
  ],'Bors and Ector’s alleged treachery is Palamides’s account, not a witnessed new attack or proof they tied him to the tree. His question why he lives is despairing speech, not death.'],
  ['The sword thrown into the fountain','direct',[
    p('palamides','Throws the sword into the water and then enters past the belly to search for it.','sought after his sword','palamides-second-night-fountain-water'),
    p('tristram','Watches the distressed action before intervening.',{from:'Tristram finds Palomides lamenting',text:'there he heard how the knight complained',reason:'The visible sword-throw directly follows the lament and triggers his immediate restraint next.'},'palamides-second-night-fountain-bank'),
  ],'The entry is expressly to retrieve the sword; do not label it a completed drowning or assert a suicidal purpose not specified for this action. The sword is in the fountain without an explicit successful retrieval.'],
  ['Tristram holds Palomides and conceals his name','direct',[
    p('tristram','Runs to hold the rival safely and gives an anonymous forest-man explanation.','would thee none harm','palamides-second-night-fountain-water'),
    p('palamides','Asks who restrains him and laments being eclipsed by Tristram.','I may never win worship where Sir Tristram is','palamides-second-night-fountain-water'),
  ],'The rival does not recognize the man he is describing. The account of prior defeats is retrospective; its regional attributions are not fresh witnessed fights. Physical restraint is actual, without an invented injury or completed sword recovery.'],
  ['Palomides speaks of his rivalry and rescue','direct',[
    p('palamides','Says he would fight Tristram yet praises his gentleness and credits the Hundred Knights king with rescue.','he rescued me from Sir Bors de Ganis and Sir Ector','palamides-second-night-fountain'),
    p('tristram','Questions the unwitting rival and offers lodging.','will ye go with me to your lodging','palamides-second-night-fountain'),
  ],'The king’s rescue is reported rather than physically present now. Else-had-been-slain is counterfactual, not a death already reversed. The precise movement out of the water is compressed; the scene’s fountain key does not claim a performed medical treatment.'],
  ['Palomides persuaded to accept lodging','direct',[
    p('tristram','Uses kind words to overcome the initial refusal of hospitality.','such kind words','palamides-tristram-pavilion-approach'),
    p('palamides','Accepts and goes with the anonymous host.','went with him to his lodging','palamides-tristram-pavilion-approach'),
  ],'Acceptance changes the immediate destination, not the undisclosed host’s identity in Palamides’s knowledge. The sword’s recovery and the earlier binding are not explained by this departure.'],
  ['The pavilion prepared to preserve the disguise','direct',[
    p('gouvernail','Goes ahead and directs Bragwaine to her own lodging and a warning against quarrels by Persides.','Gouvernail went tofore','tristram-castle-maidens-pavilion'),
    p('bragwaine','Receives the instruction to keep out of the visitor’s way.','go out of the way to her lodging',null),
  ],'Gouvernail’s went-before implies his accompanying position was compressed in the rescue narrative; it does not prove he was physically at every water-side exchange. Persides is an intended message recipient, not necessarily present for the order. Bragwaine is deliberately separated to avoid disclosure.'],
  ['The night’s hospitality','direct',[
    p('tristram','Hosts the rival generously and sleeps from fatigue after supper.','slept till it was day','tristram-castle-maidens-pavilion'),
    p('palamides','Receives full hospitality without learning the host’s identity.','might not know what was Sir Tristram','tristram-castle-maidens-pavilion'),
    p('gouvernail','Remains at the pavilion after arranging concealment.',{from:'The pavilion prepared to preserve the disguise',text:'Gouvernail went tofore',reason:'His advance preparation leads directly to the host’s arrival and household hospitality, with no dismissal.'},'tristram-castle-maidens-pavilion'),
  ],'The narrative does not specify that Palamides receives a full wound cure or that the hidden Bragwaine sits at supper. The host remains one Tristram, not a real anonymous forester duplicate.'],
  ['Palomides leaves at dawn for his companions','direct',[
    p('palamides','Unable to sleep, slips away at dawn and reaches Gaheris and Sagramore.','rode his way unto Sir Gaheris and unto Sir Sagramore','gaheris-sagramore-castle-maidens-pavilions'),
    p('gaheris','Receives his original tournament companion in the pavilion group.','where they were in their pavilions','gaheris-sagramore-castle-maidens-pavilions'),
    p('sagramore','Is with Gaheris when Palamides returns.','they three were fellows','gaheris-sagramore-castle-maidens-pavilions'),
  ],'Departure leaves the still-sleeping host behind; no farewell identity disclosure is given. The third-day trumpet is summary transition, not proof Arthur individually enters this pavilion.'],
]},{book:9,chapter:32,scenes:[
  ['The third day’s opening royal encounters','direct',[
    p('northgalis-king','Unhorses the Irish ruler in the third-day opening.','king of Northgalis smote down the king of Ireland','castle-maidens-third-day-field'),
    p('hundred-knights-king','Throws Carados in the parallel royal course.','smote down King Carados','castle-maidens-third-day-field'),
    p('king-carados','Falls against the Hundred Knights king.','encountered with King Carados','castle-maidens-third-day-field'),
    p('ireland-king-castle-maidens-role','Is overthrown by Northgalis.','the king of Ireland','castle-maidens-third-day-field'),
  ],'The unqualified Irish ruler’s personal identity remains unresolved. The falls are not deaths or a new Scottish king replacing Carados.'],
  ['Palomides and Arthur drive back Northgalis','direct',[
    p('palamides','Enters with his recognizable indented shield and presses the opposing kings.','by his indented shield he was well known','castle-maidens-third-day-field'),
    p('arthur','Personally enters and helps drive the two opposing rulers back.','So came in King Arthur','castle-maidens-third-day-field'),
    p('northgalis-king','Gives ground to the new charge.','put the king of Northgalis','castle-maidens-third-day-field'),
    p('hundred-knights-king','Is pressed back with his allied ruler.','the king with the hundred knights to the worse','castle-maidens-third-day-field'),
  ],'Arthur now actually competes, after promising entry the prior night. The indented shield distinguishes Palamides from the many plain black or Cornish shields.'],
  ['Palomides and Arthur unhorsed by Tristram','direct',[
    p('tristram','Arrives with the black shield and throws both rivals in succession.','Sir Tristram smote King Arthur','castle-maidens-third-day-field'),
    p('palamides','Falls over the horse’s croup and is rehorsed.','smote Sir Palomides over his horse’s croup','castle-maidens-third-day-field'),
    p('arthur','Calls the black-shield rider to joust, falls and is remounted.','make thee ready to me','castle-maidens-third-day-field'),
    g('arthur-third-day-rehorsing-knights','Rescues and rehorses the king and Palamides.','by force of King Arthur’s knights','castle-maidens-third-day-field'),
  ],'Two falls and remounts are explicit, with no actual horse deaths. The king still addresses the anonymous shield identity.'],
  ['Arthur unhorses Tristram in return','direct',[
    p('arthur','Takes a spear and throws the champion from one side.','upon the one side','castle-maidens-third-day-field'),
    p('tristram','Falls from the horse under Arthur’s returning course.','smote Sir Tristram over his horse','castle-maidens-third-day-field'),
  ],'The one-side wording is preserved without claiming a fair announced head-on pass or an unstated mortal wound. Tristram remains alive and on foot next.'],
  ['Palomides pulled from his horse','direct',[
    p('palamides','Attempts to ride over the fallen champion but is pulled down by the arm.','to have overridden him','castle-maidens-third-day-field'),
    p('tristram','Dodges on foot and drags the mounted attacker down.','pulled him down from his horse','castle-maidens-third-day-field'),
  ],'The attempted overrunning is averted. Pulling the arm does not sever it or declare either rider dead. Arthur’s next exact position is not specified.'],
  ['The sword battle and three strokes for Tristram','direct',[
    p('tristram','Fights on foot and strikes three helm blows, each in Tristram’s name.','This for Sir Tristram’s sake','castle-maidens-third-day-field'),
    p('palamides','Rises to fight, then falls grovelling under the three strokes.','fell to the earth grovelling','castle-maidens-third-day-field'),
    g('castle-maidens-third-day-royal-onlookers','Watches the severe foot fight.','many kings, queens, and lords','castle-maidens-third-day-observers'),
  ],'Invoking his own name is not a straightforward personal disclosure to every spectator; Arthur later recounts the phrase. Palamides’s fall is not death and he is soon remounted.'],
  ['Tristram given another horse','direct',[
    p('hundred-knights-king','Brings a horse to the unmounted champion.','brought Sir Tristram an horse','castle-maidens-third-day-field'),
    p('tristram','Is rehorsed for the next phase.','so was he horsed again','castle-maidens-third-day-field'),
    ['tristram-hundred-knights-king-remount','animal','Is supplied as a fresh available remount.','castle-maidens-third-day-field','an horse'],
  ],'This is a distinct offered mount unless later evidence links it. Passe-Brewel’s prior fall did not state death, but a remount does not force them to be the same animal.'],
  ['Palomides lifted from the saddle and carried away','direct',[
    p('palamides','Is rehorsed, attacks again and is lifted bodily and dropped after ten spear-lengths.','let him fall at his adventure','castle-maidens-third-day-field'),
    p('tristram','Avoids the spear, grips the attacker’s neck and carries him out of the saddle.','pulled him clean out of his saddle','castle-maidens-third-day-field'),
    g('palamides-carried-fall-onlookers','Sees the attacker carried and dropped.','in the presence of them all','castle-maidens-third-day-observers'),
  ],'The spear-and-sword description is kept as printed without adding a missing weapon swap. The drop is actual but not declared fatal. The onlookers overlap the established tournament crowd.'],
  ['Arthur cuts Tristram’s spear in two','direct',[
    p('tristram','Charges with a spear, is stunned when it is cut and receives several blows before drawing.','Sir Tristram stonied','castle-maidens-third-day-field'),
    p('arthur','Stands against the charge, cuts the spear and strikes three or four times.','with his sword he smote a-two his spear','castle-maidens-third-day-field'),
  ],'The spear is actually broken, not an injury to Tristram’s arm. Stunned is not a stated death or full unconsciousness. Arthur already has a drawn sword at this encounter.'],
  ['The press separates the second fight with Arthur','direct',[
    p('tristram','Finally draws and attacks hard before the press separates them.','drew his sword and assailed','castle-maidens-third-day-field'),
    p('arthur','Is separated from the renewed sword contest.','the other passing hard','castle-maidens-third-day-field'),
    g('arthur-tristram-separating-melee-press','Interrupts the pair’s contest.','the great press departed','castle-maidens-third-day-field'),
  ],'The awkward departed wording is preserved as the melee breaking the engagement, without inventing a named mediator or a yielded winner. Neither combatant is declared dead.'],
  ['Eleven knights of Ban’s blood unhorsed','direct',[
    p('tristram','Moves through the field and throws eleven of Launcelot’s kin.','that day Sir Tristram smote down','castle-maidens-third-day-field'),
    g('launcelot-eleven-third-day-unhorsed-kin','Falls to the black-shield champion.','eleven of the good knights of the blood of King Ban','castle-maidens-third-day-field'),
    g('black-shield-third-day-cheering-estates','Marvels and cheers the anonymous contestant.','all cried upon the knight with the black shield','castle-maidens-third-day-observers'),
  ],'Eleven falls are not eleven deaths. The subgroup may overlap earlier named kin or the twenty, rather than eleven additional cousins. King Ban is ancestral reference, not a revived ruler on the field.'],
]},{book:9,chapter:33,scenes:[
  ['Launcelot challenges the knight of the black shield','direct',[
    p('launcelot','Hears the cry, calls the black-shield rider and charges with a great spear.','The knight with the black shield','castle-maidens-third-day-field'),
    p('tristram','Answers the course and breaks his own spear in pieces.','Sir Tristram’s spear brake in pieces','castle-maidens-third-day-field'),
  ],'The explicit black-shield challenge later conflicts with Launcelot’s claim he did not see the shield. Retain the continuity finding rather than deleting either statement or inventing a second wounded champion.'],
  ['Tristram wounded in the side and strikes back','direct',[
    p('tristram','Suffers a deep side wound yet stays mounted and returns three helm blows.','a deep wound nigh to the death','castle-maidens-third-day-field'),
    p('launcelot','By misfortune wounds the champion, breaks the spear and bows his head under the response.','so the spear brake','castle-maidens-third-day-field'),
  ],'Near death is not death, and the weapon breaks after the wound. The fire from helm strokes is impact imagery, not a literal burning injury. This side wound is new after earlier complete cures, not the old Irish poison returning.'],
  ['Dinadan follows the wounded knight into the forest','direct',[
    p('tristram','Withdraws fearing death from the wound.','departed from the field','tristram-third-day-wound-forest-edge'),
    p('dinadan','Sees the withdrawal and follows into the forest.','followed him into the forest','tristram-third-day-wound-forest-edge'),
    p('launcelot','Stays and continues fighting in the tournament.','Sir Launcelot abode','castle-maidens-third-day-field'),
  ],'The two locations must remain separate. Tristram’s fear and Dinadan’s ensuing fear are not a confirmed death report or immediate cure.'],
  ['The wound uncovered and tended','direct',[
    p('tristram','Dismounts, opens the harness, tends the wound and predicts recovery because his heart is sound.','freshed his wound','tristram-third-day-wound-forest-edge'),
    p('dinadan','Fears the wound fatal and receives reassurance.','weened Sir Dinadan that he should have died','tristram-third-day-wound-forest-edge'),
  ],'Heart whole does not mean the side wound healed: he explicitly promises to be whole later. The care is immediate self-treatment, not a full medical recovery already performed.'],
  ['Dinadan offers to defend Tristram','direct',[
    p('dinadan','Warns of the approaching rival and volunteers to hold him off so the wounded man can escape.','I will ride against him','tristram-third-day-wound-forest-edge'),
    p('tristram','Sees Palamides approaching with hostile intent.','Sir Palomides came to have destroyed him','tristram-third-day-wound-forest-edge'),
    p('palamides','Rides straight toward the wounded pair.','Palomides riding straight upon them','tristram-third-day-wound-forest-edge-approach'),
  ],'Dinadan’s conditional death prayer is a brave offer, not his actual death. The inferred intent to destroy the wounded opponent belongs to the narrated approach, without a performed new attack yet.'],
  ['Tristram arms to face Palomides','direct',[
    p('tristram','Thanks the volunteer, arms hastily and rides slowly to meet the rival despite the wound.','rode toward Sir Palomides a soft pace','tristram-palamides-post-wound-encounter'),
    p('dinadan','Is left after the thanks and farewell.','Adieu','tristram-third-day-wound-forest-edge'),
    p('palamides','Is approached by the rearmed wounded opponent.','toward Sir Palomides','tristram-palamides-post-wound-encounter'),
  ],'Arming is not healing. The new great spear must not be the shaft already broken in the Launcelot course. The text supplies no exact provisioning handoff.'],
  ['Palomides waits for Gaheris','direct',[
    p('palamides','Pretends to adjust his horse while waiting for his companion, then advances.','he abode Sir Gaheris','tristram-palamides-post-wound-encounter'),
    p('gaheris','Comes up behind the waiting knight.','that came after him','tristram-palamides-post-wound-encounter'),
    p('tristram','Remains the slowly approaching opponent.',{from:'Tristram arms to face Palomides',text:'rode toward Sir Palomides a soft pace',reason:'The feigned adjustment responds directly to the approaching wounded rider before the terms are sent.'},'tristram-palamides-post-wound-encounter'),
  ],'The delay is deliberately tactical, not a confirmed injury to Palamides’s horse. Dinadan’s precise distance from this new three-person encounter is unstated.'],
  ['The terms of the encounter','direct',[
    p('tristram','Requests a joust, promising no further harm if he wins while allowing the rival full effort if he loses.','he would do no more to him','tristram-palamides-post-wound-encounter'),
    p('palamides','Agrees to the asymmetric terms.','So they were accorded','tristram-palamides-post-wound-encounter'),
    p('gaheris','Remains after joining his companion.',{from:'Palomides waits for Gaheris',text:'that came after him',reason:'The challenge terms immediately follow his arrival before the pair is confronted next.'},'tristram-palamides-post-wound-encounter'),
  ],'The request is Tristram’s here, despite Gaheris’s later attribution to Palamides. No named messenger is introduced by sent-unto wording. The agreement does not erase the existing serious wound.'],
  ['Palomides and Gaheris unhorsed','direct',[
    p('tristram','Throws Palamides, then forces a course on unwilling Gaheris and throws him too.','whether he would or not','tristram-palamides-post-wound-encounter'),
    p('palamides','Falls grievously and lies deathlike.','as he had been dead','tristram-palamides-post-wound-encounter'),
    p('gaheris','Is unhorsed against his will and lies as though dead.','as though he had been dead','tristram-palamides-post-wound-encounter'),
  ],'Both deathlike states are nonfatal, confirmed by their subsequent activity. Tristram’s forced course against Gaheris is not a mutually requested duel. He does not give Palamides a further foot fight after the promised limited course.'],
  ['The lodging with the old knight and his five sons','summary',[
    p('tristram','Leaves Persides’s squire at the pavilions and finds lodging with Dinadan.','Sir Tristram and Sir Dinadan rode','darras-old-knight-manor'),
    p('dinadan','Accompanies the wounded man to the old knight’s house.','to an old knight’s place','darras-old-knight-manor'),
    p('persides-tournament-pavilion-squire','Is left at the tournament pavilions.','left Sir Persides’ squire within the pavilions','castle-maidens-tristram-pavilions'),
    p('darras','Hosts the pair while praying for his five sons’ return.','that old knight had five sons','darras-old-knight-manor'),
    g('darras-five-returning-tournament-sons','Returns all five beaten from the tournament.','they came home all five well beaten','darras-old-knight-manor'),
  ],'The old knight is named Darras shortly afterward. The stated all-five homecoming later conflicts with three sons reported dead: keep the selected finding rather than inventing a new household. The youth’s wounds are not fully healed by reaching lodging.'],
  ['Launcelot remains in the field','direct',[
    p('launcelot','Continues fighting intensely after the wounded champion’s departure.','held alway the stoure like hard','castle-maidens-third-day-field'),
    g('launcelot-third-day-opposing-noble-knights','Contests the remaining champion.','many a noble knight against him','castle-maidens-third-day-field'),
  ],'This returns to the simultaneous tournament strand rather than transporting Launcelot to Darras’s house. The araged comparison describes intensity, not a new diagnosed illness.'],
  ['Arthur’s party wins the third day','direct',[
    p('arthur','Arms and rides in with knights to support Launcelot.','rode into the field to help Sir Launcelot','castle-maidens-third-day-field'),
    p('launcelot','Remains last in the field and is awarded the prize.','the prize was given him','castle-maidens-third-day-field'),
    g('arthur-third-day-final-support-knights','Joins the king’s final supporting charge.','many knights came in with King Arthur','castle-maidens-third-day-field'),
    p('northgalis-king','Is beaten back with his party.','king of Northgalis','castle-maidens-third-day-field'),
    p('hundred-knights-king','Shares the losing side’s reversal.','king of the hundred knights were put to the worse','castle-maidens-third-day-field'),
  ],'Arthur arms and re-enters despite his earlier extensive third-day combat; preserve this compressed re-entry rather than relocating all his earlier courses. The awarded prize’s acceptance is contested next.'],
  ['Launcelot proclaims Tristram’s honour','direct',[
    p('launcelot','Rejects the assigned prize and orders a contrary cry crediting Tristram across all three days.','let make another cry contrary','castle-maidens-third-day-field'),
    g('castle-maidens-third-day-prize-criers','Carries the competing winner declarations.','Sir Launcelot hath won the field','castle-maidens-third-day-field'),
  ],'The public cry explicitly names Tristram now, unlike the earlier anonymous shield prize. The praise that he endured last is rhetorical advocacy despite the narrated early withdrawal. The absent injured man is not physically returning to accept a trophy.'],
]},{book:9,chapter:34,scenes:[
  ['The crowd awards Launcelot the honour','direct',[
    g('castle-maidens-third-day-prize-public','Insists Launcelot won and praises his courtesy above hypothetical martial feats.','all the people wholly for this gentleness','castle-maidens-third-day-field'),
    p('launcelot','Receives renewed honour for refusing it on another man’s behalf.','the honour that he did unto Sir Tristram','castle-maidens-third-day-field'),
  ],'The five hundred overthrows are a comparison, not a newly witnessed five-hundred-man defeat. The public disagreement does not create a second performed tournament or Tristram’s presence.'],
  ['Arthur and Launcelot discuss the absent Tristram','direct',[
    p('launcelot','Rides to Arthur angry and ashamed at the prize insistence.','he rode to King Arthur','castle-maidens-post-tournament-royal-court'),
    p('arthur','Regrets the departure and recalls Tristram’s courteous fighting and self-named strokes.','Here is a stroke for Sir Tristram','castle-maidens-post-tournament-royal-court'),
  ],'The king now knows the rider’s identity through the public attribution or reporting, not an invented private meeting. The recalled Palamides blows are not repeated physically in this court.'],
  ['The search at the empty pavilion','direct',[
    ...[['arthur','Joins the ride to find the wounded champion.'],['launcelot','Searches the pavilion with the king.'],['dodinas-savage','Accompanies the search as the third named rider.']].map(([id,state])=>p(id,state,'King Arthur, Sir Launcelot, and Sir Dodinas','castle-maidens-empty-tristram-pavilion')),
    p('persides-bloise','Supplies the pavilion location to Arthur.','by the means of Sir Persides',null),
  ],'Tristram and Dinadan have already left and are absent, not physically found sleeping in the pavilion. Persides’s role is information; no explicit mounted accompaniment is supplied.'],
  ['The return to the Castle of Maidens','direct',[
    p('arthur','Returns sorrowfully after failing to meet Tristram.','returned again to the Castle of Maidens','castle-maidens-post-tournament-royal-court'),
    p('launcelot','Shares the unhappy return.','King Arthur and Sir Launcelot were heavy','castle-maidens-post-tournament-royal-court'),
    p('dodinas-savage','Continues with the three-person search’s return.',{from:'The search at the empty pavilion',text:'King Arthur, Sir Launcelot, and Sir Dodinas',reason:'The return immediately ends the same unsuccessful search without a separate route or dismissal for its third rider.'},'castle-maidens-post-tournament-royal-court'),
  ],'Arthur’s comparative grief does not claim all other knights’ wounds vanished. The named castle is a new royal gathering location, not the empty pavilion retained as permanent court.'],
  ['Gaheris reports the last encounter','direct',[
    p('gaheris','Arrives alive and attributes the last Palamides encounter to Palamides’s request.','came Sir Gaheris and told King Arthur','castle-maidens-post-tournament-royal-court'),
    p('arthur','Condemns pursuing the wounded man and praises Tristram’s three-day feats.','great dishonour to Sir Palomides','castle-maidens-post-tournament-royal-court'),
    p('launcelot','Remains during the report before explaining his own role next.',{from:'The return to the Castle of Maidens',text:'King Arthur and Sir Launcelot were heavy',reason:'Right so introduces Gaheris into the returning court where Launcelot immediately responds.'},'castle-maidens-post-tournament-royal-court'),
  ],'Gaheris’s account of who requested the course differs from the prior Tristram-sent request; preserve the report’s standpoint. His active report confirms the deathlike fall was not death, without an explicit full cure.'],
  ['Launcelot explains the unintended wound','direct',[
    p('launcelot','Says he did not recognize the champion because he did not see the black shield and regrets the accidental wound.','for I saw not his shield','castle-maidens-post-tournament-royal-court'),
    p('arthur','Receives the explanation of the injury and promised reckoning with Palamides.','said Sir Launcelot','castle-maidens-post-tournament-royal-court'),
    p('gaheris','Remains after making the report to which Launcelot responds.',{from:'Gaheris reports the last encounter',text:'came Sir Gaheris and told King Arthur',reason:'The explanation directly follows his report in the same court audience.'},'castle-maidens-post-tournament-royal-court'),
  ],'The explanation conflicts with the explicitly black-shield challenge and is preserved as the selected continuity issue. A future threat to Palamides is not a completed retaliatory duel. The thirty-knight rescue is recalled with Dinadan, not reenacted.'],
  ['The feast and the turn to Palomides','summary',[
    p('arthur','Holds an open great feast after the tournament.','King Arthur made a great feast','castle-maidens-post-tournament-feast'),
    g('arthur-post-tournament-feast-guests','Attends the offered feast.','all that would come','castle-maidens-post-tournament-feast'),
    p('palamides','Is overwhelmed by anger after the latest fall and departs in pursuit.','nigh hand araged out of his wit',null),
  ],'The narrator changes strands between feast and rival’s distress; they are not at the same table. His rage is source-described, not a new fixed diagnosis or confirmation of supernatural possession.'],
  ['Palomides’ horse falls into the river','direct',[
    p('palamides','Attempts a river leap in anger and falls in, fearing drowning.','adread lest he should have been drowned','palamides-post-tournament-river'),
    ['palamides-post-tournament-river-horse','animal','Misses its footing and falls in the river with its rider.','palamides-post-tournament-river','the horse failed footing'],
  ],'The mount may be the black horse earlier seen, but no direct identifying link establishes that. Fear of drowning is not an actual rider or horse death.'],
  ['Palomides swims ashore','direct',[
    p('palamides','Leaves the horse and swims safely to shore.','swam to the land','palamides-post-tournament-river-bank'),
    ['palamides-post-tournament-river-horse','animal','Is left to drift downstream, with fate unknown.',null,'let his horse go down by adventure'],
  ],'The horse is not explicitly drowned and must not be made a confirmed corpse. The rider survives to remove his harness next chapter.'],
]},{book:9,chapter:35,scenes:[
  ['Palomides comes ashore in distress','direct',[
    p('palamides','Removes his harness on shore and cries in distress.','took off his harness','palamides-post-tournament-river-bank'),
  ],'As a man out of his mind is a comparison in the source. The removal does not transfer his armour to another owner or prove the horse’s fate.'],
  ['Mordred’s messenger meets Palomides','direct',[
    p('mordred-darras-visiting-messenger','Passes on an errand from Gawaine and his brother to sick Mordred and exchanges disagreeable words.','a damosel even by Sir Palomides','palamides-post-tournament-river-bank'),
    p('palamides','Has an unpleasant exchange with the passing messenger.','she and he had language together','palamides-post-tournament-river-bank'),
  ],'Mordred’s wound from Persides ten days earlier is offstage reported history, not a fresh attack on the bank. Gawaine’s unnamed brother is an absent co-sender, not automatically a specified sibling. Mordred’s survival of that earlier attack is explicit.'],
  ['The messenger reports at Darras’ manor','direct',[
    p('mordred-darras-visiting-messenger','Reaches the host and describes the angry knight’s white-and-black indented shield.','It was indented with white and black','darras-old-knight-manor'),
    p('darras','Receives the report at his house.','told that old knight','darras-old-knight-manor'),
    p('tristram','Identifies Palamides by the device and praises his prowess.','that was Sir Palomides','darras-old-knight-manor'),
  ],'The angry man is absent at the river until brought next. The messenger’s superlative description is her reaction, not an editor-certified medical diagnosis.'],
  ['Darras brings Palomides to the manor','direct',[
    p('darras','Fetches Palamides on a hackney and brings him to the manor.','brought him unto his own manor','darras-old-knight-manor'),
    p('palamides','Looks repeatedly at the familiar-seeming host guest without identifying him.','seemed that he had seen him','darras-old-knight-manor'),
    p('tristram','Recognizes the rival but says little, now walking with wounds much improved.','well amended of his hurts','darras-old-knight-manor'),
  ],'Improvement and walking are not an explicit complete cure of the deep side wound. Recognition remains asymmetric and previous anonymous hospitality is not converted into a named friendship in Palamides’s memory.'],
  ['Dinadan rebukes Palomides’ boasting','direct',[
    p('palamides','Boasts privately to Dinadan he will not let Tristram escape next time.','he shall not escape mine hands','darras-old-knight-manor'),
    p('dinadan','Rebukes the boast by recalling the recent failures and lost opportunities.','ye gat but little worship','darras-old-knight-manor'),
  ],'The threatened target remains unidentified to the boastful man despite being elsewhere in the same manor. No newly witnessed fight or complete wound recovery follows the rebuke.'],
  ['Arthur and Launcelot discuss the lost knight','direct',[
    p('arthur','Blames the departure on Launcelot’s encounter.','Had not ye been','castle-maidens-tristram-quest-council'),
    p('launcelot','Explains the harm was unintentional and regrets offending a benefactor.','it was against my will','castle-maidens-tristram-quest-council'),
  ],'The narrator now names the old host Darras while shifting away to the royal strand. This complaint does not place the king physically in the manor or undo the shield-recognition contradiction.'],
  ['The year-long search sworn by ten knights','direct',[
    p('launcelot','Brings the book and swears a year-long changing-lodging search and a promise to bring Tristram back.','First was Sir Launcelot','castle-maidens-tristram-quest-council'),
    ...[['ector-de-maris','Sir Ector de Maris'],['bors-younger','Sir Bors de Ganis'],['bleoberis','Bleoberis'],['blamore','Sir Blamore de Ganis'],['lucan','Lucan the Butler'],['uwaine-tristram-search-role','Sir Uwaine'],['galihud','Sir Galihud'],['lionel','Lionel'],['galihodin','Galiodin']].map(([id,q])=>p(id,`Takes the explicit ten-knight search oath under the source label ${q}.`,q,'castle-maidens-tristram-quest-council')),
    p('arthur','Hears the sworn undertaking of the court knights.',{from:'Arthur and Launcelot discuss the lost knight',text:'Had not ye been',reason:'The book is brought directly into this same conversation as Launcelot answers the king’s complaint.'},'castle-maidens-tristram-quest-council'),
  ],'The prose enumerates ten including Launcelot, despite the heading’s Launcelot-and-ten phrasing. Unqualified Uwaine remains an identity-role question. The year is a future search limit, not elapsed, and the death vow does not kill the speaker. Galiodin/Galihodin requires spelling consolidation.'],
  ['The quest divides at the four-way cross','direct',[
    ...['launcelot','ector-de-maris','bors-younger','bleoberis','blamore','lucan','uwaine-tristram-search-role','galihud','lionel','galihodin'].map(id=>p(id,`Leaves in the sworn ten and separates at the four-way cross as ${id}.`,'these ten noble knights departed',null)),
  ],'The split is into four route groups, not four additional knights. Individual group rosters and directions are not supplied; each endpoint remains unknown rather than a fabricated search map.'],
  ['Bragwaine flees from Breuse','direct',[
    p('launcelot','Meets the fleeing attendant and offers close protection.','Hold you nigh me','launcelot-bragwaine-breuse-quest-road'),
    p('bragwaine','Flees on her palfrey and reports Breuse’s pursuit intending to kill her.','here followeth me Sir Breuse','launcelot-bragwaine-breuse-quest-road'),
  ],'The pursuer is reported nearby before seen next. Her mission still concerns finding Tristram; no new queen’s message text or named squire is supplied here.'],
  ['Breuse recognizes Launcelot’s own shield and escapes','direct',[
    p('launcelot','Threatens the predator and pursues when he flees.','Sir Launcelot followed after him',null),
    p('breuse-saunce-pite','Recognizes Launcelot’s own shield and escapes on his superior horse.','he bare his own shield',null),
    p('bragwaine','Stays at the protected meeting point during the pursuit.',{from:'Bragwaine flees from Breuse',text:'Hold you nigh me',reason:'The pursuit immediately follows the offered protection, and Launcelot returns to the same attendant next.'},'launcelot-bragwaine-breuse-quest-road'),
  ],'Launcelot has changed back from Cornish arms explicitly, enabling recognition. The last-days threat is not fulfilled because Breuse successfully escapes. No horse death or capture is supplied.'],
  ['Launcelot returns to Bragwaine','direct',[
    p('launcelot','Returns after the unsuccessful chase.','returned unto Dame Bragwaine','launcelot-bragwaine-breuse-quest-road'),
    p('bragwaine','Thanks the knight for his protective effort.','she thanked him','launcelot-bragwaine-breuse-quest-road'),
  ],'The thanks does not mean the fleeing enemy was slain. Tristram remains absent at the manor, and the next conversation supplies her requested escort.'],
]},{book:9,chapter:36,scenes:[
  ['Lucan asks lodging at Darras’ gate','direct',[
    p('lucan','Arrives seeking lodging and gives his name and fellowship.','my name is Sir Lucan','darras-manor-gate'),
    p('darras-lucan-lodging-porter','Asks the name and carries the request to the lord.','the porter went unto Sir Darras','darras-manor-audience'),
    p('darras','Receives the announced lodging request.','told him who was there','darras-manor-audience'),
  ],'The king’s butler is the sworn searcher, not a new Lucan. The gate and lord’s room are separate positions. Tristram’s presence in this house is narrator context, not his participation in the porter exchange.'],
  ['Daname refuses lodging and challenges','direct',[
    p('daname-darras-nephew','Overrules hospitality and orders the visitor warned to prepare for combat.','Sir Daname, that was nephew to Sir Darras','darras-manor-audience'),
    p('darras-lucan-lodging-porter','Receives the challenge to relay.','say him that he shall not be lodged here','darras-manor-audience'),
    p('darras','Remains at the reception of the request his nephew answers.',{from:'Lucan asks lodging at Darras’ gate',text:'the porter went unto Sir Darras',reason:'Daname’s answer directly follows the porter’s request to Darras, without the lord leaving.'},'darras-manor-audience'),
  ],'Daname is a distinct nephew, not one of the five sons automatically. Lucan is an absent recipient at the gate until the challenger rides out.'],
  ['Daname unhorsed and pursued inside','direct',[
    p('daname-darras-nephew','Rides out, falls in the joust and flees inside.','he fled into that place','darras-manor-interior'),
    p('lucan','Throws the challenger and rides in after him, repeatedly asking where he is.','Sir Lucan rode after him','darras-manor-interior'),
  ],'The fall does not kill the host’s nephew. The mounted pursuit is an intrusion rather than admission already granted under the original lodging request.'],
  ['Dinadan rides against Lucan','direct',[
    p('dinadan','Calls the host’s cousin’s defeat shameful and mounts before Tristram can answer it.','Sir Dinadan was on horseback','darras-manor-interior'),
    p('tristram','Offers to redress the affront but is preempted.','I shall redress it','darras-manor-interior'),
    p('lucan','Remains at the intrusion before Dinadan confronts him.',{from:'Daname unhorsed and pursued inside',text:'Sir Lucan rode after him',reason:'The response immediately addresses the intruder’s pursuit, and the next cut supplies their course.'},'darras-manor-interior'),
  ],'Dinadan’s lord’s-cousin label is consistent with the nephew role without changing Daname’s identity. The intended correction has not yet become a Tristram–Lucan duel.'],
  ['Dinadan wounded in the thigh','direct',[
    p('dinadan','Is pierced through the thick thigh in the course.','through the thick of the thigh','darras-lucan-dinadan-joust-place'),
    p('lucan','Inflicts the wound and rides away.','so he rode his way',null),
    p('tristram','Is present for the sudden wound that prompts his pursuit.',{from:'Dinadan rides against Lucan',text:'I shall redress it',reason:'The immediate course follows the attempted intervention at the same house, and Tristram follows in anger at this injury.'},'darras-lucan-dinadan-joust-place'),
  ],'This is a new explicit thigh wound, beyond Dinadan’s earlier bruising and thirty-knight injuries. It is not a death or an automatic complete recovery at the end of the course.'],
  ['Tristram overtakes and wounds Lucan','direct',[
    p('tristram','Pursues, challenges and throws Lucan with a severe wound.','hurt Sir Lucan passing sore','tristram-lucan-avenging-joust-road'),
    p('lucan','Is overtaken and falls badly wounded.','gave him a fall','tristram-lucan-avenging-joust-road'),
  ],'Dinadan stays behind with his thigh wound, not an active second attacker. Lucan survives to be taken in a litter later.'],
  ['Uwaine challenges and identifies himself','direct',[
    p('uwaine-morgan-son','Arrives, sees the wounded Lucan and insists on a joust after naming himself as Uriens’s son.','Sir Uwaine le Fise de Roy Ureine','tristram-lucan-avenging-joust-road'),
    p('tristram','Asks the name and tries to avoid combat with the identified knight.','I would not have ado with you','tristram-lucan-avenging-joust-road'),
    p('lucan','Lies wounded where the arriving knight sees him.','Sir Lucan so hurt','tristram-lucan-avenging-joust-road'),
  ],'The explicit father identifies this Uwaine as Uriens’s son, not les Avoutres. His relationship to the earlier unqualified search-role key needs canonical consolidation, not another simultaneously invented man.'],
  ['Uwaine wounded in the side','direct',[
    p('tristram','Answers the forced challenge, wounds Uwaine and returns to his lodging.','departed unto his lodging again','darras-old-knight-manor'),
    p('uwaine-morgan-son','Is overthrown with a side wound.','hurt him in the side','tristram-lucan-avenging-joust-road'),
    p('lucan','Remains gravely wounded at the scene.',{from:'Uwaine challenges and identifies himself',text:'Sir Lucan so hurt',reason:'The immediate answering course takes place where Uwaine has found the fallen Lucan, with no removal yet.'},'tristram-lucan-avenging-joust-road'),
  ],'Uwaine remains alive and capable of arranging care despite the new wound. His ability to do so is not an explicit full cure.'],
  ['Tristram prevents Dinadan’s pursuit','direct',[
    p('dinadan','Wishes to ride after and kill Lucan on hearing of the defeat.','would have ridden after Sir Lucan','darras-old-knight-manor'),
    p('tristram','Prevents the injured companion’s revenge pursuit.','would not suffer him','darras-old-knight-manor'),
  ],'The intended killing does not occur. Dinadan’s thigh wound remains and is not healed merely because he wants to mount. Lucan is absent at the roadside.'],
  ['Lucan carried to the abbey of Ganis','summary',[
    p('uwaine-morgan-son','Arranges a horse litter and brings the wounded knight to Ganis abbey.','brought Sir Lucan to the abbey of Ganis','ganis-lucan-care-abbey'),
    p('lucan','Is carried for care in the litter.','an horse litter','ganis-lucan-care-abbey'),
  ],'The nearby Castle of Ganis belongs to Bleoberis and is the planned quest rendezvous, but Bleoberis and the other searchers are not physically certified there now. No completed cure of either wounded man is supplied here.'],
  ['The deaths of Darras’ sons reported','direct',[
    p('darras-sons-death-reporting-maiden','Reports three sons killed and two gravely wounded by the black-shield champion.','three of his sons were slain','darras-old-knight-manor'),
    p('darras','Hears the report of his sons’ tournament fates.','told Sir Darras','darras-old-knight-manor'),
  ],'This contradicts the earlier all-five homecoming. The three deaths and two injuries are reported, not five bodies in this room; do not silently turn the former live return into a funeral or invent different sons. Tristram’s return sets the frame but he is not yet at the identification exchange.'],
  ['The black shield identifies Tristram','direct',[
    p('darras-black-shield-informing-person','Tells Darras the champion is presently within the house.','one and told Sir Darras','darras-old-knight-manor'),
    p('darras','Goes to Tristram’s chamber, finds the shield and shows it to the reporter.','showed it to the damosel','darras-tristram-guest-chamber'),
    p('darras-sons-death-reporting-maiden','Confirms the shield identifies the killer of the three sons.','that same is he that slew your three sons','darras-tristram-guest-chamber'),
  ],'The room and shield do not prove Tristram personally stands there for the display, but the following imprisonment makes his present-household custody explicit. The unidentified informer is not automatically a second named assassin.'],
  ['The three guests imprisoned','summary',[
    p('darras','Orders the three guests into prison without delay.','Sir Darras put Sir Tristram','darras-old-knight-manor'),
    p('tristram','Is imprisoned, becomes seriously ill and answers the rival’s abuse mildly.','like to have died of great sickness','darras-strong-prison'),
    p('palamides','Is imprisoned with the others and repeatedly reproaches Tristram over the old enmity.','every day Sir Palomides would reprove','darras-strong-prison'),
    p('dinadan','Shares the strong prison after the thigh injury.','Sir Dinadan, within a strong prison','darras-strong-prison'),
  ],'Near death is not death. Naming Tristram in this narrated reproach conflicts with the later fresh name disclosure to Palamides; keep that knowledge tension rather than duplicating prisoners or silently claiming the rival always knew. The general illness is not explicitly a new poisoned wound.'],
  ['Palomides comforts the sick Tristram','direct',[
    p('palamides','Replaces reproach with concern and comfort at the prisoner’s deterioration.','comforted him in all the best wise','darras-strong-prison'),
    p('tristram','Receives comfort during serious sickness.','falling of sickness of Sir Tristram','darras-strong-prison'),
    p('dinadan','Remains the third captive during the sickbed change of attitude.',{from:'The three guests imprisoned',text:'Sir Dinadan, within a strong prison',reason:'The comfort follows the ongoing shared imprisonment with no release or separation of the companions.'},'darras-strong-prison'),
  ],'Comfort is not a cure. The change in behaviour does not erase the old hostility or prematurely resolve the later name-disclosure inconsistency.'],
  ['Darras prevents his kinsmen killing the prisoners','direct',[
    p('darras','Refuses his forty kinsmen permission to kill the prisoners and keeps them fed in captivity.','Sir Darras would not suffer that','darras-old-knight-manor'),
    g('darras-forty-kinsmen-demanding-death','Comes asking to kill Tristram and the two fellows.','forty knights to Sir Darras','darras-old-knight-manor'),
  ],'The killing is prevented, not performed. The forty are kin, not automatically five sons or forty original tournament opponents. Their request does not physically place them inside the prison cell.'],
  ['The suffering of the sick prisoner','summary',[
    p('tristram','Suffers illness and despair in prison, described as nearly killing himself through sorrow.','he had almost slain himself','darras-strong-prison'),
  ],'The extended prisoner reflection is narrator commentary around his suffering. No method, actual self-inflicted injury or death is supplied; do not create one from almost. The companions’ exact current action is not narrated in this focused inset.'],
]},{book:9,chapter:37,scenes:[
  ['Gaheris received at Mark’s table','direct',[
    p('gaheris','Arrives in Cornwall and dines from Mark’s own dish as an honoured guest.','ate of his own mess','tintagil-mark-gaheris-table'),
    p('mark','Welcomes the visiting Arthurian knight at his table.','King Mark’s own table','tintagil-mark-gaheris-table'),
  ],'The three prisoners remain offstage at Darras, not brought back by the narrator’s transition. Gaheris is not an additional eleventh named oath-taker inferred merely because other knights also seek Tristram.'],
  ['The black shield’s tournament deeds reported','direct',[
    p('mark','Guesses Launcelot or Palamides after hearing the tournament story.','that was Sir Launcelot, or Sir Palomides','tintagil-mark-gaheris-table'),
    p('gaheris','Describes the three-day black-shield champion and rejects both guesses.','Not so, said Sir Gheris','tintagil-mark-gaheris-table'),
  ],'Gheris is the local spelling variant of the same Gaheris speaker, not a new guest. All tournament combatants remain absent report subjects.'],
  ['Mark’s fear and Isoud’s joy','direct',[
    p('mark','Correctly identifies Tristram and fears his growing fame and power.','Then was it Sir Tristram','tintagil-mark-gaheris-table'),
    p('gaheris','Confirms the identity and receives the royal hospitality.','Yea, said Sir Gaheris','tintagil-mark-gaheris-table'),
    p('isoud-fair','Is glad at the account and recognizes the lover by his deeds.','with Queen La Beale Isoud','tintagil-mark-gaheris-table'),
  ],'Lowering the head is emotional reaction, not a swoon. Mark’s fear of future influence does not mean Tristram is physically attacking Cornwall or that the ten-year exile is over.'],
  ['Uwaine challenges Cornwall','direct',[
    p('mark','Holds a royal feast and is angry no knight answers the challenger.','the king made a feast royal','tintagil-uwaine-royal-feast'),
    p('uwaine-morgan-son','Arrives and issues a general Cornish challenge, explicitly equated with Blanche Mains.','some called him Uwaine le Blanche Mains','tintagil-uwaine-royal-feast'),
  ],'This explicitly links Uriens’s son and Uwaine le Blanche Mains for the canonical pass. His recent side wound’s recovery is unrecorded, not a new magical cure. The challenge is not yet a battle against all Cornwall at once.'],
  ['Andred unhorsed','direct',[
    p('andred-tristram-cousin','Volunteers, arms and is thrown into a swoon.','he swooned on the earth','tintagil-uwaine-joust-field'),
    p('uwaine-morgan-son','Throws the king’s nephew in the course.','smote him down','tintagil-uwaine-joust-field'),
    p('mark','Grieves and rages at the lack of an avenger.','King Mark sorry','tintagil-uwaine-joust-viewing-place'),
  ],'Andred’s nephew-to-Mark and cousin-to-Tristram descriptions are compatible roles, not two men. His swoon is not death, confirmed by later encounters.'],
  ['Dinas reluctantly answers the challenge','direct',[
    p('mark','Presses his seneschal to joust for his sake.','for my love take upon thee','tintagil-uwaine-joust-viewing-place'),
    p('dinas-seneschal','Objects to fighting a Round Table knight but prepares under the request.','full loath to have ado','tintagil-uwaine-joust-viewing-place'),
  ],'The request has not yet unhorsed Dinas. The opposing knight is off in the field rather than part of the king’s private appeal.'],
  ['Dinas unhorsed','direct',[
    p('dinas-seneschal','Falls horse and man in the answering course.','a great fall','tintagil-uwaine-joust-field'),
    p('uwaine-morgan-son','Overthrows the seneschal.','they encountered together with great spears','tintagil-uwaine-joust-field'),
    p('mark','Demands yet another challenger after the defeat.','have I no knight','tintagil-uwaine-joust-viewing-place'),
  ],'The rider and horse fall without stated fatalities. The king’s frustration does not compel every named court knight into an unseen subsequent duel.'],
  ['Gaheris arms but Uwaine refuses a fellowship duel','direct',[
    p('gaheris','Offers to joust for Mark, arms and is reproached for knowingly opposing a fellow.','Sir Gaheris made him ready','tintagil-uwaine-joust-field'),
    p('uwaine-morgan-son','Recognizes the shield, refuses to break fellowship and names their mothers as sisters.','yet we be sisters’ sons','tintagil-uwaine-joust-field'),
  ],'No joust between them occurs. The stated oath and reciprocal heraldic recognition matter, while previous Arthurian fights remain source events rather than retroactively erased. The sister’s-sons relationship supports family linkage but does not introduce their absent mothers physically.'],
  ['Uwaine departs and Mark prepares the ambush','direct',[
    p('gaheris','Feels shame as the knights disperse.','Sir Gaheris ashamed',null),
    p('uwaine-morgan-son','Leaves for the country after declining the duel.','rode into the country',null),
    p('mark','Arms and takes horse and spear for a new expedition.','King Mark armed him','tintagil-mark-ambush-preparation'),
    p('mark-uwaine-ambush-squire','Accompanies the secretly armed king.','a squire with him','tintagil-mark-ambush-preparation'),
  ],'The departing fellowship and king’s covert preparation are different actions. No individual knight’s destination beyond Uwaine’s country ride is supplied.'],
  ['Mark strikes Uwaine unawares','direct',[
    p('mark','Rides ahead and ambushes the unready traveller at a gap, then leaves him.','suddenly at a gap',null),
    p('uwaine-morgan-son','Is nearly pierced through the body without warning.','almost through the body','mark-uwaine-ambush-road-gap'),
    p('mark-uwaine-ambush-squire','Accompanies the king’s sudden expedition.',{from:'Uwaine departs and Mark prepares the ambush',text:'a squire with him',reason:'The immediate ride and assault follow the paired armed departure without dismissal of the squire.'},null),
  ],'This is Mark’s actual treacherous attack, not Andred’s. The wound is grave but not explicitly fatal. Uwaine does not recognize the attacker as the narrator does.'],
  ['Kay finds the wounded knight','direct',[
    p('kay','Arrives and asks how the injured man was hurt.','came Sir Kay and found Sir Uwaine','mark-uwaine-ambush-road-gap'),
    p('uwaine-morgan-son','Describes the unknown surprise attacker and calls the act treason.','I wot not','mark-uwaine-ambush-road-gap'),
  ],'The wounded man knows the circumstances but not the attacker’s identity. The king and his squire have departed, not remaining in Kay’s rescue interview.'],
  ['Andred denies Kay’s suspicion','direct',[
    p('andred-tristram-cousin','Comes seeking Mark and truthfully denies inflicting this wound.','I did never hurt him','mark-uwaine-ambush-road-gap'),
    p('kay','Suspects the newcomer and threatens punishment, then disparages Cornish knights.','an I wist it were thou','mark-uwaine-ambush-road-gap'),
    p('uwaine-morgan-son','Remains the wounded witness to whom the accused refers.','report me to himself','mark-uwaine-ambush-road-gap'),
  ],'Andred’s innocence of this particular assault is consistent with Mark being the perpetrator; it does not clear his unrelated prior treasons. Kay’s suspicion must not override narrator knowledge or the witness’s inability to identify the attacker.'],
  ['Uwaine taken to the Abbey of the Black Cross','summary',[
    p('kay','Arranges transport to the abbey.','Sir Kay made carry Sir Uwaine','abbey-black-cross-uwaine-care'),
    p('uwaine-morgan-son','Is carried to the abbey and healed there.','there he was healed','abbey-black-cross-uwaine-care'),
  ],'The passive carry order does not explicitly require Kay to stay at the abbey throughout the cure; the place records the care destination. Healing is explicit, unlike mere earlier ability to ride. No precise interval or named healer is supplied.'],
  ['Gaheris condemns Tristram’s banishment','direct',[
    p('gaheris','Tells Mark the exile weakened and shamed Cornwall, then takes leave.','so he departed',null),
    p('mark','Receives the departing guest’s criticism.','Sir king, ye did a foul shame','tintagil-mark-gaheris-farewell'),
  ],'The conversation shifts back from the abbey care to the court farewell. Tristram is an absent subject, not returning to cancel exile. The next chapter’s renewed court scene is a narrative continuation with compressed departures.'],
]},{book:9,chapter:38,scenes:[
  ['Mark proposes the forest adventure','direct',[
    p('mark','Welcomes Kay outwardly and proposes the hard adventure in the forest of Morris.','forest of Morris','tintagil-mark-morris-adventure-court'),
    p('kay','Accepts the proposed trial.','I will prove it','tintagil-mark-morris-adventure-court'),
    p('gaheris','Distrusts Mark and rides away to consider rather than immediately accepting.','departed and rode his way',null),
  ],'The prior farewell followed by this renewed discussion is compressed narrative order, not a fabricated completed round trip. The promised adventure’s hardness is Mark’s claim, masking the planned treachery.'],
  ['Gaheris waits and warns Kay','direct',[
    p('gaheris','Waits on Kay’s road, warns him and agrees not to fail him when he persists.','I shall not fail you','morris-gaheris-kay-waiting-road'),
    p('gaheris-morris-watching-squire','Keeps watch for Kay under his master’s order.','charging his squire to wait','morris-gaheris-kay-waiting-road'),
    p('kay','Arrives and persuades his fellow to try the adventure together.','let us prove this adventure','morris-gaheris-kay-waiting-road'),
  ],'The warning is based on Mark’s treacherous reputation, not a proven new attack at this waiting point. This squire is not automatically Mark’s prior ambush attendant.'],
  ['The knights wait at the Perilous Lake','direct',[
    p('kay','Reaches the lake and waits under the wood with his fellow.','there they abode','morris-perilous-lake-wood'),
    p('gaheris','Shares the waiting position at the named lake.','under the shaw of the wood','morris-perilous-lake-wood'),
    p('gaheris-morris-watching-squire','Continues with his master after the roadside watch.',{from:'Gaheris waits and warns Kay',text:'charging his squire to wait',reason:'The onward shared ride gives no dismissal of the attendant who has just served Gaheris’s waiting plan.'},'morris-perilous-lake-wood'),
  ],'Perilous Lake is this named local site, not every earlier lake or Camelot’s sword water. No confrontation occurs until the midnight sortie arrives.'],
  ['Mark and Andred prepare the midnight sortie','direct',[
    p('mark','Clears the chamber to confidants, arms in black and rides out secretly at midnight.','at a privy postern they two issued out','morris-perilous-lake-approach'),
    p('andred-tristram-cousin','Arms at the king’s order and accompanies the covert sortie.','his nephew Sir Andred','morris-perilous-lake-approach'),
    g('mark-andred-midnight-varlets','Rides with the two armed principals.','their varlets with them','morris-perilous-lake-approach'),
  ],'The king’s black horse and gear conceal affiliation; they are not a resurrected earlier Black Knight. The dismissed barons and unspecified remaining confidants are not all certified riders. Varlets are persons, not gear.'],
  ['Kay’s horse falls in the moonlit joust','direct',[
    p('kay','Challenges first and is badly bruised in his smaller horse’s fall.','bruised him full sore','morris-perilous-lake-joust-field'),
    p('mark','Answers the first course on his larger mount.','King Mark rode against him','morris-perilous-lake-joust-field'),
    ['kay-morris-lake-fallen-horse','animal','Falls beneath its rider, with no explicit death.','morris-perilous-lake-joust-field','Sir Kay’s horse fell down'],
    p('gaheris','Witnesses his fellow’s fall before avenging it.','Sir Kay espied them first','morris-perilous-lake-wood'),
    p('andred-tristram-cousin','Stays with the covert party before his own course.',{from:'Mark and Andred prepare the midnight sortie',text:'at a privy postern they two issued out',reason:'The first joust directly intercepts the two riders arriving together at the lake.'},'morris-perilous-lake-joust-field'),
    g('mark-andred-midnight-varlets','Remains with the covert riders at the meeting.',{from:'Mark and Andred prepare the midnight sortie',text:'their varlets with them',reason:'The arrived entourage has no narrated departure before the immediate courses.'},'morris-perilous-lake-joust-field'),
  ],'Moonlight explains visibility, not daytime. The horse is smaller and falls but is not stated dead. Kay does not yet know the anonymous black rider is Mark.'],
  ['Gaheris unhorses Mark and Andred','direct',[
    p('gaheris','Avenges Kay with successive throws of both covert opponents.','smote him from his horse quite','morris-perilous-lake-joust-field'),
    p('mark','Reluctantly answers and is unhorsed.','he fell down','morris-perilous-lake-joust-field'),
    p('andred-tristram-cousin','Falls helm-first and nearly breaks his neck.','nigh had broken his neck','morris-perilous-lake-joust-field'),
    p('kay','Remains injured after his own fall.',{from:'Kay’s horse falls in the moonlit joust',text:'bruised him full sore',reason:'The two avenging courses immediately follow his fall, and Gaheris next helps him rise.'},'morris-perilous-lake-joust-field'),
  ],'Almost breaking the neck is not an actual fatal fracture. Both opponents live to surrender or be spared. The varlets’ conduct and exact position during this phase are not further described.'],
  ['The victors demand their opponents’ names','direct',[
    p('gaheris','Dismounts, helps Kay up and demands surrender and identities.','gat up Sir Kay','morris-perilous-lake-joust-field'),
    p('kay','Gets up and joins the demand under threat of death.','they yode both on foot','morris-perilous-lake-joust-field'),
    ...[['mark','Faces the naming demand after being thrown.'],['andred-tristram-cousin','Must answer despite pain from his heavy fall.']].map(([id,state])=>p(id,state,'tell their names outher they should die','morris-perilous-lake-joust-field')),
  ],'The victors are now on foot. The threat is not yet a completed killing, and no name has been disclosed before the answer.'],
  ['Andred discloses the king’s identity','direct',[
    p('andred-tristram-cousin','Names Mark and himself painfully to warn the victors.','I am Sir Andred, his cousin','morris-perilous-lake-joust-field'),
    p('mark','Is revealed as the disguised royal opponent.','King Mark of Cornwall','morris-perilous-lake-joust-field'),
    p('gaheris','Condemns both men for treachery concealed by hospitality.','under the feigned cheer','morris-perilous-lake-joust-field'),
    p('kay','Hears the disclosure beside his fellow.',{from:'The victors demand their opponents’ names',text:'they yode both on foot',reason:'Andred’s answer directly responds to the joint demand with both victors still present.'},'morris-perilous-lake-joust-field'),
  ],'Cousin and nephew are the printed changing kinship descriptions, not two Andreds. Gaheris’s condemnation does not itself execute either defeated man.'],
  ['The king pleads and the sword fight resumes','direct',[
    p('mark','Pleads for life as an anointed king and defends against the renewed attack.','Save my life','morris-perilous-lake-joust-field'),
    p('gaheris','Rejects royal status as excuse and strikes at Mark.','lashed at King Mark','morris-perilous-lake-joust-field'),
    p('kay','Attacks Andred in parallel.','Sir Kay lashed at Sir Andred','morris-perilous-lake-joust-field'),
    p('andred-tristram-cousin','Faces Kay’s sword after the confession.','at Sir Andred','morris-perilous-lake-joust-field'),
  ],'The pronoun in covered-him-with-shield is compressed; no extra defender is invented. The renewed attack remains nonfatal in the subsequent surrender and mercy.'],
  ['Mark yields and swears his promises','direct',[
    p('mark','Yields, kneels and swears not to oppose errant knights and to be Tristram’s friend if he returns.','his oath upon the cross of the sword','morris-perilous-lake-joust-field'),
    p('gaheris','Receives the submission and promises that spare the king.','yielded him unto Sir Gaheris','morris-perilous-lake-joust-field'),
    ...[['kay','Continues the parallel confrontation with Andred until stopped next.'],['andred-tristram-cousin','Remains engaged with Kay while the king surrenders.']].map(([id,state])=>p(id,state,{from:'The king pleads and the sword fight resumes',text:'Sir Kay lashed at Sir Andred',reason:'The king’s yielding occurs during the same simultaneous pair of fights, with Andred found down immediately afterward.'},'morris-perilous-lake-joust-field')),
  ],'The king is alive and makes actual oaths; keeping them is future behaviour, not a permanent trustworthy state inferred now. Tristram is absent and not thereby physically recalled from exile.'],
  ['Gaheris persuades Kay to spare Andred','direct',[
    p('kay','Wants to kill the fallen enemy but relents at Gaheris’s request.','Sir Kay let him go','morris-perilous-lake-joust-field'),
    p('andred-tristram-cousin','Lies on the ground and is spared rather than killed.','Sir Andred was on the earth','morris-perilous-lake-joust-field'),
    p('gaheris','Asks for corresponding mercy after sparing the king.','sythen I have given the king his life','morris-perilous-lake-joust-field'),
    p('mark','Remains alive at the paired acts of mercy.',{from:'Mark yields and swears his promises',text:'his oath upon the cross of the sword',reason:'The appeal for Andred’s life directly follows the king’s surrender before the victors depart.'},'morris-perilous-lake-joust-field'),
  ],'Kay’s allegations about Andred’s role in exile are his explanation of the desired vengeance, not a new reported execution. Both spared enemies survive.'],
  ['Rest with Dinas and return to Logris','summary',[
    p('kay','Rests with Dinas and later rides back to Logris.','soon after they rode unto the realm of Logris','kay-gaheris-logris-return-road'),
    p('gaheris','Shares the friendly lodging and return.','Sir Kay and Sir Gaheris rode','kay-gaheris-logris-return-road'),
    p('dinas-seneschal','Receives the two victors as Tristram’s reputed friend.','unto Dinas, the Seneschal','dinas-kay-gaheris-rest-lodging'),
  ],'Rest is not a separately explicit full cure of Kay’s bruising. The host does not become a search-party rider automatically.'],
  ['The adventures reported to Launcelot','direct',[
    p('kay','Meets Launcelot, reports the Cornwall events and says he heard nothing of Tristram’s whereabouts.','Sir Kay and Sir Gaheris answered','launcelot-kay-gaheris-bragwaine-quest-meeting'),
    p('gaheris','Shares the account of the lake and treacherous king.','word by word of their adventure','launcelot-kay-gaheris-bragwaine-quest-meeting'),
    p('launcelot','Asks for news and responds with the flesh-and-bone proverb.','Sir Launcelot smiled','launcelot-kay-gaheris-bragwaine-quest-meeting'),
    p('bragwaine','Travels with Launcelot to aid the ongoing search.','always had Dame Bragwaine with him','launcelot-kay-gaheris-bragwaine-quest-meeting'),
  ],'No-news concerns the lost knight’s location, not denial of the earlier tournament story heard at court. The proverb is Launcelot’s reaction to Mark, not a biological diagnosis. Tristram is still captive elsewhere.'],
]},{book:9,chapter:39,scenes:[
  ['Dinas’ paramour leaves with his two brachets','direct',[
    p('dinas-seneschal','Goes hunting while his lover escapes the castle.','Sir Dinas went out on hunting','dinas-paramour-hunting-grounds'),
    p('dinas-leaving-paramour','Lowers herself by a towel and takes two dogs to the knight she prefers.','she yede to the knight that she loved','dinas-paramour-rival-refuge'),
    p('dinas-paramour-rival-knight','Receives the woman he loves in return.','and he her again','dinas-paramour-rival-refuge'),
    ['dinas-two-brachets','animal','Is taken away with the departing woman.','dinas-paramour-rival-refuge','two brachets'],
  ],'The two dogs are distinct from Isoud’s French-princess brachet. The woman is a paramour, not explicitly a wife. The departure is voluntary in the source; no abductor is invented.'],
  ['Dinas pursues and unhorses the rival','direct',[
    p('dinas-seneschal','Returns, misses lover and dogs and pursues, angrier over the dogs, then throws the rival.','wrother for his brachets','dinas-paramour-rival-joust-road'),
    p('dinas-paramour-rival-knight','Falls with an actual broken leg and arm.','brake his leg and his arm','dinas-paramour-rival-joust-road'),
    p('dinas-leaving-paramour','Is present with the rider Dinas overtakes.','the knight that had his paramour','dinas-paramour-rival-joust-road'),
    ['dinas-two-brachets','animal','Remains with the overtaken party until recovered next.','dinas-paramour-rival-joust-road','his paramour and his brachets'],
  ],'These are actual fractures rather than near breaks, but no death. No particular side, lasting recovery outcome or unnamed later battle is supplied.'],
  ['Dinas refuses reconciliation and takes the dogs','direct',[
    p('dinas-leaving-paramour','Asks mercy and promises renewed love.','she would love him better','dinas-paramour-rival-joust-road'),
    p('dinas-seneschal','Refuses renewed trust, takes the dogs and returns to his castle.','rode to his castle','dinas-paramour-castle'),
    ['dinas-two-brachets','animal','Is recovered by Dinas and carried home.','dinas-paramour-castle','took his brachets with him'],
    p('dinas-paramour-rival-knight','Remains injured at the concluded confrontation.',{from:'Dinas pursues and unhorses the rival',text:'brake his leg and his arm',reason:'The woman’s plea immediately follows his disabling fall, without transport or departure of the injured man.'},'dinas-paramour-rival-joust-road'),
  ],'Refusing the woman does not kill her or compel her to return. The recovered dogs have a real custody change, whereas the rival’s fractures remain unhealed in the narrated ending.'],
  ['Bragwaine departs and the search turns to Surleuse','summary',[
    p('bragwaine','Takes leave to go toward Cornwall.','her leave to go into Cornwall',null),
    p('launcelot','Continues the search with Kay and Gaheris in Surleuse.','rode to seek Sir Tristram','surleuse-launcelot-kay-gaheris-search'),
    p('kay','Joins the three-person regional search.','Sir Launcelot, Sir Kay, and Sir Gaheris','surleuse-launcelot-kay-gaheris-search'),
    p('gaheris','Travels with the two fellows after Bragwaine leaves.','in the country of Surleuse','surleuse-launcelot-kay-gaheris-search'),
  ],'The original ten-knight quest is not replaced by a claim these are the only searchers. The three prisoners’ location is narrator knowledge, not information already received by the searching party.'],
  ['Dinadan names Tristram to Palomides in prison','direct',[
    p('palamides','Brawls about the absent-in-his-knowledge rival, then is abashed by the disclosure.','Palomides abashed and said little','darras-strong-prison'),
    p('dinadan','Identifies the fellow prisoner as Tristram and challenges the boaster to act.','this same is Sir Tristram at a word','darras-strong-prison'),
    p('tristram','Is revealed as the shared captive’s concealed rival.','this same is Sir Tristram','darras-strong-prison'),
  ],'This explicit fresh revelation conflicts with the earlier narrated named reproaches and comfort. Preserve the source knowledge problem rather than inventing amnesia or an additional unnamed prisoner. Wolf and sheep are metaphor, not animals in the cell.'],
  ['Tristram refuses a quarrel under captivity','direct',[
    p('tristram','Declines combat because the captor’s control matters more than the rival’s threat.','I dread the lord of this place','darras-strong-prison'),
    p('palamides','Accepts peace rather than making the old threats good.','so they peaced themself','darras-strong-prison'),
    p('dinadan','Remains after revealing the identity.',{from:'Dinadan names Tristram to Palomides in prison',text:'this same is Sir Tristram at a word',reason:'The refusal directly answers the revelation and challenge before any prisoner is removed.'},'darras-strong-prison'),
  ],'No duel, sword supply or permanent proof of cowardice follows the prison taunt. Their shared vulnerability explains restraint. Darras is absent from this conversation.'],
  ['The assurance that their lives are safe','direct',[
    p('darras-prison-life-assuring-maiden','Enters and reports the lord’s assurance that their lives are safe.','ye are sure of your lives','darras-strong-prison'),
    ...[['tristram','Is relieved at the reported reprieve.'],['palamides','Shares the three prisoners’ relief.'],['dinadan','Hears their fear of imminent death countered.']].map(([id,state])=>p(id,state,'glad all three','darras-strong-prison')),
  ],'This is assurance against killing, not physical release or a cure. The maiden’s identity is not automatically the earlier sons-death reporter, visiting messenger or another named attendant.'],
  ['Tristram’s illness and his companions’ grief','direct',[
    p('tristram','Becomes severely ill and fears death again.','he weened to have died','darras-strong-prison'),
    p('dinadan','Weeps over the fellow prisoner’s deterioration.','Sir Dinadan wept','darras-strong-prison'),
    p('palamides','Joins the grief for the sick man.','so did Sir Palomides','darras-strong-prison'),
  ],'The illness follows a similar earlier severe-sickness account without clear recovery between; retain the repetition, not an invented complete cure and new disease. Fear of death is not an actual death.'],
  ['The illness reported to Darras','direct',[
    p('darras-prison-illness-reporting-maiden','Finds the mourning prisoners, then reports the sick champion to the lord.','she went unto Sir Darras','darras-old-knight-manor'),
    p('darras','Rejects allowing a guest to die under his prison care.','I should suffer them to die within my prison','darras-old-knight-manor'),
  ],'The report and response leave the patients in their cell, not all gathered in the audience yet. This maiden may overlap the immediately previous reassuring woman, but the text does not explicitly identify her. No distinct new permanent person is asserted beyond the role.'],
  ['The prisoners brought before Darras','direct',[
    p('darras','Orders the guests brought and regrets the noble knight’s illness despite his sons’ deaths.','fetch that knight and his fellows afore me','darras-old-knight-manor-audience'),
    p('darras-prison-illness-reporting-maiden','Receives and executes the summons to the guests.','to the damosel','darras-old-knight-manor-audience'),
    p('tristram','Is brought ill before the host-captor.','Sir Tristram brought afore him','darras-old-knight-manor-audience'),
    ...[['palamides','Is summoned with his sick fellow for the release discussion.'],['dinadan','Shares the summoned prisoner company.']].map(([id,state])=>p(id,state,'that knight and his fellows','darras-old-knight-manor-audience')),
  ],'The order and brought-before sequence are compressed but expressly concern the three fellows, not a new trial with the forty kinsmen. Darras’s account of three dead sons retains the conflict with their earlier all-five return.'],
  ['The release terms and preserved equipment','direct',[
    p('darras','Offers freedom with preserved horses and gear for a name and friendship to the two surviving sons.','your harness and horses have been fair and clean kept','darras-old-knight-manor-audience'),
    p('tristram','Receives the proposed terms of release.','that thou tell me thy name','darras-old-knight-manor-audience'),
    ...[['palamides','Is included in the offered freedom and recovered equipment.'],['dinadan','Shares the release offer for the three fellows.']].map(([id,state])=>p(id,state,'thou go and thy fellows','darras-old-knight-manor-audience')),
  ],'The two surviving sons are absent beneficiaries; their earlier serious injuries are not proved healed. The preserved horses remain actual property rather than new mounts donated after deaths. The condition must be answered next before full departure.'],
  ['Tristram identifies himself and promises friendship','direct',[
    p('tristram','Gives his identity, defends the tournament deaths as fair combat and pledges service.','my name is Sir Tristram de Liones','darras-old-knight-manor-audience'),
    p('darras','Accepts the combat explanation and requests friendship for himself and his sons.','all that ye did was by force of knighthood','darras-old-knight-manor-audience'),
    ...[['palamides','Stays through acceptance of the release terms.'],['dinadan','Remains beside the named champion at the agreement.']].map(([id,state])=>p(id,state,{from:'The release terms and preserved equipment',text:'thou go and thy fellows',reason:'The identity and friendship answer immediately complete the proposed three-prisoner release without any companion departure.'},'darras-old-knight-manor-audience')),
  ],'The claim Cornwall-born differs from the earlier explicit Liones birth and remains a source identity/geography tension. Fair-combat explanation and Darras’s acceptance do not remove the earlier contradictory five sons’ homecoming. The self-defence moral assessment belongs to these speakers.'],
  ['Recovery and departure at the crossroads','summary',[
    p('tristram','Rests until recovered, then rides with the fellows and proposes separate routes at the cross.','when he was big and strong',null),
    p('palamides','Leaves with the recovered fellow and reaches the proposed route division.','rode together till they came to a cross way',null),
    p('dinadan','Travels with the two others at the end of captivity.','every knight took their horses',null),
  ],'The recovery is explicit before departure; no exact length or named medical cure is given. The prior deep wound and prison sickness are not left as a dead state. The cut closes with a planned split, without supplying three exact destinations or calling Dinadan dead from the thigh wound.'],
]},{book:9,chapter:40,scenes:[
  ['Dinadan hears the captive lady’s complaint','direct',[
    p('dinadan','Finds a grieving lady and offers to defend her against Breuse.','Let him come','dinadan-breuse-captive-lady-well'),
    p('breuse-five-day-captive-lady','Reports her brother’s murder and five days of captivity with a man she hates.','he hath kept me at his own will','dinadan-breuse-captive-lady-well'),
  ],'The brother is an absent reported dead victim, not a corpse in this scene. Breuse has not yet arrived. Captivity at his will is coercion, not consent to a relationship. No automatic identity merge with his previous pursued women is supported.'],
  ['Breuse wounded and flees','direct',[
    p('breuse-saunce-pite','Arrives angrily, is pierced through the shoulder and escapes before the opponent turns.','Sir Breuse was gone and fled',null),
    p('dinadan','Meets the attacker and inflicts a serious shoulder wound.','a grievous wound','dinadan-breuse-captive-lady-well'),
    p('breuse-five-day-captive-lady','Is present as the person Dinadan defends.','a knight with his lady','dinadan-breuse-captive-lady-well'),
  ],'Breuse’s possessive phrase does not make the captive his consenting partner. The wounded fugitive is alive, not slain or captured. Both strike hard but no specific new Dinadan wound is stated.'],
  ['The lady brought to her uncle’s castle','direct',[
    p('dinadan','Escorts the woman four miles to safety and then rides onward.','rode his way upon his adventure',null),
    p('breuse-five-day-captive-lady','Reaches a welcoming castle ruled by her uncle.','she was welcome','dinadan-rescued-lady-uncle-castle'),
    p('dinadan-rescued-lady-uncle','Receives his niece in the castle he rules.','the lord of that castle was her uncle','dinadan-rescued-lady-uncle-castle'),
  ],'The welcoming reception implies the host relationship but supplies no name. This is not automatically Darras’s manor or one of the many other anonymous castles. The rescue restores safety without killing the injured pursuer.'],
  ['Tristram lodged at Morgan’s castle','direct',[
    p('tristram','Asks lodging and receives good hospitality for the night.','good cheer all that night','morgan-tristram-shield-castle'),
    p('morgan','Is resident in the castle receiving the guest.','wherein was Queen Morgan le Fay','morgan-tristram-shield-castle'),
  ],'The narrator changes strands from Dinadan. This is not an uninterrupted shared adventure, and the castle is not forced identical to the earlier thirty-knight ambush castle without a supported canonical place decision.'],
  ['Morgan declares him a prisoner','direct',[
    p('morgan','Bars departure until the guest’s identity and origin are known.','ye are here as a prisoner','morgan-tristram-shield-castle'),
    p('tristram','Protests renewed confinement after the recent imprisonment.','I was but late a prisoner','morgan-tristram-shield-castle'),
  ],'The apparently generous lodging turns into coercive custody. His true name has not yet been disclosed to Morgan in this reception, despite narrator identification. No new wound or chaining is supplied.'],
  ['The jealous paramour watches','summary',[
    p('morgan','Seats Tristram beside her and repeatedly studies him.','set Sir Tristram on her own side','morgan-tristram-shield-castle-table'),
    p('tristram','Sits as the favoured guest while still under the identity condition.','Sir Tristram','morgan-tristram-shield-castle-table'),
    p('hemison','Sits opposite, grows jealous and restrains a wish to attack with a sword.','he left it for shame','morgan-tristram-shield-castle-table'),
  ],'The paramour is named Hemison next chapter. His intended sudden attack is not performed here, and Morgan’s regard does not establish Tristram reciprocates a sexual attachment.'],
  ['Tristram names himself for the promise of release','direct',[
    p('morgan','Promises departure at will if the name is supplied.','I shall suffer you to depart','morgan-tristram-shield-castle-table'),
    p('tristram','Gives his real name under the release agreement.','my name is Sir Tristram de Liones','morgan-tristram-shield-castle-table'),
    p('hemison','Remains at the seating arrangement during the identity condition.',{from:'The jealous paramour watches',text:'he left it for shame',reason:'The queen’s question follows the same seating and scrutiny without a departure by the jealous knight.'},'morgan-tristram-shield-castle-table'),
  ],'The queen learns the explicit name now. Hemison’s later denial that this can be Tristram creates a knowledge tension if he hears this exchange; the source does not narrate a private aside or dismissal to resolve it.'],
  ['Morgan requires the shield at the Hard Rock tournament','direct',[
    p('morgan','Holds to the release promise but asks him to bear her shield at Arthur’s Hard Rock tournament.','I will hold it','morgan-tristram-shield-castle-table'),
    p('tristram','Asks to see the shield before accepting.','let me see the shield','morgan-tristram-shield-castle-table'),
    p('hemison','Stays during the terms of departure.',{from:'Tristram names himself for the promise of release',text:'my name is Sir Tristram de Liones',reason:'The queen immediately answers the disclosed name with shield terms at the same meeting.'},'morgan-tristram-shield-castle-table'),
  ],'The Hard Rock tournament is a new announced event, not the Castle of Maidens repeated. Praise of earlier deeds is report, and the new shield is not yet physically delivered until shown next.'],
  ['The gold shield with the painted king and queen','direct',[
    p('tristram','Inspects the brought shield and asks the imagery’s meaning.','what signifieth this king and this queen','morgan-tristram-shield-castle-table'),
    p('morgan','Presents the designed shield to the guest.','Then the shield was brought forth','morgan-tristram-shield-castle-table'),
    p('hemison','Remains at the shield presentation.',{from:'Morgan requires the shield at the Hard Rock tournament',text:'let me see the shield',reason:'The requested object is brought directly into the same release discussion without dismissal of the seated paramour.'},'morgan-tristram-shield-castle-table'),
  ],'The painted king, queen and standing knight are images, not three extra embodied people. The awkward standing-upon-both-heads description remains visual symbolism, not an actual assault at this table. No named bearer is supplied by the passive presentation.'],
  ['Morgan gives a partial explanation','direct',[
    p('morgan','Identifies Arthur and Guenever in the image but withholds the dominant knight’s name.','That shall ye not wit as at this time','morgan-tristram-shield-castle-table'),
    p('tristram','Asks who the depicted knight is without receiving the answer.','Who is that knight','morgan-tristram-shield-castle-table'),
    p('hemison','Stays during the partial explanation.',{from:'The gold shield with the painted king and queen',text:'what signifieth this king and this queen',reason:'The queen’s answer directly continues the same inspection in the established seating.'},'morgan-tristram-shield-castle-table'),
  ],'Bondage and servage describe Morgan’s symbolism, not real current captivity of the royal couple by a knight at this castle. Tristram does not know the Launcelot target yet.'],
  ['The narrator explains the concealed accusation','commentary',[],
    'The narrator supplies Morgan’s rejected desire for Launcelot and her intent to expose the suspected Guenever relationship. This is explanation of the shield plot, not a witnessed present confession by Launcelot, Arthur’s discovery already completed or Tristram learning what was withheld.'],
  ['Tristram accepts the shield without knowing its target','direct',[
    p('tristram','Takes the shield and promises to carry it to the Hard Rock without knowing it targets Launcelot.','Sir Tristram took that shield','morgan-tristram-shield-castle-table'),
    p('morgan','Receives the promised service and transfers the shield.','promised her to bear it','morgan-tristram-shield-castle-table'),
    p('hemison','Remains in the same completed shield discussion.','promised her to bear it','morgan-tristram-shield-castle-table'),
  ],'The narrator’s explanatory inset does not move the assembled company. Tristram’s later knowledge is explicitly anticipatory, not a current reveal that would make acceptance a knowing attack on Launcelot. The shield custody now actually passes.'],
]},{book:9,chapter:41,scenes:[
  ['Tristram departs with Morgan’s shield','direct',[
    p('tristram','Takes leave and carries the new shield away.','took the shield with him',null),
    p('morgan','Receives the guest’s farewell.','leave of the queen','morgan-tristram-shield-castle'),
  ],'He leaves alive under the agreed condition. The shield is a separate object from the plain black tournament shield, with the latter’s present storage not specified.'],
  ['Hemison proposes pursuit despite Morgan’s warning','direct',[
    p('hemison','Is named, dismisses the departing rider as incapable and insists on pursuit.','his name was Sir Hemison','morgan-tristram-shield-castle'),
    p('morgan','Warns her lover the rider may be Tristram and fears his return.','What an that be he','morgan-tristram-shield-castle'),
  ],'The lover’s belief Tristram is with Isoud conflicts with his apparent prior attendance at the explicit name disclosure. Preserve the source knowledge tension rather than add a private unheard confession. Morgan’s warning is not consent from Tristram to a new fight.'],
  ['Hemison overtakes Tristram','direct',[
    p('hemison','Rides furiously after the departing guest and calls for a joust.','Sir knight, keep thee from me','hemison-tristram-pursuit-road'),
    p('tristram','Hears the fast rider, turns and sees the challenge.','he returned about','hemison-tristram-pursuit-road'),
  ],'As if chased with knights is a speed comparison, not an actual pursuing army. Morgan remains at the castle. No attendant is explicitly named in the pursuit until the next chapter’s rescue.'],
  ['Hemison mortally wounded in the charge','direct',[
    p('hemison','Breaks or bruises his spear without penetrating Tristram’s good armour and is pierced through the body.','bare him through the body','hemison-tristram-pursuit-road'),
    p('tristram','Receives no injury from the opposing blow and throws the challenger with a body-piercing thrust.','he might not hurt him','hemison-tristram-pursuit-road'),
  ],'The title’s mortal wound is confirmed by later death, not an instant death here: Hemison speaks to his varlet next chapter. The horse is not stated killed.'],
  ['Tristram leaves the dying opponent and finds lodging','direct',[
    p('tristram','Refrains from a further sword attack on seeing the blood loss and rides to lodge with an old knight.','there Sir Tristram lodged','hemison-aftermath-old-knight-manor'),
    p('hemison','Is left bleeding heavily and seemingly dying.','likely to die','hemison-tristram-pursuit-road'),
    p('hemison-aftermath-old-knight-host','Receives the traveller at a fair manor.','to an old knight','hemison-aftermath-old-knight-manor'),
  ],'The dying opponent is not yet a corpse, and the new old host is not automatically Darras, Pellounes or another prior elderly knight. The source supplies no new theft or ownership transfer of Hemison’s equipment.'],
]},{book:9,chapter:42,scenes:[
  ['Hemison’s varlet finds life remaining','direct',[
    p('hemison','Confirms he is barely alive and asks to be supported back to Morgan.','There is in me life','hemison-tristram-pursuit-road'),
    p('hemison-return-helping-varlet','Dismounts, opens the helm and helps his wounded lord mount.','his varlet alit','hemison-tristram-pursuit-road'),
  ],'The explicit living speech prevents placing his death at the prior course. The varlet was not named during the pursuit, and his current assistance does not retroactively create an armed second opponent.'],
  ['Hemison dies on returning to Morgan','direct',[
    p('hemison-return-helping-varlet','Brings the dying knight painfully back to the castle.','his varlet brought him to the castle','morgan-tristram-shield-castle'),
    ['hemison','body','Falls dead on reaching the castle.','morgan-tristram-shield-castle','Sir Hemison fell down dead'],
  ],'This is the actual time and place of death. No final spoken conversation with Morgan is supplied despite his prior wish for one.'],
  ['The burial and the tomb inscription','summary',[
    p('morgan','Sees the corpse, grieves, orders burial and writes Tristram’s responsibility on the tomb.','Here lieth Sir Hemison','hemison-morgan-castle-tomb'),
    ['hemison','body','Is stripped to the shirt and buried under the named inscription.','hemison-morgan-castle-tomb','put into a tomb'],
  ],'The passive preparation does not identify named undertakers. The inscription records the source killing without implying Tristram physically attends the burial or that Morgan watched the fatal course.'],
  ['The host recalls Ector’s visit','direct',[
    p('tristram','Asks his host about recently passing adventurous knights.','asked the knight his host','hemison-aftermath-old-knight-manor'),
    p('hemison-aftermath-old-knight-host','Reports Ector and a maiden lodged the previous night.','the last night here lodged with me Ector de Maris','hemison-aftermath-old-knight-manor'),
  ],'Ector and his unnamed companion are absent reported guests, not a fresh arrival at the table. Her praise of him is reported opinion.'],
  ['The conversation on the knights’ prowess','direct',[
    p('tristram','Ranks renowned knights and argues for Gaheris over Gawaine.','I felt Sir Gaheris for the better knight','hemison-aftermath-old-knight-manor'),
    p('hemison-aftermath-old-knight-host','Disagrees by preferring Gawaine.','Sir Gawaine is a better knight','hemison-aftermath-old-knight-manor'),
  ],'The four-better introduction is followed by a longer list including Gaheris, and own-blood wording is not a licence to invent false kinship. These are subjective reputations rather than present duels or a definitive ranked power system. All named comparative knights are absent.'],
  ['Tristram conceals his identity from his host','direct',[
    p('hemison-aftermath-old-knight-host','Asks why Tristram was omitted from the ranking and praises him.','Why name ye not Sir Tristram','hemison-aftermath-old-knight-manor'),
    p('tristram','Pretends not to know himself and continues the talk before resting.','I know not Sir Tristram','hemison-aftermath-old-knight-manor'),
  ],'This is deliberate concealment, not literal amnesia after the former forest recovery. The host’s lack of recognition persists despite praising the named absent-in-his-knowledge man.'],
  ['The arrival at Roche Dure’s five hundred tents','direct',[
    p('tristram','Leaves the host next morning and reaches Roche Dure’s tournament tents.','he saw five hundred tents','hard-rock-roche-dure-tournament-approach'),
    p('hemison-aftermath-old-knight-host','Receives the departing guest’s leave.','took his leave of his host','hemison-aftermath-old-knight-manor'),
  ],'Roche Dure corresponds to the announced Hard Rock venue through this continuous shield mission. Five hundred tents are not proof of precisely five hundred knights or a specified population per tent.'],
]},{book:9,chapter:43,scenes:[
  ['The tournament at the Hard Rock','direct',[
    p('scots-king-hard-rock-role','Opposes Arthur’s knights in the opening field.','the King of Scots','hard-rock-tournament-field'),
    p('ireland-king-hard-rock-role','Fights on the same opposing side as the Scottish ruler.','the King of Ireland','hard-rock-tournament-field'),
    g('arthur-hard-rock-tournament-knights','Contests the two kings’ party.','King Arthur’s knights','hard-rock-tournament-field'),
    p('tristram','Enters and throws many competitors while carrying Morgan’s shield.','Sir Tristram and did marvellous deeds','hard-rock-tournament-field'),
  ],'The two unqualified royal titles do not by themselves settle personal identity with every prior Irish or Scottish king. Many falls are not an exact death count. The painted shield is the one taken from Morgan.'],
  ['Arthur and Guenever see the painted shield','direct',[
    p('arthur','Wonders at the intended meaning of the displayed shield.','he marvelled greatly','hard-rock-royal-observation-chamber'),
    p('guenever','Understands the threatening implication and is distressed.','Queen Guenever deemed as it was','hard-rock-royal-observation-chamber'),
    p('tristram','Competes conspicuously before the royal observers with the painted shield.','afore King Arthur with that shield','hard-rock-tournament-field'),
  ],'The royal observation chamber is made explicit by the next messenger scene; the rider remains physically in the field. Arthur’s uncertainty and Guenever’s private inference are distinct knowledge states. The paintings are not embodied captives.'],
  ['Morgan’s messenger declares the warning','direct',[
    p('morgan-hard-rock-warning-maiden','Speaks openly beside the king, calling the device a warning of royal dishonour.','a damosel of Queen Morgan in a chamber','hard-rock-royal-observation-chamber'),
    p('arthur','Hears the accusation directed at himself and his queen.','Sir King, wit ye well','hard-rock-royal-observation-chamber'),
    p('guenever','Remains beside the king as the intended shame is voiced.',{from:'Arthur and Guenever see the painted shield',text:'Queen Guenever deemed as it was',reason:'The messenger immediately responds to the king’s shield discussion before the queen’s private complaint to Ector.'},'hard-rock-royal-observation-chamber'),
  ],'The messenger’s accusation is not a proven confession by either intended target. Her role is not automatically identical to the coerced six-mile lure maiden. Morgan is an absent sender.'],
  ['The messenger disappears','direct',[
    p('morgan-hard-rock-warning-maiden','Slips away secretly to an unknown destination.','pyked her away privily',null),
    p('arthur','Becomes angry and asks the vanished visitor’s origin without obtaining it.','not one that knew her','hard-rock-royal-observation-chamber'),
    p('guenever','Stays during the immediate aftermath of the accusation.',{from:'Morgan’s messenger declares the warning',text:'Sir King, wit ye well',reason:'The departure and king’s questions directly follow the public warning in the same royal setting.'},'hard-rock-royal-observation-chamber'),
    g('hard-rock-royal-attendees-ignorant-of-maiden','Cannot identify or locate the departed messenger.','not one that knew her','hard-rock-royal-observation-chamber'),
  ],'Secretly slipping away is not proof of magical teleportation. The unknown identity among observers does not mean the narrator’s affiliation label is false.'],
  ['Guenever confides her fear to Ector','direct',[
    p('guenever','Privately identifies Morgan’s intent against herself and Launcelot and fears destruction.','made by Morgan le Fay in despite of me','hard-rock-guenever-ector-private-place'),
    p('ector-de-maris','Is called to receive the queen’s fearful confidence.','called to her Sir Ector de Maris','hard-rock-guenever-ector-private-place'),
  ],'The private exchange does not supply Arthur overhearing the named Launcelot accusation. The feared destruction is future danger, not death or a new actual injury to the queen.'],
  ['Arthur believes Tristram still in Brittany','direct',[
    p('arthur','Watches the unknown knight, excludes Launcelot and believes an erroneous Brittany report about Tristram.','it was told him that Sir Tristram was in Petit Britain','hard-rock-royal-observation-chamber'),
    p('tristram','Continues fighting under the strange shield while his identity remains unknown to the king.','did so marvellous deeds of arms','hard-rock-tournament-field'),
    p('guenever','Sees Arthur’s fixation on the shield and grows afraid.','All that espied the queen','hard-rock-royal-observation-chamber'),
  ],'The reported Brittany location is false for the present rider. Arthur’s inference that his searchers would otherwise have found him is an assumption, not a second real Tristram abroad. The unnamed informant is not certified physically present now.'],
  ['The opposing kings begin to withdraw','direct',[
    p('tristram','Keeps throwing opponents until their kings start to withdraw.','Sir Tristram smote down knights','hard-rock-tournament-field'),
    p('scots-king-hard-rock-role','Begins withdrawing his side.','the king of Scots','hard-rock-tournament-field'),
    p('ireland-king-hard-rock-role','Withdraws alongside the Scottish ruler.','the king of Ireland began to withdraw','hard-rock-tournament-field'),
    g('tristram-hard-rock-overthrown-opponents','Falls in the champion’s repeated courses.','unnethe no knight might withstand him','hard-rock-tournament-field'),
  ],'Beginning withdrawal does not declare both kings killed, captured or completely departed from the venue. The broad falls are not an invented numbered casualty roll.'],
  ['Arthur and Uwaine confront the shield bearer','direct',[
    p('arthur','Calls Uwaine to arm, approaches the champion and asks the shield’s source.','King Arthur and Sir Uwaine dressed them before Sir Tristram','hard-rock-arthur-uwaine-shield-encounter'),
    p('uwaine-morgan-son','Arms as Uwaine Blanche Mains and joins the king’s inquiry.','Sir Uwaine Le Blanche Mains','hard-rock-arthur-uwaine-shield-encounter'),
    p('tristram','Identifies Morgan as the shield giver without yet naming himself.','I had it of Queen Morgan le Fay','hard-rock-arthur-uwaine-shield-encounter'),
  ],'The earlier explicit Blanche Mains/Uriens-son alias supports the existing Uwaine key. His new healed condition follows the Black Cross care, not the dead les Avoutres identity. The inquiry concerns shield provenance; the protagonist has not disclosed his own name at the book boundary.'],
  ['The conclusion of the first Tristram book','commentary',[],
    'The colophon calls this the first Tristram book despite spanning earlier numbered books and announces the next. Preserve its source division without creating a physical scene, duplicating the manuscript or restarting Tristram’s life.'],
]}]
