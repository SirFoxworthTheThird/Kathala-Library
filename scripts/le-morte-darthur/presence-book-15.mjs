const scene=(title,place,cast,findings,mode='direct')=>[title,cast.map(([id,status,evidence])=>[id,status,place,evidence]),findings,mode]
export const presenceBookFifteen=[
  {book:15,chapter:1,scenes:[
    scene('The hermit supplies Launcelot with horse and equipment','launcelot-first-confessor-equipment-delivery',[
      ['launcelot-stone-wood-fig-confessor','Obtains a horse, helm and sword after keeping Launcelot three days.','three days'],
      ['launcelot','Receives replacement equipment before departure.','gat him an horse, an helm, and a sword'],
    ],'Actual supply now occurs. Three days differs from the earlier promise by tomorrow evening; preserve both statements.'),
    scene('Launcelot reaches another chapel','launcelot-white-clad-old-man-chapel',[
      ['launcelot','Departs at noon and greets an old man beside a chapel.','about the hour of noon'],
      ['launcelot-dead-hermit-chapel-good-man','Returns the greeting in rich white clothing.','clothed all in white full richly'],
    ],'This is a new living religious man, distinct from the confessor and the corpse inside.'),
    scene('The dead religious man in the fine white shirt','launcelot-dead-hermit-chapel-body',[
      ['launcelot','Enters and sees an old man dead in a fine white shirt.','an old man dead'],
      ['launcelot-dead-hermit-chapel-good-man','Initially judges the shirt a breach of the dead man’s order.','he brake the oath of his order'],
    ],'The corpse is Aguarus’s uncle, identity explained later. The observer’s initial moral judgment is subsequently corrected.'),
    scene('The fiend conjured with stole and book','launcelot-dead-hermit-chapel-conjuration',[
      ['launcelot-dead-hermit-chapel-good-man','Uses stole and book to conjure a horrible figure.','took a stole about his neck'],
      ['launcelot','Witnesses the conjuration.','the good man and Sir Launcelot'],
    ],'The fiend appears in this ritual, not as an ordinary member of the household.'),
    scene('The dead man’s salvation questioned','launcelot-dead-hermit-chapel-fiend-question',[
      ['dead-hermit-testifying-fiend','Declares the dead man saved rather than lost.','He is not lost but saved'],
      ['launcelot-dead-hermit-chapel-good-man','Questions how the apparent rule-breaking accords with salvation.','How may that be'],
    ],'Launcelot remains a witness; the corpse is not revived by the declaration.'),
    scene('The war between Aguarus and Earl de Vale recounted','dead-hermit-chapel-aguarus-war-account',[
      ['dead-hermit-testifying-fiend','Recounts Earl de Vale’s war against the dead man’s nephew Aguarus.','the which hight Aguarus'],
    ],'Aguarus and the earl are retrospective subjects, not physically present in the chapel.'),
    scene('The dead hermit’s intervention and victory recalled','dead-hermit-chapel-intervention-account',[
      ['dead-hermit-testifying-fiend','Explains the uncle’s intervention and capture of the earl and three lords.','three of his lords'],
    ],'The past capture is not a current custody event at the chapel; no present release or execution is supplied.'),
  ]},
  {book:15,chapter:2,scenes:[
    scene('The peace and the earl’s revenge recounted','dead-hermit-chapel-peace-revenge-account',[
      ['dead-hermit-testifying-fiend','Continues with the peace and the earl’s commissioning two nephews for revenge.','two of his nephews'],
    ],'The nephews are not the hermit’s nephew Aguarus. Keep their anonymous collective distinct.'),
    scene('The attempted murder after mass recalled','dead-hermit-chapel-sword-immunity-account',[
      ['dead-hermit-testifying-fiend','Describes the nephews’ failed sword attack after mass.','there would no sword bite on him'],
    ],'An embedded past assault; the living witnesses do not travel into its location.'),
    scene('The stripping, forced shirt and fire recalled','dead-hermit-chapel-forced-shirt-fire-account',[
      ['dead-hermit-testifying-fiend','Relates stripping the hair garment, forcing on the shirt and casting him into fire.','put upon him this shirt'],
    ],'The shirt was imposed by attackers, correcting the initial inference of voluntary rule-breaking. He survives through the night in the account.'),
    scene('The unburned body found dead','dead-hermit-chapel-body-recovery-account',[
      ['dead-hermit-testifying-fiend','Says he found the body dead yet unburned and brought it here.','I came and found him dead'],
    ],'Preserve the fiend’s first-person claim of recovery rather than silently assigning it to the living good man. The account establishes death without burned tissue.'),
    scene('The fiend departs in a tempest','dead-hermit-chapel-fiend-departure',[
      ['dead-hermit-testifying-fiend','Departs with a great tempest after completing the account.','departed with a great tempest'],
      ['launcelot','Is relieved with the good man.','Sir Launcelot more gladder'],
    ],'Return to direct chapel action; the religious host also remains physically present.'),
    scene('The night’s lodging and counsel about the Grail','launcelot-dead-hermit-chapel-night-counsel',[
      ['launcelot','Lodges overnight, identifies his quest and confirms prior confession.','Yea, sir, said Sir Launcelot'],
      ['launcelot-dead-hermit-chapel-good-man','Warns that sin still obstructs Grail sight and asks about confession.','Were ye confessed'],
    ],'The warning does not annul the earlier narrated absolution or prove a new physical blindness.'),
    scene('The dead hermit buried','dead-hermit-chapel-morning-burial',[
      ['launcelot-dead-hermit-chapel-good-man','Sings morning mass before the burial.','had sung his mass'],
      ['launcelot','Participates in the burial with his host.','they buried the dead man'],
    ],'The corpse’s endpoint changes from chapel to grave; precise grave placement is not given.'),
    scene('The hair garment and dietary penance accepted','launcelot-dead-hermit-chapel-hair-penance',[
      ['launcelot-dead-hermit-chapel-good-man','Prescribes the dead man’s hair garment, abstention from meat and wine, and daily mass when possible.','eat no flesh'],
      ['launcelot','Agrees to wear the garment against his skin.','I will do it'],
    ],'Hair means the penitential garment, not loose human hair. Agreement precedes actual putting on in the next cut.'),
    scene('Launcelot departs at evensong','launcelot-hair-garment-departure',[
      ['launcelot','Puts on the hair garment and departs at evensong.','took the hair and put it upon him'],
    ],'The garment is now actually worn. The living host stays behind.'),
    scene('The woman on the white palfrey predicts further revelation','launcelot-white-palfrey-prophetic-woman-road',[
      ['launcelot','Meets a woman in the forest and says he rides without a known destination.','I wot not whither I ride'],
      ['launcelot-white-palfrey-prophetic-woman','Recognizes his quest and predicts clearer sight.','yet shall ye see it more openly'],
    ],'The unnamed woman is not automatically any prior messenger. Future revelation is not achieved in this conversation.'),
    scene('The prediction of lodging on the following day','launcelot-white-palfrey-lodging-prediction',[
      ['launcelot','Asks for lodging and commends the woman to God.','commended her unto God'],
      ['launcelot-white-palfrey-prophetic-woman','Predicts no lodging tonight but good lodging tomorrow.','tomorn ye shall find harbour good'],
    ],'Their encounter ends; she is not a continuing travelling companion.'),
    scene('The night at the cross','launcelot-second-cross-night-arrival',[
      ['launcelot','Rides to a cross and makes it his lodging for the night.','took that for his host'],
    ],'This cross is not automatically the earlier theft location. No roofed accommodation is found.'),
  ]},
  {book:15,chapter:3,scenes:[
    scene('Launcelot makes camp and prays at the cross','launcelot-second-cross-camp',[
      ['launcelot','Pastures his horse, removes helm and shield, prays and sleeps.','put his horse to pasture'],
    ],'He wears the hair garment under his clothing unless later removed; no equipment theft occurs here.'),
    scene('The vision of the crowned company','launcelot-second-cross-crowned-vision',[
      ['launcelot','Dreams of a star-surrounded crowned man with seven kings and two knights worshipping the cross.','seven kings and two knights'],
    ],'Dream participants are not a physical visiting court. Their identities remain withheld until interpretation.'),
    scene('The heavenly blessing and the rebuke to one knight','launcelot-second-cross-heavenly-vision',[
      ['launcelot','Sees in vision an old man with angels bless the company and rebuke one knight.','a company of angels'],
    ],'The threatened confounding is conditional. The vision does not itself identify the rebuked knight by name in this cut.'),
    scene('Launcelot meets the knight who took his equipment','launcelot-original-equipment-taker-road',[
      ['launcelot','Rides until midday and meets the earlier taker of his equipment.','rode till midday'],
      ['grail-healed-cross-knight','Reappears as the same knight who took horse, helm and sword.','the same knight that took his horse'],
    ],'Link this man to the healed litter knight. The squire is not expressly present now.'),
    scene('The challenge and the knight unhorsed','launcelot-equipment-taker-joust',[
      ['launcelot','Challenges and violently unhorses the man.','great unkindness'],
      ['grail-healed-cross-knight','Falls with his horse and narrowly escapes a broken neck.','nigh broken his neck'],
    ],'Near-fatal is not dead. The horse also falls but is not killed.'),
    scene('Launcelot recovers his original horse','launcelot-original-horse-recovered',[
      ['launcelot','Remounts his original horse and ties the other horse to a tree for the fallen knight.','mounted upon his own horse'],
    ],'The replacement mount is now called the knight’s own horse despite the confessor having procured it; preserve that ownership wording without inventing a prior transaction. Recovery of the original helm and sword is not explicitly stated.'),
    scene('The lodging at another hermitage','launcelot-vision-interpreter-hermitage-arrival',[
      ['launcelot','Reaches another hermit at night, stays and feeds his horse what is available.','gave his horse such as he might get'],
      ['launcelot-crowned-vision-interpreter','Exchanges greetings and hosts him overnight.','each of them saluted other'],
    ],'Do not merge this new hermit with either earlier confessor or chapel host.'),
    scene('Launcelot asks for interpretation of his vision','launcelot-vision-interpreter-hermitage-question',[
      ['launcelot-crowned-vision-interpreter','Asks where his guest comes from.','Of whence be ye'],
      ['launcelot','Names himself and recounts the cross vision for counsel.','counsel me of a vision'],
    ],'The retelling does not cause the dream company to arrive physically.'),
  ]},
  {book:15,chapter:4,scenes:[
    scene('The hermit identifies the ancestral kings','launcelot-hermit-ancestral-kings-explanation',[
      ['launcelot-crowned-vision-interpreter','Names the seven ancestral kings and links them to Ban and Launcelot.','the last of the seven kings'],
    ],'The ancestry is a retrospective explanation, not physical presence. Nacien the ancestor is not automatically the contemporary quest hermit.'),
    scene('Launcelot and Galahad identified in the vision','launcelot-hermit-two-knights-explanation',[
      ['launcelot-crowned-vision-interpreter','Identifies Launcelot and Galahad as the vision’s two knights.','that is Sir Galahad'],
    ],'The son is absent; preserve the dream’s identity reveal here.'),
    scene('The counsel to acknowledge Galahad openly','launcelot-hermit-paternity-counsel',[
      ['launcelot','Asks about the declaration that Galahad is his son.','that good knight is my son'],
      ['launcelot-crowned-vision-interpreter','Urges public acknowledgement and avoidance of combat against him.','make thou it known openly'],
    ],'The injunction is not yet a narrated public announcement. His account of conception does not erase the earlier drugged deception.'),
    scene('The counsel on prayer and individual responsibility','launcelot-hermit-individual-responsibility',[
      ['launcelot','Wishes Galahad to pray for his freedom from sin.','should pray for me'],
      ['launcelot-crowned-vision-interpreter','Affirms prayer’s benefit but individual responsibility.','every each shall bear his own burden'],
    ],'No physical visit or current speech by Galahad occurs.'),
    scene('The painful night in the hair garment','launcelot-hermit-supper-hair-pain',[
      ['launcelot','Eats supper and endures the hair garment’s painful irritation.','grieved him full sore'],
      ['launcelot-crowned-vision-interpreter','Shares supper before the night’s rest.','Launcelot and he went to supper'],
    ],'The meal’s contents are not given; do not assume violation of the meat and wine restriction.'),
    scene('The morning departure','launcelot-vision-hermit-morning-departure',[
      ['launcelot','Hears mass, takes his arms and leaves next morning.','on the morn he heard his mass'],
    ],'The hermit stays behind; Launcelot’s original recovered horse remains his mount.'),
  ]},
  {book:15,chapter:5,scenes:[
    scene('Launcelot reaches the castle tournament','launcelot-black-white-tournament-plain',[
      ['launcelot','Rides off-road to a castle plain and sees roughly five hundred knights in opposing colours.','five hundred knights'],
    ],'The black and white companies are actual earthly knights as later explicitly explained, not a sleeping vision.'),
    scene('Launcelot chooses the weaker black-covered party','launcelot-black-party-tournament-entry',[
      ['launcelot','Joins the losing castle party and unhorses an opponent.','help there the weaker party'],
    ],'The named leaders are withheld until the recluse’s explanation. Falling horse and man are not necessarily killed.'),
    scene('Launcelot fights while the white knights surround him','launcelot-white-party-encirclement',[
      ['launcelot','Fights with his sword while the white knights surround and exhaust him.','for to tire him and wind him'],
    ],'The collective’s tactical pressure is explicit; do not inflate unspecified casualties into deaths.'),
    scene('Launcelot exhausted and taken into the forest','launcelot-tournament-forest-capture',[
      ['launcelot','Becomes unable to lift his arms and is led into the forest to dismount and rest.','he might not lift up his arms'],
    ],'The black castle party is defeated. His exhaustion is not the earlier enchantment or a permanent arm disability.'),
    scene('The claim that Launcelot is a prisoner','launcelot-tournament-forest-prison-claim',[
      ['launcelot','Is told the victors will hold him prisoner before they leave him.','we shall hold you in our prison'],
    ],'A claim of imprisonment is spoken, but no gaol or continuing escort is described; he subsequently rides away.'),
    scene('Launcelot grieves at his defeat','launcelot-tournament-forest-defeat-grief',[
      ['launcelot','Mourns the defeat and judges himself more sinful.','now I am shamed'],
    ],'His self-judgment is not independent proof of a new unreported offence.'),
    scene('The valley and the rest beneath an apple tree','launcelot-deep-valley-apple-tree',[
      ['launcelot','Rides to a valley, cannot ascend the mountain, dismounts and sleeps under an apple tree.','under an apple tree'],
    ],'No release is narrated between the prison claim and free riding. Preserve the gap without inventing a ransom or escape.'),
    scene('The sleeping vision of rebuke','launcelot-apple-tree-old-man-vision',[
      ['launcelot','Dreams an old man rebuking his unstable faith before vanishing.','Launcelot of evil faith and poor belief'],
    ],'The old man is a dream figure, not automatically a returning physical hermit.'),
    scene('Launcelot reaches the recluse’s chapel','launcelot-tournament-recluse-chapel-arrival',[
      ['launcelot','Remounts and approaches a chapel when called.','Then he took his horse'],
      ['launcelot-tournament-explaining-recluse','Calls him and asks his identity and quest.','where was a recluse'],
    ],'This female recluse is not automatically Percivale’s aunt. Her window overlooks the altar.'),
  ]},
  {book:15,chapter:6,scenes:[
    scene('Launcelot recounts the tournament and the sleeping vision','launcelot-recluse-tournament-retelling',[
      ['launcelot','Relates the tournament and subsequent dream and requests their meaning.','word by word'],
    ],'The recluse listens; retelling does not physically recreate either company.'),
    scene('The recluse distinguishes earthly and heavenly knighthood','launcelot-recluse-earthly-knights-explanation',[
      ['launcelot-tournament-explaining-recluse','Explicitly says the tournament was meaningful but not enchantment.','there was none enchantment'],
    ],'Respect the distinction: actual earthly contestants can carry religious symbolism.'),
    scene('Eliazar and Argustus identified','launcelot-recluse-tournament-leaders',[
      ['launcelot-tournament-explaining-recluse','Names white-clad Eliazar son of Pelles and black-clad Argustus son of Harlon.','Argustus, the son of King Harlon'],
    ],'The leaders are identified retrospectively, not present at her chapel. Eliazar is not silently merged with other sons of Pelles.'),
    scene('The black and white coverings interpreted','launcelot-recluse-colour-symbolism',[
      ['launcelot-tournament-explaining-recluse','Interprets black as unconfessed sin and white as virginity and chastity.','the covering betokeneth the sins'],
    ],'Interpretation does not supply individual sexual histories for every anonymous combatant.'),
    scene('Launcelot’s choice of party explained','launcelot-recluse-party-choice-rebuke',[
      ['launcelot-tournament-explaining-recluse','Rebukes his choice as pride and distrust.','for bobaunce and pride of the world'],
    ],'Keep her interpretation beside his earlier stated motive of helping the weaker party, without deleting either.'),
    scene('The Grail’s appearance to the white knights reported','launcelot-recluse-white-party-grail-report',[
      ['launcelot-tournament-explaining-recluse','Reports a Grail appearance to the white knights that Launcelot could not endure.','there appeared the Sangreal unto the white knights'],
    ],'This additional event is reported here and not directly witnessed in the tournament narration. Do not give Launcelot a successful Grail vision.'),
    scene('The vision’s warning explained','launcelot-recluse-vision-warning',[
      ['launcelot-tournament-explaining-recluse','Explains the dream as a warning against weak faith and pride.','if thou keep thee not'],
    ],'The threatened damnation remains conditional, not a completed endpoint.'),
    scene('Dinner and departure from the recluse','launcelot-recluse-dinner-valley-departure',[
      ['launcelot-tournament-explaining-recluse','Invites him to dinner.','commended Sir Launcelot to dinner'],
      ['launcelot','Dines and departs mounted to a valley with river and mountain.','after dinner he took his horse'],
    ],'No meat or wine is specified. The two individual endpoints separate after the meal.'),
    scene('The crossing of the river','launcelot-hideous-river-crossing',[
      ['launcelot','Enters the dangerous water with confidence in God.','he took it with good heart'],
    ],'The following cut confirms he reaches the far side.'),
    scene('The black rider strikes Launcelot’s horse down','launcelot-far-bank-black-rider',[
      ['launcelot','Reaches the far bank before his horse is struck down.','when he came over'],
      ['launcelot-black-riverbank-rider','Strikes the horse without speaking and disappears from view.','horse and man black as any bear'],
    ],'The horse is knocked down, not explicitly killed. The rider remains unnamed and is not automatically the black-steed thief or a fiend.'),
    scene('Launcelot gives thanks after the encounter','launcelot-far-bank-thanksgiving',[
      ['launcelot','Takes helm and shield and gives thanks.','thanked God of his adventure'],
    ],'No remounting or replacement horse is supplied before the retained transition to Gawaine’s book.'),
  ]},
]
