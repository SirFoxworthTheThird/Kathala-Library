const scene=(title,place,cast,findings,mode=place==='narrative-commentary'?'commentary':'direct')=>[title,cast.map(([id,status,evidence])=>[id,status,place,evidence]),findings,mode]
export const presenceBookFive = [
  {book:5,chapter:1,scenes:[
    scene('The royal feast and Roman embassy','arthur-roman-embassy-hall',[
      ['arthur','Receives twelve elderly Roman envoys during a royal feast.','he sitting in his throne royal'],
    ],'The twelve bear olive branches and demand tribute for Lucius. Lucius, Julius Caesar and Arthur’s alleged tribute-paying predecessors are absent subjects of the embassy’s claim, not verified historical facts or physical attendees.'),
    scene('Arthur calls for deliberation','arthur-roman-embassy-hall',[
      ['arthur','Orders the ambassadors to withdraw while he consults his council.','commanded them to withdraw'],
    ],'Withdrawal is ordered before the threatened attack; no embassy member has been killed.'),
    scene('The threatened attack on the envoys','arthur-roman-embassy-hall',[],
      'Unnamed younger knights threaten to kill the envoys for insulting Arthur. This is an interrupted intention, not twelve actual deaths.'),
    scene('Arthur protects the embassy','arthur-roman-embassy-hall',[
      ['arthur','Forbids harm to the envoys and orders full hospitality under an escort.','do them any harm'],
      ['roman-embassy-lodging-escort','Is assigned to conduct the envoys to their lodging.','commanded a knight to bring them'],
    ],'The escort is unnamed here; the later Cador departure assignment does not prove this knight is Cador. Protection and hospitality do not mean acceptance of the tribute demand.'),
    scene('The council on Rome’s demand','arthur-roman-war-council',[
      ['arthur','Convenes the lords and refuses to pay tribute.','I will never pay truage'],
      ['cador-cornwall','Speaks first in favour of war and the prospect of honour.','Sir Cador of Cornwall spake first'],
    ],'The ambassadors have withdrawn and are not part of the internal council. The full fellowship is a collective, not proof every future member already attends.'),
    scene('Arthur’s claim to the empire','arthur-roman-war-council',[
      ['arthur','Claims imperial succession through earlier British rulers.','right to claim the title of the empire'],
    ],'Belinus, Brenius, Constantine and Heleine are historical or legendary subjects of his argument, not living council members. Arthur’s asserted right remains his political claim.'),
  ]},
  {book:5,chapter:2,scenes:[
    scene('Anguish’s pledge','arthur-roman-war-council',[
      ['anguish-scotland','Promises twenty thousand men at his own expense and urges resistance.','King Anguish of Scotland'],
    ],'Arthur remains the addressee. Preserve the Scottish designation rather than silently merging this ruler with the later Anguish of Ireland solely by name.'),
    scene('The further allied pledges','arthur-roman-war-council',[
      ['arthur','Thanks the allies for their promises of troops.','King Arthur thanked them'],
      ['king-little-britain','Promises thirty thousand men.','the king of Little Britain'],
      ['lord-west-wales','Promises a further thirty thousand.','the lord of West Wales'],
      ['uwaine-morgan-son','Is named among the allies pledging thirty thousand with their cousins.','Sir Uwaine'],
      ['ider-uwaine-son-claim','Is named Ider with the text’s sonship wording.','Sir Ider his son'],
      ['launcelot','Joins the pledges of a great multitude.','Sir Launcelot with all other promised'],
    ],'Troop pledges are not armies already assembled in the hall. Uwaine’s identity and Ider’s stated sonship need final chronology review; retain the wording rather than infer genealogy from later namesakes.'),
    scene('Arthur summons the envoys for his answer','arthur-roman-war-council',[
      ['arthur','Thanks his supporters and summons the envoys back to hear his answer.','let call the ambassadors'],
    ],'The summons precedes the ambassadors’ return to the royal audience.'),
    scene('The answer to Lucius','arthur-roman-embassy-hall',[
      ['arthur','Rejects tribute and announces his intention to claim the empire by force.','I am delibered and fully concluded'],
    ],'The twelve envoys hear the public answer before the assembled lords. Lucius remains absent in Rome; this is not an already completed conquest.'),
    scene('The envoys’ gifts and escort','arthur-roman-embassy-hall',[
      ['arthur','Orders gifts and payment of expenses and assigns Cador to escort the embassy out.','assigned Sir Cador'],
      ['cador-cornwall','Receives the departure escort assignment.','to convey them out of the land'],
    ],'The treasurer is an unnamed office-holder receiving the payment command. Cador’s assigned endpoint is out of Britain, not the entire Roman journey.'),
    scene('The embassy’s return journey','lucius-roman-court',[],
      'The twelve envoys depart through Sandwich, Flanders, Almaine, the mountains and Italy, reach Lucius and report Arthur’s answer. These sequential locations are a route, not simultaneous co-location.'),
    scene('Lucius hears the answer','lucius-roman-court',[
      ['lucius','Angrily receives the embassy’s report and says he expected Arthur’s obedience.','Emperor Lucius had well understood'],
    ],'Arthur is an absent subject of the report. The envoys remain the same returned party, not twelve new men.'),
    scene('The senator’s account of Arthur’s court','lucius-roman-court',[
      ['roman-embassy-senator','Warns Lucius about Arthur’s power and recounts the New Year court.','one of the senators'],
    ],'One of the twelve is distinguished as spokesman, not an extra thirteenth envoy. Nine serving kings belong to his recollection of Arthur’s court; they are not present in Rome.'),
    scene('Lucius orders a levy','lucius-roman-court',[
      ['lucius','Plans a pre-Easter advance and sends messengers to imperial subjects and allies.','I shall send for them all'],
    ],'The far-reaching geographical list expresses the romance’s imperial geography. Do not present its claimed Roman rule as verified history, or treat every named region as an assembled character.'),
    scene('The coalition at Rome','rome-coalition-assembly',[
      ['lucius','Readies his forces as sixteen kings and other commanders assemble near Rome.','he made ready his Romans'],
    ],'The coalition is now assembled as a collective. Its kings are unnamed; inventing sixteen identities or modern national stereotypes is unsupported.'),
    scene('The emperor’s giant guard','rome-coalition-assembly',[
      ['lucius','Has fifty giants assigned to guard him and break Arthur’s battle line.','fifty giants'],
    ],'The narrator attributes fiendish parentage to the giants. Keep that legendary claim distinct from the peoples in the geographic levy list.'),
    scene('The march toward Cologne','cologne-nearby-castle',[
      ['lucius','Leads the march from Rome and captures and garrisons a castle near Cologne.','came unto Cologne'],
    ],'The two hundred garrison troops are a collective described by the source’s religious terms, not named individuals or proof of historical ethnic traits.'),
    scene('The advance toward Burgoyne','lucius-burgoyne-advance',[
      ['lucius','Orders the dispersed host to gather in Burgoyne and intends to attack Little Britain.','meet with him in Burgoyne'],
    ],'The sixty-mile breadth describes the host’s spread, not sixty miles of marching time. Arthur’s earlier conquests from Claudas are narrated background.'),
  ]},
  {book:5,chapter:3,scenes:[
    scene('The parliament summoned to York','arthur-york-summons',[
      ['arthur','Orders his retinue ready for a parliament at York at the octave of Hilary.','hold a parliament at York'],
    ],'The summons precedes the assembly. The medieval feast date is retained without forcing an unsupported calendar year.'),
    scene('The navy ordered to Sandwich','york-parliament',[
      ['arthur','Announces the imperial expedition as parliament orders the navy to Sandwich within fifteen days.','within fifteen days at Sandwich'],
    ],'The assembly is now at York. The ordered fleet has not already sailed or completed a conquest.'),
    scene('The two governors appointed','arthur-departure-assembly',[
      ['arthur','Entrusts realm and queen to Bawdwin and Constantine.','he resigned the rule'],
      ['bawdwin-britain','Is appointed to counsel and govern in Arthur’s absence.','Sir Bawdwin of Britain'],
      ['constantine-cador-son','Is appointed co-governor.','Sir Constantine, son to Sir Cador'],
      ['launcelot','Is angered by the arrangements.','Sir Launcelot was wroth'],
    ],'Constantine’s kingship after Arthur’s death is anticipation, not current succession. Tristram, Mark and Isould appear in a narrator’s explanation here despite Tristram’s later birth narrative; do not stage them at this assembly or invent an age repair.'),
    scene('Guenever at the departure','guenever-departure-chamber',[
      ['guenever','Swoons with sorrow and is carried to her chamber by ladies.','ladies bare her into her chamber'],
    ],'She remains alive. The unnamed attendants are present helpers; sorrow is not a death state.'),
    scene('Arthur’s conditional succession charge','arthur-mounted-departure',[
      ['arthur','Departs with the army and names Constantine heir only if he dies on the journey.','If I die in this journey'],
    ],'The conditional instruction is not an abdication, current death or coronation. The queen and governors stay behind rather than accompanying the army.'),
    scene('The fleet leaves Sandwich','sandwich-fleet-departure',[
      ['arthur','Embarks with the army and sails from Sandwich.','entered into the sea at Sandwich'],
    ],'The fleet contains several named vessel types as a group. No individual ship name or complete passenger roster is supplied.'),
  ]},
  {book:5,chapter:4,scenes:[
    scene('The king’s dream in the cabin','arthur-fleet-cabin',[
      ['arthur','Slumbers and dreams of a dragon defeating a boar over the sea.','lay in his cabin'],
    ],'Both beasts and the drowned people are dream images. They must not create a real dragon, boar, fleet disaster or character deaths in current reader state.'),
    scene('Arthur calls for an interpretation','arthur-fleet-cabin',[
      ['arthur','Wakes alarmed and summons a philosopher to interpret the dream.','sent anon for a wise philosopher'],
    ],'Waking ends the dream. The philosopher is summoned rather than present during the sleeping vision.'),
    scene('The philosopher interprets the dream','arthur-fleet-cabin',[
      ['arthur-dream-philosopher','Interprets the dragon as Arthur and the boar as a tyrant or possible giant.','betokeneth thine own person'],
    ],'Arthur listens. The interpretation offers alternatives; it is not a completed transformation of Arthur into a literal dragon or a present giant fight.'),
    scene('The landing at Barflete','barflete-landing',[
      ['arthur','Lands at Barflete and finds lords waiting as ordered.','arrived at Barflete in Flanders'],
    ],'The source calls Barflete in Flanders. Retain that geography rather than silently impose a modern Barfleur identification and false precise coordinates.'),
  ]},
  {book:5,chapter:5,scenes:[
    scene('The husbandman’s appeal','arthur-continental-camp',[
      ['arthur','Hears the countryman’s account of a giant’s killings and abduction.','Alas, said King Arthur'],
      ['saint-michael-husbandman','Appeals for rescue and revenge concerning Howell’s wife.','an husbandman of the country'],
    ],'The duchess’s death is initially the reporter’s supposition. The abduction and child killings are reported events, not physical acts in Arthur’s camp.'),
    scene('The two fires pointed out','arthur-continental-camp',[
      ['arthur','Asks where the giant can be found.','canst thou bring me'],
      ['saint-michael-husbandman','Points toward two fires at the giant’s haunt.','those two great fires'],
    ],'The countryman points out the place; he is not explicitly Arthur’s guide up the mountain.'),
    scene('The private order to Kay and Bedivere','arthur-camp-tent',[
      ['arthur','Secretly prepares an armed expedition after evensong.','he returned into his tent'],
      ['kay','Receives the order to prepare horses and armour.','Sir Kay and Sir Bedivere'],
      ['bedivere','Is chosen as the other companion for Saint Michael’s Mount.','them two only'],
    ],'The claimed pilgrimage conceals the rescue purpose from the wider army. Neither Guenever nor Howell is added to the three-person party.'),
    scene('The foot of Saint Michael’s Mount','saint-michael-mount-foot',[
      ['arthur','Rides with Kay and Bedivere, dismounts and orders them to wait below.','he would himself go up'],
      ['kay','Waits at the foot of the mount.','commanded them to tarry there'],
      ['bedivere','Remains below with the horses.','there they alighted'],
    ],'Arthur ascends alone; the companions do not witness the initial conversation or first blows.'),
    scene('The widow at the new grave','saint-michael-duchess-grave',[
      ['arthur','Finds a grieving widow beside a fresh grave.','King Arthur saluted her'],
      ['saint-michael-widow','Reports the duchess dead from the giant’s assault and warns Arthur.','here lieth a duchess dead'],
    ],'The report now identifies the grave as Howell’s wife’s. Her assault is not currently taking place; preserve it in prose without graphic artwork.'),
    scene('Arthur speaks with the widow','saint-michael-duchess-grave',[
      ['arthur','Claims to be an envoy from Arthur seeking terms with the giant.','I come from the noble conqueror'],
      ['saint-michael-widow','Warns that the giant disdains kings and covets Guenever.','fifteen kings'],
    ],'Arthur withholds his identity. Guenever remains in Britain; the bearded coat is described as the giant’s spoil, not Rience arriving on the mount.'),
    scene('The giant’s supper fire','saint-michael-giant-fire',[
      ['arthur','Finds the giant at his cannibal feast.','saw where he sat at supper'],
      ['saint-michael-giant','Sits by the fire feeding on human flesh.','gnawing on a limb'],
    ],'Three captive women tend the spits; twelve newborn victims are already killed. Record the horror accurately without explicit generated imagery or inventing victim names.'),
    scene('Arthur challenges the giant','saint-michael-giant-fire',[
      ['arthur','Condemns the murders and challenges the giant to fight.','arise and dress thee'],
    ],'The giant is the present addressee. Arthur’s threat is not yet the completed death.'),
    scene('The giant’s club stroke','saint-michael-giant-fire',[
      ['saint-michael-giant','Strikes Arthur with a club and is grievously cut in return.','took a great club'],
      ['arthur','Loses his coronal and cuts the giant’s belly in the exchange.','his coronal fell'],
    ],'The giant remains alive to grapple. The exact mutilation stays in the source text, with non-graphic editorial descriptions.'),
    scene('The wrestling hold','saint-michael-giant-fire',[
      ['saint-michael-giant','Drops the club and crushes Arthur in a wrestling hold.','threw away his club'],
      ['arthur','Is caught in the giant’s arms and hurt in the ribs.','crushed his ribs'],
    ],'No immediate cure is supplied; the dropped club stays available for later collection.'),
    scene('The captive women call for help','saint-michael-giant-fire',[],
      'The three women kneel and pray for Arthur during the struggle. They are physical witnesses, not the dream beasts or an arriving rescue force.'),
    scene('The struggle down the hillside','saint-michael-hillside-to-sea-mark',[
      ['arthur','Rolls downhill wrestling and repeatedly stabs with his dagger.','Arthur smote him with his dagger'],
      ['saint-michael-giant','Rolls with Arthur down to the sea mark.','rolled down the hill'],
    ],'The weapon is now a dagger; Arthur’s sword and shield are left above. The downward movement explains how the waiting knights encounter the pair.'),
    scene('Kay and Bedivere free Arthur','saint-michael-mount-foot',[
      ['kay','Helps loosen the giant’s hold when the struggle reaches the waiting place.','they came and loosed him'],
      ['bedivere','Frees Arthur with Kay while guarding the horse.','kept Arthur’s horse'],
      ['arthur','Is released from the giant’s arms by his companions.','king fast in the giant’s arms'],
    ],'The two helpers have not retroactively climbed the mountain or witnessed the entire duel.'),
    scene('The head and spoils ordered','saint-michael-mount-foot',[
      ['arthur','Orders Kay to take the giant’s head to Howell and both knights to retrieve his gear.','commanded Sir Kay'],
      ['kay','Receives the head-taking and message assignment.','smite off the giant’s head'],
      ['bedivere','Is ordered with Kay to fetch the abandoned sword, shield and club.','go ye two up to the mountain'],
    ],'Arthur calls the enemy slain. His earlier Araby giant is a retrospective comparison, not another opponent here. He asks only the coat and club, allowing the other spoils.'),
    scene('The spoils brought back to the host','arthur-continental-camp',[
      ['kay','Returns with the retrieved club, coat and some treasure.','knights fetched the club and the kirtle'],
      ['bedivere','Helps bring the spoils back to the army.','returned again to the host'],
    ],'The collection is shown, but the exact delivery of the head to Howell is not separately narrated.'),
    scene('The people’s thanks and the church foundation','arthur-continental-camp',[
      ['arthur','Redirects thanks to God, distributes wealth and commissions a church through Howell.','commanded his cousin Howell'],
      ['howell-brittany','Receives the commission for a Saint Michael church on the hill.','should ordain for a church'],
    ],'The church is ordered, not instantly available as a completed interior. The dead duchess does not return with the grateful people.'),
    scene('The camp in Champayne','champayne-valley-camp',[
      ['arthur','Moves the army next morning and pitches camp in Champayne.','came into Champayne'],
    ],'This is a new military camp, distinct from the mountain foot and earlier landing.'),
    scene('The two messengers at dinner','champayne-valley-camp',[
      ['arthur','Hears urgent news of Lucius’s devastation while dining.','the king being set at his dinner'],
      ['marshal-france','Arrives as one of two messengers reporting the invasion.','one was Marshal of France'],
      ['marshal-companion-messenger','Accompanies the Marshal in the urgent report.','two messengers'],
    ],'Lucius and the threatened towns are absent subjects. The possible future surrender is conditional on lack of relief, not already complete.'),
  ]},
  {book:5,chapter:6,scenes:[
    scene('The four envoys commissioned','champayne-valley-camp',[
      ['arthur','Commissions four knights to demand Lucius leave his lands.','commanded them to go straight'],
      ['gawaine','Receives the embassy assignment.','Sir Gawaine'],
      ['bors-younger','Is summoned among the four envoys.','Sir Bors'],
      ['lionel','Is commissioned with his companions.','Sir Lionel'],
      ['bedivere','Joins the four-man mission.','Sir Bedivere'],
    ],'This Sir Bors is a knight in the younger generation, not King Bors, Ban’s brother. The king’s command is delivered before the journey.'),
    scene('The Roman pavilions by the river','lucius-riverside-camp-approach',[
      ['gawaine','Rides with the party and sees the Roman encampment.','these noble knights dressed them'],
      ['bors-younger','Approaches the pavilions with the other three.','when they came to the green wood'],
      ['lionel','Travels toward the camp beside the river.','pavilions set in a meadow'],
      ['bedivere','Joins the approach to the eagle-marked imperial tent.','emperor’s pavilion was in the middle'],
    ],'The eagle is the emperor’s displayed emblem, not a newly introduced animal companion.'),
    scene('Two envoys and a hidden reserve','lucius-riverside-camp',[
      ['gawaine','Goes forward to deliver the demand with Bors.','Sir Gawaine and Sir Bors'],
      ['bors-younger','Joins the two-man public embassy.','to do the message'],
      ['lionel','Waits concealed in reserve with Bedivere.','left in a bushment'],
      ['bedivere','Remains in the hidden reserve.','Sir Lionel and Sir Bedivere'],
    ],'The endpoint contains two distinct positions. Do not put the reserve inside Lucius’s tent.'),
    scene('The message to Lucius','lucius-imperial-pavilion',[
      ['gawaine','Delivers Arthur’s demand and angrily offers personal combat.','I had lever than all France'],
      ['bors-younger','Joins the demand and challenge.','so had I, said Sir Bors'],
      ['lucius','Refuses and promises to subdue Arthur’s lands.','I shall subdue him'],
    ],'Lionel and Bedivere remain concealed. Arthur is the absent sender, not a third speaker at the audience.'),
    scene('Gainus’s insult','lucius-imperial-pavilion',[
      ['gainus','Insults the British envoys as boastful.','Sir Gainus, nigh cousin'],
    ],'Gainus is Lucius’s near cousin, newly named here. Gawaine and Bors hear the insult during the continuing audience.'),
    scene('Gawaine’s stroke and flight','lucius-camp-to-ambush-route',[
      ['gawaine','Beheads Gainus and flees with Bors to the reserve.','smote off his head'],
      ['gainus','Is killed by Gawaine at the embassy.','his head'],
      ['bors-younger','Escapes with Gawaine through woods and water.','turned their horses'],
      ['lionel','Waits where the returning envoys reach the reserve.','Sir Lionel and Sir Bedivere were hovyng'],
      ['bedivere','Is found at the hidden reserve.','were hovyng'],
    ],'The killing breaches the diplomatic encounter; do not recast it as a sanctioned duel or leave Gainus alive in later pursuit.'),
    scene('The pursuit toward the wood','roman-pursuit-wood',[
      ['bors-younger','Turns and kills an unnamed pursuing knight with his spear.','he smote through the body'],
    ],'The pursuer is explicitly dead. This is not Gainus killed a second time.'),
    scene('Caliburn in the pursuit','roman-pursuit-wood',[
      ['caliburn-pavie','Unhorses several knights before Bors kills him.','Caliburn one of the strongest of Pavie'],
      ['bors-younger','Kills Caliburn through the breast.','fell down dead'],
    ],'Caliburn is a named man of Pavia here, not another name for Arthur’s sword. Unnamed additional British knights appear in the expanded fight without a narrated reinforcement route.'),
    scene('Feldenak meets Gawaine','roman-pursuit-wood',[
      ['feldenak','Attacks to avenge Gainus and is struck down fatally.','revenge the death of Gainus'],
      ['gawaine','Cuts through Feldenak’s head and returns to the reserve.','till it came to his breast'],
    ],'Feldenak is distinct from Caliburn and the earlier unnamed pursuer.'),
    scene('The reserve breaks from ambush','roman-reserve-counterattack',[],
      'The concealed reserve attacks and drives Romans back to their tents. Lionel and Bedivere belong to that established reserve; the fighting has expanded beyond the original four envoys.'),
    scene('Bors and Berel captured','roman-renewed-battle',[
      ['bors-younger','Is taken prisoner in the renewed Roman attack.','Sir Bors and Sir Berel were taken'],
      ['berel','Is captured alongside Bors.','Sir Berel'],
    ],'Berel first appears in this expanded fight. No death occurs at capture; both are rescued next.'),
    scene('Gawaine and Idrus go to the rescue','roman-prisoner-rescue',[
      ['gawaine','Draws Galatine and frees Bors from his captor.','pulled out Galatine'],
      ['idrus','Joins Gawaine’s pursuit of the captors.','Sir Idrus the good knight'],
      ['bors-younger','Is freed and returned to his fellows.','took Sir Bors from him'],
    ],'Idrus is named separately from the earlier Ider; spelling similarity alone does not approve a merger. Galatine is Gawaine’s sword, not Excalibur.'),
    scene('Berel freed by Idrus','roman-prisoner-rescue',[
      ['idrus','Rescues Berel in the parallel action.','Sir Idrus in likewise rescued'],
      ['berel','Is released from captivity.','rescued Sir Berel'],
    ],'Both captured knights are now free; Berel’s later death belongs to the next battle.'),
    scene('The request for succour','roman-renewed-battle',[
      ['gawaine','Sends for Arthur’s help while severely wounded.','I am sore wounded'],
    ],'The unnamed messenger is sent away. The rich prisoners described as ransom assets are Roman captives, not the now-freed Bors and Berel.'),
    scene('Arthur receives the message','arthur-war-camp',[
      ['arthur','Hears the plea and assembles his army, but prisoners arrive before he leaves.','or he departed the prisoners were come'],
      ['gawaine-succour-messenger','Delivers the request to Arthur.','messenger came to the king'],
    ],'Arthur does not arrive as the decisive battlefield rescuer in this sequence; the fighting party wins before his departure.'),
    scene('The party returns victorious','arthur-war-camp',[
      ['gawaine','Returns victorious but badly hurt.','Sir Gawaine was sore hurt'],
    ],'The company returns with no man of worship lost in this encounter. Preserve that qualified claim alongside unnamed casualties rather than assume nobody was hurt.'),
    scene('Gawaine’s wounds tended','arthur-war-camp',[
      ['arthur','Orders Gawaine’s wounds examined and comforts him.','the king did do ransake his wounds'],
      ['gawaine','Receives treatment after the return.','comforted him'],
    ],'Treatment is not an explicit instant cure. The narrator’s ten-thousand Roman dead is a source claim, not a count independently verified by this audit.'),
    scene('The prisoners sent toward Paris','paris-prisoner-escort-departure',[
      ['arthur','Sends the prisoners toward Paris the next morning.','on the morn he sent all the prisoners'],
      ['launcelot','Commands the escort with Cador and many knights.','under the guard of Sir Launcelot'],
      ['cador-cornwall','Shares command of the prisoner escort.','Sir Cador'],
    ],'This begins a new escort action; it is not a retrospective claim that Launcelot delivered the earlier two-man embassy.'),
  ]},
  {book:5,chapter:7,scenes:[
    scene('Lucius orders the rescue ambush','lucius-war-camp',[
      ['lucius','Sends a large force to intercept the Roman captives en route to Paris.','sixty thousand men'],
    ],'The force is an ordered ambush, not yet an encounter at Lucius’s own camp.'),
    scene('The escort approaches the wood','paris-escort-wood-approach',[
      ['launcelot','Sends scouts into the wood before the escort passes.','sent certain knights to espy'],
      ['cador-cornwall','Commands the escort alongside Launcelot.','chieftains and governors'],
    ],'The scouts are an unnamed detached group; the prisoners remain under escort outside the discovered ambush.'),
    scene('The scouts discover the force','paris-escort-wood-approach',[
      ['launcelot','Receives the returning scouts’ report of sixty thousand Romans.','told Sir Launcelot'],
    ],'The report follows a real reconnaissance into the wood. The scouts return before Launcelot decides to engage.'),
    scene('The escort forms for battle','paris-escort-ambush-battle',[
      ['launcelot','Arrays ten thousand men and meets the larger force.','to the number of ten thousand'],
      ['king-lyly','Is named among the opposing leaders killed.','slain the king of Lyly'],
      ['aladuke','Is killed with the other named Roman-allied lords.','Aladuke'],
      ['herawd','Is killed in the ambush battle.','Herawd'],
      ['heringdale','Falls among the opposing leaders.','Heringdale'],
    ],'Cador remains joint commander, though this span singles out Launcelot. The three named lords are not an alternate naming of the king of Lyly.'),
    scene('Launcelot presses the Romans','paris-escort-ambush-battle',[
      ['launcelot','Fights until the surviving enemy flees.','put them all that abode alive to flight'],
    ],'The sheep, wolf and lion are comparisons, not real animal transformations or ethnic characterizations.'),
    scene('Arthur hears and rides to the field','paris-escort-battlefield',[
      ['arthur','Comes after hearing battle news and congratulates the already victorious knights.','had vanquished the battle'],
    ],'Arthur reaches the field after victory; this is not proof he personally fought the main escort action.'),
    scene('Cador’s account and casualty report','paris-escort-battlefield',[
      ['cador-cornwall','Praises Launcelot and reports Berel, Moris and Maurel dead.','told who of his knights were slain'],
      ['arthur','Receives Cador’s account of prowess and losses.','Sir, said Cador'],
    ],'Berel’s death is reported here after his earlier rescue, not contradicted by that rescue. Moris and Maurel are named dead without earlier individual battle beats.'),
    scene('Arthur’s judgement of the encounter','paris-escort-battlefield',[
      ['arthur','Weeps for the losses and criticizes fighting while badly outnumbered.','when they be overmatched'],
      ['launcelot','Defends the decision because shame could not be recovered.','Nay, said Launcelot'],
    ],'The disagreement remains unresolved in the dialogue. Praise of prowess does not erase Arthur’s criticism or the named deaths.'),
  ]},
  {book:5,chapter:8,scenes:[
    scene('The prisoners delivered to Paris','narrative-commentary',[], 'The opening confirms that the victorious escort brought its prisoners to Paris; it is not a second capture or an assumption that Lucius accompanied them.'),
    scene('The survivor reports to Lucius','lucius-war-camp',[
      ['roman-battle-survivor-senator','Advises retreat after escaping the escort battle.','a senator which escaped'],
      ['lucius','Rejects the advice as cowardice.','Fie on thee'],
    ],'This senator is not securely identified as the earlier embassy spokesman. Launcelot’s prowess is reported rather than physically demonstrated at Lucius’s camp.'),
    scene('Leomie sent ahead','lucius-war-camp',[
      ['lucius','Sends Leomie ahead with an army and promises to follow.','he sent forth a king'],
      ['leomie','Receives the advance command.','Sir Leomie'],
    ],'The advance does not itself report Leomie’s later fate.'),
    scene('Arthur’s array at Sessoine','sessoine-arthur-array',[
      ['arthur','Disperses his host and assigns Cador the rearward.','disperplyd his host'],
      ['cador-cornwall','Is assigned the rearward with selected knights.','take the rearward'],
      ['launcelot','Is ordered to attend Arthur personally.','Sir Launcelot'],
      ['bors-younger','Joins the royal attendance assignment.','Sir Bors'],
      ['kay','Is assigned near Arthur.','Sir Kay'],
      ['marrok','Receives the royal attendance duty.','Sir Marrok'],
      ['marhaus','Is named in Arthur’s personal company.','Sir Marhaus'],
    ],'Cador’s rearward is a different position from the royal group. The named instructions do not prove everyone stands in one shared spot after deployment.'),
    scene('Lucius enters the enclosed valley','sessoine-valley-roman-array',[
      ['lucius','Finds himself surrounded and exhorts the Romans before battle.','he might not flee'],
    ],'Arthur is visible across the field, not conversing with Lucius. The empire’s universal rule is Lucius’s rhetorical claim.'),
    scene('The hosts engage','sessoine-battlefield',[], 'Both armies clash with many wounded and dead. The narrator declines an exhaustive individual account; do not generate unsupported named kills from that summary.'),
    scene('Arthur with Excalibur','sessoine-battlefield',[
      ['arthur','Uses genuine Excalibur to reinforce endangered parts of his line.','drew out Excalibur'],
    ],'The sword survived Morgan’s theft attempt; the true scabbard remains lost in the lake. Do not regenerate it with the sword.'),
    scene('Arthur meets Galapas','sessoine-battlefield',[
      ['arthur','Cuts down the giant Galapas and beheads him.','smote off his head'],
      ['galapas','Is killed after losing both legs at the knees.','giant named Galapas'],
    ],'Galapas is distinct from the Saint Michael giant and Taulurd. Keep the event non-graphic in editorial descriptions and art.'),
    scene('Gawaine among the admirals','sessoine-battlefield',[
      ['gawaine','Kills three unnamed admirals in the prolonged battle.','slew three admirals'],
    ],'This combat follows treatment of his earlier wounds, but the text has not supplied an exact healing interval. The admirals are not named leaders borrowed from other battles.'),
    scene('Arthur closes with Lucius','sessoine-royal-combat',[
      ['arthur','Spots Lucius fighting and rides directly toward him.','anon he rode to him'],
      ['lucius','Fights vigorously before Arthur approaches.','did wonder with his own hands'],
    ],'The personal duel begins after the larger battle; the emperor is still alive.'),
    scene('Lucius wounds Arthur','sessoine-royal-combat',[
      ['lucius','Cuts Arthur across the face.','thwart the visage'],
      ['arthur','Suffers a large facial wound.','gave him a large wound'],
    ],'Arthur remains alive. The new wound differs from the earlier Accolon wounds and giant bruising.'),
    scene('Arthur’s stroke at Lucius','sessoine-royal-combat',[
      ['arthur','Kills Lucius with Excalibur.','smote him again with Excalibur'],
      ['lucius','Falls dead under the answering blow.','there ended his life'],
    ],'The emperor’s death is now explicit; all later physical appearances in this book are his corpse.'),
    scene('The Roman host retreats','sessoine-pursuit',[
      ['arthur','Pursues the fleeing Roman host after Lucius’s death.','followed the chase'],
    ],'The narrator claims more than one hundred thousand enemy dead. It is a romance claim, not independent historical population evidence.'),
    scene('The dead buried and wounded treated','sessoine-battlefield-aftercare',[
      ['arthur','Orders burial of his dead and full treatment of the wounded.','spare no salves nor medicines'],
    ],'Medical care is ordered until recovery; it does not make every wound vanish immediately or revive the dead.'),
    scene('The fallen rulers beside Lucius','sessoine-fallen-rulers',[
      ['arthur','Finds the fallen leaders and orders embalming and lead coffins.','chests of lead'],
      ['lucius','His corpse lies among the defeated rulers.','Emperor Lucius lay dead'],
    ],'The passage names Syria, Egypt and Ethiopia with wording that calls two rulers noble kings, followed by seventeen others and sixty senators. Preserve the literal grouping without fabricating an exact named casualty roster.'),
    scene('The charge to three survivors','sessoine-fallen-rulers',[
      ['arthur','Sends three living senators with the bodies and a threatening tribute message.','three senators which were on live'],
    ],'These three survivors differ from the sixty dead senators and the original twelve ambassadors unless the text identifies an overlap.'),
    scene('The chariots depart for Rome','sessoine-rome-funeral-route',[
      ['lucius','His corpse travels alone in an imperial-covered car.','body of Lucius in a car'],
    ],'Three living senators escort the procession; kings’ corpses follow in pairs. Arthur does not personally travel with this first embassy.'),
    scene('The tribute message before Rome’s council','rome-potestate-council',[], 'The three senators deliver the bodies and message to the Potestate and Senate and advise peace. Arthur is the absent sender; dead Lucius does not speak in the council.'),
  ]},
  {book:5,chapter:9,scenes:[
    scene('The march into Tuscany','arthur-italian-campaign-route',[
      ['arthur','Leads the army through the listed northern territories, over the mountains and into Tuscany.','after, into Tuscany'],
    ],'The itinerary is sequential and geographically difficult; retain the source order without replacing it with an invented historically plausible campaign.'),
    scene('The unnamed city under siege','tuscany-unnamed-city-siege',[
      ['arthur','Besieges a resistant city for a long time.','King Arthur besieged it'],
    ],'The city is unnamed. Do not identify it as Urbino, Milan or a modern city merely from regional proximity.'),
    scene('The foraging order','tuscany-siege-camp',[
      ['arthur','Orders a livestock foraging expedition under Florence.','they lacked victual'],
      ['florence','Receives the command and named companions.','called Sir Florence'],
    ],'Gawaine, Wisshard, Clegis, Cleremond and the Captain of Cardiff are assigned companions; naming them in the order does not put them on the distant foraging ground yet.'),
    scene('The meadow lodging','tuscany-foragers-meadow',[
      ['florence','Travels with the detachment and camps overnight.','these knights made them ready'],
      ['gawaine','Shares the meadow night before his private departure.','rested them and their horses'],
      ['wisshard','Is among the ordered foragers at the overnight camp.','all that night'],
      ['clegis','Travels in Florence’s commissioned party.','these knights'],
      ['cleremond','Lodges with the foragers.','there they rested'],
      ['cardiff-captain','Shares the expedition’s meadow camp.','rested them'],
    ],'The named party resolves from the preceding order and plural departure. The army and Arthur remain at the siege.'),
    scene('Gawaine slips away at dawn','gawaine-tuscany-dawn-route',[
      ['gawaine','Leaves the sleeping fellowship at dawn to seek an adventure.','stole away from his fellowship'],
    ],'His departure separates him from Florence’s party; do not keep all foragers in the following duel.'),
    scene('The knight and page by the wood','priamus-wood-edge',[
      ['priamus','Rides by the wood in heraldic armour with only a page.','a man armed, walking his horse'],
      ['priamus-page','Carries the stranger’s great spear.','a page bearing a mighty spear'],
      ['gawaine','Sees the heraldic knight and his page.','he was ware'],
    ],'The stranger is not named yet. Preserve his three gold griffins and other heraldry as observed appearance without exposing the later identity.'),
    scene('The challenge by the wood','priamus-wood-edge',[
      ['gawaine','Approaches and challenges the stranger’s boast.','make thee ready'],
      ['priamus','Claims Tuscany and threatens to take Gawaine prisoner.','he was of Tuscany'],
    ],'The page remains nearby. The threat is not a completed capture.'),
  ]},
  {book:5,chapter:10,scenes:[
    scene('The first course by the wood','priamus-wood-edge',[
      ['gawaine','Receives a shoulder wound in the joust then draws his sword.','into their shoulders'],
      ['priamus','Is likewise wounded before the sword combat.','each other through their shields'],
    ],'Both survive the mounted encounter. The page does not join the duel.'),
    scene('Galatine wounds the stranger','priamus-wood-edge',[
      ['gawaine','Cuts through the stranger’s shield and armour with Galatine.','Galatine his good sword'],
      ['priamus','Suffers a deep body wound.','a large wound'],
    ],'The source’s grave wound is retained; later miraculous healing does not justify omitting it.'),
    scene('The wound from the stranger’s sword','priamus-wood-edge',[
      ['priamus','Answers with a stroke that cuts Gawaine’s vein.','with an awke stroke'],
      ['gawaine','Bleeds heavily from the new wound.','he bled sore'],
    ],'The bleeding comes from this blade’s special effect, not a return of the earlier Roman-battle wound.'),
    scene('The warning about bleeding','priamus-wood-edge',[
      ['priamus','Warns that ordinary care cannot stop wounds from his blade.','never be staunched of bleeding'],
      ['gawaine','Refuses intimidation but asks who can stop the blood.','who may staunch my bleeding'],
    ],'The barbers of Brittany are a comparison, not medical attendants physically summoned to the wood.'),
    scene('The request for help and baptism','priamus-wood-edge',[
      ['priamus','Offers healing if Gawaine helps him become Christian.','I may be christened'],
      ['gawaine','Promises help and asks his identity.','to accomplish all thy desire'],
    ],'The promise precedes both healing and actual baptism. His willingness to convert is his stated request, not an already performed sacrament.'),
    scene('Priamus names himself','priamus-wood-edge',[
      ['priamus','Names himself, claims illustrious descent and describes his earlier pride.','my name is Priamus'],
    ],'Alexander, Hector, Joshua and Maccabaeus belong to his claimed lineage, not physical presence or independently certified genealogy. The seven-score knights are his reported original company.'),
    scene('Gawaine’s false account of service','priamus-wood-edge',[
      ['gawaine','Falsely describes himself as a wardrobe servant newly made yeoman.','I am no knight'],
      ['priamus','Expresses astonishment and asks his name.','tell thou me thy name'],
    ],'Do not downgrade Gawaine’s true rank or generate a new servant identity as a separate person. The claimed Yule gifts are part of his deception.'),
    scene('Gawaine gives his true name','priamus-wood-edge',[
      ['gawaine','Reveals his name and Round Table membership.','my name is Sir Gawaine'],
      ['priamus','Is relieved that a renowned knight rather than a servant bested him.','Now am I better pleased'],
    ],'Priamus learns the identity now. Gawaine also calls himself a duke; retain that claim without inventing an unrecorded ducal ceremony.'),
    scene('The forces nearby reported','priamus-wood-edge',[
      ['priamus','Warns of a nearby army and tells Gawaine to prevent his page sounding a horn.','take heed to my page'],
    ],'The page is present, while sixty thousand enemies and a hundred waiting retainers are reported nearby. The horn has not actually been blown.'),
    scene('The crossing back to the meadow','tuscany-foragers-meadow',[
      ['gawaine','Crosses water and returns to the foragers’ meadow.','rode over a water'],
      ['priamus','Follows Gawaine back to his companions.','the knight followed him'],
    ],'The page accompanies Priamus as confirmed by the healing scene. The exact crossing method is not given.'),
    scene('Wisshard sees the wounds','tuscany-foragers-meadow',[
      ['wisshard','Runs to Gawaine in distress and asks who wounded him.','Sir Wisshard was ware'],
      ['gawaine','Explains the duel, available healing and approaching danger.','Gawaine told how'],
    ],'The source distinguishes the present account from the already completed fight. Priamus remains the man Gawaine brought, not a captive newly fetched by Wisshard.'),
    scene('The four waters brought by the page','tuscany-foragers-meadow',[
      ['priamus','Uses the page’s vial and balm to heal both men within an hour.','within an hour after'],
      ['gawaine','Dismounts, unarms and receives the miraculous healing.','both as whole as ever'],
      ['priamus-page','Supplies the vial of four paradise waters.','took from his page a vial'],
    ],'Both wounds are now explicitly healed. Do not explain away the miracle as ordinary treatment or place the vial with Arthur at the siege.'),
    scene('The foragers’ council','tuscany-foragers-meadow',[
      ['priamus','Advises the assembled detachment to withdraw from the threatened force.','counselled them to withdraw'],
    ],'The trumpet calls the foragers to council; it is not necessarily the page’s forbidden horn summoning Priamus’s retainers.'),
    scene('Gawaine resolves to encounter the force','tuscany-foragers-meadow',[
      ['gawaine','Insists on an encounter and assigns Florence the reserve.','Sir Florence shall abide still'],
      ['priamus','Warns that the seven hundred are too few against the hidden forces.','not past seven hundred'],
    ],'Florence and the named foragers hear the council. The livestock lure is predicted, not already a completed ambush.'),
  ]},
  {book:5,chapter:11,scenes:[
    scene('The herd driven out','tuscany-foraging-battle',[
      ['florence','Calls Floridas and a hundred knights to drive out the herd.','Sir Florence called'],
      ['floridas','Joins Florence with the selected hundred.','Sir Floridas'],
    ],'The herd is livestock, not a cavalry charge or named personal mounts assigned to every knight.'),
    scene('Ferant comes from the wood','tuscany-foraging-battle',[
      ['ferant-spain','Rides out and challenges Florence’s apparent flight.','Sir Ferant of Spain'],
      ['florence','Faces Ferant after the herd movement.','came to Sir Florence'],
    ],'Seven hundred follow in the source’s wording; keep that movement without inventing a complete army roster.'),
    scene('Florence meets Ferant','tuscany-foraging-battle',[
      ['florence','Kills Ferant with a spear stroke.','smote him in the forehead'],
      ['ferant-spain','Dies with a broken neck.','brake his neck bone'],
    ],'The death is explicit from the following vengeance account; Ferant is not merely captured.'),
    scene('The fight around the herd','tuscany-foraging-battle',[
      ['florence','Holds the reserve with his hundred amid the attack.','alway kept the stale'],
    ],'The opponents avenge Ferant. Floridas’s continued participation follows the same detachment but is not separately described.'),
    scene('Priamus asks Gawaine to move','tuscany-foragers-reserve',[
      ['priamus','Urges Gawaine to help the engaged party.','succour his fellowship'],
      ['gawaine','Waits because he judges their numbers sufficient.','I shall not once move my horse'],
    ],'The two observe from the remaining company; Gawaine has not yet entered the battle.'),
    scene('The larger force emerges','tuscany-foraging-battle',[
      ['ethelwold','Emerges with the larger hostile force.','Sir Ethelwold'],
      ['duke-dutchmen','Comes from the wood with many thousands and Priamus’s knights.','duke of Dutchmen'],
    ],'Priamus’s former retainers initially arrive on the opposing side; shared service does not make every entrant an ally of Gawaine.'),
    scene('Gawaine’s company joins the battle','tuscany-foraging-battle',[
      ['gawaine','Encourages his men and attacks the larger force.','Then they began to wallop'],
    ],'The twenty-thousand reduction is Gawaine’s shouted claim. The text does not name individual deaths behind the number.'),
    scene('Jubance and the loss of Gherard','tuscany-foraging-battle',[
      ['jubance','Enters as a giant and kills among Arthur’s knights.','Jubance a giant'],
      ['gherard-wales','Is killed in the fighting.','slain Sir Gherard'],
    ],'Jubance is distinct from Galapas and the Saint Michael giant. The source does not assign a later death to him in this span.'),
    scene('Priamus fights beside the fellowship','tuscany-foraging-battle',[
      ['priamus','Joins the Round Table side and kills the Marquis of Moises land.','Sir Priamus slew the Marquis'],
      ['marquis-moises-land','Is killed by Priamus.','Marquis of Moises land'],
      ['gawaine','Wins the field with his companions.','they had the field'],
    ],'Priamus fights alongside the fellowship before his baptism and formal admission; cooperation does not advance either ceremony.'),
    scene('The loss of Gawaine’s ward','tuscany-foraging-battle',[
      ['chestelaine','Dies in the battle as Gawaine’s young ward.','a child and ward of Sir Gawaine slain'],
    ],'The killer and precise revenge are not named. Gawaine’s ward relationship is explicit, but no invented biological parentage is warranted.'),
    scene('The secured camp and spoils','tuscany-foragers-secured-camp',[
      ['florence','Secures the company and livestock with Gawaine.','harboured surely their people'],
      ['gawaine','Collects the spoils with Florence after the battle.','gold and silver'],
    ],'The recovered stock and treasure answer the original foraging order; personal distribution is not specified.'),
    scene('The return to the siege','tuscany-siege-camp',[
      ['gawaine','Returns with the party and prisoners to report.','recounted their adventures'],
      ['florence','Brings the expedition back to the siege.','returned unto King Arthur'],
      ['arthur','Receives the returning detachment while still besieging the city.','lay still at the siege'],
    ],'Priamus accompanies them as confirmed next chapter. Arthur did not leave the siege to win this foraging battle.'),
  ]},
  {book:5,chapter:12,scenes:[
    scene('Arthur asks about Priamus','tuscany-siege-camp',[
      ['arthur','Asks about the man standing apart who does not look like a prisoner.','him seemeth no prisoner'],
      ['gawaine','Praises Priamus and asks that he be baptized.','I pray you that he may be baptised'],
      ['priamus','Stands before Arthur with the returning party.','standeth by himself'],
    ],'Priamus’s request for conversion was earlier consent, not a completed baptism. Arthur learns the account from Gawaine now.'),
    scene('Priamus’s baptism and appointment','tuscany-siege-camp',[
      ['arthur','Orders baptism and makes Priamus a duke and Round Table knight.','made him a duke'],
      ['priamus','Is baptized under his existing name and admitted to the fellowship.','his first name Priamus'],
    ],'This is the actual ceremony and admission. Do not give him a second Christian name or make his earlier desire retroactively perform the baptism.'),
    scene('The city assaulted','tuscany-unnamed-city-walls',[
      ['arthur','Orders an assault with ladders, breached walls and a filled ditch.','cry assault to the city'],
    ],'The city remains unnamed and separate from the later explicitly named Urbino. The ordered attack has begun but surrender is still possible.'),
    scene('The women’s appeal for the city','tuscany-city-appeal',[
      ['tuscany-city-duchess','Kneels with the countess and other women to ask protection for the city.','Then came out a duchess'],
      ['clarisin','Joins the plea to avoid killing innocents in an assault.','Clarisin the countess'],
      ['arthur','Receives the kneeling deputation.','kneeling before King Arthur'],
    ],'The unnamed duchess is alive and distinct from Howell’s murdered wife. The ladies are not automatically all combatants or prisoners.'),
    scene('Arthur grants protection','tuscany-city-appeal',[
      ['arthur','Promises protection for the women and their dependants while reserving judgement on the duke.','the duke shall abide my judgment'],
    ],'The present duchess is the addressee. The duke is an absent subject of the reserved judgement, not yet in Arthur’s custody.'),
    scene('The keys delivered','tuscany-city-surrender',[
      ['arthur','Stops the assault and receives the keys.','commanded to leave the assault'],
      ['tuscany-duke-eldest-son','Kneels and delivers the city keys while asking grace.','duke’s oldest son'],
    ],'The eldest son is newly present. The keys are a surrender token transferred now; the source gives him no personal name.'),
    scene('The duke’s custody and the settlement','tuscany-city-settlement',[
      ['arthur','Takes the city, orders the duke imprisoned at Dover and assigns the family’s dower.','sent him to Dover'],
      ['tuscany-city-duke','Is seized and sent away for lifelong imprisonment.','abide prisoner term of his life'],
    ],'Departure under sentence does not prove immediate arrival at Dover or the duke’s death. The duchess and children receive support rather than being sent to prison with him.'),
    scene('The journey toward Rome','arthur-rome-campaign-route',[
      ['arthur','Establishes local rule and sends Floris and Floridas ahead with five hundred men.','Sir Floris and Sir Floridas'],
      ['floris','Receives the advance assignment.','sent Sir Floris'],
      ['floridas','Joins the five-hundred-man advance.','five hundred men of arms'],
    ],'Floris and Florence are not automatically merged solely by similar spelling. The advance precedes Arthur’s later sight of their captured city.'),
    scene('The outriders’ ambush at Urbino','urbino-advance-ambush',[
      ['floris','Reaches Urbino with the advance force and lays an ambush.','they came to the city of Urbino'],
      ['floridas','Joins the ambush and skirmishing plan.','laid there a bushment'],
    ],'The fore-riders draw out defenders; the hidden reserve is not physically identical to the exposed skirmishers.'),
    scene('The bridge and town taken','urbino-bridge-and-walls',[
      ['floris','Breaks from ambush with the advance force and wins bridge and town.','won the bridge'],
      ['floridas','Helps secure the city and raise Arthur’s banner.','set upon the walls the king’s banner'],
    ],'The bridge is a real approach feature distinct from the castle interior. Arthur is still following behind.'),
    scene('Arthur sees his banner at Urbino','urbino-overlook',[
      ['arthur','Recognizes the victory from the raised banner and forbids sexual violence.','none of his liege men should defoul'],
    ],'The protection order is explicit. Do not portray the city’s women as conquest spoils or invent an assault that the source does not narrate.'),
    scene('Arthur enters the castle','urbino-castle',[
      ['arthur','Enters, comforts the distressed and appoints a captain from his own country.','ordained there a captain'],
    ],'The captain is unnamed and distinct from the earlier Captain of Cardiff unless a later identification supplies evidence.'),
    scene('Milan’s submission by message','arthur-italian-campaign-court',[
      ['arthur','Receives Milan’s offered money, homage and annual payment.','sent to King Arthur great sums'],
    ],'The Milanese send terms from elsewhere; their listed dependencies are claims in the message, not places Arthur personally occupies at once. The million in gold is an annual promise, not centuries of collected revenue.'),
    scene('The route through Tuscany to the vale','vale-of-vicecount',[
      ['arthur','Campaigns through Tuscany, Spolute and Viterbe to the vine-filled vale.','Vale of Vicecount'],
    ],'The source again names Tuscany after earlier Tuscan actions. Retain the itinerary rather than silently rearrange it to match a modern map.'),
    scene('The message sent to Rome','vale-of-vicecount',[
      ['arthur','Asks the Roman senators whether they will acknowledge his lordship.','sent to the senators'],
    ],'The senators are absent recipients at this moment; the surrender deputation arrives next.'),
    scene('The senators and cardinals request peace','arthur-roman-peace-audience',[
      ['arthur','Receives the surviving senators and leading cardinals requesting peace and time to assemble Rome.','came unto King Arthur all the senators'],
    ],'The deputation asks six weeks before coronation. These living senators are not the sixty embalmed dead; the pope has not yet crowned Arthur.'),
    scene('The Christmas coronation agreed','arthur-roman-peace-audience',[
      ['arthur','Accepts the arrangements and fixes Christmas for the coronation and Round Table feast.','at Christmas there to be crowned'],
    ],'Agreement and preparations precede the actual ceremony. Preserve both the six-week request and Christmas without inventing an absolute year.'),
    scene('The coronation in Rome','rome-imperial-coronation',[
      ['arthur','Is crowned emperor in Rome and establishes his conquered holdings.','was crowned emperor'],
      ['arthur-coronation-pope','Performs the imperial crowning.','by the pope’s hand'],
    ],'The narrative explicitly marks this as romance. The pope is unnamed; do not supply a historical papal identity or treat the conquest as documented Roman history.'),
    scene('The Lorraine grant','rome-imperial-court',[
      ['arthur','Grants Priamus the duchy of Lorraine.','gave to Sir Priamus the duchy'],
      ['priamus','Thanks Arthur and pledges lifelong service.','serve him the days of his life'],
    ],'The specific territorial grant follows his earlier creation as a duke. It is not an automatic grant of his claimed ancestral Africa or Alexandria.'),
    scene('The request to return home','rome-imperial-court',[
      ['arthur','Hears his lords and knights ask to return to their families after the conquest.','all his knights and lords assembled'],
    ],'Their wives are absent subjects of the request. The completed campaign does not mean every later Arthurian war is already over.'),
    scene('The return prepared','arthur-homeward-campaign-route',[
      ['arthur','Agrees to return and forbids taking provisions without payment.','he should pay therefor'],
    ],'Baggage and harness are packed for travel. The payment rule is an order, not proof of a separately witnessed transaction at every stop.'),
    scene('The English homecoming','sandwich-royal-homecoming',[
      ['arthur','Crosses the sea and lands at Sandwich to a public welcome.','landed at Sandwich'],
      ['guenever','Comes to meet Arthur on his return.','Queen Guenever his wife came and met him'],
    ],'Guenever has remained in Britain during the war. Retain the printed closing transition to Book VI as source text without introducing Launcelot as a new arrival solely from the colophon.'),
  ]},
]
