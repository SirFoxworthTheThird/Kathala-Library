// Explicit Roman-war source review. Historical and imperial assertions remain
// attributed claims in Malory's narrative, not silently corrected history.
const p=(id,state,quote,place=null)=>[id,'person',state,place,quote]
const g=(id,state,quote,place=null)=>[id,'collective',state,place,quote]
const court='arthur-roman-demand-feast-court'
export const finalBook5Reviews=[{book:5,chapter:1,scenes:[
  ['The royal feast and Roman embassy','direct',[
    p('arthur','Sits enthroned at the royal feast and receives Lucius’s tribute demand.','he sitting in his throne royal',court),
    g('arthur-roman-demand-feast-allies','Attends the royal feast as kings, princes and table knights.','his allies of kings, princes, and noble knights',court),
    g('lucius-twelve-olive-bearing-envoys','Enters with olive branches and threatens war unless tribute is paid.','twelve ancient men',court),
  ],'Lucius is the absent named sender. The office, universal empire, Julius Caesar history and past tribute are the ambassadors’ assertions within this medieval narrative. The earlier twelve-man Roman embassy need not automatically be these same individuals.'],
  ['Arthur calls for deliberation','direct',[
    p('arthur','Orders the ambassadors to withdraw while he takes counsel.','the king commanded them to withdraw',court),
    g('lucius-twelve-olive-bearing-envoys','Receives the instruction to await a considered answer.','give to them an answer',court),
  ],'The order anticipates movement but gives no exact waiting room. The council itself has not yet met in this cut.'],
  ['The threatened attack on the envoys','direct',[
    g('arthur-young-envoy-threatening-knights','Wants to kill the envoys over the insulting message.','some of the young knights',court),
    g('lucius-twelve-olive-bearing-envoys','Is threatened by a subset of the young court knights.','would have run on them',court),
  ],'Intent is not an actual killing. No young attacker is named, and neither the whole fellowship nor Launcelot is automatically responsible.'],
  ['Arthur protects the embassy','direct',[
    p('arthur','Forbids harm on pain of death and orders generous lodging for the envoys.','the king commanded',court),
    p('lucius-embassy-appointed-lodging-escort','Is assigned to conduct the Romans to proper accommodation.','commanded a knight to bring them',court),
    g('arthur-young-envoy-threatening-knights','Is restrained by the prohibition against harming messengers.','none of them, upon pain of death',court),
    g('lucius-twelve-olive-bearing-envoys','Receives protection and ordered hospitality despite the disliked demand.','bring them to their lodging',null),
  ],'The escort assignment is explicit; exact room and completed arrival are not. No retaliatory execution of a threatening knight is narrated.'],
  ['The council on Rome’s demand','direct',[
    p('arthur','Calls the table council and rejects Cador’s eagerness as insufficient answer.','said Arthur',court),
    p('cador-cornwall','Welcomes the prospect of honour through war with Rome.','Sir Cador of Cornwall spake first',court),
    g('arthur-roman-war-deliberating-lords','Is called to advise on the imperial demand.','all his lords and knights of the Round Table',court),
  ],'The Romans have been directed away and are not part of this internal council. Cador’s restlessness is his view, not evidence no one has fought during all prior stories.'],
  ['Arthur’s claim to the empire','direct',[
    p('arthur','Invokes British predecessors as grounds to claim the empire rather than pay tribute.','I have understood that Belinus and Brenius',court),
    g('arthur-roman-war-deliberating-lords','Hears the king’s continuing grounds for refusing tribute.',{from:'The council on Rome’s demand',text:'all his lords and knights of the Round Table',reason:'Arthur’s speech continues directly from asking this assembled council for advice, before allied responses in V.2.'},court),
  ],'Belinus, Brenius, Constantine and Heleine are historical or legendary subjects of Arthur’s argument, not physically present. His lineage claim is retained without endorsing it as modern legal history.'],
]},{book:5,chapter:2,scenes:[
  ['Anguish’s pledge','direct',[
    p('anguish-scotland','Promises twenty thousand paid troops and personal service against Rome.','King Anguish of Scotland',court),
    p('arthur','Receives the Scottish king’s offer of support.','await on you with myself',court),
  ],'This is explicitly Scotland, not automatically King Anguish of Ireland or Agwisance. The twenty thousand is a promised levy, not yet a physically mustered army in the council hall.'],
  ['The further allied pledges','direct',[
    p('little-britain-roman-war-king','Promises thirty thousand for Arthur’s campaign.','the king of Little Britain',court),
    p('lord-west-wales-roman-war','Commits thirty thousand men from West Wales.','the lord of West Wales',court),
    p('uwaine-roman-war-pledger','Joins the thirty-thousand pledge with Ider and cousins under an unqualified Uwaine name.','Sir Uwaine',court),
    p('ider-roman-war-pledger','Pledges with Uwaine and is called his son in the source.','Sir Ider his son',court),
    g('uwaine-ider-pledging-cousins','Shares the stated troop commitment.','with their cousins',court),
    p('launcelot','Promises a great following along with the remaining supporters.','Sir Launcelot',court),
    p('arthur','Thanks the allied rulers for their pledges.','King Arthur thanked them',court),
    g('arthur-other-roman-war-pledgers','Agrees to aid each according to power.','all other promised in likewise',court),
  ],'The Uwaine/Ider son wording is retained without forcing that genealogy onto Morgan’s son prematurely. Ider is not automatically Idres of Cornwall. The unnamed Little Britain king and West Wales lord also await canonical resolution. Pledged numbers are not yet an assembled headcount.'],
  ['Arthur summons the envoys for his answer','direct',[
    p('arthur','Thanks the council and has the ambassadors recalled.','let call the ambassadors',court),
    g('arthur-roman-war-deliberating-lords','Receives the king’s thanks for willingness to fight.','he thanked them heartily',court),
  ],'The recall order precedes the explicit delivered answer. It does not make the envoys present throughout the preceding private pledges.'],
  ['The answer to Lucius','direct',[
    p('arthur','Refuses all tribute and demands Rome acknowledge his imperial claim.','he said to them in this wise',court),
    g('lucius-twelve-olive-bearing-envoys','Hears the formal answer to carry to Lucius.','return unto your lord',court),
    g('arthur-roman-war-deliberating-lords','Witnesses the answer given to the ambassadors.','in presence of all his lords and knights',court),
  ],'The intended invasion, homage and empire are announced policy, not actual conquest already completed. Lucius remains absent.'],
  ['The envoys’ gifts and escort','direct',[
    p('arthur','Orders gifts and expenses paid and appoints Cador to escort the embassy abroad.','assigned Sir Cador',court),
    p('arthur-roman-embassy-treasurer','Receives the command to pay the envoys generously.','commanded his treasurer',court),
    p('cador-cornwall','Is tasked to convey the ambassadors out of the land.','Sir Cador to convey them',court),
  ],'The instructions do not specify sums or record an individual coin handoff. Cador’s escort is a new task, not a second set of twelve messengers.'],
  ['The embassy’s return journey','summary',[
    g('lucius-twelve-olive-bearing-envoys','Sails from Sandwich through the listed countries and reports Arthur’s answer to Lucius.','until they came unto Lucius','lucius-imperial-court'),
    p('lucius','Receives the returning ambassadors and their report.','they made relation of their answer','lucius-imperial-court'),
  ],'Sandwich, Flanders, Almaine, mountains and Italy are successive route stages, not simultaneous endpoints. The text does not specify where Cador’s escort ends or make him attend Lucius’s council.'],
  ['Lucius hears the answer','direct',[
    p('lucius','Becomes enraged at Arthur’s refusal and expected lack of submission.','the Emperor Lucius','lucius-imperial-court'),
    g('lucius-twelve-olive-bearing-envoys','Hears the emperor’s response to its delivered answer.','have served you himself','lucius-imperial-court'),
  ],'The reaction is current; the claim Arthur should have personally served the envoys is a disappointed expectation, not a completed event.'],
  ['The senator’s account of Arthur’s court','direct',[
    p('lucius-envoy-warning-senator','Warns Lucius of Arthur’s prowess, wealth and determination based on the New Year visit.','one of the senators','lucius-imperial-court'),
    p('lucius','Hears the warning to defend his mountain approaches.','O Sir, said one of the senators','lucius-imperial-court'),
  ],'The senator is one member of the twelve-envoy set, not a thirteenth ambassador. Arthur and the nine serving kings are reported at a past feast, not physically in this Roman council. New Year’s Day dates the remembered audience.'],
  ['Lucius orders a levy','summary',[
    p('lucius','Plans an advance before Easter and sends experienced knights to summon the listed realms.','said Lucius','lucius-imperial-court'),
    g('lucius-old-wise-levy-envoys','Is dispatched across the many named subject and allied countries.','sent old wise knights',null),
  ],'The geographically expansive list is the source’s imperial claim; it is not modern political fact. All named countries are intended levy destinations rather than kings currently inside the room. The dates are plans before the enacted march.'],
  ['The coalition at Rome','summary',[
    p('lucius','Readies Romans and people toward Flanders when the allies arrive.','the emperor understood their coming','rome-coalition-muster'),
    g('lucius-sixteen-king-coalition','Assembles about Rome with kings, dukes, admirals and a great host.','with sixteen kings at once','rome-coalition-muster'),
  ],'Sixteen kings are not individually named or equated with earlier dead rulers. The coalition contains overlapping rulers and followers, not an exact total deduced from the levy list.'],
  ['The emperor’s giant guard','direct',[
    p('lucius','Acquires fifty giant guards for his person and the attack on Arthur’s front.','he had gotten with him fifty giants','rome-coalition-muster'),
    g('lucius-fifty-giant-guard','Is assigned to personal protection and battle-front breaking.','ordained to guard his person','rome-coalition-muster'),
  ],'The source says they were engendered of fiends; retain that legendary genealogy as narration without inventing fifty named fathers. The intended assault is not yet performed.'],
  ['The march toward Cologne','summary',[
    p('lucius','Marches from Rome over the mountains and captures a castle near Cologne.','came unto Cologne','cologne-roman-captured-castle'),
    g('lucius-marching-coalition','Advances through the mountains to the siege.','departed from Rome','cologne-roman-captured-castle'),
    g('cologne-two-hundred-roman-garrison','Is installed as the two-hundred-man occupying force.','two hundred Saracens or Infidels','cologne-roman-captured-castle'),
  ],'The unnamed castle is near Cologne, not a guessed modern landmark. The garrison’s source religious labels are attributed wording, not a reason to invent individual ethnic or moral traits.'],
  ['The advance toward Burgoyne','summary',[
    p('lucius','Devastates lands Arthur took from Claudas and calls the dispersed host to Burgoyne.','commanded them to meet with him in Burgoyne',null),
    g('lucius-sixty-mile-dispersed-host','Spreads across sixty miles before the ordered rendezvous.','disperplyd sixty mile in breadth',null),
  ],'The wide host is dispersed, not all at one point in Burgoyne already. Claudas is a prior defeated ruler in explanation, not a current combatant. The threatened destruction of Little Britain remains an intention.'],
]},{book:5,chapter:3,scenes:[
  ['The parliament summoned to York','direct',[
    p('arthur','Orders his retinue ready for a York parliament at the utas of Hilary.','King Arthur, that commanded all them',null),
    g('arthur-york-parliament-summoned-retinue','Receives the readiness order for the appointed parliament.','all them of his retinue',null),
  ],'The chapter returns to Arthur’s concurrent preparations. Summons is not proof the Roman host is now back in Britain or that York has already been reached. Preserve the calendar term without inventing a modern date.'],
  ['The navy ordered to Sandwich','direct',[
    p('arthur','Explains the imperial campaign and orders the navy seized for readiness in fifteen days.','he showed to his army','york-roman-war-parliament'),
    g('arthur-york-parliament-company','Agrees to ready the national shipping at Sandwich.','at that parliament was concluded','york-roman-war-parliament'),
  ],'The parliament is actually at York by the preceding explicit summons and this receipt. The fleet’s Sandwich gathering is an order, not a visible departure in this cut.'],
  ['The two governors appointed','direct',[
    p('arthur','Entrusts government of realm and queen to Bawdwin and Constantine.','he ordained two governors','york-roman-war-parliament'),
    p('bawdwin-britain-governor','Is appointed adviser-governor during the campaign.','Sir Bawdwin of Britain','york-roman-war-parliament'),
    p('constantine-cador-son','Is appointed co-governor and named as Cador’s son.','Sir Constantine, son to Sir Cador','york-roman-war-parliament'),
    p('launcelot','Is angry at the arrangement described by the narrator.','Sir Launcelot was wroth','york-roman-war-parliament'),
    g('arthur-governor-appointment-lords','Witnesses the transfer of rule.','in the presence of all his lords','york-roman-war-parliament'),
  ],'Constantine’s later kingship is anticipated, not Arthur’s current death. The Tristram/Mark/Isould clause has compressed and uncertain pronoun logic; do not invent a physical Tristram appearance or an unambiguous new relationship event to explain Launcelot’s anger. Bawdwin is not automatically every later hermit or healer with a similar name.'],
  ['Guenever at the departure','direct',[
    p('guenever','Swoons in grief at the coming departure and is carried to her chamber.','the Queen Guenever made great sorrow','guenever-roman-departure-chamber'),
    g('guenever-departure-attending-ladies','Carries the fainting queen into her chamber.','the ladies bare her','guenever-roman-departure-chamber'),
  ],'Swoon is not death or proof she consented to every political aspect of the arrangement. The city of this departure chamber is not explicitly restated, so the place key is unlocated beyond its event.'],
  ['Arthur’s conditional succession charge','direct',[
    p('arthur','Mounts and declares Constantine heir only if he dies on the campaign.','If I die in this journey',null),
    g('arthur-departing-roman-campaign-army','Leaves with Arthur after the governance arrangement.','his great army departed',null),
  ],'Constantine and Bawdwin are left governing, not travelling automatically with the army. The succession is conditional; Arthur remains living and crowned king. No immediate crowning of Constantine occurs.'],
  ['The fleet leaves Sandwich','summary',[
    p('arthur','Embarks at Sandwich and sails with the campaign army.','entered into the sea at Sandwich','arthur-roman-campaign-fleet'),
    g('arthur-departing-roman-campaign-army','Sails in the large mixed fleet of ships and galleys.','with all his army','arthur-roman-campaign-fleet'),
  ],'The fleet is actually at sea now. The types of vessels are preserved; no exact ship count, named flagship or berth assignment is supplied. Guenever and the governors remain behind.'],
]},{book:5,chapter:4,scenes:[
  ['The king’s dream in the cabin','vision',[
    p('arthur','Dreams of a western dragon destroying an eastern boar while sleeping aboard.','the king lay in his cabin','arthur-roman-fleet-cabin'),
  ],'The dragon, boar, drowning and blood-red sea are dream imagery, not physical creatures, actual casualties or environmental changes. Do not turn the symbolic beasts into present animal records.'],
  ['Arthur calls for an interpretation','direct',[
    p('arthur','Wakes alarmed and sends for a philosopher to explain the dream.','the king awoke anon','arthur-roman-fleet-cabin'),
  ],'The philosopher is summoned rather than necessarily standing at the awakening. No named attendant carries the order.'],
  ['The philosopher interprets the dream','direct',[
    p('arthur-ship-dream-philosopher','Interprets the dragon as Arthur and the boar as a tyrant or giant.','said the philosopher','arthur-roman-fleet-cabin'),
    p('arthur','Hears the interpretation and encouragement to proceed.','thine own person that sailest here','arthur-roman-fleet-cabin'),
  ],'The interpreter gives alternatives, not a fully confirmed identification of the future foe. Neither interpretation retroactively makes the dream a witnessed fight.'],
  ['The landing at Barflete','summary',[
    p('arthur','Lands at Barflete and finds waiting lords as ordered.','arrived at Barflete in Flanders','barflete-landing'),
    g('arthur-arriving-roman-campaign-fleet','Reaches the landing with the king.','they arrived at Barflete','barflete-landing'),
    g('barflete-waiting-arthurian-lords','Is ready to join Arthur at the landing.','many of his great lords ready','barflete-landing'),
  ],'The text locates Barflete in Flanders; preserve that source geography rather than silently substituting a modern identification. The waiting lords are not individually named.'],
]},{book:5,chapter:5,scenes:[
  ['The husbandman’s appeal','direct',[
    p('arthur','Hears of the giant’s killings and wishes he could have rescued the duchess.','said King Arthur','arthur-barflete-campaign-camp'),
    p('saint-michael-giant-reporting-husbandman','Reports seven years of predation and the Duchess of Brittany’s abduction.','an husbandman of the country','arthur-barflete-campaign-camp'),
  ],'The duchess’s death is initially the reporter’s supposition, confirmed later at her grave. Howell is the absent cousin and husband. Five hundred failed rescuers and the children’s losses are reported, not physically assembled at the appeal.'],
  ['The two fires pointed out','direct',[
    p('arthur','Asks how to find the giant.','said King Arthur','arthur-barflete-campaign-camp'),
    p('saint-michael-giant-reporting-husbandman','Points toward two distant fires as the giant’s location.','said the good man','arthur-barflete-campaign-camp'),
  ],'The fires supply a sightline, not proof the husbandman personally escorts the later three-man party. The treasure comparison is his estimate.'],
  ['The private order to Kay and Bedivere','direct',[
    p('arthur','Returns to his tent and privately orders equipment for the three-man visit after evensong.','he returned into his tent','arthur-barflete-royal-tent'),
    p('kay','Receives the secret preparation order for Saint Michael’s Mount.','Sir Kay and Sir Bedivere','arthur-barflete-royal-tent'),
    p('bedivere','Is summoned as the other companion for the private expedition.','Sir Bedivere','arthur-barflete-royal-tent'),
  ],'The king describes a pilgrimage while preparing armed intervention. The whole army and husbandman are not included in the confidential departure plan.'],
  ['The foot of Saint Michael’s Mount','direct',[
    p('arthur','Rides to the mount, dismounts and orders the others to wait.','he would himself go up','saint-michael-mount-foot'),
    p('kay','Stays at the foot by Arthur’s command.','commanded them to tarry there','saint-michael-mount-foot'),
    p('bedivere','Waits with Kay while Arthur climbs alone.','they three departed','saint-michael-mount-foot'),
  ],'The dismount and intended ascent separate Arthur from his companions before the grave encounter. No third accompanying knight is invented.'],
  ['The widow at the new grave','direct',[
    p('arthur','Climbs to the fire and asks the grieving widow about her sorrow.','King Arthur saluted her','saint-michael-duchess-grave'),
    p('saint-michael-duchess-mourning-widow','Warns the stranger and confirms the duchess’s death during sexual assault.','a careful widow wringing her hands','saint-michael-duchess-grave'),
    ['howell-duchess','body','Lies newly buried after the giant’s fatal assault.','saint-michael-duchess-grave','here lieth a duchess dead'],
  ],'Her grave confirms the earlier report’s uncertain death. The widow does not identify herself as the duchess’s mother or servant. Calling the foe a devil is her description, not a new separate creature.'],
  ['Arthur speaks with the widow','direct',[
    p('arthur','Claims to be Arthur’s envoy rather than revealing he is the king.','I come from the noble conqueror King Arthur','saint-michael-duchess-grave'),
    p('saint-michael-duchess-mourning-widow','Rejects negotiation and reports the giant’s beard-coat and fifteen defeated kings.','said she','saint-michael-duchess-grave'),
  ],'The beard-coat motif resembles Rience’s earlier demand but does not prove the giant is Rience. Guenever and the fifteen rulers are absent subjects of warning and report. The widow’s knowledge of the traveller’s true identity is not established.'],
  ['The giant’s supper fire','direct',[
    p('arthur','Approaches the second fire and sees the cannibalistic supper.','saw where he sat at supper','saint-michael-giant-supper-fire'),
    p('saint-michael-giant','Sits at the fire consuming a human limb.','gnawing on a limb of a man','saint-michael-giant-supper-fire'),
    g('saint-michael-three-serving-maidens','Turns the three roasting spits near the giant.','three fair damosels turning three broaches','saint-michael-giant-supper-fire'),
    ['saint-michael-twelve-infant-victims','body','Is seen roasted on the spits.','saint-michael-giant-supper-fire','twelve young children late born'],
  ],'The human victims are already dead in the scene and not suitable for living infant cast. The women’s exact captivity history is unstated; their later prayers support Arthur without proving they willingly served the killings. No individual victim names are supplied.'],
  ['Arthur challenges the giant','direct',[
    p('arthur','Condemns the child killings and duchess’s murder and challenges the giant.','Therefore, arise and dress thee','saint-michael-giant-supper-fire'),
    p('saint-michael-giant','Is challenged at his supper by the armed visitor.','thou glutton','saint-michael-giant-supper-fire'),
  ],'Arthur’s heart bled is compassion imagery, not a newly sustained cardiac wound. His death threat is not yet the foe’s death.'],
  ['The giant’s club stroke','direct',[
    p('saint-michael-giant','Strikes off Arthur’s coronal with the club and suffers a severe abdominal wound.','his guts and his entrails fell down','saint-michael-giant-supper-fire'),
    p('arthur','Loses his headpiece but cuts deeply into the giant.','the king hit him again','saint-michael-giant-supper-fire'),
  ],'The giant survives to grapple despite the catastrophic wound. The falling coronal is equipment loss, not Arthur’s beheading or loss of kingship.'],
  ['The wrestling hold','direct',[
    p('saint-michael-giant','Discards the club and catches Arthur in a crushing embrace.','threw away his club','saint-michael-giant-supper-fire'),
    p('arthur','Has his ribs crushed in the giant’s hold.','he crushed his ribs','saint-michael-giant-supper-fire'),
  ],'The club is left at the upper fight site for later retrieval. Arthur is injured but remains alive to struggle; no complete medical recovery is stated in this cut.'],
  ['The captive women call for help','direct',[
    g('saint-michael-three-serving-maidens','Kneels and prays for Arthur’s rescue.','the three maidens kneeled down','saint-michael-giant-supper-fire'),
  ],'They are the same three women at the spits, not a new three-person party. The prayer invokes Christ without staging a physical apparition.'],
  ['The struggle down the hillside','direct',[
    p('arthur','Rolls downhill with the giant and repeatedly uses his dagger.','Arthur smote him with his dagger','saint-michael-mount-sea-mark'),
    p('saint-michael-giant','Rolls with Arthur down to the sea mark while being stabbed.','they rolled down the hill','saint-michael-mount-sea-mark'),
  ],'The location changes from the upper fire to the lower shore. Arthur’s sword and shield are later fetched from above; this dagger action does not teleport them into his hands.'],
  ['Kay and Bedivere free Arthur','direct',[
    p('kay','Sees the struggling king at the horse-guarding place and helps free him.','the two knights were','saint-michael-mount-foot'),
    p('bedivere','Joins Kay in loosening Arthur from the giant’s arms.','they came and loosed him','saint-michael-mount-foot'),
    p('arthur','Is released from the giant’s grasp by his two waiting companions.','the king fast in the giant’s arms','saint-michael-mount-foot'),
    p('saint-michael-giant','Loses his hold on Arthur at the end of the struggle.','giant’s arms','saint-michael-mount-foot'),
  ],'The rolling fight reaches the companions’ actual waiting place; they did not accompany the solitary upper-hill visit. No new anonymous rescuers are needed.'],
  ['The head and spoils ordered','direct',[
    p('arthur','Orders Kay to take the head to Howell and both companions to recover equipment and treasure.','the king commanded Sir Kay','saint-michael-mount-foot'),
    p('kay','Receives the head-display and message assignment.','Sir Kay to smite off the giant’s head','saint-michael-mount-foot'),
    p('bedivere','Is included in the command to retrieve sword, shield and club.','go ye two up to the mountain','saint-michael-mount-foot'),
    ['saint-michael-giant','body','Is declared slain as the head-display order is issued.','saint-michael-mount-foot','tell him that his enemy was slain'],
  ],'The exact finishing instant is compressed between freeing Arthur and the dead-enemy command. The proposed head delivery and barbican display are not separately narrated as completed here. Arthur’s comparison with an earlier Arabian giant is reported history, not a second current foe.'],
  ['The spoils brought back to the host','summary',[
    p('kay','Fetches the club and kirtle and returns with a share of treasure.','the knights fetched the club and the kirtle','arthur-barflete-campaign-camp'),
    p('bedivere','Shares the retrieval and return to the army.','returned again to the host','arthur-barflete-campaign-camp'),
  ],'These are the two assigned knights. The narrative confirms their spoils retrieval but does not specify the completed head delivery to Howell in this clause or every item’s final individual owner.'],
  ['The people’s thanks and the church foundation','direct',[
    p('arthur','Directs thanks to God, orders sharing the goods and commands a church founded for Saint Michael.','King Arthur said and commanded','arthur-barflete-campaign-camp'),
    p('howell-brittany','Receives his cousin’s church-foundation command after his wife’s loss.','his cousin Howell','arthur-barflete-campaign-camp'),
    g('saint-michael-liberated-country-people','Comes to thank Arthur for ending the threat.','the people came and thanked the king','arthur-barflete-campaign-camp'),
  ],'The people actually arrive and the order is given, but construction timing and builders are unspecified. The dead duchess is not restored. Howell’s presence is represented as the directly addressed recipient, without a fabricated earlier rescue participation.'],
  ['The camp in Champayne','summary',[
    p('arthur','Moves with the host next morning and camps in a valley of Champayne.','came into Champayne','arthur-champayne-valley-camp'),
    g('arthur-roman-campaign-host','Pitches tents in the valley after the move.','they pyght their tents','arthur-champayne-valley-camp'),
  ],'The source’s campaign geography is preserved. No modern coordinates or measured march duration beyond next morning are supplied.'],
  ['The two messengers at dinner','direct',[
    p('arthur','Receives news at dinner that Lucius is devastating Burgoyne.','the king being set at his dinner','arthur-champayne-valley-camp'),
    p('france-marshal-roman-war-messenger','Reports the invasion and warns of compelled submission if aid delays.','one was Marshal of France','arthur-champayne-valley-camp'),
    p('france-marshal-companion-messenger','Arrives with the marshal in the two-person embassy.','there came in two messengers','arthur-champayne-valley-camp'),
  ],'The emperor and burning towns are offstage report subjects, not a battle inside Arthur’s dining tent. The second messenger’s name and office are unspecified.'],
]},{book:5,chapter:6,scenes:[
  ['The four envoys commissioned','direct',[
    p('arthur','Orders four named knights to demand Lucius leave his lands or face battle.','the king did do call','arthur-champayne-valley-camp'),
    ...[['gawaine','Sir Gawaine'],['bors-younger','Sir Bors'],['lionel','Sir Lionel'],['bedivere','Sir Bedivere']].map(([id,name],i)=>p(id,`Receives the message-bearing commission (${i+1} of four).`,name,'arthur-champayne-valley-camp')),
  ],'This Bors is the younger Arthurian knight, not Ban’s brother identified by kingly title. The mission is a warning to cease distressing civilians, not a license to kill every person in the Roman audience.'],
  ['The Roman pavilions by the river','summary',[
    ...['gawaine','bors-younger','lionel','bedivere'].map((id,i)=>p(id,`Rides to the wood and sees the Roman camp by the river (${i+1} of four).`,'these noble knights','lucius-riverside-camp-approach')),
  ],'The emperor’s eagle-marked pavilion is visible at the centre, but Lucius is not yet personally addressed. No named river is supplied.'],
  ['Two envoys and a hidden reserve','direct',[
    p('gawaine','Rides forward with Bors to deliver the warning.','Sir Gawaine and Sir Bors','lucius-central-pavilion'),
    p('bors-younger','Accompanies Gawaine into the formal embassy.','to do the message','lucius-central-pavilion'),
    p('lionel','Waits concealed in the reserve.','left in a bushment Sir Lionel','arthur-envoys-wood-ambush'),
    p('bedivere','Remains with Lionel in hiding outside the audience.','Sir Bedivere','arthur-envoys-wood-ambush'),
  ],'The two pairs have different endpoints; the hidden knights do not hear every word in the emperor’s tent by default.'],
  ['The message to Lucius','direct',[
    p('gawaine','Delivers Arthur’s warning and responds angrily to Lucius’s threat.','Sir Gawaine','lucius-central-pavilion'),
    p('bors-younger','Shares the message and desire to fight the emperor.','said Sir Bors','lucius-central-pavilion'),
    p('lucius','Threatens to subdue Arthur and all his lands.','Lucius answered','lucius-central-pavilion'),
  ],'The confrontation is verbal so far. Threatened conquest is not current subjection of Britain or death of Arthur.'],
  ['Gainus’s insult','direct',[
    p('gainus','Insults the Britons’ pride as Lucius’s close cousin.','a knight named Sir Gainus','lucius-central-pavilion'),
    p('gawaine','Is among the embassy insulted by Gainus.','these Britons','lucius-central-pavilion'),
    p('bors-younger','Hears the attack on the two British messengers.','these Britons','lucius-central-pavilion'),
  ],'Gainus is a named participant, distinct from later similarly spelled Gaius variants unless explicitly mapped. His taunt does not itself authorize or enact a duel.'],
  ['Gawaine’s stroke and flight','direct',[
    p('gawaine','Beheads Gainus and flees across water and woods to the reserve.','smote off his head','arthur-envoys-wood-ambush'),
    p('bors-younger','Rides back with Gawaine after the embassy killing.','turned their horses','arthur-envoys-wood-ambush'),
    ['gainus','body','Is killed by Gawaine’s sword in the Roman audience.','lucius-central-pavilion','smote off his head'],
    p('lionel','Is found waiting in the ambush position.','Sir Lionel and Sir Bedivere were hovyng','arthur-envoys-wood-ambush'),
    p('bedivere','Waits with Lionel as the two envoys return.','Sir Bedivere were hovyng','arthur-envoys-wood-ambush'),
  ],'The insult leads to an actual embassy killing, unlike Arthur’s earlier protection of Roman messengers. Victim and escape endpoints differ. No named route or river is supplied.'],
  ['The pursuit toward the wood','direct',[
    p('bors-younger','Turns in the pursuit and kills a fast-approaching rider with his spear.','Sir Bors turned his horse','arthur-envoys-pursuit-wood'),
    ['bors-first-roman-pursuit-victim','body','Dies from Bors’s spear through the body.','arthur-envoys-pursuit-wood','he fell dead down to the earth'],
    g('roman-envoy-pursuers','Follows mounted and on foot toward the wood.','The Romans followed fast after','arthur-envoys-pursuit-wood'),
  ],'The anonymous killed pursuer is not Gainus revived. No name or rank is assigned beyond knight.'],
  ['Caliburn in the pursuit','direct',[
    ['caliburn-pavie','body','Dies from Bors’s breast thrust after unhorsing Arthurian knights.','arthur-envoys-pursuit-wood','he fell down dead to the earth'],
    p('bors-younger','Spears Caliburn through the breast.','Sir Bors saw him do so much harm','arthur-envoys-pursuit-wood'),
    g('arthur-envoy-support-knights-unhorsed','Is knocked down by Caliburn in the enlarged encounter.','many of Arthur’s knights','arthur-envoys-pursuit-wood'),
  ],'Caliburn is explicitly stated to fall dead: the living-to-dead transition occurs in this cut and must carry that outcome into state generation. The name is a man of Pavie here, not a second name for Arthur’s sword. The appearance of many support knights expands beyond the original four without a narrated arrival count.'],
  ['Feldenak meets Gawaine','direct',[
    p('feldenak','Tries to avenge Gainus and receives Gawaine’s head-to-breast cut.','Sir Feldenak','arthur-envoys-pursuit-wood'),
    p('gawaine','Strikes Feldenak and returns to his waiting fellows.','came to his fellows in the bushment','arthur-envoys-wood-ambush'),
  ],'The severe cut is described without a separate explicit death clause. Do not invent survival, a cure or an additional finishing blow. Gawaine’s destination differs from the injured opponent’s place.'],
  ['The reserve breaks from ambush','direct',[
    p('lionel','Joins the reserve’s charge on the pursuing Romans.','the bushment brake on the Romans','arthur-envoys-pursuit-battle'),
    p('bedivere','Breaks cover with the previously identified ambush party.','the bushment brake','arthur-envoys-pursuit-battle'),
    g('arthur-envoy-ambush-fighting-knights','Slays pursuers and chases the Roman survivors toward their tents.','the noble knights chased unto their tents','lucius-riverside-camp'),
    g('roman-envoy-pursuers','Flees back toward the Roman tents under the counterattack.','forced the Romans to flee and return','lucius-riverside-camp'),
  ],'The previously explicit reserve is Lionel and Bedivere, now with the enlarged fighting party. Broad battle endpoints avoid claiming they all stand in Lucius’s central tent. The source supplies no named victims here.'],
  ['Bors and Berel captured','direct',[
    p('bors-younger','Is captured in the renewed mass attack.','Sir Bors and Sir Berel were taken','roman-renewed-capture-battle'),
    p('berel','Is taken prisoner alongside Bors.','Sir Berel were taken','roman-renewed-capture-battle'),
    g('roman-reinforced-foot-and-horse','Brings in more men and foot soldiers for a new battle.','foot-men came on','roman-renewed-capture-battle'),
  ],'Berel is newly named among the enlarged force, without an invented earlier escort route. Captivity is not death; both are explicitly rescued next.'],
  ['Gawaine and Idrus go to the rescue','direct',[
    p('gawaine','Draws Galatine, strikes Bors’s captor and restores Bors to his fellows.','pulled out Galatine his good sword','roman-renewed-capture-battle'),
    p('idrus-roman-rescuer','Accompanies Gawaine to recover the two prisoners.','Sir Idrus the good knight','roman-renewed-capture-battle'),
    p('bors-younger','Is freed from the man leading him away.','took Sir Bors from him','arthur-envoy-rescued-fellows'),
    p('bors-unnamed-roman-captor','Is struck by Gawaine during the rescue.','smote him that led Sir Bors','roman-renewed-capture-battle'),
  ],'The captor is struck without an explicit death. Idrus is not automatically Ider son of Uwaine or Idres of Cornwall; source spelling and roles remain distinct pending canonical review.'],
  ['Berel freed by Idrus','direct',[
    p('idrus-roman-rescuer','Rescues Berel as Gawaine rescued Bors.','Sir Idrus in likewise','roman-renewed-capture-battle'),
    p('berel','Is delivered from Roman captivity alive.','rescued Sir Berel','arthur-envoy-rescued-fellows'),
  ],'No individual captor or killing is named in the parallel rescue. Berel’s actual later death in V.7 must not be moved to this successful release.'],
  ['The request for succour','direct',[
    p('gawaine','Sends for urgent help, reporting serious wounds and valuable prisoners.','Sir Gawaine sent to King Arthur','arthur-envoys-rescue-battle'),
    g('arthur-endangered-envoy-fighting-party','Remains in danger as the battle grows.','our knights were in great jeopardy','arthur-envoys-rescue-battle'),
  ],'Arthur is an absent recipient. The unnamed messenger appears in the next receipt, and prisoner ransom value is an estimate rather than actual money paid.'],
  ['Arthur receives the message','direct',[
    p('arthur','Hears the appeal and assembles his army before the returning prisoners arrive.','the king did do assemble his army','arthur-champayne-valley-camp'),
    p('gawaine-succour-messenger','Delivers the request for aid.','the messenger came to the king','arthur-champayne-valley-camp'),
    g('arthur-captured-roman-returning-prisoners','Reaches the royal camp before Arthur departs.','or he departed the prisoners were come','arthur-champayne-valley-camp'),
  ],'The prisoners here are captured Romans, unlike Bors and Berel’s already ended captivity. Assembly does not mean Arthur reached the earlier rescue fight.'],
  ['The party returns victorious','summary',[
    p('gawaine','Wins the field with his fellows and returns seriously hurt.','Sir Gawaine was sore hurt','arthur-champayne-valley-camp'),
    g('arthur-returning-envoy-fighting-party','Drives off the Romans and returns with no man of worship lost.','no man of worship was lost of them','arthur-champayne-valley-camp'),
  ],'The restricted no man of worship loss is the narrator’s statement, not proof every anonymous infantryman survived. Gawaine’s actual severe injuries remain after victory.'],
  ['Gawaine’s wounds tended','direct',[
    p('arthur','Orders Gawaine’s wounds searched and comforts him.','the king did do ransake his wounds','arthur-champayne-valley-camp'),
    p('gawaine','Receives examination and consolation after returning wounded.','comforted him','arthur-champayne-valley-camp'),
    g('arthur-first-roman-victory-celebrants','Celebrates the battle in the camp that night.','great joy and mirth was made that night','arthur-champayne-valley-camp'),
  ],'More than ten thousand Roman deaths is a narrated battle total, not ten thousand bodies in the treatment space. No named healer or declaration of full healing is supplied.'],
  ['The prisoners sent toward Paris','direct',[
    p('arthur','Orders the Roman prisoners conveyed to Paris the next morning.','he sent all the prisoners into Paris','arthur-champayne-valley-camp'),
    p('launcelot','Takes command of the prisoner escort.','under the guard of Sir Launcelot',null),
    p('cador-cornwall','Shares command of the escorting knights.','and of Sir Cador',null),
    g('arthur-roman-prisoner-escort-knights','Leaves guarding the captives toward Paris.','with many knights',null),
    g('arthur-captured-roman-returning-prisoners','Is sent under guard toward Paris.','all the prisoners',null),
  ],'This is departure/dispatch, not proof the convoy has safely reached Paris before the ambush recounted next. Gawaine is not assigned as the recovering convoy commander.'],
]},{book:5,chapter:7,scenes:[
  ['Lucius orders the rescue ambush','direct',[
    p('lucius','Learns of the Paris transfer and sends a large force to rescue the prisoners.','the Emperor of Rome',null),
    g('roman-sixty-thousand-rescue-ambush','Is dispatched under knights and princes to intercept the convoy.','sixty thousand men',null),
  ],'Sixty thousand is the stated force, not a calibrated historical count. The planned captives’ rescue does not yet occur and their location is not the emperor’s council.'],
  ['The escort approaches the wood','direct',[
    p('launcelot','Approaches the wood and sends scouts ahead of the convoy.','Sir Launcelot sent certain knights','paris-convoy-ambush-approach'),
    p('cador-cornwall','Shares command of the convoy at the wood.','Launcelot and Sir Cador','paris-convoy-ambush-approach'),
    g('launcelot-convoy-scouts','Is sent to discover obstructions in the wood.','certain knights to espy','paris-convoy-ambush-wood'),
  ],'The prisoners remain under the convoy’s guard, not a new unescorted group. The wood is unnamed and not automatically the previous embassy reserve’s wood.'],
  ['The scouts discover the force','direct',[
    g('launcelot-convoy-scouts','Discovers the ambush and returns with the sixty-thousand report.','returned and told Sir Launcelot','paris-convoy-ambush-approach'),
    p('launcelot','Receives the scouts’ warning of the waiting Romans.','told Sir Launcelot','paris-convoy-ambush-approach'),
    g('roman-sixty-thousand-rescue-ambush','Is observed lying in wait in the wood.','there lay in await','paris-convoy-ambush-wood'),
  ],'The scout report confirms an encountered force. Distinct final endpoints separate observers returned to command from the waiting enemy.'],
  ['The escort forms for battle','direct',[
    p('launcelot','Arrays ten thousand and engages the larger rescue force.','Sir Launcelot with such knights as he had','paris-convoy-ambush-battle'),
    g('launcelot-ten-thousand-convoy-force','Fights the Romans and kills many opposing leaders.','to the number of ten thousand','paris-convoy-ambush-battle'),
    ['lyly-king','body','Is slain in the convoy battle.','paris-convoy-ambush-battle','there was slain the king of Lyly'],
    ['aladuke','body','Dies among the three named great lords.','paris-convoy-ambush-battle','Aladuke'],
    ['herawd','body','Is killed in the named opposing leadership losses.','paris-convoy-ambush-battle','Herawd'],
    ['heringdale','body','Falls with the other named lords in the rescue attempt.','paris-convoy-ambush-battle','Heringdale'],
  ],'The four named deaths are explicit, without an individual killer assignment for each. The ten-thousand escort and sixty-thousand ambush are the source’s stated asymmetry.'],
  ['Launcelot presses the Romans','direct',[
    p('launcelot','Kills and drives back opponents wherever he attacks.','Sir Launcelot fought so nobly','paris-convoy-ambush-battle'),
    g('roman-surviving-convoy-rescue-force','Flees from the fierce fighting.','all that abode alive to flight',null),
  ],'Sheep, wolf and lion are similes rather than real animal participants. Surviving fugitives are explicit; do not convert all sixty thousand into confirmed corpses.'],
  ['Arthur hears and rides to the field','direct',[
    p('arthur','Hears the news, comes to the won field and embraces his knights.','came to the battle','paris-convoy-ambush-battle'),
    g('arthur-victorious-convoy-knights','Receives the king’s praise after its victory.','he embraced them knight by knight','paris-convoy-ambush-battle'),
  ],'Arthur arrives after seeing the battle vanquished, not as the commander of every preceding blow. The news-bearer is unnamed.'],
  ['Cador’s account and casualty report','direct',[
    p('cador-cornwall','Praises Launcelot’s kin and reports Berel, Moris and Maurel dead.','said Cador','paris-convoy-ambush-battle'),
    p('arthur','Receives the report of his own losses.','Sir, said Cador','paris-convoy-ambush-battle'),
  ],'The three dead are reported casualties, not necessarily corpses physically presented in this conversation. Berel survived the earlier rescue but dies in this later battle. Moris is not automatically Moris de la Roche killed in the early Bedegraine account.'],
  ['Arthur’s judgement of the encounter','direct',[
    p('arthur','Weeps over the losses and calls it folly to stand when badly overmatched.','the king wept','paris-convoy-ambush-battle'),
    p('launcelot','Defends standing rather than accepting the shame of retreat.','said Launcelot','paris-convoy-ambush-battle'),
    g('arthur-convoy-knights-rejecting-retreat','Joins Launcelot’s honour-based answer.','and the other','paris-convoy-ambush-battle'),
  ],'The disagreement is explicit: victory and praise do not erase Arthur’s tactical criticism. The opinion subset may overlap the victorious company and must not add duplicate people.'],
]},{book:5,chapter:8,scenes:[
  ['The prisoners delivered to Paris','summary',[
    g('arthur-captured-roman-returning-prisoners','Is finally brought to Paris after the interception battle.','brought their prisoners to Paris','paris-roman-prisoner-custody'),
    g('arthur-roman-prisoner-escort-knights','Completes the convoy’s delivery after winning the field.','which had won the field','paris-roman-prisoner-custody'),
  ],'Actual arrival follows the ambush, unlike the earlier intended dispatch. No named Paris governor or individual jailer is supplied.'],
  ['The survivor reports to Lucius','direct',[
    p('roman-convoy-battle-surviving-senator','Escapes the defeat and advises Lucius to withdraw.','a senator which escaped','lucius-burgoyne-campaign-headquarters'),
    p('lucius','Rejects the advice as cowardly and resents it more than the loss.','said Lucius','lucius-burgoyne-campaign-headquarters'),
  ],'The senator is not automatically the earlier warning embassy member; no identity link is explicit. His praise of each Arthurian worth a hundred is speech, not a literal combat multiplier.'],
  ['Leomie sent ahead','direct',[
    p('lucius','Sends Leomie with an army ahead and promises to follow.','he sent forth a king','lucius-burgoyne-campaign-headquarters'),
    p('leomie','Receives the advance command and sets out with a large force.','which hight Sir Leomie',null),
    g('leomie-roman-advance-army','Is sent ahead under the named king.','with a great army',null),
  ],'The advance is not yet a separately described conquest or defeat. Leomie’s title is royal, not just an unqualified envoy office.'],
  ['Arthur’s array at Sessoine','summary',[
    p('arthur','Receives private warning, takes towns and arranges the host to trap the Romans.','King Arthur was warned privily','sessoine-arthur-battle-array'),
    p('cador-cornwall','Is appointed to the rear guard with selected table knights.','Sir Cador to take the rearward','sessoine-arthur-rearguard'),
    ...[['launcelot','Sir Launcelot'],['bors-younger','Sir Bors'],['kay','Sir Kay'],['marrok','Sir Marrok'],['marhaus','Sir Marhaus']].map(([id,name],i)=>p(id,`Is assigned to attend Arthur’s person in the array (${i+1} of five named guards).`,name,'sessoine-arthur-battle-array')),
    g('cador-sessoine-table-rearguard','Is detached to support Cador’s rearward command.','certain knights of the Round Table','sessoine-arthur-rearguard'),
  ],'The warning’s source is unnamed. Marhaus is still alive here despite the earlier proleptic death notice, and Marrok is human in this scene without importing a later wolf story. The army is deliberately dispersed, not every detachment at Arthur’s exact position.'],
  ['Lucius enters the enclosed valley','direct',[
    p('lucius','Finds the army enclosed by Arthur’s array and calls the Romans to fight.','the emperor was entered into the vale','sessoine-roman-enclosed-valley'),
    g('lucius-enclosed-roman-host','Faces the enclosing enemy and hears the emperor’s exhortation.','said openly unto the Romans','sessoine-roman-enclosed-valley'),
    g('lucius-battle-trumpeters','Sounds the command’s battle call.','his trumpets to blow','sessoine-roman-enclosed-valley'),
  ],'The earth’s trembling is the battle-sound description. Rome’s universal supremacy is Lucius’s exhortation, not a modern geopolitical claim or proof all earlier defeats have been undone.'],
  ['The hosts engage','direct',[
    g('arthur-sessoine-engaged-host','Joins the fierce mass battle with casualties on both sides.','on both sides','sessoine-main-battle'),
    g('lucius-enclosed-roman-host','Suffers and inflicts overthrowings, wounds and deaths.','many men overthrown, hurt, and slain','sessoine-main-battle'),
  ],'The narrator expressly declines every individual exploit; do not fill the missing volume with invented feats or personal casualty assignments.'],
  ['Arthur with Excalibur','direct',[
    p('arthur','Uses Excalibur to relieve the hardest-pressed parts of his army.','he drew out Excalibur his sword','sessoine-main-battle'),
    g('arthur-hard-pressed-sessoine-followers','Is rescued as the king attacks the thick Roman ranks.','rescued his people','sessoine-main-battle'),
  ],'The true scabbard has already been permanently sunk; possession of the recovered sword alone does not restore its protection. The king’s movements are tactical within the field, not a fixed single coordinate.'],
  ['Arthur meets Galapas','direct',[
    p('arthur','Cuts off Galapas’s legs at the knees and then beheads him.','after smote off his head','sessoine-main-battle'),
    ['galapas','body','Dies after losing both lower legs and his head.','sessoine-main-battle','he slew a great giant named Galapas'],
  ],'Galapas is a named new giant among the Roman host, not the Saint Michael foe revived or Taulurd with an altered limb wound. Both legs are explicit.'],
  ['Gawaine among the admirals','direct',[
    p('gawaine','Kills three admirals during the prolonged battle.','Sir Gawaine fought nobly','sessoine-main-battle'),
    ['gawaine-three-slain-roman-admirals','body','Numbers three admirals slain by Gawaine.','sessoine-main-battle','slew three admirals'],
    g('sessoine-round-table-fighting-knights','Continues the long battle as the advantage shifts.','all the knights of the Round Table','sessoine-main-battle'),
  ],'All table knights is the narrator’s broad fighting-company language, not a corrected roll of every member across the entire romance. Gawaine’s earlier serious wounds have no individually narrated healing interval here.'],
  ['Arthur closes with Lucius','direct',[
    p('arthur','Sees Lucius fighting and rides directly toward him.','he rode to him','sessoine-arthur-lucius-encounter'),
    p('lucius','Fights personally when Arthur seeks him out.','Lucius the Emperor fought','sessoine-arthur-lucius-encounter'),
  ],'The two commanders now meet; earlier symbolic dream interpretation did not identify an actual dragon or boar in this encounter.'],
  ['Lucius wounds Arthur','direct',[
    p('lucius','Strikes Arthur across the face, opening a large wound.','Lucius smote Arthur thwart the visage','sessoine-arthur-lucius-encounter'),
    p('arthur','Receives a large facial wound in the mutual exchange.','gave him a large wound','sessoine-arthur-lucius-encounter'),
  ],'The wound is actual, consistent with the loss of the true scabbard. No cheek side, eye loss or recovery is specified in this stroke.'],
  ['Arthur’s stroke at Lucius','direct',[
    p('arthur','Answers with Excalibur, cleaving the emperor’s head down to the breast.','he smote him again with Excalibur','sessoine-arthur-lucius-encounter'),
    ['lucius','body','Falls dead from Arthur’s answering sword stroke.','sessoine-arthur-lucius-encounter','the emperor fell down dead'],
  ],'The death is explicit, unlike earlier threats to subdue either ruler. Arthur’s facial wound is not erased by the victory.'],
  ['The Roman host retreats','summary',[
    p('arthur','Leads pursuit after Lucius’s death.','King Arthur with all his knights followed','sessoine-roman-rout'),
    g('sessoine-pursuing-arthurian-knights','Chases and kills reachable fugitives.','slew down right all them that they might attain','sessoine-roman-rout'),
    g('sessoine-surviving-fleeing-romans','Flees when the emperor’s death is known.','all the Romans with all their host put them to flight',null),
  ],'More than one hundred thousand Roman dead is the source’s battle total, not an exact named casualty inventory. Flight and reachable victims leave explicit survival space for subsequent senators.'],
  ['The dead buried and wounded treated','summary',[
    p('arthur','Orders his own fallen buried by rank and the wounded treated without stint.','King Arthur did do ransack','sessoine-aftermath'),
    g('sessoine-treating-surgeons','Examines and treats the hurt under the royal order.','the surgeons do search their hurts','sessoine-aftermath'),
    g('sessoine-wounded-arthurian-survivors','Receives care after the battle.','them that were hurt','sessoine-aftermath'),
    ['sessoine-arthurian-fallen','body','Is buried according to estate and degree.','sessoine-aftermath','bury them that were slain of his retinue'],
  ],'Spare no medicines till whole is an instruction, not proof every wound heals in this instant. No individual burial names beyond earlier reports are supplied.'],
  ['The fallen rulers beside Lucius','direct',[
    p('arthur','Finds the fallen Roman leaders and orders preservation and heraldic identification.','the king rode straight to the place','sessoine-roman-royal-bodies'),
    ['lucius','body','Lies dead at the place where Arthur finds the fallen leaders.','sessoine-roman-royal-bodies','Emperor Lucius lay dead'],
    ['syria-sultan','body','Is found slain beside the defeated emperor.','sessoine-roman-royal-bodies','the Sultan of Syria'],
    ['egypt-ethiopia-royal-reading','body','Represents the source’s ambiguously worded Egypt/Ethiopia royal grouping.','sessoine-roman-royal-bodies','the King of Egypt and of Ethiopia'],
    ['sessoine-seventeen-other-kings','body','Is found among the other slain regional rulers.','sessoine-roman-royal-bodies','seventeen other kings'],
    ['sessoine-sixty-slain-senators','body','Is preserved and identified for transport with the royal dead.','sessoine-roman-royal-bodies','sixty senators of Rome'],
  ],'The wording says Egypt and Ethiopia and two noble kings, while also listing the Sultan: preserve its count/grammar ambiguity instead of creating a forced roster. Earlier sixteen allied kings versus these totals is not silently repaired. Sixty folds of cered cloth is embalming detail, not another sixty bodies.'],
  ['The charge to three survivors','direct',[
    p('arthur','Spares three senators on condition they deliver the dead and his tribute-defiance letters.','he found three senators which were on live','sessoine-roman-royal-bodies'),
    g('sessoine-three-surviving-senator-carriers','Receives the corpse-transport mission to Rome.','carry them with you unto great Rome','sessoine-roman-royal-bodies'),
  ],'Three living men are distinct from sixty dead senators. The Potestate and Senate are absent intended recipients. Threats for future tribute demands are not current executions of the carriers.'],
  ['The chariots depart for Rome','summary',[
    g('sessoine-three-surviving-senator-carriers','Leaves with the dead leaders in the ordered chariot procession.','the three senators aforesaid departed',null),
    ['lucius','body','Travels alone in the emperor’s heraldic car.',null,'Lucius in a car'],
    ['sessoine-transported-royal-and-senatorial-dead','body','Travels after the emperor, royal bodies paired in chariots and senators behind.',null,'all the said dead bodies'],
  ],'The transported collective overlaps the individually identified bodies, not additional casualties. Direction toward Rome is not yet arrival; Arthur stays with his host.'],
  ['The tribute message before Rome’s council','direct',[
    g('sessoine-three-surviving-senator-carriers','Reaches Rome’s governing body and advises against further war.','showed their legation and message','rome-potestate-senate'),
    p('rome-potestate','Receives Arthur’s defiant message with the Senate.','to the Potestate','rome-potestate-senate'),
    g('rome-receiving-senate','Hears the loss report and warning about Arthur’s strength.','and Senate','rome-potestate-senate'),
  ],'The report of bodies and defeat is delivered; Arthur is still absent despite the approaching threat. The counsellors’ comparisons to all earthly princes remain their claims.'],
]},{book:5,chapter:9,scenes:[
  ['The march into Tuscany','summary',[
    p('arthur','Leads the campaign through the named northern regions and across the mountains into Tuscany.','King Arthur and his noble knights','tuscany-campaign-region'),
    g('arthur-italian-campaign-knights','Accompanies the long multi-region advance.','his noble knights','tuscany-campaign-region'),
  ],'Lorraine, Brabant, Flanders, Haut Almaine and Lombardy are successive source route stages, not one co-located province or a modern route optimized to erase the narrative sequence.'],
  ['The unnamed city under siege','direct',[
    p('arthur','Besieges a Tuscan city that refuses submission and orders repeated assaults.','King Arthur besieged it','arthur-unnamed-tuscan-siege'),
    g('arthur-tuscan-besieging-host','Maintains the prolonged siege.','lay long about it','arthur-unnamed-tuscan-siege'),
    g('unnamed-tuscan-city-defenders','Defends the city valiantly.','they within defended them valiantly','unnamed-tuscan-city-inside'),
  ],'The city is unnamed; it must not be called Urbino, Milan or Rome just because they appear later. Defenders and besiegers have opposite sides of the wall.'],
  ['The foraging order','direct',[
    p('arthur','Orders Florence’s party to take enemy livestock because provisions are short.','the king called Sir Florence','arthur-unnamed-tuscan-siege'),
    ...[['florence-roman-forager','Sir Florence'],['gawaine','Sir Gawaine'],['wisshard','Sir Wisshard'],['clegis','Sir Clegis'],['cleremond','Sir Cleremond'],['cardiff-foraging-captain','the Captain of Cardiff']].map(([id,name],i)=>p(id,`Is assigned to the livestock-foraging expedition (${i+1} of six named roles).`,name,'arthur-unnamed-tuscan-siege')),
  ],'The named group is to be assembled under the order; named commanders are not proof all later unnamed men fit in this tent. Florence is not automatically the later son of Gawaine with the same name. The cattle are reported in enemy woods, not physically delivered already.'],
  ['The meadow lodging','summary',[
    ...['florence-roman-forager','gawaine','wisshard','clegis','cleremond','cardiff-foraging-captain'].map((id,i)=>p(id,`Travels with the foragers and rests overnight in the meadow (${i+1} of six commissioned figures).`,'these knights made them ready','tuscan-foragers-meadow')),
    g('tuscan-other-foraging-companions','Shares the overnight meadow rest after the wooded route.','these knights','tuscan-foragers-meadow'),
  ],'The preceding commission supplies the named party and other followers. They are away from Arthur’s stationary siege; no travel to a named town is given.'],
  ['Gawaine slips away at dawn','direct',[
    p('gawaine','Leaves the sleeping fellowship secretly at daybreak to seek an adventure.','stole away from his fellowship',null),
  ],'The others remain at the meadow. His solitary departure matters for the next two-person encounter and does not include the former young guide.'],
  ['The knight and page by the wood','direct',[
    p('gawaine','Sees a richly armed rider accompanied only by a page.','he was ware of a man armed','gawaine-priamus-woodside'),
    p('priamus','Rides easily beside the wood with a three-griffin shield.','sitting on a strong courser','gawaine-priamus-woodside'),
    p('priamus-page','Carries the knight’s large spear as his sole visible attendant.','a page bearing a mighty spear','gawaine-priamus-woodside'),
  ],'Priamus is named next chapter. Three griffins are heraldic figures on a shield, not actual animals. His nearby hidden followers are not yet seen with this rider.'],
  ['The challenge by the wood','direct',[
    p('gawaine','Challenges the stranger’s origin and warns him to prepare.','said Gawaine','gawaine-priamus-woodside'),
    p('priamus','Says he is from Tuscany and threatens to take the stranger prisoner.','he was of Tuscany','gawaine-priamus-woodside'),
  ],'Both exchange boasts; no capture or injury occurs yet. Gawaine has not identified himself, so Priamus cannot know he is fighting Arthur’s nephew at this point.'],
]},{book:5,chapter:10,scenes:[
  ['The first course by the wood','direct',[
    p('gawaine','Receives a shoulder spear wound and draws his sword after the charge.','through their shields into their shoulders','gawaine-priamus-woodside'),
    p('priamus','Is also pierced in the shoulder and joins the sword exchange.','pulled out their swords','gawaine-priamus-woodside'),
  ],'Both shoulder wounds are explicit, with no left/right specified. Fire from helmets is the striking description, not literal burning of the men.'],
  ['Galatine wounds the stranger','direct',[
    p('gawaine','Cuts through shield and mail with Galatine, opening a deep torso wound.','with Galatine his good sword','gawaine-priamus-woodside'),
    p('priamus','Suffers a wound exposing liver and lung.','men might see both liver and lung','gawaine-priamus-woodside'),
  ],'The severe wound is not an immediate death; he continues the encounter and later heals both men. Galatine remains Gawaine’s own weapon, not Excalibur.'],
  ['The wound from the stranger’s sword','direct',[
    p('priamus','Answers with a reverse stroke that cuts a vein.','with an awke stroke','gawaine-priamus-woodside'),
    p('gawaine','Bleeds severely from the newly cut vein.','he bled sore','gawaine-priamus-woodside'),
  ],'The new bleeding wound is separate from the earlier shoulder penetration. The precise vein and limb are not named.'],
  ['The warning about bleeding','direct',[
    p('priamus','Warns the blade’s wounds cannot ordinarily be staunched.','whosomever is hurt with this blade','gawaine-priamus-woodside'),
    p('gawaine','Defies the warning but asks who can stop the bleeding.','answered Gawaine','gawaine-priamus-woodside'),
  ],'The medical impossibility is the knight’s supernatural claim, qualified by his subsequent offer of a remedy. No historical barber-surgeon is physically called into the wood.'],
  ['The request for help and baptism','direct',[
    p('priamus','Offers healing if Gawaine helps him become Christian.','that I may be christened','gawaine-priamus-woodside'),
    p('gawaine','Promises aid and asks the stranger’s mission and allegiance.','I grant, said Gawaine','gawaine-priamus-woodside'),
  ],'Conversion is requested and promised, not an actual baptism on this road. The later ceremony in V.12 remains the state-changing rite.'],
  ['Priamus names himself','direct',[
    p('priamus','Names himself, claims royal heroic ancestry and explains arriving with 140 knights.','my name is Priamus','gawaine-priamus-woodside'),
    p('gawaine','Hears the pedigree and request to identify himself.','tell me what thou art','gawaine-priamus-woodside'),
  ],'Alexander, Hector, Joshua and Maccabeus are asserted ancestors, not physically present people or validated modern genealogy. The absent royal father is not named. Alexandria, Africa and islands are claimed inheritance, not a current surveyed territory map.'],
  ['Gawaine’s false account of service','direct',[
    p('gawaine','Falsely describes himself as Arthur’s wardrobe servant recently promoted to yeoman.','I am no knight','gawaine-priamus-woodside'),
    p('priamus','Is dismayed by the supposed low rank and presses for a name.','said Priamus','gawaine-priamus-woodside'),
  ],'The job, promotion and hundred-pound gift are a deliberately false account, not actual employment and income history. No anonymous squire should replace Gawaine because he makes this claim.'],
  ['Gawaine gives his true name','direct',[
    p('gawaine','Names himself truthfully as a Round Table knight and claims ducal rank from Arthur.','my name is Sir Gawaine','gawaine-priamus-woodside'),
    p('priamus','Welcomes the truth and says he could not bear losing to a servant.','said Priamus','gawaine-priamus-woodside'),
  ],'His earlier low-status story is corrected now. The ducal dubbing is a present self-report, without a separately narrated earlier ceremony to invent. Priamus’s status prejudice remains his speech.'],
  ['The forces nearby reported','direct',[
    p('priamus','Warns of a sixty-thousand coalition nearby and one hundred followers ready at his page’s horn.','take heed to my page','gawaine-priamus-woodside'),
    p('gawaine','Receives the warning to leave while both are badly hurt.','it will harm us both','gawaine-priamus-woodside'),
    p('priamus-page','Is nearby with the potential signal horn.','my page, that he no horn blow','gawaine-priamus-woodside'),
  ],'The Duke of Lorraine, Lombard lords, Godard garrison and waiting knights are reported elsewhere. The page does not actually blow the horn. One hundred locally waiting versus 140 originally sent are not silently equated or reconciled.'],
  ['The crossing back to the meadow','summary',[
    p('gawaine','Crosses the water and reaches the resting foragers.','came to his fellows','tuscan-foragers-meadow'),
    p('priamus','Follows the injured Gawaine across to the meadow.','the knight followed him','tuscan-foragers-meadow'),
  ],'The water is unnamed and no bridge is given. The page is explicitly available for the remedy later, but his separate crossing is not described in this two-rider clause.'],
  ['Wisshard sees the wounds','direct',[
    p('wisshard','Runs weeping to the wounded Gawaine and asks what happened.','Sir Wisshard','tuscan-foragers-meadow'),
    p('gawaine','Explains the mutual injuries, promised salves and impending enemy threat.','Gawaine told','tuscan-foragers-meadow'),
    p('priamus','Is the identified present opponent referred to as that man.','foughten with that man','tuscan-foragers-meadow'),
  ],'Wisshard’s grief is not proof Gawaine died. Priamus is present as the man who followed to camp, not an offstage imaginary healer.'],
  ['The four waters brought by the page','direct',[
    p('priamus','Unarms and uses the four waters and balm to heal both fighters within an hour.','Priamus took from his page a vial','tuscan-foragers-meadow'),
    p('gawaine','Has his wounds washed and becomes completely whole within the hour.','both as whole as ever they were','tuscan-foragers-meadow'),
    p('priamus-page','Supplies the vial of the four waters.','from his page a vial','tuscan-foragers-meadow'),
  ],'Unlike vague treatment earlier, complete rapid healing of both men is explicitly narrated here. The waters’ paradise origin is the source’s sacred claim. The page has reached the meadow, though his intervening route was omitted.'],
  ['The foragers’ council','direct',[
    p('priamus','Warns the assembled party of the pledged rescue force and advises withdrawal.','Priamus told unto them','tuscan-foragers-meadow'),
    g('tuscan-assembled-foraging-council','Gathers at the trumpet and hears the warning.','they all assembled to council','tuscan-foragers-meadow'),
  ],'The new trumpet actually calls their own council; it is not the page’s threatened enemy signal. Reported hostile lords are not attending this council.'],
  ['Gawaine resolves to encounter the force','direct',[
    p('gawaine','Insists on meeting the enemy and assigns Florence to keep the reserve.','Sir Gawaine said','tuscan-foragers-meadow'),
    p('priamus','Warns that seven hundred are too few against the many concealed opponents.','said Priamus','tuscan-foragers-meadow'),
    p('florence-roman-forager','Is assigned to remain and command the stale.','Sir Florence shall abide still in this field','tuscan-foragers-meadow'),
    g('tuscan-seven-hundred-foraging-force','Receives the decision to risk engagement rather than withdraw.','ye are not past seven hundred','tuscan-foragers-meadow'),
  ],'The predicted livestock lure is not yet an observed event. Seven hundred is Priamus’s ceiling for the party, not a new exact total to which every later subgroup can be added without overlap. Their religious labels for the enemy are speaker language.'],
]},{book:5,chapter:11,scenes:[
  ['The herd driven out','direct',[
    p('florence-roman-forager','Calls Floridas and a hundred knights to drive out the herd.','Sir Florence called','tuscan-foragers-herd-field'),
    p('floridas','Joins Florence with the selected mounted company.','Sir Floridas','tuscan-foragers-herd-field'),
    g('florence-hundred-herd-knights','Assists in driving the livestock.','an hundred knights','tuscan-foragers-herd-field'),
    ['tuscan-foraged-herd','animal','Is driven from the contested woods.','tuscan-foragers-herd-field','the herd of beasts'],
  ],'The hundred is Florence’s stated group; Floridas may be included, not an automatic 101st. This is actual livestock movement after the warning of a lure.'],
  ['Ferant comes from the wood','direct',[
    p('ferant-spain','Rides from the woods and asks why Florence flees.','Sir Ferant of Spain','tuscan-foragers-herd-field'),
    p('florence-roman-forager','Is confronted by the mounted Ferant.','came to Sir Florence','tuscan-foragers-herd-field'),
    g('tuscan-seven-hundred-herd-followers','Follows in the newly stated seven-hundred force.','followed him seven hundred men of arms','tuscan-foragers-herd-field'),
  ],'The seven-hundred pronoun and its relation to the earlier party size are not resolved by arithmetic. Do not silently add 700 to the 100 or assume all are the same earlier foragers without canonical review.'],
  ['Florence meets Ferant','direct',[
    p('florence-roman-forager','Charges Ferant and breaks his neck with the spear stroke.','Sir Florence took his spear','tuscan-foragers-herd-field'),
    ['ferant-spain','body','Dies from the neck-breaking blow.','tuscan-foragers-herd-field','brake his neck bone'],
  ],'The next clause expressly avenges Ferant’s death. This is a different Roman-side knight from the earlier unnamed pursuer killed by Bors.'],
  ['The fight around the herd','direct',[
    p('florence-roman-forager','Maintains the reserve with his hundred through the fighting.','Sir Florence with his hundred knights','tuscan-foragers-herd-field'),
    g('florence-hundred-herd-knights','Fights to hold the stale despite the counterattack.','alway kept the stale','tuscan-foragers-herd-field'),
    g('ferant-avenging-enemy-fighters','Attacks to avenge Ferant, with deaths on both sides.','thought to avenge the death of Sir Ferant','tuscan-foragers-herd-field'),
  ],'The named reserve remains engaged rather than wholly idle behind the line. Many slain is not an exact new headcount or proof every earlier herd follower dies.'],
  ['Priamus asks Gawaine to move','direct',[
    p('priamus','Urges Gawaine to aid the heavily pressed fellowship.','Priamus the good knight','gawaine-tuscan-reserve-position'),
    p('gawaine','Refuses to move until a larger opposing force appears.','said Sir Gawaine','gawaine-tuscan-reserve-position'),
  ],'The two observe the fight from a distinct waiting position. Gawaine’s confidence about matching the present force is judgment, not a confirmed casualty or final victory.'],
  ['The larger force emerges','direct',[
    p('gawaine','Sees the larger reinforcement emerge.','he saw an earl','gawaine-tuscan-reserve-position'),
    p('ethelwold','Comes out of the wood with the fresh enemy force.','Sir Ethelwold','tuscan-foragers-herd-field'),
    p('duke-dutchmen','Advances with the earl and many thousands.','the duke of Dutchmen','tuscan-foragers-herd-field'),
    g('tuscan-larger-enemy-reinforcements','Enters the battle from the woods.','with many thousands','tuscan-foragers-herd-field'),
    g('priamus-rescuing-followers','Comes with the force still seeking their prince.','Priamus’ knights','tuscan-foragers-herd-field'),
  ],'The prince’s followers are explicitly with the arriving side; his personal conversion request does not automatically inform or transfer all of them to Arthur. The Duke of Dutchmen is not forced to be the previously reported Duke of Lorraine.'],
  ['Gawaine’s company joins the battle','direct',[
    p('gawaine','Encourages his company, joins the fight and claims twenty thousand fewer enemies.','said Sir Gawaine','tuscan-foragers-expanded-battle'),
    g('gawaine-tuscan-round-table-fighters','Charges, drives opponents back and causes the rout to begin.','the knights of the Table Round','tuscan-foragers-expanded-battle'),
    g('tuscan-recoiling-enemy-force','Reels and flees from the countercharge.','made them to recoil and flee',null),
  ],'The twenty-thousand reduction is Gawaine’s exclamation during battle, not a verified named death list. The general mutual deaths remain reported at group scale.'],
  ['Jubance and the loss of Gherard','direct',[
    p('jubance','Enters as a giant fighter and inflicts severe losses on Arthur’s men.','Jubance a giant','tuscan-foragers-expanded-battle'),
    ['gherard-wales','body','Is slain during Jubance’s destructive entry.','tuscan-foragers-expanded-battle','was slain Sir Gherard'],
    g('arthur-tuscan-rallying-fighters','Rallies and kills many opponents despite its losses.','our knights took heart','tuscan-foragers-expanded-battle'),
  ],'The passage associates Gherard’s death with the entry but does not allocate a separate named killing stroke. Jubance is not Galapas or either giant from the prior quests. His own death is not stated here.'],
  ['Priamus fights beside the fellowship','direct',[
    p('priamus','Fights under his pennon beside the Round Table and kills the Marquis of Moises land.','Sir Priamus slew the Marquis','tuscan-foragers-expanded-battle'),
    p('gawaine','Helps his fellows win the field.','Sir Gawaine with his fellows','tuscan-foragers-expanded-battle'),
    ['marquis-moises-land','body','Is slain by Priamus.','tuscan-foragers-expanded-battle','the Marquis of Moises land'],
    g('arthur-winning-tuscan-fellowship','Gains the field after the hard encounter.','they had the field','tuscan-foragers-expanded-battle'),
  ],'Priamus personally changes sides in actual fighting before formal baptism. The fate and knowledge of each earlier rescue follower are not individually described.'],
  ['The loss of Gawaine’s ward','direct',[
    ['chestelaine-gawaine-ward','body','Dies in the battle as Gawaine’s young ward.','tuscan-foragers-expanded-battle','Sir Chestelaine, a child and ward of Sir Gawaine slain'],
    g('tuscan-battle-mourning-fellows','Mourns the ward, whose death is soon avenged.','much sorrow made','tuscan-foragers-expanded-battle'),
    ['tuscan-fallen-lombard-and-other-lords','body','Remains dead on the field when the fight ends.','tuscan-foragers-expanded-battle','many lords of Lombardy and Saracens left dead'],
  ],'The ward’s exact age, killer and avenger are not given. Child does not specify an infant. No unnamed revenge episode is added merely because the narrator says avenged.'],
  ['The secured camp and spoils','direct',[
    p('florence-roman-forager','Secures the surviving force and takes abundant livestock and treasure.','Sir Florence and Sir Gawaine','tuscan-foragers-secured-camp'),
    p('gawaine','Shares the safe lodging and seizure of supplies.','harboured surely their people','tuscan-foragers-secured-camp'),
    g('arthur-surviving-tuscan-foragers','Lodges under the two commanders after victory.','their people','tuscan-foragers-secured-camp'),
  ],'The supplies are actually acquired, with no exact monetary sum or named individual ownership. This is not proof the battle dead are restored among the housed survivors.'],
  ['The return to the siege','direct',[
    p('arthur','Receives the returning foragers and their report while still besieging the city.','King Arthur, which lay still at the siege','arthur-unnamed-tuscan-siege'),
    p('florence-roman-forager','Returns and presents prisoners with the adventure account.','they presented their prisoners','arthur-unnamed-tuscan-siege'),
    p('gawaine','Rejoins Arthur with the victorious foraging party.','returned unto King Arthur','arthur-unnamed-tuscan-siege'),
    g('tuscan-returned-foraging-prisoners','Is presented to the king after the battle.','their prisoners','arthur-unnamed-tuscan-siege'),
  ],'Priamus stands apart as a voluntary prospective convert in the next scene, not merely one of these coerced captives. Arthur did not accompany the whole foraging battle; his siege continued.'],
]},{book:5,chapter:12,scenes:[
  ['Arthur asks about Priamus','direct',[
    p('arthur','Notices Priamus standing apart and asks about his status.','he that standeth by himself','arthur-unnamed-tuscan-siege'),
    p('gawaine','Explains Priamus’s aid and requests baptism for him.','said Gawaine','arthur-unnamed-tuscan-siege'),
    p('priamus','Stands at the camp as the man who yielded to God and Gawaine for conversion.','him seemeth no prisoner','arthur-unnamed-tuscan-siege'),
  ],'Arthur correctly distinguishes him from the captive group. Gawaine’s praise is attributed assessment; baptism is still requested rather than already performed.'],
  ['Priamus’s baptism and appointment','direct',[
    p('arthur','Orders Priamus christened and appoints him duke and Round Table knight.','the king let him anon be christened','arthur-unnamed-tuscan-siege'),
    p('priamus','Receives baptism retaining his name, then ducal and table honours.','made him a duke and knight of the Table Round','arthur-unnamed-tuscan-siege'),
  ],'This is the actual rite, separate from the earlier conversion wish. No named priest officiates in the text. Later conflicting attribution of the baptism must not silently replace this narrated ceremony.'],
  ['The city assaulted','direct',[
    p('arthur','Orders the assault on the resisting city.','the king let do cry assault','arthur-unnamed-tuscan-siege'),
    g('arthur-tuscan-city-assault-force','Raises ladders, breaks walls and fills the ditch for entry.','rearing of ladders, breaking of walls','unnamed-tuscan-city-walls'),
  ],'The engineering and assault are actual. The city remains unnamed rather than silently becoming the later Urbino. Civilian slaughter is feared next, not stated completed by this clause.'],
  ['The women’s appeal for the city','direct',[
    p('unnamed-tuscan-city-duchess','Leads the plea to spare innocents and accept surrender.','came out a duchess','unnamed-tuscan-city-surrender'),
    p('clarisin-countess','Kneels with the duchess asking protection.','Clarisin the countess','unnamed-tuscan-city-surrender'),
    g('tuscan-surrender-appealing-ladies','Accompanies the appeal for the city.','many ladies and damosels','unnamed-tuscan-city-surrender'),
    p('arthur','Receives the kneeling request to halt the assault.','before King Arthur','unnamed-tuscan-city-surrender'),
  ],'The threatened guiltless deaths are not a completed massacre. This duchess is living and distinct from Howell’s murdered wife.'],
  ['Arthur grants protection','direct',[
    p('arthur','Assures safety for the women and dependants while reserving judgment over the duke.','there shall none of my subjects misdo you','unnamed-tuscan-city-surrender'),
    p('unnamed-tuscan-city-duchess','Receives protection despite her husband’s pending judgment.','Madam','unnamed-tuscan-city-surrender'),
  ],'Protection does not acquit the duke, nor does it prove all future soldiers obey. The directly addressed woman leads the prior plea; the wider group is covered without individually repeated names.'],
  ['The keys delivered','direct',[
    p('arthur','Stops the assault and accepts the surrendered city’s keys.','commanded to leave the assault','unnamed-tuscan-city-surrender'),
    p('unnamed-tuscan-duke-eldest-son','Brings the keys, kneels and asks grace.','the duke’s oldest son','unnamed-tuscan-city-surrender'),
  ],'The keys actually change custody. The eldest son is unnamed and should not be confused with Constantine or other known royal sons.'],
  ['The duke’s custody and the settlement','summary',[
    p('arthur','Seizes the city, orders the duke’s lifelong captivity and assigns family maintenance.','the king seized the town','unnamed-tuscan-city-settlement'),
    p('unnamed-tuscan-city-duke','Is taken prisoner and sent toward Dover for lifelong confinement.','sent him to Dover',null),
    g('tuscan-settlement-assenting-arthurian-lords','Approves the seizure and settlement.','by assent of his lords','unnamed-tuscan-city-settlement'),
  ],'The duchess and children receive assigned rents; they are not made dead or necessarily present in this administrative summary. Sending the duke does not supply a witnessed Dover arrival or a named escort route.'],
  ['The journey toward Rome','summary',[
    p('arthur','Appoints regional governors and begins the advance toward Rome.','he took his journey toward Rome',null),
    p('floris-roman-outrider','Is sent ahead with Floridas and five hundred men.','Sir Floris',null),
    p('floridas','Shares the advance command in the five-hundred force.','Sir Floridas tofore',null),
    g('arthur-five-hundred-rome-outriders','Goes ahead under the two named knights.','five hundred men of arms',null),
  ],'Floris is not automatically Florence the earlier forager without explicit variant review. Regional appointments are real but no named new governors are supplied here. The destination has not yet been conquered by this departure.'],
  ['The outriders’ ambush at Urbino','direct',[
    p('floris-roman-outrider','Reaches Urbino and arranges an ambush for the sortie.','came to the city of Urbino','urbino-outrider-ambush'),
    p('floridas','Participates in the advance force’s ambush and skirmish.','laid there a bushment','urbino-outrider-ambush'),
    g('arthur-five-hundred-rome-outriders','Draws the town’s people into a skirmish.','skirmished with the fore-riders','urbino-town-approach'),
    g('urbino-sortie-fighters','Issues from the city against the approaching riders.','issued out much people','urbino-town-approach'),
  ],'The ambush and exposed fore-riders are two components of one force, not five hundred at each location. No exact named individual is assigned to the lure versus hidden detachment.'],
  ['The bridge and town taken','direct',[
    g('arthur-five-hundred-rome-outriders','Breaks from concealment, takes the bridge and town, and raises Arthur’s banner.','won the bridge, and after the town','urbino-captured-town'),
  ],'Urbino is now captured, distinct from the earlier unnamed Tuscan city. No specific death count or sack is narrated. The banner indicates royal possession, not Arthur’s personal arrival yet.'],
  ['Arthur sees his banner at Urbino','direct',[
    p('arthur','Sees the banner from a hill and orders strict protection against sexual assault.','none of his liege men should defoul nor lie by','urbino-approach-hill'),
  ],'The king learns of the capture from the visible banner before entering. The protective prohibition is an order, not evidence an assault already occurred or blanket permission for consensual encounters.'],
  ['Arthur enters the castle','direct',[
    p('arthur','Enters the castle, comforts the sorrowful and appoints a captain.','he passed to the castle','urbino-castle'),
    p('urbino-appointed-british-captain','Receives the city’s command as a knight of Arthur’s own country.','ordained there a captain','urbino-castle'),
    g('urbino-sorrowful-inhabitants','Receives the king’s consolation.','them that were in sorrow','urbino-castle'),
  ],'The captain is unnamed and not automatically Cardiff’s earlier foraging captain. Consolation and occupation do not mean every townsman willingly approved the conquest.'],
  ['Milan’s submission by message','summary',[
    g('milan-submitting-civic-authorities','Sends money and promises homage, lands and a yearly million in gold.','they of Milan heard','milan-city'),
  ],'Arthur is an absent recipient of this dispatch. The annual payment is promised, not every year’s funds already received. Pleasance, Pavia, Petersaint and Tremble are the source’s claimed associated lands and ports, requiring cautious historical-geographic mapping.'],
  ['The route through Tuscany to the vale','summary',[
    p('arthur','Takes or devastates places on the route through Tuscany, Spolute and Viterbe to the vine valley.','Vale of Vicecount among the vines','vale-of-vicecount'),
    g('arthur-italian-conquest-host','Advances with the king along the submitted or resisting towns.','winneth towns and castles','vale-of-vicecount'),
  ],'The route names and violence are retained. Do not identify an unnamed destroyed village or replace the narrative order with a modern optimized itinerary.'],
  ['The message sent to Rome','direct',[
    p('arthur','Asks through a message whether the senators will acknowledge his lordship.','he sent to the senators','vale-of-vicecount'),
  ],'The senators are still absent recipients. No named envoy or arrived Roman audience is supplied by the sending clause.'],
  ['The senators and cardinals request peace','direct',[
    g('rome-surviving-peace-senators','Comes on a Saturday to request peace and six weeks for preparations.','all the senators that were left on live','arthur-rome-peace-approach-court'),
    g('rome-peace-requesting-cardinals','Joins the peace offer and proposed imperial coronation.','the noblest cardinals','arthur-rome-peace-approach-court'),
    p('arthur','Receives the formal Roman request for peace.','came unto King Arthur','arthur-rome-peace-approach-court'),
  ],'The assembly moves to Arthur, not necessarily inside Rome yet. All remaining senators is a surviving subset after the explicit earlier dead and carriers; their individual identities are not supplied.'],
  ['The Christmas coronation agreed','direct',[
    p('arthur','Agrees to the proposed coronation at Christmas and a Round Table gathering.','I assent, said the king','arthur-rome-peace-approach-court'),
    g('rome-surviving-peace-senators','Prepares for the king’s enthronement after assent.','the senators made ready','rome-coronation-preparations'),
  ],'Christmas and the earlier requested six weeks are source scheduling statements without a modern year. Agreement and preparations are not the actual crowning yet.'],
  ['The coronation in Rome','direct',[
    p('arthur','Enters Rome at the appointed time and is crowned emperor.','was crowned emperor by the pope’s hand','rome-imperial-coronation'),
    p('arthur-coronating-pope','Performs the imperial coronation.','by the pope’s hand','rome-imperial-coronation'),
    g('arthur-roman-coronation-beneficiary-knights','Receives subsequent lands and realms according to service.','unto his servants and knights','rome-imperial-coronation'),
  ],'The pope is unnamed and must not be assigned a historical identity from an invented date. The romance’s imperial coronation is narrated fact within the story, not an assertion about verified British history. The subsequent stay and grants are compressed.'],
  ['The Lorraine grant','direct',[
    p('arthur','Gives Priamus the duchy of Lorraine and distributes further honours.','he gave to Sir Priamus the duchy of Lorraine','rome-imperial-court'),
    p('priamus','Accepts Lorraine and promises lifelong service.','he thanked him','rome-imperial-court'),
  ],'The grant is actual, unlike Priamus’s earlier claimed inherited domains. No exact map boundaries are supplied and no second baptism occurs.'],
  ['The request to return home','direct',[
    g('arthur-homeward-requesting-lords-knights','Assembles to ask leave to return to long-absent households.','all his knights and lords assembled','rome-imperial-court'),
    p('arthur','Hears the request after the campaign’s stated completion.','afore him','rome-imperial-court'),
  ],'The wives are absent people at home, not a present court group. No one daring future war is the followers’ celebratory claim, not an absolute eternal state.'],
  ['The return prepared','summary',[
    p('arthur','Authorizes the homeward journey and prohibits unpaid taking on pain of death.','return we into England',null),
    g('arthur-homeward-roman-campaign-company','Packs harness, baggage and carts for departure.','trussing of harness and baggage',null),
  ],'The protection applies to supplies and property en route. It is an actual order but no punishment for a specific soldier is narrated. The route to England is not completed until the following landing.'],
  ['The English homecoming','summary',[
    p('arthur','Crosses the sea, lands at Sandwich and is welcomed through the realm.','landed at Sandwich','sandwich-homecoming'),
    p('guenever','Comes to meet her husband at the landing.','Queen Guenever his wife came and met him','sandwich-homecoming'),
    g('arthur-homecoming-welcoming-commons','Receives the returning king with gifts in cities and boroughs.','all his commons in every city and burgh',null),
  ],'The landing and wider civic receptions span separate places. The queen is physically reunited now after remaining behind; she did not accompany the Roman campaign. The full closing colophon is retained.'],
]}]
