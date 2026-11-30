const scene=(title,place,cast,findings,mode=place==='narrative-commentary'?'commentary':'direct')=>[title,cast.map(([id,status,evidence])=>[id,status,place,evidence]),findings,mode]
export const presenceBookNine = [
  {book:9,chapter:1,scenes:[
    scene('Breunor asks knighthood at Arthur’s court','arthur-breunor-arrival-court',[
      ['breunor-la-cote','Names himself and asks to be knighted while wearing a badly fitting rich coat.','Breunor le Noire'],
      ['arthur','Asks the newcomer’s name.','What is your name?'],
      ['kay','Gives the mocking nickname La Cote Male Taile.','evil-shapen coat'],
    ],'The young Breunor is distinct from the dead lord of Pluere. His altered coat is an observed object, not an inherent defect in his body.'),
    scene('The story of the murdered father and the torn coat','arthur-breunor-arrival-court',[
      ['arthur','Asks why the youth wears the damaged coat.','for what cause'],
      ['breunor-la-cote','Reports his father’s murder while asleep and wears the slashed garment as a vow.','never shall be amended'],
    ],'The father and killer are unnamed and absent. The coat’s damage is memorial evidence, not newly inflicted wounds on the son.'),
    scene('Lamorak and Gaheris commend the youth','arthur-breunor-arrival-court',[
      ['lamorak','Recommends knighthood and compares the arrival to Launcelot’s youth.','Sir Lamorak and Sir Gaheris'],
      ['gaheris','Joins the recommendation.','make him knight'],
      ['arthur','Promises the ceremony next day.','to-morrow'],
    ],'The former Launcelot arrival is a comparison. The promised ceremony has not happened yet.'),
    scene('Arthur departs to hunt','arthur-hunt-departure-court',[
      ['arthur','Rides out next morning after a hart.','rode King Arthur'],
      ['breunor-la-cote','Is left with Guenever rather than joining the hunt.','left behind'],
      ['guenever','Remains at court with the youth.','Queen Guenever'],
    ],'The new-day promise is still pending, as the later actual knighting confirms. The endpoints separate the hunting party from those left behind.'),
    scene('The lion escapes its tower','guenever-lion-court',[
      ['guenever','Sees the escaped lion, flees and calls for rescue.','she cried and fled'],
    ],'A real captive lion breaks from a stone tower. Twelve knights stay and others flee; the text does not name the twelve or make every Round Table knight cowardly.'),
    scene('The youth kills the lion','guenever-lion-court',[
      ['breunor-la-cote','Draws his sword and kills the attacking lion.','clave his head in sunder'],
    ],'The rescue precedes knighthood. Guenever receives a report of the completed deed, which need not mean she personally witnessed every blow while fleeing.'),
    scene('Arthur returns and makes him knight','arthur-breunor-knighting-court',[
      ['arthur','Returns, hears Guenever’s account and confers the order.','forthwithal made him knight'],
      ['guenever','Reports the rescue.','queen told him'],
      ['breunor-la-cote','Receives knighthood after the lion episode.','made him knight'],
    ],'This is the fulfilled ceremony. Earlier courtesy references do not advance it.'),
    scene('The new knight accepts Kay’s name','arthur-breunor-knighting-court',[
      ['breunor-la-cote','Requests exclusive use of the nickname Kay gave him.','none other name'],
      ['arthur','Agrees to the request.','I assent'],
    ],'The chosen public name is La Cote Male Taile, while the true birth name remains known from his arrival.'),
  ]},
  {book:9,chapter:2,scenes:[
    scene('The messenger brings the black shield','arthur-black-shield-court',[
      ['maledisant','Arrives with a black shield bearing a white hand and sword.','a white hand in the middes'],
      ['arthur','Asks her origin and purpose.','from whence she came'],
    ],'The messenger is unnamed initially. The hand and sword are heraldic imagery, not an actual dismembered hand or a separate loose weapon.'),
    scene('The wounded owner’s unfinished quest','arthur-black-shield-court',[
      ['maledisant','Reports a dying knight’s commission to find someone to complete his quest.','he must die'],
    ],'The owner’s expected death is reported, not witnessed or certified by a named burial. His opponent and the former battle are absent subjects.'),
    scene('Arthur offers the adventure','arthur-black-shield-court',[
      ['arthur','Asks whether anyone will take up the shield and quest.','is there any of you'],
    ],'The court initially remains silent. Silence is not a completed choice of champion.'),
    scene('Kay handles the shield and refuses the quest','arthur-black-shield-court',[
      ['kay','Inspects the shield but denies accepting the adventure.','not to that intent'],
      ['maledisant','Says the quest requires a better knight.','lay down that shield'],
    ],'Temporary handling does not confer quest acceptance or permanent possession.'),
    scene('La Cote Male Taile accepts the shield','arthur-black-shield-court',[
      ['breunor-la-cote','Offers to take the adventure on his first day of knighthood.','this day made knight'],
    ],'The stated new rank matches the actual preceding ceremony. The question of the journey’s direction is still open.'),
    scene('The messenger warns the new knight','arthur-black-shield-court',[
      ['maledisant','Asks his name and predicts he will be slashed like his coat.','skin shall be as well hewn'],
      ['breunor-la-cote','Gives the nickname and accepts the risk.','ask you no salve'],
    ],'The predicted injuries are threats, not current physical wounds.'),
    scene('The horses and equipment brought','arthur-black-shield-departure',[
      ['breunor-la-cote','Receives horses and equipment from two squires and arms.','two squires'],
    ],'The squires are unnamed present helpers. Multiple brought horses are not all equipped as the rider’s single current mount.'),
    scene('The departure despite Arthur’s warning','black-shield-quest-road',[
      ['arthur','Warns against the difficult adventure.','I would not by my will'],
      ['breunor-la-cote','Insists and follows the departing messenger.','this adventure is mine'],
      ['maledisant','Rides out and begins reproaching him when overtaken.','fast followed after'],
    ],'The departure and overtaking form a route. Arthur stays at court rather than joining the escort.'),
  ]},
  {book:9,chapter:3,scenes:[
    scene('Kay sends Dagonet after the new knight','dagonet-black-shield-pursuit',[
      ['kay','Equips and sends Dagonet to challenge the novice.','ordained Sir Dagonet'],
      ['dagonet','Rides armed and calls for a joust.','make him ready to joust'],
    ],'Dagonet is Arthur’s fool and a distinct person, not Kay in borrowed armour. His title does not eliminate his physical capacity to ride and challenge.'),
    scene('Dagonet unhorsed and the messenger’s mockery','dagonet-black-shield-joust',[
      ['breunor-la-cote','Unhorses Dagonet.','over his horse’s croup'],
      ['dagonet','Falls in the novice’s first joust.','Sir Dagonet'],
      ['maledisant','Mocks the youth for being tested by the fool.','Fie for shame'],
    ],'The fall is not reported fatal. Her judgement does not erase the actual victory.'),
    scene('Bleoberis unhorses La Cote Male Taile','bleoberis-black-shield-joust',[
      ['bleoberis','Overthrows the novice and horse.','Sir Bleoberis smote him'],
      ['breunor-la-cote','Falls with his mount.','horse and all fell'],
    ],'The novice’s loss is genuine. No mount death is explicitly stated.'),
    scene('The refused challenge on foot','bleoberis-black-shield-joust',[
      ['breunor-la-cote','Rises and demands sword combat, then defends himself against the insults.','drew his sword'],
      ['bleoberis','Declines to fight on foot.','I will not fight upon foot'],
      ['maledisant','Is named while renewing the rebuke.','damosel Maledisant'],
    ],'The refusal leaves the test on foot unperformed. Maledisant’s personal name becomes known here.'),
    scene('Palomides gives the young knight another fall','palomides-black-shield-joust',[
      ['palomides','Overthrows the novice after two days’ travel.','two days'],
      ['breunor-la-cote','Acknowledges the fall but notes no opponent accepted a foot fight.','neither Bleoberis nor yet Palomides'],
      ['maledisant','Calls the refusals disdain.','disdain and scorn'],
    ],'The earlier armour ban has no supplied reconciliation in this reading order. Her explanation of the refusals remains opinion.'),
    scene('Mordred joins Maledisant’s company','black-shield-mordred-company',[
      ['mordred','Joins the messenger’s fellowship.','Sir Mordred'],
      ['maledisant','Travels with the new companion.','fellowship with the damosel'],
    ],'The novice remains the established questing companion. Joining does not grant Mordred the shield’s ownership.'),
    scene('The castle’s custom and the two guardians','orgulous-castle-approach',[],
      'The party reaches Castle Orgulous, where a compulsory joust threatens captivity or loss of equipment. Two unnamed guardians emerge; neither is yet dead or yielded.'),
    scene('Mordred falls and the second pair exchange horses','orgulous-castle-joust',[
      ['mordred','Is unhorsed by the first guardian.','smote Sir Mordred down'],
      ['orgulous-first-guardian','Defeats Mordred.','foremost'],
      ['breunor-la-cote','Mutually falls with the second guardian and remounts on the other’s horse.','took other’s horses'],
      ['orgulous-second-guardian','Exchanges mounts after the mutual overthrow.','either of them smote other down'],
    ],'The exchange is an explicit two-way horse transfer. The second guardian now rides the novice’s former mount.'),
    scene('The first guardian grievously wounded','orgulous-castle-joust',[
      ['breunor-la-cote','Challenges the man who threw Mordred and wounds him severely.','wounded him passing sore'],
      ['orgulous-first-guardian','Falls apparently dead.','as he had been dead'],
    ],'The simile does not itself certify his death. Keep this separate from the second guardian’s explicit killing.'),
    scene('The second guardian pursued and slain in the castle','orgulous-castle-entry',[
      ['breunor-la-cote','Pursues the fleeing second opponent into the castle and kills him.','there La Cote Male Taile slew him'],
      ['orgulous-second-guardian','Flees and is killed inside.','flight towards the castle'],
    ],'Mordred and Maledisant remain outside for the next chapter’s waiting scene.'),
  ]},
  {book:9,chapter:4,scenes:[
    scene('The hundred knights close around La Cote Male Taile','orgulous-castle-interior',[
      ['breunor-la-cote','Is surrounded and attacked by a hundred knights.','an hundred knights'],
    ],'The hundred are an unnamed collective, not a complete invented list of Arthur’s enemies.'),
    scene('The horse sent out of the gate','orgulous-chamber-wall',[
      ['breunor-la-cote','Dismounts, sends his endangered horse out and fights with his back to a wall.','put him out of the gate'],
    ],'The horse is protected alive, not killed. The rider is now on foot inside while the mount is outside.'),
    scene('The lady ties the horse at her postern','orgulous-postern-and-chamber',[
      ['orgulous-helping-lady','Slips out, secures the horse at her postern and returns to watch.','tied him to the postern'],
    ],'She is distinct from Maledisant waiting outside with Mordred. Her route connects chamber, postern and exterior.'),
    scene('The lady offers a way of escape','orgulous-chamber-window',[
      ['orgulous-helping-lady','Calls from the window and tells the knight where his horse waits.','there have I fastened thy horse'],
      ['breunor-la-cote','Hears the proposed escape route while fighting.','Thou knight'],
    ],'The prediction of eventual death is conditional on failing to escape, not a confirmed death.'),
    scene('The charge through the press to the postern','orgulous-postern-route',[
      ['breunor-la-cote','Breaks through the crowd toward the offered exit.','through the thickest press'],
    ],'The movement is on foot inside. No magical relocation puts him directly on the horse before reaching the gate.'),
    scene('Two gate guards slain and the escape','orgulous-postern-exterior',[
      ['breunor-la-cote','Kills two of four guards, disperses the others and remounts to escape.','at two the first strokes'],
    ],'The later total is twelve killed within the castle, exceeding the individually narrated blows. Preserve the total without fabricating nine additional named victims.'),
    scene('The companions see him return','orgulous-outside-companions',[
      ['maledisant','Supposes the knight dead or captured until he reappears.','either slain or taken prisoner'],
      ['mordred','Waits with the messenger and sees the return.','Sir Mordred'],
      ['breunor-la-cote','Rides back alive.','he came riding'],
    ],'The false supposition is corrected by direct sight.'),
    scene('Maledisant rejects his account','orgulous-outside-companions',[
      ['breunor-la-cote','Reports how he fought and escaped.','told all how he had sped'],
      ['maledisant','Accuses him of lying about the achievement.','Thou liest falsely'],
    ],'Her accusation does not override the narrator’s preceding direct account.'),
    scene('The courier investigates the castle','orgulous-courier-inquiry',[
      ['maledisant-courier','Asks the castle knights what happened.','courier of hers'],
    ],'The narrator says this attendant always rode with her, introducing previously silent company. The knights confirm twelve slain and call the victor fiendish as a comparison, not literal proof of demonic identity.'),
    scene('The report silences Maledisant','orgulous-outside-companions',[
      ['maledisant-courier','Returns with the corroborated account.','told her all'],
      ['maledisant','Lowers her head and says little.','smote down her head'],
    ],'Her knowledge changes from denial to corroborated report. The knight does not need to repeat the combat to earn that change.'),
    scene('Mordred defends the young knight’s promise','black-shield-continuing-road',[
      ['mordred','Defends the novice’s sword skill and explains his developing horsemanship.','usage and exercise'],
    ],'Maledisant and the novice continue the ride. The comparisons with Launcelot’s youth and other veterans are retrospective examples, not all those knights physically riding beside them.'),
    scene('The turn to Launcelot','narrative-commentary',[],
      'The narrator changes focus to Launcelot without moving the questing party into his next scene.'),
  ]},
  {book:9,chapter:5,scenes:[
    scene('Launcelot hears of the black-shield quest','arthur-launcelot-black-shield-news',[
      ['launcelot','Returns to court and hears about the novice’s rescue and quest.','heard he tell'],
    ],'The young knight and messenger are absent subjects of news.'),
    scene('The recalled rescue of Maledisant’s shield','arthur-launcelot-black-shield-news',[
      ['launcelot','Reproaches the court and recalls Tristram recovering this shield from Breuse.','rescued that shield'],
    ],'Book VIII.20–21 narrates the charge as a child, while this retrospective account calls it Maledisant’s shield. Preserve both source claims; do not silently rewrite the child or invent an extra unrecorded rescue.'),
    scene('Launcelot overtakes the company and Mordred leaves','launcelot-black-shield-company',[
      ['launcelot','Catches the questers within seven days and defends the novice from abuse.','within seven days'],
      ['breunor-la-cote','Is joined by the still-unrecognized knight.','saluted him'],
      ['maledisant','Turns her rebukes toward the newcomer.','rebuked Sir Launcelot'],
      ['mordred','Leaves upon seeing Launcelot.','left their fellowship'],
    ],'The narrator names Launcelot, but the novice and messenger learn his identity only later. Mordred’s departure is explicit.'),
    scene('Tristram’s letter about his marriage','tristram-launcelot-letter-delivery',[
      ['tristram-letter-maiden','Carries Tristram’s explanation of the unconsummated marriage.','by a damosel a letter'],
    ],'Tristram writes from elsewhere; the letter’s reported contents do not put him beside Launcelot. The courier differs from Maledisant herself.'),
    scene('Launcelot withdraws to read and reply','launcelot-letter-withdrawal',[
      ['launcelot','Leaves the questers to read and compose a reply.','to write another letter'],
    ],'His physical absence permits the subsequent capture. Do not leave him present but inexplicably idle in the six-knight attack.'),
    scene('The six knights at Pendragon','pendragon-six-knights-approach',[
      ['breunor-la-cote','Reaches Pendragon with Maledisant and unhorses the first challenger.','over his horse’s croup'],
      ['maledisant','Accompanies him to the castle.','rode with the damosel'],
    ],'Six guardians are present, with five still mounted after the first falls. No death is stated at that first overthrow.'),
    scene('La Cote Male Taile taken prisoner','pendragon-castle-prison',[
      ['breunor-la-cote','Is overwhelmed by the remaining five, seized and imprisoned.','kept him as prisoner'],
    ],'Maledisant’s own detention is not described with the same precision, though she is recovered as his companion later.'),
    scene('The reply sent and the bridge encounter','launcelot-nerovens-bridge',[
      ['launcelot','Sends the reply next morning, follows the quest and defeats a bridge challenger.','delivered the damosel with letters'],
      ['nerovens-lile','Jousts, fights on foot and is driven to hands and knees.','hands and his knees'],
    ],'The letter courier departs for Tristram. Nerovens is not named until the following private exchange.'),
    scene('The defeated knight yields','launcelot-nerovens-bridge',[
      ['nerovens-lile','Yields and asks the victor’s name.','that knight yielded'],
      ['launcelot','Accepts kindly but requires the other man’s name first.','tell me your name'],
    ],'The surrender is accepted rather than punished. Identity remains mutually unrevealed until the next cut.'),
    scene('Nerovens and Launcelot recognize one another','launcelot-nerovens-bridge',[
      ['nerovens-lile','Names himself as a knight made by Launcelot.','Sir Nerovens'],
      ['launcelot','Reveals his identity and welcomes the former pupil.','my name is Sir Launcelot'],
    ],'Recognition converts former opponents to friends. Launcelot prevents the attempted feet-kissing rather than accepting it as completed homage.'),
    scene('The warning of Pendragon’s prisoner','launcelot-nerovens-bridge',[
      ['nerovens-lile','Reports a knight taken yesterday at Pendragon and warns of its lord.','this night I heard say'],
    ],'The victim’s supposed Round Table status is hearsay, not proof the newly knighted Breunor has been formally admitted.'),
  ]},
  {book:9,chapter:6,scenes:[
    scene('Launcelot rides to rescue his fellow','pendragon-launcelot-approach',[
      ['launcelot','Recognizes the endangered companion and rides straight to Pendragon.','him shall I rescue'],
    ],'The rescue vow is future intent until the guards are overcome and prisoners released.'),
    scene('The six guardians attack together','pendragon-launcelot-combat',[
      ['launcelot','Meets six attackers and breaks the foremost knight’s back.','brake his back insunder'],
    ],'The first grave casualty is unnamed. Three spears hit and three miss; do not identify those six with every earlier guard without source support.'),
    scene('The second charge and the breaking spear','pendragon-launcelot-combat',[
      ['launcelot','Turns, transfixes another knight and breaks his spear.','throughout the back'],
    ],'The spear no longer remains intact for later courses. Four mounted opponents remain.'),
    scene('The remaining four unhorsed','pendragon-launcelot-combat',[
      ['launcelot','Uses his sword to throw the remaining four, badly wounded, then enters the castle.','passing sore wounded'],
    ],'The four are wounded rather than individually certified dead. Keep the source’s distinction from the first two penetrating blows.'),
    scene('Brian de les Isles arms and rides out','pendragon-brian-castle',[
      ['brian-isles','Is named as Pendragon’s lord and prepares for battle.','Sir Brian de les Isles'],
    ],'The source identifies him as Arthur’s enemy despite earlier courteous appearances of a Brian of the Isles. Final identity review must retain both contexts without fabricating a new genealogy.'),
    scene('The battle with Brian','pendragon-brian-combat',[
      ['launcelot','Falls with his horse and begins sword combat.','both their horses rashed'],
      ['brian-isles','Is mutually unhorsed and fights fiercely.','drew their swords'],
    ],'The horses are not explicitly killed by the collision.'),
    scene('Brian yields','pendragon-brian-combat',[
      ['launcelot','Strikes Brian down and pulls off his helm.','pulled off his helm'],
      ['brian-isles','Yields to avoid death.','put him in his mercy'],
    ],'The threatened execution is averted. Brian survives to comply with the release.'),
    scene('The prisoners of Pendragon released','pendragon-castle-release',[
      ['launcelot','Requires release of thirty Arthurian knights and forty women and then rides away.','thirty, and forty ladies'],
    ],'These are newly freed groups, distinct from previous prison populations. The total is not seventy named characters already identified in the source.'),
    scene('La Cote Male Taile regains his equipment','pendragon-castle-release',[
      ['breunor-la-cote','Recovers horse, armour and his travelling companion after release.','gat his horse'],
      ['maledisant','Is reunited with the rescued knight.','his Damosel Maledisant'],
    ],'Recovery confirms the equipment was retained, not destroyed. The woman is a companion, not an owned inventory object despite possessive wording.'),
    scene('Nerovens’ messenger reveals Launcelot’s name','pendragon-rescuer-identification',[
      ['nerovens-rescue-messenger','Arrives to learn the outcome and names Launcelot as the rescuer.','it was Sir Launcelot'],
      ['brian-isles','Is relieved such a knight defeated him.','Sir Brian full glad'],
      ['brian-wife','Shares the reaction.','so was his lady'],
    ],'Nerovens sent this maiden after the rescuer; he himself is absent. She is distinct from Tristram’s letter courier unless later identified.'),
    scene('Maledisant learns whom she rebuked','pendragon-rescuer-identification',[
      ['maledisant','Learns the companion she abused was Launcelot and regrets it.','passing heavy'],
      ['breunor-la-cote','Also learns his rescuer’s identity.','understood that it was Sir Launcelot'],
    ],'The revelation is delayed until after Launcelot rides away. Their earlier ignorance must remain intact.'),
  ]},
  {book:9,chapter:7,scenes:[
    scene('The companions overtake Launcelot','launcelot-bienpensant-reunion-road',[
      ['breunor-la-cote','Catches Launcelot within two miles and gives thanks.','within two mile'],
      ['maledisant','Apologizes and repeats the account of Tristram rescuing her shield.','rescued this black shield'],
      ['launcelot','Receives the returning companions.','saluted him'],
    ],'The repeated shield account reinforces the mismatch with the Book VIII child rescue. Preserve the actual sources rather than silently normalize either charge.'),
    scene('The source of Launcelot’s disclosed name','launcelot-bienpensant-reunion-road',[
      ['launcelot','Asks who exposed his identity and blames the messenger’s disclosure.','who told you my name?'],
      ['maledisant','Explains that Nerovens’s maiden identified him.','she told me your name'],
    ],'The explanation identifies the knowledge path. Nerovens and his messenger are absent subjects of the current discussion.'),
    scene('Launcelot requires an end to the rebukes','launcelot-bienpensant-reunion-road',[
      ['launcelot','Agrees to ride with them only if the novice is no longer abused.','upon this covenant'],
    ],'The young knight remains present and under his protection; this is no new knighting or fellowship admission.'),
    scene('Maledisant explains her concern','launcelot-bienpensant-reunion-road',[
      ['maledisant','Says her abuse arose from fear that the youth would die.','for great love'],
    ],'This is her explanation of motive. It does not erase the earlier insults or make them objectively accurate assessments of his ability.'),
    scene('The name Bienpensant bestowed','launcelot-bienpensant-reunion-road',[
      ['launcelot','Renames the messenger Bienpensant in response to her explanation.','Damosel Bienpensant'],
    ],'Maledisant and Bienpensant are the same woman. A later third name must likewise remain an identity change, not an additional companion.'),
    scene('The fortified bridge on Surluse’s border','surluse-first-fortified-bridge',[
      ['launcelot','Reaches the guarded bridge with his companions.','border of the country of Surluse'],
      ['breunor-la-cote','Is challenged because of the shield he carries.','that black shield'],
      ['maledisant','Travels with the two knights.','and they were at the bridge'],
    ],'The defenders allow only one at a time. The fortified bridge is a new barrier, not the earlier Nerovens bridge.'),
    scene('La Cote Male Taile asks to enter alone','surluse-first-fortified-bridge',[
      ['breunor-la-cote','Insists on entering first and asks rescue only if captured.','let me enter'],
      ['launcelot','Reluctantly grants permission.','Now go your way'],
    ],'Launcelot remains outside watching rather than fighting the first two opponents beside him.'),
    scene('Plaine de Force and Plaine de Amours unhorsed','surluse-first-bridge-combat',[
      ['breunor-la-cote','Overthrows the brothers in successive courses.','first La Cote Male Taile'],
      ['plaine-force','Falls in the first encounter.','Plaine de Force'],
      ['plaine-amours','Falls in the second encounter.','Plaine de Amours'],
    ],'Both live to challenge on foot. Similar names do not make them the same man.'),
    scene('The wounded knight fights both brothers on foot','surluse-first-bridge-combat',[
      ['breunor-la-cote','Dismounts and receives many wounds to head, breast and shoulders.','upon his shoulders'],
      ['plaine-force','Attacks jointly with his brother.','the two brethren'],
      ['plaine-amours','Attempts to flank the novice.','of both hands'],
    ],'The bodily wounds are real and persist into the next bridge encounter.'),
    scene('The two brothers yield','surluse-first-bridge-combat',[
      ['breunor-la-cote','Redoubles his attack and fells both.','felled them to the earth'],
      ['plaine-force','Yields rather than be killed.','had they not yielded'],
      ['plaine-amours','Shares the submission.','yielded them'],
    ],'Neither brother is killed. The accepted result is distinct from the next exhausted collapse.'),
    scene('The second bridge and Plenorius','surluse-second-bridge-combat',[
      ['breunor-la-cote','Selects the best of three horses and meets the third brother.','best horse'],
      ['plenorius','Mutually unhorses the wounded novice and begins sword combat.','Sir Plenorius'],
    ],'A deliberate mount change follows the first fight. The second fortified bridge must remain distinct from the first.'),
    scene('Launcelot and Bienpensant watch the long battle','surluse-second-bridge-view',[
      ['launcelot','Praises the endurance of a man already badly wounded.','grievous wounds'],
      ['maledisant','Fears the length and severity of her knight’s fight.','over long'],
    ],'They observe over two hours of combat from outside it. Their concern does not itself stop the duel.'),
  ]},
  {book:9,chapter:8,scenes:[
    scene('La Cote Male Taile collapses from his wounds','surluse-second-bridge-combat',[
      ['breunor-la-cote','Collapses from wounds and blood loss.','might not stand'],
      ['plenorius','Pities the exhausted young opponent and praises his endurance.','had ye been fresh'],
    ],'The collapse is not death or a fresh matched test of fully rested knights.'),
    scene('Plenorius carries him to the tower for care','plenorius-tower-sickroom',[
      ['plenorius','Carries the wounded knight inside and orders wine and treatment.','stop his bleeding wounds'],
      ['breunor-la-cote','Receives care in the tower.','took him up in his arms'],
    ],'The title calls him prisoner, while the action also shows mercy and medical care. Preserve both rather than describe torture absent from the scene.'),
    scene('The warning of the knight behind','plenorius-tower-sickroom',[
      ['breunor-la-cote','Warns of a stronger companion but refuses to name him.','Ye shall not know for me'],
      ['plenorius','Resolves to encounter the unknown follower.','whatsomever he be'],
    ],'The injured knight protects Launcelot’s identity; Plenorius has not learned it.'),
    scene('Launcelot demands the prisoner’s release','plenorius-tower-bridge-call',[
      ['launcelot','Calls for release or a fight.','deliver me the prisoner'],
    ],'The demand is from outside the tower. It does not place him already beside the patient.'),
    scene('The charge and the sword battle','plenorius-launcelot-combat',[
      ['plenorius','Rides out, falls in the collision and fights back toward the tower.','nigh his tower gate'],
      ['launcelot','Mutually falls then presses his opponent on foot.','recovered ground'],
    ],'Neither horse is explicitly killed. The retreat is spatial progress, not an accepted surrender yet.'),
    scene('Plenorius refuses the first demand to yield','plenorius-launcelot-combat',[
      ['launcelot','Offers life in return for submission and release.','yield thee to me'],
      ['plenorius','Answers with a hard helm stroke.','answered no word'],
    ],'The first proposed settlement is refused. The fierce blow does not certify Launcelot dead or literally emitting fire.'),
    scene('Plenorius yields the tower and prisoners','plenorius-launcelot-combat',[
      ['launcelot','Pulls Plenorius down and accepts his surrender.','received him'],
      ['plenorius','Submits himself, tower and prisoners.','all his prisoners'],
    ],'The agreement is accepted now, before the separate encounters with three more brothers.'),
    scene('The other three brothers defeated','surluse-other-bridge-combat',[
      ['launcelot','Defeats three additional brothers mounted and on foot.','other three of his brethren'],
      ['pillounes','Yields after defeat.','Pillounes'],
      ['pellogris','Is overcome with his brothers.','Pellogris'],
      ['pellandris','Shares the accepted surrender.','Pellandris'],
    ],'These three plus the first two and Plenorius make six brothers. No new deaths are stated.'),
    scene('King Carados and the other prisoners released','plenorius-tower-release',[
      ['launcelot','Returns to the tower and frees its captives.','all they were delivered'],
      ['carados-scotland-king','Is found captive and released.','King Carados of Scotland'],
    ],'This is the Scottish king, distinct from the dead giant-like Carados of the Dolorous Tower.'),
    scene('La Cote Male Taile refuses the fortresses','plenorius-postbattle-settlement',[
      ['launcelot','Offers the captured fortresses and bridges to his companion.','given him all these fortresses'],
      ['breunor-la-cote','Declines Plenorius’s livelihood if the brothers will serve Arthur.','I will not have'],
    ],'The refused grant does not become his estate. This differs from the later accepted grant of Pendragon.'),
    scene('The terms of service and conditional Round Table promise','plenorius-postbattle-settlement',[
      ['launcelot','Requires the six brothers’ service and promises Plenorius a seat if vacant.','so there be a place voided'],
      ['plenorius','Commits to the next Pentecost court.','next feast of Pentecost'],
    ],'The promise is conditional and future, not present formal admission.'),
    scene('Rest until the wounds are healed','plenorius-recovery-lodging',[
      ['launcelot','Stays with his wounded companion.','reposed them there'],
      ['breunor-la-cote','Recovers fully before departure.','whole of his wounds'],
    ],'The healing endpoint is explicit, while the duration is not. Leisure and unnamed ladies do not establish a new romance for every participant.'),
  ]},
  {book:9,chapter:9,scenes:[
    scene('Kay and Brandiles join the company','plenorius-recovery-lodging',[
      ['kay','Arrives and joins the group before departure within ten days.','Sir Kay, the Seneschal'],
      ['brandiles','Accompanies Kay and fellowships with the others.','Sir Brandiles'],
    ],'The departure includes Arthurian knights; Plenorius’s whole household is not necessarily one travelling party.'),
    scene('Brian dispossessed and Pendragon granted to La Cote Male Taile','pendragon-land-settlement',[
      ['launcelot','Dispossesses Brian for refusing Arthur’s service and grants Pendragon to the novice.','put Sir Brian de les Isles from his lands'],
      ['breunor-la-cote','Receives Pendragon and its lands.','gave to Sir La Cote Male Taile'],
    ],'This is an actual accepted grant, unlike the declined fortresses. Brian loses his estate but is not killed in this passage.'),
    scene('Nerovens appointed to govern','pendragon-governance',[
      ['launcelot','Summons Nerovens and appoints him under the new lord.','under La Cote Male Taile'],
      ['nerovens-lile','Receives administration of castle and country.','all the rule'],
    ],'Delegated governance does not change ultimate lordship into Nerovens’s independent ownership.'),
    scene('The return and Pentecost admissions','arthur-pentecost-breunor-admission',[
      ['breunor-la-cote','Returns and is admitted to the Round Table at Pentecost.','both made Knights'],
      ['plenorius','Receives the promised fellowship seat.','Sir Plenorius'],
      ['arthur','Grants both great lands.','great lands King Arthur gave'],
    ],'The ceremony now resolves the earlier hearsay calling the novice a Table knight before admission.'),
    scene('The marriage and the name Beauvivante','breunor-maledisant-wedding',[
      ['breunor-la-cote','Marries his former quest messenger.','wedded that damosel'],
      ['maledisant','Marries Breunor and is thereafter called Beauvivante.','called Beauvivante'],
    ],'Maledisant, Bienpensant and Beauvivante are one woman’s successive names. The husband generally retains his chosen coat nickname.'),
    scene('The later service and vengeance recalled','narrative-commentary',[],
      'The narrator summarizes later service and the eventual vengeance for Breunor’s father. No exact revenge scene, killer’s name or date is supplied, so do not invent a detailed execution or count a new present death.','prolepsis'),
  ]},
  {book:9,chapter:10,scenes:[
    scene('Bragwaine brings Isoud’s invitation to Brittany','brittany-bragwaine-invitation',[
      ['bragwaine','Carries Queen Isoud’s letter inviting Tristram and his wife.','by her maiden Bragwaine'],
      ['tristram','Receives the invitation while in Brittany.','was in Brittany'],
    ],'Queen Isoud is an absent writer. The invitation names the Breton wife, but her actual embarkation is not included in the following passenger list.'),
    scene('The secret voyage prepared','brittany-tristram-secret-vessel',[
      ['tristram','Invites Kehydius and prepares a private vessel.','privily a little vessel'],
      ['kehydius','Agrees to accompany him.','ready at all times'],
      ['bragwaine','Embarks with the named party.','Dame Bragwaine'],
      ['gouvernail','Travels as Tristram’s squire.','Gouvernail'],
    ],'Isoud of the White Hands is not in this explicit list. Do not automatically put her aboard solely because she was invited.'),
    scene('The landing in North Wales','tristram-north-wales-landing',[
      ['tristram','Is driven by contrary winds to North Wales near Castle Perilous.','coasts of North Wales'],
    ],'The castle name is common and does not prove this is Liones’s coastal home without further linkage.'),
    scene('The ten-day instructions to the ship’s company','tristram-north-wales-vessel',[
      ['tristram','Orders ten days’ waiting, then onward travel to Cornwall if he is absent.','these ten days'],
      ['gouvernail','Is told to remain aboard with the company.','Gouvernail, my squire, with you'],
    ],'Bragwaine stays with the ship’s company. The deadline is an instruction, not ten days already elapsed.'),
    scene('The grieving knight beside the well','tristram-lamorak-unknown-well',[
      ['tristram','Leaves with Kehydius and sees an absorbed armed knight.','mile and more'],
      ['kehydius','Accompanies the inland adventure.','Tristram and Kehydius'],
      ['lamorak','Sits by a well anonymously with a spear-bearing attendant nearby.','passing heavy'],
    ],'The new squire and load of spears belong to the unknown knight. Gouvernail remains with the vessel, not this combat party.'),
    scene('The unknown knight challenged','tristram-lamorak-unknown-well',[
      ['tristram','Challenges the silent stranger to joust with one or both companions.','with one of us'],
      ['lamorak','Arms without answering and takes a spear from his squire.','made no words'],
    ],'The stranger’s name is still withheld. A squire supplies successive spears; this is concrete equipment support.'),
    scene('Kehydius wounded and unhorsed','tristram-lamorak-well-combat',[
      ['kehydius','Requests the first joust and is badly wounded above the breast.','above the paps'],
      ['lamorak','Overthrows the first challenger.','Sir Kehydius had a fall'],
    ],'This new wound differs from Kehydius’s earlier Breton siege wound, after which he had resumed travel.'),
    scene('Tristram thrown from his horse','tristram-lamorak-well-combat',[
      ['tristram','Challenges next, falls and draws his sword in shame.','had a great fall'],
      ['lamorak','Takes a larger spear and overthrows Tristram.','a greater spear'],
    ],'The mounts are not explicitly killed. Tristram has suffered a real mounted defeat.'),
    scene('The long duel on foot','tristram-lamorak-well-combat',[
      ['tristram','Demands equal combat on foot and fights for nearly two hours.','full nigh two hours'],
      ['lamorak','Dismounts and accepts the sword battle.','alit upon foot'],
    ],'Kehydius remains wounded nearby; he is not one of the two duellists.'),
    scene('The request to exchange names','tristram-lamorak-well-combat',[
      ['tristram','Calls a pause and requests the stranger’s name.','hold thine hand'],
      ['lamorak','Offers a reciprocal exchange rather than immediate disclosure.','peradventure'],
    ],'Neither has yet confirmed recognition in this cut; the exchange follows in the next chapter.'),
  ]},
  {book:9,chapter:11,scenes:[
    scene('Tristram and Lamorak exchange names','tristram-lamorak-well-combat',[
      ['tristram','Identifies himself.','Sir Tristram de Liones'],
      ['lamorak','Gives his name in return.','Sir Lamorak de Galis'],
    ],'Mutual recognition is now explicit, after the anonymous two-hour fight.'),
    scene('The horn grievance renewed','tristram-lamorak-well-combat',[
      ['tristram','Renews anger over the horn and threatens a mortal conclusion.','one of us shall die'],
    ],'The threat does not erase the previous Servage reconciliation or certify either man dead.'),
    scene('Lamorak recalls their friendship on Servage','tristram-lamorak-well-combat',[
      ['lamorak','Reminds Tristram of their promised friendship.','Isle of Servage'],
    ],'The earlier island is a remembered place, not their current well’s location.'),
    scene('The fight resumes','tristram-lamorak-well-combat',[
      ['tristram','Attacks again until both tire.','lashed at Sir Lamorak'],
      ['lamorak','Continues the renewed combat.','either were weary'],
    ],'The second phase follows the interrupted first duel and recognition; it is not duplicate extraction of the same passage.'),
    scene('The mutual offers to yield','tristram-lamorak-well-combat',[
      ['tristram','Proposes avoiding mutual harm, refuses Lamorak’s submission and offers his own.','I yield me unto you'],
      ['lamorak','Offers the victory in courtesy.','I will yield me'],
    ],'Both offers arise from respect and are not imposed humiliating defeats. The final settlement is a mutual oath.'),
    scene('The oath never to fight one another','tristram-lamorak-well-combat',[
      ['lamorak','Proposes a permanent mutual non-combat oath.','let us be sworn'],
      ['tristram','Swears with his reconciled companion.','nor for weal nor for woe'],
    ],'The oath is current, while its lifelong scope does not move the narrative to either death.'),
  ]},
  {book:9,chapter:12,scenes:[
    scene('Palomides pursues the Questing Beast','questing-beast-well-approach',[
      ['palomides','Follows the composite Questing Beast as his quest.','Sir Palomides followed'],
    ],'The beast has the named animal features and a noise like sixty hounds. That comparison must not generate sixty actual accompanying dogs.'),
    scene('The two knights unhorsed with one spear','questing-beast-well-encounter',[
      ['palomides','Unhorses both knights with one spear and continues after Galtisant.','both with one spear'],
      ['tristram','Falls and resents the refusal of a foot fight.','Sir Tristram'],
      ['lamorak','Is likewise overthrown.','Sir Lamorak'],
    ],'Galtisant is another name for the same Questing Beast. The departing rider does not remain to fight two sword duels.'),
    scene('The narrator reflects on fortune in arms','narrative-commentary',[],
      'The narrator explains that no knight always wins and fortune may reverse apparent rankings. This is commentary, not a new physical participant or supernatural agent assigned every fall.'),
    scene('Kehydius carried to the forester’s lodge','kehydius-north-wales-forester-lodge',[
      ['tristram','Helps carry Kehydius on a shield to care and stays three days.','abode three days'],
      ['lamorak','Shares the carrying and stay.','betwixt them both'],
      ['kehydius','Is entrusted wounded to a forester.','keep him well'],
    ],'This forester is not automatically the Cornish keeper of Lambegus. Kehydius is not explicitly healed by the three-day stay.'),
    scene('The parting at the cross and the challenge for Palomides','tristram-lamorak-crossroads',[
      ['tristram','Sends a possible challenge via Lamorak and rides back near Kehydius.','same well'],
      ['lamorak','Departs along a separate road.','a sundry way'],
    ],'The challenge is conditional on meeting Palomides. It has not yet been delivered or accepted.'),
    scene('Lamorak hears Meliagaunce’s complaint','meliagrance-lamorak-chapel',[
      ['lamorak','Stops at a chapel and overhears a second knight.','rode until he came to a chapel'],
      ['meliagrance','Arrives unaware of Lamorak and laments love of Guenever.','King Bagdemagus’ son'],
    ],'Guenever is an absent object of the complaint. Meliagaunce does not know he has a listener.'),
    scene('The two knights waiting in the wood','lamorak-two-ambushers-wood',[
      ['lamorak','Rides on next morning and questions two waiting knights.','what do ye hoving here'],
    ],'The two are unnamed and waiting to avenge their brother, not necessarily the earlier brothers defeated in another forest encounter.'),
    scene('The threatened ambush of Launcelot','lamorak-two-ambushers-wood',[
      ['lamorak','Challenges their confidence in killing Launcelot.','a noble proved knight'],
    ],'Launcelot and the dead brother are absent subjects. Their vow to kill him does not certify his location, capture or death.'),
  ]},
  {book:9,chapter:13,scenes:[
    scene('Launcelot passes the waiting knights','lamorak-launcelot-ambush-road',[
      ['lamorak','Greets Launcelot and offers help.','Sir Lamorak saluted him'],
      ['launcelot','Declines help courteously and continues.','not at this time'],
    ],'The two threatened ambushers do not carry out their boast. The friendly greeting is direct, not a messenger report.'),
    scene('Lamorak finds the would-be attackers hiding','lamorak-two-ambushers-wood',[
      ['lamorak','Returns and rebukes the two knights hiding in the leaves.','false cowards'],
    ],'The discovery disproves their confident threat. He neither kills them nor reveals an otherwise unsupplied personal identity.'),
    scene('Meliagaunce challenged over his love','lamorak-meliagrance-meeting',[
      ['lamorak','Reveals he overheard the chapel complaint.','not far from you'],
      ['meliagrance','Confirms his love for Guenever and offers to defend her beauty.','I love Queen Guenever'],
    ],'Meliagaunce learns that his earlier private speech had a listener. Guenever remains absent.'),
    scene('The rival praise of Guenever and Morgawse','lamorak-meliagrance-meeting',[
      ['lamorak','Claims Morgawse is the fairest.','Queen Morgawse of Orkney'],
      ['meliagrance','Disputes the comparison and challenges.','prove with my hands'],
    ],'The two queens are subjects of opinion, not physical participants or objective ranks in a beauty scale.'),
    scene('The joust and the sword fight','lamorak-meliagrance-combat',[
      ['lamorak','Is mutually unhorsed and presses Meliagaunce on foot.','put him always aback'],
      ['meliagrance','Trades wounds in the prolonged combat.','either had wounded other sore'],
    ],'Neither horse is explicitly killed. Both knights remain alive.'),
    scene('Launcelot and Bleoberis intervene','lamorak-meliagrance-combat',[
      ['launcelot','Rides between the combatants and asks the cause.','rode betwixt them'],
      ['bleoberis','Arrives beside Launcelot.','Sir Launcelot and Sir Bleoberis'],
      ['meliagrance','Explains the rival praise.','for what cause'],
    ],'Lamorak remains present. The intervention begins as mediation, not immediate alliance against one side.'),
    scene('Launcelot offers a new challenge','lamorak-meliagrance-combat',[
      ['launcelot','Dismounts and challenges Lamorak over Guenever’s precedence.','make thee ready'],
      ['lamorak','Explains subjective affection and reluctance to fight a respected friend.','in mine eye'],
    ],'The new duel is proposed but never fought. The existing wounds should not be reset during the discussion.'),
    scene('Bleoberis argues for courtesy','lamorak-meliagrance-combat',[
      ['bleoberis','Rebukes Launcelot’s judgement and asks reconciliation.','be good friends'],
    ],'His unnamed lady is a comparison, not a new arrival. He defends Lamorak’s right to opinion without claiming a universal fact of beauty.'),
    scene('Launcelot apologizes and the company parts','lamorak-meliagrance-parting',[
      ['launcelot','Apologizes and leaves with Bleoberis.','forgive me mine evil will'],
      ['bleoberis','Departs with Launcelot.','Sir Bleoberis departed'],
      ['lamorak','Accepts amends and takes a separate route.','amends is soon made'],
      ['meliagrance','Also departs separately.','either departed from other'],
    ],'The four are no longer one travelling group after this explicit parting.'),
    scene('Arthur unhorses the unknowing Lamorak','arthur-lamorak-anonymous-joust',[
      ['arthur','Unhorses and badly wounds Lamorak with a spear, then rides away.','wounded him sore'],
      ['lamorak','Resents the refusal of a foot fight without recognizing Arthur.','knew not King Arthur'],
    ],'The king is known to the narrator, not the defeated rider. The event is a new injury after the previous sword fight.'),
  ]},
  {book:9,chapter:14,scenes:[
    scene('Kay disparages Cornish knighthood','kay-tristram-meeting-road',[
      ['kay','Names himself and disparages Cornwall.','never that ever good knight'],
      ['tristram','Gives only his country and rebukes Kay’s speech.','shamefullest knight of your tongue'],
    ],'Kay lacks Tristram’s name. The insult is personal prejudice, not an editorial claim about Cornish people.'),
    scene('Tor unhorses Kay','tor-kay-bridge-joust',[
      ['tor','Blocks passage and throws Kay.','Sir Tor, Sir Lamorak’s half-brother'],
      ['kay','Falls in the compulsory joust.','gave Sir Kay a fall'],
    ],'The source explicitly gives the half-brother relationship. The bridge is unnamed and not automatically a previously visited fortress.'),
    scene('The four knights at supper','tristram-kay-tor-brandiles-lodging',[
      ['tristram','Hears three companions disparage Cornwall without giving his name.','discovered not his name'],
      ['kay','Shares the meal.','these four knights'],
      ['brandiles','Is found at the lodging.','Sir Brandiles'],
      ['tor','Arrives after the others.','came thither anon after'],
    ],'The three other diners speak collectively. Silence by Tristram does not mean agreement.'),
    scene('Brandiles and Tor unhorsed','tristram-morning-counter-joust',[
      ['tristram','Overthrows Brandiles and Tor and refuses Kay’s company.','would not of his fellowship'],
      ['brandiles','Falls with his horse.','horse and all'],
      ['tor','Is defeated in the second course.','smote him down'],
      ['kay','Follows the victor without being accepted as companion.','Sir Kay followed'],
    ],'Neither opponent is explicitly killed. Tristram demonstrates ability without revealing the name yet.'),
    scene('The decision to ask the Cornish knight’s name','kay-brandiles-following-road',[
      ['brandiles','Asks Kay to help learn the victor’s identity.','what is that knight’s name'],
      ['kay','Agrees to follow and ask.','we shall pray him'],
    ],'Tor is not explicitly part of this pursuit.'),
    scene('The meeting at the well','tristram-kay-brandiles-well',[
      ['tristram','Drinks unhelmed, then arms and offers another joust.','laced on his helm'],
      ['brandiles','Explains they want his name rather than another fight.','come not in that intent'],
      ['kay','Accompanies Brandiles at the request.','they were ware'],
    ],'No new combat occurs; rearming responds to uncertainty.'),
    scene('Tristram reveals his name','tristram-kay-brandiles-well',[
      ['tristram','Gives his name and Mark’s kinship.','my name is Sir Tristram de Liones'],
    ],'The listeners now know the person whose country they disparaged.'),
    scene('The invitation to Round Table fellowship','tristram-kay-brandiles-well',[
      ['brandiles','Invites the renowned knight into the fellowship’s company.','right glad of your company'],
      ['tristram','Modestly declines as not yet worthy.','unable to be of their fellowship'],
    ],'This is an invitation and refusal, not formal Round Table admission.'),
    scene('Kay’s praise and the parting','tristram-kay-brandiles-well',[
      ['kay','Praises Tristram’s prowess and truth after learning the name.','most of prowess'],
      ['tristram','Talks with the two before separate departures.','departed either from other'],
    ],'Kay’s changed speech does not erase his earlier insult or prove he knew the identity all along.'),
  ]},
  {book:9,chapter:15,scenes:[
    scene('Annowre draws Arthur from Cardiff into the forest','cardiff-annowre-forest-route',[
      ['annowre','Lures Arthur from Cardiff by promises, seeking sex.','Her name was Annowre'],
      ['arthur','Rides with her into North Wales’s Forest Perilous.','made King Arthur to ride'],
    ],'The introduction explains the king’s presence in the forest retrospectively. Launcelot, Brandiles and others follow after missing him, not necessarily as a joined escort.'),
    scene('Arthur refuses Annowre','annowre-tower',[
      ['annowre','Presses Arthur for sex at her tower.','desired him to lie by her'],
      ['arthur','Remembers Guenever and refuses despite magical pressure.','would not lie by her'],
    ],'The coercive attempt fails. Guenever is remembered, not physically in the tower.'),
    scene('The plot to destroy Arthur','annowre-forest-repeated-rides',[
      ['annowre','Arranges repeated rides hoping to have Arthur slain after failing to possess him.','false means'],
    ],'Arthur’s own knights accompany some rides in the wording; do not identify all of them as knowing conspirators.'),
    scene('Nimue seeks a knight to help the king','nimue-forest-rescue-search',[
      ['nimue','Uses her craft to learn the danger and searches for Launcelot or Tristram.','that hight Nimue'],
    ],'The named lake lady is Nimue, not the woman beheaded by Balin. The feared death is conditional on no rescue, not already fulfilled.'),
    scene('Nimue finds Tristram and warns of the danger','nimue-tristram-rescue-meeting',[
      ['nimue','Recognizes Tristram and urges immediate help for Arthur.','within these two hours'],
      ['tristram','Agrees to follow and rescue the king.','ready to help'],
    ],'Nimue knows his identity; the later rescued Arthur does not automatically gain it.'),
    scene('Arthur struck down beneath the tower','annowre-tower-combat-ground',[
      ['arthur','Fights two knights on foot and is knocked down and unhelmed.','unlaced his helm'],
      ['tristram','Arrives with Nimue and sees the imminent killing.','Sir Tristram beheld'],
      ['nimue','Reaches the tower with her recruited rescuer.','they rode together'],
    ],'The two attackers are unnamed and distinct from the king’s whole following. The king is still alive.'),
    scene('Annowre takes the king’s sword','annowre-tower-combat-ground',[
      ['annowre','Seizes Arthur’s sword to behead him.','King Arthur’s sword'],
    ],'The sword is not named in this cut, so the working ledger does not force an Excalibur identification solely from ownership.'),
    scene('Tristram kills the two attackers','annowre-tower-combat-ground',[
      ['tristram','Kills one knight through the body and the other with a back-breaking stroke.','fell dead'],
    ],'Two actual attackers die. The action prevents Arthur’s execution rather than restoring a dead king.'),
    scene('Arthur kills Annowre and Nimue takes the head','annowre-tower-combat-ground',[
      ['nimue','Urges pursuit and takes the severed head onto her saddle bow.','took up her head'],
      ['arthur','Overtakes Annowre and beheads her with the same sword.','with the same sword'],
      ['annowre','Is killed during the pursuit.','smote off her head'],
    ],'The sword returns to Arthur by this action without an itemized handoff. Nimue carries an actual head, not a trophy invented for decoration.'),
    scene('The anonymous rescuer escorts Arthur','tristram-arthur-escort-road',[
      ['tristram','Provides Arthur a mount, refuses his name and asks Nimue to keep it secret.','not to discover his name'],
      ['arthur','Thanks the rescuer and seeks his identity.','desired to wit his name'],
    ],'The new mount’s owner is not supplied. The king’s gratitude does not itself identify the rescuer.'),
    scene('Ector challenges and is unhorsed','ector-tristram-arthur-road-joust',[
      ['ector-de-maris','Challenges without recognizing either rider.','knew not King Arthur nor Sir Tristram'],
      ['tristram','Unhorses Ector.','smote him from his horse'],
    ],'Arthur remains present but does not fight. The fall is not a death.'),
    scene('Arthur left in Ector’s company','arthur-ector-road-reunion',[
      ['tristram','Points out Arthur’s knight, again withholds his name and departs.','Not at this time'],
      ['arthur','Asks once more for the rescuer’s identity.','let me wit what ye are'],
      ['ector-de-maris','Remains with the king after Tristram leaves.','together'],
    ],'The escort changes hands. The text does not narrate the exact instant Ector recognizes his king, but their resulting company is explicit.'),
  ]},
  {book:9,chapter:16,scenes:[
    scene('The reunion at the well and the voyage to Cornwall','tristram-cornwall-vessel-return',[
      ['tristram','Meets Lamorak, collects Kehydius and returns to the ship.','at a day set'],
      ['lamorak','Keeps the rendezvous.','Sir Lamorak met at the well'],
      ['kehydius','Is brought from the forester to the ship.','took Kehydius'],
      ['bragwaine','Has remained with the vessel.','where they left Dame Bragwaine'],
      ['gouvernail','Is reunited with his lord before the voyage.','and Gouvernail'],
    ],'The source says the company sails together to Cornwall. The ten-day instruction’s exact elapsed interval is not separately confirmed, and Kehydius’s fitness to travel does not specify a complete cure.'),
    scene('The company comes to Dinas','dinas-cornwall-refuge',[
      ['tristram','Goes to Dinas after landing on Bragwaine’s advice.','rode unto Sir Dinas'],
      ['dinas-seneschal','Receives the trusted friend’s party.','a trusty friend'],
      ['bragwaine','Guides the choice of refuge.','assent and information'],
    ],'Mark is not informed by this private refuge arrangement.'),
    scene('Isoud receives the news of Tristram','isoud-cornwall-return-news',[
      ['bragwaine','Reports the arrival to the queen.','told the queen'],
      ['dinas-seneschal','Carries the news with Bragwaine.','Sir Dinas rode'],
      ['isoud-ireland','Swoons for joy and requests a meeting.','help that I might speak'],
    ],'The emotional swoon is followed by speech, not death. Tristram remains absent until brought secretly.'),
    scene('The secret reunion in Isoud’s chamber','isoud-secret-chamber',[
      ['dinas-seneschal','Escorts the men secretly to the assigned room.','privily unto the court'],
      ['bragwaine','Shares the escort.','Dame Bragwaine brought'],
      ['tristram','Is reunited privately with Queen Isoud.','joys that were betwixt'],
      ['kehydius','Enters the chamber with Tristram.','and Kehydius'],
      ['isoud-ireland','Receives the visitors in her chosen chamber.','had assigned it'],
    ],'The Breton wife is absent; she was not in the explicit secret voyage passenger list.'),
    scene('Kehydius’ love and the narrator’s forewarning','narrative-commentary',[],
      'The narrator says Kehydius falls in love at first sight and anticipates his eventual death for it. Do not kill him before the letters and later confrontation in which he acts.','prolepsis'),
    scene('The letters and Isoud’s unwary reply','kehydius-isoud-secret-letters',[
      ['kehydius','Writes private love letters and verses.','letters and ballads'],
      ['isoud-ireland','Replies from pity and without foresight.','to comfort him'],
    ],'The reply is not described as a sexual affair. Tristram’s later accusation is his interpretation of the correspondence.'),
    scene('Tristram’s hidden lodging','tristram-isoud-secret-turret',[
      ['tristram','Stays hidden in a turret assigned by the queen.','in a turret'],
      ['isoud-ireland','Visits when she can.','came unto Sir Tristram'],
    ],'Repeated visits do not put every courtier in the refuge or make Mark aware of the hidden guest.'),
    scene('The letters found above Mark’s window','isoud-upper-chamber-and-mark-chess',[
      ['tristram','Finds the exchanged letters upstairs.','found the letter'],
      ['kehydius','Is in the upper chamber.','were within the chamber'],
      ['isoud-ireland','Is there when the discovery occurs.','same chamber'],
      ['mark','Plays chess directly below.','under a chamber window'],
    ],'The king is at another level and not established as hearing the private confrontation above him.'),
    scene('Tristram accuses Isoud and Kehydius','isoud-upper-chamber',[
      ['tristram','Accuses both and threatens Kehydius while restating his marriage was unconsummated.','she is a clean maiden for me'],
      ['isoud-ireland','Faces the accusation based on her letter.','a traitress to me'],
      ['kehydius','Is threatened for the correspondence.','revenge it upon thee'],
    ],'The allegation of treason is Tristram’s response to the letters. The source has supplied pity as Isoud’s motive, not an independently witnessed affair.'),
    scene('Isoud swoons and Kehydius leaps from the window','isoud-upper-chamber-window',[
      ['tristram','Draws to attack Kehydius.','drew out his sword'],
      ['isoud-ireland','Swoons during the confrontation.','swooned to the earth'],
      ['kehydius','Escapes through the bay window over Mark’s head.','leapt out at a bay-window'],
    ],'No sword wound to Kehydius is inflicted here. The fall creates the king’s observed puzzle below.'),
    scene('Kehydius gives Mark a false explanation','mark-lower-chess-place',[
      ['mark','Asks the falling man’s identity and reason.','what is the cause'],
      ['kehydius','Claims he accidentally fell while asleep at the window.','I slumbered'],
    ],'The excuse is false and does not give Mark the true facts upstairs. It does not actually prove Kehydius had been sleeping.'),
  ]},
  {book:9,chapter:17,scenes:[
    scene('Tristram arms and leaves Tintagil openly','tintagil-tristram-open-departure',[
      ['tristram','Fears discovery, arms and rides out when no one resists.','openly'],
      ['gouvernail','Is sent to fetch horse and spear.','sent Gouvernail'],
    ],'The following encounter explicitly leaves Tristram with sword only despite the spear request. The exact unfulfilled handoff is not narrated.'),
    scene('Gingalin unhorsed and his horse killed','tintagil-gate-gingalin-joust',[
      ['gingalin','Challenges with spear and is knocked from his saddle.','Sir Gawaine’s son'],
      ['tristram','Strikes Gingalin and accidentally or incidentally cuts through the mount’s neck as the sword slides.','carved asunder his horse’s neck'],
      ['mark','Witnesses the encounter from the castle.','all this doing saw King Mark'],
    ],'The horse is killed, but Gingalin survives. The source names the rider’s father without a separate genealogy scene.'),
    scene('Mark gives Gingalin another horse','tintagil-gingalin-reception',[
      ['mark','Summons the wounded knight, recognizes him and provides a replacement mount.','gave him an horse'],
      ['gingalin','Says he cannot name the sorrowful opponent.','I wot not'],
    ],'Mark’s observation does not give Gingalin identity knowledge the knight expressly lacks.'),
    scene('Fergus finds Tristram in sorrow','tristram-fergus-forest-meeting',[
      ['fergus','Finds his lord in the forest.','a knight of his own'],
      ['tristram','Falls from his horse in a swoon and suffers for three days and nights.','three days and three nights'],
    ],'Fergus is now explicitly a knight in Tristram’s service, matching the earlier anticipation in Marhaus’s story. The swoon is not death.'),
    scene('Fergus meets Palomides’ messenger','fergus-palomides-maiden-road',[
      ['fergus','Is sent for news and tells the searching maiden where Tristram is.','In such a place'],
      ['palomides-tristram-search-maiden','Learns of the severe distress.','came from Sir Palomides'],
    ],'The messenger is unnamed and distinct from Palomides himself. Fergus and she proceed on separate errands.'),
    scene('Fergus finds Isoud grieving','isoud-grieving-sickroom',[
      ['fergus','Finds Queen Isoud ill in bed.','found Queen Isoud'],
      ['isoud-ireland','Grieves intensely.','sick in her bed'],
    ],'The scene does not report her death or identify a modern diagnosis. Tristram is absent in the forest.'),
    scene('The messenger follows Tristram’s wanderings','tristram-search-maiden-forest',[
      ['palomides-tristram-search-maiden','Finds him repeatedly and brings food he refuses.','brought him meat and drink'],
      ['tristram','Rides away and evades her for days.','three days'],
    ],'The repeated pursuit is a sequence of locations. Her attempts at comfort do not produce recovery.'),
    scene('Tristram found beside the earlier rescue castle','adtherp-castle-lady-report',[
      ['palomides-tristram-search-maiden','Tells the castle’s lady of his condition nearby.','Right here by your castle'],
      ['adtherp-castle-lady','Offers provisions and a harp on which he taught her.','an harp I have of his'],
    ],'The narrator links the castle to Isoud’s earlier intervention in the Palomides duel. The lady’s exact family relationship to Adtherp is not supplied, and her lesson is reported backstory.'),
    scene('The lady offers food and the harp','tristram-adtherp-castle-outskirts',[
      ['adtherp-castle-lady','Brings food with the maiden.','this lady and damosel'],
      ['palomides-tristram-search-maiden','Shares the effort to feed him.','brought him meat and drink'],
      ['tristram','Eats very little.','ate little thereof'],
    ],'The food offering is actual; accepting a little does not end the distress.'),
    scene('Armour and horse set aside in the wilderness','tristram-wilderness-disarmament',[
      ['tristram','Sends away his horse, removes armour and alternates destructive wandering with harp-playing.','put his horse from him'],
    ],'Equipment leaves his immediate person. The text does not say the mount dies or name a new owner; his later unarmed vulnerability must be preserved.'),
    scene('The harp draws Tristram back','tristram-harp-quarter-year',[
      ['adtherp-castle-lady','Plays to draw him when she cannot find him.','play upon that harp'],
      ['tristram','Returns to listen and sometimes plays himself over a quarter-year.','a quarter of a year'],
    ],'This is a repeated routine, not continuous presence in one room. The quarter-year must be considered alongside the later half-year wording without a fabricated exact calendar.'),
    scene('Tristram among the shepherds','tristram-shepherds-wilderness',[
      ['tristram','Leaves, loses weight and relies on shepherds who feed, beat and shear him.','beat him with rods'],
    ],'The degrading treatment is actual abuse, not a comic redesign of the character or a new chosen identity.'),
  ]},
  {book:9,chapter:18,scenes:[
    scene('Dagonet and his squires stop at the well','dagonet-tristram-forest-well',[
      ['dagonet','Stops to drink with two squires and loses control of the horses.','horses brake loose'],
    ],'This is the familiar Dagonet, not Tristram renamed as a fool. The two companions are unnamed.'),
    scene('The three visitors put in the water and their horses recovered','dagonet-tristram-forest-well',[
      ['tristram','Dunks Dagonet and both squires, then retrieves their horses and makes them depart.','brought them again one by one'],
      ['dagonet','Is put in the water and sent away wet.','soused Sir Dagonet'],
    ],'No drowning is narrated. The shepherds laugh as witnesses, which motivates Dagonet’s later retaliation.'),
    scene('The wilderness and the messenger’s report','palomides-search-maiden-report',[
      ['palomides-tristram-search-maiden','Returns to report the condition after the wilderness summary.','told him all the mischief'],
      ['palomides','Pities Tristram and resolves to seek him.','comfort him an I may'],
    ],'The narrator gives half a year of wilderness life; overlap with the quarter-year routine is unresolved. Tristram is absent from this report.'),
    scene('Kehydius and Palomides undertake the search','palomides-kehydius-forest-search',[
      ['kehydius','Leaves Cornwall by Isoud’s order and meets Palomides.','commanded Sir Kehydius out'],
      ['palomides','Shares his love complaint and recruits him to search for Tristram.','three days and three nights'],
    ],'Both seek to help a romantic rival. The prior expulsion is retrospective, not a current joint interview with the queen.'),
    scene('The two searchers meet Mark alone','palomides-kehydius-mark-road',[
      ['palomides','Recognizes the isolated king and threatens him over Tristram’s distress.','Sir Palomides knew him'],
      ['kehydius','Does not recognize Mark at this encounter.','Kehydius knew him not'],
      ['mark','Is found apart from his men and unarmed.','all alone'],
    ],'Recognition is explicitly asymmetric despite Kehydius’s earlier brief exchange with Mark after the window leap. Preserve the source’s current statement.'),
    scene('Mark avoids the challenge and the company parts','palomides-kehydius-mark-road',[
      ['mark','Declines combat, cites the letters and denies causing the distress.','I did to him no displeasure'],
      ['palomides','Drops the challenge but refuses Tintagil and turns toward Logris.','would not'],
      ['kehydius','States his intention to go to Brittany.','go into Brittany'],
    ],'Mark’s self-exculpation is speech, not a narrator’s cancellation of his earlier harms. The offered armour exchange does not take place.'),
    scene('Dagonet attacks the shepherds','dagonet-shepherd-retaliation',[
      ['dagonet','Mistakenly blames the shepherds for setting Tristram on him and beats them with his squires.','all to beat them'],
    ],'This returns to the well incident’s aftermath after the inserted search story. The suspicion of orchestration is unsupported.'),
    scene('Tristram takes Dagonet’s sword and kills a squire','tristram-dagonet-sword-seizure',[
      ['tristram','Defends his feeders, throws Dagonet down, takes his sword and kills one squire.','smote off his head'],
      ['dagonet','Is badly bruised and loses his weapon.','wrast his sword'],
    ],'One squire dies and the other flees. Dagonet survives to report; the seized sword now arms the wandering Tristram.'),
    scene('Dagonet’s report and Mark’s mistaken identification','mark-dagonet-report-court',[
      ['dagonet','Reports the violent naked man by the well without recognizing him.','almost slain me'],
      ['mark','Mistakes the description for Matto le Breune.','that is Sir Matto'],
    ],'Matto is an absent mistaken referent with a separate reported history involving Gaheris. Do not merge him with Tristram or treat the conjecture as confirmed identity.'),
  ]},
  {book:9,chapter:19,scenes:[
    scene('Andred’s false report of Tristram’s death','mark-false-death-report',[
      ['andret','Instigates a fabricated death and inheritance claim to acquire Tristram’s lands.','would have had Sir Tristram’s lands'],
      ['andret-paramour','Carries the invented burial story to court.','this tale she brought'],
    ],'The purported death, burial and last request are deliberate lies. Tristram remains alive; neither lordship nor inheritance changes.'),
    scene('The court mourns the false tidings','mark-false-death-report',[
      ['mark','Weeps on hearing the false report.','he wept'],
      ['isoud-ireland','Despairs after believing the report.','nigh out of her mind'],
    ],'Belief in reported death does not establish physical death.'),
    scene('Isoud’s despair in the garden','tintagil-isoud-garden',[
      ['isoud-ireland','Fixes a sword in a plum tree and prepares to kill herself.','pight the sword through a plum tree'],
      ['mark','Sees her attempted suicide.','all this espied King Mark'],
    ],'The sword is unnamed; no identity with Tristram’s weapons is supplied. Her prayer is not a completed fatal act.'),
    scene('Mark intervenes and places Isoud under care','tintagil-isoud-tower',[
      ['mark','Takes the sword and carries Isoud into a tower under watch.','took up the sword'],
      ['isoud-ireland','Survives and lies gravely ill under care.','she lay long sick'],
    ],'Garden-to-tower movement occurs within the span. Unnamed watchers require a collective entry in the final cast pass.'),
    scene('The hermit removes Tristram’s sword and provides food','tristram-forest-hermitage',[
      ['tristram','Sleeps at a hermitage while still carrying the seized sword.','there he laid him down and slept'],
      ['tristram-wilderness-hermit','Removes the sleeping man’s sword and leaves food.','the hermit stole away his sword'],
    ],'The weapon taken from Dagonet is removed here; a later sword must have an independently narrated acquisition.'),
    scene('The return to the herdmen','tristram-herdmen-country',[
      ['tristram','Leaves after ten days and returns to the herdmen.','came to the herdmen again'],
    ],'No sword return is narrated. The food-giving herdmen remain a collective needing final cast review.'),
    scene('Tawleas believes the rumour and leaves his castle','tristram-herdmen-country',[
      ['tawleas','Leaves his protective castle after believing Tristram dead and rests among the herdmen.','set him down to rest among them'],
    ],'Seven years of fear is retrospective; the rumour remains false. Tawleas and Tauleas are spelling variants.'),
    scene('Dinaunt and the lady arrive at the well','tristram-herdmen-well',[
      ['dinaunt','Arrives with a lady and dismounts to rest.','his name was Sir Dinaunt'],
      ['dinaunt-lady','Travels with Dinaunt.','led a lady with him'],
      ['tawleas','Hides under a tree on seeing the knight.','hid him under a tree'],
    ],'The lady is unnamed. Her silent attendance requires continuity review in the following action.'),
    scene('Tawleas takes Dinaunt and his horse','tristram-herdmen-well',[
      ['tawleas','Seizes the horse and pulls Dinaunt up before him to kill him.','pulled him afore him'],
      ['dinaunt','Is captured on his own horse.','took him by the collar'],
    ],'The threatened beheading does not occur. Track the stolen mount separately from the sword left on the ground.'),
    scene('Tristram kills Tawleas with Dinaunt’s sword','tristram-herdmen-well',[
      ['tristram','Takes the fallen knight’s sword and beheads Tawleas.','struck off Sir Tawleas’ head'],
      ['tawleas','Is killed by beheading.','Sir Tawleas’ head'],
    ],'Dinaunt is rescued, with the herdmen prompting Tristram. The new sword is Dinaunt’s, not the weapon retained by the hermit. Final cast review must retain the rescued knight and his lady through the action.'),
  ]},
  {book:9,chapter:20,scenes:[
    scene('Dinaunt carries the giant’s head to Mark','mark-dinaunt-report-court',[
      ['dinaunt','Brings Tawleas’s head and reports his rescue by an unidentified naked man.','bare it with him unto King Mark'],
      ['mark','Asks the location and resolves to see the rescuer.','I will see that wild man'],
    ],'The head is physical evidence of the giant’s death; the rescuer’s identity is still unknown to Mark.'),
    scene('The search during the hunt','mark-forest-hunt',[
      ['mark','Orders a hunt and goes into the forest next morning.','went unto that forest'],
    ],'Unnamed knights and hunters accompany the search; final cast review must represent those collectives.'),
    scene('The unknown man found beside the well','tristram-herdmen-well',[
      ['mark','Finds the naked man and calls his knights to take him gently.','Take that naked man with fairness'],
      ['tristram','Lies beside the well with a sword.','a sword by him'],
    ],'The nearby sword follows the acquisition from Dinaunt; neither Mark nor his knights recognizes Tristram yet.'),
    scene('The mantles, bathing and recovery at Tintagil','tintagil-tristram-recovery',[
      ['tristram','Is clothed, brought to Tintagil, bathed and fed until his memory returns.','brought him well to his remembrance'],
    ],'Unnamed attendants perform the care. Mental recovery precedes recognition by others; his identity is explicitly still unknown.'),
    scene('Isoud and Bragwaine seek the recovered man','tintagil-garden-approach',[
      ['isoud-ireland','Hears of the recovered stranger and goes to see him.','we will go see this man'],
      ['bragwaine','Accompanies the queen in seeking the patient.','called unto her Dame Bragwaine'],
      ['tintagil-recovery-squire','Directs the queen to the garden.','a squire told the queen'],
    ],'The queen has left the earlier sickroom confinement; no exact recovery date is given.'),
    scene('Recognition withheld in the garden','tintagil-tristram-garden',[
      ['isoud-ireland','Finds him familiar but does not recognize him.','she was not remembered of him'],
      ['bragwaine','Hears the queen’s uncertain recollection.','said unto Dame Bragwaine'],
      ['tristram','Recognizes Isoud, turns away and weeps.','he knew her well enough'],
    ],'Recognition is asymmetric. Do not grant the queen knowledge from Tristram’s internal response.'),
    scene('The brachet’s earlier history','narrative-commentary',[],
      'Retrospective account of the French princess’s gift to Tristram and his subsequent gift to Isoud. Neither princess nor gift transfer becomes a present garden event.'),
    scene('The dog recognizes Tristram','tintagil-tristram-garden',[
      ['tristram','Is greeted and licked by the brachet.','licked his learys and his ears'],
    ],'The queen’s female brachet recognizes his scent. Add the animal and preserve the silently attending women in the final cast pass.'),
    scene('Bragwaine and Isoud recognize him','tintagil-tristram-garden',[
      ['bragwaine','Names the recovered man as Tristram.','I see it is mine own lord'],
      ['isoud-ireland','Swoons after recognition.','Isoud fell down in a swoon'],
    ],'This recognition belongs to the two women; Mark has not yet been told. Tristram and the dog remain present.'),
    scene('Isoud warns of discovery and offers future help','tintagil-tristram-garden',[
      ['isoud-ireland','Warns that the dog will reveal him and urges departure to Arthur’s court.','ye shall be discovered by this little brachet'],
      ['tristram','Is directly addressed as the living recovered lover.','My lord Sir Tristram'],
    ],'Banishment or destruction is a prediction, not a completed order. Her offers of messages and future visits create no present travel.'),
    scene('Tristram’s bitter answer','tintagil-tristram-garden',[
      ['tristram','Bitterly asks Isoud to leave.','go from me'],
    ],'Isoud is the addressee; her actual departure is narrated in the next chapter. Bragwaine’s departure is not separately specified.'),
  ]},
  {book:9,chapter:21,scenes:[
    scene('Andred recognizes Tristram by the brachet','tintagil-tristram-garden',[
      ['isoud-ireland','Leaves the garden encounter.','the queen departed'],
      ['mark','Arrives but initially doubts the identification.','I cannot suppose that'],
      ['andret','Identifies Tristram by the dog.','I see by the brachet'],
      ['tristram','Remains with the dog after the queen leaves.','the brachet would not from him'],
    ],'The dog bays at the arriving party. Andred’s identification contradicts his earlier fabricated death report.'),
    scene('Tristram confirms his name','tintagil-tristram-garden',[
      ['mark','Asks the stranger’s name and regrets his recovery.','me repenteth of your recovery'],
      ['tristram','Confirms his identity openly.','my name is Sir Tristram de Liones'],
    ],'Mark now has direct confirmation; prior doubt must not persist as his current knowledge.'),
    scene('The barons refuse the death sentence','tintagil-banishment-council',[
      ['mark','Summons barons to condemn Tristram.','judge Sir Tristram to the death'],
      ['dinas-seneschal','Opposes the death judgment.','Sir Dinas, the Seneschal'],
      ['fergus','Joins Dinas among the barons refusing Tristram’s death sentence.','Sir Fergus'],
    ],'Many unnamed barons refuse; the requested sentence never becomes an execution. Tristram’s exact silent placement requires final review.'),
    scene('The ten-year banishment sworn','tintagil-banishment-departure',[
      ['tristram','Swears to ten years’ banishment and is escorted toward his ship.','took his oath upon a book'],
      ['mark','Receives the oath before his barons.','before the king and his barons'],
    ],'The oath book is an unnamed object. Friends and foes escort him; do not turn the ten-year sentence into elapsed time.'),
    scene('Dinadan challenges before departure','tintagil-departure-joust',[
      ['dinadan','Arrives seeking Tristram and asks for a joust.','his name was Dinadan'],
      ['tristram','Accepts subject to the lords’ permission.','an these lords will give me leave'],
    ],'He is armed and preparing to board, not already at sea. The barons are still present.'),
    scene('Dinadan unhorsed and joins Tristram','tintagil-departure-joust',[
      ['tristram','Unhorses Dinadan and welcomes him as a companion.','gave Sir Dinadan a fall'],
      ['dinadan','Asks to travel in Tristram’s fellowship after losing the joust.','go in his fellowship'],
    ],'The fall is not death or permanent injury. The barons grant permission collectively.'),
    scene('Tristram’s message to Mark and his enemies','tristram-departure-ship',[
      ['tristram','Boards and recites past services while sending a defiant message.','I will come again when I may'],
      ['dinadan','Rides with Tristram toward their ships.','rode to their ships together'],
    ],'Marhaus, Isoud, Bleoberis, Sagwarides, Blamore, Anguish, Lamorak, rival kings, Tawleas and Palomides are retrospective referents, not a shipboard cast. Message delivery is not shown.'),
    scene('The sea departure','tristram-departure-sea',[
      ['tristram','Departs by sea.','he took the sea'],
    ],'Dinadan’s accepted companionship carries forward, but individual ship allocation and destination are not supplied here.'),
  ]},
  {book:9,chapter:22,scenes:[
    scene('The bridge encounter with Ector and Bors','sea-landing-bridge',[
      ['tristram','Offers to joust Bors at the landing bridge.','would have jousted with Sir Bors'],
      ['dinadan','Is unhorsed with his mount by Ector.','smote him and his horse down'],
      ['ector-de-maris','Jousts and defeats Dinadan.','Sir Ector jousted'],
      ['bors-younger','Refuses a Cornish opponent disparagingly.','would not joust with no Cornish knights'],
    ],'Both travellers have landed. The fallen horse is not explicitly killed.'),
    scene('Bleoberis unhorsed and the crowned trappings noticed','sea-landing-bridge',[
      ['bleoberis','Arrives and is unhorsed by Tristram.','smote down Sir Bleoberis'],
      ['driant','Arrives with Bleoberis.','Sir Bleoberis and Sir Driant'],
      ['tristram','Defeats the challenger.','Sir Tristram smote down'],
      ['bors-younger','Admires the unnamed knight with crowned trappings.','trappours embroidered with crowns'],
    ],'Bors recognizes prowess, not the rider’s name; the other bridge participants remain for final silent-cast review.'),
    scene('The messenger seeking help for Launcelot','launcelot-ambush-forest',[
      ['tristram','Leaves the bridge with Dinadan and meets a messenger.','departed from them into a forest'],
      ['dinadan','Travels beside Tristram into the forest.','Sir Tristram and Sir Dinadan departed'],
      ['launcelot-ambush-rescue-damsel','Seeks knights to counter a known plot against Launcelot.','this damsel knew this treason'],
    ],'Morgan is the reported organizer, Launcelot the expected target. Neither is physically in this encounter.'),
    scene('The four knights undertake to watch the ambush','launcelot-ambush-watch',[
      ['launcelot-ambush-rescue-damsel','Tells the four bridge knights about Morgan’s plot.','told them all four'],
      ['bors-younger','Is named among the knights undertaking rescue.','Sir Bors'],
      ['ector-de-maris','Is named in the promised rescue party.','Sir Ector'],
      ['driant','Is named alongside Bors and Ector.','Sir Driant'],
    ],'The prose names three but explicitly says four; Bleoberis is the fourth confirmed by the surrounding bridge scene and IX.23. Final cast must preserve him without inventing a new fourth knight.'),
    scene('The plot told to Tristram and Dinadan','launcelot-ambush-forest',[
      ['launcelot-ambush-rescue-damsel','Meets the travelling pair again and explains the plot.','told them all the treason'],
      ['tristram','Asks to be led to the ambush site.','bring me to that same place'],
      ['dinadan','Hears the messenger with Tristram.','with Sir Dinadan'],
    ],'The messenger’s repeated encounter follows the intervening visit to the four; do not duplicate her identity.'),
    scene('Dinadan disputes the odds','launcelot-ambush-approach',[
      ['dinadan','Objects to fighting thirty and asks to borrow the Cornish shield.','lend me your shield'],
      ['tristram','Urges Dinadan to do his part.','do but your part'],
    ],'The proposed shield loan has not occurred; Dinadan argues from the stereotype of Cornish cowardice.'),
    scene('The shield retained and Tristram’s threat','launcelot-ambush-approach',[
      ['tristram','Retains the shield for its giver’s sake and threatens Dinadan unless he stays.','I will not depart from my shield'],
      ['dinadan','Promises to watch and protect himself reluctantly.','to do what I may to save myself'],
    ],'No shield transfer or actual attack on Dinadan follows the threat.'),
    scene('The thirty pass the four watching knights','launcelot-ambush-route',[
      ['tristram','Is reached by the passing thirty.','came by Sir Tristram'],
      ['dinadan','Waits with Tristram as the attackers approach.','by Sir Dinadan'],
    ],'The four watchers and thirty enemies are physically present on the route in sequence; final cast review must model both groups without treating their intention as a completed Launcelot encounter.'),
    scene('Tristram attacks the ambush party','launcelot-ambush-battle',[
      ['tristram','Kills two with a spear and ten with his sword.','slew two with one spear and ten with his sword'],
    ],'Twelve explicit kills belong to Tristram. Launcelot is absent despite the rescue cry invoking him.'),
    scene('Dinadan joins and ten enemies flee','launcelot-ambush-battle',[
      ['dinadan','Joins the battle effectively.','he did passing well'],
    ],'Ten of thirty escape. The text does not allocate every remaining casualty to a named attacker; retain the arithmetic without inventing individual victims.'),
    scene('The four thank the unknown rescuer','launcelot-ambush-aftermath',[
      ['bors-younger','Approaches with his three fellows after watching the fight.','Sir Bors de Ganis and his three fellows'],
      ['tristram','Refuses their lodging invitation and withholds his name.','I will not tell you my name'],
    ],'Ector, Bleoberis and Driant are the other watchers; Dinadan remains his companion. Final exhaustive cast review must include all silent participants. The four recognize the bridge opponent, not yet his identity.'),
  ]},
  {book:9,chapter:23,scenes:[
    scene('The herdmen describe the castle’s lodging custom','castle-custom-herdmen-road',[
      ['tristram','Asks about lodging and presses Dinadan to accept the challenge.','are ye not a knight of the Table Round'],
      ['dinadan','Objects to lodging that requires combat.','I will not lodge there'],
    ],'Local shepherds and herdmen describe the two-knight admission rule. They are not automatically the Cornwall wilderness feeders.'),
    scene('The two guardians defeated and lodging won','two-guardian-lodging-castle',[
      ['tristram','Helps defeat the two guardians and enters the castle.','smote them down both'],
      ['dinadan','Accompanies Tristram despite his reluctance.','as Sir Tristram required him'],
    ],'Both unnamed defenders survive to act as castle lords later; defeat does not imply death.'),
    scene('Palomides and Gaheris demand the custom','two-guardian-lodging-castle',[
      ['palomides','Arrives demanding the lodging custom.','Sir Palomides and Sir Gaheris'],
      ['gaheris','Enters with Palomides seeking admission.','requiring to have the custom'],
      ['tristram','Says the victors must now defend the custom.','needs must ye make you ready'],
      ['dinadan','Resents being interrupted after unarming.','I would have my rest'],
    ],'Tristram and Dinadan must rearm; their first victory creates a new defense obligation.'),
    scene('The two opposed falls','two-guardian-lodging-castle-joust',[
      ['tristram','Unhorses Gaheris.','Sir Gaheris had a fall'],
      ['gaheris','Falls against Tristram.','encountered with Sir Tristram'],
      ['palomides','Unhorses Dinadan.','Sir Dinadan had a fall'],
      ['dinadan','Falls against Palomides.','encountered with Sir Dinadan'],
    ],'One fall on each side leaves the contest unresolved; no death is narrated.'),
    scene('Dinadan refuses another fight through injury','two-guardian-lodging-castle-joust',[
      ['dinadan','Refuses foot combat citing his fall and wounds from the thirty knights.','I am sore wounded of the thirty knights'],
      ['tristram','Unlaces Dinadan’s helm and asks for help.','unlaced Sir Dinadan’s helm'],
    ],'The earlier Launcelot adventure and quarter-year in bed are retrospective, not current absence or a present injury inflicted by Launcelot.'),
    scene('Tristram offers to fight the pair','two-guardian-lodging-castle-joust',[
      ['tristram','Offers to fight both opponents.','I will fight with them both'],
      ['palomides','Prepares to fight alongside Gaheris.','Sir Palomides and Sir Gaheris dressed them'],
      ['gaheris','Receives a brief attack from Dinadan.','smote at Sir Gaheris'],
      ['dinadan','Strikes once or twice before withdrawing.','a stroke or two'],
    ],'Dinadan’s refusal is qualified by this brief intervention; preserve both actions.'),
    scene('Palomides chooses single combat','two-guardian-lodging-castle-joust',[
      ['palomides','Rejects two against one and duels Tristram.','too much shame'],
      ['gaheris','Is told to stand with Dinadan.','bid Sir Gaheris stand aside'],
      ['tristram','Drives Palomides backward with doubled blows.','more than three strides'],
    ],'Dinadan stands aside with Gaheris. No final surrender or death occurs.'),
    scene('The duel separated and peace proposed','two-guardian-lodging-castle-joust',[
      ['gaheris','Intervenes jointly to separate the duel.','Sir Gaheris and Sir Dinadan went betwixt them'],
      ['dinadan','Helps stop the fight.','departed them in sunder'],
      ['tristram','Consents to lodging together.','by assent of Sir Tristram'],
    ],'Palomides is the other separated combatant. Consent to lodging is not evidence that all four subsequently sleep together.'),
    scene('Dinadan leaves the castle','two-guardian-lodging-castle-departure',[
      ['dinadan','Takes his horse and armour and leaves.','took his horse, and his harness, and departed'],
    ],'He refuses the proposed common lodging despite helping negotiate peace.'),
    scene('The two companions lodge at a priory','tristram-dinadan-priory',[
      ['tristram','Obtains a guide, catches Dinadan and lodges two miles away.','prayed the lords of that castle'],
      ['dinadan','Is overtaken and shares the priory lodging.','overtook Sir Dinadan'],
    ],'Unnamed castle lords lend a guide; a good man hosts them at the priory. Palomides and Gaheris are not said to accompany them.'),
    scene('The four watchers meet Launcelot','launcelot-ambush-aftermath',[
      ['bors-younger','Waits at the battlefield until Launcelot arrives.','Sir Bors'],
      ['bleoberis','Remains with the watching party.','Sir Bleoberis'],
      ['ector-de-maris','Waits beside his three companions.','Sir Ector'],
      ['driant','Meets Launcelot with the other watchers.','Sir Driant'],
      ['launcelot','Arrives at the battlefield that night.','met with Sir Launcelot'],
    ],'Lodging with Colgrevance is promised, not completed in this span. This explicitly identifies all four watchers.'),
  ]},
  {book:9,chapter:24,scenes:[
    scene('Launcelot recognizes the Cornish shield in the report','launcelot-ambush-aftermath',[
      ['launcelot','Recognizes Tristram from the shield description and praises him.','wist he well that it was Sir Tristram'],
    ],'This is inference from the watchers’ report, not a face-to-face meeting with Tristram.'),
    scene('Pellinore questions Dinadan about the departed knight','tristram-dinadan-priory',[
      ['pellinore-priory-knight','Threatens to follow the unnamed departing knight.','a knight in that priory that hight Pellinore'],
      ['dinadan','Remains too bruised to ride and warns the questioner.','so sore bruised that he might not ride'],
      ['tristram','Leaves Dinadan at the priory.','departed and left Sir Dinadan'],
    ],'This Sir Pellinore is not automatically merged with King Pellinore; the source supplies only the name here.'),
    scene('Pellinore wounded in the shoulder','tristram-priory-departure-road',[
      ['pellinore-priory-knight','Pursues, challenges and receives a shoulder wound.','wounded him through the shoulder'],
      ['tristram','Unhorses the pursuer and continues.','smote him down'],
    ],'The challenger is wounded, not killed. Dinadan stays at the priory.'),
    scene('The Castle of Maidens tournament announced','castle-maidens-tournament-road',[
      ['tristram','Meets heraldic messengers and intends to attend the tournament.','thought to be at that jousts'],
    ],'Pursuivants report Carados of Scotland versus North Wales. Both kings and Launcelot are reported or sought, not roadside participants.'),
    scene('Kay provokes the unwilling Tristram','castle-maidens-tournament-road',[
      ['kay','Demands a joust or surrender.','yield thee to me as recreant'],
      ['sagramore','Meets Tristram with Kay.','Sir Sagramore le Desirous'],
      ['tristram','Initially refuses to preserve his fitness for the tournament.','would not be hurt nor bruised'],
    ],'Tristram’s reluctance is explicitly tactical; Kay knows the Cornish shield, not necessarily the name.'),
    scene('Kay turns back and is unhorsed','castle-maidens-tournament-road',[
      ['kay','Turns away, reluctantly faces Tristram and falls.','turned his back'],
      ['tristram','Unhorses Kay and rides on.','smote Sir Kay down'],
    ],'No fatal wound is narrated.'),
    scene('Sagramore unhorsed','castle-maidens-tournament-road',[
      ['sagramore','Pursues Tristram and demands another joust.','rode after Sir Tristram'],
      ['tristram','Unhorses Sagramore and continues.','smote down Sir Sagramore'],
    ],'Kay is left behind; the second defeat is a separate encounter.'),
    scene('The promise of an adventurous knight','morgan-messenger-road',[
      ['morgan-tristram-lure-damsel','Promises an encounter with a harmful knight to lure Tristram onward.','a knight adventurous'],
      ['tristram','Gladly follows the proposed adventure.','glad to go with her'],
    ],'The supposed opponent has not appeared. The messenger’s allegiance is revealed in the following span.'),
    scene('Gawaine recognizes Morgan’s messenger','morgan-messenger-six-mile-road',[
      ['gawaine','Recognizes Morgan’s damsel and warns the knight away.','knew the damosel'],
      ['tristram','Admits he knows no destination beyond her guidance.','I wot not whither I shall ride'],
      ['morgan-tristram-lure-damsel','Is identified as Morgan’s servant.','a damosel of Queen Morgan le Fay'],
    ],'Six miles of travel precede the meeting. Gawaine’s recognition of the woman does not establish recognition of Tristram.'),
    scene('The messenger compelled to explain','morgan-messenger-six-mile-road',[
      ['gawaine','Threatens the messenger with his drawn sword and promises her life for an explanation.','pulled out his sword'],
      ['morgan-tristram-lure-damsel','Asks mercy and agrees to explain.','I will tell you'],
    ],'The threat does not become a killing. Tristram silently remains at the encounter.'),
    scene('The plot of the thirty ladies and thirty knights','morgan-messenger-six-mile-road',[
      ['morgan-tristram-lure-damsel','Confesses the scheme to lure either hero to Morgan’s tower ambush.','thirty knights lying and watching in a tower'],
      ['gawaine','Condemns the reported treachery.','Fie for shame'],
    ],'Thirty seeking ladies and thirty waiting knights are reported groups. Do not automatically merge this tower ambush with the earlier defeated road party. Morgan and Launcelot remain absent referents; Tristram hears the disclosure.'),
  ]},
  {book:9,chapter:25,scenes:[
    scene('Gawaine and Tristram agree to confront the ambush','morgan-castle-approach',[
      ['gawaine','Proposes confronting the thirty and suspects his companion is Tristram.','deemed well that he was Sir Tristram'],
      ['tristram','Agrees to support Gawaine and recalls the earlier fight.','ye shall see I will not fail you'],
    ],'Gawaine’s inference is now explicit. The previous thirty are recalled, while this castle contains a current group.'),
    scene('Gawaine challenges Morgan and her thirty knights','morgan-castle-front',[
      ['gawaine','Publicly challenges Morgan’s hidden knights.','send out your knights'],
    ],'Tristram accompanies him. Morgan and the thirty are inside the castle and answer in the next span; do not place them outside.'),
    scene('The knights refuse to come out','morgan-castle-front',[
      ['morgan','Answers with the thirty, refusing to emerge because of Gawaine’s companion.','the queen spake'],
    ],'This is an exchange across the castle boundary. The thirty recognize the Cornish knight’s prowess; no combat occurs. Gawaine and Tristram remain outside.'),
    scene('Kay and Sagramore join the road company','gawaine-tristram-company-road',[
      ['gawaine','Travels with Tristram and welcomes the new companions.','they were glad of Sir Gawaine'],
      ['tristram','Continues beside Gawaine under the Cornish shield.','what he was with the shield of Cornwall'],
      ['kay','Joins the two travellers.','Sir Kay'],
      ['sagramore','Rides in the four-knight company.','Sir Sagramore le Desirous'],
    ],'Kay and Sagramore only conjecture Tristram’s identity. The text gives successive day-or-two intervals without an exact dated itinerary.'),
    scene('Breuse pursues a lady','breuse-lady-pursuit-road',[
      ['breuse-saunce-pite','Pursues a lady intending to kill her after killing her lover.','chasing a lady'],
      ['breuse-pursued-lady','Flees the knight who killed her lover.','for to have slain her'],
    ],'The lover’s death is reported as already past; he is not an active participant. The four travellers observe the pursuit.'),
    scene('Gawaine orders the others to remain hidden','breuse-lady-pursuit-road',[
      ['gawaine','Orders his companions to stay concealed while he intervenes.','show none of you forth'],
    ],'Tristram, Kay and Sagramore remain hidden; hiding does not remove physical presence from the vicinity.'),
    scene('Gawaine unhorsed and trampled','breuse-lady-pursuit-road',[
      ['gawaine','Interposes himself and is thrown and repeatedly ridden over.','leave her, and have ado with me'],
      ['breuse-saunce-pite','Unhorses Gawaine and attempts to destroy him by trampling.','overthwart him twenty times'],
    ],'The assault is grave but no death is stated. The lady’s escape is not separately narrated.'),
    scene('Tristram rides out and Breuse flees','breuse-tristram-chase',[
      ['tristram','Intervenes and pursues Breuse at length.','Sir Tristram followed after him'],
      ['breuse-saunce-pite','Recognizes Tristram by the shield and escapes on his faster mount.','he knew him well that it was Sir Tristram'],
    ],'Breuse’s direct recognition contrasts with the companions’ earlier conjectures. Gawaine, Kay and Sagramore are left behind.'),
    scene('Tristram rests beside a well','tristram-bragwaine-well',[
      ['tristram','Stops the long chase and ties his horse by a well.','tied his horse till a tree'],
    ],'Breuse has escaped; no capture or fatal outcome should be inferred.'),
  ]},
  {book:9,chapter:26,scenes:[
    scene('Tristram sleeps after washing at the well','tristram-bragwaine-well',[
      ['tristram','Removes his helm, washes and sleeps.','fell on sleep'],
    ],'The tied mount remains nearby; the helm is removed rather than lost.'),
    scene('Bragwaine recognizes Passe-Brewel','tristram-bragwaine-well',[
      ['bragwaine','Recognizes Tristram through his longtime horse.','by his horse she knew him'],
    ],'The mount is Passe-Brewel. Fergus’s care during Tristram’s madness is retrospective; no present Fergus appearance or detailed horse return is narrated.'),
    scene('The letters from Isoud delivered','tristram-bragwaine-well',[
      ['bragwaine','Waits for him to wake and delivers Isoud’s letters.','letters from Queen La Beale Isoud'],
      ['tristram','Greets his acquaintance and reads the letters gladly.','Sir Tristram read them'],
    ],'Isoud is absent. The letters provide communication, not immediate reconciliation or a new physical meeting.'),
    scene('The plan to wait until after the tournament','tristram-bragwaine-well',[
      ['tristram','Asks Bragwaine to remain until after the tournament and carry a reply.','ye shall ride with me'],
    ],'Bragwaine is directly addressed. Reply letters and return journey remain future intentions.'),
    scene('The welcome of Pellounes and Gouvernail’s arrival','pellounes-castle-lodging',[
      ['tristram','Seeks lodging from an elderly knight.','prayed him to lodge with him'],
      ['pellounes-host','Receives the traveller and describes the tournament.','old knight’s name was Sir Pellounes'],
      ['gouvernail','Arrives and is glad to see Bragwaine.','came Gouvernail'],
    ],'Bragwaine accompanies Tristram. Launcelot and thirty-two kinsmen’s Cornish shields are an inserted report of preparations, not a lodging-house arrival. Do not automatically merge this host with Plenorius’s brother Pillounes.'),
    scene('News of Persides’ return','pellounes-castle-lodging',[
      ['pellounes-host','Gives thanks on hearing his son has returned after two years.','had not seen his son'],
      ['tristram','Says he knows Persides as a good knight.','I know your son well enough'],
    ],'An unnamed messenger reports the return; Persides has not yet appeared within this span.'),
    scene('Persides recounts his grievance against Tristram','pellounes-castle-lodging',[
      ['persides-bloise','Unarms beside the visitor and recalls losing his lady to Tristram.','yet shall I not owe him my good will'],
      ['tristram','Questions Persides about his hatred without revealing his name.','ye hate Sir Tristram'],
    ],'The Cornwall jousts and lady’s removal are retrospective allegations in Persides’s account. His visitor’s identity is concealed.'),
    scene('Palomides seen from the window','pellounes-castle-window',[
      ['tristram','Observes a black-shielded rider and asks his identity.','What knight is that'],
      ['persides-bloise','Identifies the rider as the unbaptized Palomides.','it is Sir Palomides'],
      ['palomides','Rides outside on a large black horse.','riding upon a great black horse'],
    ],'Window observers and outside rider occupy different places. Tristram’s guess of Launcelot is corrected immediately; the black shield does not identify Launcelot.'),
  ]},
  {book:9,chapter:27,scenes:[
    scene('Palomides’ thirteen falls reported','pellounes-castle-window',[
      ['palomides','Receives greetings outside the castle.','salute Sir Palomides'],
      ['pellounes-host','Receives a squire’s report of thirteen defeats by the black shield.','told Sir Pellounes'],
    ],'The thirteen falls are reported, not thirteen named deaths. Observers from the preceding window scene need final silent-cast continuity review.'),
    scene('The choice to ride armed to the preliminary jousts','castle-maidens-preliminary-field',[
      ['tristram','Proposes watching in cloaks but rides armed at Persides’s urging.','let us cast upon us cloaks'],
      ['persides-bloise','Insists on riding as armed knights.','we will ride like men'],
    ],'Both arm, take horses and spears, and ride to the preliminary field; this is before the great tournament.'),
    scene('The challenge to the green shield','castle-maidens-preliminary-field',[
      ['palomides','Sends a squire to challenge Persides by his green shield and golden lion.','my name is Sir Palomides'],
    ],'The unnamed courier approaches Persides. Shield description identifies the intended opponent, not Tristram.'),
    scene('Persides unhorsed','castle-maidens-preliminary-field',[
      ['persides-bloise','Accepts and falls in the joust.','Sir Persides had a fall'],
      ['palomides','Meets Persides in the challenge.','request of Sir Palomides'],
    ],'No wound or death is specified.'),
    scene('Tristram struck before he is ready','castle-maidens-preliminary-field',[
      ['tristram','Falls before his spear is couched, remounts and is furious.','no spear in his rest'],
      ['palomides','Takes advantage of Tristram’s unreadiness.','took him at an advantage'],
    ],'An unfair fall does not erase earlier prowess or imply a fatal injury.'),
    scene('The rematch refused','castle-maidens-preliminary-field',[
      ['tristram','Sends Gouvernail to request another joust.','sent unto Sir Palomides by Gouvernail'],
      ['gouvernail','Carries the rematch request.','by Gouvernail'],
      ['palomides','Refuses until tomorrow and indicates knowledge of the opponent.','I know him better than he weeneth'],
    ],'The request is refused; the proposed next-day contest is not yet performed.'),
    scene('Dinadan reflects on the fall','castle-maidens-preliminary-field',[
      ['dinadan','Arrives and cautiously comments that anyone can fall.','he list not to jape'],
      ['tristram','Vows revenge before Persides and Dinadan.','I will revenge me'],
      ['persides-bloise','Hears Tristram’s vow.','said to Sir Persides'],
    ],'Dinadan is now riding again after his priory rest; no exact cure interval is given.'),
    scene('Briant of North Wales passes','castle-maidens-preliminary-field',[
      ['briant-north-wales','Passes with a black shield among North Welsh knights.','Sir Briant of North Wales'],
      ['tristram','Asks the passing knight’s identity.','What knight is that?'],
      ['persides-bloise','Names Briant for Tristram.','I know him well'],
    ],'Keep Briant distinct from Brian of the Isles unless stronger identity evidence appears.'),
    scene('The Cornish shield defeats Briant','castle-maidens-preliminary-field',[
      ['launcelot','Challenges Briant through a squire and unhorses him under Cornish arms.','Sir Launcelot smote down Sir Briant'],
      ['briant-north-wales','Accepts the requested joust and falls heavily.','I will do what I may'],
    ],'Launcelot’s adopted shield conceals his identity from Tristram. The squire carries the challenge; final cast review must retain him.'),
    scene('The spectators speculate about the Cornish knight','castle-maidens-preliminary-field',[
      ['tristram','Wonders who carries the Cornish shield.','marvelled what knight he was'],
      ['dinadan','Infers the rider belongs to King Ban’s blood.','he is of King Ban’s blood'],
    ],'Dinadan’s family inference is not yet an explicit personal identification. King Ban is an absent genealogical referent.'),
    scene('Hew and Madok unhorsed with one spear','castle-maidens-preliminary-field',[
      ['hew-montaine','Challenges Launcelot and falls.','Hew de la Montaine'],
      ['madok-montaine','Is thrown alongside Hew by the same spear.','Sir Madok de la Montaine'],
      ['launcelot','Unhorses both challengers with one spear and rides away.','with one spear he smote them down both'],
      ['tristram','Praises the unknown rider’s skill.','he is a good knight'],
    ],'Two falls, not deaths; the observing companions remain for final cast review.'),
    scene('The king requires Palomides to challenge','castle-maidens-preliminary-field',[
      ['north-wales-king','Urges Palomides to challenge the knight humiliating his party.','I pray you require him of jousts'],
      ['palomides','Reluctantly agrees despite wishing to remain fresh for tomorrow.','I will joust at your request'],
    ],'The joust has not yet happened. Launcelot is the intended opponent, still unnamed to the spectators.'),
  ]},
  {book:9,chapter:28,scenes:[
    scene('Palomides’ challenge reaches Launcelot','castle-maidens-preliminary-field',[
      ['launcelot','Learns the challenger’s name and gladly prepares.','tell me thy lord’s name'],
      ['palomides','Prepares with Launcelot for the joust.','either knights made them ready'],
    ],'An unnamed squire conveys the challenge. Launcelot knows his opponent; spectator knowledge remains separate.'),
    scene('Tristram and Dinadan dispute the likely result','castle-maidens-preliminary-field',[
      ['tristram','Predicts the Cornish shield will unhorse Palomides.','shall give him a fall'],
      ['dinadan','Disagrees with the prediction.','I believe it not'],
    ],'The two observers discuss the pending joust without joining it.'),
    scene('Launcelot unhorses Palomides','castle-maidens-preliminary-field',[
      ['launcelot','Remains seated and strikes through Palomides’s shield and hauberk.','brake his shield and the hauberk'],
      ['palomides','Breaks a spear on Launcelot and falls, escaping a potentially fatal stroke.','had he not fallen he had been slain'],
      ['tristram','Remarks that the riding had predicted the result.','I wist well'],
    ],'The counterfactual death is not actual death. Preserve damaged defensive equipment without inventing an explicit repair.'),
    scene('The twelve follow Launcelot to the well','launcelot-north-wales-ambush-well',[
      ['launcelot','Rides to a well for drink and rest.','rode to a well'],
    ],'Twelve North Welsh knights follow intending to disable him before tomorrow. They are separate from Morgan’s parties of thirty.'),
    scene('The ambush and the breaking spear','launcelot-north-wales-ambush-well',[
      ['launcelot','Barely helmets and mounts before killing one attacker with a breaking spear.','brake a spear in his body'],
    ],'One explicit death and a broken weapon; the surprise prevents a leisurely preparation sequence.'),
    scene('Three more attackers slain and the escape','launcelot-north-wales-ambush-well',[
      ['launcelot','Kills three more with his sword and wounds those who remain.','slain other three knights'],
    ],'Four explicit deaths in total. The remaining attackers are wounded if they stay; no invented named casualties.'),
    scene('Launcelot rests and watches the first tournament day','castle-maidens-royal-scaffold',[
      ['launcelot','Lodges with a friend overnight, then watches without jousting on day one.','jousted not the first day'],
      ['arthur','Sits high on a judging scaffold.','set on high upon a scaffold'],
    ],'The span moves from an unnamed friend’s lodging to the tournament scaffold. Launcelot’s combat return is not on this first day.'),
  ]},
  {book:9,chapter:29,scenes:[
    scene('The unmarked black shield prepared','tristram-tournament-preparation',[
      ['tristram','Orders an unmarked black shield.','a black shield with none other remembrance'],
      ['gouvernail','Receives the shield preparation order.','commanded Gouvernail'],
    ],'A new tournament disguise changes his visible shield; it does not automatically destroy the Cornish shield.'),
    scene('The first day opens on Carados’ side','castle-maidens-first-day-field',[
      ['tristram','Leaves Pellounes and fights for Carados against North Wales.','put the king of Northgalis aback'],
      ['persides-bloise','Rides with Tristram onto Carados’s side.','Sir Persides and Sir Tristram departed'],
    ],'Carados is explicitly of Scotland. The two royal parties are present as collective forces; their named leaders need final endpoint review.'),
    scene('Persides struck down and trampled','castle-maidens-first-day-field',[
      ['bleoberis','Fights effectively on North Wales’s side.','Sir Bleoberis did great deeds'],
      ['gaheris','Supports Bleoberis in the opposing force.','Sir Gaheris failed him not'],
      ['persides-bloise','Falls and is nearly killed under more than forty riders.','almost slain'],
    ],'Almost slain does not establish death. No single attacker is explicitly assigned the initial fall.'),
    scene('Tristram unhorses Gaheris and Bleoberis','castle-maidens-first-day-field',[
      ['tristram','Avenges Persides by unhorsing both opponents with a spear.','smote Sir Bleoberis from his horse'],
      ['gaheris','Is thrown by Tristram.','smote him down from his horse'],
      ['bleoberis','Charges angrily and is also thrown.','rode against Sir Tristram in great ire'],
    ],'Tristram wonders who they are: narrator names are not automatically available to his reader-facing knowledge state.'),
    scene('The two opponents rehorsed','castle-maidens-first-day-field',[
      ['hundred-knights-king','Supplies fresh mounts to Bleoberis and Gaheris.','horsed Sir Bleoberis and Sir Gaheris again'],
      ['bleoberis','Continues pressing Tristram after remounting.','passing busy upon Sir Tristram'],
      ['tristram','Maintains pressure in the renewed melee.','held them passing short'],
    ],'Gaheris is explicitly rehorsed too. Replacement does not prove either prior mount died.'),
    scene('Dinadan struck and recognizes the black knight','castle-maidens-first-day-field',[
      ['dinadan','Swoons in the saddle, recovers and recognizes Tristram.','I know thee better than thou weenest'],
      ['tristram','Strikes Dinadan with a powerful buffet.','he swooned in his saddle'],
    ],'Recognition comes despite the unmarked black shield. Dinadan promises to avoid further combat against him.'),
    scene('Bleoberis pulled from his horse','castle-maidens-first-day-field',[
      ['tristram','Strikes and drags Bleoberis down by the helm.','pulled him under his horse’s feet'],
      ['bleoberis','Is pulled beneath the horse after the blow.','down he laid his head'],
    ],'No death is narrated despite the dangerous fall.'),
    scene('The first day ends and the prize is awarded','tristram-tournament-pavilion',[
      ['arthur','Ends the day and joins the judges awarding the black knight the prize.','King Arthur blew to lodging'],
      ['tristram','Returns to his pavilion as the unidentified prize winner.','departed to his pavilion'],
      ['dinadan','Accompanies Tristram back.','Sir Dinadan rode with him'],
      ['persides-bloise','Is alive and among those wondering about the black shield.','Sir Persides and King Arthur'],
    ],'The span includes the field, judging party and pavilion. Some spectators know and stay silent; do not grant that knowledge to every judge.'),
  ]},
  {book:9,chapter:30,scenes:[
    scene('Palomides changes to Arthur’s side','castle-maidens-second-day-assembly',[
      ['palomides','Switches from North Wales to Arthur’s party.','rode to King Arthur’s side'],
      ['carados-scotland-king','Is on Arthur’s side.','where was King Carados'],
    ],'The king of Ireland and the kin groups of Launcelot and Gawaine are also named collectively. The unnamed Irish king needs identity review rather than automatic Anguish assignment.'),
    scene('Tristram refuses his name and declares the opposing side','tristram-second-day-messenger',[
      ['palomides-tristram-search-maiden','Carries Palomides’s question and reports his chosen party.','that he sent to seek him'],
      ['tristram','Withholds his name and chooses North Wales specifically to oppose Palomides.','I will be of the contrary party'],
    ],'This is explicitly the earlier wilderness search messenger; reconcile her existing key during the identity pass. Palomides is the absent sender, not a participant in the delivered exchange.'),
    scene('The second day begins and Carados falls','castle-maidens-second-day-field',[
      ['arthur','Arrives as the field opens.','King Arthur was come'],
      ['carados-scotland-king','Falls against the king with a hundred knights.','King Carados had a fall'],
      ['hundred-knights-king','Jousts Carados at the opening.','jousted with the king of the hundred knights'],
    ],'Arthur’s collective knights drive North Wales back. The fall is not death.'),
    scene('Tristram’s charge for Northgalis','castle-maidens-second-day-field',[
      ['tristram','Fights forcefully for the North Welsh side.','none might withstand him'],
    ],'This reverses his previous day’s allegiance for the declared personal rivalry.'),
    scene('The king rescues Tristram from the knights of Ban','castle-maidens-second-day-field',[
      ['tristram','Is pressed by Ban’s kin until rescued.','Sir Tristram should have had the worse'],
      ['bors-younger','Attacks with the Ban fellowship.','Sir Bors de Ganis'],
      ['ector-de-maris','Joins the attack on Tristram.','Sir Ector de Maris'],
      ['blamore','Fights in the group surrounding Tristram.','Sir Blamore de Ganis'],
      ['hundred-knights-king','Brings his company to rescue Tristram.','rescued Sir Tristram'],
    ],'The Cornish shields belong to opposing kinsmen; they no longer uniquely identify Tristram. Other unnamed attackers require the final collective cast pass.'),
    scene('Tristram rides into Kay’s forty','castle-maidens-second-day-field',[
      ['tristram','Charges Kay’s separate force and unhorses its leader.','smote down Sir Kay'],
      ['kay','Leads forty knights and falls to Tristram.','Sir Kay, the Seneschal, was their governor'],
    ],'The greyhound and rabbits are a simile, not animals present on the field.'),
    scene('Launcelot hears of the black shield’s strokes','castle-maidens-second-day-field',[
      ['launcelot','Questions a knight with a severe head wound.','who wounded you so sore'],
      ['black-shield-wounded-informant','Blames the black-shielded knight for his wound.','a knight that beareth a black shield'],
    ],'The devil comparison expresses distress; it is not a supernatural identity reveal.'),
    scene('Launcelot seeks Tristram and puts up his sword','castle-maidens-second-day-field',[
      ['launcelot','Seeks Tristram armed, then sheathes his sword rather than attack.','put up his sword'],
      ['tristram','Continues striking opponents as Launcelot watches.','at every stroke Sir Tristram'],
    ],'An unnamed “the king” praises the deeds; identify that speaker conservatively in the final cast pass. Launcelot’s self-restraint prevents a duel here.'),
    scene('Two hundred surround twenty kinsmen of Launcelot','castle-maidens-second-day-field',[
      ['hundred-knights-king','Joins another hundred North Welsh knights against twenty kinsmen.','an hundred more of North Wales'],
    ],'The twenty maintain cohesion. Wild swine is a simile; exact individual membership of the twenty is not enumerated here.'),
    scene('Tristram admires the outnumbered fellowship','castle-maidens-second-day-field',[
      ['tristram','Admires the twenty and is ashamed of the unequal assault.','two hundred knights battering upon twenty knights'],
    ],'His reference to Launcelot is admiration for their leader; it does not place Launcelot among the twenty without further evidence.'),
    scene('Tristram asks the king to end the unequal fight','castle-maidens-second-day-field',[
      ['tristram','Asks his ally to stop and threatens to join the outnumbered twenty.','leave your fighting with those twenty knights'],
      ['hundred-knights-king','Is directly addressed about the unequal numbers.','ye be so many and they so few'],
    ],'Tristram’s proposed switch remains conditional; do not record a completed third allegiance change.'),
    scene('The king withdraws his knights','castle-maidens-second-day-field',[
      ['hundred-knights-king','Agrees to withdraw for Tristram’s sake.','I will withdraw my knights'],
    ],'The spoken withdrawal resolves the threatened intervention. Tristram is the direct addressee and the collective forces remain for final cast/endpoint review.'),
  ]},
  {book:9,chapter:31,scenes:[
    scene('Tristram leaves and Northgalis receives the second day’s prize','second-day-field-to-forest',[
      ['hundred-knights-king','Withdraws his force as promised.','withdrew his knights'],
      ['launcelot','Watches Tristram hoping to join him.','to have fellowshipped with him'],
      ['tristram','Leaves unnoticed with Dinadan and Gouvernail.','rode their way into the forest'],
      ['dinadan','Departs alongside Tristram.','Sir Tristram, Sir Dinadan'],
      ['gouvernail','Accompanies the departure.','Gouvernail, his man'],
      ['arthur','Ends the field and awards North Wales the prize.','gave the king of Northgalis the prize'],
    ],'The prize goes to the king because Tristram fought on his side. Individual endpoints differ between departing riders and the field; North Wales’s king is the named recipient.'),
    scene('Launcelot and Arthur regret the unknown knight’s departure','castle-maidens-second-day-aftermath',[
      ['launcelot','Searches unsuccessfully and returns to Arthur.','returned unto King Arthur'],
      ['arthur','Regrets losing the chance to receive the black knight.','where is that knight become'],
    ],'The crowd praises the black shield; its collective cry does not establish universal knowledge of Tristram’s name. The lion comparison is figurative.'),
    scene('Arthur promises to enter the third day','castle-maidens-arthur-night-lodging',[
      ['arthur','Comforts his knights and promises to fight tomorrow.','to-morn I will be in the field'],
    ],'He and his knights rest that night. Wounded and unwounded groups coexist; do not apply one injury status to all.'),
    scene('Bragwaine conceals her errand from Guenever','castle-maidens-guenever-lodging',[
      ['bragwaine','Conceals her search for Tristram behind a courtesy visit.','she would not tell the queen'],
      ['guenever','Questions Isoud’s messenger during the tournament.','ever the queen asked her'],
    ],'This looks back over the tournament period. Isoud is the absent sender; Guenever is not given knowledge of Bragwaine’s actual errand.'),
    scene('The cry heard in the forest','bragwaine-forest-cry-road',[
      ['bragwaine','Leaves Guenever, hears a cry and sends her squire to investigate.','commanded her squire'],
    ],'Her unnamed squire separates from her to enter the forest; she does not yet witness the bound knight.'),
    scene('The squire threatened by the bound knight','palomides-bound-well',[
      ['bragwaine-forest-squire','Finds the bound knight, escapes his attack and reports back.','told her of his adventure'],
      ['palomides','Breaks free and runs at the squire with his sword.','brake himself loose'],
    ],'The knight is not named until Tristram hears his lament. His horse and armour stand nearby; no captor or binding event is supplied.'),
    scene('Bragwaine reports the encounter','tristram-tournament-pavilion',[
      ['bragwaine','Tells Tristram about the forest incident.','told Sir Tristram what adventure'],
      ['tristram','Infers a good knight is in distress.','some good knight at mischief'],
    ],'The report does not yet identify Palomides to Tristram.'),
    scene('Tristram finds Palomides lamenting','palomides-bound-well',[
      ['tristram','Rides with horse and sword and overhears the lament.','heard how the knight complained'],
      ['palomides','Names himself and blames Bors and Ector for his humiliation.','I, woful knight Sir Palomides'],
    ],'Bors and Ector are accused absent referents. The accusation of treason is Palomides’s perspective, not independently established narration.'),
    scene('The sword thrown into the fountain','palomides-bound-well',[
      ['palomides','Throws his sword into the water and wades in searching for it.','threw his sword into that fountain'],
    ],'Recovery is sought but not explicitly completed here. Tristram watches; the water reaches above Palomides’s belly without a drowning.'),
    scene('Tristram holds Palomides and conceals his name','palomides-bound-well',[
      ['tristram','Restrains Palomides and claims to be a harmless forest man.','held him in his arms fast'],
      ['palomides','Complains about rivals without recognizing his restrainer.','What art thou'],
    ],'Ireland and Cornwall encounters are retrospective. Launcelot and Lamorak are absent comparisons; Tristram’s hidden name stays hidden from Palomides.'),
    scene('Palomides speaks of his rivalry and rescue','palomides-bound-well',[
      ['palomides','Wants to fight Tristram yet praises him, and recounts the king’s rescue.','he rescued me from Sir Bors'],
      ['tristram','Asks what he would do with Tristram and offers lodging.','will ye go with me to your lodging'],
    ],'The reported rescue from Bors and Ector is Palomides’s own account. The hundred-knights king is his proposed destination, not present.'),
    scene('Palomides persuaded to accept lodging','palomides-tristram-lodging-road',[
      ['tristram','Persuades his rival through kindness.','such kind words'],
      ['palomides','Accepts and accompanies the unidentified host.','went with him to his lodging'],
    ],'His earlier refusal is superseded by acceptance.'),
    scene('The pavilion prepared to preserve the disguise','tristram-tournament-pavilion',[
      ['gouvernail','Goes ahead to hide Bragwaine and prevent quarrelling.','went tofore'],
      ['bragwaine','Is instructed to retire to her own lodging.','go out of the way to her lodging'],
    ],'The instruction about Persides is delivered indirectly: do not infer a completed quarrel or place him in this exchange merely because he is named.'),
    scene('The night’s hospitality','tristram-tournament-pavilion',[
      ['palomides','Receives generous hospitality without discovering the host’s identity.','might not know what was Sir Tristram'],
      ['tristram','Sleeps until day after supper.','slept till it was day'],
    ],'The disguise succeeds despite earlier shield recognition. Bragwaine has been instructed away; her presence at supper is not established.'),
    scene('Palomides leaves at dawn for his companions','gaheris-sagramore-tournament-pavilions',[
      ['palomides','Leaves secretly at dawn after a sleepless night.','took his horse privily'],
      ['gaheris','Is at his pavilion as Palomides returns.','unto Sir Gaheris'],
      ['sagramore','Receives the returning companion at the pavilions.','unto Sir Sagramore le Desirous'],
    ],'The three were companions at the tournament’s beginning. A royal signal opens day three; the king is not thereby placed inside these pavilions.'),
  ]},
  {book:9,chapter:32,scenes:[
    scene('The third day’s opening royal encounters','castle-maidens-third-day-field',[
      ['north-wales-king','Unhorses the Irish king.','smote down the king of Ireland'],
      ['hundred-knights-king','Unhorses Carados.','smote down King Carados'],
      ['carados-scotland-king','Falls in the opening encounter.','encountered with King Carados'],
      ['ireland-tournament-king','Falls against North Wales.','with the king of Ireland'],
    ],'The unnamed Irish king remains unresolved rather than automatically merged with Anguish. Both falls are nonfatal.'),
    scene('Palomides and Arthur drive back Northgalis','castle-maidens-third-day-field',[
      ['palomides','Fights visibly under his indented shield.','by his indented shield he was well known'],
      ['arthur','Joins Palomides and pushes back both opposing kings.','So came in King Arthur'],
    ],'North Wales and the hundred-knights king are the opposed leaders. The shield is identifiable, unlike Tristram’s plain black one.'),
    scene('Palomides and Arthur unhorsed by Tristram','castle-maidens-third-day-field',[
      ['tristram','Unhorses Palomides then Arthur under the black shield.','Sir Tristram smote King Arthur'],
      ['palomides','Falls and is then rehorsed.','the king and Sir Palomides were horsed again'],
      ['arthur','Challenges the black knight, falls and receives a new mount.','make thee ready to me'],
    ],'Arthur’s knights provide remounts collectively; no mount death is specified.'),
    scene('Arthur unhorses Tristram in return','castle-maidens-third-day-field',[
      ['arthur','Takes a spear and unhorses Tristram from the side.','upon the one side'],
      ['tristram','Falls under Arthur’s answering attack.','smote Sir Tristram over his horse'],
    ],'The source gives the side attack without an explicit fatal wound.'),
    scene('Palomides pulled from his horse','castle-maidens-third-day-field',[
      ['palomides','Attempts to ride over the dismounted Tristram.','to have overridden him'],
      ['tristram','Evades and pulls Palomides down by the arm.','pulled him down from his horse'],
    ],'Both now stand on foot; the attempted trampling is interrupted.'),
    scene('The sword battle and three strokes for Tristram','castle-maidens-third-day-field',[
      ['tristram','Fights with his sword and gives three named blows.','This for Sir Tristram’s sake'],
      ['palomides','Falls grovelling after the helmet blows.','fell to the earth grovelling'],
    ],'Kings, queens and lords watch collectively. Tristram speaks his own name in the third person; this is not a universal explicit identity disclosure.'),
    scene('Tristram given another horse','castle-maidens-third-day-field',[
      ['hundred-knights-king','Brings a remount to Tristram.','brought Sir Tristram an horse'],
      ['tristram','Is mounted again.','so was he horsed again'],
    ],'The replacement horse has no supplied name; do not equate every remount with Passe-Brewel.'),
    scene('Palomides lifted from the saddle and carried away','castle-maidens-third-day-field',[
      ['palomides','Remounts and attacks angrily with spear and sword.','By then was Sir Palomides horsed'],
      ['tristram','Lifts Palomides bodily from the saddle, carries him and drops him.','the length of ten spears'],
    ],'The fall is deliberate but not declared fatal. The source’s spear-and-sword action is preserved rather than rationalized.'),
    scene('Arthur cuts Tristram’s spear in two','castle-maidens-third-day-field',[
      ['arthur','Cuts the incoming spear and strikes before Tristram draws.','smote a-two his spear'],
      ['tristram','Is stunned and receives several strokes.','Sir Tristram stonied'],
    ],'Tristram’s spear breaks; no magical invulnerability or immediate death follows.'),
    scene('The press separates the second fight with Arthur','castle-maidens-third-day-field',[
      ['tristram','Draws his sword and attacks before the press separates them.','drew his sword'],
    ],'Arthur is the unnamed “other” continued from the immediately preceding exchange. The crowd ends the duel without a declared victor.'),
    scene('Eleven knights of Ban’s blood unhorsed','castle-maidens-third-day-field',[
      ['tristram','Unhorses eleven of Launcelot’s kin during the day.','eleven of the good knights'],
    ],'The eleven are not individually enumerated; unhorsing does not prove death. Spectators still acclaim the black shield.'),
  ]},
  {book:9,chapter:33,scenes:[
    scene('Launcelot challenges the knight of the black shield','castle-maidens-third-day-field',[
      ['launcelot','Follows the acclaim and challenges the black knight.','make thee ready to joust with me'],
      ['tristram','Meets the challenge and breaks his spear.','Sir Tristram’s spear brake in pieces'],
    ],'This is the actual joust after earlier restraint, not a duplicate of the fight Launcelot declined on day two.'),
    scene('Tristram wounded in the side and strikes back','castle-maidens-third-day-field',[
      ['launcelot','Accidentally gives Tristram a near-fatal side wound.','by malfortune struck Sir Tristram'],
      ['tristram','Stays mounted and answers with three helmet blows.','avoided not his saddle'],
    ],'Launcelot’s spear also breaks. Near death is not death; sparks from the helm are narrated impact, not a new magical item.'),
    scene('Dinadan follows the wounded knight into the forest','third-day-field-to-forest',[
      ['tristram','Leaves the field fearing his wound may kill him.','departed from the field'],
      ['dinadan','Sees him leave and follows.','followed him into the forest'],
      ['launcelot','Remains fighting in the tournament.','abode and did many marvellous deeds'],
    ],'Split endpoints are explicit: two riders leave while Launcelot stays.'),
    scene('The wound uncovered and tended','tristram-third-day-forest-edge',[
      ['tristram','Dismounts, opens his armour and tends the wound while expressing hope.','freshed his wound'],
      ['dinadan','Fears Tristram will die.','weened Sir Dinadan that he should have died'],
    ],'Confidence in future healing is not an instant cure; the side wound remains active.'),
    scene('Dinadan offers to defend Tristram','tristram-third-day-forest-edge',[
      ['dinadan','Offers to face Palomides so the wounded man can escape.','I will ride against him'],
      ['tristram','Sees Palomides approaching with hostile intent.','came to have destroyed him'],
      ['palomides','Rides directly toward the wounded pair.','riding straight upon them'],
    ],'Dinadan’s possible death and Tristram’s proposed retreat are conditional, not completed events.'),
    scene('Tristram arms to face Palomides','tristram-third-day-forest-edge',[
      ['tristram','Thanks Dinadan, rearms and rides slowly to face Palomides himself.','hastily he armed him'],
      ['dinadan','Receives Tristram’s thanks and farewell.','I thank you, Sir Dinadan'],
    ],'The wound is not declared healed despite his renewed fighting ability.'),
    scene('Palomides waits for Gaheris','tristram-third-day-forest-edge',[
      ['palomides','Feigns adjusting his horse while waiting for support.','made countenance to amend his horse'],
      ['gaheris','Arrives behind Palomides.','Sir Gaheris that came after him'],
    ],'The adjustment is a delaying pretext, not a proved horse injury.'),
    scene('The terms of the encounter','tristram-third-day-forest-edge',[
      ['tristram','Offers to spare Palomides after victory while allowing the opposite full advantage.','he would do no more to him'],
      ['palomides','Agrees to the proposed joust terms.','So they were accorded'],
    ],'The unnamed message carrier is not identified with Gouvernail without evidence.'),
    scene('Palomides and Gaheris unhorsed','tristram-third-day-forest-edge',[
      ['tristram','Unhorses both opponents, including the unwilling Gaheris.','whether he would or not'],
      ['palomides','Lies motionless after the fall.','as he had been dead'],
      ['gaheris','Is thrown despite refusing and lies still.','as though he had been dead'],
    ],'Both death comparisons are explicitly similes; neither is a confirmed death.'),
    scene('The lodging with the old knight and his five sons','tristram-five-sons-host-lodging',[
      ['tristram','Leaves Persides’s squire at the pavilions and goes to a new lodging.','left Sir Persides’ squire'],
      ['dinadan','Accompanies Tristram to the old knight’s house.','Sir Tristram and Sir Dinadan rode'],
      ['five-sons-old-host','Prays for his five competing sons.','he prayed God heartily'],
    ],'All five sons return alive but beaten. Do not merge this unnamed host with Pellounes without evidence; Persides’s unnamed squire stays behind.'),
    scene('Launcelot remains in the field','castle-maidens-third-day-field',[
      ['launcelot','Continues the tournament fiercely after Tristram leaves.','held alway the stoure'],
    ],'This resumes the simultaneous tournament thread rather than returning Tristram to the field.'),
    scene('Arthur’s party wins the third day','castle-maidens-third-day-field',[
      ['arthur','Arms and rides in with knights to help Launcelot.','rode into the field to help Sir Launcelot'],
      ['launcelot','Stays last on the winning field and is awarded the prize.','the prize was given him'],
      ['north-wales-king','Is defeated with his ally.','the king of Northgalis'],
      ['hundred-knights-king','Shares his side’s defeat.','the king of the hundred knights were put to the worse'],
    ],'Arthur rearms after earlier fighting; retain the renewed entry without inventing an intervening injury or date.'),
    scene('Launcelot proclaims Tristram’s honour','castle-maidens-third-day-field',[
      ['launcelot','Refuses the prize and orders acclaim for Tristram instead.','Sir Tristram hath won the field'],
    ],'His praise of Tristram’s endurance is a public judgment, not proof Tristram physically remained to the final moment; the departure is explicit earlier.'),
  ]},
  {book:9,chapter:34,scenes:[
    scene('The crowd awards Launcelot the honour','castle-maidens-third-day-aftermath',[],
      'The estates and commonalty acclaim Launcelot for his generosity. Five hundred overthrows is a comparison of honour, not a new combat event; final cast must represent the crowd and its living recipient.'),
    scene('Arthur and Launcelot discuss the absent Tristram','castle-maidens-arthur-company',[
      ['launcelot','Rides to Arthur angry and ashamed at the acclaim.','wroth and ashamed'],
      ['arthur','Praises the departed Tristram and recalls the three blows.','one of the noblest knights'],
    ],'Arthur now explicitly knows the black knight’s name. Recounted blows do not replay the tournament physically.'),
    scene('The search at the empty pavilion','tristram-empty-tournament-pavilion',[
      ['arthur','Searches the pavilion on Persides’s information.','King Arthur, Sir Launcelot'],
      ['launcelot','Joins the unsuccessful search.','Sir Launcelot, and Sir Dodinas'],
      ['dodinas','Rides with the king and Launcelot to the empty pavilion.','Sir Dodinas le Savage took their horses'],
    ],'Persides supplies directions but is not explicitly among the three riders. Tristram and Dinadan are absent, not hidden pavilion occupants.'),
    scene('The return to the Castle of Maidens','castle-maidens-return',[
      ['arthur','Returns grieving Tristram’s wound and absence.','returned again to the Castle of Maidens'],
      ['launcelot','Returns with Arthur in sorrow.','King Arthur and Sir Launcelot were heavy'],
    ],'Dodinas’s individual return is not stated; retain that endpoint uncertainty rather than silently teleporting him.'),
    scene('Gaheris reports the last encounter','castle-maidens-arthur-company',[
      ['gaheris','Arrives alive and reports Palomides’s fall.','came Sir Gaheris and told'],
      ['arthur','Praises Tristram despite his wound.','save this last day'],
    ],'Gaheris’s arrival confirms his earlier motionless fall was not death. Arthur explicitly excepts the last day from Tristram’s staying longest.'),
    scene('Launcelot explains the unintended wound','castle-maidens-arthur-company',[
      ['launcelot','Explains that he missed the identifying shield and regrets the accidental wound.','I saw not his shield'],
    ],'Preserve his retrospective explanation beside the earlier narrated challenge to the black shield; this tension should not be silently reconciled. His threat against Palomides is future intention.'),
    scene('The feast and the turn to Palomides','arthur-feast-and-palomides-transition',[
      ['arthur','Holds an open feast.','made a great feast'],
      ['palomides','Is described as nearly enraged after his fall.','nigh hand araged out of his wit'],
    ],'Narration switches from the feast to a separate pursuit thread; Palomides is not thereby a feast guest.'),
    scene('Palomides’ horse falls into the river','palomides-failed-river-leap',[
      ['palomides','Attempts a river leap whose mount loses footing and fears drowning.','the horse failed footing'],
    ],'The horse falls into the river; the fear is not proof either rider or mount has drowned.'),
    scene('Palomides swims ashore','palomides-river-bank',[
      ['palomides','Abandons the horse and swims ashore.','swam to the land'],
    ],'The mount is left to drift downstream by adventure. Its actual death or recovery is not supplied.'),
  ]},
  {book:9,chapter:35,scenes:[
    scene('Palomides comes ashore in distress','palomides-river-bank',[
      ['palomides','Removes his armour and cries in distress.','took off his harness'],
    ],'Unarming occurs after swimming ashore; do not record the armour as necessarily lost in the river.'),
    scene('Mordred’s messenger meets Palomides','palomides-river-bank',[
      ['mordred-darras-messenger','Encounters Palomides en route to the wounded Mordred.','sent from Sir Gawaine'],
      ['palomides','Exchanges mutually displeasing words with the messenger.','pleased neither of them'],
    ],'Mordred is reported recovering at Tristram’s host after Persides wounded him ten days earlier. Gawaine, his unnamed brother, Persides and Mordred are absent from this riverbank meeting.'),
    scene('The messenger reports at Darras’ manor','darras-manor',[
      ['mordred-darras-messenger','Describes the distressed knight and his indented shield.','indented with white and black'],
      ['five-sons-old-host','Receives her report at his house.','told that old knight'],
      ['tristram','Identifies Palomides through the shield description.','that was Sir Palomides'],
    ],'The host is subsequently named Sir Darras; preserve the existing five-sons host identity until a clean canonical rename. This messenger is not Bragwaine.'),
    scene('Darras brings Palomides to the manor','darras-manor',[
      ['five-sons-old-host','Rides a hackney to fetch Palomides home.','brought him unto his own manor'],
      ['palomides','Looks at Tristram with uncertain familiarity.','seemed that he had seen him'],
      ['tristram','Walks about much improved and recognizes his guest silently.','well amended of his hurts'],
    ],'Tristram’s recovery is now explicit but not necessarily complete. Palomides still does not know his identity.'),
    scene('Dinadan rebukes Palomides’ boasting','darras-manor',[
      ['palomides','Boasts of defeating Tristram if they meet.','he shall not escape mine hands'],
      ['dinadan','Reminds him of his recent defeats and shames him.','why would ye not hold him'],
    ],'Tristram’s presence in the manor does not make him a new arrival here. The boasts refer to a person whom Palomides has failed to recognize.'),
    scene('Arthur and Launcelot discuss the lost knight','arthur-post-tournament-court',[
      ['arthur','Blames Launcelot’s encounter for Tristram’s departure.','Had not ye been'],
      ['launcelot','Denies intent and explains that friends can wound friends in battle.','against my will'],
    ],'A narrative cut leaves Darras’s manor for Arthur’s company. Tristram, Dinadan and Palomides do not travel with the narration.'),
    scene('The year-long search sworn by ten knights','arthur-tristram-search-oath',[
      ['launcelot','Brings a book and swears to bring Tristram to court or die trying.','Here we are ten knights'],
      ['ector-de-maris','Is named in the sworn search party.','Sir Ector de Maris'],
      ['bors-younger','Joins the ten oath takers.','Sir Bors de Ganis'],
      ['bleoberis','Is listed among the searchers.','and Bleoberis'],
      ['blamore','Undertakes the search with his kinsmen.','Sir Blamore de Ganis'],
      ['lucan','Joins the search as the Butler.','Lucan the Butler'],
      ['uwaine-morgan-son','Is listed as Sir Uwaine in the search roster.','Sir Uwaine'],
      ['galihud','Is named in the ten-man roster.','Sir Galihud'],
      ['lionel','Swears with the other named knights.','Lionel'],
      ['galiodin','Completes the named roster.','Galiodin'],
    ],'A twelvemonth is the oath’s duration, not elapsed search time. Uwaine’s Uriens parentage is confirmed in IX.36; Galihud remains distinct from other similarly named knights pending identity review.'),
    scene('The quest divides at the four-way cross','tristram-search-four-way-cross',[
      ['launcelot','Departs with the ten before they split into four groups.','these ten noble knights departed'],
    ],'All ten roster members reach the cross. Their division into four is not individually enumerated; do not invent route assignments for the remaining nine.'),
    scene('Bragwaine flees from Breuse','launcelot-bragwaine-search-road',[
      ['launcelot','Meets the fleeing messenger and offers protection.','Hold you nigh me'],
      ['bragwaine','Reports Breuse pursuing her to kill her.','I flee for dread of my life'],
    ],'Her new appearance is after separation from Tristram’s party; no reply-letter delivery is shown.'),
    scene('Breuse recognizes Launcelot’s own shield and escapes','launcelot-breuse-pursuit-road',[
      ['launcelot','Challenges and pursues the attacker under his own shield.','he bare his own shield'],
      ['breuse-saunce-pite','Recognizes Launcelot’s shield and escapes on his fast horse.','Sir Breuse fled'],
    ],'The Cornish arms are no longer carried. Launcelot’s threat does not become Breuse’s death.'),
    scene('Launcelot returns to Bragwaine','launcelot-bragwaine-search-road',[
      ['launcelot','Returns after the unsuccessful pursuit.','returned unto Dame Bragwaine'],
      ['bragwaine','Thanks him for the rescue effort.','she thanked him'],
    ],'Breuse is absent after escaping; no captured enemy accompanies Launcelot.'),
  ]},
  {book:9,chapter:36,scenes:[
    scene('Lucan asks lodging at Darras’ gate','darras-manor-gate',[
      ['lucan','Asks lodging and identifies himself to the porter.','my name is Sir Lucan'],
      ['darras-porter','Carries the guest’s name to Darras.','the porter went unto Sir Darras'],
    ],'Darras receives the report inside; Lucan has come only for hospitality, not a deliberate attack on the hidden Tristram.'),
    scene('Daname refuses lodging and challenges','darras-manor-interior',[
      ['daname','Orders lodging refused and sends a challenge.','I, Sir Daname, will meet with him'],
    ],'Daname is explicitly Darras’s nephew. Darras is the host, not necessarily the speaker refusing admission.'),
    scene('Daname unhorsed and pursued inside','darras-manor-gate',[
      ['daname','Rides out, falls and flees inside.','he fled into that place'],
      ['lucan','Unhorses Daname and follows him into the property.','Sir Lucan rode after him'],
    ],'Lucan repeatedly asks for his opponent; the initial lodging request has become a pursuit.'),
    scene('Dinadan rides against Lucan','darras-manor-defense',[
      ['dinadan','Calls the host’s relative’s defeat shameful and mounts before Tristram can intervene.','Sir Dinadan was on horseback'],
      ['tristram','Offers to redress the defeat.','I shall redress it'],
    ],'Cousin here is a broader kin term beside the explicit nephew relationship. Dinadan acts first despite Tristram’s offer.'),
    scene('Dinadan wounded in the thigh','darras-manor-defense',[
      ['dinadan','Receives a deep thigh wound in the joust.','through the thick of the thigh'],
      ['lucan','Wounds Dinadan and rides away.','so he rode his way'],
    ],'Dinadan’s fresh wound is separate from earlier tournament bruising.'),
    scene('Tristram overtakes and wounds Lucan','darras-lucan-pursuit-road',[
      ['tristram','Overtakes Lucan to avenge Dinadan and wounds him severely.','hurt Sir Lucan passing sore'],
      ['lucan','Falls badly wounded after the answering joust.','gave him a fall'],
    ],'Lucan survives for transport; do not mark the fall as death.'),
    scene('Uwaine challenges and identifies himself','darras-lucan-pursuit-road',[
      ['uwaine-morgan-son','Arrives, identifies himself as Uriens’s son and insists on a joust.','Uwaine le Fise de Roy Ureine'],
      ['tristram','Requests his name and tries to avoid fighting him.','I would not have ado with you'],
    ],'The parentage resolves which Uwaine is here. Lucan remains wounded at the encounter.'),
    scene('Uwaine wounded in the side','darras-lucan-pursuit-road',[
      ['tristram','Unhorses Uwaine and returns to his lodging.','departed unto his lodging again'],
      ['uwaine-morgan-son','Receives a side wound and falls.','hurt him in the side'],
    ],'Track the two wounded searchers separately. Uwaine remains active enough to organize Lucan’s transport.'),
    scene('Tristram prevents Dinadan’s pursuit','darras-manor',[
      ['dinadan','Wants to ride after Lucan and kill him.','for to have slain him'],
      ['tristram','Prevents the proposed revenge.','would not suffer him'],
    ],'The killing is explicitly prevented; Lucan does not acquire a death state.'),
    scene('Lucan carried to the abbey of Ganis','ganis-abbey',[
      ['uwaine-morgan-son','Arranges a horse litter and brings Lucan to the abbey.','let ordain an horse litter'],
      ['lucan','Is carried to the abbey for his wounds.','brought Sir Lucan to the abbey of Ganis'],
    ],'Bleoberis owns the nearby Castle of Ganis; ownership does not place him at the abbey. Launcelot’s rendezvous promise is reported rather than a present arrival.'),
    scene('The deaths of Darras’ sons reported','darras-manor',[
      ['darras-sons-report-damsel','Reports three dead sons and two gravely wounded by the black knight.','three of his sons were slain'],
      ['five-sons-old-host','Receives the devastating report.','told Sir Darras'],
    ],'Preserve the tension with IX.33’s report that all five came home beaten. This is subsequent death/injury news, not a license to erase either account or invent the timing of deaths.'),
    scene('The black shield identifies Tristram','darras-tristram-chamber',[
      ['five-sons-old-host','Shows the discovered shield to the reporting damsel.','found his shield and showed it'],
      ['darras-sons-report-damsel','Identifies its owner as the killer of three sons.','that same is he'],
    ],'An unnamed informant first connects the guest with the black shield. No new Tristram attack occurs in the chamber.'),
    scene('The three guests imprisoned','darras-strong-prison',[
      ['five-sons-old-host','Imprisons all three guests without delay.','put Sir Tristram, and Sir Palomides, and Sir Dinadan'],
      ['tristram','Becomes dangerously sick in prison and answers mildly.','like to have died of great sickness'],
      ['palomides','Initially reproaches Tristram from old hostility.','would reprove Sir Tristram'],
      ['dinadan','Is imprisoned alongside the two rivals.','within a strong prison'],
    ],'The illness is grave but not death; Palomides and Dinadan are imprisoned despite the reported accusation naming Tristram’s shield.'),
    scene('Palomides comforts the sick Tristram','darras-strong-prison',[
      ['palomides','Changes from reproach to sorrow and comfort as illness worsens.','comforted him in all the best wise'],
      ['tristram','Suffers the illness that moves his rival.','falling of sickness of Sir Tristram'],
    ],'This direct emotional change supersedes continuing hostility as Palomides’s sole current status. Dinadan remains a fellow prisoner.'),
    scene('Darras prevents his kinsmen killing the prisoners','darras-strong-prison',[
      ['five-sons-old-host','Prevents forty kinsmen from killing the prisoners and continues feeding them.','Sir Darras would not suffer that'],
      ['tristram','Is threatened with death by the host’s relatives.','would have slain Sir Tristram'],
    ],'The forty are a present hostile collective. Palomides and Dinadan are the two fellow targets; the killing is prevented, while imprisonment continues.'),
    scene('The suffering of the sick prisoner','darras-strong-prison',[
      ['tristram','Suffers illness and sorrow approaching self-destruction.','he had almost slain himself'],
    ],'The narrator’s general meditation on prison illness is commentary within the direct span. Almost is not a completed suicide; fellow prisoners remain for final silent-cast review.'),
  ]},
  {book:9,chapter:37,scenes:[
    scene('Gaheris received at Mark’s table','mark-gaheris-court-table',[
      ['gaheris','Comes to Cornwall and eats at Mark’s own table.','ate of his own mess'],
      ['mark','Receives Gaheris hospitably.','well received'],
    ],'Narration leaves the three prisoners confined. Gaheris is an additional searcher, not automatically one of the earlier sworn ten.'),
    scene('The black shield’s tournament deeds reported','mark-gaheris-court-table',[
      ['gaheris','Reports the black knight’s supremacy over three days.','he proved the best knight'],
      ['mark','Guesses Launcelot or Palomides and is corrected.','that was Sir Launcelot'],
    ],'The heroes are reported tournament referents, not present Cornwall guests.'),
    scene('Mark’s fear and Isoud’s joy','mark-gaheris-court-table',[
      ['mark','Identifies Tristram and fears his rising power.','in his heart he feared sore'],
      ['gaheris','Confirms the identification.','Yea, said Sir Gaheris'],
      ['isoud-ireland','Rejoices at Gaheris’s report.','glad of Sir Gaheris’ words'],
    ],'Mark’s private fear and Isoud’s joy should remain separate knowledge/emotion claims.'),
    scene('Uwaine challenges Cornwall','mark-royal-feast',[
      ['uwaine-morgan-son','Arrives and challenges all Cornwall’s knights.','Uwaine le Fise de Roy Ureine'],
      ['mark','Is furious that no one answers.','the king wood wroth'],
    ],'Uwaine le Blanche Mains is explicitly an alternate name here. He is active after the earlier side wound; no exact recovery interval is supplied.'),
    scene('Andred unhorsed','mark-uwaine-joust-field',[
      ['andret','Arms, challenges Uwaine and falls unconscious.','he swooned on the earth'],
      ['uwaine-morgan-son','Unhorses Andred.','Sir Uwaine met with Sir Andred'],
      ['mark','Is angered by his nephew’s defeat.','revenge his nephew'],
    ],'Unconsciousness is not death.'),
    scene('Dinas reluctantly answers the challenge','mark-uwaine-joust-field',[
      ['mark','Presses Dinas to fight for his sake.','for my love take upon thee'],
      ['dinas-seneschal','Reluctantly accepts fighting a Round Table knight.','I am full loath'],
    ],'Dinas’s reluctance does not constitute an outright refusal.'),
    scene('Dinas unhorsed','mark-uwaine-joust-field',[
      ['dinas-seneschal','Falls with his horse in the joust.','overthrown, horse and man'],
      ['mark','Demands another challenger angrily.','have I no knight'],
    ],'Uwaine is the continuing opponent. Neither horse nor rider is declared dead.'),
    scene('Gaheris arms but Uwaine refuses a fellowship duel','mark-uwaine-joust-field',[
      ['gaheris','Arms for Mark and faces Uwaine.','he rode into the field'],
      ['uwaine-morgan-son','Recognizes his cousin’s shield and refuses knowingly to break the fellowship oath.','we be sisters’ sons'],
    ],'No joust occurs between them. Both recognize each other by shields; the refusal is an oath decision rather than fear.'),
    scene('Uwaine departs and Mark prepares the ambush','mark-uwaine-ambush-departure',[
      ['gaheris','Is ashamed by Uwaine’s rebuke.','Sir Gaheris ashamed'],
      ['uwaine-morgan-son','Leaves for the countryside.','rode into the country'],
      ['mark','Arms and takes horse, spear and a squire.','with a squire with him'],
    ],'The company disperses. Mark’s preparation does not yet disclose his intended attack to Uwaine.'),
    scene('Mark strikes Uwaine unawares','mark-uwaine-road-gap',[
      ['mark','Ambushes Uwaine at a gap and leaves him badly wounded.','almost through the body'],
      ['uwaine-morgan-son','Is caught unaware by the sudden attack.','not ware of him'],
    ],'The narrator knows Mark’s identity; Uwaine does not identify his attacker in the next report.'),
    scene('Kay finds the wounded knight','mark-uwaine-road-gap',[
      ['kay','Finds Uwaine and asks about the attack.','asked him how he was hurt'],
      ['uwaine-morgan-son','Describes a surprise attack without knowing its cause or attacker.','I wot not'],
    ],'His certainty of treachery does not supply knowledge that Mark wielded the spear.'),
    scene('Andred denies Kay’s suspicion','mark-uwaine-road-gap',[
      ['andret','Arrives seeking Mark and denies wounding Uwaine.','I did never hurt him'],
      ['kay','Suspects Andred conditionally and insults Cornwall.','an I wist it were thou'],
    ],'Andred’s denial of this particular attack agrees with the narrator’s attribution to Mark. Do not label this denial a proved lie.'),
    scene('Uwaine taken to the Abbey of the Black Cross','abbey-black-cross',[
      ['kay','Arranges Uwaine’s transport to the abbey.','made carry Sir Uwaine'],
      ['uwaine-morgan-son','Is taken to the abbey and healed.','there he was healed'],
    ],'Healing is explicit here. The Black Cross abbey is distinct from the earlier abbey of Ganis.'),
    scene('Gaheris condemns Tristram’s banishment','mark-gaheris-farewell-court',[
      ['gaheris','Condemns the banishment before leaving Mark.','ye did a foul shame'],
      ['mark','Is directly rebuked for exiling Tristram.','Sir king'],
    ],'Tristram remains an absent prisoner elsewhere; the rebuke does not end his banishment.'),
  ]},
  {book:9,chapter:38,scenes:[
    scene('Mark proposes the forest adventure','mark-forest-morris-invitation',[
      ['mark','Offers an apparently hospitable invitation to an adventure.','forest of Morris'],
      ['kay','Agrees to attempt the adventure.','I will prove it'],
      ['gaheris','Distrusts Mark and leaves.','King Mark was ever full of treason'],
    ],'Gaheris is again present after the preceding farewell; retain the sequence without inventing a dated return.'),
    scene('Gaheris waits and warns Kay','forest-morris-kay-road',[
      ['gaheris','Waits with his squire, warns Kay, then agrees to accompany him.','I shall not fail you'],
      ['kay','Insists that they try the adventure together.','let us prove this adventure'],
    ],'The unnamed squire watches for Kay. Gaheris’s warning does not prevent the shared journey.'),
    scene('The knights wait at the Perilous Lake','perilous-lake-wood-shaw',[
      ['kay','Waits by the lake with Gaheris.','there they abode'],
      ['gaheris','Shares the wooded waiting place.','under the shaw of the wood'],
    ],'The lake’s source name is explicit; no coordinates or automatic identity with other perilous waters are justified.'),
    scene('Mark and Andred prepare the midnight sortie','tintagil-postern-to-perilous-lake',[
      ['mark','Clears his chamber, arms in black and leaves by a secret postern at midnight.','at a privy postern'],
      ['andret','Arms at Mark’s command and accompanies him to the lake.','they two issued out'],
    ],'Their varlets accompany the sortie. Tintagil’s chamber and postern are interior route anchors; the waiting opponents are at the lake.'),
    scene('Kay’s horse falls in the moonlit joust','perilous-lake-moonlight-joust',[
      ['kay','Jousts Mark and is bruised beneath his fallen smaller horse.','bruised him full sore'],
      ['mark','Meets Kay on the larger mount.','King Mark rode against him'],
    ],'The moon is bright. The horse’s fall and size disadvantage do not prove its death; Mark’s identity remains undisclosed to Kay.'),
    scene('Gaheris unhorses Mark and Andred','perilous-lake-moonlight-joust',[
      ['gaheris','Avenges Kay by unhorsing both opponents.','ran unto Sir Andred'],
      ['mark','Reluctantly faces Gaheris and falls.','with evil will King Mark rode'],
      ['andret','Falls so hard his neck is nearly broken.','nigh had broken his neck'],
    ],'Near-breaking is not a confirmed broken neck or death.'),
    scene('The victors demand their opponents’ names','perilous-lake-moonlight-joust',[
      ['gaheris','Dismounts and helps Kay up.','gat up Sir Kay'],
      ['kay','Goes on foot with Gaheris to demand surrender and names.','tell their names'],
    ],'The fallen Mark and Andred are present addressees. The threat of death is conditional.'),
    scene('Andred discloses the king’s identity','perilous-lake-moonlight-joust',[
      ['andret','Names Mark and himself despite great pain.','It is King Mark of Cornwall'],
      ['gaheris','Condemns their treacherous hospitality.','false treason hast thou wrought'],
    ],'The opposing knights now learn the king’s identity. Andred is called cousin here beside nephew elsewhere; preserve the source kin terminology.'),
    scene('The king pleads and the sword fight resumes','perilous-lake-moonlight-joust',[
      ['mark','Pleads his anointed kingship and defends with his shield.','Save my life'],
      ['gaheris','Rejects the plea and strikes at Mark.','lashed at King Mark'],
      ['kay','Attacks Andred with his sword.','lashed at Sir Andred'],
    ],'Andred remains Kay’s opponent; the two simultaneous pairings must not be collapsed into a single duel.'),
    scene('Mark yields and swears his promises','perilous-lake-moonlight-joust',[
      ['mark','Yields, kneels and swears on the sword cross to spare errant knights and befriend Tristram.','oath upon the cross of the sword'],
      ['gaheris','Receives Mark’s surrender.','yielded him unto Sir Gaheris'],
    ],'The oath promises future conduct. It is not evidence that Tristram has returned or Mark has consistently kept the pledge.'),
    scene('Gaheris persuades Kay to spare Andred','perilous-lake-moonlight-joust',[
      ['kay','Wants to kill the fallen Andred but finally releases him.','Sir Kay let him go'],
      ['gaheris','Asks mercy for Andred after sparing the king.','slay him not I pray you'],
      ['andret','Is on the ground under threat before being spared.','Sir Andred was on the earth'],
    ],'Both defeated opponents survive. Kay’s account of Andred’s role in exile is retrospective accusation, not a new banishment.'),
    scene('Rest with Dinas and return to Logris','dinas-rest-to-logris-road',[
      ['kay','Rests with Dinas then rides to Logris.','Sir Kay and Sir Gaheris rode their way unto Dinas'],
      ['gaheris','Travels with Kay after the encounter.','rode unto the realm of Logris'],
    ],'Dinas is the named host; the span compresses lodging and subsequent travel. The king and Andred are left alive in Cornwall.'),
    scene('The adventures reported to Launcelot','logris-launcelot-search-company',[
      ['launcelot','Asks the returning pair for news and hears their adventure.','asked what tidings in Cornwall'],
      ['bragwaine','Remains with Launcelot during the search.','always had Dame Bragwaine with him'],
      ['kay','Reports no news of Tristram and recounts Cornwall.','Sir Kay and Sir Gaheris answered'],
      ['gaheris','Joins the report of the encounter.','word by word of their adventure'],
    ],'The party knows nothing of Tristram’s prison. Launcelot’s proverb and smile are reactions, not a claim of meeting Mark himself.'),
  ]},
  {book:9,chapter:39,scenes:[
    scene('Dinas’ paramour leaves with his two brachets','dinas-castle-paramour-escape',[
      ['dinas-paramour','Leaves while Dinas hunts, descending by a towel with two dogs.','slipped down by a towel'],
      ['dinas-paramour-rival','Receives the woman who prefers him.','the knight that she loved'],
    ],'Dinas is out hunting. These two brachets are distinct from Isoud’s single recognition dog.'),
    scene('Dinas pursues and unhorses the rival','dinas-paramour-pursuit-road',[
      ['dinas-seneschal','Returns, pursues and defeats the rival over the dogs and woman.','rode after the knight'],
      ['dinas-paramour-rival','Breaks a leg and arm in the fall.','brake his leg and his arm'],
    ],'The injuries are explicit but not death. Dinas’s greater anger for the dogs is narrated motivation.'),
    scene('Dinas refuses reconciliation and takes the dogs','dinas-paramour-pursuit-road',[
      ['dinas-paramour','Asks mercy and offers renewed love.','she would love him better'],
      ['dinas-seneschal','Refuses the relationship and returns to his castle with the dogs.','took his brachets with him'],
    ],'The woman is left with the injured rival. The two dogs return to Dinas’s custody; no marriage dissolution is implied.'),
    scene('Bragwaine departs and the search turns to Surleuse','launcelot-surleuse-search-road',[
      ['bragwaine','Leaves intending to return to Cornwall.','took her leave to go into Cornwall'],
      ['launcelot','Continues searching toward Surleuse.','rode to seek Sir Tristram'],
      ['kay','Joins the Surleuse search.','Sir Kay'],
      ['gaheris','Travels with Launcelot and Kay.','Sir Gaheris'],
    ],'The three prisoners remain at Darras’s. Bragwaine’s departure does not prove completed arrival or message delivery in Cornwall.'),
    scene('Dinadan names Tristram to Palomides in prison','darras-strong-prison',[
      ['palomides','Again quarrels against Tristram before the disclosure.','every day Sir Palomides brawled'],
      ['dinadan','Explicitly reveals their fellow prisoner’s identity.','this same is Sir Tristram'],
    ],'This is Palomides’s explicit recognition point after earlier uncertainty. The wolf and sheep are a prison simile, not animals in the cell. His renewed brawling follows the earlier comfort without erasing either event.'),
    scene('Tristram refuses a quarrel under captivity','darras-strong-prison',[
      ['tristram','Refuses to fight because they remain under the host’s control.','I will not meddle with you'],
      ['palomides','Makes peace with the identified Tristram.','they peaced themself'],
    ],'The conditional boast does not become combat. Dinadan remains imprisoned with them.'),
    scene('The assurance that their lives are safe','darras-strong-prison',[
      ['darras-prison-assurance-damsel','Reports Darras’s assurance that the prisoners will live.','ye are sure of your lives'],
    ],'All three hear and rejoice. Darras is the reported source, not a present cell visitor; do not automatically merge the unnamed female messengers.'),
    scene('Tristram’s illness and his companions’ grief','darras-strong-prison',[
      ['tristram','Falls gravely ill again and fears death.','Sir Tristram fell sick'],
      ['dinadan','Weeps over the sick companion.','Sir Dinadan wept'],
      ['palomides','Shares Dinadan’s mourning.','so did Sir Palomides'],
    ],'A renewed illness episode is explicit; the text does not specify a diagnosis or a completed recovery between episodes.'),
    scene('The illness reported to Darras','darras-prison-to-host-report',[
      ['darras-prison-illness-damsel','Sees the mourning prisoners and reports Tristram near death.','found them mourning'],
      ['five-sons-old-host','Rejects letting a guest die in his prison.','That shall not be'],
    ],'The messenger moves from cell to host. She may or may not be the preceding damsel; leave identity unresolved without evidence.'),
    scene('The prisoners brought before Darras','darras-release-audience',[
      ['five-sons-old-host','Orders all three brought before him and expresses regret.','fetch that knight and his fellows afore me'],
      ['tristram','Is brought before the host while ill.','Sir Tristram brought afore him'],
    ],'Palomides and Dinadan are included in the order and ensuing release. Darras still calls him by reputation rather than personal name.'),
    scene('The release terms and preserved equipment','darras-release-audience',[
      ['five-sons-old-host','Offers release with preserved mounts and armour, asking friendship for his two living sons and the guest’s name.','your harness and horses have been fair and clean kept'],
    ],'The three prisoners are addressees. The two sons are explicitly alive; no location or complete healing is supplied. Equipment was kept safe during imprisonment.'),
    scene('Tristram identifies himself and promises friendship','darras-release-audience',[
      ['tristram','Gives his name and Cornwall kinship, then promises lifelong service.','my name is Sir Tristram de Liones'],
      ['five-sons-old-host','Accepts the tournament killings as knightly combat and asks friendship.','all that ye did was by force of knighthood'],
    ],'Darras’s personal identification now occurs. This reconciliation does not revive the three dead sons or remove the injuries of the other two.'),
    scene('Recovery and departure at the crossroads','released-prisoners-crossway',[
      ['tristram','Rests to full strength, leaves on horseback and proposes separate routes.','when he was big and strong'],
      ['dinadan','Departs with the released company.','every knight took their horses'],
      ['palomides','Rides with his former fellow prisoners to the crossroads.','rode together till they came to a cross way'],
    ],'Recovery precedes travel. All three have their kept equipment; exact horse identities remain unproved. The route division follows in the next chapter.'),
  ]},
  {book:9,chapter:40,scenes:[
    scene('Dinadan hears the captive lady’s complaint','dinadan-breuse-lady-well',[
      ['dinadan','Finds a grieving woman and promises to defend her.','I will do my part'],
      ['breuse-captive-lady','Reports her brother killed and herself held against her will for five days.','ever since he hath kept me at his own will'],
    ],'The brother’s death is reported past. Do not automatically merge this woman with Breuse’s earlier victims.'),
    scene('Breuse wounded and flees','dinadan-breuse-lady-well',[
      ['breuse-saunce-pite','Arrives angrily, takes a shoulder wound and escapes.','Sir Breuse was gone and fled'],
      ['dinadan','Wounds Breuse through the shoulder in their joust.','put him through the shoulder'],
    ],'Both strike hard. Breuse remains alive; Dinadan does not capture him. The rescued lady remains nearby.'),
    scene('The lady brought to her uncle’s castle','breuse-captive-lady-uncle-castle',[
      ['dinadan','Escorts the woman four miles to her uncle’s castle and continues adventuring.','four mile thence'],
      ['breuse-captive-lady','Is welcomed safely at her uncle’s home.','she was welcome'],
    ],'The uncle owns the castle; ownership alone does not establish a personally narrated greeting.'),
    scene('Tristram lodged at Morgan’s castle','morgan-shield-castle',[
      ['tristram','Receives overnight hospitality at Morgan’s castle.','good cheer all that night'],
    ],'Morgan is stated to be in the castle. This narrative switch leaves Dinadan on his own route.'),
    scene('Morgan declares him a prisoner','morgan-shield-castle',[
      ['morgan','Blocks departure until she learns the guest’s identity.','ye are here as a prisoner'],
      ['tristram','Protests having only recently been imprisoned.','I was but late a prisoner'],
    ],'This is a new detention after Darras’s release, not continued confinement in the same prison.'),
    scene('The jealous paramour watches','morgan-shield-castle',[
      ['morgan','Seats Tristram beside herself and keeps looking at him.','set Sir Tristram on her own side'],
      ['hemison','Feels jealous but refrains from attacking.','he left it for shame'],
      ['tristram','Occupies the seat beside Morgan.','behold Sir Tristram'],
    ],'The unnamed paramour is identified as Hemison next chapter. His contemplated sword attack never occurs here.'),
    scene('Tristram names himself for the promise of release','morgan-shield-castle',[
      ['morgan','Promises freedom in exchange for his name.','I shall suffer you to depart'],
      ['tristram','Names himself on that covenant.','my name is Sir Tristram de Liones'],
    ],'Morgan explicitly learns his name here; her subsequent regret must follow this disclosure.'),
    scene('Morgan requires the shield at the Hard Rock tournament','morgan-shield-castle',[
      ['morgan','Adds a requirement to carry her shield at Arthur’s tournament.','a shield that I shall deliver thee'],
      ['tristram','Asks to see the proposed shield.','let me see the shield'],
    ],'Hard Rock is the announced destination; Arthur is the absent organizer. The earlier Castle of Maidens deeds are reported praise.'),
    scene('The gold shield with the painted king and queen','morgan-shield-castle',[
      ['tristram','Examines the brought shield and asks its meaning.','what signifieth this king and this queen'],
    ],'The field is goldish with painted rulers and a knight above their heads. Painted figures are not physical attendees; unnamed attendants bring the shield.'),
    scene('Morgan gives a partial explanation','morgan-shield-castle',[
      ['morgan','Names Arthur and Guenever as the painted rulers but withholds the knight’s identity.','That shall ye not wit'],
      ['tristram','Asks who the painted knight is.','Who is that knight?'],
    ],'The claim of bondage is the emblem’s meaning as described by Morgan, not actual present imprisonment of the royal couple.'),
    scene('The narrator explains the concealed accusation','narrative-commentary',[],
      'The narrator explains Morgan’s desire for Launcelot, his rejection, and her suspicion of his affair with Guenever as the shield’s motive. This explanatory knowledge is not given to Tristram during the preceding dialogue.'),
    scene('Tristram accepts the shield without knowing its target','morgan-shield-castle',[
      ['tristram','Takes the shield and promises to bear it without knowing its anti-Launcelot purpose.','knew not that that shield was ordained against Sir Launcelot'],
    ],'Custody passes to Tristram. His later understanding is proleptic here; do not reveal the accusation to him prematurely.'),
  ]},
  {book:9,chapter:41,scenes:[
    scene('Tristram departs with Morgan’s shield','morgan-shield-castle-departure',[
      ['tristram','Leaves Morgan carrying the painted shield.','took the shield with him'],
    ],'The promised release is enacted. Morgan is the farewell addressee; the departure does not return him to Darras.'),
    scene('Hemison proposes pursuit despite Morgan’s warning','morgan-shield-castle',[
      ['hemison','Plans pursuit and refuses to believe the guest is Tristram.','this is but a daffish knight'],
      ['morgan','Warns him against following the superior knight.','ride not after that knight'],
    ],'Hemison’s claim that Tristram is with Isoud is mistaken. Morgan knows the guest’s identity and fears the outcome; her fear is not yet his death.'),
    scene('Hemison overtakes Tristram','hemison-tristram-pursuit-road',[
      ['hemison','Rides furiously after Tristram and challenges him.','keep thee from me'],
      ['tristram','Turns on hearing a fast rider behind him.','he returned about'],
    ],'Morgan remains behind in the castle; no pursuit by her is narrated.'),
    scene('Hemison mortally wounded in the charge','hemison-tristram-pursuit-road',[
      ['hemison','Fails to penetrate Tristram’s armour and falls pierced through the body.','bare him through the body'],
      ['tristram','Withstands Hemison’s spear and delivers the stronger stroke.','his harness was so good'],
    ],'The mortal wound precedes actual death, which occurs only upon Hemison’s return next chapter.'),
    scene('Tristram leaves the dying opponent and finds lodging','tristram-post-hemison-manor',[
      ['tristram','Abandons further sword attack on seeing the blood and lodges with an old knight.','came to a fair manor'],
      ['hemison','Bleeds heavily and appears likely to die.','he was likely to die'],
    ],'Tristram leaves the wounded man behind. The unnamed manor host is new and must not be merged with Darras or Pellounes without evidence.'),
  ]},
  {book:9,chapter:42,scenes:[
    scene('Hemison’s varlet finds life remaining','hemison-tristram-pursuit-road',[
      ['hemison-varlet','Unhelms his lord and is asked to support him on the ride home.','took off his helm'],
      ['hemison','Confirms he remains alive but near death and asks to see Morgan.','There is in me life'],
    ],'His fear for his soul does not establish a completed confession or absolution. The varlet’s support is necessary for the return.'),
    scene('Hemison dies on returning to Morgan','morgan-shield-castle',[
      ['hemison-varlet','Brings his wounded lord back with great difficulty.','his varlet brought him to the castle'],
      ['hemison','Dies at the castle.','Sir Hemison fell down dead'],
    ],'This is the explicit physical death event, after the earlier mortal wound and spoken survival.'),
    scene('The burial and the tomb inscription','hemison-tomb',[
      ['morgan','Mourns, orders burial and records Tristram as the killer.','Here lieth Sir Hemison'],
    ],'Hemison’s dead body is stripped to its shirt and entombed. The inscription is a persistent record; he does not become an active speaking cast member.'),
    scene('The host recalls Ector’s visit','tristram-post-hemison-manor',[
      ['tristram','Asks his host about recent adventurous knights.','asked the knight his host'],
      ['post-hemison-manor-host','Reports Ector and a damsel lodging the previous night.','the last night here lodged with me Ector'],
    ],'Ector and the damsel have already left; their reported visit is not a current encounter with Tristram.'),
    scene('The conversation on the knights’ prowess','tristram-post-hemison-manor',[
      ['tristram','Ranks Launcelot and other knights, preferring Gaheris to Gawaine.','I felt Sir Gaheris for the better knight'],
      ['post-hemison-manor-host','Argues that Gawaine is better.','Sir Gawaine is a better knight'],
    ],'The claim of four better knights is followed by five names, including Gaheris; preserve the wording rather than forcing arithmetic or kinship equivalence. All named ranked knights are absent referents.'),
    scene('Tristram conceals his identity from his host','tristram-post-hemison-manor',[
      ['post-hemison-manor-host','Asks why Tristram was omitted from the rankings.','Why name ye not Sir Tristram'],
      ['tristram','Feigns not knowing Tristram, then retires with his host.','I know not Sir Tristram'],
    ],'The denial is deliberate concealment, not literal amnesia after his recovered health.'),
    scene('The arrival at Roche Dure’s five hundred tents','roche-dure-tournament-encampment',[
      ['tristram','Leaves next morning and reaches the tournament castle with five hundred tents.','he saw five hundred tents'],
    ],'Roche Dure and Hard Rock are the source’s linked destination names. Tents do not imply five hundred individually known occupants or a measured map coordinate.'),
  ]},
  {book:9,chapter:43,scenes:[
    scene('The tournament at the Hard Rock','hard-rock-tournament-field',[
      ['tristram','Enters the melee and unhorses many knights.','did marvellous deeds of arms'],
      ['scots-hard-rock-king','Leads the Scottish side against Arthur’s knights.','the King of Scots'],
      ['ireland-tournament-king','Fights alongside the Scots.','the King of Ireland'],
    ],'The Scottish king is not expressly named here; compare Carados conservatively in the final identity pass. No deaths are specified.'),
    scene('Arthur and Guenever see the painted shield','hard-rock-royal-viewing-place',[
      ['arthur','Sees the shield but wonders at its purpose.','he marvelled greatly'],
      ['guenever','Understands the intended accusation and is distressed.','deemed as it was'],
      ['tristram','Continues appearing before Arthur with the shield.','ever he was afore King Arthur'],
    ],'The field rider and royal observers have distinct positions. Arthur’s uncertainty differs from Guenever’s understanding.'),
    scene('Morgan’s messenger declares the warning','hard-rock-arthur-chamber',[
      ['morgan-shield-warning-damsel','Publicly tells Arthur the shield warns of his and his queen’s dishonour.','this shield was ordained for you'],
      ['arthur','Hears the warning in the chamber.','spake openly unto King Arthur'],
    ],'Morgan is the absent sender. The messenger does not name Launcelot aloud in this quoted warning.'),
    scene('The messenger disappears','hard-rock-arthur-chamber',[
      ['morgan-shield-warning-damsel','Slips away without a known destination.','pyked her away privily'],
      ['arthur','Is angry and asks unsuccessfully where she came from.','sad and wroth'],
    ],'Unknown departure is not death, magical disappearance or proof of a specific hidden passage.'),
    scene('Guenever confides her fear to Ector','hard-rock-guenever-ector-conversation',[
      ['guenever','Names Morgan’s attack on herself and Launcelot and fears destruction.','in despite of me and of Sir Launcelot'],
      ['ector-de-maris','Receives the queen’s private complaint.','called to her Sir Ector de Maris'],
    ],'Ector learns her interpretation. Arthur is not established as hearing this private exchange; Launcelot is absent from it.'),
    scene('Arthur believes Tristram still in Brittany','hard-rock-royal-viewing-place',[
      ['arthur','Watches the shield bearer while accepting stale news that Tristram is in Brittany.','in Petit Britain with Isoud la Blanche Mains'],
      ['tristram','Continues extraordinary combat before the king.','did so marvellous deeds of arms'],
      ['guenever','Sees Arthur’s scrutiny and grows afraid.','that made her sore afeard'],
    ],'Arthur’s belief is false, based on the failed search. White Hands is an absent reported companion; do not transport her to the tournament.'),
    scene('The opposing kings begin to withdraw','hard-rock-tournament-field',[
      ['tristram','Overwhelms opposing knights.','smote down knights wonderly'],
      ['scots-hard-rock-king','Begins withdrawing with his ally.','the king of Scots'],
      ['ireland-tournament-king','Withdraws from the melee.','the king of Ireland began to withdraw'],
    ],'Withdrawal is tactical defeat, not death or abdication.'),
    scene('Arthur and Uwaine confront the shield bearer','hard-rock-shield-inquiry',[
      ['arthur','Arms with Uwaine and demands the shield’s origin.','required him to tell them where he had that shield'],
      ['uwaine-morgan-son','Arms at Arthur’s command and joins the inquiry.','Sir Uwaine Le Blanche Mains'],
      ['tristram','Says Morgan gave him the shield.','I had it of Queen Morgan le Fay'],
    ],'Uwaine’s alternate name matches IX.37. Tristram gives the shield’s provenance, not yet his personal name; the encounter continues into Book X.'),
    scene('The conclusion of the first Tristram book','narrative-commentary',[],
      'Retained source colophon closes the first Tristram book and announces the second. It does not advance the in-world scene or move any participants.'),
  ]},
]
