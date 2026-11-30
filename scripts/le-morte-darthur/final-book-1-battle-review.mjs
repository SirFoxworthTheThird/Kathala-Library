// Manually reviewed against the retained Everyman text; not derived from the
// working speaker ledger. Repeated roster expansions refer to explicit eleven-
// king antecedents, not a rule that every commander attends every battle cut.
const field='bedegraine-battle-passage'
const wood='bedegraine-ambush-wood'
const p=(id,state,quote,place=field)=>[id,'person',state,place,quote]
const g=(id,state,quote,place=field)=>[id,'collective',state,place,quote]
const rulers=['duke-cambenet','brandegoris-stranggore','clariance-northumberland','hundred-knights-king','lot','uriens','idres-cornwall','cradelmas','agwisance-ireland','nentres','king-carados']
const eleven=(action,quote)=>rulers.map((id,i)=>p(id,`${action} (${i+1} of the eleven sworn commanders).`,quote))
export const finalBook1BattleReviews=[{book:1,chapter:14,scenes:[
  ['The pavilions overthrown','direct',[
    p('arthur','Overthrows the northern pavilions in the attack.','King Arthur'),
    p('ban','Attacks with his trusty companions before daylight.','King Ban'),
    p('bors-king','Shares the assault on the sleeping camp.','King Bors'),
    g('arthur-ban-bors-trusty-knights','Assaults the pavilions alongside the three kings.','their good and trusty knights'),
    ...eleven('Reaches open ground with the northern defence','the eleven kings, by manly prowess of arms, took a fair champaign'),
    g('northern-coalition-surviving-host','Holds the strong passage, stated as fifty thousand survivors.','fifty thousand of hardy men'),
    ['bedegraine-morrowtide-dead','body','Numbers ten thousand slain in the morning attack.',field,"ten thousand good men's bodies"],
  ],'The eleven refers to the sworn coalition in I.12. The casualties have no individual names or assigned side; the stated survivor count is retained without arithmetic repair. The army has moved from the camp to the passage.'],
  ['The hidden companies','direct',[
    p('merlin','Instructs the three kings to conceal ten thousand men until a later attack.','said Merlin unto the three kings'),
    p('arthur','Hears the plan to show only his twenty-thousand force at daylight.','unto the three kings'),
    p('ban','Receives instructions to wait concealed with Bors.','King Ban'),
    p('bors-king','Is assigned to the proposed woodland ambush.','King Bors'),
  ],'The wood is an intended deployment here; the next cut performs it. Advice is not proof Merlin later remains with either separate army.'],
  ['The companies take their places','summary',[
    p('arthur','Approves the plan and deploys before the passage.','All the three kings'),
    p('ban','Takes the planned concealed position.','it was done anon as Merlin had devised',wood),
    p('bors-king','Deploys with Ban in the ambush wood.','it was done anon as Merlin had devised',wood),
    g('arthur-allied-barons','Approves Merlin’s arrangement before the companies separate.','the whole barons',null),
    g('ban-bors-hidden-ten-thousand','Occupies the wood before daylight as ordered.','it was done anon as Merlin had devised',wood),
    g('arthur-visible-twenty-thousand','Deploys visibly at the passage under the agreed plan.','it was done anon as Merlin had devised'),
  ],'The immediately preceding explicit plan supplies the enacted destinations. The unnamed barons cannot all be assigned to Arthur’s final position. Merlin’s physical destination is not stated.'],
  ['The passage at daylight','direct',[
    g('arthur-visible-twenty-thousand','Becomes visible to the northern army at daybreak.','either host saw other'),
    g('northern-coalition-surviving-host','Takes encouragement from the apparent opposing numbers.','the host of the north was well comforted'),
  ],'The concealed force is not one of the mutually visible hosts. The short view does not newly stage individual leaders.'],
  ['Three thousand at the passage','direct',[
    p('ulfius','Attacks at the passage with the assigned men-at-arms.','Ulfius'),
    p('brastias','Shares command of the three-thousand assault.','Brastias'),
    g('ulfius-brastias-three-thousand','Kills opponents on both sides of its passage advance.','three thousand men of arms'),
  ],'No names or exact number of the slain are given; the three thousand is an attacking force, not a death count.'],
  ['The northern counterstroke','direct',[
    ...eleven('Counterattacks in shame at the small opposing force','the eleven kings saw that there was so few a fellowship'),
  ],'The source explicitly makes the eleven commanders see and counterattack. This does not move the hidden allied kings out of the wood.'],
  ['Ulfius on foot','direct',[
    p('ulfius','Fights on foot after his horse is killed.','he did marvellously well on foot'),
    p('duke-cambenet','Presses Ulfius, now explicitly named Eustace.','Duke Eustace of Cambenet'),
    p('clariance-northumberland','Harasses the dismounted Ulfius alongside Eustace.','King Clariance of Northumberland'),
    ['ulfius-first-bedegraine-horse','body','Is slain beneath Ulfius.',field,"Ulfius's horse slain under him"],
  ],'Eustace is the earlier Duke of Cambenet, not an additional ruler. Clariance of Northumberland remains distinct from the Forest Savage knight later unhorsed.'],
  ['Brastias meets the duke','direct',[
    p('brastias','Spears Eustace so horse and rider fall.','he smote the duke with a spear'),
    p('duke-cambenet','Falls with his horse under Brastias’s spear.','horse and man fell down'),
    p('ulfius','Remains the endangered companion whom Brastias helps.','his fellow fared so withal'),
  ],'The fellow is the directly adjacent Ulfius under attack. Neither the duke nor his horse is explicitly killed.'],
  ['Clariance and Brastias','direct',[
    p('clariance-northumberland','Falls stunned after striking Brastias.','King Clariance'),
    p('brastias','Lies long stunned after the mutual collision.','they lay long astonied'),
    ['clariance-brastias-collision-horses','animal','Suffers knees broken to the hard bone in the collision.',field,'their horse knees brast to the hard bone'],
  ],'Both knights survive. The paired horses suffer catastrophic knee injuries; no later remount is a healing of these same horses.'],
  ['Kay’s company arrives','direct',[
    p('kay','Arrives as seneschal with six companions.','Sir Kay the seneschal'),
    g('kay-six-bedegraine-fellows','Arrives and fights alongside Kay.','six fellows with him'),
  ],'Seven riders including Kay are stated. The six companions are not all named here and are not equated with a different tournament company.'],
  ['Griflet and Lucas unhorsed','direct',[
    ...eleven('Arrives in the renewed melee','With that came the eleven kings'),
    p('griflet','Falls together with his horse in the royal assault.','Griflet put to the earth, horse and man'),
    p('lucan','Is thrown horse and rider under the three attacking rulers.','Lucas the butler, horse and man'),
  ],'Brandegoris, Idres and Agwisance belong to the eleven; the text does not allocate a separate victim to each. Lucas is Lucan the butler. Falls alone do not prove horse deaths.'],
  ['A horse for Griflet','direct',[
    p('kay','Unhorses Nentres and gives the captured mount to Griflet.','led his horse unto Sir Griflet'),
    p('nentres','Loses his mount to Kay’s attack.','smote him down'),
    p('griflet','Receives Nentres’s captured horse and remounts.','horsed him again'),
  ],'A specific transfer of the living captured mount occurs; no death of Nentres is stated.'],
  ['Lot unhorsed','direct',[
    p('kay','Uses the same spear against Lot.','Sir Kay with the same spear'),
    p('lot','Is unhorsed and badly hurt by Kay.','hurt him passing sore'),
  ],'Lot is wounded alive. The passage supplies no side or exact wound location.'],
  ['Kay’s horse taken','direct',[
    p('hundred-knights-king','Unhorses Kay and hands the captured horse to Lot.','the king with the hundred knights'),
    p('kay','Loses his own mount and is left on foot.','smote him down'),
    p('lot','Receives Kay’s horse and gives thanks despite his wounds.','whereof he said gramercy'),
  ],'This is Lot’s remount, not a cure of his serious wound.'],
  ['A horse from Pinel','direct',[
    p('griflet','Unhorses Pinel and supplies Kay with another mount.','Sir Griflet'),
    p('kay','Receives Pinel’s horse while previously on foot.','gave him unto Sir Kay'),
    p('lucan','Remains dismounted while Griflet procures Kay’s horse.','Lucas the butler on foot'),
    p('pinel-early','Falls with his horse under Griflet’s square spear.','Pinel, a good man of arms'),
  ],'Pinel is not automatically the later poisoner of a similar name. Lucan has not yet received a remount.'],
  ['Nentres remounted','direct',[
    p('lot','Captures Melot’s horse for Nentres.','King Lot'),
    p('nentres','Remounts on Melot’s captured horse.','horsed him again'),
    p('melot-roche','Is unhorsed by Lot.','Melot de la Roche'),
  ],'Melot de la Roche is not silently merged with Meliot de Logris. Lot’s earlier wound persists.'],
  ['Idres remounted','direct',[
    p('hundred-knights-king','Wins Gwiniart’s horse and gives it to Idres.','king of the hundred knights'),
    p('idres-cornwall','Remounts on the captured horse.','gave King Idres the horse'),
    p('gwiniart-bloi','Falls with his horse under the king’s charge.','Gwiniart de Bloi'),
  ],'Idres was on foot although his intervening dismount was not narrated. Gwiniart/Gwinas remains a canonical identity question.'],
  ['A horse for Eustace','direct',[
    p('lot','Unhorses the Forest Savage knight for a mount.','King Lot smote down'),
    p('clariance-forest','Loses his horse to Lot.','Clariance de la Forest Savage'),
    p('duke-cambenet','Receives the captured horse as Duke Eustace.','gave the horse unto Duke Eustace'),
  ],'The captured horse belongs to Clariance de la Forest Savage, not the wounded Northumberland king’s broken-kneed mount.'],
  ['The eleven regroup','direct',[
    ...eleven('Regroups remounted and vows vengeance','they drew them all eleven kings together'),
  ],'The source explicitly reunites all eleven. This does not remove injuries or explain each omitted individual remount.'],
  ['Ector comes to Ulfius and Brastias','direct',[
    p('ector-foster','Finds the two companions endangered beneath horse feet.','Sir Ector'),
    p('ulfius','Is on foot, trampled and in peril of death.','Ulfius and Brastias on foot'),
    p('brastias','Remains dismounted and badly trampled after his collision.','foul defoyled under horse-feet'),
  ],'This Ector is Kay’s father, explicitly identified two cuts later, not Ector de Maris. Neither endangered man is dead.'],
  ['Arthur meets Cradelment','direct',[
    p('arthur','Pierces the North Wales king and gives his horse to Ulfius.','smote him through the left side'),
    p('cradelmas','Falls with a left-side spear wound under the name Cradelment.','King Cradelment of North Wales'),
    p('ulfius','Accepts the captured horse and thanks his old friend.','Gramercy, said Ulfius'),
  ],'Cradelmas/Cradelment names the coalition’s North Wales ruler; retain the source variants for later canonical review. The pierced king survives into the next remount.'],
  ['Ector’s horse taken','direct',[
    p('hundred-knights-king','Unhorses Kay’s father and gives his mount to Cradelment.','king with the hundred knights'),
    p('ector-foster','Falls and loses his horse to the northern king.','Sir Ector, that was well horsed'),
    p('cradelmas','Remounts despite the preceding left-side wound.','horsed him again'),
  ],'The app must not confuse the foster father with Launcelot’s later brother. The captured horse is a new remount for Cradelment.'],
  ['Arthur strikes at the borrowed horse','direct',[
    p('arthur','Cuts through part of the king’s helm and shield into the horse’s neck.','the sword carved down unto the horse'),
    p('cradelmas','Falls again when Arthur strikes his borrowed mount.','the king and the horse fell down'),
    ['ector-captured-bedegraine-horse','animal','Falls with a sword cut into its neck.',field,"horse's neck"],
  ],'The king is Cradelment in the immediately preceding action. Neither his death nor the horse’s actual death is explicitly pronounced; the catastrophic horse wound must persist. Ector is an absent owner reference.'],
  ['A horse for Ector','direct',[
    p('kay','Wins Morganore’s mount and leads it to his father.','Sir Kay came unto Sir Morganore'),
    p('morganore','Falls and loses his horse to Kay.','smote him down, horse and man'),
    p('ector-foster','Receives the horse from his son.','his father, Sir Ector'),
  ],'Morganore’s lord, the Hundred Knights king, is mentioned by office and is not staged as an additional participant in this transfer.'],
  ['A horse for Brastias','direct',[
    p('ector-foster','Unhorses Lardans to secure Brastias a remount.','Sir Ector ran unto a knight'),
    p('lardans','Falls with his horse under Ector’s attack.','hight Lardans'),
    p('brastias','Receives a horse while still badly trampled.','greatly defoyled'),
  ],'The transfer ends Brastias’s dismounted peril without erasing his injuries.'],
  ['Lucas under the horses','direct',[
    p('brastias','Strikes one attacker through the helm and severs another’s arm.','Brastias smote one of them'),
    p('lucan','Lies apparently lifeless under the horses but remains alive.','lay like a dead man'),
    p('griflet','Fights continuously to rescue Lucan.','Sir Griflet did marvellously for to rescue him'),
    g('lucan-fourteen-assailants','Presses Lucan; two suffer Brastias’s severe blows.','fourteen knights on Sir Lucas'),
  ],'The fourteen are a bounded anonymous attacking cohort. The first two have distinct catastrophic wounds; the text does not say all fourteen die. Like a dead man is not an actual death.'],
  ['The third assailant','direct',[
    p('brastias','Severs a third attacker’s shoulder and arm.','shoulder and arm flew in the field'),
    g('lucan-fourteen-assailants','Suffers a third distinct maiming during the rescue.','the third'),
    p('lucan','Remains endangered in the continuing rescue.',{from:'Lucas under the horses',text:'lay like a dead man',reason:'The next blow is against the third of the same surrounding assailants; Lucan has not moved.'}),
    p('griflet','Continues the same attempt to rescue Lucan.',{from:'Lucas under the horses',text:'Sir Griflet did marvellously for to rescue him',reason:'The uninterrupted numbered attacks continue the rescue already explicitly under way.'}),
  ],'This is the third assailant, not another arm cut from the second. No return from death or healed limb is implied.'],
  ['A horse for Lucas','direct',[
    p('griflet','Kills an opponent and leads the captured horse to Lucan.','head and helm went to the earth'),
    p('lucan','Is told to mount the supplied horse and avenge his wounds.','bad him mount upon the horse'),
    ['griflet-lucan-rescue-victim','body','Is killed by Griflet’s blow through the temples.',field,'head and helm went to the earth'],
    p('brastias','Remains the rescuer whose intervention Griflet sees.',{from:'The third assailant',text:'Then he went to the third',reason:'Griflet sees the rescue immediately after Brastias’s third blow; there is no departure or time jump.'}),
  ],'The new horse comes from the killed opponent. Lucan survives with injuries; a mount does not restore health.'],
  ['The earlier rescue recalled','report',[],
    'Retrospective backfill: Brastias had earlier slain an unnamed knight and remounted Griflet. Do not repeat it as a fresh killing or overwrite Griflet’s current horse with an invented new handoff.'],
]},{book:1,chapter:15,scenes:[
  ['Lucas meets Agwisance','direct',[
    p('lucan','Unhorses Agwisance with a short heavy spear.','Lucas ran to him with a short spear'),
    p('agwisance-ireland','Falls under Lucan’s spear after his earlier killing of Moris.','King Agwisance'),
  ],'Moris de la Roche has already been slain and is an offstage retrospective casualty, not a current combatant. Lucan’s own prior injuries remain.'],
  ['Lucas finds two knights on foot','direct',[
    p('lucan','Kills two bachelors to provide mounts for two dismounted knights.','he slew two bachelors'),
    p('bloias-flandres','Receives one of the horses won by Lucan.','Bloias de La Flandres'),
    p('gwinas','Remounts through Lucan’s rescue.','Sir Gwinas'),
    ['lucan-two-slain-bachelors','body','Supplies the captured mounts after both men are killed.',field,'slew two bachelors'],
  ],'The paired transfer does not specify which horse goes to which recipient. Bloias/Bellias and Gwinas/Gwiniart need explicit name-variant resolution; no extra casualty is invented to repair a name.'],
  ['By the water and wood','direct',[
    p('arthur','Welcomes his knights’ remounting while the battle intensifies.','Arthur was glad'),
    g('arthur-remounted-battle-knights','Fights again on horseback near the water and wood.','his knights were horsed again'),
    g('northern-coalition-surviving-host','Continues the fierce encounter on the opposing side.','on both parties'),
  ],'The unnamed water and wood locate the battle relatively; no modern river identity or precise coordinate is supplied. Ban and Bors remain concealed until their ensuing advance.'],
  ['The hidden force prepares','direct',[
    p('ban','Readies his shield and harness for the coming charge.','King Ban'),
    p('bors-king','Prepares his equipment alongside Ban.','King Bors'),
    g('ban-bors-hidden-ten-thousand','Trembles with eagerness as the hidden force arms.','many knights shook and bevered for eagerness',wood),
  ].map(row=>[...row.slice(0,3),wood,row[4]]),'These preparations remain in the ambush position; they are not yet the breakout narrated below. Eagerness is not a neurological injury.'],
  ['The six kings opposed','direct',[
    p('lucan','Presses the six rulers in the hard melee.','Lucas'),
    p('gwinas','Fights alongside Lucan against the six kings.','Gwinas'),
    p('briant-early','Joins the named allied fighting group.','Briant'),
    p('bellias-flanders','Maintains the close fight beside Briant.','Bellias of Flanders'),
    p('kay','Helps the four named knights constrain the rulers.','Sir Kay'),
    p('griflet','Supports the six-man allied resistance.','Sir Griflet'),
    ...['lot','nentres','brandegoris-stranggore','idres-cornwall','uriens','agwisance-ireland'].map((id,i)=>p(id,`Is hard pressed in the explicitly named six-king group (${i+1} of six).`,'these six kings')),
  ],'The named six are physically fighting, not all eleven. Briant’s territorial identity and the Flanders variants remain canonical-review questions. Earlier wounds do not disappear.'],
  ['Arthur presses the battle','direct',[
    p('arthur','Kills twenty knights and wounds Lot’s shoulder.','he had slain twenty knights'),
    p('lot','Withdraws from this ground with a severe shoulder wound.','wounded King Lot sore on the shoulder'),
    p('kay','Fights beside Arthur in the pressing attack.','Sir Kay'),
    p('griflet','Shares Arthur’s deeds of arms.','Griflet did with King Arthur'),
    ['arthur-twenty-bedegraine-victims','body','Numbers twenty knights killed in Arthur’s renewed assault.',field,'slain twenty knights'],
  ],'Lot’s newly specified shoulder wound supplements the earlier unspecific wound. This is not a death or an unexplained recovery.'],
  ['The other royal company','direct',[
    p('ulfius','Helps force the other royal group back.','Ulfius'),
    p('brastias','Attacks despite the earlier trampling injuries.','Brastias'),
    p('ector-foster','Joins Ulfius and Brastias against five rulers.','Sir Ector'),
    ...['duke-cambenet','cradelmas','clariance-northumberland','king-carados','hundred-knights-king'].map((id,i)=>p(id,`Is forced from the ground in the second royal group (${i+1} of five).`,'made them to avoid the ground')),
  ],'Cradelment is still alive after his left-side wound and repeated falls. No remount for Clariance of Northumberland was individually narrated; this fight is not proof the broken-kneed horse recovered.'],
  ['Lot’s counsel','direct',[
    p('lot','Proposes a five-leader reserve with fifteen thousand men.','King Lot made great dole'),
    ...rulers.filter(id=>id!=='lot').map((id,i)=>p(id,`Hears Lot’s proposed division among the ten other commanders (${i+1} of ten).`,'said unto the ten kings')),
  ],'All ten addressees are explicit. Proposed reserve: Lot, Hundred Knights, Agwisance, Idres and Cambenet. The other six are to engage with twelve thousand; these are orders before deployment, not new total-force arithmetic.'],
  ['The two northern companies','summary',[
    ...['lot','hundred-knights-king','agwisance-ireland','idres-cornwall','duke-cambenet'].map((id,i)=>p(id,`Deploys apart in Lot’s reserve (${i+1} of five).`,'they departed as they here devised','bedegraine-northern-reserve')),
    ...['brandegoris-stranggore','clariance-northumberland','uriens','cradelmas','nentres','king-carados'].map((id,i)=>p(id,`Continues the main fight against Arthur (${i+1} of six).`,'six kings made their party strong against Arthur')),
    p('arthur','Faces the six-king main company.','against Arthur'),
    g('lot-fifteen-thousand-reserve','Separates according to the immediately preceding plan.','as they here devised','bedegraine-northern-reserve'),
    g('northern-twelve-thousand-main-company','Maintains the six rulers’ prolonged engagement.','made great war long'),
  ],'The preceding exact named division supplies the two enacted groups. Separate endpoints avoid depicting reserve commanders simultaneously in the main melee.'],
  ['Lionses and Phariance advance','direct',[
    p('ban','Breaks from concealment with his allied force.','brake the embushment of King Ban'),
    p('bors-king','Joins the breakout behind the vanguard.','King Bors'),
    p('lionses','Leads the vanguard into Idres’s company.','Lyonses'),
    p('phariance','Shares the vanguard command against Idres.','Phariance had the vanguard'),
    p('idres-cornwall','Is nearly defeated by the sudden vanguard attack.','King Idres was near at discomforture'),
    g('ban-bors-released-ambush-host','Emerges from the wood into the battle.','brake the embushment'),
    g('idres-battle-following','Suffers the vanguard’s attack and exchanges fatal blows.','King Idres and his fellowship'),
  ],'The reserve is intercepted by the ambush. Men and horses are killed, but the text supplies neither names nor counts. The shared broad battle endpoint does not put Ban in the individual spear encounter.'],
  ['The vanguard pressed back','direct',[
    p('agwisance-ireland','Endangers the two vanguard leaders with his attack.','Agwisance the king'),
    p('duke-cambenet','Brings a large following against the vanguard.','Duke of Cambenet'),
    p('lionses','Retreats under mortal danger while rescuing his men.','Lionses'),
    p('phariance','Withdraws alive with Lionses under pressure.','Phariance'),
    g('cambenet-battle-following','Supports the duke’s dangerous counterattack.','a great fellowship'),
    g('lionses-phariance-vanguard','Is rescued during its leaders’ retreat.','rescued themselves and their fellowship'),
  ],'Danger of death is not death. Both named leaders and their fellowship actively rescue themselves.'],
  ['Bors enters the battle','direct',[
    p('bors-king','Rushes forward on seeing the vanguard driven back.','King Bors saw those knights put aback'),
    g('bors-charging-company','Advances so densely that the narrator likens it to black Inde.','his fellowship seemed as black as Inde'),
  ],'The simile is preserved as prose imagery, not a literal racial classification or a magical transformation of the company.'],
  ['Lot recognizes Bors','direct',[
    p('lot','Recognizes the advancing Bors and fears disaster.','King Lot had espied King Bors'),
    p('hundred-knights-king','Asks who the approaching king is and answers with Merlin’s advice.','said the king with the hundred knights'),
    p('bors-king','Is seen advancing by the northern leaders.','I see yonder a king'),
  ],'Bors is a visible distant opponent, not a party to the conversation. The answering knight is the interlocutor; Merlin is credited for the journey but is not physically introduced.'],
  ['Carados undertakes the encounter','direct',[
    p('king-carados','Offers to meet Bors if his companions promise rescue.','said King Carados'),
    p('lot','Assents to supporting Carados if necessary.',{from:'Lot recognizes Bors',text:'King Lot',reason:'Carados answers the immediately preceding Bors discussion; the interlocutors are the antecedent of they all.'}),
    p('hundred-knights-king','Joins the immediate group’s promise of help.',{from:'Lot recognizes Bors',text:'the king with the hundred knights',reason:'The same council exchange continues without a departure; they all includes the preceding speaker.'}),
  ],'The assent is not grounds to reintroduce every one of the eleven commanders. Bors is the proposed opponent, not an attending counsellor.'],
  ['The companies close','direct',[
    p('king-carados','Advances slowly, then charges within bowshot of Bors.','King Carados and his host'),
    p('bors-king','Meets the opposing charge as the companies close.','King Bors'),
    g('carados-charging-company','Accelerates from a slow approach into the clash.','either battle let their horse run'),
    g('bors-charging-company','Charges toward Carados’s company.','as fast as they might'),
  ],'Bowshot is a relative distance, not an exact coordinate or evidence that an arrow was fired.'],
  ['Bors’s chief standard','direct',[
    p('bleoberis','Carries his godfather’s chief standard in the charging force.','he bare his chief standard'),
    p('bors-king','Remains with the charging company whose standard Bleoberis bears.',{from:'The companies close',text:'King Bors',reason:'The next sentence identifies the standard bearer in the same uninterrupted charge.'}),
  ],'The godson relationship predates this battle; no baptism takes place here. Bleoberis’s standard is not his own royal banner.'],
  ['Bors’s charge','direct',[
    p('bors-king','Spears a knight dead, then draws his sword in the melee.','he fell dead unto the earth'),
    p('king-carados','Is struck to the ground during the charge.','King Carados was smitten to the earth'),
    g('bors-charging-company','Fights effectively alongside its king.','his knights failed not'),
    p('bleoberis','Continues carrying the chief standard during Bors’s attack.',{from:'Bors’s chief standard',text:'he bare his chief standard',reason:'The ensuing attack is the same uninterrupted company charge; no departure or standard transfer is narrated.'}),
    ['bors-first-charge-slain-knight','body','Dies from Bors’s spear thrust.',field,'he fell dead unto the earth'],
  ],'The anonymous opponent is explicitly dead; Carados is only knocked down and is rescued next. Do not assign Bors personal credit for Carados’s fall when the passive clause leaves the striker unnamed.'],
  ['Carados rescued','direct',[
    p('hundred-knights-king','Rescues Carados by force of arms.','king with the hundred knights'),
    p('king-carados','Is rescued alive after being knocked down.','rescued King Carados'),
  ],'The youthful good king is the rescuer. The anonymous knight Bors killed remains dead and is not the rescued Carados.'],
]},{book:1,chapter:16,scenes:[
  ['Ban enters the field','direct',[
    p('ban','Enters fiercely wearing green bands with gold.','King Ban as fierce as a lion'),
    p('lot','Sees Ban and warns that wise withdrawal is necessary.','said King Lot'),
  ],'Bors is praised as Ban’s brother but not individually staged in this exchange. The green and gold are visible equipment rather than an identity change.'],
  ['The northern companies converge','direct',[
    p('ban','Drives the two northern companies together through his attack.','great force of King Ban'),
    p('lot','Weeps at the deaths of many knights.','King Lot wept'),
    p('arthur','Continues the slaughter with the other allied kings.','the three kings and their knights slew on ever'),
    p('bors-king','Fights in the three-king allied assault.','the three kings'),
    g('northern-two-converging-companies','Collides together in fear under Ban’s pressure.','both the northern battles'),
    g('arthur-ban-bors-trusty-knights','Continues killing in the allied assault.','their knights slew on ever'),
    g('bedegraine-fleeing-combatants','Flees amid the great slaughter.','people that fled'),
  ],'The three kings have an explicit established antecedent. The two northern groups converge after the split; this is not a second independent deployment or an exact new casualty count.'],
  ['The northern rally','direct',[
    p('lot','Rallies the people and maintains the battle.','King Lot'),
    p('hundred-knights-king','Helps gather the hard-pressed force.','king of the hundred knights'),
    p('king-morganore-variant','Is styled King Morganore while helping rally the army.','King Morganore'),
    g('northern-rallied-battle-following','Regroups under three named rallying leaders.','gathered the people together'),
  ],'Morganore was earlier a seneschal, now styled king. Preserve the discrepancy for canonical review rather than inventing a twelfth sworn king or silently replacing a roster member.'],
  ['The stroke on Ban’s helm','direct',[
    p('hundred-knights-king','Rides at Ban and stuns him with a heavy helm blow.','a great stroke'),
    p('ban','Is badly stunned but remains alive.','astonied him sore'),
  ],'The blow is a head injury; subsequent fighting is not proof of an explicit complete cure.'],
  ['Ban answers the stroke','direct',[
    p('ban','Cuts the shield and slices through the opposing horse.','horse even in two pieces'),
    p('hundred-knights-king','Raises his shield and spurs away from Ban’s stroke.','cast up his shield'),
    ['hundred-knights-split-bedegraine-horse','body','Is cut in two by Ban’s sword.',field,'horse even in two pieces'],
  ],'The sword passes down the rider’s back armour into the horse, not through the king’s body. The catastrophic horse death does not kill its rider.'],
  ['The two horses lost','direct',[
    p('hundred-knights-king','Dismounts safely and runs his sword through Ban’s horse.','voided the horse lightly'),
    p('ban','Has his mount pierced beneath him.','horse of King Ban through and through'),
    ['ban-first-bedegraine-horse','animal','Is pierced through by the dismounted northern king.',field,'broched the horse of King Ban'],
  ],'The preceding split horse is already dead. Ban’s horse is explicitly called dead in the next sentence, not confused with the mount he receives later.'],
  ['Ban fights on foot','direct',[
    p('ban','Leaves his dead horse and knocks his opponent down.','King Ban voided lightly from the dead horse'),
    p('hundred-knights-king','Falls under Ban’s blow to the helm.','he fell to the earth'),
    ['ban-first-bedegraine-horse','body','Lies dead after the sword thrust.',field,'the dead horse'],
  ],'The other is the Hundred Knights king of the preceding exchange. Falling is not his death; he appears alive later.'],
  ['Morganore felled','direct',[
    p('ban','Fells Morganore while still fighting in anger.','in that ire he felled'),
    p('king-morganore-variant','Is knocked down amid the slaughter.','King Morganore'),
    g('bedegraine-continuing-melee','Suffers extensive further slaughter.','great slaughter of good knights and much people'),
  ],'Ban is the continuous actor. Morganore’s fall is not explicitly fatal and the title discrepancy remains unresolved.'],
  ['Arthur finds Ban on foot','direct',[
    p('arthur','Finds Ban in the press, his own shield obscured by blood.','King Arthur'),
    p('ban','Fights on foot among dead men and horses.','King Ban standing among dead men and dead horses'),
    ['bedegraine-bodies-around-ban','body','Lies around the dismounted king in the press.',field,'dead men and dead horses'],
  ],'Arthur’s bloody shield prevents recognition by heraldry; it does not create a disguised second identity. Dead bodies remain separate from living combatants.'],
  ['Arthur takes a horse','direct',[
    p('arthur','Kills a well-mounted knight and offers his horse to Ban.','the knight sank down to the earth dead'),
    p('ban','Accepts the offer and promises revenge for the damage.','said King Ban'),
    ['arthur-ban-remount-victim','body','Dies from Arthur’s sword blow through the helm.',field,'sank down to the earth dead'],
  ],'The horse is captured alive, distinct from Ban’s dead mount. Arthur’s inability to reach Ban earlier is retrospective explanation, not a new journey.'],
  ['Ban remounted','direct',[
    p('ban','Mounts the captured horse as the battle renews.','King Ban was mounted on horseback'),
    g('bedegraine-renewed-battle-companies','Renews the hard fight with great slaughter.','there began new battle'),
  ],'The actual mounting completes the preceding handoff. No named additional casualty is supplied.'],
  ['The withdrawal toward the wood','summary',[
    p('arthur','Helps order a limited withdrawal toward wood and river.','King Arthur',null),
    p('ban','Shares the allied withdrawal order.','King Ban',null),
    p('bors-king','Joins the controlled allied movement.','King Bors',null),
    g('arthur-allied-withdrawing-knights','Withdraws under the three kings’ direction.','made their knights a little to withdraw them',null),
    ...eleven('Maintains resistance without turning back','the eleven kings with their chivalry never turned back').map(row=>[...row.slice(0,3),null,row[4]]),
  ],'The successive they/them clauses make the exact resting-side attribution uncertain. Preserve the little wood and river in the narrative; do not assign every commander a fabricated bank endpoint. Night prevents rest on the field.'],
  ['The northern company holds together','direct',[
    ...eleven('Holds tightly together in the defensive mass','the eleven kings and knights put them on a heap all together'),
    g('northern-packed-knights','Defends the close formation both front and rear.','they held them so hard together'),
    p('arthur','Marvels and becomes angry at the defenders’ resistance.','King Arthur had marvel'),
  ],'The explicit eleven are together; Arthur observes them from the opposing force rather than sharing their packed formation.'],
  ['The kings consider their opponents','direct',[
    p('ban','Praises the eleven rulers’ prowess despite their hostility.','said King Ban'),
    p('bors-king','Joins Ban in acknowledging the enemy’s courage.','King Ban and King Bors'),
    p('arthur','Refuses affection for those trying to destroy him.','said Arthur'),
  ],'The eleven are the distant subject of this allied conversation, not listeners in it. Conditional service under Arthur does not make them his vassals.'],
  ['Lot’s evening counsel','direct',[
    ...eleven('Attends the evening northern council','all the eleven kings drew them together'),
  ],'Lot proposes detaching foot soldiers and executing any horseman preparing to flee. These are proposed measures, not proof that any named coward has already been executed; the infantry is not individually staged in the council.'],
  ['The renewed undertaking','direct',[
    ...rulers.filter(id=>id!=='lot').map((id,i)=>p(id,`Assents to the mutual undertaking and anti-flight penalty (${i+1} of ten).`,'sware they would never fail other')),
    p('lot','Receives his ten fellow rulers’ agreement.',{from:'Lot’s evening counsel',text:'answer me all ye kings',reason:'The next cut consists of the ten explicit answers to Lot’s immediately preceding question.'}),
  ],'All ten responses are named. The death penalty is an agreed rule, not a recorded execution.'],
  ['The spears set at rest','direct',[
    ...eleven('Repairs equipment and stands with a fresh spear ready','they amended their harness'),
    g('northern-packed-knights','Readies armour, shields and spears in the stationary formation.','stood still as it had been a plompe of wood'),
  ],'The pronoun continues the agreed formation; fresh spears do not cure wounds. The wood comparison is figurative, not a relocation into trees.'],
]},{book:1,chapter:17,scenes:[
  ['The three kings observe the line','direct',[
    p('arthur','Praises the northern defenders’ noble bearing.','Sir Arthur'),
    p('ban','Admires the hardiness of the defensive line.','King Ban'),
    p('bors-king','Shares the allied praise of their opponents.','Bors beheld them'),
    g('arthur-allied-observing-knights','Observes the northern line with the three kings.','all their knights'),
    g('northern-packed-knights','Remains visible in its resolute line.','beheld them'),
  ],'The observing and observed groups are opposed, not one council. Individual northern rulers are not separately restaged by this short collective description.'],
  ['The knights undertake a charge','direct',[
    ...[
      ['lionses','Lionses'],['phariance','Phariance'],['ulfius','Ulfius'],['brastias','Brastias'],['ector-foster','Ector'],['kay','Kay'],['lucan','Lucas the butler'],['griflet','Griflet le Fise de Dieu'],['mariet-roche','Mariet de la Roche'],['guinas-bloi','Guinas de Bloi'],['briant-forest','Briant de la Forest Savage'],['bellaus','Bellaus'],['morians-castle-maidens','Morians of the Castle of Maidens'],['flannedrius-castle-ladies','Flannedrius of the Castle of Ladies'],['annecians','Annecians'],['ladinas-rouse','Ladinas de la Rouse'],['emerause','Emerause'],['caulas','Caulas'],['graciens-castlein','Graciens le Castlein'],['blois-case','Blois de la Case'],['colgrevaunce-gore','Colgrevaunce de Gorre'],
    ].map(([id,name],i)=>p(id,`Rides ahead with spear ready in the undertaking to break the line (${i+1} of the named riders).`,name)),
    g('unnamed-remainder-forty-chargers','Charges with the named knights in the stated forty.','a forty noble knights'),
    ...['arthur','ban','bors-king'].map((id,i)=>p(id,`Receives the charging knights’ undertaking before they ride ahead (${i+1} of three kings).`,'said unto the three kings')),
  ],'The text says forty but names twenty-one; the anonymous remainder is nineteen, without invented names. Guinas/Gwinas/Gwiniart, Bellaus/Bellias/Bloias and Briant’s territorial identification need explicit canonical decisions. Annecians is called Bors’s godson here; this does not erase Bleoberis’s earlier godson relationship. The charge leaves the three kings behind until their ensuing entry.'],
  ['The companies meet again','direct',[
    ...eleven('Charges the opposing riders with spear ready','the eleven kings with part of their knights rushed'),
    g('northern-charging-knights','Charges with the eleven rulers.','part of their knights'),
    g('forty-allied-chargers','Meets the northern charge in mutual deeds of arms.','on both parties'),
  ],'The two sides meet after the explicitly named allied charge. The collective preserves the forty without manufacturing fresh individual states for each rider.'],
  ['The three kings in the press','direct',[
    p('arthur','Enters the thick press and slays on both hands.','Arthur, Ban, and Bors'),
    p('ban','Fights in the three-king attack amid deep blood.','Ban, and Bors'),
    p('bors-king','Joins Arthur and Ban in the renewed slaughter.','Bors, and slew down right'),
    ...eleven('Continues facing Arthur in the press','the eleven kings and their host was ever in the visage of Arthur'),
    g('northern-coalition-surviving-host','Keeps opposing Arthur despite heavy losses.','their host was ever in the visage'),
  ],'Blood to the horses’ fetlocks is the narrator’s description, not a measured terrain depth. It does not assign unnamed corpses individual identities.'],
  ['The little river','summary',[
    p('ban','Marvels at the slaughter as the opponents are driven back.','Ban and Bors had great marvel'),
    p('bors-king','Shares astonishment at the prolonged resistance.','Bors had great marvel'),
    g('northern-driven-back-company','Is finally driven back over the little river.','they were driven aback over a little river','bedegraine-little-river-far-bank'),
  ],'The defensive host in the preceding clause is the likely antecedent of they. Keep the river unnamed and avoid asserting each individual’s bank coordinate from this compressed movement.'],
  ['Merlin calls a halt','direct',[
    p('merlin','Arrives on a great black horse and urges Arthur to stop killing.','came Merlin on a great black horse'),
    p('arthur','Receives the warning that further battle will turn his fortune.','said unto Arthur'),
    p('ban','Agrees that the enemy knights have fought exceptionally.','said King Ban'),
    p('bors-king','Joins Ban’s assent to Merlin’s assessment.','Ban and Bors'),
    ['merlin-bedegraine-black-horse','animal','Carries Merlin into the halt discussion.',field,'a great black horse'],
  ],'Sixty thousand reduced to fifteen thousand is Merlin’s stated reckoning, not a reconciled casualty ledger. The eleven kings are distant undefeated opponents. Three years of safety is a prediction, not elapsed time.'],
  ['News of the northern countries','direct',[
    p('merlin','Reports more than forty thousand raiders besieging Wandesborow.','Merlin said unto Arthur'),
    p('arthur','Hears the report of a new threat to the northern rulers.','unto Arthur'),
  ],'The raiders, burning and Wandesborow siege are reported elsewhere. Do not spawn physically present raiders or transfer Arthur to Wandesborow. The source’s Saracens designation should remain attributed to the source.'],
  ['The division of the spoils','direct',[
    p('merlin','Advises giving captured goods to Ban and Bors for their men.','as thou hast devised'),
    p('arthur','Approves the proposed division of captured goods.','quoth Arthur'),
  ],'The continuing adviser is Merlin. Ban and Bors are beneficiaries mentioned in the plan; actual delivery follows. No named unique object or exact sum is identified.'],
  ['The allies reward their knights','summary',[
    p('ban','Distributes the delivered spoils freely among his knights.','delivered to Ban and Bors',null),
    p('bors-king','Passes his share of the delivered goods to his followers.','they gave the goods as freely',null),
    g('ban-bors-rewarded-knights','Receives the allied kings’ distributions.','to their knights',null),
  ],'This is actual distribution rather than the earlier advice. The delivery scene supplies no exact place, individual recipients or quantities.'],
  ['Merlin departs for Bleise','direct',[
    p('merlin','Leaves the three kings to visit Bleise in Northumberland.','Merlin took his leave',null),
    p('arthur','Receives Merlin’s farewell before the journey.','of Arthur',null),
    p('ban','Is one of the two allied kings whom Merlin leaves.','of the two kings',null),
    p('bors-king','Shares the farewell with Arthur and Ban.','the two kings',null),
  ],'Bleise is the intended destination, not physically attending the departure. The departure point is not silently equated with Bleise’s dwelling.'],
  ['Bleise hears the account','direct',[
    p('merlin','Reaches his master and recounts the battle and names.','came to his master','bleise-northumberland-dwelling'),
    p('bleise','Welcomes Merlin and hears how the battle ended.','passing glad of his coming','bleise-northumberland-dwelling'),
  ],'The master is Bleise in the immediately preceding destination clause. The recounted kings and knights do not physically attend this report.'],
  ['The written battle account','direct',[
    p('bleise','Writes the battle account as Merlin dictates.','Bleise wrote the battle word by word','bleise-northumberland-dwelling'),
    p('merlin','Tells Bleise the battle’s course and outcome.','as Merlin told him','bleise-northumberland-dwelling'),
  ],'The subsequent account of all battles is a narrative summary of the chronicling practice, not a claim that every battle or every knight is here now.'],
  ['Return to Bedegraine','direct',[
    p('merlin','Leaves Bleise and returns to Arthur at Bedegraine.','came to King Arthur','bedegraine-castle'),
    p('arthur','Is at Bedegraine castle when Merlin returns.','was in the castle of Bedegraine','bedegraine-castle'),
  ],'Bleise stays behind as the departed host; the text places this castle in Sherwood, an explicit source geography claim to preserve rather than silently modernize.'],
  ['The man in sheepskins','direct',[
    p('merlin','Appears in black sheepskins and russet with geese, requesting a gift.','all befurred in black sheep skins','bedegraine-castle'),
    p('arthur','Fails to recognize Merlin and questions the supposed churl.','King Arthur knew him not','bedegraine-castle'),
  ],'The disguise changes Arthur’s knowledge, not Merlin’s underlying identity. The buried treasure is claimed, not yet recovered. The date is the morning after Candlemas. Geese are carried game, with no stated living/dead condition.'],
  ['The disguise recognized','direct',[
    p('ulfius','Recognizes Merlin and identifies him to Arthur.','Ulfius','bedegraine-castle'),
    p('brastias','Joins Ulfius’s identification with a smile.','Brastias knew him well enough','bedegraine-castle'),
    p('merlin','Is exposed as the disguised speaker.','it is Merlin that so speaketh unto you','bedegraine-castle'),
    p('arthur','Is abashed and amused at recognizing Merlin.','King Arthur was greatly abashed','bedegraine-castle'),
    p('ban','Marvels at Merlin’s disguise.','King Ban','bedegraine-castle'),
    p('bors-king','Shares the amusement at Merlin’s appearance.','King Bors','bedegraine-castle'),
  ],'The two recognizing knights explicitly attend here; no need to infer their earlier presence during the churl’s request. Ban and Bors are newly explicit listeners.'],
  ['Lionors comes to do homage','direct',[
    p('lionors','Comes to Bedegraine to do homage after the battle.','her name was Lionors','bedegraine-castle'),
  ],'Her father Sanam is named by kinship but is not said to accompany her. Other lords’ similar homage is contextual, not a fresh named audience. Lionors is distinct from the later Lady Liones.'],
  ['Arthur and Lionors','summary',[
    p('arthur','Loves Lionors and has intercourse with her.','King Arthur set his love greatly upon her','bedegraine-castle'),
    p('lionors','Reciprocates Arthur’s love and conceives his child.','so did she upon him','bedegraine-castle'),
  ],'The child Borre is conceived, not physically born here. His future Round Table membership is proleptic; no infant or adult Borre snapshot belongs in this encounter.'],
  ['News from Cameliard','direct',[
    p('arthur','Is angered by news of Rience’s war against Leodegrance.','Arthur was wroth','bedegraine-castle'),
  ],'The messenger is unspecified and the two warring kings are offstage. Rience’s North Wales title must not automatically merge him with the coalition’s Cradelment.'],
  ['Orders for Benwick','summary',[
    p('phariance','Is included in the contingent to depart toward Benwick.','Phariance',null),
    p('antemes','Is named in the return arrangements for the kings’ lands.','Antemes',null),
    p('gratian','Shares the ordered return in fear of Claudas.','Gratian',null),
    p('lionses','Is named as Lionses of Payarne among the departing leaders.','Lionses of Payarne',null),
    g('benwick-land-keeping-leaders','Is associated with the return for defence of the kings’ lands.','leaders of those that should keep',null),
  ],'The compressed syntax describes an ordinance and intended departure; it is not proof all three kings have already reached Benwick. Claudas is the feared offstage enemy. Gratian/Gracian/Graciens and Antemes/Placidas must await explicit identity review.'],
]}]
