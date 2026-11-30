// Hand-read battle dispositions. The helper only supplies a shared audit-place
// key; it does not infer participants or their states from string matches.
const scene = (title,cast,findings,place='bedegraine-battle') =>
  [title,cast.map(([identity,status,evidence])=>[identity,status,place,evidence]),findings]

export const presenceBedegraine = [
  {book:1,chapter:14,scenes:[
    scene('The pavilions overthrown',[
      ['arthur','Attacks the enemy pavilions with Ban and Bors.','King Arthur and King Ban and King Bors'],
      ['ban','Helps overthrow the northern army’s pavilions.','overthrow their pavilions'],
      ['bors-king','Joins the first assault before the enemy reaches open ground.','with their good and trusty knights'],
    ],'The eleven kings reach an open field and passage; ten thousand unnamed men die. No individual king is declared dead.'),
    scene('The hidden companies',[
      ['merlin','Orders Ban and Bors to hide ten thousand in a nearby wood before daylight.','said Merlin unto the three kings'],
      ['arthur','Receives the plan to display his remaining force before the passage.','dress your battle even afore them'],
      ['ban','Is assigned to the concealed reserve.','King Ban and King Bors'],
      ['bors-king','Is told to wait until Arthur has fought for a long time.','they stir not till ye and your knights have fought'],
    ],'The wood is a planned endpoint; this instruction is not yet the movement itself.','bedegraine-planning-place-unknown'),
    scene('The companies take their places',[
      ['arthur','Accepts Merlin’s plan and has it put into effect.','All the three kings'],
      ['ban','Takes his assigned concealed position.','it was done anon as Merlin had devised'],
      ['bors-king','Moves into the hidden reserve with Ban.','it was done anon as Merlin had devised'],
    ],'The shared place key denotes the disposition area, not one point: Ban and Bors finish in the wood while Arthur’s force remains exposed. Final map endpoints must use separate markers.','bedegraine-disposition-area'),
    scene('The passage at daylight',[], 'At dawn both hosts see each other and the northern army takes confidence. The source gives no new individually named action in this short panoramic span.','bedegraine-passage'),
    scene('Three thousand at the passage',[
      ['ulfius','Leads the attack through the passage with three thousand men.','to Ulfius and Brastias were delivered three thousand'],
      ['brastias','Assaults the defenders beside Ulfius.','they set on them fiercely in the passage'],
    ],'The dead are unnamed opponents; no three-thousand individual cast is invented.','bedegraine-passage'),
    scene('The northern counterstroke',[], 'The eleven kings see the small attacking force’s success and counterattack collectively. Their identities are the earlier oath roster; individual positions cannot be determined from this sentence.','bedegraine-passage'),
    scene('Ulfius on foot',[
      ['ulfius','Fights on foot after his horse is killed beneath him.','Ulfius'],
      ['eustace-cambenet','Presses the dismounted Ulfius.','Duke Eustace of Cambenet'],
      ['clariance-northumberland','Joins Eustace in putting Ulfius under pressure.','King Clariance of Northumberland'],
    ],'Ulfius is alive; his horse is dead. Eustace is the named Duke of Cambenet, not an additional ruler solely because his forename first appears here.'),
    scene('Brastias meets the duke',[
      ['brastias','Unhorses Eustace to relieve Ulfius.','he smote the duke with a spear'],
      ['eustace-cambenet','Falls with his horse under Brastias’ spear.','horse and man fell down'],
      ['ulfius','Receives Brastias’ intervention while on foot.','his fellow fared so withal'],
    ],'Eustace’s fall is not an explicit death. No replacement mount has yet been secured for Ulfius.'),
    scene('Clariance and Brastias',[
      ['clariance-northumberland','Turns on Brastias and falls stunned in the collision.','King Clariance and returned unto Brastias'],
      ['brastias','Is unhorsed and lies stunned with Clariance.','either smote other'],
    ],'Their horses suffer broken knees; neither knight dies. This Clariance is not Clariance de la Forest Savage.'),
    scene('Kay’s company arrives',[
      ['kay','Arrives with six unnamed fellows and fights vigorously.','Sir Kay the seneschal with six fellows'],
    ],'Seven riders including Kay are described here, unlike his five companions at the earlier tournament.'),
    scene('Griflet and Lucas unhorsed',[
      ['griflet','Is thrown down with his horse in the kings’ attack.','Griflet put to the earth'],
      ['lucan','Falls horse and man beside the threatened company.','Lucas the butler, horse and man'],
      ['brandegoris','Takes part in the attack that unhorses Griflet and Lucas.','by King Brandegoris'],
      ['idres','Joins Brandegoris and Agwisance in the assault.','King Idres'],
      ['agwisance','Presses the two fallen English knights with the other kings.','King Agwisance'],
    ],'The collective wording does not assign one particular attacker to each fall. Both victims survive.'),
    scene('A horse for Griflet',[
      ['kay','Unhorses Nentres and brings his horse to Griflet.','rode on King Nentres'],
      ['nentres','Loses his mount to Kay’s charge.','smote him down'],
      ['griflet','Mounts the horse Kay takes from Nentres.','horsed him again'],
    ],'The captured mount transfers to Griflet, not to Kay’s own inventory as an additional ridden horse.'),
    scene('Lot unhorsed',[
      ['kay','Uses the same spear to unhorse and badly wound Lot.','Sir Kay with the same spear'],
      ['lot','Falls and is severely hurt by Kay.','hurt him passing sore'],
    ],'Lot remains alive and receives a replacement horse in the next span.'),
    scene('Kay’s horse taken',[
      ['hundred-knights-king','Unhorses Kay and gives Kay’s mount to Lot.','ran unto Sir Kay and smote him down'],
      ['kay','Loses his horse under the counterattack.','took his horse'],
      ['lot','Receives Kay’s horse and gives thanks.','gave him King Lot'],
    ],'This is Kay’s ridden mount, distinct from the Nentres mount already passed to Griflet.'),
    scene('A horse from Pinel',[
      ['griflet','Unhorses Pinel and transfers the captured horse to Kay.','rode to Pinel'],
      ['pinel-early','Falls with his horse under Griflet’s spear.','Pinel, a good man of arms'],
      ['kay','Is remounted with the horse taken from Pinel.','gave him unto Sir Kay'],
      ['lucan','Is seen still on foot while Griflet seeks a mount for Kay.','Lucas the butler on foot'],
    ],'Pinel’s death is not stated. Identity with the later poisoner is not established solely by the shared name.'),
    scene('Nentres remounted',[
      ['lot','Unhorses Melot and gives his horse to Nentres.','ran unto Melot de la Roche'],
      ['melot-roche','Loses his mount in Lot’s charge.','smote him down, horse and man'],
      ['nentres','Receives Melot’s horse and remounts.','gave King Nentres the horse'],
    ],'Melot’s fall is not an explicit death. Do not substitute Meliot de Logris merely by resemblance.'),
    scene('Idres remounted',[
      ['hundred-knights-king','Takes Gwiniart’s horse to remount Idres.','ran unto Gwiniart de Bloi'],
      ['gwiniart-bloi','Is unhorsed and loses his mount.','smote him down, horse and man'],
      ['idres','Mounts the horse taken from Gwiniart.','gave King Idres the horse'],
    ],'Gwiniart/Gwinas spelling identity remains to be resolved against later appearances, not assumed from this handoff.'),
    scene('A horse for Eustace',[
      ['lot','Unhorses Clariance de la Forest Savage.','King Lot smote down Clariance'],
      ['clariance-forest','Falls and loses his horse to the opposing duke.','Clariance de la Forest Savage'],
      ['eustace-cambenet','Receives the mount taken for him by Lot.','gave the horse unto Duke Eustace'],
    ],'Clariance of the Forest is distinct from the Northumberland king, who fell earlier with Brastias.'),
    scene('The eleven regroup',[], 'The remounted eleven rulers gather and vow revenge for their losses. No individual speech or exact order of their regrouping is supplied.'),
    scene('Ector comes to Ulfius and Brastias',[
      ['ector-foster','Reaches the endangered dismounted pair.','came in Sir Ector'],
      ['ulfius','Is still on foot and in danger under the horses.','found Ulfius and Brastias on foot'],
      ['brastias','Remains dismounted and badly trampled when Ector arrives.','foul defoyled under horse-feet'],
    ],'Ector is later explicitly Kay’s father in this encounter sequence; do not merge him with Launcelot’s younger brother.'),
    scene('Arthur meets Cradelment',[
      ['arthur','Wounds Cradelment through the left side and gives his horse to Ulfius.','smote him through the left side'],
      ['cradelment','Falls with his horse under Arthur’s attack.','King Cradelment of North Wales'],
      ['ulfius','Receives the horse brought by Arthur and thanks him.','Have this horse, mine old friend'],
    ],'Cradelment remains alive to be remounted next. Relationship to the oath roster’s Cradelmas needs explicit alias review, not an invented death.'),
    scene('Ector’s horse taken',[
      ['hundred-knights-king','Unhorses Ector and gives his horse to Cradelment.','ran unto Sir Ector'],
      ['ector-foster','Falls and loses his mount.','Sir Kay'],
      ['cradelment','Is remounted on Ector’s horse.','gave the horse unto the king'],
    ],'The source expressly identifies Ector as Kay’s father here. The horse is a transferred individual mount, not a collective herd.'),
    scene('Arthur strikes at the borrowed horse',[
      ['arthur','Strikes Cradelment’s helmet and cuts down through the horse’s neck.','he was wroth and with his sword'],
      ['cradelment','Falls again when Arthur strikes the horse borrowed from Ector.','the king and the horse fell down'],
    ],'Neither Cradelment’s death nor the horse’s explicit death is stated in this clause, despite the grave blow. Do not remount Ector on this damaged horse.'),
    scene('A horse for Ector',[
      ['kay','Unhorses Morganore and takes the horse to his father.','Sir Kay came unto Sir Morganore'],
      ['morganore','Falls and loses his mount to Kay.','seneschal with the king of the hundred knights'],
      ['ector-foster','Receives the horse Kay brings him.','his father, Sir Ector'],
    ],'Morganore is introduced as a seneschal here; the later king title is a source difficulty, not automatic proof of another man.'),
    scene('A horse for Brastias',[
      ['ector-foster','Unhorses Lardans and takes the captured horse to Brastias.','Sir Ector ran unto a knight'],
      ['lardans','Falls with his horse in Ector’s attack.','hight Lardans'],
      ['brastias','Is supplied with a horse after his dismounted peril.','great need had of an horse'],
    ],'Ector keeps Morganore’s mount for his own ride while the newly taken Lardans horse goes to Brastias.'),
    scene('Lucas under the horses',[
      ['brastias','Cuts into the fourteen assailants to aid Lucas.','Brastias beheld Lucas the butler'],
      ['lucan','Lies badly hurt beneath the horses but is not dead.','lay like a dead man'],
      ['griflet','Struggles to rescue Lucas from the surrounding knights.','Griflet did marvellously for to rescue him'],
    ],'Brastias’ first blow penetrates a helmet to the teeth; the second severs an arm. Death counts must not be guessed for every disabling wound.'),
    scene('The third assailant',[
      ['brastias','Severs a third attacker’s shoulder and arm.','Then he went to the third'],
      ['lucan','Remains the endangered knight whom Brastias is relieving.',{from:'Lucas under the horses',text:'lay like a dead man',reason:'The third blow immediately continues the same rescue around the injured Lucas.'}],
      ['griflet','Keeps up the rescue while Brastias attacks a third assailant.',{from:'Lucas under the horses',text:'Griflet did marvellously for to rescue him',reason:'The rescue is uninterrupted across this single further blow.'}],
    ],'The third attacker loses a shoulder and arm; the text does not explicitly pronounce his death.', 'bedegraine-battle'),
    scene('A horse for Lucas',[
      ['griflet','Kills an opposing knight and takes his horse for Lucas.','head and helm went to the earth'],
      ['lucan','Is given a mount and urged to avenge his hurts.','led him unto Sir Lucas'],
      ['brastias','Remains at the rescue while Griflet secures a horse for Lucas.',{from:'The third assailant',text:'Then he went to the third',reason:'The next action is Griflet’s response to Brastias’ immediately continuing rescue.'}],
    ],'The slain knight is unnamed. Brastias’ aid continues as context but this handoff is Griflet’s direct action.'),
    scene('The earlier rescue recalled',[], 'A backward-looking explanation says Brastias had previously killed a knight and remounted Griflet. It is not a second new horse transfer after Lucas’ remount; do not advance custody twice.'),
  ]},
  {book:1,chapter:15,scenes:[
    scene('Lucas meets Agwisance',[
      ['lucan','Unhorses Agwisance with a short strong spear.','Lucas ran to him with a short spear'],
      ['agwisance','Falls with his horse under Lucas’ attack.','he gave him such a fall'],
    ],'Moris de la Roche is reported already killed by Agwisance. He is not a living participant in this encounter.'),
    scene('Lucas finds two knights on foot',[
      ['lucan','Kills two unnamed bachelors and uses their horses to remount two allies.','he slew two bachelors'],
      ['bloias-flandres','Receives a mount after being found on foot.','Bloias de La Flandres'],
      ['gwinas','Is remounted through Lucas’ intervention.','Sir Gwinas'],
    ],'The victims are explicitly slain, not merely unhorsed. Bloias/Bellias and Gwinas/Gwiniart variants require identity review; this ledger preserves the source-form identity keys provisionally.'),
    scene('By the water and wood',[
      ['arthur','Takes heart that his knights have horses again as fighting continues.','Arthur was glad that his knights were horsed again'],
    ],'The battle’s sound carries by water and wood; this does not supply a named river or a precise coordinate for every fighter.'),
    scene('The hidden force prepares',[
      ['ban','Prepares shield and harness in the concealed reserve.','King Ban and King Bors made them ready'],
      ['bors-king','Readies his company to join the battle.','dressed their shields and harness'],
    ],'The hidden force is not yet at the point of Lucas’ skirmish. Its knights’ eagerness is described collectively.','bedegraine-reserve-wood'),
    scene('The six kings opposed',[
      ['lucan','Holds the six kings in a hard melee with his allies.','Lucas, and Gwinas, and Briant'],
      ['gwinas','Fights beside Lucas against the six rulers.','Gwinas'],
      ['briant-early','Takes part in the close fighting against the confederates.','Briant'],
      ['bellias-flanders','Joins the company opposing the six kings.','Bellias of Flanders'],
      ['kay','Helps the four knights constrain the six kings.','help of Sir Kay'],
      ['griflet','Adds his strength to the attack on the royal opponents.','of Sir Griflet'],
      ['lot','Is pressed hard in the six-king group.','King Lot, King Nentres'],
      ['nentres','Fights among the kings facing Lucas’ company.','King Nentres'],
      ['brandegoris','Struggles with the other rulers to defend himself.','King Brandegoris'],
      ['idres','Remains in the six rulers’ engaged formation.','King Idres'],
      ['uriens','Opposes Lucas and his companions alongside five allied kings.','King Uriens'],
      ['agwisance','Continues fighting after his fall in Lucas’ charge.','King Agwisance'],
    ],'The passage names both Gwinas and Bellias distinctly from its earlier spellings. Final alias review must not create extra people or merge unrelated names without evidence.'),
    scene('Arthur presses the battle',[
      ['arthur','Kills twenty unnamed knights and wounds Lot in the shoulder.','slain twenty knights'],
      ['lot','Receives a severe shoulder wound and withdraws from that ground.','wounded King Lot sore on the shoulder'],
      ['kay','Fights with Arthur during the king’s renewed assault.','Sir Kay and Griflet did with King Arthur'],
      ['griflet','Supports Arthur’s great deeds in the renewed attack.','Griflet did with King Arthur'],
    ],'This shoulder injury is additional to Lot’s earlier severe spear fall. No death or permanent retreat of Lot is stated.'),
    scene('The other royal company',[
      ['ulfius','Joins Brastias and Ector in driving back five royal opponents.','Ulfius, and Brastias, and Sir Ector'],
      ['brastias','Presses the five rulers with his allied company.','encountered against the Duke Eustace'],
      ['ector-foster','Helps force the royal opponents from their ground.','made them to avoid the ground'],
      ['eustace-cambenet','Gives ground under the three knights’ attack.','Duke Eustace'],
      ['cradelment','Retires with the five opposed rulers.','King Cradelment'],
      ['clariance-northumberland','Yields ground after joining the royal company.','King Clariance of Northumberland'],
      ['king-carados','Is driven from the contested ground with the other kings.','King Carados'],
      ['hundred-knights-king','Withdraws under the allied knights’ pressure.','the king with the hundred knights'],
    ],'Cradelment is alive after the preceding wounded falls. The Northumberland king is alive after the collision with Brastias.'),
    scene('Lot’s counsel',[
      ['lot','Proposes a detached reserve of fifteen thousand while six kings hold the melee.','Then King Lot made great dole'],
      ['hundred-knights-king','Is selected for Lot’s five-ruler detachment.','let me have the king with the hundred knights'],
      ['agwisance','Is assigned to leave the main melee with Lot.','King Agwisance'],
      ['idres','Is named for the fifteen-thousand reserve.','King Idres'],
      ['eustace-cambenet','Is included as the Duke of Cambenet in Lot’s proposed five.','Duke of Cambenet'],
    ],'Lot addresses all ten other rulers; the remaining six are implied listeners but not individually described here. The division is a proposal until the following movement.'),
    scene('The two northern companies',[], 'The rulers put Lot’s plan into effect. Five take fifteen thousand aside and six keep twelve thousand engaged against Arthur; no named person changes allegiance or dies in this short deployment span.'),
    scene('Lionses and Phariance advance',[
      ['ban','Releases his ambush force into the battle.','brake the embushment of King Ban and King Bors'],
      ['bors-king','Commits the allied reserve after the northern division.','brake the embushment of King Ban and King Bors'],
      ['lionses','Leads the vanguard into contact with Idres.','Lyonses and Phariance had the vanguard'],
      ['phariance','Shares the first charge of the reserve’s vanguard.','they two knights met with King Idres'],
      ['idres','Faces the new vanguard and is near defeat.','King Idres was near at discomforture'],
    ],'Lyonses and Lionses are the spelling forms attached to the same vanguard companion in this narrative. The reserve leaders’ specific positions behind the vanguard are not supplied.'),
    scene('The vanguard pressed back',[
      ['agwisance','Counterattacks and endangers both vanguard commanders.','put Lionses and Phariance in point of death'],
      ['eustace-cambenet','Brings a large company to support Agwisance.','the Duke of Cambenet came on withal'],
      ['lionses','Is forced back but rescues himself and his company.','these two knights were in great danger'],
      ['phariance','Withdraws under pressure while continuing to fight his way clear.','they rescued themselves and their fellowship'],
    ],'Neither threatened knight dies. Their peril precedes Bors’s direct intervention.'),
    scene('Bors enters the battle',[
      ['bors-king','Advances rapidly after seeing his vanguard repelled.','When King Bors saw those knights put aback'],
    ],'The simile black as Inde describes the advancing fellowship, not an invented ethnic identity or evidence that the company is made of villains.'),
    scene('Lot recognizes Bors',[
      ['lot','Recognizes the advancing Bors and warns of mortal danger.','King Lot had espied King Bors'],
      ['hundred-knights-king','Asks Lot to identify the new royal opponent.','What is he?'],
    ],'Bors is seen at a distance, not conversing with Lot. The statement about Merlin’s advice is attributed to the knight in the dialogue, not a new physical appearance of Merlin.'),
    scene('Carados undertakes the encounter',[
      ['king-carados','Offers to meet Bors if the confederates will rescue him when needed.','said King Carados'],
    ],'The allied kings assent collectively. Bors remains an opposing target, not a member of this conversation.'),
    scene('The companies close',[
      ['king-carados','Approaches at a measured pace until within bowshot, then charges.','King Carados and his host rode on a soft pace'],
      ['bors-king','Meets the approaching company in a mounted charge.','either battle let their horse run'],
    ],'Bowshot is a relative distance, not a measured map coordinate. Both formations remain opposing companies.'),
    scene('Bors’s chief standard',[
      ['bleoberis','Bears Bors’s principal standard as his godson.','Bleoberis, that was godson unto King Bors'],
    ],'This is an introduction of the standard-bearer in the ongoing charge, not a separate christening or new kinship ceremony. Bors’s position is in the adjoining charge.','bedegraine-bors-company'),
    scene('Bors’s charge',[
      ['bors-king','Kills a knight with his spear, then fights with his sword.','he fell dead unto the earth'],
      ['king-carados','Is struck down in the battle against Bors’s company.','King Carados was smitten to the earth'],
      ['bleoberis','Carries the chief standard through the company’s assault.',{from:'Bors’s chief standard',text:'Bleoberis, that was godson unto King Bors',reason:'The standard-bearing introduction directly frames the same company’s charge; no withdrawal is narrated.'}],
    ],'The unnamed speared opponent is explicitly dead; Carados is only fallen and is rescued next.'),
    scene('Carados rescued',[
      ['hundred-knights-king','Forces a rescue of the fallen Carados.','rescued King Carados mightily'],
      ['king-carados','Is saved from his exposed position on the ground.','rescued King Carados'],
    ],'The rescuer is described as young and highly capable. The rescue is not evidence that the unnamed knight Bors killed has revived.'),
  ]},
  {book:1,chapter:16,scenes:[
    scene('Ban enters the field',[
      ['ban','Enters wearing green bands with gold.','bands of green and thereupon gold'],
      ['lot','Recognizes Ban’s prowess and fears the need to retreat or die.','said King Lot'],
    ],'Bors is praised as Ban’s brother in Lot’s speech, not a new arrival in this span.'),
    scene('The northern companies converge',[
      ['ban','Drives the two divided northern formations back together.','great force of King Ban'],
      ['lot','Weeps at the many knights being killed.','King Lot wept for pity'],
      ['arthur','Continues the assault with the other two kings.','the three kings and their knights slew on ever'],
      ['bors-king','Presses the retreating northern host with Arthur and Ban.','the three kings'],
    ],'This reunites the formations Lot divided earlier; it does not introduce a new third northern army.'),
    scene('The northern rally',[
      ['lot','Rallies the shaken northern men.','King Lot'],
      ['hundred-knights-king','Gathers the fighting men with Lot and Morganore.','king of the hundred knights'],
      ['morganore','Helps sustain the resistance through the day.','King Morganore'],
    ],'The source now calls Morganore king after introducing him as seneschal. Keep that title variation explicit without inventing a second man.'),
    scene('The stroke on Ban’s helm',[
      ['hundred-knights-king','Rides at Ban and stuns him with a helmet blow.','smote him on high upon the helm'],
      ['ban','Is badly dazed by the opposing king’s stroke.','astonied him sore'],
    ],'Ban is not killed or unhorsed by this first helmet blow.'),
    scene('Ban answers the stroke',[
      ['ban','Strikes through his opponent’s shield and trappings and kills the horse.','cut through the trapping of steel and the horse'],
      ['hundred-knights-king','Raises his shield but loses his horse to Ban’s sword.','cast up his shield'],
    ],'The horse is cut in two; the rider survives to dismount. This sword stroke is not the death of the king.'),
    scene('The two horses lost',[
      ['hundred-knights-king','Escapes his fallen horse and pierces Ban’s mount with his sword.','voided the horse lightly'],
      ['ban','Loses his mount under the counterstroke.','broched the horse of King Ban through and through'],
    ],'The following sentence expressly calls Ban’s horse dead. These are two different slain mounts.'),
    scene('Ban fights on foot',[
      ['ban','Dismounts from his dead horse and strikes his opponent down.','King Ban voided lightly from the dead horse'],
      ['hundred-knights-king','Falls under Ban’s helmet blow.','he fell to the earth'],
    ],'The opposing king is fallen, not explicitly dead.'),
    scene('Morganore felled',[
      ['ban','Strikes Morganore down while the slaughter continues.','he felled King Morganore'],
      ['morganore','Falls under Ban’s continuing attack.','King Morganore'],
    ],'Morganore’s death is not stated. This is the same title ambiguity already recorded at the northern rally.'),
    scene('Arthur finds Ban on foot',[
      ['arthur','Reaches Ban and takes pity on his dismounted struggle.','came into the press King Arthur'],
      ['ban','Fights on foot among dead men and horses.','King Ban standing among dead men and dead horses'],
    ],'Arthur’s shield is obscured by blood. The descriptions of battlefield remains do not identify additional named casualties.'),
    scene('Arthur takes a horse',[
      ['arthur','Kills a well-mounted knight and gives the captured horse to Ban.','the knight sank down to the earth dead'],
      ['ban','Accepts the replacement horse and pledges revenge.','led him unto King Ban'],
    ],'The killed knight is anonymous. The captured living horse is separate from Ban’s dead mount.'),
    scene('Ban remounted',[
      ['ban','Returns to mounted combat on the horse Arthur provides.','King Ban was mounted on horseback'],
    ],'The remount initiates renewed heavy fighting, not recovery of the slain horse.'),
    scene('The withdrawal toward the wood',[
      ['arthur','Orders his knights to withdraw a little with the allied kings.','King Arthur, King Ban, and King Bors'],
      ['ban','Shares in the order for a limited withdrawal.','made their knights a little to withdraw them'],
      ['bors-king','Acts with Arthur and Ban to draw the company back.','made their knights a little to withdraw them'],
    ],'The subsequent they withdrawing to a wood and over a river has ambiguous antecedence alongside the eleven kings never turning back. Keep both companies’ exact endpoints unresolved until the geography audit.','bedegraine-withdrawal-unresolved'),
    scene('The northern company holds together',[], 'The eleven kings and knights close ranks so tightly that nobody can pass them. Arthur marvels and is angry, but his direct discussion of their conduct follows in the next span.'),
    scene('The kings consider their opponents',[
      ['ban','Praises the eleven kings’ courage and asks Arthur not to blame their resistance.','said King Ban and King Bors'],
      ['bors-king','Acknowledges the enemy kings’ prowess despite their hostility.','they are your mortal enemies'],
      ['arthur','Rejects affection for opponents who seek to destroy him.','I may not love them'],
    ],'The three are speaking together. The eleven are their subject, not participants in this allied discussion.'),
    scene('Lot’s evening counsel',[
      ['lot','Proposes dismissing the foot soldiers and holding mounted ranks under threat of death for flight.','Then all the eleven kings drew them together'],
    ],'The other ten are direct listeners addressed as all ye kings; their individual acceptance is recorded next. The threat against deserters is not evidence of an execution.','bedegraine-northern-council'),
    scene('The renewed undertaking',[
      ['nentres','First endorses Lot’s plan.','It is well said, quoth King Nentres'],
      ['hundred-knights-king','Agrees to hold the confederacy’s formation.','so said the king of the hundred knights'],
      ['king-carados','Accepts the undertaking not to abandon the other rulers.','the same said the King Carados'],
      ['uriens','Joins the assent to Lot’s proposal.','King Uriens'],
      ['idres','Promises with the other kings not to fail his allies.','King Idres'],
      ['brandegoris','Supports the renewed oath of mutual support.','King Brandegoris'],
      ['cradelment','Assents despite the wounds and falls earlier in the battle.','King Cradelment'],
      ['eustace-cambenet','Accepts the plan as Duke of Cambenet.','the Duke of Cambenet'],
      ['clariance-northumberland','Joins the promise to remain with the other rulers.','King Clariance'],
      ['agwisance','Agrees to the confederates’ final undertaking.','King Agwisance'],
    ],'Lot proposed the plan immediately before; his silent attendance carries across the same council but requires final participant approval. Nobody is actually shown fleeing and being killed here.','bedegraine-northern-council'),
    scene('The spears set at rest',[], 'The northern company repairs harness, straightens shields, takes fresh spears and holds still in formation. This collective preparation does not heal the named kings’ injuries.'),
  ]},
  {book:1,chapter:17,scenes:[
    scene('The three kings observe the line',[
      ['arthur','Praises the opposing line’s resolute appearance.','Sir Arthur and King Ban and Bors'],
      ['ban','Recognizes the enemy’s continued courage after the slaughter.','they praised them much'],
      ['bors-king','Joins the praise of the northern chivalry.','their noble cheer of chivalry'],
    ],'The enemy formation is visible across the field, not in a shared royal council.'),
    scene('The knights undertake a charge',[
      ['lionses','Offers to break the northern line with the declared charging knights.','Lionses'],
      ['phariance','Rides with the spear-bearing advance.','Phariance'],
      ['ulfius','Joins the proposed charge after his earlier remount.','Ulfius'],
      ['brastias','Sets his spear ready with the advancing fellowship.','Brastias'],
      ['ector-foster','Rides among the named attackers of the northern formation.','Ector'],
      ['kay','Undertakes the renewed attack with the fellowship.','Kay'],
      ['lucan','Continues into the charge despite his earlier trampling and hurts.','Lucas the butler'],
      ['griflet','Joins the mounted advance with his companions.','Griflet le Fise de Dieu'],
      ['mariet-roche','Is named in the spear-bearing company.','Mariet de la Roche'],
      ['guinas-bloi','Rides forward with the charging knights.','Guinas de Bloi'],
      ['briant-forest','Advances in the company prepared to break the enemy battle.','Briant de la Forest Savage'],
      ['bellaus','Is among the named knights offering the assault.','Bellaus'],
      ['morians-maidens','Joins the charge as the knight of the Castle of Maidens.','Morians of the Castle of Maidens'],
      ['flannedrius','Rides in the advance from the Castle of Ladies’ knightly fellowship.','Flannedrius of the Castle of Ladies'],
      ['annecians','Is named among the attackers as Bors’s godson.','Annecians that was King Bors'],
      ['ladinas-rouse','Prepares to charge with the company.','Ladinas de la Rouse'],
      ['emerause','Offers his spear in the declared advance.','Emerause'],
      ['caulas','Joins the mounted spear attack.','Caulas'],
      ['graciens-castlein','Rides in the advance as the castellan named in the list.','Graciens le Castlein'],
      ['blois-case','Is counted among the named advancing knights.','Blois de la Case'],
      ['colgrevance-gore','Rides forward with the charging company from Gore.','Colgrevaunce de Gorre'],
    ],'The text calls this forty knights but lists twenty-one names. Do not invent nineteen additional named men. Guinas/Gwiniart/Gwinas and Ladinas variants need alias review; the list alone does not prove equivalence. Graciens is not automatically Gracian left guarding French castles.'),
    scene('The companies meet again',[], 'The northern rulers and part of their men charge into the spear attack. The encounter is collective; no additional individual fall or wound is separately assigned in this span.'),
    scene('The three kings in the press',[
      ['arthur','Joins the press and kills opponents with the allied kings.','Arthur, Ban, and Bors'],
      ['ban','Fights in the thick of the renewed melee.','slew down right on both hands'],
      ['bors-king','Presses the enemy beside Arthur and Ban.','horses went in blood up to the fetlocks'],
    ],'The gore description does not supply a named casualty list. The eleven kings remain facing Arthur, not secretly slain here.'),
    scene('The little river',[
      ['ban','Marvels at the continued resistance and slaughter.','Ban and Bors had great marvel'],
      ['bors-king','Shares Ban’s astonishment as a company is driven over the river.','considering the great slaughter'],
    ],'The pronoun they in the river crossing is not resolved into invented precise markers. Preserve the ambiguous displacement for final geography review.'),
    scene('Merlin calls a halt',[
      ['merlin','Rides up on a great black horse and orders Arthur to stop the slaughter.','Merlin on a great black horse'],
      ['arthur','Hears that only fifteen thousand of sixty thousand remain alive.','Thou hast never done'],
      ['ban','Agrees with Merlin’s assessment of the day’s fighting.','said King Ban and Bors'],
      ['bors-king','Supports ending the battle and rewarding the knights.','That is truth'],
    ],'The troop counts are Merlin’s report. The three-year forecast is not three years already elapsed. The eleven kings’ survival is explicit.'),
    scene('News of the northern countries',[
      ['merlin','Reports an invasion of the enemy kings’ lands and the siege of Wandesborow.','These eleven kings have more on hand'],
      ['arthur','Learns why the kings will face other danger during the next three years.','Merlin said unto Arthur'],
    ],'The forty-thousand invaders and Wandesborow are offstage information, not physical cast or a visit to the castle. The label Saracens is the source’s broad designation, not a license for caricature.'),
    scene('The division of the spoils',[
      ['merlin','Advises giving the captured goods to Ban and Bors to reward their knights.','let it be given freely unto these two kings'],
      ['arthur','Accepts the proposed division and promises to carry it out.','as thou hast devised, so shall it be done'],
    ],'The intermediate custody is Arthur’s collected spoils, then the two kings’ distribution. The proposal is not automatic personal inventory for every knight.'),
    scene('The allies reward their knights',[
      ['ban','Receives the goods and distributes them freely to his knights.','it was delivered to Ban and Bors'],
      ['bors-king','Shares the generous distribution of the battle’s gains.','they gave the goods as freely to their knights'],
    ],'The gifts are collective spoils without supplied individual artifact identities.'),
    scene('Merlin departs for Bleise',[
      ['merlin','Takes leave to visit Bleise in Northumberland.','Merlin took his leave'],
      ['arthur','Receives Merlin’s farewell after the battle.','of Arthur and of the two kings'],
      ['ban','Parts from Merlin before the journey north.','the two kings'],
      ['bors-king','Is included in Merlin’s farewell to the allied rulers.','the two kings'],
    ],'Bleise is the intended host, not yet present at the farewell.','bedegraine-departure'),
    scene('Bleise hears the account',[
      ['merlin','Reaches Bleise and recounts the battle and named participants.','came to his master'],
      ['bleise','Welcomes Merlin and hears how the battle ended.','passing glad of his coming'],
    ],'Arthur, Ban, Bors and the battle’s knights are narrated subjects, not guests in Northumberland.','bleise-home-unknown'),
    scene('The written battle account',[
      ['bleise','Writes the battle from Merlin’s telling.','Bleise wrote the battle word by word'],
      ['merlin','Supplies the sequence and participants for the written account.','as Merlin told him'],
    ],'The broader statement that Bleise records other Arthurian battles is longitudinal commentary, not every future battle occurring in this scene.','bleise-home-unknown'),
    scene('Return to Bedegraine',[
      ['merlin','Leaves Bleise and returns to Arthur’s castle at Bedegraine.','Merlin departed from his master'],
      ['arthur','Is staying in Bedegraine castle, here placed in Sherwood.','one of the castles that stand in the forest of Sherwood'],
    ],'The explicit Sherwood association is a source claim to retain; no unique archaeological castle identification is supplied.','bedegraine-castle'),
    scene('The man in sheepskins',[
      ['merlin','Appears in black sheepskins with bow, arrows and wild geese and asks a gift.','all befurred in black sheep skins'],
      ['arthur','Fails to recognize Merlin and questions the stranger’s claim about treasure.','King Arthur knew him not'],
    ],'The reader is told this is Merlin throughout; no secret-reader identity needs a fabricated separate person. Treasure is said to be buried but not recovered. It is the morning after Candlemas.','bedegraine-castle'),
    scene('The disguise recognized',[
      ['ulfius','Recognizes Merlin and explains the disguise to Arthur.','Ulfius and Brastias knew him well enough'],
      ['brastias','Smiles and joins the identification of the visitor.','these two knights'],
      ['merlin','Is identified despite his rustic attire.','it is Merlin'],
      ['arthur','Is abashed and amused when the visitor’s identity is disclosed.','King Arthur was greatly abashed'],
      ['ban','Shares the wonder and amusement at Merlin’s trick.','so had King Ban and King Bors'],
      ['bors-king','Enjoys the revealed disguise with the other rulers.','they had great disport'],
    ],'Recognition belongs to this exchange; Arthur’s earlier ignorance must not be overwritten backward.','bedegraine-castle'),
    scene('Lionors comes to do homage',[
      ['lionors','Arrives to do homage after the battle.','her name was Lionors'],
    ],'Her father Sanam is identified but not said to accompany her. The setting remains the castle, with no separately supplied audience chamber.','bedegraine-castle'),
    scene('Arthur and Lionors',[
      ['arthur','Loves Lionors and conceives a child with her.','King Arthur set his love greatly upon her'],
      ['lionors','Returns Arthur’s love and conceives his child.','so did she upon him'],
    ],'Borre’s name, later knighthood and Round Table membership are proleptic narration. Do not place a born child at this encounter.','bedegraine-castle'),
    scene('News from Cameliard',[
      ['arthur','Hears that Rience is attacking Leodegrance and grows angry.','for the which thing Arthur was wroth'],
    ],'Rience and Leodegrance are reported, not present. The reason given is Arthur’s existing regard for Leodegrance, not his later love for Guenever.','arthur-reception-unknown'),
    scene('Orders for Benwick',[
      ['phariance','Is named among those ordered home to keep the kings’ lands.','Phariance'],
      ['antemes','Is included in the returning leadership.','Antemes'],
      ['gratian','Is named for the homeward defensive assignment.','Gratian'],
      ['lionses','Is listed as Lionses of Payarne among the leaders.','Lionses of Payarne'],
    ],'The sentence’s syntax about the three kings and those sent home is compressed. The next chapter explicitly sends Arthur, Ban and Bors to Cameliard. Do not send all three to Benwick now or silently identify this Gratian with an earlier man already left in France.','homeward-orders-place-unknown'),
  ]},
]
