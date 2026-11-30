const scene=(title,place,cast,findings,mode='direct')=>[title,cast.map(([id,status,evidence])=>[id,status,place,evidence]),findings,mode]
export const presenceBookNineteen=[
  {book:19,chapter:1,scenes:[
    scene('Guenever orders the green-clad Maying party','guenever-westminster-maying-plan',[
      ['guenever','Plans an early Maying ride with ten ladies, mounted knights, squires and yeomen all in green.','ye all be clothed in green'],
    ],'Instructions precede the ride. Ten knights each have a squire and two yeomen, with ten ladies riding behind them; do not discard attendants because only knights receive names.'),
    scene('The ten knights assemble','guenever-maying-ten-knights-roster',[
      ['kay','Readies himself as seneschal.','Sir Kay le Seneschal'],
      ['agravaine','Joins the green-clad party.','Sir Agravaine'],
      ['brandiles','Prepares for the Maying ride.','Sir Brandiles'],
      ['sagramore','Is listed among the ten.','Sir Sagramore le Desirous'],
      ['dodinas','Is named as a Maying escort.','Sir Dodinas le Savage'],
      ['ozanna','Joins under the Cure Hardy title.','Sir Ozanna le Cure Hardy'],
      ['ladinas-forest-savage','Is named separately from Dodinas.','Sir Ladinas of the Forest Savage'],
      ['persant','Prepares as Persant of Inde.','Sir Persant of Inde'],
      ['ironside','Is explicitly linked to the Red Launds identity.','Knight of the Red Launds'],
      ['pelleas','Completes the roster as the lover.','Sir Pelleas, the lover'],
    ],'These ten are explicit participants, distinct from the 24 earlier diners. The queen, ten ladies and subordinate attendants accompany them at departure.'),
    scene('The morning ride beside Westminster','guenever-maying-westminster-woods-meadows',[
      ['guenever','Rides next morning intending return to Arthur by ten.','by ten of the clock'],
    ],'All named escorts and attendants continue in the Maying party. The planned return time is not achieved arrival; Arthur is an absent intended destination.'),
    scene('Meliagrance’s castle and longstanding desire described','meliagrance-castle-desire-background',[
      ['meliagrance','Is described as Bagdemagus’s son with an Arthur-granted castle within seven miles of Westminster.','within seven mile'],
    ],'His longstanding desire and plans for abduction are his motives, not Guenever’s consent. Bagdemagus is a father reference, not a living presence; Launcelot’s absence emboldens him.'),
    scene('The history of the Queen’s Knights explained','narrative-commentary',[],
      'The narrator explains plain white shields, rising reputation and Pentecost replacement of dead fellows. This historical institutional summary does not re-equip the current green-clad riders or instantly admit a named candidate.','commentary'),
    scene('Meliagrance prepares the abduction','meliagrance-maying-ambush-preparation',[
      ['meliagrance','Assembles twenty men-at-arms and a hundred archers after spying on the unarmoured party.','a twenty men of arms and an hundred archers'],
    ],'The next chapter’s eight-score force differs from this 120 total. Preserve the source counts without inventing forty reinforcements.'),
  ]},
  {book:19,chapter:2,scenes:[
    scene('Meliagrance confronts the flower-covered Maying party','meliagrance-guenever-maying-wood-ambush',[
      ['meliagrance','Emerges from a wood with eight-score armed men and orders the party to stop.','an eight score men'],
      ['guenever','Is intercepted with her flower-covered companions.','all were bedashed with herbs'],
    ],'The 160 count is retained beside the prior preparation count. Launcelot is not present.'),
    scene('Guenever condemns the attempted abduction','guenever-meliagrance-abduction-refusal',[
      ['guenever','Condemns the treachery and says she would rather die than be dishonoured.','Traitor knight'],
      ['meliagrance','Admits longstanding desire and intends to seize the advantage.','I will take you as I find you'],
    ],'Her desperate statement is not an actual self-injury. His desire does not constitute mutual love or permission.'),
    scene('The unarmoured knights refuse dishonour','ten-maying-knights-unarmoured-refusal',[],
      'All ten escorts speak together, noting they are unarmoured, and refuse the queen’s dishonour despite the ambush. Meliagrance challenges them to defend her; no injuries yet occur in this cut.'),
    scene('The attack and the first six wounded knights','maying-ambush-six-knights-wounded',[
      ['kay','Is struck down with a grave wound.','Sir Kay'],
      ['sagramore','Falls wounded in the first group.','Sir Sagramore'],
      ['agravaine','Is overcome with the other five.','Sir Agravaine'],
      ['dodinas','Receives severe wounds and falls.','Sir Dodinas'],
      ['ladinas-forest-savage','Is one of the six brought down.','Sir Ladinas'],
      ['ozanna','Falls in the same wounded group.','Sir Ozanna'],
    ],'The ten parry the initial spears, then six are wounded in sword combat. No one among the six is explicitly killed.'),
    scene('The remaining four defend the queen','maying-ambush-four-defenders-wounded',[
      ['brandiles','Fights on wounded among the final four.','Sir Brandiles'],
      ['persant','Continues the defence despite wounds.','Sir Persant'],
      ['ironside','Resists with the remaining escorts.','Sir Ironside'],
      ['pelleas','Fights long before being overcome.','Sir Pelleas'],
    ],'The ten collectively kill forty attackers before defeat. Do not assign all forty to one knight or infer that the ten defenders die.'),
    scene('Guenever offers surrender to save their lives','guenever-meliagrance-life-saving-surrender-offer',[
      ['guenever','Offers to go only if all ten survive without further harm and accompany her.','Slay not my noble knights'],
    ],'Her surrender is compelled by threat to lives, not agreement to romance or sexual contact. The threat of self-harm is speech, not an enacted wound.'),
    scene('The terms of captivity accepted','meliagrance-guenever-captivity-terms',[
      ['meliagrance','Agrees to bring the wounded knights with her into his castle.','they shall be led with you'],
    ],'Captivity is agreed under coercion, but travel is not completed in this cut.'),
    scene('The queen orders the fighting to cease','guenever-pelleas-defenders-fighting-ceases',[
      ['guenever','Asks the final four to stop so they remain together.','leave their fighting'],
      ['pelleas','Agrees to follow her decision.','we will do as ye do'],
    ],'Brandiles, Persant and Ironside share the cessation; the earlier six remain wounded. Pelleas’s extraordinary blows do not make him physically invulnerable.'),
  ]},
  {book:19,chapter:3,scenes:[
    scene('The wounded knights mounted and the party forbidden to leave','meliagrance-guenever-wounded-mounted-captivity',[
      ['guenever','Has the wounded placed across or upright on horses.','by the queen’s commandment'],
      ['meliagrance','Forbids anyone to leave because he fears warning Launcelot.','none of all her fellowship should depart'],
    ],'All ten are alive but wounded and under guard. Severe injuries require individual follow-through; mounting does not cure them.'),
    scene('The ring entrusted to the chamber child','guenever-maying-ring-messenger-commission',[
      ['guenever','Secretly entrusts her ring and rescue plea to a fast-mounted chamber child.','bear this ring'],
      ['guenever-meliagrance-ring-messenger','Receives the token and instructions to find Launcelot.','a child of her chamber'],
    ],'The messenger is distinct from the hermitage child and the ordinary squires. Actual delivery has not occurred yet.'),
    scene('The messenger escapes the pursuit','guenever-ring-messenger-mounted-escape',[
      ['guenever-meliagrance-ring-messenger','Seizes his chance and outruns pursuers shooting after him.','the child went suddenly'],
      ['meliagrance','Recognizes the escape as a warning to Launcelot.','to warn Sir Launcelot'],
    ],'No arrow hit is narrated. The child survives with the ring and message.'),
    scene('Meliagrance takes the captives to his castle','meliagrance-guenever-castle-captive-route',[
      ['meliagrance','Threatens to block Launcelot and hastens the captives to his castle.','to his castle'],
      ['guenever','Travels unwillingly with the guarded fellowship.','he rode with her'],
    ],'The ten knights and ladies remain her protected captive company. The escaped child follows a separate route to Westminster.'),
    scene('The thirty archers ordered to kill Launcelot’s horse','meliagrance-thirty-archers-white-horse-ambush',[
      ['meliagrance','Posts thirty archers with orders to kill the white horse but avoid attacking the rider.','to the number of thirty'],
    ],'A tactical order, not yet the horse’s actual death. Launcelot is predicted to approach; he is not physically at the ambush now.'),
    scene('The queen keeps her companions in sight','guenever-ten-knights-ladies-castle-captivity',[
      ['guenever','Keeps all ten wounded knights and her ladies in her presence at the castle.','always they were in her presence'],
      ['meliagrance','Avoids further coercive mastery because he fears Launcelot’s warning.','durst make no masteries'],
    ],'The text explicitly preserves the captive collective rather than isolating the queen. Her later room arrangements must be read before assigning endpoints.'),
    scene('The message and ring delivered at Westminster','launcelot-guenever-messenger-westminster-delivery',[
      ['guenever-meliagrance-ring-messenger','Finds Launcelot and delivers the ring and message.','delivered him the queen’s ring'],
      ['launcelot','Hears the rescue plea and resolves not to fail.','unless that I may rescue'],
    ],'Actual ring custody now passes to Launcelot. The queen remains a captive elsewhere.'),
    scene('Launcelot arms while hearing the knights’ defence','launcelot-westminster-rescue-arming-account',[
      ['launcelot','Calls for armour while hearing the combat account and regrets his absence.','he asked his armour'],
      ['guenever-meliagrance-ring-messenger','Describes the ten knights’ valour and the queen’s surrender terms.','ever the child told'],
    ],'Reported defender feats do not move those wounded men to Westminster or prove fresh fighting now.'),
    scene('The child sent to summon Lavaine','launcelot-ring-messenger-lavaine-follow-order',[
      ['launcelot','Mounts and sends the child to urge Lavaine to follow to Meliagrance’s castle.','to warn Sir Lavaine'],
      ['guenever-meliagrance-ring-messenger','Receives the second message commission.','the child of the queen’s chamber'],
    ],'Lavaine is not yet physically present or proved to have received the message. Launcelot’s threatened vengeance remains future.'),
  ]},
  {book:19,chapter:4,scenes:[
    scene('The Thames crossing to Lambeth and pursuit of the captives','launcelot-westminster-lambeth-thames-crossing',[
      ['launcelot','Makes his horse swim Thames from Westminster Bridge to Lambeth and reaches the fight site.','swim over Thames unto Lambeth'],
    ],'The explicit swim is not a bridge crossing. No route coordinates beyond named banks are inferred.'),
    scene('The archers block the woodland way','launcelot-thirty-archers-narrow-wood-way',[
      ['launcelot','Challenges the thirty archers who bar his pursuit and threaten his horse.','leave my right way'],
    ],'The archers are the ordered ambush collective. Their threat has not yet become an actual wound to the horse.'),
    scene('The horse struck with arrows and Launcelot dismounts','launcelot-white-horse-arrow-attack',[
      ['launcelot','Dismounts after many arrows strike his horse and cannot reach the archers across ditches and hedges.','he might not meddle'],
    ],'The horse is mortally wounded but later follows the cart alive, so do not mark it dead at this first shooting.'),
    scene('Launcelot struggles on foot with his equipment','launcelot-burdened-foot-pursuit',[
      ['launcelot','Continues on foot carrying armour, shield and spear rather than abandon them.','full loath he was for to leave'],
    ],'Equipment stays with him despite its burden. No unreported replacement horse is acquired.'),
    scene('The request for a ride in Meliagrance’s wood cart','launcelot-first-wood-carter-refused-ride',[
      ['launcelot','Offers payment for a cart ride to the castle within two miles.','what shall I give thee'],
      ['meliagrance-first-wood-carter','Refuses because he is fetching wood for Meliagrance.','Thou shalt not go with me'],
    ],'The cart is a work vehicle, not an execution cart. A second carter is identified next; no payment is made.'),
    scene('The first carter killed and the second threatened','launcelot-wood-carter-killing-second-coerced',[
      ['launcelot','Kills the refusing carter with a blow and commands the surviving one to drive.','stark dead'],
      ['meliagrance-second-wood-carter','Begs for life and agrees to carry him.','save my life'],
    ],'The first carter is actually killed. Do not soften this into an unhorsing or portray the second man’s service as freely offered.'),
    scene('The cart approaches with the dying horse following','launcelot-cart-dying-horse-castle-approach',[
      ['meliagrance-second-wood-carter','Drives the cart rapidly toward the castle.','the carter drove'],
    ],'Launcelot rides standing in the cart. His horse follows with more than forty arrows; it is still moving alive, despite the chapter’s summary heading calling it slain.'),
    scene('The queen recognizes Launcelot from the window','guenever-lady-bay-window-cart-recognition',[
      ['guenever','Recognizes Launcelot by his shield from a bay window.','by his shield'],
      ['guenever-cart-hanging-comparison-lady','Points out the armed cart passenger and supposes he goes to hanging.','I suppose he rideth unto hanging'],
    ],'Other ladies watch with them. The horse’s exposed entrails confirm mortal injury but no exact death moment; the lady’s execution supposition is false.'),
    scene('Guenever defends Launcelot against the hanging comparison','guenever-bay-window-cart-defence',[
      ['guenever','Rebukes the comparison and prays for his safety.','It was foul mouthed'],
    ],'The lady remains the addressee. No hanging is planned or enacted.'),
    scene('Launcelot challenges Meliagrance and kills the porter','launcelot-meliagrance-castle-gate-porter-killing',[
      ['launcelot','Dismounts from the cart, challenges the captor, forces the gate and kills the porter with a gauntlet blow.','his neck brast in sunder'],
    ],'A second actual killing, distinct from the first carter. Meliagrance hears from elsewhere; the porter is not merely knocked unconscious.'),
  ]},
  {book:19,chapter:5,scenes:[
    scene('Meliagrance begs the queen for mercy','meliagrance-guenever-castle-mercy-plea',[
      ['meliagrance','Runs to the queen, kneels and offers complete submission.','fell upon his knee'],
      ['guenever','Says she expected a knight to avenge her even without Arthur knowing.','my lord Arthur wist not'],
    ],'Launcelot remains in the courtyard, not physically participating in this exchange.'),
    scene('The terms for peace and next-day release','meliagrance-guenever-overnight-peace-terms',[
      ['meliagrance','Requests the queen restrain Launcelot and promises lodging then release tomorrow.','until to-morn'],
      ['guenever','Accepts settlement to reduce war and public scandal.','better is peace'],
    ],'Acceptance under the circumstances is not affection for the abductor. The party is not yet back at Westminster.'),
    scene('Guenever meets the angry Launcelot in the inner court','guenever-launcelot-inner-court-rescue-reunion',[
      ['guenever','Comes down with her ladies to the waiting rescuer.','in the inner court'],
      ['launcelot','Still challenges Meliagrance and grieves more at the insult than losing the horse.','the killing of a mare’s son'],
    ],'His wording treats the horse as killed in outcome, while the prior approach showed it dying. The captor is not standing in the threatened duel.'),
    scene('The queen asks Launcelot to accept her settlement','guenever-launcelot-peace-acceptance',[
      ['guenever','Explains the settlement was for peace and reputation, not love of Meliagrance.','never unto him for favour nor love'],
      ['launcelot','Reluctantly accepts her authority despite wishing revenge.','so ye be pleased I care not'],
    ],'No duel with the captor occurs at this point. His conditional threat to chill the heart is not actual killing.'),
    scene('Launcelot unarmed in the queen’s chamber','guenever-launcelot-chamber-unarming',[
      ['guenever','Takes his bare hand and leads him to her chamber to be unarmed.','by the bare hand'],
      ['launcelot','Has removed a gauntlet and follows for unarming.','put off his gauntlet'],
    ],'The later hand wound has not occurred yet; touching his bare hand now does not cause the later blood evidence.'),
    scene('The wounded knights and rescuer exchange accounts','launcelot-ten-wounded-knights-chamber-reunion',[
      ['launcelot','Visits the ten wounded men, mourns their injuries and explains his ambush and cart ride.','where were the ten knights'],
    ],'All ten remain physically present alive and wounded, under the queen’s protection. They desire revenge but accept peace for her sake; final roster must retain each named escort.'),
    scene('The later cart-knight nickname explained','narrative-commentary',[],
      'The narrator gives the later Chevaler du Chariot nickname and mentions unrecorded adventures before returning to this tale. Do not invent those exploits or move the current night forward by many days.','commentary'),
    scene('The secret window meeting arranged','launcelot-guenever-garden-window-night-plan',[
      ['launcelot','Arranges to meet the queen at a garden-facing barred window after all sleep.','barred with iron'],
      ['guenever','Shares the private appointment.','made a promise with the queen'],
    ],'The future secret visit is not yet a completed sexual encounter or actual breach of the bars.'),
    scene('Lavaine arrives and reports the horse dead','lavaine-launcelot-castle-arrival-horse-death-report',[
      ['lavaine','Arrives demanding Launcelot and reports finding the arrow-slain horse.','your horse that was slain with arrows'],
      ['launcelot','Defers discussing revenge for the animal.','speak ye of other matters'],
    ],'The horse’s death is now confirmed by report after its last living movement. Lavaine’s arrival fulfils the follow-up message request.'),
  ]},
  {book:19,chapter:6,scenes:[
    scene('The wounded knights treated and lodged beside Guenever’s chamber','guenever-ten-wounded-knights-adjacent-beds',[
      ['guenever','Keeps the ten treated knights in nearby draughts where she can watch their needs.','within draughts by her chamber'],
    ],'Salves are applied and all feast, but no complete healing is stated. Adjacent beds and pillows are not the queen’s own bed, crucial to the later false allegation.'),
    scene('Lavaine told of the visit and his escort refused','launcelot-lavaine-assigned-chamber-night-plan',[
      ['launcelot','Tells Lavaine of his intended visit but insists on going alone.','I will have nobody with me'],
      ['lavaine','Offers escort because he fears treachery.','let me go with you'],
    ],'Lavaine knows the visit’s purpose but does not accompany him through the garden.'),
    scene('The ladder carried through the garden','launcelot-guenever-garden-ladder-window',[
      ['launcelot','Takes his sword, retrieves a ladder and carries it to the window.','bare it through the garden'],
      ['guenever','Is ready at the window to meet him.','ready to meet him'],
    ],'The ladder is a real access object. No servant carries it, and the sword remains with him.'),
    scene('The lovers agree he should enter','launcelot-guenever-window-mutual-entry-wish',[
      ['launcelot','Asks whether she truly wants him inside.','with your heart'],
      ['guenever','Explicitly affirms the desire.','Yea, truly'],
    ],'Consent to his entry is mutual, unlike Meliagrance’s coercive abduction. The barred opening still blocks passage.'),
    scene('The window bars removed and Launcelot’s hand cut','launcelot-guenever-window-bars-hand-wound',[
      ['launcelot','Wrenches bars from the stone, cuts his hand to bone and enters.','cut the brawn of his hands'],
      ['guenever','Urges quiet because the wounded knights lie close by.','my wounded knights lie here fast by'],
    ],'The text shifts plural hands to singular hurt hand later; side is unspecified. The window bars, not any of the ten knights’ wounds, cause the bed blood.'),
    scene('The night together and the dawn departure','launcelot-guenever-night-bed-dawn-departure',[
      ['launcelot','Goes to bed with the queen, remains awake and leaves at dawn through the repaired-as-possible window.','put it together as well as he might'],
      ['guenever','Shares the night with Launcelot.','bed with the queen'],
    ],'The affair is directly narrated; the later defence must preserve the narrower false allegation against the ten. The bars are imperfectly replaced, not magically made untouched.'),
    scene('Lavaine dresses and conceals the hand wound','lavaine-launcelot-hand-bandage-glove',[
      ['launcelot','In his own chamber tells Lavaine of the injury.','told Sir Lavaine how he was hurt'],
      ['lavaine','Dresses and staunches the hand then covers it with a glove.','put upon it a glove'],
    ],'The queen sleeps separately until nine. The glove conceals a real wound, not proof it is healed.'),
    scene('Meliagrance discovers blood on the bed','meliagrance-guenever-bloodstained-bed-discovery',[
      ['meliagrance','Enters among the dressed ladies, opens the bed curtain and sees blood.','opened the curtain'],
      ['guenever','Is still in bed when confronted.','she lay'],
    ],'The narrator identifies the blood as Launcelot’s. Meliagrance infers one of the nearby wounded escorts, a different and false claim.'),
    scene('The accusation against the queen and her wounded knights','meliagrance-guenever-wounded-knight-accusation',[
      ['meliagrance','Accuses her of sleeping with one of the ten and threatens appeal before Arthur.','a wounded knight this night hath lain by you'],
      ['guenever','Denies that allegation and invokes the ten as witnesses.','That is false'],
    ],'Her denial concerns the nearby escorts, not a narrator’s denial of the actual Launcelot affair. The accuser seeks to cover his own treason.'),
    scene('The ten knights deny the allegation','ten-wounded-knights-meliagrance-denial',[],
      'All ten deny the charge and offer combat when healed. Their embarrassment at visible blood is not admission; Meliagrance does not accept their challenge and relishes leverage over the queen.'),
    scene('Launcelot arrives amid the dispute','launcelot-guenever-meliagrance-chamber-dispute-arrival',[
      ['launcelot','Comes because of the uproar and finds the assembled dispute.','came in Sir Launcelot'],
    ],'He arrives from his assigned room after the accusation, with his hand dressed and gloved. He was absent from the initial discovery conversation.'),
  ]},
  {book:19,chapter:7,scenes:[
    scene('Launcelot condemns the invasion of the queen’s bed','launcelot-meliagrance-queen-bed-curtain-rebuke',[
      ['meliagrance','Shows the bloodied bed and explains his discovery.','showed them the queen’s bed'],
      ['launcelot','Rebukes opening the bed curtains without the queen’s permission.','touch a queen’s bed'],
    ],'Queen, ladies and wounded men remain the chamber audience. Arthur is an absent comparison in Launcelot’s argument.'),
    scene('Meliagrance renews the charge','meliagrance-launcelot-specific-charge-renewal',[
      ['meliagrance','Repeats that one of her wounded knights lay with her and warns against wrongful combat.','one of her wounded knights'],
      ['launcelot','Warns the charge can be answered by combat.','it will be taken at your hands'],
    ],'The accusation remains specifically against the ten, not a correctly identified accusation against Launcelot.'),
    scene('Launcelot denies the specific charge against the ten','launcelot-ten-knights-specific-denial',[
      ['launcelot','Explicitly denies that any of these ten wounded knights lay with the queen.','none of these ten wounded knights'],
    ],'This narrow statement is true despite his own affair. Do not summarize it as proof that no adultery occurred.'),
    scene('The sealed challenge set for eight days hence','launcelot-meliagrance-gloves-signets-combat-date',[
      ['meliagrance','Offers the challenge glove and sets the eighth-day Westminster battle.','This day eight days'],
      ['launcelot','Accepts the glove and appointed day.','I receive your glove'],
    ],'Sealed tokens are entrusted to the ten knights. This establishes challenge custody and schedule, not the combat’s outcome.'),
    scene('Meliagrance requests freedom from treachery','meliagrance-launcelot-no-treason-request',[
      ['meliagrance','Requests no treachery before their duel.','await me with no treason'],
      ['launcelot','Professes his avoidance of treachery and treacherous company.','I fared never with no treason'],
    ],'The irony is source-grounded: Meliagrance next sets a trap. Launcelot’s self-description does not erase his secret affair or other morally complex acts.'),
    scene('The invitation to inspect the castle','meliagrance-launcelot-castle-tour',[
      ['meliagrance','Offers dinner, departure afterward and a tour of the castle.','see the eftures'],
      ['launcelot','Accepts and walks from room to room without suspicion.','from chamber to chamber'],
    ],'The queen and wounded party are not said to follow this private tour.'),
    scene('The trap drops Launcelot into the cave','launcelot-meliagrance-rolling-trap-cave',[
      ['launcelot','Steps on a rolling trap board and falls over ten fathoms into a straw-filled cave.','more than ten fathom'],
      ['meliagrance','Leaves and pretends ignorance of his whereabouts.','as that he nist'],
    ],'Actual imprisonment begins. The deep fall causes pain but no named broken bones or confirmed death; the straw is explicitly present.'),
    scene('The missing horse used to stage a departure','meliagrance-lavaine-horse-staged-disappearance',[
      ['meliagrance','Has Lavaine’s horse hidden to make Launcelot appear to have ridden away.','put away a-side Sir Lavaine’s horse'],
      ['guenever','Mistakenly supposes Launcelot has left as he often does.','the queen and many of them deemed'],
    ],'Launcelot is still trapped, not riding the concealed horse. Lavaine’s mount has a distinct custody change from the earlier dead rescue horse.'),
    scene('Lavaine takes the wounded party to Westminster in litters','lavaine-guenever-ten-knights-litters-return',[
      ['lavaine','Arranges litters and escorts the whole captive party back to Westminster.','ordained litters'],
      ['guenever','Returns with her knights, ladies and attendants.','with the queen and them all'],
    ],'The ten remain wounded and report the challenge to Arthur. No instant healing or abandonment of the injured occurs; Launcelot is not in the returning party.'),
    scene('Arthur hears the challenge and questions Launcelot’s absence','arthur-westminster-missing-launcelot-inquiry',[
      ['arthur','Asks where Launcelot is and allows for a treacherous trap.','but if he be trapped'],
    ],'The witnesses do not know and wrongly infer an adventure on Lavaine’s horse. Arthur’s printed but if construction is conditional; no direct knowledge of the cave is acquired.'),
  ]},
  {book:19,chapter:8,scenes:[
    scene('Launcelot refuses his prison keeper’s demands','launcelot-cave-food-bearing-keeper-demands',[
      ['launcelot','Remains imprisoned in pain and repeatedly refuses sexual demands.','ever the noble knight'],
      ['launcelot-cave-release-lady','Brings daily food and drink and seeks sex with the prisoner.','brought him his meat'],
    ],'The lady controls access and release; her request is coercive, not a freely negotiated romantic courtship.'),
    scene('The threat to Guenever used to pressure him','cave-release-lady-queen-death-coercion',[
      ['launcelot-cave-release-lady','Uses the threatened burning and her control of escape to pressure him.','but if ye have my help'],
    ],'Her predicted death is not actual burning. Guenever remains elsewhere under the trial procedure.'),
    scene('Launcelot trusts his absence will be understood','launcelot-cave-refusal-absence-explanation',[
      ['launcelot','Insists others will infer death, illness or prison and another champion may defend the queen.','dead, sick, outher in prison'],
    ],'The three possibilities are an explanation of absent attendance, not three actual states. He is specifically alive and imprisoned.'),
    scene('Launcelot accepts distress rather than submit','launcelot-cave-distress-accepted',[
      ['launcelot-cave-release-lady','Threatens shame and destruction.','destroyed for ever'],
      ['launcelot','Refuses submission and accepts distress.','whatsoever it be'],
    ],'No sexual contact occurs in this refusal.'),
    scene('The reduced demand for a kiss on battle day','launcelot-cave-battle-day-kiss-bargain',[
      ['launcelot-cave-release-lady','Offers release, armour and a horse in exchange for one kiss on the appointed day.','the same day that the battle should be'],
      ['launcelot','Agrees only to the kiss, believing it no dishonour.','As for to kiss you'],
    ],'The demand has narrowed; it does not imply acceptance of the earlier sexual demand.'),
    scene('The release and access to his armour','launcelot-cave-kiss-release-armour',[
      ['launcelot','Gives the agreed kiss and is released.','he kissed her'],
      ['launcelot-cave-release-lady','Brings him out to his armour.','brought him to his armour'],
    ],'Actual liberation and equipment access occur now. The mechanism of the cave exit is unspecified; do not invent a ladder or hidden stair.'),
    scene('The new white courser chosen','launcelot-meliagrance-stable-white-courser',[
      ['launcelot','Arms, selects a white horse from twelve and orders it saddled.','a white courser'],
      ['launcelot-cave-release-lady','Leads him to the stable and offers the choice.','bad him choose the best'],
    ],'Unnamed keepers saddle the new mount. It is distinct from the arrow-slain white horse and the hidden Lavaine mount.'),
    scene('Launcelot departs equipped and promises service','launcelot-release-lady-castle-departure',[
      ['launcelot','Leaves with spear, sword and horse and promises future help if possible.','I shall do you service'],
    ],'The conditional gratitude pledge is not sexual consent or an already performed later rescue.'),
  ]},
  {book:19,chapter:9,scenes:[
    scene('Meliagrance demands judgment while Guenever faces the fire','meliagrance-arthur-guenever-westminster-fire',[
      ['guenever','Is brought to the prepared execution fire awaiting a champion.','brought to a fire'],
      ['meliagrance','Demands judgment believing the trapped opponent cannot arrive.','cried upon King Arthur'],
      ['arthur','Is abashed with the court at the threatened default.','the king and all the court'],
    ],'Launcelot is separately galloping toward them. Guenever has not been burned; the captor’s confidence is outdated.'),
    scene('Lavaine offers to fight in Launcelot’s place','lavaine-arthur-westminster-substitute-offer',[
      ['lavaine','Explains likely incapacity and requests leave to defend queen and master.','give me license'],
      ['arthur','Affirms the ten wounded witnesses deny the charge.','spoken with all the ten wounded knights'],
    ],'The king reports prior interviews; all ten need not be on the field now. Their inability to fight persists.'),
    scene('Lavaine prepares and Launcelot arrives at the last moment','lavaine-launcelot-arthur-westminster-last-moment-arrival',[
      ['arthur','Authorizes Lavaine then halts proceedings at Launcelot’s arrival.','Ho! and Abide'],
      ['lavaine','Arms and rides to the lists to perform the defence.','Sir Lavaine armed and horsed'],
      ['launcelot','Arrives mounted just before the heraldic release.','came in Sir Launcelot'],
    ],'Lavaine does not actually fight this duel; Launcelot’s timely arrival prevents substitution.'),
    scene('The imprisonment exposed before the court','launcelot-arthur-guenever-imprisonment-disclosure',[
      ['launcelot','Mounted before Arthur publicly explains Meliagrance’s treachery.','told openly'],
      ['guenever','Is brought from the fire to sit with Arthur trusting her champion.','set by the king'],
    ],'The court’s knowledge of the trap begins now. Meliagrance’s shame does not itself execute him.'),
    scene('Launcelot unhorses Meliagrance and fights on foot','launcelot-meliagrance-westminster-duel',[
      ['launcelot','Unhorses Meliagrance, dismounts and later knocks him down by a helm blow.','bare him down quite'],
      ['meliagrance','Rises for foot combat before falling again.','many great strokes'],
    ],'The initial falls are nonfatal and followed by an actual surrender request.'),
    scene('Meliagrance yields and asks for mercy','meliagrance-launcelot-westminster-surrender',[
      ['meliagrance','Yields as overcome and places his life in Arthur’s and Launcelot’s hands.','I yield me as overcome'],
    ],'He is alive and surrendered here; the later renewed fight must not erase this surrender.'),
    scene('Guenever signals that Meliagrance should die','guenever-launcelot-meliagrance-death-signal',[
      ['guenever','Signals with her head that she wants Meliagrance dead.','the queen wagged her head'],
      ['launcelot','Understands the signal and demands renewed fighting.','rise for shame'],
      ['meliagrance','Refuses to rise without acceptance of his surrender.','I will never arise'],
    ],'This is an actual desired outcome and pressure to resume combat, not a formal spoken judgment by Arthur or death yet.'),
    scene('Launcelot offers to fight partly unarmoured and bound','launcelot-meliagrance-arthur-handicap-offer',[
      ['launcelot','Offers bare head and left side with left hand bound.','let bind my left hand'],
      ['meliagrance','Accepts the handicap and calls Arthur to witness it.','I will take it'],
      ['arthur','Asks Launcelot to confirm the offer.','will ye abide by your proffer'],
    ],'Acceptance creates a renewed duel after surrender. The left side is explicit and not inferred from the earlier hand wound’s unspecified side.'),
    scene('Launcelot’s head and left side unarmed and left arm bound','launcelot-westminster-left-arm-bound-unarming',[
      ['launcelot','Is unarmed on head, left arm and side, with left arm tied behind and no shield.','without shield'],
    ],'Lists officials carry out the handicap. The constraint is temporary; no amputation or permanent disability occurs.'),
    scene('The renewed attack and Meliagrance’s death','launcelot-meliagrance-westminster-fatal-head-stroke',[
      ['meliagrance','Attacks the exposed head after accepting the renewed contest.','his sword all on high'],
      ['launcelot','Evades, parries right-handed and cleaves his opponent’s head.','carved the head in two parts'],
    ],'This is the explicit fatal stroke after renewed combat. Meliagrance’s body is removed from the field; the ten escorts survive him.'),
    scene('The burial permitted and Launcelot honoured','meliagrance-burial-launcelot-court-honour',[
      ['arthur','Permits burial after the fellowship’s request.','suffered him to be interred'],
      ['launcelot','Receives increased honour from king and queen.','more he was cherished'],
      ['guenever','Joins the royal favour toward her defender.','the king and the queen'],
    ],'The memorial records killer and cause. Exact burial place is unspecified; honour does not erase the source’s surrender and handicap sequence.'),
  ]},
  {book:19,chapter:10,scenes:[
    scene('Urre of Hungary’s adventurous life recalled','narrative-commentary',[],
      'Urre’s reputation and pursuit of feats are introduced as background. Hungary is his origin, not a new present endpoint for Arthur’s court.','commentary'),
    scene('The fatal duel with Alphegus and Urre’s seven wounds recalled','narrative-commentary',[],
      'In the past Spanish tournament Urre killed Alphegus after receiving seven wounds: three head, three body and one left hand, clarified by the later cure. The slain Alphegus is distinct from living Urre.','commentary'),
    scene('The enchantment preventing healing recounted','narrative-commentary',[],
      'Alphegus’s unnamed sorceress mother imposed recurring festering and bleeding until the best knight examined Urre. She is not Urre’s mother and does not arrive at Carlisle.','commentary'),
    scene('Urre’s family and seven-year search introduced','urre-family-seven-year-litter-search',[
      ['urre','Is carried wounded in a two-palfrey horse litter across countries.','put him therein'],
      ['urre-mother','Organizes and conducts the seven-year search.','she led him so seven year'],
      ['felelolie','Travels as Urre’s sister.','whose name was Felelolie'],
      ['urre-family-horse-page','Accompanies them to care for the horses.','a page with him'],
    ],'A long retrospective route summary with the living travelling party, not a single invented journey map. The two palfreys bear the litter.'),
    scene('The arrival near Pentecost at Carlisle','urre-family-carlisle-pentecost-arrival',[
      ['urre-mother','Reaches Arthur’s Carlisle court near Pentecost and announces the purpose.','holden at Carlisle'],
    ],'Urre, Felelolie and page travel with her. The court location explicitly changes from Westminster to Carlisle; no exact intermediate itinerary is supplied.'),
    scene('Urre’s mother explains the wounds and enchantment','arthur-urre-mother-carlisle-account',[
      ['arthur','Summons the mother and asks why she brought the patient.','let call that lady'],
      ['urre-mother','Reports the seven-year suffering and the Spanish mother’s enchantment.','of all this seven year'],
    ],'The phrase his mother within the account refers contextually to Alphegus’s mother, not a self-confession that Urre’s mother cursed her son.'),
    scene('Arthur welcomes Urre and promises the court’s help','arthur-urre-family-carlisle-healing-offer',[
      ['arthur','Welcomes them and promises to try first to encourage all nobles present.','I myself will essay'],
      ['urre-mother','Names her son Urre of the Mount.','Sir Urre of the Mount'],
      ['felelolie','Is addressed as Urre’s sister during the king’s explanation.','unto Urre’s sister'],
    ],'The king’s final your son phrasing has an addressee inconsistency after sister. Preserve it without making Felelolie Urre’s mother.'),
    scene('The knights summoned to Carlisle meadow','arthur-carlisle-meadow-hundred-ten-summons',[
      ['arthur','Summons the nobles and 110 present Round Table knights to the meadow.','an hundred and ten'],
    ],'Forty are away, implying the conventional 150 membership despite earlier losses. Do not infer a narrated roster of replacements or restore dead names automatically.'),
  ]},
  {book:19,chapter:11,scenes:[
    scene('Arthur examines Urre without healing him','arthur-urre-carlisle-first-examination',[
      ['arthur','Has Urre taken from the litter and gently examines the wounds without success.','softly handled him'],
      ['urre','Permits the examination as some wounds bleed afresh.','renewed upon bleeding'],
    ],'A gold cushion is provided for kneeling. The examination is not an attack or a cure.'),
    scene('The kings, dukes and earls attempt the cure','carlisle-urre-nobles-failed-examinations',[
      ['clarance-northumberland-king','Is named as the Northumberland ruler and fails.','King Clarance of Northumberland'],
      ['hundred-knights-king','Is explicitly identified as Barant le Apres and fails.','Sir Barant le Apres'],
      ['uriens','Attempts unsuccessfully.','King Uriens'],
      ['anguish-ireland','Fails the same test.','King Anguish of Ireland'],
      ['nentres','Is present as Garloth’s king.','King Nentres of Garloth'],
      ['carados-scotland-king','Attempts as Scotland’s king.','King Carados of Scotland'],
      ['haut-prince-winchester-galahad-name','Appears under the duke title.','Duke Galahad'],
      ['constantine-cornwall','Is first listed as Carados’s son of Cornwall.','Constantine'],
      ['chaleins-clarance','Attempts as duke of Clarance.','Duke Chaleins'],
      ['ulbause-earl','Joins the unsuccessful nobles.','Earl Ulbause'],
      ['lambaile-earl','Is listed among the earls.','Earl Lambaile'],
      ['aristause-earl','Completes this noble roster.','Earl Aristause'],
    ],'Constantine is listed again later as Cador’s son: retain duplicate occurrence and parent-name variation, not two invented kings. Named Northumberland and Scotland rulers require canonical comparison with earlier provisional titles.'),
    scene('Gawaine’s family and Launcelot’s kin fail','carlisle-urre-gawaine-family-ganis-kin-attempts',[
      ['gawaine','Attempts with three sons before his brothers.','Sir Gawaine with his three sons'],
      ['gingalin','Is named as a son of Gawaine.','Sir Gingalin'],
      ['florence-gawaine-son','Attempts as one of the two sons by Brandiles’s sister.','Sir Florence'],
      ['lovel-gawaine-son','Is the other son with that mother.','Sir Lovel'],
      ['agravaine','Attempts with the brothers.','Sir Agravaine'],
      ['gaheris','Is present in the family roster.','Sir Gaheris'],
      ['mordred','Joins the unsuccessful attempts.','Sir Mordred'],
      ['gareth','Attempts as the praised youngest brother.','Sir Gareth'],
      ['lionel','Leads the listed Ganis kin.','Sir Lionel'],
      ['ector-de-maris','Attempts with his cousins.','Sir Ector de Maris'],
      ['bors-younger','Is among the unsuccessful kin.','Sir Bors de Ganis'],
      ['blamore','Attempts beside Bleoberis.','Sir Blamore de Ganis'],
      ['bleoberis','Is present in the kin roster.','Sir Bleoberis de Ganis'],
      ['gahalantine','Is named as a kinsman.','Sir Gahalantine'],
      ['galihodin','Attempts among Launcelot’s blood.','Sir Galihodin'],
      ['menaduke','Is a named unsuccessful kinsman.','Sir Menaduke'],
      ['villiars-valiant','Attempts under his epithet.','Sir Villiars the Valiant'],
      ['hebes-renoumes','Is named distinctly with the Renoumes epithet.','Sir Hebes le Renoumes'],
    ],'Launcelot is explicitly absent on adventures. The later unqualified Hebes is not automatically another person or merged without final review.'),
    scene('Further knights and the contradictory Uwaine listing','carlisle-urre-further-roster-uwaine-conflict',[
      ['sagramore','Is listed for the examination sequence.','Sir Sagramore le Desirous'],
      ['dodinas','Joins the further roster.','Sir Dodinas le Savage'],
      ['dinadan','Is included as an examiner.','Sir Dinadan'],
      ['breunor-la-cote','Is explicitly linked to Kay’s La Cote Male Taile name.','Sir Bruin le Noire'],
      ['kay','Is listed as seneschal.','Sir Kay le Seneschal'],
      ['kay-de-stranges','Is separately named from Kay the seneschal.','Sir Kay de Stranges'],
      ['meliot','Appears as of Logris.','Sir Meliot de Logris'],
      ['petipase-winchelsea','Attempts as a new named knight.','Sir Petipase of Winchelsea'],
      ['galleron-galway','Is present in the sequence.','Sir Galleron of Galway'],
      ['melion-mountain','Is named separately from Meliot.','Sir Melion of the Mountain'],
      ['cardok','Is listed without conflation with Carados.','Sir Cardok'],
      ['uwaine-les-avoutres','Is anomalously listed despite his witnessed death in XVI.3.','Sir Uwaine les Avoutres'],
      ['ozanna','Completes this group under his epithet.','Sir Ozanna le Cure Hardy'],
    ],'Uwaine’s explicit occurrence is conflict evidence, not approved resurrection. The contradiction is already in the continuity register.'),
    scene('Servause le Breuse and the earlier non-combat pact recalled','carlisle-urre-servause-roster-pact-account',[
      ['astamore','Is named as Astamor in this roster.','Sir Astamor'],
      ['gromere-grummor-son','Attempts as Grummor’s son.','Sir Gromere, Grummor’s son'],
      ['crosselm','Is listed among the examiners.','Sir Crosselm'],
      ['servause-le-breuse','Attempts before the narrator recalls his non-combat pact with Launcelot.','Sir Servause le Breuse'],
    ],'The chief Lake lady’s earlier separate feasts and mutual promises are retrospective. She is not physically at Carlisle, and Launcelot remains absent until next chapter.'),
    scene('Pellinore’s family and its retrospective genealogy','carlisle-urre-pellinore-sons-genealogy',[
      ['aglavale','Is named as an active examiner.','Sir Aglovale'],
      ['durnore','Is listed with his brothers.','Sir Durnore'],
      ['tor','Attempts before his conception history is recalled.','Sir Tor'],
    ],'Tor, Aglovale and Durnore are the current entrants. Pellinore, Tor’s mother, Aries, Lamorak and Percivale are genealogy; the last two’s deaths are explicitly acknowledged, not active participation.'),
    scene('The further roster and Constantine’s second listing','carlisle-urre-further-roster-constantine-repeat',[
      ['griflet','Attempts in the new list.','Sir Griflet le Fise de Dieu'],
      ['lucan','Is listed with his brother.','Sir Lucan the Butler'],
      ['bedivere','Is explicitly Lucan’s brother.','Sir Bedevere his brother'],
      ['brandiles','Joins the examination sequence.','Sir Brandiles'],
      ['constantine-cornwall','Is repeated as Cador’s son and future successor.','Sir Cador’s son of Cornwall'],
      ['clegis','Is listed among the further knights.','Sir Clegis'],
      ['sadok-unqualified-urre','Appears without enough qualifier to resolve the two Sadoks.','Sir Sadok'],
      ['dinas-cornwall','Is listed as Cornwall’s seneschal.','Sir Dinas le Seneschal of Cornwall'],
      ['fergus','Is named for the attempt.','Sir Fergus'],
      ['driant','Appears beside Lambegus.','Sir Driant'],
      ['lambegus','Is listed as a further examiner.','Sir Lambegus'],
      ['clarrus-cleremont','Is identified by Cleremont.','Sir Clarrus of Cleremont'],
      ['cloddrus','Is listed separately from Clarrus.','Sir Cloddrus'],
      ['hectimere','Attempts under an unqualified name.','Sir Hectimere'],
      ['edward-carnarvon','Is named with his place.','Sir Edward of Carnarvon'],
      ['dinas-unqualified-urre','Is separately listed without the seneschal qualifier.','Sir Dinas,'],
      ['priamus','Is described as christened by Tristram.','Sir Priamus'],
      ['helin-le-blank-bors-son','Is explicitly Bors’s son by Brandegoris’s daughter.','Sir Hellaine le Blank'],
      ['brian-listinoise','Is named with the Listinoise qualifier.','Sir Brian de Listinoise'],
      ['gautere','Is one of the three bridge brothers.','Sir Gautere'],
      ['reynold','Is another bridge brother.','Sir Reynold'],
      ['gillemere','Completes the three bridge brothers.','Sir Gillemere'],
    ],'Constantine’s future kingship is proleptic, not a current replacement of Arthur. Priamus’s baptism attributed to Tristram conflicts with the earlier Roman-campaign Launcelot account; preserve provenance. The these three were brethren antecedent remains unresolved.'),
    scene('Bellangere’s parentage and the deaths of Tristram and Isoud recounted','carlisle-urre-bellangere-tristram-death-history',[
      ['guyart-petite','Is named as an examiner before the historical aside.','Sir Guyart le Petite'],
      ['bellangere-le-beuse','Is again identified as Alisander’s son.','Sir Bellangere le Beuse'],
    ],'The aside reports Mark killing Alisander and Tristram, Isoud dying on Tristram’s corpse, and Andred and consenting accomplices killed. The compressed Bellangere sentence can read as his avenging both his father and Tristram and then killing Mark; retain the literal wording and flag grammatical ambiguity rather than confidently assign a posthumous killing to Tristram. These are historical reports, not current living cast.'),
    scene('The final roster and recalled adventures','carlisle-urre-final-roster-historical-asides',[],
      'Current named examiners: Hebes, Morganore, Sentraile, Suppinabilis, Bellangere le Orgulous, Nerovens, Plenorius, Darras, Harry le Fise Lake, Erminide, Selises, Edward of Orkney, Ironside, Arrok de Grevaunt, Degrane Saunce Velany, Epinogris, Pelleas, Lamiel of Cardiff, Plaine de Fors, Melleaus de Lile, Bohart le Cure Hardy, Mador, Colgrevance, Hervise, Marrok, Persaunt, Pertilope and Perimones. Final cast must expand every one and resolve Melleaus/Melias and Hebes variants. Colgrevance’s occurrence is another conflict after XVI.16. Nimue, Ettard, Lamorak, Hermaunce, Palomides and Gareth are embedded histories, not new arrivals. Marrok’s seven-year werewolf history is retrospective; Pelleas’s protection does not heal all earlier wounded escorts automatically.'),
    scene('The unsuccessful attempts concluded','carlisle-urre-hundred-ten-failed-summary',[],
      'The narrator concludes that 110 searched the wounds. Duplicate Constantine and anomalous dead names make literal roster counting distinct from the asserted total; no generated cast approval follows from this statement.'),
  ]},
  {book:19,chapter:12,scenes:[
    scene('Launcelot’s arrival announced to Arthur','arthur-launcelot-carlisle-approach-announcement',[
      ['arthur','Asks for Launcelot and silences discussion when his approach is reported.','let no manner thing be said'],
    ],'An unnamed observer sees him ride up. Arrival is subsequent to the failed tests; he was not an unlisted earlier examiner.'),
    scene('Launcelot greets the court and Urre’s family takes hope','launcelot-arthur-urre-felelolie-carlisle-greeting',[
      ['launcelot','Dismounts and salutes king and assembly.','descended from his horse'],
      ['felelolie','Runs to her brother expressing hope in the newcomer.','she ran to her brother'],
      ['urre','Feels special hope of healing.','I hope now to be healed'],
    ],'The patient is back in his litter in this cut despite the earlier ground examination. No separate journey is implied.'),
    scene('Arthur commands the reluctant knight to attempt the cure','arthur-launcelot-urre-examination-command',[
      ['arthur','Insists Launcelot join the attempt as fellowship rather than presumption.','I will command you'],
      ['launcelot','Resists claiming superiority but acknowledges obedience.','I dare not nor may not disobey'],
    ],'Reluctance is explicitly moral humility, not refusal of care or inability yet demonstrated.'),
    scene('The court and Urre join the appeal','urre-launcelot-carlisle-healing-appeal',[
      ['urre','Sits up weakly and asks Launcelot to heal him.','set him up weakly'],
      ['launcelot','Wishes to help but doubts his worthiness.','I might help you'],
    ],'Most assembled kings and knights add requests. No reduction in current wound count occurs before the actual examination.'),
    scene('Launcelot prays for divine help','launcelot-urre-eastward-prayer',[
      ['launcelot','Kneels beside Urre, faces east and prays privately for divine power.','looked into the east'],
    ],'Prayer attributes the intended cure to grace, not a claim that ordinary surgical handling has this effect.'),
    scene('The seven wounds healed in sequence','launcelot-urre-seven-wound-cure',[
      ['launcelot','Examines three head wounds, three body wounds and the hand wound in order.','the three wounds'],
      ['urre','Is fully healed as each set is handled.','anon it healed fair'],
    ],'The sequence clarifies the earlier seven-wound distribution, with the hand identified as left in XIX.10. All seven explicitly heal now; earlier unsuccessful attempts did not.'),
    scene('The thanksgiving and Launcelot’s tears','arthur-launcelot-carlisle-cure-thanksgiving',[
      ['arthur','Kneels with the assembly in thanksgiving.','all the kings and knights kneeled'],
      ['launcelot','Weeps like a beaten child in the comparison.','Sir Launcelot wept'],
    ],'The child simile is not an actual beating of Launcelot or an additional child present.'),
    scene('Urre welcomed into Carlisle and richly clothed','arthur-urre-carlisle-procession-clothing',[
      ['arthur','Orders priests and clerks for the procession and rich clothing for the healed knight.','let array priests and clerks'],
      ['urre','Enters Carlisle renewed and says he never felt stronger.','never so lusty'],
    ],'The procession moves from meadow into the city; the religious collective is real and distinct from prior miraculous angels.'),
    scene('Urre declares himself ready for the jousts','arthur-urre-carlisle-joust-readiness',[
      ['arthur','Asks whether Urre will joust.','Will ye joust'],
      ['urre','Says he would be ready with the necessary equipment.','all that longed unto jousts'],
    ],'Readiness is conditional on equipment; no actual tournament bout or admission occurs yet.'),
  ]},
  {book:19,chapter:13,scenes:[
    scene('The hundred-against-hundred tournament arranged','arthur-carlisle-hundred-aside-tournament',[
      ['arthur','Arranges a hundred knights against another hundred.','hundred knights'],
    ],'An announced two-hundred contest need not be restricted to the 110 Round Table examiners.'),
    scene('Urre and Lavaine excel and join the Round Table','urre-lavaine-carlisle-pentecost-admission',[
      ['urre','Brings down thirty and is admitted to the fellowship.','Sir Urre and Sir Lavaine'],
      ['lavaine','Also brings down thirty and becomes a Round Table knight.','made knights of the Table Round'],
    ],'The dangerous champions abstain. Diamond prize is mentioned but no sole recipient specified; actual admission now fulfils the earlier expectation for Lavaine.'),
    scene('Lavaine marries Felelolie and Arthur grants baronies','lavaine-felelolie-marriage-arthur-land-grants',[
      ['lavaine','Loves and marries Urre’s sister.','Sir Lavaine cast his love'],
      ['felelolie','Marries Lavaine with great celebration.','they were wedded together'],
      ['arthur','Grants each a barony.','to every each of them a barony'],
    ],'The each referent may concern the new knights or married couple; preserve grant ambiguity rather than assign surveyed estates or silently exclude Urre.'),
    scene('Urre and Lavaine’s service and further adventures','urre-lavaine-launcelot-service-summary',[
      ['urre','Continues service to Launcelot with Lavaine.','would never go from Sir Launcelot'],
      ['lavaine','Shares continued attendance and adventurous reputation.','awaited evermore upon him'],
    ],'A long-life summary of loyalty is not proof that both are physically present in every later private scene.'),
    scene('Agravaine watches the queen and Launcelot','agravaine-guenever-launcelot-surveillance-summary',[
      ['agravaine','Watches the lovers day and night seeking their public shame.','awaited Queen Guenever'],
    ],'A surveillance span, not a specific witnessed sexual act or an already formed capture party.'),
    scene('The narrator’s omitted year of cart-knight adventures','narrative-commentary',[],
      'The narrator skips great books of a claimed twelve-month cart-only period after Meliagrance’s death and over forty battles. This conflicts with subsequently narrated riding, including Urre’s cure arrival. Preserve the omitted and retrospective account; do not invent forty scenes or rewrite prior mounts.','commentary'),
    scene('The transition to Arthur’s death','narrative-commentary',[],
      'The narrator states loss of the cart-knight matter and turns to Arthur’s death, attributing its cause to Agravaine. This is proleptic framing, not Arthur’s present death; retain XIX colophon and XX transition.','commentary'),
  ]},
]
