const scene=(title,place,cast,findings,mode='direct')=>[title,cast.map(([id,status,evidence])=>[id,status,place,evidence]),findings,mode]
export const presenceBookTwenty=[
  {book:20,chapter:1,scenes:[
    scene('The May season and the narrator’s forecast of ruin','narrative-commentary',[],
      'The narrator frames the May crisis and eventual destruction through Agravaine and Mordred’s surveillance. The ruin is foretold, not a current mass death; no exact year is fixed.','commentary'),
    scene('Agravaine accuses Launcelot before his brothers','agravaine-brothers-arthur-chamber-accusation',[
      ['agravaine','Publicly raises the lovers’ affair in Arthur’s chamber before the brothers and other hearing knights.','not in no counsel'],
    ],'Gawaine, Gaheris, Gareth and Mordred are the explicit brother company. The chamber belongs to Arthur, but his actual arrival occurs later; do not place him here yet.'),
    scene('Gawaine, Gaheris and Gareth refuse the scheme','gawaine-gaheris-gareth-scheme-refusal',[
      ['gawaine','Forbids discussion before him and refuses participation.','I will not be of your counsel'],
      ['gaheris','Refuses knowledge or support of Agravaine’s deeds.','Sir Gaheris'],
      ['gareth','Joins Gaheris’s explicit refusal.','Sir Gareth'],
    ],'Their dissent is known before Arthur enters; they do not secretly join the later fourteen.'),
    scene('Mordred supports disclosure and Gawaine warns of war','mordred-agravaine-gawaine-disclosure-debate',[
      ['mordred','Volunteers support for the disclosure.','Then will I'],
      ['gawaine','Warns of war and great allies for Launcelot.','many kings and great lords'],
      ['agravaine','Insists on telling Arthur whatever follows.','I will disclose it'],
    ],'The predicted war has not begun. The present conversation does not make every future ally an assembled combatant.'),
    scene('Launcelot’s past rescues recalled','gawaine-brothers-past-rescues-account',[
      ['gawaine','Recalls his rescue from Carados and the brothers’ rescue from Turquin.','saved my life'],
      ['agravaine','Still refuses to conceal the affair.','I will layne it no longer'],
    ],'Carados of the Dolorous Tower and Turquin remain dead historical opponents. The rescued 62 are a retrospective count, not people in Arthur’s room.'),
    scene('Arthur enters and the three dissenters depart','arthur-arrival-three-brothers-departure',[
      ['arthur','Enters during the dispute.','came to them King Arthur'],
      ['gawaine','Refuses further hearing and leaves grieving.','I will not hear your tales'],
      ['gareth','Leaves citing the debt to his knighting lord.','Sir Launcelot made me knight'],
      ['gaheris','Departs with the other two dissenters.','they three departed'],
      ['agravaine','Refuses to stop with Mordred.','Sir Agravaine and Sir Mordred'],
      ['mordred','Stays to press the matter before Arthur.','We will not'],
    ],'The cut spans arrivals and departures; final endpoints must separate the three leaving from king and two accusers remaining. Their ruin declaration is fear and prophecy, not actual destruction here.'),
  ]},
  {book:20,chapter:2,scenes:[
    scene('Agravaine and Mordred accuse Launcelot before Arthur','arthur-agravaine-mordred-affair-accusation',[
      ['arthur','Asks what caused the dispute.','what noise they made'],
      ['agravaine','Discloses the affair and offers to prove treason.','he is a traitor to your person'],
      ['mordred','Remains a co-accuser explicitly named in the speech.','my brother Sir Mordred'],
    ],'The three dissenters are now absent. The accusation is about the actual lovers, unlike the previous false charge against ten wounded escorts.'),
    scene('Arthur requires proof of the deed','arthur-affair-proof-requirement',[
      ['arthur','Insists on proof by catching the deed and fears unsupported challenge against Launcelot.','taken with the deed'],
    ],'The narrator states he suspected but was reluctant to hear the matter. His prior deeming is not a prior witnessed bedroom event.'),
    scene('The hunting absence and nighttime trap planned','arthur-agravaine-mordred-hunting-trap-plan',[
      ['agravaine','Proposes Arthur hunt and remain away overnight while twelve knights help seize Launcelot.','twelve knights of the Round Table'],
      ['arthur','Agrees and warns them to take reliable company.','take with you sure fellowship'],
      ['mordred','Joins the promised capture attempt.','my brother, Sir Mordred, and I'],
    ],'The plan threatens dead-or-alive capture, not an already delivered prisoner. Launcelot and queen do not hear this private agreement.'),
    scene('The fourteen assemble in Carlisle castle','carlisle-fourteen-knights-hidden-capture-party',[
      ['arthur','Rides hunting and sends the planned overnight absence message.','King Arthur rode on hunting'],
      ['agravaine','Hides in a Carlisle chamber with Mordred and twelve.','hid themself in a chamber'],
      ['mordred','Co-leads the hidden capture force.','Sir Mordred and Sir Agravaine'],
      ['colgrevance','Is anomalously listed again despite XVI.16 death.','Sir Colgrevance'],
      ['mador-de-la-porte','Joins the twelve helpers.','Sir Mador de la Porte'],
      ['gingalin','Is listed with the spelling Gingaline.','Sir Gingaline'],
      ['meliot','Is present as of Logris.','Sir Meliot de Logris'],
      ['petipase-winchelsea','Joins the hidden company.','Sir Petipase of Winchelsea'],
      ['galleron-galway','Is named among the twelve.','Sir Galleron of Galway'],
      ['melion-mountain','Is separately listed from Meliot.','Sir Melion of the Mountain'],
      ['astamore','Joins under the Astamore spelling.','Sir Astamore'],
      ['gromore-somir-joure','Is listed with this specific epithet.','Sir Gromore Somir Joure'],
      ['curselaine','Is a named helper.','Sir Curselaine'],
      ['florence-gawaine-son','Is listed as Florence.','Sir Florence'],
      ['lovel-gawaine-son','Completes the twelve helper names.','Sir Lovel'],
    ],'Arthur leaves on a separate route, not in the hidden chamber. Fourteen is explicit. Colgrevance remains continuity conflict, not approved resurrection; Gromore is not automatically Gromere son of Grummor without canonical review.'),
    scene('Launcelot announces his intended visit','launcelot-bors-carlisle-night-visit-plan',[
      ['launcelot','Tells Bors he plans to speak with the queen that night.','go that night'],
      ['bors-younger','Advises against going.','ye shall not go this night'],
    ],'A different private location from the concealed fourteen; no reason to place Bors inside their chamber.'),
    scene('Bors warns of the suspected trap','bors-launcelot-carlisle-trap-warning',[
      ['bors-younger','Suspects Arthur’s absence may conceal a watch and fears treachery.','peradventure he hath lain some watch'],
    ],'This is an inference rather than direct knowledge of the agreement or exact fourteen names.'),
    scene('Launcelot rejects the warning and prepares to go','launcelot-bors-warning-rejected',[
      ['launcelot','Insists on answering the queen’s summons briefly.','the queen hath sent for me'],
      ['bors-younger','Regrets the decision but wishes him safe return.','sound and safe again'],
    ],'Bors does not endorse or accompany the visit. The promised quick return is not accomplished before the trap springs.'),
  ]},
  {book:20,chapter:3,scenes:[
    scene('Launcelot enters the queen’s chamber unarmoured','launcelot-guenever-carlisle-chamber-night-entry',[
      ['launcelot','Carries his sword under his arm and enters in a mantle without armour.','took his sword under his arm'],
      ['guenever','Is together with him inside the chamber.','the queen and Launcelot were together'],
    ],'The narrator explicitly declines to say whether they were in bed or otherwise occupied. Do not invent a witnessed act of intercourse for this specific visit from the known earlier affair.'),
    scene('The fourteen armed knights cry treason outside','carlisle-queen-door-fourteen-armed-accusers',[
      ['agravaine','Cries the treason accusation at the chamber with the capture party.','Sir Agravaine'],
      ['mordred','Joins the shouted accusation.','Sir Mordred'],
    ],'The twelve named helpers from XX.2 are explicit continuing members; all fourteen are fully armed outside. Launcelot and queen remain inside behind the door.'),
    scene('Launcelot asks for armour and Guenever has none','launcelot-guenever-chamber-no-armour',[
      ['launcelot','Asks for armour to defend his body.','any armour within your chamber'],
      ['guenever','Has no armour or weapons and fears death and burning.','I have none armour'],
    ],'Her no-sword statement concerns the room’s supplies, not the sword he brought. Predicted deaths are not actual deaths.'),
    scene('The accusation continues at the door','agravaine-mordred-door-renewed-cries',[
      ['agravaine','Continues demanding Launcelot come out.','come out of the queen’s chamber'],
      ['mordred','Shares the repeated cries with Agravaine.','Sir Agravaine and Sir Mordred cried'],
      ['launcelot','Says the public shame is unbearable.','this shameful cry'],
    ],'Spatially split: accusers outside, lover inside. His preference for death over shame is speech, not an enacted fatal action.'),
    scene('Launcelot asks prayers and promises his kin’s protection','launcelot-guenever-final-embrace-contingency',[
      ['launcelot','Embraces and kisses her, asks prayers if killed and proposes refuge with his kin.','pray for my soul if'],
      ['guenever','Receives his embrace and contingency instructions.','took the queen in his arms'],
    ],'Bors, Lavaine and Urre are absent proposed protectors. Do not materialize a rescue party before it is actually assembled.'),
    scene('Guenever refuses life after Launcelot’s death','guenever-launcelot-death-contingency-refusal',[
      ['guenever','Says she would accept death rather than live after him.','an thou be slain'],
    ],'A conditional declaration, not present death or an actual self-injury.'),
    scene('Launcelot resolves to resist and prays for protection','launcelot-guenever-chamber-resistance-resolution',[
      ['launcelot','Resolves to defend his life and prays for protection.','Jesu be thou my shield'],
      ['guenever','Wishes the attackers would spare him even at her expense.','suffer you to escape'],
    ],'No shield physically appears from the prayer. He still has only his carried sword and mantle until the coming encounter supplies armour.'),
  ]},
  {book:20,chapter:4,scenes:[
    scene('Launcelot wraps his mantle as the door is battered','launcelot-queen-door-mantle-defence',[
      ['launcelot','Wraps his mantle around an arm while the attackers batter the door with a hall form.','wrapped his mantle'],
    ],'A form is the fetched bench-like implement, not a new living attacker. He remains otherwise unarmoured and the fourteen stay outside.'),
    scene('The offer to open the door','launcelot-queen-door-opening-parley',[
      ['launcelot','Offers to open if the battering stops.','I shall set open this door'],
    ],'The attackers collectively promise to spare him until Arthur; the promise is not an accomplished arrest or safe-conduct delivery.'),
    scene('Colgrevance admitted alone and killed','launcelot-colgrevance-queen-door-fatal-blow',[
      ['launcelot','Holds the narrow opening left-handed, parries and kills the first entrant.','with his left hand'],
      ['colgrevance','Enters as Colgrevance of Gore, strikes and falls dead inside.','dead within the chamber door'],
    ],'This second explicit Colgrevance death conflicts with XVI.16 and is already registered. Do not split the named man into invented duplicates to solve it.'),
    scene('Launcelot arms in Colgrevance’s harness','launcelot-guenever-ladies-colgrevance-armour',[
      ['launcelot','Pulls the corpse inside and puts on its armour.','Sir Colgrevance’s armour'],
      ['guenever','Helps arm him with her ladies.','help of the queen and her ladies'],
      ['agravaine','Continues shouting outside.','Sir Agravaine'],
      ['mordred','Joins the continued accusation.','Sir Mordred crying'],
    ],'Armour custody passes from corpse to defender. The ladies are explicitly physically present, unlike an assumed empty bedchamber; endpoints split across the door.'),
    scene('The offer to answer before Arthur next day','launcelot-armoured-door-next-day-offer',[
      ['launcelot','Offers to appear before Arthur tomorrow and answer accusations if the force withdraws.','as to-morn appear'],
    ],'His no-mal-engine claim is advocacy; the narrator had declined to specify this night’s activities. A promised appearance is not carried out in this cut.'),
    scene('The offer rejected and deadly force threatened','agravaine-mordred-door-parley-rejected',[
      ['agravaine','Rejects the offer and claims authority to kill or capture.','save thee or to slay thee'],
      ['mordred','Shares the refusal and threat.','Sir Agravaine and Sir Mordred'],
      ['launcelot','Ends the parley with a warning to defend themselves.','keep yourself'],
    ],'The attempted safe conduct has failed before the sortie; no execution by judgment occurs here.'),
    scene('Agravaine and the remaining fellows slain','launcelot-agravaine-chamber-door-sortie-killings',[
      ['launcelot','Opens fully, kills Agravaine first and strikes down the remaining fellows.','slew Sir Agravaine'],
      ['agravaine','Dies at the first blow of the sortie.','at the first buffet'],
    ],'The wording twelve of his fellows after Colgrevance’s prior death conflicts with fourteen original men and Mordred’s survival. Preserve the literal number without generating an extra unnamed victim. Named helpers require final casualty reconciliation, not blind roster subtraction.'),
    scene('Mordred wounded and escapes','mordred-chamber-sortie-wounded-flight',[
      ['mordred','Is wounded by Launcelot and flees alive.','he fled with all his might'],
      ['launcelot','Inflicts Mordred’s unspecified wound.','wounded Sir Mordred'],
    ],'No wound site or pursuit is supplied. This surviving witness is distinct from the slain companions.'),
    scene('Guenever chooses to remain and await judgment','launcelot-guenever-post-fight-stay-decision',[
      ['launcelot','Returns and offers immediate escape with her.','have you with me'],
      ['guenever','Chooses to remain and asks rescue only if condemned tomorrow.','That is not best'],
    ],'She does not flee at this point. The promised rescue is conditional on the king’s subsequent decision.'),
    scene('The rings exchanged and Launcelot returns to his lodging','launcelot-guenever-rings-lodging-return',[
      ['launcelot','Kisses her, exchanges rings and leaves for his lodging.','went until his lodging'],
      ['guenever','Gives and receives a ring before remaining behind.','either gave other a ring'],
    ],'Two current gifts are explicit, separate from the earlier messenger ring whose eventual return is unreported. Do not assume the same token is reused without evidence.'),
  ]},
  {book:20,chapter:5,scenes:[
    scene('Launcelot finds Bors and the supporters armed','launcelot-bors-lodging-armed-supporters',[
      ['launcelot','Returns to find armed supporters and asks why.','why be ye all armed'],
      ['bors-younger','Explains their disturbed sleep and suspicions led them to prepare aid.','we made us thus ready'],
    ],'The dreams of naked swords are reported experiences of the supporters, not an actual assault on sleeping men or proof they witnessed the chamber fight.'),
    scene('The chamber fight recounted to his allies','launcelot-bors-allies-chamber-fight-account',[
      ['launcelot','Explains his escape and warns that war now threatens all.','now is war come'],
    ],'Bors and unspecified supporters hear his account. Retelling does not resurrect slain opponents or cause a second chamber battle.'),
    scene('The supporters pledge loyalty in adversity','bors-supporters-launcelot-woe-weal-pledge',[
      ['bors-younger','Pledges shared adversity after shared prosperity.','take the woe with you'],
      ['launcelot','Thanks the supporters for their comfort.','Grant mercy'],
    ],'The wider collective agrees; this is commitment before the full named assembly, not a current battlefield attack.'),
    scene('Bors commissioned to identify allies before morning','launcelot-bors-pre-seven-allies-survey',[
      ['launcelot','Asks Bors to determine local friends and foes before day.','friends from my foes'],
      ['bors-younger','Promises results before seven.','or it be seven of the clock'],
    ],'The order sends Bors toward nearby lodgings; a deadline is not proof every later event occurs precisely at seven.'),
    scene('The named supporters assemble','launcelot-bors-named-armed-allies-assembly',[
      ['bors-younger','Summons the listed kinsmen and well-willers.','Then Sir Bors called'],
      ['lionel','Joins the armed allies.','Sir Lionel'],
      ['ector-de-maris','Assembles with Bors.','Sir Ector de Maris'],
      ['blamore','Is named in the mounted support.','Sir Blamore de Ganis'],
      ['bleoberis','Joins the same company.','Sir Bleoberis de Ganis'],
      ['gahalantine','Appears among the kin.','Sir Gahalantine'],
      ['galihodin','Is separately listed from Galihud.','Sir Galihodin'],
      ['galihud','Joins beside Galihodin.','Sir Galihud'],
      ['menaduke','Appears with the Menadeuke spelling.','Sir Menadeuke'],
      ['villiars-valiant','Is listed as Villiers.','Sir Villiers the valiant'],
      ['hebes-renoumes','Joins under the qualified name.','Sir Hebes le Renoumes'],
      ['lavaine','Assembles for Launcelot.','Sir Lavaine'],
      ['urre','Joins as of Hungary.','Sir Urre of Hungary'],
      ['nerovens','Is named as Nerounes.','Sir Nerounes'],
      ['plenorius','Supports the knight who made him.','Sir Plenorius'],
      ['harry-fise-lake','Is listed with Lake descent.','Harry le Fise du Lake'],
      ['selises-dolorous-tower','Assembles under the tower qualifier.','Sir Selises of the Dolorous Tower'],
      ['melias-lile','Is named directly as Melias de Lile.','Sir Melias de Lile'],
      ['bellangere-le-beuse','Is identified as Alisander and Alice’s son and Launcelot’s maternal kin.','Alice le Beale Pellerin'],
      ['palomides','Comes with his brother to support Launcelot.','Sir Palomides'],
      ['safere','Joins his brother’s allegiance.','Sir Safere, his brother'],
      ['clegis-sadok-qualified','Is printed as Clegis of Sadok.','Sir Clegis of Sadok'],
      ['dinas-unqualified-supporter','Is listed without a locality.','Sir Dinas,'],
      ['clarrus-cleremont','Appears as Clarius of Cleremont.','Sir Clarius of Cleremont'],
    ],'The asserted 22 differs from literal listed entries and possible Clegis/Sadok punctuation ambiguity. Preserve names and count evidence separately. Bellangere’s mother is Alice the pilgrim, not automatically the La Beale Regard heiress; his parentage must reconcile the earlier narrative without erasing it.'),
    scene('The North Wales and Cornwall contingents join','launcelot-north-wales-cornwall-eighty-supporters',[],
      'Around eighty further knights from North Wales and Cornwall join for Lamorak’s and Tristram’s sake. The dead men are remembered causes, not living commanders; no unreported individual names are assigned.'),
    scene('Launcelot explains his loyalty and peril','launcelot-allies-royal-loyalty-explanation',[
      ['launcelot','Affirms past loyalty and recounts the trap and escape to the expanded assembly.','ever since I came into this country'],
    ],'His claim the queen’s summons may have been treacherously arranged is a suspicion, not proof she knowingly lured him into the capture.'),
    scene('The expectation of war and the queen’s danger','launcelot-allies-war-queen-fire-warning',[
      ['launcelot','Fears war after killing Agravaine and fellows and anticipates the queen’s condemnation.','at the least twelve'],
    ],'His at-least-twelve language is another attributed casualty count. The trial and fire are future; his offer to prove her true is advocacy despite the established affair.'),
  ]},
  {book:20,chapter:6,scenes:[
    scene('Bors counsels endurance and rescue of the queen','bors-launcelot-queen-rescue-counsel',[
      ['bors-younger','Urges patience, self-protection and rescue if the queen faces death for his sake.','whether ye did right or wrong'],
    ],'Bors explicitly brackets guilt while arguing duty. The assembled allies remain listeners; no rescue has begun yet.'),
    scene('Launcelot asks his supporters how to act','launcelot-allies-rescue-decision-question',[
      ['launcelot','Asks what to do if Arthur orders burning tomorrow.','what is best to do'],
    ],'Supporters promise obedience. The conditional question does not establish that judgment has already been pronounced.'),
    scene('The supporters agree the queen must be rescued','launcelot-allies-unanimous-rescue-advice',[],
      'The assembled allies unanimously counsel rescue and tie their argument to Launcelot’s involvement. Collective resolve is not proof every named man will personally strike someone at the fire.'),
    scene('Launcelot fears harming friends and asks where to shelter her','launcelot-rescue-friendly-casualty-fear',[
      ['launcelot','Foresees harm to unwilling royal-side friends and asks where the queen could be kept.','some of my best friends'],
    ],'His fear anticipates the rescue’s unintended casualties but does not identify or kill them yet.'),
    scene('Bors proposes Joyous Gard','bors-launcelot-joyous-gard-refuge-plan',[
      ['bors-younger','Proposes Launcelot’s own Joyous Gard, recalling Tristram and Isoud’s near-three-year stay.','near three year'],
    ],'The former lovers are historical residents, not currently alive in the castle. Return to Arthur is a proposed hopeful outcome, not an achieved reconciliation.'),
    scene('Tristram’s betrayal and murder recalled as a warning','launcelot-tristram-mark-murder-warning',[
      ['launcelot','Recalls Tristram being stabbed from behind to the heart while harping after a negotiated return to Mark.','thrust him in behind to the heart'],
    ],'This supplies an offstage murder account distinct from direct present action. La Beale Isoud is the remembered witness, not a living rescue adviser.'),
    scene('Bors distinguishes Arthur from Mark','bors-arthur-mark-promise-comparison',[
      ['bors-younger','Affirms the account but contrasts Arthur’s record of keeping promises.','never like of conditions'],
    ],'His trust is counsel, not a guarantee of every later royal response.'),
    scene('The rescue agreed and the ambush set near Carlisle','launcelot-allies-wood-near-carlisle-ambush',[],
      'The party agrees to rescue only if the queen is brought to the fire and conceals itself in a wood near Carlisle to await Arthur’s action. This is actual repositioning of the armed assembly; the queen remains at the castle and no attackers have yet charged.'),
  ]},
  {book:20,chapter:7,scenes:[
    scene('The wounded Mordred reports the chamber fight','mordred-arthur-bleeding-escape-report',[
      ['mordred','Mounts after escaping and reaches Arthur bleeding heavily to report the deaths.','all forbled'],
      ['arthur','Asks whether they found Launcelot in the queen’s chamber.','took ye him'],
    ],'Mordred reports all but himself slain, supporting thirteen total from fourteen. His wound remains unspecified; reporting does not heal it.'),
    scene('Arthur foresees the Round Table’s ruin','arthur-round-table-rupture-lament',[
      ['arthur','Praises the prowess but foresees permanent rupture and decides the queen must die.','broken for ever'],
    ],'This is the king’s decision and forecast, not proof every surviving knight has already chosen a side.'),
    scene('Guenever condemned to burning','arthur-guenever-carlisle-burning-judgment',[
      ['arthur','Commands the queen to the fire after Mordred’s report and thirteen deaths.','command the queen to the fire'],
    ],'Actual condemnation occurs now, distinct from earlier predictions. The narrator’s historical legal explanation is not a modern standard and does not add witnessed sexual proof the text withheld.'),
    scene('Gawaine asks for delay and offers another explanation','gawaine-arthur-queen-judgment-delay-plea',[
      ['gawaine','Urges delay and suggests an innocent purpose for the chamber meeting.','put it in respite'],
    ],'His alternative is advocacy and supposition, not a narrator correction of the known affair. He is directly present with Arthur now.'),
    scene('Arthur refuses further combat on the queen’s behalf','arthur-gawaine-championship-refused',[
      ['arthur','Refuses another trial by Launcelot’s prowess and threatens him with shameful death if captured.','he shall never fight more'],
      ['gawaine','Prays never to witness that death.','I may never see it'],
    ],'The refusal blocks the prior pattern of championship; no capture or execution of Launcelot occurs here.'),
    scene('Arthur names Gawaine’s lost brother and sons','arthur-gawaine-agravaine-florence-lovel-losses',[
      ['arthur','Names Agravaine, wounded Mordred and slain Florence and Lovel as reasons for hostility.','Sir Florence and Sir Lovel'],
    ],'The phrasing also says Agravaine plus thirteen, conflicting with the prior thirteen total. Preserve attributed count tension; Florence and Lovel’s deaths are specifically reported, not inferred solely from roster.'),
    scene('Gawaine declines revenge for the trap’s consequences','gawaine-arthur-initial-revenge-refusal',[
      ['gawaine','Mourns but refuses revenge because he warned them against the scheme.','nor revenge me nothing'],
    ],'This stance precedes the different reaction to Gareth and Gaheris’s unwilling deaths; do not backdate his later feud.'),
  ]},
  {book:20,chapter:8,scenes:[
    scene('Gawaine refuses to escort the queen to death','arthur-gawaine-queen-fire-escort-refusal',[
      ['arthur','Orders Gawaine with Gaheris and Gareth to escort the queen to execution.','bring my queen to the fire'],
      ['gawaine','Refuses attendance or responsibility for her death.','that will I never do'],
    ],'His younger brothers are the proposed substitutes, not yet equipped guards. Gawaine’s refusal is explicit.'),
    scene('Gareth and Gaheris agree to attend without armour','gareth-gaheris-arthur-unarmoured-attendance',[
      ['gaheris','Accepts only under command and insists on peaceful unarmoured attendance.','Sir Gaheris'],
      ['gareth','Shares the reluctant condition of bearing no war harness.','bear none harness of war'],
      ['arthur','Orders them ready for the judgment.','make you ready'],
    ],'They are unwilling attendees, not armed attackers against Launcelot. Their unarmoured state is crucial to the coming accidental killings.'),
    scene('Gawaine withdraws and Guenever is taken outside Carlisle','gawaine-chamber-guenever-outside-carlisle',[
      ['gawaine','Withdraws weeping to his chamber.','went into his chamber'],
      ['guenever','Is led outside Carlisle and stripped to her smock.','without Carlisle'],
    ],'Separate endpoints: Gawaine is absent from the execution site. The queen is alive and not yet burned.'),
    scene('The queen confessed amid the mourning','guenever-execution-site-confession',[
      ['guenever-fire-confessor','Is brought to hear her confession.','her ghostly father'],
    ],'Queen, unwilling brothers and mourning lords and ladies are at the site. Few choose armour to support the execution; do not identify every bystander as an armed opponent.'),
    scene('The spy signals the rescue force','launcelot-execution-spy-warning',[
      ['launcelot-queen-fire-spy','Observes the queen in smock and confessed and signals Launcelot.','gave Sir Launcelot warning'],
    ],'The spy’s report triggers the hidden force. The queen’s confession is not a public transcript proving a specific charge.'),
    scene('The assault at the fire and the named casualties','launcelot-allies-carlisle-fire-assault-casualties',[],
      'The rescuers charge and kill armed resistance. Named dead: Belliance le Orgulous, Segwarides, Griflet, Brandiles, Aglovale, Tor, Gauter, Gillimer, Reynolds, Damas, Priamus, Kay the Stranger, Driant, Lambegus, Herminde, Pertilope and Perimones. The three-brethren punctuation is compressed; use the earlier Gautere/Reynold/Gillemere grouping without rewriting source. Segwarides needs unresolved Cornwall/brother distinction; Griflet’s later return is a conflict to retain. Final casualty cast must expand all names and not assign every blow to Launcelot personally.'),
    scene('Launcelot unknowingly kills Gareth and Gaheris','launcelot-gareth-gaheris-unrecognised-fatal-blows',[
      ['launcelot','In the crush strikes the unarmed brothers’ heads without recognizing them.','saw them not'],
      ['gareth','Is killed unarmed and unprepared.','Sir Gareth'],
      ['gaheris','Dies with Gareth from the head blows.','Sir Gaheris upon the brainpans'],
    ],'Both are explicitly found dead. Accidental nonrecognition differs from intentional attack on armed opponents and is not an exonerating claim that no killing occurred.'),
    scene('Guenever clothed and mounted behind Launcelot','guenever-launcelot-fire-rescue-clothing-pillion',[
      ['launcelot','Has the queen clothed in kirtle and gown and mounts her behind him.','set behind him'],
      ['guenever','Escapes the execution and is glad to live.','escaped from the death'],
    ],'Actual rescue ends imminent burning. The newly provided clothes replace the removed outer garments; no return of the original dress is stated.'),
    scene('The escape to Joyous Gard and the gathering of allies','launcelot-guenever-joyous-gard-refuge',[
      ['launcelot','Takes the queen to Joyous Gard and receives additional allies.','unto Joyous Gard'],
      ['guenever','Thanks God and the rescuer and resides in refuge.','she thanked God and Sir Launcelot'],
    ],'A travel-and-gathering summary, with unnamed kings and lords sending knights. Do not locate all supporters at the fire and castle simultaneously or imply the court unanimously welcomes the breach.'),
  ]},
  {book:20,chapter:9,scenes:[
    scene('Arthur hears of the rescue and his nephews’ deaths','arthur-carlisle-rescue-deaths-report-swoon',[
      ['arthur','Hears the rescue and Gareth/Gaheris deaths and faints in grief.','swooned for pure sorrow'],
    ],'He learns through report, not direct presence at the crush. His swoon is not death.'),
    scene('Arthur mourns the fellowship and forty lost knights','arthur-carlisle-forty-losses-lament',[
      ['arthur','Wakes and laments forty knights lost in two days plus Launcelot’s estranged kin.','within these two days'],
    ],'The forty is a reported aggregate separate from loss of allegiance, not forty plus every prior named casualty added again.'),
    scene('The order to conceal the deaths from Gawaine','arthur-knights-gawaine-deaths-concealment',[
      ['arthur','Orders that the two brothers’ deaths be kept from Gawaine.','no man tell Sir Gawaine'],
    ],'Unnamed knights explain the accidental unrecognised blows. Gawaine remains absent and uninformed at this moment.'),
    scene('Arthur fears the revenge and blames Agravaine’s scheme','arthur-gawaine-revenge-agravaine-lament',[
      ['arthur','Predicts Gawaine’s feud, mourns the fellowship and blames Agravaine and Mordred’s hostility.','much more I am sorrier'],
    ],'His preference for the fellowship over replacing the queen is his spoken grief. Agravaine is addressed posthumously, not alive in the room.'),
    scene('Gawaine hears of the rescue and approves it','gawaine-rescue-messenger-initial-report',[
      ['gawaine','Hears of the rescue and about 24 deaths and calls Launcelot’s action knightly.','he hath done but knightly'],
      ['gawaine-brothers-death-messenger','Brings the initial report despite the concealment order.','there came one'],
    ],'The approximately 24 rescue deaths and Arthur’s two-day forty refer to different scopes. Gawaine has not yet learned which brothers died.'),
    scene('The messenger reports Gareth and Gaheris dead','gawaine-messenger-two-brothers-deaths',[
      ['gawaine','Asks about his brothers and recoils from the answer.','where are my brethren'],
      ['gawaine-brothers-death-messenger','States both are slain and emphasizes Gareth’s death.','Sir Gareth and Sir Gaheris be slain'],
    ],'This is Gawaine’s first explicit reception of the devastating news, after he approved the rescue in general.'),
    scene('Gawaine resists believing Launcelot killed Gareth','gawaine-messenger-killer-identification-doubt',[
      ['gawaine','Initially refuses to believe Launcelot would kill a devoted follower.','That may I not believe'],
      ['gawaine-brothers-death-messenger','Names Launcelot as killer, then qualifies it as public report.','it is noised'],
    ],'The reader has direct narrated evidence of unknowing killing; Gawaine’s uncertainty and the messenger’s report provenance remain distinct.'),
  ]},
  {book:20,chapter:10,scenes:[
    scene('Gawaine collapses and brings his grief to Arthur','gawaine-arthur-brothers-grief-swoons',[
      ['gawaine','Faints, recovers and runs weeping to Arthur.','ran to the king'],
      ['arthur','Shares the grief and swoons with him.','they fell on swooning'],
    ],'Both are alive despite corpse-like stillness; their later speech confirms recovery.'),
    scene('Arthur reveals Gareth and Gaheris are already buried','arthur-gawaine-brothers-burial-report',[
      ['gawaine','Asks to see Gareth.','go see my brother'],
      ['arthur','Says both bodies were buried to spare the sight.','I caused him to be interred'],
    ],'The burial is reported as completed offstage. Exact grave location is unknown; no viewing or exhumation follows.'),
    scene('Arthur repeats the account of their unrecognized killing','arthur-gawaine-unrecognised-killings-report',[
      ['gawaine','Asks how Launcelot killed an unarmed brother.','they bare none arms'],
      ['arthur','Relates the report of unknowing blows in the crush.','knew them not'],
    ],'Arthur explicitly qualifies his knowledge as reported. This preserves accidental nonrecognition even as he proposes revenge.'),
    scene('Gawaine vows to pursue Launcelot to death','gawaine-arthur-launcelot-feud-vow',[
      ['gawaine','Vows pursuit until one kills the other and pressures Arthur to war.','until the one of us have slain the other'],
      ['arthur','Reports Launcelot at Joyous Gard and agrees to test his allies.','in the Joyous Gard'],
    ],'The feud begins as an explicit commitment now, unlike his earlier refusal to avenge Agravaine and his sons. Joyous Gard’s location is report, not a new physical arrival by Arthur.'),
    scene('Arthur summons the host throughout England','arthur-england-host-summons',[
      ['arthur','Sends writs throughout England and assembles a great host for siege.','letters and writs'],
    ],'Unnamed dukes, earls and knights join. The letters are actual orders, but their delivery routes and individual messengers are unspecified.'),
    scene('Launcelot gathers allies and provisions Joyous Gard','launcelot-joyous-gard-provisioning',[
      ['launcelot','Hears of the host and stocks town and castle with provisions and supporters.','all manner of victual'],
    ],'Some allies join for queen, some for him. He avoids open battle from reluctance and the host’s size, not an already lost field engagement.'),
    scene('The siege of town and castle begins','arthur-gawaine-joyous-gard-siege',[
      ['arthur','Brings the host around town and castle.','laid a siege'],
      ['gawaine','Accompanies Arthur in the encirclement.','with Sir Gawaine'],
    ],'Launcelot, queen and garrison are inside. Town and keep are distinct spaces requiring separate map layers rather than a single bedchamber marker.'),
    scene('The fifteen weeks without a sortie','launcelot-joyous-gard-fifteen-week-confinement',[
      ['launcelot','Keeps himself and all garrison within for fifteen weeks.','fifteen weeks were past'],
    ],'This is an explicit prolonged siege interval. Do not invent daily sorties or move the queen outside during it.'),
  ]},
  {book:20,chapter:11,scenes:[
    scene('Launcelot addresses Arthur and Gawaine from the walls','launcelot-walls-arthur-gawaine-harvest-parley',[
      ['launcelot','Calls from the walls in harvest time and warns the siege achieves no honour.','over the walls'],
    ],'Arthur and Gawaine listen outside. The seasonal marker follows the fifteen-week siege without fixing a modern calendar year.'),
    scene('Arthur challenges and accuses Launcelot','arthur-launcelot-wall-parley-accusation',[
      ['arthur','Challenges him to the field and accuses him of killings, affair and forcible removal.','thou hast lain by my queen'],
      ['launcelot','Refuses personal combat with the king who knighted him.','God defend me'],
    ],'No encounter actually begins. The affair accusation aligns with prior narration, while motives and treason remain disputed.'),
    scene('Launcelot admits the killings and denies treason','launcelot-arthur-wall-parley-defence',[
      ['launcelot','Acknowledges killing knights in self-defence but offers to defend the queen’s fidelity against all except Arthur and Gawaine.','I wot well that I have done so'],
    ],'His proposed combat is advocacy, not narrator proof overturning the affair. Exceptions preserve his reluctance to fight the two leaders.'),
    scene('Launcelot recalls his services and offers the queen’s return','launcelot-arthur-queen-return-offer',[
      ['launcelot','Recalls earlier rescues and urges Arthur to take back the queen.','take your queen unto your good grace'],
    ],'The queen is inside the castle but not necessarily at the wall. No transfer is completed by the offer.'),
    scene('Gawaine rejects the offer','gawaine-launcelot-wall-parley-rejection',[
      ['gawaine','Threatens to seize them yet says he will not speak shame of the queen.','I will never say of her shame'],
      ['launcelot','Warns that taking them would be hard if he sorties.','an me list to come out'],
    ],'Gawaine’s threats and his stated restraint toward the queen coexist; do not simplify into a completed judgment to kill both.'),
    scene('Gawaine demands an account of Gareth’s death','gawaine-launcelot-gareth-death-demand',[
      ['gawaine','Demands why he killed the brother he himself knighted.','why slew thou him'],
    ],'Gareth is a dead remembered person. This question is not a new report that changes the already recorded cause.'),
    scene('Launcelot explains the failure to recognize the brothers','launcelot-gawaine-gareth-gaheris-nonrecognition',[
      ['launcelot','Says he failed to see the brothers and would no more willingly kill them than Bors.','I had not seen Sir Gareth'],
      ['gawaine','Rejects the explanation and alleges spite against himself.','in despite of me'],
    ],'The narrator previously supported nonrecognition. Gawaine’s accusation must remain attributed rather than overwrite it with intentional kin murder.'),
    scene('Lamorak’s treacherous killing raised in reply','launcelot-gawaine-treason-comparison',[
      ['launcelot','Contrasts his claimed defensive killings with Gawaine’s planned treachery.','by forecast of treason'],
    ],'An argumentative comparison, not a current killing or a complete moral acquittal of every Launcelot action.'),
    scene('Gawaine admits the killing and Launcelot disputes single combat','gawaine-launcelot-lamorak-killing-admission',[
      ['gawaine','Identifies Lamorak as the subject and admits killing him.','I slew him'],
      ['launcelot','Denies Gawaine killed him unaided and praises the dead knight.','not yourself'],
    ],'The disagreement concerns manner and assistance, not Lamorak’s survival. His anomalous tournament listing remains a separate textual conflict.'),
  ]},
  {book:20,chapter:12,scenes:[
    scene('Gawaine renews his threat over Lamorak','gawaine-launcelot-lamorak-reproach-threat',[
      ['gawaine','Threatens eventual capture after the Lamorak reproach.','thou shalt not escape'],
      ['launcelot','Expects little mercy if caught.','little mercy'],
    ],'They remain separated by the walls and siege line; no capture occurs.'),
    scene('Arthur’s desire for peace frustrated by Gawaine','arthur-gawaine-peace-frustrated-jeering',[
      ['arthur','Would accept queen and reconciliation according to the narrator.','would have taken his queen again'],
      ['gawaine','Blocks peace and prompts collective insults.','would not suffer him'],
    ],'This is narrator evidence of the king’s intention, not a completed treaty or return of the queen.'),
    scene('Launcelot’s allies demand a sortie','bors-ector-lionel-palomides-lavaine-sortie-demand',[
      ['bors-younger','Hears the jeers and calls the allies to pressure Launcelot.','Sir Bors de Ganis'],
      ['ector-de-maris','Joins the demand to leave the walls.','Sir Ector de Maris'],
      ['lionel','Assembles with the offended cousins.','Sir Lionel'],
      ['palomides','Is called as Safere’s brother.','Sir Palomides, Sir Safere’s brother'],
      ['lavaine','Joins with other kin and supporters.','Sir Lavaine'],
    ],'The phrasing names Palomides relationally; it does not itself add Safere as a separately summoned speaker. The garrison’s collective pressure is explicit.'),
    scene('Launcelot asks Arthur and Gawaine to remain outside the fight','launcelot-arthur-gawaine-no-personal-combat-request',[
      ['launcelot','Reluctantly agrees to sortie but begs the king and Gawaine not to take the field.','come not into the field'],
    ],'He addresses the besiegers from the wall. His request is not obeyed automatically.'),
    scene('Gawaine insists on his personal quarrel','gawaine-launcelot-personal-quarrel-reply',[
      ['gawaine','Insists on fighting for Gareth’s death.','it is my quarrel'],
      ['launcelot','Says battle is unavoidable and warns of regret.','must I needs unto battle'],
    ],'The dialogue ends planning stage; the actual sortie follows next morning.'),
    scene('Both sides prepare and Gawaine arranges an attack on Launcelot','gawaine-targeted-attack-next-day-preparation',[
      ['gawaine','Assigns knights to overwhelm and kill Launcelot.','for to overset him'],
    ],'Both parties ready for morning. This intent is deliberate and distinct from Launcelot’s coming order to spare the leaders.'),
    scene('The three hosts and the sortie through three gates','arthur-three-hosts-lionel-launcelot-bors-three-gates',[
      ['arthur','Readies three hosts in the field at undorne.','three great hosts'],
      ['lionel','Leads the foremost sortie division.','foremost battle'],
      ['launcelot','Commands the middle division.','in the middle'],
      ['bors-younger','Exits the third gate with his force.','at the third gate'],
    ],'Three gates and coordinated divisions are explicit map requirements. Individual leader endpoints are separate lanes, not a single doorway; undorne remains historical time wording.'),
    scene('The order to spare Arthur and Gawaine','launcelot-sortie-spare-leaders-order',[
      ['launcelot','Commands all his knights to spare Arthur and Gawaine.','to save King Arthur'],
    ],'The protection order is actual, while fulfilment must be checked in the battle. It does not order surrender to the siege force.'),
  ]},
  {book:20,chapter:13,scenes:[
    scene('Gawaine wounds Lionel and Ector carries him inside','gawaine-lionel-ector-joyous-gard-first-joust',[
      ['gawaine','Pierces Lionel through the body in the opening joust.','throughout the body'],
      ['lionel','Falls appearing dead but is carried inside.','like as he had been dead'],
      ['ector-de-maris','With others carries Lionel into the castle.','bare him into the castle'],
    ],'Corpse-like appearance is not death; later narrative must govern survival. Ector’s endpoint moves inside, separate from Gawaine in the field.'),
    scene('The battle and Launcelot’s restraint toward Arthur','joyous-gard-battle-launcelot-restraint',[
      ['launcelot','Tries to spare the enemy and refuses to return Arthur’s attacks.','would not strike again'],
      ['arthur','Presses near him seeking to kill him.','to have slain him'],
      ['palomides','Overthrows knights with the named allied company.','Sir Palomides'],
      ['bors-younger','Fights effectively alongside Safere.','Sir Bors'],
      ['safere','Is named among the forceful attackers.','Sir Safere'],
      ['blamore','Joins the six causing great harm.','Sir Blamore de Ganis'],
      ['bleoberis','Fights in the same named six.','Sir Bleoberis de Ganis'],
      ['bellangere-le-beuse','Completes the six allies.','Sir Bellangere le Beuse'],
    ],'Many unnamed people die, but overthrown named opponents are not automatically dead. The six-count excludes Launcelot and Arthur.'),
    scene('Bors unhorses Arthur and offers to kill him','bors-arthur-joyous-gard-unhorsing',[
      ['bors-younger','Unhorses Arthur, dismounts and asks permission to end the war by killing him.','Shall I make an end'],
      ['arthur','Falls beneath Bors’s spear.','smote him down'],
    ],'The narrator explicitly explains the intended killing, but the next intervention prevents it.'),
    scene('Launcelot forbids the killing and remounts Arthur','launcelot-bors-arthur-royal-rescue',[
      ['launcelot','Forbids further harm on pain of death and remounts Arthur himself.','horsed him again'],
      ['bors-younger','Receives the prohibition against touching the king.','touch him no more'],
      ['arthur','Is lifted and restored to horseback.','took up the king'],
    ],'Actual rescue fulfils the spare-Arthur order. No replacement horse origin is given, so do not invent a gift mount.'),
    scene('Arthur withdraws in tears','arthur-joyous-gard-field-tearful-withdrawal',[
      ['arthur','Weeps at Launcelot’s courtesy and rides away.','the king rode his way'],
    ],'The emotional response is not a formal peace agreement or military surrender.'),
    scene('The first night’s burial and treatment','joyous-gard-first-battle-night-burial-treatment',[],
      'Both forces withdraw, bury their dead and treat wounded men with salves overnight. No named individual cure or exhaustive death roster is supplied; Lionel’s exact wound state must remain open rather than inferred healed.'),
    scene('Bors and Gawaine wound each other next morning','bors-gawaine-second-day-mutual-impalement',[
      ['bors-younger','Leads the advance and seeks revenge for Lionel.','revenge his brother Sir Lionel'],
      ['gawaine','Meets Bors in a mutually piercing spear clash and both fall.','either bare other through'],
    ],'Both knowingly joust each other. The reciprocal wounds are actual but sites unspecified, and the following battle has unnamed deaths.'),
    scene('Bors rescued and both wounded men survive','launcelot-bors-castle-rescue-survival',[
      ['launcelot','Rescues Bors and sends him into the castle.','sent him into the castle'],
      ['bors-younger','Survives the wound after assistance.','neither Sir Gawaine nor Sir Bors died'],
      ['gawaine','Also survives and is helped on his own side.','they were all holpen'],
    ],'Explicit survival overrides appearances. The two wounded endpoints remain separate; helped is not a detailed instantaneous cure of every injury.'),
    scene('The allies urge Launcelot to fight fully','lavaine-urre-palomides-launcelot-battle-pressure',[
      ['lavaine','Urges Launcelot to stop sparing the enemy.','Sir Lavaine'],
      ['urre','Joins the request to fight fully.','Sir Urre'],
      ['launcelot','Says his heart resists fighting his king.','I have no heart'],
      ['palomides','Warns the opponents will not repay restraint.','they will never conne you thank'],
    ],'Bors is now within the castle, not automatically present among these speakers.'),
    scene('Launcelot gains the advantage but permits withdrawal','launcelot-second-battle-advantage-merciful-withdrawal',[
      ['launcelot','Fights harder until evening, then restrains pursuit and returns to the castle.','withheld his knights'],
    ],'The horses’ fetlock-deep blood is the narrator’s battle description, not a mapped water depth. Both sides bury and treat again; Gawaine’s injury reduces royal aggression.'),
    scene('The Pope sends Rochester with peace commands','pope-rochester-peace-bulls-commission',[
      ['pope-arthur-peace','Hears of the war and commissions bulls threatening England with interdict.','bulls under lead'],
      ['rochester-peace-bishop','Is sent as the named episcopal envoy.','Bishop of Rochester'],
    ],'A separate distant scene, not the Pope’s arrival at the battlefield. Printed afroe is image-backed and retained; the envoy carries actual documents.'),
  ]},
  {book:20,chapter:14,scenes:[
    scene('The bishop presents the papal bulls at Carlisle','rochester-arthur-gawaine-carlisle-bulls',[
      ['rochester-peace-bishop','Presents the papal commands at Carlisle.','come to Carlisle'],
      ['arthur','Would reconcile but agrees at least to take back the queen.','thereto he agreed'],
      ['gawaine','Blocks reconciliation with Launcelot but consents to the queen’s return.','as for the queen he consented'],
    ],'The scene is explicitly Carlisle, requiring a royal endpoint change from the siege without an invented narrated travel sequence.'),
    scene('The safe conduct and the queen’s immunity sealed','arthur-rochester-safe-conduct-seal',[
      ['arthur','Gives seal and assurance of safe passage and immunity for prior accusations.','his great seal'],
      ['rochester-peace-bishop','Takes the written guarantees to show Launcelot.','sure assurance and writing'],
    ],'The agreed protection is concrete documentary evidence, not a completed queen transfer or unrestricted peace with Launcelot.'),
    scene('The bishop presents the terms to Launcelot','rochester-launcelot-joyous-gard-terms',[
      ['rochester-peace-bishop','Travels to Joyous Gard and explains the commands and risks of withholding her.','come to Joyous Gard'],
    ],'Launcelot is the addressed resident; Arthur and Gawaine remain at Carlisle.'),
    scene('Launcelot agrees subject to the queen’s safety','launcelot-rochester-queen-safety-conditions',[
      ['launcelot','Agrees to return her if safe passage and permanent safety from old charges are secured.','the queen shall have her liberty'],
      ['rochester-peace-bishop','Assures him papal and personal honour require that safety.','the Pope must be obeyed'],
    ],'The condition concerns queen’s protection, not permission for a resumed affair. Joy at prospective return is not actual surrender yet.'),
    scene('The sealed assurances accepted','launcelot-rochester-writings-accepted',[
      ['rochester-peace-bishop','Shows both papal and royal writings.','both from the Pope and from King Arthur'],
      ['launcelot','Accepts the king’s handwriting and seal as reliable.','This is sure enough'],
    ],'Document verification supplies the basis for consent; no invented modern treaty clauses are added.'),
    scene('The return promised eight days hence','launcelot-rochester-eight-day-return-promise',[
      ['launcelot','Sends promise to bring Guenever in eight days and offers further championship with exceptions.','this same day eight days'],
    ],'The envoy is to go ahead. No arrival in Carlisle occurs until the later procession.'),
    scene('The bishop carries the reply to Arthur','rochester-arthur-carlisle-reply-tears',[
      ['rochester-peace-bishop','Returns to Carlisle and reports the answer.','came to the king at Carlisle'],
      ['arthur','Weeps on hearing it.','tears brast out'],
    ],'The reply is delivered now; Launcelot and queen are elsewhere preparing.'),
    scene('The olive-bearing ceremonial escort prepared','launcelot-joyous-gard-peace-procession-preparation',[
      ['launcelot','Prepares a hundred green-velvet knights with olive branches and twelve mounted young gentlemen.','an hundred knights'],
      ['guenever','Has twenty-four similarly appointed gentlewomen.','four and twenty gentlewomen'],
    ],'The escort numbers and twelve coursers are explicit. A thousand jeweled ornaments are described collectively, not a thousand extra riders.'),
    scene('The procession from Joyous Gard to Carlisle','launcelot-guenever-white-gold-carlisle-procession',[
      ['launcelot','Rides with Guenever in white cloth of gold through Carlisle to the castle.','from Joyous Gard to Carlisle'],
      ['guenever','Travels in matching white-gold ceremonial dress.','she and Sir Launcelot'],
    ],'The olive-bearing escort continues. The crowd’s tears are real reaction, not universal political reconciliation.'),
    scene('The queen and Launcelot kneel before Arthur','launcelot-guenever-arthur-gawaine-carlisle-audience',[
      ['launcelot','Dismounts, leads the queen, kneels then rises and lifts her.','he kneeled down'],
      ['guenever','Kneels beside him before the king.','the queen both'],
      ['arthur','Sits silent in his seat.','said no word'],
      ['gawaine','Sits before Arthur with other lords.','Sir Gawaine sat afore him'],
    ],'All four now share the audience. Dismounting and kneeling are actual actions; speech and formal delivery continue next chapter.'),
  ]},
  {book:20,chapter:15,scenes:[
    scene('Launcelot returns Guenever and offers to defend her reputation','launcelot-arthur-guenever-formal-return-defence',[
      ['launcelot','Formally returns the queen under the commands and offers combat to defend her reputation.','I have brought to you my lady the queen'],
    ],'Arthur, Guenever and Gawaine remain before him. His account frames the fourteen’s attack defensively; it is advocacy, not a narrator retraction of the affair.'),
    scene('Gawaine interrupts and Arthur reproaches Launcelot','gawaine-arthur-launcelot-return-audience-reproach',[
      ['gawaine','Says the accusers called him rightly.','They called thee right'],
      ['launcelot','Rejects the justification of their quarrel.','not in the right'],
      ['arthur','Reproaches him after past honour to his kin.','I have worshipped thee'],
    ],'Safe conduct allows hostile words but prevents arrest; no breach of bodily protection is narrated here.'),
    scene('Launcelot recounts his service and strength','launcelot-return-audience-service-boast',[
      ['launcelot','Recalls rescues and claims superiority when fully exerted, mentioning Tristram and Lamorak.','I will make avaunt'],
    ],'The dead comparative knights remain absent. The boast is character speech, not an automatic validator of every tournament outcome.'),
    scene('Launcelot speaks of other knights’ pursuit of honour','launcelot-return-audience-honour-testimony',[
      ['launcelot','Says he welcomed worthy opponents pursuing honour.','glad I was ever'],
    ],'A general retrospective self-assessment, not a new duel or a named visitor’s arrival.'),
    scene('The rescue of Gawaine from Carados recalled','launcelot-gawaine-carados-rescue-retelling',[
      ['launcelot','Recalls freeing Gawaine from Carados and killing the captor.','slew him afore your sight'],
    ],'Carados of the Dolorous Tower stays dead and distinct from Scotland’s King Carados. Gawaine hears the reminder in the present audience.'),
    scene('The rescue from Turquin recalled','launcelot-gawaine-turquin-rescue-retelling',[
      ['launcelot','Recalls rescuing Gaheris and 64 prisoners from Turquin.','three score and four'],
    ],'The 64 differs from the earlier 62 reference. Preserve reported counts rather than invent missing prisoners; Gaheris is now dead and only retrospectively alive in the account.'),
    scene('Launcelot again asks Gawaine’s goodwill','launcelot-gawaine-goodwill-renewed-request',[
      ['launcelot','Asks Gawaine to remember the rescues and help regain Arthur’s grace.','your good will'],
    ],'The request is not accepted in this cut. The queen’s return and the men’s personal reconciliation are separate outcomes.'),
  ]},
  {book:20,chapter:16,scenes:[
    scene('Gawaine refuses peace over his brothers’ deaths','gawaine-launcelot-carlisle-three-brothers-feud',[
      ['gawaine','Refuses lifelong reconciliation over three brothers, emphasizing the two unarmed victims.','three of my brethren'],
    ],'The three are Agravaine, Gareth and Gaheris; Mordred survived and is not counted dead by this phrase.'),
    scene('Launcelot explains his grief for Gareth','launcelot-gawaine-gareth-grief-explanation',[
      ['launcelot','Explains four causes of grief and denies willingly killing the two.','never Sir Gareth nor Sir Gaheris by my will'],
    ],'The admission of responsibility coexists with nonrecognition; regret does not reverse either death.'),
    scene('The barefoot pilgrimage and religious foundations proposed','launcelot-sandwich-carlisle-penitential-offer',[
      ['launcelot','Offers barefoot pilgrimage from Sandwich to Carlisle and a funded religious house every ten miles.','at every ten miles’ end'],
    ],'A proposed compensation, not a completed journey or actual network of monasteries. Do not map built sites or spend his land wealth from an unaccepted offer.'),
    scene('The court moved but Gawaine rejects the offer','arthur-gawaine-launcelot-penance-offer-rejected',[
      ['arthur','Weeps with the court at the offer.','tears fell on King Arthur’s cheeks'],
      ['gawaine','Rejects forgiveness and threatens to withdraw service if Arthur reconciles.','he shall lose my service'],
    ],'The king’s emotion is not acceptance. The proposed foundations therefore remain unbuilt.'),
    scene('Launcelot answers the accusation of treachery','launcelot-gawaine-treason-charge-answer',[
      ['launcelot','Says he must answer if charged so gravely.','needs must I answer you'],
    ],'An offered defensive challenge, not a duel inside the safe-conduct audience.'),
    scene('The safe conduct affirmed and fifteen-day departure demanded','gawaine-launcelot-fifteen-day-banishment',[
      ['gawaine','Affirms safe passage but declares an agreed fifteen-day limit in the realm.','not abide past fifteen days'],
    ],'He says king and party settled this before arrival. Safe conduct and banishment are different conditions; do not model the audience as an arrest.'),
    scene('Gawaine promises a later personal challenge','gawaine-launcelot-post-departure-challenge',[
      ['gawaine','Defers combat only for the Pope’s command and promises pursuit after departure.','when thou art departed'],
    ],'The vow does not itself transport either man to France or fulfil a fatal encounter.'),
  ]},
  {book:20,chapter:17,scenes:[
    scene('Launcelot laments banishment and changing fortune','launcelot-carlisle-banishment-fortune-lament',[
      ['launcelot','Weeps over exile and compares his fall with ancient heroes.','the wheel so moveable'],
    ],'Ector of antiquity, Troilus and Alexander are literary comparisons, not Ector de Maris or new physical attendees.'),
    scene('The threatened pursuit to Launcelot’s own lands','launcelot-gawaine-overseas-war-threat',[
      ['launcelot','Says he must resist invasion of his own lands but asks no treason charge.','come upon my lands'],
      ['gawaine','Threatens prompt pursuit and demands immediate departure from court.','soon come after'],
    ],'Future invasion remains threatened. The queen’s formal return is completed in the following public farewell sequence.'),
    scene('The public farewell and promise of future rescue','launcelot-guenever-arthur-public-final-court-farewell',[
      ['launcelot','Publicly kisses Guenever, offers future rescue against false tongues and delivers her to Arthur.','brought the queen to the king'],
      ['guenever','Receives the farewell before remaining with Arthur.','unto Guenever'],
      ['arthur','Receives his queen at the audience.','in hearing of the king'],
      ['gawaine','Is the stated exception to the court’s weeping.','except Sir Gawaine'],
    ],'The public kiss is narrated despite political estrangement. The vow of future rescue is conditional; no new abduction occurs.'),
    scene('The return to Joyous Gard and its renaming','launcelot-joyous-gard-renamed-dolorous-gard',[
      ['launcelot','Rides back from Carlisle and renames his castle Dolorous Gard.','called it the Dolorous Gard'],
    ],'This is a location name change for the same castle, distinct from its older Dolorous naming traditions. He leaves Arthur’s court permanently in this narrative.'),
    scene('Launcelot asks his fellowship whether they will follow','launcelot-gard-fellowship-exile-choice',[
      ['launcelot','Gathers his fellowship, asks their choice and laments being chronicled as banished.','called his fellowship'],
    ],'The queen is no longer at Gard. His retrospective claim she might otherwise never have left him is not a renewed current relationship plan.'),
    scene('The supporters choose exile rather than separation','palomides-safere-bellangere-urre-lavaine-exile-pledge',[
      ['palomides','Pledges continued service in Britain or abroad.','Sir Palomides'],
      ['safere','Joins his brother’s allegiance.','Sir Safere his brother'],
      ['bellangere-le-beuse','Agrees to follow beyond the realm.','Sir Bellangere le Beuse'],
      ['urre','Shares the supporters’ promise.','Sir Urre'],
      ['lavaine','Joins the named speakers.','Sir Lavaine'],
    ],'They say nonkin cannot expect welcome at court. Their declaration is voluntary allegiance, distinct from Launcelot’s own banishment order.'),
    scene('Launcelot promises to share his patrimony','launcelot-gard-patrimony-sharing-promise',[
      ['launcelot','Promises to divide inherited lands while keeping only personal sufficiency.','all my lands freely'],
    ],'A promise of grants, not the actual titles bestowed in the next chapter. Do not create final land ownership early.'),
    scene('The fellowship laments the broken Round Table','launcelot-supporters-gard-round-table-lament',[],
      'The gathered knights vow not to leave and praise the old fellowship’s role in peace. Their collective forecast of unrest is not a completed rebellion by every remaining court knight.'),
  ]},
  {book:20,chapter:18,scenes:[
    scene('Launcelot foresees trouble from Mordred','launcelot-gard-mordred-trouble-warning',[
      ['launcelot','Rejects being the realm’s sole support and predicts trouble from Mordred.','Sir Mordred will make trouble'],
    ],'Mordred is absent. The warning is a forecast, not knowledge of a usurpation already enacted.'),
    scene('The hundred knights prepare and settle their debts','launcelot-hundred-knights-exile-preparation',[
      ['launcelot','Departs with a hundred knights who pack, pay debts and vow continued loyalty.','an hundred knights departed'],
    ],'The hundred total is explicit, not every earlier ally plus an additional hundred. Debt settlement is narrated without amounts or named creditors.'),
    scene('The voyage to Benwick and its disputed identification','launcelot-cardiff-benwick-sea-voyage',[
      ['launcelot','Sails from Cardiff to Benwick with his followers.','shipped at Cardiff'],
    ],'The narrator offers Bayonne or Beaune as disputed identifications. Preserve Benwick as the story location without pinning it confidently to either modern city; the claim of all France is narrative political scope.'),
    scene('The towns and castles provisioned','launcelot-benwick-territories-provisioning',[
      ['launcelot','Provisions his towns and castles and receives the people’s homage.','furnished and garnished'],
    ],'A regional summary, not every population physically crowding one courtyard. Detailed fortification geography remains unspecified.'),
    scene('Lionel, Bors and Ector receive their kingdoms','launcelot-lionel-bors-ector-parliament-coronations',[
      ['launcelot','Summons a parliament and crowns his kin.','called a parliament'],
      ['lionel','Receives France’s kingship.','King of France'],
      ['bors-younger','Receives King Claudas’s former lands.','all King Claudas’ lands'],
      ['ector-de-maris','Receives Benwick and Guienne and primacy among them.','prince of them all'],
    ],'Lionel is alive after his earlier body wound. New titles begin now; former Claudas is a land reference, not a living displaced attendee.'),
    scene('The first ducal and comital grants','launcelot-first-noble-land-grants',[
      ['blamore','Becomes duke of Limosin in Guienne.','Duke of Limosin'],
      ['bleoberis','Receives Poictiers.','Duke of Poictiers'],
      ['gahalantine','Becomes duke of Querne.','Duke of Querne'],
      ['galihodin','Receives Sentonge.','Duke of Sentonge'],
      ['galihud','Becomes earl of Perigot.','Earl of Perigot'],
      ['menaduke','Receives Roerge.','Earl of Roerge'],
      ['villiars-valiant','Becomes earl of Bearn.','Earl of Bearn'],
      ['hebes-renoumes','Receives Comange.','Earl of Comange'],
    ],'Launcelot is the granting authority. Preserve story spellings and do not invent modern borders or require all recipients to reside in their grants instantly.'),
    scene('The further grants to Lavaine, Urre and their fellows','launcelot-further-earldom-grants',[
      ['lavaine','Becomes earl of Arminak.','Earl of Arminak'],
      ['urre','Receives Estrake.','Earl of Estrake'],
      ['nerovens','Is called Neroneus and receives Pardiak.','Earl of Pardiak'],
      ['plenorius','Receives Foise.','Earl of Foise'],
      ['selises-dolorous-tower','Becomes earl of Masauke.','Earl of Masauke'],
      ['melias-lile','Receives Tursauk.','Earl of Tursauk'],
      ['bellangere-le-beuse','Receives the Laundes.','Earl of the Laundes'],
    ],'Actual grants fulfil part of the earlier promise. They create title and ownership changes, not simultaneous physical relocation to seven counties.'),
    scene('The final grants to Palomides, Safere and the other allies','launcelot-final-ducal-earldom-grants',[
      ['palomides','Becomes duke of Provence.','Duke of the Provence'],
      ['safere','Receives Landok.','Duke of Landok'],
      ['clegis','Receives Agente as a separate named recipient.','Sir Clegis'],
      ['sadok-unqualified-grantee','Receives Surlat separately from Clegis.','Sir Sadok'],
      ['dinas-cornwall','Is explicitly seneschal and receives Anjou.','Sir Dinas le Seneschal'],
      ['clarrus-cleremont','Receives Normandy.','Duke of Normandy'],
    ],'Clegis and Sadok are separate here, supporting a punctuation/name ambiguity in Clegis of Sadok earlier. Keep unresolved Sadok identity distinct pending evidence; no modern legal sovereignty claim is implied.'),
  ]},
  {book:20,chapter:19,scenes:[
    scene('Arthur prepares the sixty-thousand-man expedition','arthur-gawaine-cardiff-invasion-preparation',[
      ['arthur','Prepares a sixty-thousand host and ships from Cardiff.','threescore thousand'],
      ['gawaine','Joins the invasion preparations.','Sir Gawaine'],
    ],'The number is the narrator’s claimed host size, not an audited logistics estimate or an additional force already in France.'),
    scene('Mordred entrusted with England and Guenever','arthur-mordred-england-guenever-regency',[
      ['arthur','Appoints Mordred chief ruler and entrusts Guenever to him.','chief ruler of all England'],
      ['mordred','Receives rule explicitly as Arthur’s son.','King Arthur’s son'],
      ['guenever','Remains in England under the appointed governance.','Queen Guenever under his governance'],
    ],'The son identity is explicit despite earlier nephew descriptions; use the established concealed parentage model. This is delegated regency, not a crown grant or marriage to Guenever.'),
    scene('The landing and devastation of Launcelot’s lands','arthur-gawaine-overseas-landing-devastation',[
      ['arthur','Crosses and lands to burn and waste the territory.','landed upon Sir Launcelot’s lands'],
      ['gawaine','Drives the vengeance behind the destruction.','through the vengeance of Sir Gawaine'],
    ],'Mordred and queen stay in England. No exact landing port is named; do not force Bayonne or Beaune coordinates.'),
    scene('Bors urges action and Lionel proposes defensive war','bors-lionel-launcelot-invasion-counsel',[
      ['bors-younger','Urges resistance to the ravaging.','over our lands'],
      ['lionel','Proposes remaining behind walls until invaders suffer hunger and cold.','strong walled towns'],
    ],'Launcelot receives reports inside his territory. Lionel survives both previous body wounds; no current infirmity is asserted.'),
    scene('The contradictory Bagdemagus speech and Galihud’s appeal','bagdemagus-galihud-launcelot-invasion-counsel-conflict',[
      ['bagdemagus','Anomalously speaks despite the earlier named tomb.','Then spake King Bagdemagus'],
      ['galihud','Urges a field battle by the restless nobles.','give us leave'],
    ],'The Bagdemagus contradiction is already registered. Preserve literal dialogue as conflict evidence, never an approved living state or an invented son standing in for him.'),
    scene('The seven brothers ask to ride out','launcelot-seven-north-wales-brothers-sortie-appeal',[],
      'Seven unnamed North Wales brothers ask to ride with Galihud. They are not the seven Castle of Maidens brothers already killed; shared number and region cannot establish identity.'),
    scene('Launcelot chooses negotiation and defence','launcelot-invasion-peace-defence-decision',[
      ['launcelot','Refuses premature bloodshed, recalls depleted lands and chooses walls plus an embassy.','better is peace'],
    ],'Ban, elder Bors and Claudas are historical causes of devastation. They do not appear alive in this war council.'),
    scene('The maiden and dwarf sent to Arthur','launcelot-peace-maiden-dwarf-commission',[
      ['launcelot-peace-maiden','Rides a palfrey with the peace request.','she start upon a palfrey'],
      ['launcelot-peace-maiden-dwarf','Runs beside her on the embassy.','the dwarf ran by her side'],
    ],'Two actual messengers depart; the dwarf is not the earlier gate striker or shield guide.'),
    scene('Lucan welcomes and escorts the messenger','lucan-peace-maiden-arthur-pavilion',[
      ['lucan','Welcomes the envoy and leads her toward the king.','Lucan led the damosel'],
      ['launcelot-peace-maiden','Identifies her sender and seeks Arthur’s audience.','from Sir Launcelot du Lake'],
    ],'The dwarf’s precise silent endpoint needs final review. Arthur and Gawaine are at the destination pavilion; Lucan’s broad statement of court goodwill is personal testimony, not unanimous roster data.'),
    scene('Arthur receives the offer but defers to Gawaine','arthur-gawaine-peace-maiden-offer-audience',[
      ['arthur','Weeps at the large offer but delegates the response to Gawaine.','give the damosel her answer'],
      ['gawaine','Argues retreat after the long expedition would bring shame.','now ye are passed thus far'],
      ['launcelot-peace-maiden','Delivers her message before the royal audience.','when she had told her tale'],
    ],'Arthur’s favourable response does not become acceptance because Gawaine’s answer is still to follow.'),
  ]},
  {book:20,chapter:20,scenes:[
    scene('Gawaine refuses the peace offer','gawaine-peace-maiden-final-refusal',[
      ['gawaine','Rejects negotiation as too late and repeats the death feud.','it is too late'],
    ],'The envoy hears the actual answer; Arthur remains the present authority who delegated it.'),
    scene('The messenger returns to Launcelot','lucan-peace-maiden-launcelot-return-report',[
      ['lucan','Escorts the weeping envoy to her palfrey.','to her palfrey'],
      ['launcelot-peace-maiden','Returns and delivers the answer.','came to Sir Launcelot'],
      ['launcelot','Weeps on hearing the refusal.','tears ran down'],
    ],'The cut spans departure and arrival with distinct endpoints. The dwarf’s return is not explicitly described; do not permanently strand him by automated absence inference either.'),
    scene('The allies urge battle but Launcelot maintains restraint','launcelot-allies-post-embassy-restraint',[
      ['launcelot','Asks the allies to obey his defensive policy and avoid the king until forced.','must needs defend me'],
    ],'Unnamed allies initially urge open battle, then fall silent and rest. No sortie occurs that night.'),
    scene('The siege of Benwick and the repelled ladders','benwick-dawn-siege-ladders-repelled',[],
      'At dawn the defenders see Benwick surrounded and beat back ladder assaults. Actual city walls and siege ladders require map and object support; neither force is wholly destroyed in this first assault.'),
    scene('Gawaine wounds Bors before the chief gate','gawaine-bors-benwick-chief-gate-wound',[
      ['gawaine','Challenges at the chief gate and nearly kills Bors in a joust.','before the chief gate'],
      ['bors-younger','Falls badly wounded and is rescued into town.','borne into the town'],
    ],'A fresh encounter distinct from the prior mutual wounds at Joyous Gard. Near death is not death.'),
    scene('Lionel wounded and rescued','gawaine-lionel-benwick-second-wound',[
      ['lionel','Comes out to avenge Bors and is wounded severely.','wounded him there passing sore'],
      ['gawaine','Unhorses Lionel in the reciprocal charge.','smote Sir Lionel down'],
    ],'Lionel too is carried inside alive. Do not conflate this wound with his earlier Joyous Gard body piercing.'),
    scene('The half-year siege and repeated challenges','gawaine-benwick-half-year-challenges',[
      ['gawaine','Challenges daily over half a year then calls Launcelot traitor before the gate.','endured half a year'],
    ],'Many unnamed casualties occur across both sides. Allies pressure Launcelot to respond; no precise daily victim list can be invented.'),
    scene('Launcelot accepts the challenge of treason','launcelot-benwick-treason-challenge-accepted',[
      ['launcelot','Concludes he must defend the charge or be recreant.','I must defend me'],
    ],'Decision precedes arming and combat. It does not establish the accusation legally or morally true.'),
    scene('Launcelot addresses Arthur before arming','launcelot-arthur-gawaine-benwick-preduel-parley',[
      ['launcelot','Orders arms at the tower gate and explains his six-month restraint.','gate of the tower'],
      ['gawaine','Interrupts and demands he come fight.','leave thy babbling'],
    ],'Arthur is the addressed besieger outside. The tower gate and chief city gate need hierarchical endpoint review rather than automatic identity.'),
    scene('The champions come out and non-interference is agreed','launcelot-gawaine-benwick-duel-covenant',[
      ['launcelot','Arms, mounts and emerges with a large supporting company.','mounted upon his horse'],
      ['arthur','Sees the strength previously held back and regrets the hostility.','he hath forborne me'],
    ],'Both champions take spears and the hosts agree not to interfere until death or surrender. Gawaine is the second champion already at the gate; no battle occurs before this covenant.'),
  ]},
  {book:20,chapter:21,scenes:[
    scene('The mounted clash brings both horses down','launcelot-gawaine-benwick-first-duel-mounted-fall',[
      ['launcelot','Meets Gawaine with spear and falls as both horses fail under the impact.','their horses fell'],
      ['gawaine','Dismounts after the reciprocal fall and readies his shield.','avoided their horses'],
    ],'Neither horse is explicitly killed; neither knight is yet defeated by surrender.'),
    scene('The sword combat begins','launcelot-gawaine-benwick-first-duel-swords',[
      ['launcelot','Trades strong sword blows and bleeds in several places.','blood brast out'],
      ['gawaine','Shares the bloody close combat.','divers places of their bodies'],
    ],'Both acquire real wounds without specified sites in this opening cut.'),
    scene('Gawaine’s three-hour gift explained','narrative-commentary',[],
      'The narrator explains a holy man’s gift tripling Gawaine’s might from underne to noon, and Arthur’s scheduling rule. Few others know; do not automatically give Launcelot prior knowledge or convert underne to an exact modern clock without qualification.','commentary'),
    scene('Launcelot endures and conserves his strength','launcelot-gawaine-first-duel-three-hour-defence',[
      ['launcelot','Fears the increasing strength and defends for three hours to conserve his own.','kept his might'],
      ['gawaine','Delivers increasingly forceful blows.','many sad strokes'],
    ],'Launcelot’s fiend comparison is mistaken fear, not Gawaine’s literal transformation.'),
    scene('Gawaine’s strength returns to its ordinary measure','launcelot-gawaine-first-duel-past-noon',[
      ['gawaine','Returns to his ordinary strength after noon.','no more but his own might'],
      ['launcelot','Feels the change and prepares to attack.','I must do my part'],
    ],'Loss of enhancement does not mean total paralysis or magical theft of all strength.'),
    scene('Gawaine struck down and spared','launcelot-gawaine-first-duel-head-blow-spared',[
      ['launcelot','Knocks Gawaine down by a helm blow and refuses to strike a fallen knight.','never smite a felled knight'],
      ['gawaine','Demands death and promises to fight again when healed.','when I am whole'],
    ],'The blow creates the head wound reopened in the second duel and later English fighting. He survives despite the death request.'),
    scene('Gawaine carried to the pavilion for treatment','gawaine-arthur-pavilion-first-duel-treatment',[
      ['gawaine','Is carried to Arthur’s pavilion and treated by leeches.','leeches were brought'],
      ['launcelot','Returns inside the city.','went into the city'],
    ],'The two endpoints separate after the fight. Salving is care, not proof of immediate recovery.'),
    scene('Launcelot makes another appeal to Arthur','launcelot-arthur-first-duel-goodwill-appeal',[
      ['launcelot','Again urges Arthur to remember old kindness and cease the siege.','remember you of old kindness'],
    ],'No acceptance is narrated. The conditional warning of deaths if his force emerges is not an actual new sortie.'),
  ]},
  {book:20,chapter:22,scenes:[
    scene('Arthur grieves and falls sick','arthur-benwick-war-grief-illness',[
      ['arthur','Acknowledges Launcelot’s restraint and becomes ill from grief over Gawaine and the war.','fell sick for sorrow'],
    ],'An explicit illness of unspecified bodily symptoms, not the head wound borne by Gawaine.'),
    scene('The quiet siege and Gawaine’s three-week treatment','gawaine-benwick-three-week-convalescence',[
      ['gawaine','Receives medical care in his tent for three weeks during reduced fighting.','lay sick three weeks'],
    ],'The siege continues with defence as needed; reduced fighting is not a formal truce or lifted encirclement.'),
    scene('Gawaine issues a second challenge','gawaine-benwick-second-gate-challenge',[
      ['gawaine','As soon as able to ride, arms and challenges Launcelot again before the chief gate.','might go and ride'],
    ],'Functional improvement is not proof the head wound has fully healed, which matters to its reopening.'),
    scene('Launcelot reluctantly agrees to meet him','launcelot-gawaine-second-duel-accepted',[
      ['launcelot','Reluctantly agrees after the renewed treason charge and says he now knows Gawaine’s power.','I know your might'],
      ['gawaine','Claims the former defeat was mishap and seeks to reverse it.','make amends'],
    ],'Knowledge gained in the first fight supports the different tactical expectation now; no new secret briefing is invented.'),
    scene('The hosts assemble and the second mounted clash','launcelot-gawaine-second-duel-mounted-clash',[
      ['launcelot','Arms and rides out before still-standing hosts, then unhorses Gawaine.','rode out at the gate'],
      ['gawaine','Breaks his spear and falls horse and man.','a hundred pieces'],
    ],'The hundred-pieces wording is the source’s emphatic description, not inventory tracking of exactly 100 fragments.'),
    scene('The second sword combat begins','launcelot-gawaine-second-duel-swords',[
      ['gawaine','Rises and demands foot combat after blaming his horse.','Alight, traitor knight'],
      ['launcelot','Dismounts and meets him with sword and shield.','avoided his horse'],
    ],'Both are alive and standing. Horse failure does not confirm its death.'),
    scene('Launcelot again waits through the enhanced strength','launcelot-gawaine-second-duel-three-hour-defence',[
      ['launcelot','Conserves breath and strength under his shield for three hours.','kept himself wonder covert'],
      ['gawaine','Presses with increasing strength, endurance and hostility.','increased his wind'],
    ],'The repeated enhancement is a daily gift, not a new item consumed or permanently acquired by the opponent.'),
    scene('Launcelot attacks and reopens Gawaine’s old wound','launcelot-gawaine-second-duel-old-head-wound',[
      ['launcelot','Attacks after the enhancement ends and strikes the old head wound.','upon the old wound'],
      ['gawaine','Falls unconscious from the reopening.','in a swoon'],
    ],'The same head wound persists across duels. This is not the final death or a distinct new wound on an invented side.'),
    scene('Gawaine revives and demands death but is spared','gawaine-launcelot-second-duel-revival-spared',[
      ['gawaine','Wakes, thrusts from the ground and again vows a future duel.','I am not yet slain'],
      ['launcelot','Refuses to strike a wounded man unable to stand and returns toward the city.','God defend me from such a shame'],
    ],'Explicit survival and second sparing. The renewed vow does not guarantee a third duel will take place.'),
    scene('The further recovery and news from England','gawaine-benwick-month-recovery-england-news',[
      ['gawaine','Recovers for nearly a month and is almost ready for another challenge.','lay sick near a month'],
      ['arthur','Receives English news that causes the host to leave.','tidings unto Arthur from England'],
    ],'Departure is triggered before the proposed third duel. The contents of the news belong to Book XXI; retain the transition without revealing them prematurely in reader state.'),
  ]},
]
