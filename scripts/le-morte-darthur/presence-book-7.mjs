const scene=(title,place,cast,findings,mode=place==='narrative-commentary'?'commentary':'direct')=>[title,cast.map(([id,status,evidence])=>[id,status,place,evidence]),findings,mode]
export const presenceBookSeven = [
  {book:7,chapter:1,scenes:[
    scene('Pentecost at Kynke Kenadonne','kynke-kenadonne-feast',[
      ['arthur','Orders the Pentecost feast at the coastal city and waits for a marvel before dining.','Kynke Kenadonne'],
    ],'The sands near Wales are source geography; the exact modern site is unassigned. The annual custom is broader commentary around this particular feast.'),
    scene('The three riders and the dwarf','kynke-kenadonne-arrival',[
      ['gawaine','Sees the newcomers from a window and reports an adventure to Arthur.','espied at a window'],
      ['arthur','Begins dining after Gawaine’s report.','Arthur went unto his meat'],
      ['gareth','Arrives as the much taller of three mounted men.','higher than the other twain'],
      ['gareth-dwarf','Stays on foot and keeps the three horses.','the dwarf kept their horses'],
    ],'Gareth and his dwarf are unnamed here. The two attendants are distinct from the youth; the Round Table’s collective fullness does not prove every future named knight attends.'),
    scene('The youth brought before Arthur','kynke-kenadonne-hall',[
      ['gareth','Leans on two richly dressed attendants as they bring him to the dais.','leaned the goodliest young man'],
      ['arthur','Makes room for the imposing newcomer.','as Arthur saw him'],
    ],'The narrator says he behaves as if unable to support himself. Do not diagnose a permanent disability from this presentation or put the horse-keeping dwarf inside the hall.'),
    scene('The three gifts requested','kynke-kenadonne-hall',[
      ['gareth','Requests a year’s sustenance and defers two further gifts while withholding his name.','I cannot tell you'],
      ['arthur','Grants food and drink and asks who the youth is.','what is thy name'],
    ],'The name refusal does not certify actual amnesia. The true name must remain hidden from the early reader label.'),
    scene('Kay names the youth Beaumains','kynke-kenadonne-hall',[
      ['arthur','Charges Kay to provide generously as for a lord’s son.','as though he were a lord’s son'],
      ['kay','Mocks the stranger’s birth and gives him the nickname Beaumains.','Beaumains, that is Fair-hands'],
    ],'Kay’s low-birth judgement is a mistaken prejudice, not the stranger’s true parentage. His pork-hog comparison is an insult, not a physical transformation.'),
    scene('The attendants depart','kynke-kenadonne-hall',[
      ['gareth','Is left with Kay after the two men depart.','beleft him to Sir Kay'],
      ['kay','Continues mocking his new charge.','scorned him and mocked him'],
    ],'The two attendants exit explicitly. The dwarf’s whereabouts are not separately narrated after keeping the horses.'),
  ]},
  {book:7,chapter:2,scenes:[
    scene('Launcelot challenges Kay’s mockery','kynke-kenadonne-hall',[
      ['gawaine','Is angered by the mockery.','Sir Gawaine wroth'],
      ['launcelot','Rebukes Kay and recalls the earlier nickname La Cote Male Taile.','bade Sir Kay leave his mocking'],
      ['kay','Maintains his disparaging judgement of Beaumains.','this desireth bread and drink'],
    ],'Brewnor and Dinadan are absent subjects of a retrospective comparison. Their later Book IX story need not be staged here.'),
    scene('Beaumains at the hall door','kynke-kenadonne-hall-door',[
      ['gareth','Eats among the lads and refuses better lodgings than Kay assigns.','he refused them all'],
      ['kay','Orders a place for the stranger to eat.','sit down to meat'],
      ['launcelot','Offers generous lodging and meals.','his chamber'],
      ['gawaine','Makes a similar offer without knowing the youth is his brother.','nearer kin to him than he wist'],
    ],'The narrator hints at kinship while Gawaine remains unaware. Do not expose the exact brotherhood in the current character card.'),
    scene('The year in the kitchen','arthur-itinerant-court-kitchen-year',[
      ['gareth','Spends a year in the kitchen, quietly attends contests and excels at throwing weights.','all that twelvemonth'],
      ['launcelot','Gives the youth spending money and clothes during the year.','gold to spend, and clothes'],
      ['gawaine','Likewise supports the youth.','so did Sir Gawaine'],
      ['kay','Continues calling him his kitchen boy.','my boy of the kitchen'],
    ],'This is a year-long summary of repeated activities. It does not keep all four in one kitchen continuously or establish one unchanging court location.'),
    scene('The next Pentecost at Carlion','carlion-pentecost-hall',[
      ['arthur','Holds the next feast at Carlion and waits for news before eating.','held it at Carlion'],
      ['carlion-adventure-squire','Announces the arrival of a maiden with an adventure.','Then came there a squire'],
    ],'This feast is a year after Kynke Kenadonne and in a different named place. The squire’s announcement precedes the maiden’s entry.'),
    scene('The unnamed lady’s plea','carlion-pentecost-hall',[
      ['linet','Asks help for a besieged lady while withholding her name and home.','as for my lady’s name'],
      ['arthur','Asks who and where the besieged lady is.','where dwelleth she'],
    ],'The messenger is initially unnamed. The besieged lady and Red Knight of the Red Laundes are absent subjects; do not reveal Linet or Liones from internal identity keys.'),
    scene('The Red Knight’s reputation','carlion-pentecost-hall',[
      ['gawaine','Reports a dangerous earlier encounter with the Red Knight.','I escaped once full hard'],
      ['arthur','Refuses to authorize a rescue without identifying information.','because you will not tell her name'],
      ['linet','Prepares to speak further.','Then must I speak further'],
    ],'Seven men’s strength is reported reputation. Gawaine is alive after the remembered encounter, and the Red Knight has not entered court.'),
  ]},
  {book:7,chapter:3,scenes:[
    scene('Beaumains asks the two remaining gifts','carlion-pentecost-hall',[
      ['gareth','Claims the adventure and requests knighting only by Launcelot.','else of none'],
      ['arthur','Grants the adventure and arranges Launcelot’s following.','All this shall be done'],
    ],'The messenger remains present. The grant does not itself knight Beaumains or tell Arthur his real name.'),
    scene('The messenger rides away','carlion-messenger-departure',[
      ['linet','Rejects the kitchen page as her rescuer and leaves angrily.','took her horse and departed'],
    ],'Her exit precedes Beaumains’s equipment and departure; the party is not riding together yet.'),
    scene('The dwarf brings horse and armour','carlion-equipment-arrival',[
      ['gareth','Receives news of richly supplied horse and equipment.','his horse and armour was come'],
      ['gareth-dwarf','Brings the supplies needed for the quest.','the dwarf come with all thing'],
    ],'The court marvels at the unexplained supply. This does not justify revealing the household’s true identity before the private disclosure.'),
    scene('Beaumains takes leave','carlion-quest-departure',[
      ['gareth','Arms, takes leave and rides after the messenger.','rode after the damosel'],
      ['arthur','Receives Beaumains’s farewell.','King Arthur'],
      ['gawaine','Is among those addressed at departure.','Sir Gawaine'],
      ['launcelot','Is urged to follow promptly.','he would hie after him'],
    ],'Beaumains is still unknighted. The richly equipped departure notably lacks a shield and spear, as the next chapter specifies.'),
  ]},
  {book:7,chapter:4,scenes:[
    scene('Kay follows the unknighted challenger','carlion-hall-to-road',[
      ['kay','Ignores advice and rides after the former kitchen boy.','I will ride after my boy'],
      ['launcelot','Counsels Kay to stay home.','Said Sir Launcelot and Sir Gawaine'],
      ['gawaine','Joins the warning against pursuit.','Yet abide at home'],
    ],'Beaumains rides ahead without spear or shield. The spectators and speaking court are not all part of Kay’s pursuit.'),
    scene('Kay challenges Beaumains','beaumains-kay-encounter',[
      ['gareth','Reaches the messenger and recognizes Kay’s challenge.','I know you for an ungentle knight'],
      ['kay','Calls on Beaumains to recognize his former superior.','know ye not me?'],
    ],'Linet witnesses the encounter. Recognition of Kay does not reveal Beaumains’s true name to him.'),
    scene('Kay wounded and unhorsed','beaumains-kay-encounter',[
      ['gareth','Deflects Kay’s spear, wounds his side and takes shield and spear.','took Sir Kay’s shield and his spear'],
      ['kay','Falls after a thrust through the side.','as he had been dead'],
    ],'Kay appears dead but survives. Beaumains remounts his own horse; the shield and spear are the actual captured equipment.'),
    scene('The dwarf takes Kay’s horse','beaumains-kay-encounter',[
      ['gareth','Orders his dwarf onto Kay’s horse.','he bad his dwarf'],
      ['gareth-dwarf','Mounts the captured horse.','start upon Sir Kay’s horse'],
      ['launcelot','Witnesses the encounter.','All that saw Sir Launcelot'],
      ['linet','Also watches the defeat of Kay.','so did the damosel'],
    ],'The horse passes to the dwarf, not to Beaumains as an instant replacement for his own sound mount.'),
    scene('The joust with Launcelot','beaumains-launcelot-trial',[
      ['gareth','Jousts and falls bruised with Launcelot.','either bare down other'],
      ['launcelot','Rises and helps the youth clear of his horse.','helped him from his horse'],
    ],'Neither mount is explicitly killed. This is a mutual overthrow, not an effortless one-sided victory.'),
    scene('The trial on foot','beaumains-launcelot-trial',[
      ['gareth','Sets aside his shield and fights on foot for about an hour.','threw his shield from him'],
      ['launcelot','Is pressed hard and proposes ending the slight quarrel.','we may leave off'],
    ],'The boar and giant comparisons are figurative. The shield is set aside, not permanently destroyed.'),
  ]},
  {book:7,chapter:5,scenes:[
    scene('Launcelot commends the young fighter','beaumains-launcelot-trial',[
      ['launcelot','Assures the youth that he need fear no earthly knight.','have ye no doubt'],
      ['gareth','Asks whether he can stand as a proven knight.','a proved knight?'],
    ],'Praise precedes the formal knighting and is not itself the ceremony.'),
    scene('The private disclosure of Gareth’s name','gareth-private-disclosure',[
      ['gareth','Privately reveals his name and full brotherhood with Gawaine.','my name is Gareth'],
      ['launcelot','Promises secrecy until the identity becomes public.','until it be openly known'],
    ],'Reader and Launcelot learn the exact identity here. Gawaine, Kay, Arthur and the messenger do not automatically learn it.'),
    scene('Gareth made knight','gareth-private-knighting',[
      ['launcelot','Confers knighthood on Gareth.','gave him the order of knighthood'],
      ['gareth','Receives the order and asks to continue alone.','let him go'],
    ],'Knighthood is now current; Round Table admission is a separate later matter.'),
    scene('Kay carried home and healed','kay-return-and-recovery',[
      ['launcelot','Returns to Kay and has him carried home on a shield.','borne home upon his shield'],
      ['kay','Survives and recovers with difficulty.','he was healed hard with the life'],
      ['gawaine','Rebukes Kay’s earlier mockery with Launcelot.','Sir Gawaine and Sir Launcelot'],
    ],'This summarizes Kay’s return and treatment while Gareth continues separately. Do not put Kay’s full recovery into the next roadside instant.'),
    scene('The messenger rebukes Beaumains','gareth-linet-quest-road',[
      ['linet','Abuses Beaumains and claims he killed the other knight cowardly.','thou killest'],
      ['gareth','Endures the insults and insists on finishing the promised adventure.','I will not go from you'],
    ],'Her accusation that Kay died is mistaken. She still knows the youth by the kitchen nickname rather than the private revelation.'),
    scene('The fleeing servant’s appeal','six-thieves-forest-road',[
      ['gareth','Stops a fleeing servant and asks his trouble.','Whither wilt thou?'],
      ['six-thieves-servant','Reports his master bound by six thieves.','six thieves'],
    ],'The bound master is an absent subject until the party reaches him. The servant’s fear of murder is not a completed death.'),
    scene('Three thieves slain at the captive','six-thieves-clearing',[
      ['gareth','Reaches the captive and kills three thieves in three strokes.','he slew the third thief'],
      ['six-thieves-rescued-knight','Is found bound among the thieves.','the knight bounden'],
    ],'The remaining three flee. All six are unnamed; do not split the captive into a second master.'),
    scene('The fleeing thieves overtaken','six-thieves-clearing-and-pursuit',[
      ['gareth','Pursues and kills the remaining three, then returns to free the knight.','returned and unbound the knight'],
    ],'All six deaths are now complete. The captive is released alive, not killed with the thieves.'),
    scene('The rescued knight offers a reward','six-thieves-clearing',[
      ['six-thieves-rescued-knight','Invites his rescuer to a nearby castle and offers reward.','worshipfully reward him'],
      ['gareth','Declines payment and states he was knighted that day by Launcelot.','this day made knight'],
    ],'The statement reveals current rank without revealing Gareth’s birth name. The offered payment is not an accepted inventory transfer.'),
    scene('The messenger rejects his service','gareth-linet-quest-road',[
      ['linet','Continues insulting Beaumains and minimizes the rescue.','all this deed'],
    ],'Gareth remains her travelling companion despite the rejection. Her dismissal is not an actual departure by him.'),
    scene('Lodging at the rescued knight’s castle','six-thieves-knight-castle',[
      ['six-thieves-rescued-knight','Invites the messenger to lodge and seats Beaumains above her.','sat Sir Beaumains afore the damosel'],
      ['linet','Accepts the night’s lodging.','the damosel rode with him'],
      ['gareth','Shares the castle hospitality.','there they had great cheer'],
    ],'This castle is unnamed and distinct from the besieged lady’s home.'),
    scene('The dispute over the supper seat','six-thieves-knight-castle',[
      ['linet','Objects to the kitchen page’s precedence.','set a kitchen page afore me'],
      ['six-thieves-rescued-knight','Moves Beaumains to a sideboard and sits before him.','set him at a sideboard'],
      ['gareth','Accepts the altered supper place and rests overnight.','all that night'],
    ],'The host’s embarrassment changes seating, not his knowledge that Beaumains is a newly made knight.'),
  ]},
  {book:7,chapter:6,scenes:[
    scene('Departure for the forest passage','gareth-river-passage-approach',[
      ['gareth','Leaves with the messenger and refuses to turn back from two guardians.','I will not turn again'],
      ['linet','Points out the guarded single passage.','yonder knights'],
    ],'The two opponents wait on the far side. No bridge is described; the ensuing first encounter is in the river.'),
    scene('The river combat','gareth-river-passage',[
      ['gareth','Fights in midstream and stuns the first guardian with a sword stroke.','in middes of the water'],
      ['gareth-first-river-guardian','Falls stunned into the water and drowns.','there was he drowned'],
    ],'The narrator’s sword-stroke sequence differs from Linet’s later claim of a simple stumble. Preserve the competing account as her speech.'),
    scene('The second guardian on the bank','gareth-river-far-bank',[
      ['gareth','Reaches land and kills the second guardian after prolonged sword combat.','fought long together'],
      ['gareth-second-river-guardian','Dies from a stroke through helm and head.','down to the shoulders'],
    ],'The second death is separate from drowning. Both opponents remain unnamed.'),
    scene('The messenger disputes his victories','gareth-river-far-bank',[
      ['linet','Calls both victories accidents and renews her abuse.','not by prowess'],
      ['gareth','Asks for courteous language but refuses to abandon the quest.','I will follow you'],
    ],'Her claim of a strike from behind is not the narrator’s preceding combat account. Do not overwrite witnessed action with her disparaging interpretation.'),
    scene('The black clearing at evensong','percard-black-clearing',[
      ['gareth','Rides with Linet to the black-decorated clearing at evensong.','till evensong time'],
      ['linet','Continues the journey and scolding.','ever she chid him'],
    ],'Black banner, shield, spear, horse, hawthorn and stone are separate visible features. The owner has not appeared or been named yet.'),
  ]},
  {book:7,chapter:7,scenes:[
    scene('The knight in black harness','percard-black-clearing',[
      ['percard','Sits armed in black while his horse is unsaddled.','a knight all armed in black harness'],
      ['linet','Urges Beaumains to flee before the opponent can mount.','his horse was not saddled'],
      ['gareth','Rejects the suggestion as cowardice.','always ye would have me a coward'],
    ],'The knight’s personal name remains undisclosed. The black equipment identifies his role and appearance.'),
    scene('The messenger disowns her champion','percard-black-clearing',[
      ['percard','Questions the messenger and proposes taking the youth’s mount and armour.','his horse and his harness'],
      ['linet','Denies he is her chosen champion and urges his removal or death.','outher to slay him'],
    ],'Beaumains hears the conversation. Linet’s account reduces earlier victories to mishap; that does not supersede the narrator’s combat descriptions.'),
    scene('The quarrel over horse and harness','percard-black-clearing',[
      ['gareth','Refuses confiscation and asserts noble birth without naming his family.','I am a gentleman born'],
      ['percard','Demands separation from the lady.','yield thy lady from thee'],
    ],'No equipment has changed custody yet. The noble-birth assertion is less specific than the private disclosure to Launcelot.'),
    scene('The Black Knight pierced by the spear','percard-combat',[
      ['gareth','Pierces the Black Knight through the sides and breaks his spear.','through both his sides'],
      ['percard','Retains the broken spear shaft in his wound.','truncheon left still in his side'],
    ],'The embedded shaft is not retrieved intact for the next joust. Percard is still alive after the penetration.'),
    scene('The Black Knight’s last combat','percard-combat',[
      ['percard','Fights fiercely, wounds Beaumains and dies after falling unconscious.','there he died'],
      ['gareth','Suffers serious wounds during the prolonged fight.','hurt Beaumains full sore'],
    ],'The death is explicit after roughly ninety minutes. This is not the later Green Knight’s spared surrender.'),
    scene('The black horse and armour taken','percard-combat',[
      ['gareth','Takes the dead knight’s armour and horse and follows Linet.','armed him in his armour'],
    ],'The black set supplies a new disguise and mount; the fate of his previous equipment is unreported, not an invented transfer to a named attendant.'),
    scene('The messenger urges flight again','gareth-linet-black-clearing-departure',[
      ['linet','Again disparages the victory and warns of another opponent.','one shall pay thee'],
      ['gareth','Refuses to flee or leave the quest unfinished.','follow you I will'],
    ],'His wounds are not explicitly healed by donning new armour. The new opponent has not yet arrived.'),
  ]},
  {book:7,chapter:8,scenes:[
    scene('The Green Knight mistakes his brother’s armour','pertolepe-encounter',[
      ['pertolepe','Mistakes the black armour for his brother, then learns of Percard’s death.','my brother the black knight'],
      ['linet','Identifies the wearer as the kitchen youth who killed his brother.','hath slain your brother'],
      ['gareth','Defends the killing as honourable combat.','I slew him knightly'],
    ],'Percard’s personal name is first supplied in this exchange. Pertolepe’s name remains undisclosed until the later brothers’ account.'),
    scene('The horn and the two arming maidens','pertolepe-thorn-and-horn',[
      ['pertolepe','Sounds a green horn and is armed by two maidens before mounting for combat.','two damosels and armed him'],
    ],'The two attendants differ from Linet. The new armed readiness follows the first appearance; the horn is a physical signal, not an unexplained army arrival.'),
    scene('The green encounter on horseback','pertolepe-combat',[
      ['gareth','Breaks his spear and fights with sword, suffering further wounds.','either of them wounded other'],
      ['pertolepe','Trades mounted spear and sword blows.','brake their spears'],
    ],'Both remain alive. Beaumains’s black gear has not become green simply because he fights a green opponent.'),
    scene('The two knights fight on foot','pertolepe-combat',[
      ['gareth','Knocks the opposing horse down and dismounts for equal combat.','therewithal he alit'],
      ['pertolepe','Clears his fallen horse and fights on foot.','avoided his horse lightly'],
      ['linet','Taunts the Green Knight for the drawn-out contest.','why for shame'],
    ],'The horse is not explicitly killed, and the subsequent ride remains possible.'),
    scene('The black shield cleft','pertolepe-combat',[
      ['pertolepe','Splits Beaumains’s shield under the spur of the taunt.','clave his shield through'],
      ['gareth','Answers by knocking the Green Knight down.','fell on his knees'],
    ],'The captured black shield is damaged. No silent repair should restore it in later equipment views.'),
    scene('The Green Knight asks for mercy','pertolepe-combat',[
      ['pertolepe','Yields and begs for his life.','cried him mercy'],
      ['gareth','Makes mercy depend on the messenger’s request.','but if this damosel'],
      ['linet','Initially refuses to ask.','I will never pray thee'],
    ],'The helm is unlaced in threat; no beheading occurs.'),
    scene('The appeal to the messenger','pertolepe-combat',[
      ['pertolepe','Offers forgiveness and service by himself and thirty knights.','thirty knights'],
      ['linet','Protests that such a youth should receive that service.','such a bawdy kitchen knave'],
      ['gareth','Continues requiring her intercession.','my damosel speak with me'],
    ],'The proposed vassals are not thirty present speakers. The offer precedes accepted homage.'),
    scene('The messenger’s command saves the knight','pertolepe-combat',[
      ['linet','Commands that the defeated knight be spared.','slay him not'],
      ['gareth','Grants life at her command.','his life shall be saved'],
    ],'Mercy is now granted; the earlier threats must not generate a death state.'),
    scene('Homage and the invitation to lodge','pertolepe-manor-route',[
      ['pertolepe','Does sword homage and invites the party to his nearby manor.','did him homage with his sword'],
      ['linet','Accepts the need for help through the forest.','I dread me sore'],
      ['gareth','Rides with the party to the manor.','rode to his manor'],
    ],'The same knight is now host and vassal, not an extra identical Green Knight.'),
  ]},
  {book:7,chapter:9,scenes:[
    scene('Supper at a separate table','pertolepe-manor',[
      ['linet','Excludes Beaumains from her table and continues the abuse.','her table'],
      ['pertolepe','Seats him separately but rebukes the messenger and praises his birth.','sat him at a side table'],
      ['gareth','Receives the separate place without disclosing his identity.','Beaumains'],
    ],'The host infers kingly lineage from prowess but does not know the privately revealed genealogy.'),
    scene('Thirty knights keep watch','pertolepe-manor-night',[
      ['pertolepe','Orders thirty knights to guard his guest against treachery.','privily to watch Beaumains'],
    ],'The watch is protective, not a renewed imprisonment or planned ambush.'),
    scene('Mass and the forest escort','pertolepe-forest-escort',[
      ['gareth','Hears mass, breakfasts and resumes travel.','heard their mass'],
      ['linet','Continues with the party after the overnight stop.','rode on their way'],
      ['pertolepe','Escorts them through the forest and renews service by thirty knights.','conveyed them through the forest'],
    ],'The breakfast and journey are sequential. Recovery is not explicitly complete after the wounded men’s night of rest.'),
    scene('The promise to yield to Arthur','pertolepe-forest-escort',[
      ['gareth','Requires future submission to Arthur when called.','yield you unto King Arthur'],
      ['pertolepe','Agrees to appear with his knights on command.','ready at all times'],
      ['linet','Scorns the promised obedience to a kitchen youth.','obedient unto a kitchen knave'],
    ],'Arthur is an absent future recipient of homage. The promise does not transport the thirty knights to court immediately.'),
    scene('The warning of the Pass Perilous','pass-perilous-approach',[
      ['linet','Parts from the escort and warns Beaumains of the next passage.','Pass Perilous'],
      ['gareth','Refuses to retreat after coming so far.','shame to turn again'],
    ],'She remains with Beaumains despite the phrasing of departure from the Green Knight. Wade, Launcelot, Tristram and Lamorak are comparisons, not arriving companions.'),
  ]},
  {book:7,chapter:10,scenes:[
    scene('The white tower and the tournament meadow','perimones-white-tower-approach',[
      ['gareth','Approaches the double-ditched white tower with Linet and the dwarf.','a damosel, a dwarf, and a knight'],
      ['linet','Travels toward the tournament meadow.','a damosel'],
      ['gareth-dwarf','Is explicitly present again in the travelling party.','a dwarf'],
      ['perimones','Looks out from his tower at the arrivals.','looked out at a window'],
    ],'The approaching trio and observing lord occupy separate positions. Fifty displayed shields do not prove fifty named knights are standing at the gate.'),
    scene('The tower’s lord arms in red','perimones-white-tower',[
      ['perimones','Arms and mounts in red to joust with the visitor.','it was all red'],
    ],'This Red Knight is a brother of Percard, distinct from the Red Knight of the Red Laundes besieging the lady.'),
    scene('The third brother learns of Percard’s death','perimones-encounter',[
      ['perimones','Mistakes the black equipment for his brother’s and hears the correction.','Brother, what do ye'],
      ['linet','Explains the death and the Green Knight’s defeat.','thy brother the green knight'],
    ],'The captured black equipment is visible; the wearer remains Gareth. This lord’s personal name is not disclosed yet.'),
    scene('The red encounter and the fall of both horses','perimones-combat',[
      ['gareth','Falls with his horse then fights on foot for two hours.','space of two hours'],
      ['perimones','Falls in the collision and continues sword combat.','either of their horses fell'],
    ],'Neither mount is explicitly killed here. Compare the later Persant encounter, where both horses are explicitly dead.'),
    scene('The messenger urges the Red Knight on','perimones-combat',[
      ['linet','Provokes the Red Knight by invoking his honour.','think what worship'],
      ['perimones','Redoubles his attack and wounds Beaumains badly.','blood ran down'],
      ['gareth','Bleeds under the renewed attack.','hurt Beaumains wonderly sore'],
    ],'The source does not grant painless invulnerability to Gareth despite his repeated victories.'),
    scene('The Red Knight yields','perimones-combat',[
      ['gareth','Defeats the Red Knight and threatens death pending the messenger’s plea.','made semblaunt'],
      ['perimones','Asks mercy and offers himself and fifty knights.','fifty knights'],
    ],'This offer counts fifty; the later watch and service count sixty. Preserve the difference without inventing named arrivals to repair it.'),
    scene('The messenger commands mercy','perimones-combat',[
      ['linet','Orders Beaumains to spare the knight.','save him'],
      ['gareth','Grants life and tells the knight to thank her.','thank the damosel'],
    ],'The surrendered knight lives. The threat is not an execution.'),
    scene('The night in the white tower','perimones-white-tower',[
      ['perimones','Entertains the pair and orders sixty knights to protect Beaumains overnight.','three score knights'],
      ['gareth','Accepts the lodging.','there they had merry cheer'],
      ['linet','Continues insulting the guest.','many foul words'],
    ],'The sixty-man watch differs from Pertolepe’s thirty. Guarding the visitor is not hostile captivity.'),
    scene('The Red Knight’s pledge of service','perimones-white-tower',[
      ['perimones','Offers homage with sixty knights after morning mass and meal.','his three score knights'],
      ['gareth','Requires eventual submission to Arthur at his summons.','yield you unto him'],
    ],'Homage and future court attendance are distinct. The numerical variation from the earlier fifty remains in the source.'),
    scene('Beaumains and the messenger depart','perimones-departure-road',[
      ['gareth','Leaves with the messenger.','Sir Beaumains departed'],
      ['linet','Rides on still reproaching him.','ever she rode chiding'],
    ],'The host and his retinue stay behind. The dwarf’s established company is not explicitly ended.'),
  ]},
  {book:7,chapter:11,scenes:[
    scene('Beaumains asks an end to the rebukes','persant-approach-road',[
      ['gareth','Asks for an end to the insults while refusing to leave the quest.','rebuke me no more'],
      ['linet','Warns of a still greater opponent.','except King Arthur'],
    ],'The warning is her assessment of prowess, not an objective permanent ranking of every knight.'),
    scene('The meadow before Persant’s city','persant-meadow-approach',[
      ['gareth','Sees the rich city and its meadow of pavilions.','would I fain see'],
      ['linet','Describes the lord’s games and five hundred armed followers.','five hundred knights'],
    ],'The meadow lies a mile and a half before the city. The reported household is not five hundred individually identified witnesses.'),
    scene('The pavilion of the colour of Inde','persant-inde-pavilion-approach',[
      ['linet','Names Persant and points out the uniformly coloured pavilion and equipment.','Sir Persant of Inde'],
      ['gareth','Declares he will test the lord in single combat.','no more but one at once'],
    ],'Inde is a source colour and designation here; do not infer a verified geographic origin or stereotyped appearance merely from the word.'),
    scene('The messenger counsels caution','persant-inde-pavilion-approach',[
      ['linet','Expresses concern over his fatigue and the siege only seven miles away.','hence seven mile'],
      ['gareth','Insists on the encounter and predicts reaching the siege by daylight.','by daylight'],
    ],'The promised timetable is an intention, not a guarantee; the following overnight hospitality changes the immediate progression.'),
    scene('The messenger acknowledges his patience','persant-inde-pavilion-approach',[
      ['linet','Acknowledges her abuse and infers noble birth from his patience.','courteously ye have suffered me'],
    ],'Her inference changes her attitude without teaching her his exact name or family.'),
    scene('Beaumains explains his trial','persant-inde-pavilion-approach',[
      ['gareth','Explains that the kitchen year tested his friends and that he redirected anger into combat.','prove and assay my friends'],
    ],'This is his account of motive. He does not publicly disclose the genealogy entrusted to Launcelot.'),
    scene('The reconciliation','persant-inde-pavilion-approach',[
      ['linet','Asks forgiveness for the insults.','forgive me all'],
      ['gareth','Forgives her and welcomes the change of language.','With all my heart'],
    ],'The dialogue reconciles the two. It does not prove that all earlier derogatory claims were factually true.'),
  ]},
  {book:7,chapter:12,scenes:[
    scene('Persant sends his challenge','persant-inde-field',[
      ['persant','Sends a messenger, receives the ambiguous answer and rides to challenge.','he sent to them'],
      ['gareth','Leaves the choice of peace or war to Persant.','whether as him list'],
    ],'The messenger travels between the parties; the initial exchange is not direct speech from adjacent horses.'),
    scene('The charge and the death of both horses','persant-combat',[
      ['gareth','Collides, loses his horse and continues on foot.','both their horses fell dead'],
      ['persant','Loses his mount in the same impact.','fell dead to the earth'],
    ],'This explicitly kills the captured black horse Gareth has ridden. Later riding requires another supplied or unreported replacement, not revival.'),
    scene('The long battle on foot','persant-combat',[
      ['gareth','Fights for over two hours, wounds Persant and brings him down.','two hours and more'],
      ['persant','Suffers a body wound and falls under the final helm stroke.','through the cost of the body'],
    ],'Both men suffer wounds and damaged armour; neither is actually killed.'),
    scene('Persant asks for mercy','persant-combat',[
      ['persant','Yields and asks mercy.','asked him mercy'],
      ['linet','Now willingly intercedes for his life.','prayed to save his life'],
      ['gareth','Agrees to spare him.','it were pity'],
    ],'The messenger’s changed willingness follows their reconciliation. The defeated knight lives to host them.'),
    scene('The names of the four brothers','persant-combat',[
      ['persant','Names Percard, Pertolepe and Perimones and offers himself with a hundred knights.','Sir Pertolepe'],
    ],'The green and red brothers’ personal names become reader knowledge here. Percard remains dead; the brothers’ set does not include the distant besieger of the Red Laundes.'),
    scene('Rest and supper in the pavilion','persant-pavilion',[
      ['gareth','Receives refreshment, rests until supper and returns to bed afterward.','rest upon a bed'],
      ['persant','Provides hospitality after the defeat.','Sir Persant made him'],
    ],'The overnight stay follows the earlier intention to reach the siege that day; do not force arrival before the text narrates it.'),
    scene('Persant commands his daughter','persant-household',[
      ['persant','Commands his eighteen-year-old daughter to enter the guest’s bed and embrace him.','eighteen year of age'],
      ['persant-daughter','Receives the command under threat of losing her father’s favour.','as ye will have my love'],
    ],'The daughter’s obedience is under paternal pressure. Do not frame the command as her freely initiated romantic choice.'),
    scene('The daughter enters Beaumains’ bed','gareth-persant-guest-bed',[
      ['persant-daughter','Enters the bed and explains she was sent by her father.','by the commandment of my father'],
      ['gareth','Wakes, asks who she is and learns she is unmarried.','asked her what she was'],
    ],'The source supplies no personal name. Non-graphic prose can preserve the scene without an explicit illustration.'),
    scene('Beaumains refuses the encounter','gareth-persant-guest-bed',[
      ['gareth','Refuses sex, asks her to leave and kisses her before departure.','arise out of this bed'],
      ['persant-daughter','Says she came by command rather than her own will.','not to you by mine own will'],
    ],'The kiss is explicit, but consummation does not occur. Preserve the refusal and her stated lack of free initiative.'),
    scene('The daughter reports to her father','persant-household',[
      ['persant-daughter','Returns and recounts the encounter.','told him all'],
      ['persant','Infers noble birth from the guest’s restraint.','come of a noble blood'],
    ],'The father learns her account, not Gareth’s exact identity. The night ends without a supplied new mount or repaired armour yet.'),
  ]},
  {book:7,chapter:13,scenes:[
    scene('Mass and breakfast before departure','persant-pavilion',[
      ['gareth','Hears mass and breakfasts before taking leave.','heard mass and brake their fast'],
      ['linet','Describes the intended rescue as her sister’s siege at Castle Dangerous.','besiegeth my sister'],
      ['persant','Asks where the messenger is leading his guest.','whitherward'],
    ],'The new riding mount after the previous fatal collision is not supplied in an explicit handoff. Preserve the gap instead of reviving the black horse.'),
    scene('The siege and the sisters’ names','persant-pavilion',[
      ['persant','Recognizes the adventure and asks whether the messenger is Linet.','is not your name Linet?'],
      ['linet','Confirms her name and names her sister Lionesse.','Dame Lionesse'],
    ],'The sisters’ names are now disclosed. Liones remains absent at her castle; reported sevenfold strength is not a second knight.'),
    scene('The reason for the long siege','persant-pavilion',[
      ['persant','Explains that the besieger prolongs the siege to attract famous challengers.','well-nigh this two years'],
    ],'The claimed motive and ability to have taken the lady earlier belong to Persant’s account. Launcelot, Tristram, Lamorak and Gawaine are absent hoped-for opponents.'),
    scene('Linet requests a knighting','persant-pavilion',[
      ['linet','Asks Persant to knight the champion.','make this gentleman knight'],
      ['persant','Offers the order if the guest accepts.','with all my heart'],
      ['gareth','Explains that Launcelot has already knighted him.','Sir Launcelot made me knight'],
    ],'Linet learns his rank is already conferred. No duplicate knighting occurs.'),
    scene('The knights of greatest renown','persant-pavilion',[
      ['persant','Praises Launcelot’s authority and lists renowned knights.','chief of knighthood'],
    ],'The list gives comparisons, not arrivals. The wording shifts between three and four leading knights; retain the rhetorical inconsistency without inventing a missing contestant.'),
    scene('Gareth entrusts his lineage to Persant and Linet','persant-private-disclosure',[
      ['gareth','Reveals his name, parents and brothers under a secrecy condition.','my name is Gareth of Orkney'],
      ['linet','Promises not to disclose the identity until commanded.','We will not discover you'],
      ['persant','Shares the promise of secrecy.','said they both'],
    ],'The two now know what Arthur and Gawaine still do not. Lot is dead and Morgawse absent; names in the genealogy do not populate the pavilion.'),
  ]},
  {book:7,chapter:14,scenes:[
    scene('The dwarf reports to Liones','castle-dangerous-liones',[
      ['gareth-dwarf','Reports the successful approach and reveals royal origin but withholds the name.','his name I will not tell you'],
      ['liones','Questions the messenger about the champion’s identity and knighting.','What manner a man'],
    ],'The dwarf has travelled ahead without a separately narrated departure. Liones knows he is Orkney’s king’s son and called Beaumains, but lacks the personal name.'),
    scene('The battles recounted and the passage knights named','castle-dangerous-liones',[
      ['gareth-dwarf','Recounts the four colour-knights, Kay’s defeat and Launcelot’s trial.','departed on even hands'],
      ['liones','Names the two river guardians Gherard and Arnold de Breuse.','Gherard de Breuse'],
    ],'The dead guardians gain names, but the source does not securely assign each to the river versus bank death. Do not invent extra men or automatically map by list order.'),
    scene('Provision for the hermitage','castle-dangerous-liones',[
      ['liones','Sends food, silver wine flagons, a gold cup and encouragement via the dwarf.','a cup of gold here I deliver thee'],
      ['gareth-dwarf','Receives the delivery charge for her hermitage and sister.','bear all this to mine hermitage'],
    ],'Food and vessels are entrusted for delivery, not permanent gifts of ownership to the dwarf. Her account condemns the besieger’s murders despite his prowess.'),
    scene('The dwarf brings Liones’ message','persant-pavilion-to-departure',[
      ['gareth-dwarf','Returns and conveys the message.','there he told them all'],
      ['linet','Is found with Beaumains at Persant’s lodging.','damosel Linet'],
      ['gareth','Receives the message and takes leave.','Sir Beaumains'],
      ['persant','Escorts them a short way on an ambling hackney.','an ambling hackney'],
    ],'Persant’s hackney explicitly replaces his dead jousting horse for this escort. Gareth’s corresponding replacement is still unreported.'),
    scene('The meal at the hermitage','liones-hermitage',[
      ['gareth','Eats the provisions at the hermitage with the party.','drank the wine'],
      ['linet','Shares the meal during the approach.','ate the venison'],
    ],'The hermitage belongs to Liones; the food’s actual delivery is confirmed by its consumption. Do not merge the hermit with earlier unnamed hosts.'),
    scene('The dwarf meets the besieger','castle-dangerous-dwarf-besieger-meeting',[
      ['gareth-dwarf','Returns with the vessels and reports the champion’s approach.','with his vessel'],
      ['ironside','Questions the dwarf and boasts of matching any leading knight.','red knight of the red laundes'],
    ],'The besieger is still known by title, not the later personal name. Gareth and Linet remain at the hermitage, absent subjects of this report.'),
    scene('The dwarf refuses to disclose the name','castle-dangerous-dwarf-besieger-meeting',[
      ['gareth-dwarf','Withholds Gareth’s name and condemns shameful warfare on knights.','That will I not tell you'],
      ['ironside','Threatens a shameful death for the approaching champion.','shameful death'],
    ],'The threat does not kill Gareth or constitute his current capture. The dwarf continues to protect the identity.'),
  ]},
  {book:7,chapter:15,scenes:[
    scene('The morning departure from the hermitage','liones-hermitage-departure',[
      ['gareth','Spends the night, hears morning mass and departs on horseback.','all night lay in the hermitage'],
      ['linet','Shares the morning preparations and rides onward.','he and the damosel Linet'],
    ],'The overnight stay follows the provisions meal. The dwarf’s separate encounter is not a personal visit by the besieger to this lodging.'),
    scene('The besieged castle and the hanged knights','castle-dangerous-siege-approach',[
      ['gareth','Sees the siege and nearly forty richly armed knights hanged on trees.','nigh a forty knights'],
    ],'The bodies are already dead, not newly executed by Gareth’s arrival. The exact total is approximate and the victims unnamed.'),
    scene('Linet explains the executions','castle-dangerous-siege-approach',[
      ['linet','Explains that defeated rescuers were hanged without mercy.','put them to this shameful death'],
      ['gareth','Condemns the custom despite the knight’s prowess.','shameful customs'],
    ],'The explanation adds responsibility for the witnessed bodies. Gareth’s fear does not make him abandon the approach.'),
    scene('The coastal walls and the sycamore horn','castle-dangerous-sycamore',[
      ['gareth','Approaches the fortified coastal castle and challenge horn with Linet.','sea beat upon the one side'],
    ],'The double ditches, sea wall, ships and sycamore horn are source features. The elephant-bone horn is distinct from Pertolepe’s green horn.'),
    scene('The warning against the morning challenge','castle-dangerous-sycamore',[
      ['linet','Urges waiting until noon because the opponent’s strength is rising.','about prime'],
      ['gareth','Refuses to wait and chooses to face him at full strength.','in his most might'],
    ],'The timing is morning, not the earlier proposed two-hours-after-noon schedule. Sevenfold strength is attributed to this opponent, distinct from Gawaine’s threefold pattern.'),
    scene('The challenge sounds through the siege','castle-dangerous-sycamore',[
      ['gareth','Blows the horn so that castle and siege hear it.','all the siege and the castle rang'],
    ],'Observers emerge from tents and look from the walls. Hearing a horn does not put defenders and besiegers in one shared courtyard.'),
    scene('The besieger rides into the vale','castle-dangerous-combat-vale',[
      ['ironside','Is armed by nobles and rides out in blood-red equipment.','two barons set on his spurs'],
    ],'The earl and two barons are unnamed attendants. The little vale is visible to both sides; it is distinct from the castle interior.'),
  ]},
  {book:7,chapter:16,scenes:[
    scene('Liones at the window','castle-dangerous-vale-and-window',[
      ['linet','Points out her sister at the window.','pointed with her finger'],
      ['gareth','Sees Liones and chooses her cause.','for her I will fight'],
      ['liones','Bows and raises her hands from the window.','made curtsey to him'],
    ],'The couple see one another at a distance, not in a private conversation. The source’s bracketed their is retained as printed/transcribed rather than silently rewritten.'),
    scene('The dispute over Liones’ favour','castle-dangerous-combat-vale',[
      ['ironside','Claims Liones as his lady and cites his battles for her.','she is my lady'],
      ['gareth','Rejects the claim because the siege demonstrates her lack of welcome.','she may forbear thy fellowship'],
    ],'The besieger’s possessive claim is not mutual love or a marriage. Liones remains at the window rather than a third speaker on the field.'),
    scene('The warning of the hanged knights','castle-dangerous-combat-vale',[
      ['ironside','Uses the executed knights as a threat.','ware by yonder knights'],
      ['gareth','Says the sight increases his resolve against the cruelty.','causeth me to have courage'],
    ],'The dead remain earlier victims; the exchange does not perform another execution.'),
    scene('The two knights charge','castle-dangerous-combat-vale',[
      ['gareth','Sends Linet aside and collides so violently that both men fall stunned.','lay a great while sore astonied'],
      ['ironside','Falls as the horses’ tack breaks in the collision.','surcingles, and cruppers brast'],
    ],'Onlookers think the necks broken, but both men survive. Neither horse is explicitly killed here, unlike the Persant collision.'),
    scene('The sword battle beneath the castle','castle-dangerous-combat-vale',[
      ['gareth','Clears his horse and fights on foot.','drew their swords'],
      ['ironside','Trades blows that damage shields and armour.','great pieces off their harness'],
    ],'Both have recovered enough from the stunning to continue. The lion comparison is figurative.'),
  ]},
  {book:7,chapter:17,scenes:[
    scene('The battle continues past noon','castle-dangerous-combat-vale',[
      ['gareth','Fights past noon, rests briefly and renews the bloody struggle.','past noon'],
      ['ironside','Continues until both are breathless and bleed.','panting, blowing and bleeding'],
    ],'The fighters sometimes take each other’s swords amid confusion. Track that temporary interchange without inventing new named blades or a lasting transfer.'),
    scene('The armour hewn away','castle-dangerous-combat-vale',[
      ['gareth','Learns the experienced opponent’s tactics painfully while defending exposed sides.','taught Sir Beaumains to be wise'],
      ['ironside','Keeps the outcome uncertain until evensong.','till evensong time'],
    ],'Armour is badly cut away; no automatic reset should restore a pristine full suit during the same fight.'),
    scene('The rest upon the molehills','castle-dangerous-combat-rest',[
      ['gareth','Agrees to rest on a molehill and unlaces his helm.','two mole-hills'],
      ['ironside','Takes the agreed cooling rest.','took the cold wind'],
    ],'Each has a page standing ready to assist. Gareth’s page is not securely identified as the dwarf by this generic word, so final casting must retain that uncertainty.'),
    scene('Liones renews Gareth’s courage','castle-dangerous-vale-and-window',[
      ['gareth','Looks to Liones and renews his desire to fight.','heart waxed light and jolly'],
      ['liones','Encourages him by her expression from the window.','such countenance'],
    ],'The encouragement crosses the distance visually. It is not an unreported meeting inside her chamber.'),
    scene('Gareth disarmed and struck down','castle-dangerous-combat-vale',[
      ['ironside','Knocks Gareth’s sword free and strikes him down.','sword fell out of his hand'],
      ['gareth','Falls and is pinned by the Red Knight.','hold him down'],
    ],'The pages withdraw before combat resumes. The fall is a genuine reversal, not a final defeat or death.'),
    scene('Linet calls Gareth back to his feet','castle-dangerous-combat-vale',[
      ['linet','Calls out that her sister is watching in tears.','where is thy courage'],
      ['gareth','Rises, regains his dropped sword and renews the fight.','leapt to his sword'],
    ],'The weapon recovery is explicitly narrated here, unlike the earlier missing-mount transition.'),
    scene('The Red Knight yields','castle-dangerous-combat-vale',[
      ['gareth','Disarms and fells his opponent, then removes his helm.','smote the sword out of his hand'],
      ['ironside','Yields loudly and begs mercy.','I yield me to thy mercy'],
    ],'No killing occurs at the unhelming. The surrendered knight remains alive through the ensuing deliberation.'),
    scene('Gareth recalls the executions','castle-dangerous-combat-vale',[
      ['gareth','Says the murdered rescuers make mercy incompatible with his honour.','I may not with my worship'],
    ],'This is an expressed reluctance, not the final decision or an execution already performed.'),
    scene('The besieger explains his vow','castle-dangerous-combat-vale',[
      ['ironside','Explains a lady’s revenge request and his vow of killing Arthurian knights.','she said it was Sir Launcelot'],
      ['gareth','Allows him to explain before judgement.','Say on'],
    ],'The old lady’s brother and alleged killer are absent subjects, and the accusation is uncertain between Launcelot and Gawaine. The vow explains the murders without undoing responsibility.'),
  ]},
  {book:7,chapter:18,scenes:[
    scene('The lords petition for mercy','castle-dangerous-combat-vale',[],
      'Earls, barons and knights kneel to request mercy and offer fealty and restitution. They are a present unnamed group; their argument that deaths cannot be undone is not evidence that earlier victims revive.'),
    scene('The terms of release','castle-dangerous-combat-vale',[
      ['gareth','Grants life conditionally on submission to Liones, restitution and apologies at Arthur’s court.','upon this covenant'],
      ['ironside','Accepts the conditions and promises sureties.','all this will I do'],
    ],'Submission inside the castle and later court attendance are required future steps, not already complete at the field agreement.'),
    scene('Homage and the treatment of wounds','castle-dangerous-siege-tents',[
      ['ironside','Does homage with the nobles after assurance.','homage and fealty'],
      ['linet','Unarms and examines Gareth and stops bleeding in both men.','stinted his blood'],
      ['gareth','Receives treatment after the battle.','searched his wounds'],
    ],'Linet’s treatment is direct action. Stopping blood is not an explicit complete cure of every injury.'),
    scene('Ten days in the tents','castle-dangerous-siege-tents',[
      ['gareth','Recovers amid the besieger’s hospitality for ten days.','ten days'],
      ['ironside','Orders his household to serve Gareth during the stay.','lords and servants'],
    ],'The stay has a stated duration. Do not collapse it into the immediate evening of the duel.'),
    scene('Liones accepts restitution','castle-dangerous-liones',[
      ['ironside','Enters the castle and submits to Liones.','put him in her grace'],
      ['liones','Receives him under sureties and obtains restitution.','all her hurts were well restored'],
    ],'The agreed restitution is now completed in the narrative. Gareth is not explicitly part of this private submission.'),
    scene('The defeated knight’s report at Arthur’s court','arthur-ironside-audience',[
      ['ironside','Reaches Arthur’s court and asks Launcelot and Gawaine for mercy.','put him in the mercy'],
      ['arthur','Marvels at the unknown champion’s prowess and birth.','King Arthur and Sir Gawaine'],
      ['gawaine','Shares Arthur’s wonder without yet recognizing his brother.','we marvel much'],
      ['launcelot','Praises the champion while protecting the known identity.','full noble blood'],
    ],'Gareth remains elsewhere and is described through testimony. The besieger’s personal name is not yet disclosed in this passage.'),
    scene('Launcelot keeps Gareth’s secret','arthur-ironside-audience',[
      ['arthur','Infers that Launcelot knows the champion’s name and family.','ye know his name'],
      ['launcelot','Acknowledges knowledge but refuses disclosure under the oath.','never discover him'],
    ],'Arthur’s inference is correct, but the secret itself is still withheld. Do not release it to every court character through Launcelot’s guarded answer.'),
  ]},
  {book:7,chapter:19,scenes:[
    scene('Beaumains asks to see Liones','castle-dangerous-approach',[
      ['gareth','Asks Linet for a meeting, arms and rides to the castle.','desired of Linet'],
      ['linet','Welcomes the prospect of his seeing her sister.','I would fain ye saw her'],
    ],'The audience is requested, not yet granted.'),
    scene('The closed gate and Liones’ condition','castle-dangerous-gate-and-window',[
      ['gareth','Finds the raised drawbridge and closed gate and protests the distant reception.','drew the port close'],
      ['liones','Speaks from the window, promises fidelity but requires another year of honourable deeds.','this twelvemonth'],
    ],'They speak across a fortified boundary. Her promise and delay coexist; Gareth does not enter the castle here.'),
    scene('The dejected wandering and the poor man’s house','gareth-poor-man-lodging',[
      ['gareth','Wanders until dark, receives lodging and passes a restless night.','no rest'],
    ],'The unnamed poor man hosts him, not Gringamore. The narrative does not give a mapped route for his aimless riding.'),
    scene('Sleep beside the broad water','gareth-broad-water-lodge',[
      ['gareth','Rides next day, lies with his head on his shield and appoints the dwarf to watch.','head upon the shield'],
      ['gareth-dwarf','Receives the horse and the watching charge.','betook his horse to the dwarf'],
    ],'The wording combines an underne arrival with watching all night; retain it without imposing a precise sleep schedule.'),
    scene('Liones commissions the dwarf’s abduction','castle-dangerous-private-counsel',[
      ['liones','Orders Gringamore to seize the dwarf secretly to learn Gareth’s identity.','take his dwarf'],
      ['gringamore','Agrees to his sister’s plan.','after your intent'],
    ],'Linet is cited as knowing the dwarf can tell, but not necessarily attending this private instruction. Gareth and the dwarf are elsewhere.'),
    scene('Gringamore finds the sleeping knight','gareth-broad-water-lodge',[
      ['gringamore','Travels through day and night and finds Gareth asleep.','all the other day and the night'],
      ['gareth','Sleeps beside the water.','lying by a water'],
    ],'The elapsed pursuit is Gringamore’s journey, not a new separate year of Gareth’s exile.'),
    scene('The dwarf carried away','gringamore-abduction-route',[
      ['gringamore','Seizes the dwarf from behind and rides away in black arms.','plucked him fast under his arm'],
      ['gareth-dwarf','Calls to his lord for help while being carried off.','prayed him of help'],
    ],'The black armour belongs to Gringamore, not Percard revived or Gareth’s dead black horse restored.'),
    scene('Gareth wakes to the dwarf’s cries','gareth-broad-water-lodge',[
      ['gareth','Wakes, leaps up and sees the abductor ride out of sight.','out of his sight'],
    ],'He sees the escape but has not yet learned the abductor’s identity directly.'),
  ]},
  {book:7,chapter:20,scenes:[
    scene('The pursuit through the mires','gareth-gringamore-pursuit',[
      ['gareth','Arms and rides recklessly through dangerous marshes seeking the dwarf.','deep mires'],
    ],'Near drowning is repeated danger, not repeated death and revival. The horse remains alive despite the plunges.'),
    scene('The countryman names Gringamore','gringamore-castle-road',[
      ['gareth','Asks about a black-armoured rider with a distressed dwarf.','a little dwarf sitting behind him'],
      ['gringamore-countryman','Names Gringamore and places his castle two miles away.','but two mile'],
    ],'The local man is distinct from earlier unnamed countrymen. Gareth learns the name from this report before his gate challenge.'),
    scene('The dwarf questioned in the castle','gringamore-castle',[
      ['liones','Threatens permanent confinement unless the dwarf reveals his master’s family.','ever here to be prisoner'],
      ['linet','Joins the questioning.','Dame Linet her sister'],
      ['gareth-dwarf','Names Gareth and his kin, then asks to return.','Sir Gareth of Orkney'],
    ],'Liones now learns the withheld personal name. Linet already knows it under the earlier secrecy promise; this scene does not make her first informed now.'),
    scene('Dinner and Linet’s praise','gringamore-castle-hall',[
      ['gringamore','Dismisses the dwarf’s warning and calls for dinner.','we will go to dinner'],
      ['linet','Praises Gareth’s patience and courtesy to Liones.','goodly and meek answers'],
      ['liones','Hears her sister’s praise during the meal.','unto her sister'],
    ],'Gareth is still approaching outside. The meal’s ease does not negate the coercive detention of his companion.'),
    scene('Gareth demands his dwarf at the gate','gringamore-castle-gate-and-window',[
      ['gareth','Arrives with drawn sword and demands the dwarf’s return.','his sword drawn'],
      ['gringamore','Answers from a window using Gareth’s newly learned name.','Sir Gareth of Orkney'],
    ],'The two speak at different levels. The challenge is not yet a duel.'),
    scene('Liones asks her brother to relent','gringamore-castle-private-counsel',[
      ['liones','Requests the dwarf’s release and wishes to meet Gareth without revealing herself.','another strange lady'],
      ['gringamore','Agrees to accommodate her wishes.','I will obey'],
    ],'Gareth does not hear this plan. The proposed concealment of her identity creates a new knowledge difference.'),
    scene('Gringamore’s apology','gringamore-castle-gate',[
      ['gringamore','Comes down, apologizes and offers hospitality and the dwarf.','I cry you mercy'],
      ['gareth','First asks whether his companion will be returned.','Shall I have my dwarf?'],
    ],'The apology precedes the actual reunion. No sword fight is narrated.'),
    scene('The dwarf restored and Gareth welcomed','gringamore-castle-hall',[
      ['gareth','Dismounts, greets the dwarf and is led inside.','led him into the hall'],
      ['gareth-dwarf','Returns to service and takes his lord’s horse.','took his horse'],
      ['gringamore','Welcomes Gareth and leads him to the household.','took him by the hand'],
      ['gringamore-wife','Is present in the hall as Gringamore’s wife.','his own wife was'],
    ],'The wife is distinct from Gringamore’s sisters Liones and Linet. No personal name is supplied.'),
  ]},
  {book:7,chapter:21,scenes:[
    scene('The princesslike lady welcomes Gareth','gringamore-castle-hall',[
      ['liones','Appears richly dressed and welcomes Gareth without revealing her identity.','arrayed like a princess'],
      ['gareth','Falls in love while wishing the besieged lady were as beautiful.','would that the lady'],
    ],'The reader knows the two ladies are one person; Gareth does not yet. His failure to recognize her follows the earlier distant window sightings.'),
    scene('The brother and sister confer privately','gringamore-private-chamber',[
      ['gringamore','Tells Liones he approves the match and offers support.','called his sister'],
      ['liones','Says she wants to test Gareth further despite her obligation.','I will assay him better'],
    ],'Gareth is absent from this private conversation; the siblings’ knowledge must not leak into his current state.'),
    scene('Gringamore offers his sister’s favour','gringamore-castle',[
      ['gringamore','Assures Gareth of his sister’s love and offers a continuing stay.','my sister'],
      ['gareth','Accepts, recalling his promise to remain near for a year.','this twelvemonth'],
    ],'The assurance does not yet explicitly name this sister as the rescued lady. The offered long stay is an intention, not an elapsed year.'),
    scene('The lovers pledge fidelity','gringamore-castle',[
      ['gareth','Kisses the lady and shares her joy.','kissed her many times'],
      ['liones','Pledges lifelong exclusive love.','love him and none other'],
    ],'This is a present mutual pledge; the lifetime language is not the characters’ deaths or formal marriage.'),
    scene('Liones discloses her identity','gringamore-castle',[
      ['liones','Reveals that she is the rescued lady and admits commissioning the dwarf’s seizure.','the same lady'],
      ['gareth','Learns her identity and the explanation for his companion’s abduction.','told Sir Gareth all the truth'],
    ],'Castle Perilous and earlier Castle Dangerous belong to the same lady’s home in this account; retain the name variation without inventing a second rescue.'),
  ]},
  {book:7,chapter:22,scenes:[
    scene('The lovers plan a secret meeting','gringamore-castle',[
      ['liones','Fetches Linet and proposes joining Gareth before midnight.','a little afore midnight'],
      ['linet','Is brought before Gareth after the identity disclosure.','fetch tofore him Linet'],
      ['gareth','Renews the love pledge and agrees to the meeting.','troth-plight each other'],
    ],'Their plan becomes known, but the source does not name a particular eavesdropper. Neither is formally married yet.'),
    scene('Linet plans to prevent the encounter','gringamore-linet-counsel',[
      ['linet','Uses craft to prevent the planned sexual encounter before marriage.','until they were married'],
    ],'Her purpose is stated by the narrator. The later assault is a contrivance, not an ordinary unconnected castle intruder.'),
    scene('Gareth’s couch in the hall','gringamore-hall-bed',[
      ['gareth','Insists on lodging in the hall and lies on a prepared feather bed.','no farther than the hall'],
    ],'Others withdraw to rest. The bed is in the hall, distinct from Linet’s private chamber.'),
    scene('Liones comes before midnight','gringamore-hall-bed',[
      ['liones','Comes wrapped in ermine and lies beside Gareth.','a mantle furred with ermine'],
      ['gareth','Begins kissing her.','began to kiss her'],
    ],'The encounter is mutual, but consummation is interrupted before the text describes it.'),
    scene('The armed intruder and the thigh wound','gringamore-hall-combat',[
      ['linet-constructed-knight','Approaches with a gisarme and wounds Gareth’s thigh.','through the thick of the thigh'],
      ['gareth','Leaps from bed with his sword to meet the threat.','gat in his hand his sword'],
    ],'The wound severs veins and sinews and is serious. The anonymous knight’s exact nature is unresolved; do not supply an invented human biography.'),
    scene('The intruder beheaded and Gareth falls bleeding','gringamore-hall-combat',[
      ['gareth','Beheads the attacker, then collapses with blood loss.','lay as he had been dead'],
      ['linet-constructed-knight','Is beheaded before Linet’s later restoration.','smote off his head'],
    ],'Gareth only appears dead. The attacker’s explicit magical restoration next differs from an unsupported resurrection used to reconcile unrelated source contradictions.'),
    scene('Gringamore answers the cry','gringamore-hall',[
      ['liones','Cries for help and denies causing the attack.','nor by mine assent'],
      ['gringamore','Comes down, denies his involvement and helps stop the blood.','staunched his bleeding'],
      ['gareth','Receives care while gravely wounded.','Sir Gareth so shamefully wounded'],
    ],'Neither sibling yet claims the magical deed. The source’s awkward Sir address is preserved rather than silently converted into new dialogue.'),
    scene('Linet restores the severed head','gringamore-hall',[
      ['linet','Anoints the severed parts and joins the head to the body.','set it together'],
      ['linet-constructed-knight','Rises after restoration and is taken to Linet’s chamber.','the knight arose'],
      ['gareth','Witnesses Linet’s intervention.','so did Sir Gareth'],
      ['gringamore','Sees the restoration.','All this saw Sir Gringamore'],
      ['liones','Witnesses the same event.','Dame Liones'],
    ],'The restoration is witnessed and explicit. The knight leaves the hall for Linet’s chamber, not for an invented final burial.'),
    scene('Linet avows her intervention','gringamore-hall',[
      ['gareth','Accuses Linet of an unexpected wrong.','I weened ye would not'],
      ['linet','Acknowledges the intervention and justifies it as honourable.','I will avow'],
    ],'Her justification does not erase the real thigh injury.'),
    scene('The tenth-night appointment','gringamore-castle',[
      ['gareth','Nearly recovers and keeps armour and sword near his bed for another meeting.','nigh whole'],
      ['liones','Agrees to come on the tenth night.','tenth night after'],
    ],'The body gives a tenth-night appointment despite the following heading’s next-night wording. Near recovery is not complete healing.'),
  ]},
  {book:7,chapter:23,scenes:[
    scene('The second interruption','gringamore-hall-bed',[
      ['liones','Arrives as promised, warns Gareth and helps him arm.','good help of Dame Liones'],
      ['gareth','Fights the returning knight and reopens his old wound.','old wound brast again'],
      ['linet-constructed-knight','Returns armed to interrupt the lovers.','an armed knight coming'],
    ],'The old wound is the same thigh injury, not a new anatomical wound. The twenty torches describe light, not twenty named guards.'),
    scene('The head cut apart and thrown into the ditch','gringamore-hall-and-ditch',[
      ['gareth','Beheads the knight, cuts the head apart and throws the pieces through a window.','into the ditches'],
      ['linet-constructed-knight','Is beheaded again before the second restoration.','struck off his head'],
    ],'The fragments move outside into the ditch; the body remains distinct. Keep descriptions non-graphic in art planning.'),
    scene('Gareth collapses from the reopened wound','gringamore-hall',[
      ['gareth','Swoons while nearly unarmed and is revived with a drink.','gave him a drink'],
      ['liones','Cries out in grief.','Dame Liones cried'],
      ['gringamore','Responds and helps Gareth recover consciousness.','he awaked Sir Gareth'],
    ],'The deadly swoon is not actual death. Liones’s distress likewise does not certify her death.'),
    scene('Linet gathers and restores the head','gringamore-hall',[
      ['linet','Retrieves the fragments, anoints and reunites them.','set them together again'],
      ['gareth','Rebukes her repeated intervention and has his bleeding stopped.','staunched of his bleeding'],
    ],'The text explicitly restores the head again. It does not supply a new personal identity for a second unrelated knight.'),
    scene('The leeches’ warning','gringamore-castle-sickroom',[],
      'Unnamed healers say only those who caused the enchanted wound can fully heal it. Their diagnosis is reported medical knowledge; complete healing has not occurred yet.'),
    scene('The three brothers yield at Pentecost','carlion-pentecost-court',[
      ['pertolepe','Submits with fifty knights.','Green Knight with fifty knights'],
      ['perimones','Submits with sixty knights.','three score knights'],
      ['persant','Submits with a hundred knights.','an hundred knights'],
      ['arthur','Hears their testimony but still wonders about Beaumains’s lineage.','of what lineage'],
    ],'The Green Knight now brings fifty rather than his earlier thirty; preserve the changed count. The narrative calls this next Pentecost without reconciling all elapsed intervals; Gareth remains away at Gringamore’s.'),
    scene('Ironside arrives before Carlion','carlion-outside-court',[
      ['launcelot','Announces a lord approaching with six hundred knights.','six hundred knights'],
      ['arthur','Goes outside Carlion to receive him.','out of Carlion'],
      ['ironside','Names himself and offers service with five hundred knights.','my name is Sir Ironside'],
    ],'Ironside’s personal name is disclosed here. The passage gives six hundred at arrival and five hundred in his own offer; retain both without invented losses or detachments.'),
    scene('Arthur offers Ironside a changed allegiance','carlion-outside-court',[
      ['arthur','Offers honour and eventual Round Table membership on condition of ending murder.','no more a murderer'],
      ['ironside','Says he has renounced the customs and asks to apologize to Launcelot and Gawaine.','ask them forgiveness'],
    ],'The membership is offered, not an already performed ceremony. His explanation repeats an old motive without exonerating the murders.'),
    scene('Ironside asks forgiveness','carlion-outside-court',[
      ['ironside','Kneels and requests forgiveness from both former targets.','kneeled down'],
      ['launcelot','Receives the apology.','unto Sir Launcelot'],
      ['gawaine','Is present for the joint request.','to Sir Gawaine'],
    ],'The pardon follows in the next chapter; the request alone is not its acceptance.'),
  ]},
  {book:7,chapter:24,scenes:[
    scene('Forgiveness and the search for Beaumains','carlion-court',[
      ['launcelot','Grants forgiveness with Gawaine and asks where Beaumains can be found.','God forgive you, and we do'],
      ['gawaine','Joins the pardon and request for information.','all at once'],
      ['ironside','Admits he does not know the wandering champion’s location.','I cannot tell you'],
    ],'Ironside’s limited knowledge does not override the narrator’s knowledge of Gareth’s lodging. The colour-knights praise an absent rescuer.'),
    scene('The promise of Round Table fellowship','carlion-court',[
      ['arthur','Promises to admit the submitted lords together when Beaumains is found.','as soon as ever I meet with him'],
    ],'The conditional future ceremony is distinct from the current audience; do not advance membership solely from this promise.'),
    scene('Arthur learns of Percard’s death','carlion-court',[
      ['arthur','Asks after the missing Black Knight and regrets the death.','I hear not of the Black Knight'],
      ['pertolepe','Names Percard and confirms Beaumains killed him.','Sir Beaumains slew him'],
    ],'The dead fourth brother is not included in the living submission or promised admission. The court knew the four brothers earlier as opponents.'),
    scene('The passage of the Mortaise named','carlion-court',[
      ['pertolepe','Names the Mortaise passage and assigns Gherard to drowning and Arnold to the land death.','water of Mortaise'],
    ],'This later report resolves the earlier name-order uncertainty: Gherard le Breusse is the eldest killed in water; Arnold le Breusse the second killed on land. The spelling variants are retained.'),
  ]},
  {book:7,chapter:25,scenes:[
    scene('The Queen of Orkney arrives at dinner','carlion-feast-hall',[
      ['margawse','Arrives with a large retinue and receives her sons’ greetings.','queen of Orkney'],
      ['gawaine','Kneels for his mother’s blessing.','Sir Gawaine'],
      ['agravaine','Greets his mother with his brothers.','Sir Agravaine'],
      ['gaheris','Kneels to the queen.','Gaheris arose'],
    ],'The narrator says the three have not seen her for fifteen years. Preserve that duration without imposing a repaired family chronology.'),
    scene('Morgawse demands her son','carlion-feast-hall',[
      ['margawse','Demands Gareth and condemns his treatment in the kitchen.','my young son Sir Gareth'],
      ['arthur','Admits he did not recognize the youth.','Nor I, said the king'],
      ['gawaine','Says he likewise failed to recognize his brother.','I knew him not'],
    ],'The mother’s declaration makes the kinship public. Gareth is absent; the question of his whereabouts remains unresolved.'),
    scene('Arthur explains the three gifts','carlion-feast-hall',[
      ['arthur','Recounts the arrival and requests and asks why he was not warned of Gareth’s coming.','done me to wit'],
    ],'The remembered leaning on attendants is not a fresh physical entrance. Margawse and her sons listen at the current feast.'),
    scene('The equipment sent from Orkney','carlion-feast-hall',[
      ['margawse','Says she sent Gareth richly supplied with horse, armour and money.','gold and silver plenty'],
      ['arthur','Explains that the court saw the rich equipment only on his departure.','there came a dwarf'],
    ],'The report supplies the earlier source of the gear, not new gifts handed over at this audience.'),
    scene('Morgawse considers Kay’s name','carlion-feast-hall',[
      ['margawse','Says Fair-hands fitted Gareth more accurately than Kay understood.','more righteously than he weened'],
    ],'Kay is named as the earlier mocker; this speech does not independently establish his exact position in the hall.'),
    scene('Arthur promises a search','carlion-feast-hall',[
      ['arthur','Promises that Gareth will be found if he is within the seven realms.','he shall be found'],
    ],'The source’s Sir address is retained. A promised search is not a successful reunion yet.'),
  ]},
  {book:7,chapter:26,scenes:[
    scene('The proposal to summon Liones','carlion-council',[
      ['gawaine','Offers to seek Gareth with his brothers.','seek our brother'],
      ['launcelot','Instead advises summoning Liones.','shall ye not need'],
      ['bawdwin-britain','Joins the proposal for a messenger.','Sir Baudwin of Britain'],
      ['arthur','Approves the plan.','This is well said'],
    ],'Baudwin is treated as the spelling variant of the earlier Bawdwin pending final identity approval. The brothers’ proposed search is superseded, not actually launched here.'),
    scene('The messenger reaches the Castle Perilous','castle-dangerous-message',[
      ['liones','Is summoned from Gringamore’s and promises to follow the messenger to court.','she would come after'],
      ['arthur-liones-messenger','Delivers Arthur’s letter after travelling to her castle.','goodly letters'],
    ],'She is fetched from another lodging; do not conflate Gringamore’s island castle with her besieged home merely because the messenger first arrives there.'),
    scene('Gareth devises the tournament announcement','gringamore-castle',[
      ['liones','Explains the summons and asks what to say.','what shall I say'],
      ['gareth','Asks her to conceal his whereabouts and proposes an Assumption tournament.','in no wise be ye aknowen'],
      ['gringamore','Is present when Liones returns to discuss the summons.','to Sir Gringamore and to Sir Gareth'],
    ],'The marriage-and-land prize and married victor’s alternative are a proposed proclamation, not an actual marriage or transfer now.'),
    scene('Liones announces the Assumption tournament','carlion-royal-audience',[
      ['liones','Falsely says she cannot locate Gareth and announces the tournament.','she could not tell'],
      ['arthur','Accepts the advice and prepares for the contest.','well advised'],
      ['margawse','Questions Liones about her son.','Queen of Orkney'],
    ],'Liones knows where Gareth is and intentionally conceals it. Do not replace the deception with true ignorance.'),
    scene('The return to Gringamore’s island','gringamore-avilion-castle',[
      ['liones','Returns to Avilion and reports the arrangements.','Isle of Avilion'],
      ['gareth','Says his wound has never completely healed.','never thoroughly whole'],
    ],'The island is explicitly Gringamore’s home, while Castle Perilous is described nearby. Do not assign a modern Avalon identification or pretend the reopened wound was already cured.'),
    scene('Linet heals Gareth’s wound','gringamore-avilion-castle',[
      ['linet','Promises full recovery within fifteen days and applies ointment and salve.','within these fifteen days'],
      ['gareth','Is restored to freshness and vigour by her treatment.','never so fresh nor so lusty'],
    ],'The required healer is now the same person who caused the enchanted injury. This completes the earlier healers’ condition.'),
    scene('The summons to Gareth’s allies','gringamore-avilion-castle',[
      ['linet','Advises calling Persant and Ironside with their forces.','summon him and his knights'],
    ],'These are messages to absent allies, not the whole army materializing in the sickroom.'),
    scene('The allies undertake the castle’s side','castle-dangerous-tournament-council',[
      ['ironside','Explains the allied pledge to contest Arthur’s knights.','Sir Ironside said'],
      ['persant','Supports preparation for the difficult opposition.','Sir Persant'],
      ['gareth','Approves the arrangements while warning of the opponents’ quality.','most noble knights'],
      ['liones','Is addressed with Gareth at the council.','Dame Liones'],
    ],'The allies have already submitted to Arthur, but the tournament puts them on the castle’s opposing side without constituting renewed war.'),
    scene('The tournament proclaimed abroad','narrative-commentary',[],
      'The cry reaches the listed countries with two months until Assumption. These are audience regions for the proclamation, not places the whole cast visits simultaneously.'),
    scene('The knights gathering for the castle','castle-dangerous-tournament-muster',[],
      'The source lists castle supporters including adult Tristram, Carados and Turquine. Their active presence conflicts with earlier deaths or later birth narratives in reading order; preserve that discontinuity. Dinadan is listed here and again on Arthur’s side next chapter; do not silently create two Dinadans.'),
  ]},
  {book:7,chapter:27,scenes:[
    scene('Arthur’s company arrives','castle-dangerous-arthur-muster',[
      ['arthur','Arrives with the enumerated royal and Round Table company.','there came with King Arthur'],
    ],'The full named roster needs individual final casting. Uwaine le Blanchemains and Uwaine les Avoutres are separately named; Galahault is the older prince, not Grail Galahad. Dinadan’s placement differs from the preceding muster.'),
    scene('Provision for both tournament parties','castle-dangerous-tournament-provision',[
      ['liones','Provisions her party and permits paid supplies for Arthur’s company.','for gold and silver'],
    ],'The two camps have different lodging arrangements. Shared provisions do not put both armies inside her private chamber.'),
    scene('Gareth asks that his identity remain secret','castle-dangerous-private-council',[
      ['gareth','Asks Liones and the named allies to treat him as an ordinary unknown knight.','neither at the beginning neither at the ending'],
    ],'The confidants know his name already. This is a renewed secrecy plan, not their first discovery or universal loss of memory.'),
    scene('The loan of the changing ring','castle-dangerous-private-council',[
      ['liones','Lends the colour-changing, blood-preserving ring and asks its return.','let me have it again'],
      ['gareth','Accepts its usefulness for disguising his appearance.','I shall not be known'],
    ],'Her later give wording coexists with an explicit return request. Track this as temporary custody; the ring changes colours and prevents blood loss, not all possible physical harm.'),
    scene('The bay courser, armour and sword','castle-dangerous-equipment',[
      ['gringamore','Gives Gareth a bay courser, sound armour and an inherited sword.','a bay courser'],
      ['gareth','Receives the tournament equipment.','gave Sir Gareth'],
    ],'This explicit resupply replaces earlier dead mounts and damaged armour. The sword’s former owner is described retrospectively, not introduced alive.'),
    scene('The queens and the Assumption festivities','castle-dangerous-assumption',[
      ['arthur','Is present two days before the feast.','two days to-fore'],
      ['guenever','Arrives for the festivities.','Queen Gwenever'],
      ['margawse','Attends as Gareth’s mother.','Queen of Orkney'],
    ],'Mass and matins precede the heralds’ call on Assumption. No exact year is established.'),
    scene('Epinogrus and Sagramore open the jousts','castle-dangerous-tournament-field',[
      ['epinogrus','Rides from the castle and breaks his spear against Sagramore.','Sir Epinogrus'],
      ['sagramore','Meets the king of Northumberland’s son.','Sir Sagramore le Desirous'],
    ],'Broken spears do not establish either man’s death or unhorsing.'),
    scene('Palamides and Gawaine fall together','castle-dangerous-tournament-field',[
      ['palomides','Collides with Gawaine and falls with his mount.','Sir Palamides'],
      ['gawaine','Falls and is rescued by his party.','both the good knights'],
    ],'Both sides rescue their men. Neither horse is explicitly killed.'),
    scene('The encounters of the brothers','castle-dangerous-tournament-field',[
      ['safere','Meets Agravaine and unhorses him.','Sir Safere smote down Agravaine'],
      ['agravaine','Falls in the encounter with Safere.','Agravaine'],
      ['gaheris','Encounters Segwarides.','Sir Gaheris encountered'],
      ['segwarides','Meets Gaheris in the second encounter.','Sir Segwarides'],
    ],'The closing clause is grammatically incomplete about Segwarides’s outcome. Do not invent a definitive second winner from the broken phrasing.'),
    scene('Uwaine unhorses Malegrine','castle-dangerous-tournament-field',[
      ['uwaine-morgan-son','Overthrows Malegrine.','Sir Uwaine le Blanchemains'],
      ['malegrine','Nearly breaks his neck in the fall.','almost broke his neck'],
    ],'The near-fatal description does not certify death.'),
  ]},
  {book:7,chapter:28,scenes:[
    scene('Brian and Grummore enter the jousts','castle-dangerous-tournament-field',[
      ['brian-isles','Enters the encounter with Aglovale.','Sir Brian de les Isles'],
      ['aglovale','Meets the castle knights.','Sir Aglovale'],
      ['grummore','Is unhorsed by Tor.','Sir Grummore Grummursum'],
      ['tor','Throws Grummore.','Sir Tor smote down'],
    ],'The compact sentence does not securely describe every pairing beyond Tor’s explicit stroke.'),
    scene('Carados and Turquine meet the brothers of Galis','castle-dangerous-tournament-field',[
      ['carados-dolorous-tower','Trades broken spears with Percivale.','Sir Carados of the dolorous tower'],
      ['percivale','Meets Carados.','Sir Percivale with Sir Carados'],
      ['turquine','Falls with Lamorak and is remounted.','Sir Turquine with Sir Lamorak'],
      ['lamorak','Falls in the mutual overthrow and is remounted.','horsed them again'],
    ],'The source’s active dead brothers are a documented chronology conflict. Do not erase their earlier deaths or invent resurrection.'),
    scene('Arnold and Gauter meet Brandiles and Kay','castle-dangerous-tournament-field',[
      ['arnold-cornwall','Jousts with the four-man group.','Sir Arnold'],
      ['gauter-cornwall','Joins his brother in the encounter.','Sir Gauter'],
      ['brandiles','Meets the castle brothers with Kay.','Sir Brandiles'],
      ['kay','Breaks his spear in the group encounter.','Sir Kay'],
    ],'Arnold of Cornwall is not the dead Arnold le Breusse. All four break spears; no deaths are stated.'),
    scene('Tristram’s company takes the field','castle-dangerous-tournament-field',[
      ['tristram','Unhorses Bedivere.','Sir Tristram'],
      ['bedivere','Falls with his horse.','Sir Bedivere was smitten'],
      ['sadok','Is overthrown by Petipase.','Sir Sadok was overthrown'],
      ['petipase-winchelsea','Meets Sadok successfully.','Sir Petipase'],
      ['dinas-seneschal','Is unhorsed by Uwaine les Avoutres.','Sir Dinas, the Seneschal'],
      ['uwaine-les-avoutres','Overthrows Dinas.','Uwaine les Avoutres'],
    ],'Dinas is distinct from Dinadan despite the preceding roster’s wording. Uwaine les Avoutres is distinct from the separately listed le Blanchemains.'),
    scene('Persant and Pertolepe meet Launcelot and Lionel','castle-dangerous-tournament-field',[
      ['persant','Is unhorsed by Launcelot.','smote Sir Persant'],
      ['launcelot','Throws Persant and horse.','Sir Launcelot du Lake'],
      ['pertolepe','Unhorses Lionel.','Green Knight, smote down Sir Lionel'],
      ['lionel','Falls under Pertolepe’s stroke.','Sir Lionel'],
    ],'Heralds witness and record the encounters. Their records do not imply every spectator knows Gareth’s identity.'),
    scene('Perimones and Ector fall together','castle-dangerous-tournament-field',[
      ['perimones','Falls with Ector in a mutual overthrow.','Sir Perimones'],
      ['ector-de-maris','Falls with his horse in the collision.','both their horses and they fell'],
    ],'Neither is explicitly dead or permanently disabled.'),
    scene('Ironside and Gareth enter the jousts','castle-dangerous-tournament-field',[
      ['ironside','Collides with Bors; both mounts fall.','Red Knight and Sir Bors'],
      ['bors-younger','Falls in the encounter with Ironside.','horses fell grovelling'],
      ['gareth','Unhorses Bleoberis despite the broken opposing spear.','Sir Bleoberis fell'],
      ['bleoberis','Falls after striking Gareth.','brake his spear upon Sir Gareth'],
    ],'Gareth’s borrowed ring protects against bleeding and disguises him. His current mount is Gringamore’s bay courser.'),
    scene('Gareth’s course with one spear','castle-dangerous-tournament-field',[
      ['gareth','Unhorses the listed knights with one spear.','All these he bare down'],
    ],'Galihodin, Galihud, Dinadan, La Cote Male Taile, Sagramore and Dodinas are present opponents needing individual final casting. No deaths are specified.'),
    scene('The changing colours conceal the knight','castle-dangerous-tournament-field',[
      ['agwisance-ireland','Observes the changing colours without recognizing Gareth.','King Agwisance of Ireland'],
      ['gareth','Appears in differing colours at successive courses.','he changed his colour'],
    ],'The same man changes appearance; do not create green, blue and yellow duplicate characters.'),
    scene('Gareth unhorses the kings','castle-dangerous-tournament-field',[
      ['gareth','Overthrows Agwisance, Carados, Uriens and Bagdemagus.','in the same wise'],
      ['agwisance-ireland','Falls with saddle and all.','saddle and all'],
      ['carados-scotland-king','Is unhorsed as king of Scotland.','King Carados of Scotland'],
      ['uriens','Falls in Gareth’s sequence of victories.','King Uriens'],
      ['bagdemagus','Is thrown with his horse.','Sir Bagdemagus'],
    ],'King Carados of Scotland is distinct from Carados of the Dolorous Tower. Preserve Agwisance’s Irish title without silently merging every earlier Scottish or Irish king.'),
    scene('Meliganus and Galahault challenge Gareth','castle-dangerous-tournament-field',[
      ['meliagrance','Breaks a spear on Gareth as Bagdemagus’s son.','Meliganus'],
      ['galahault-surluse','Reels under Gareth’s blow and is saved from falling by attendants.','had not his men recovered him'],
      ['gareth','Meets both challenges.','Knight with the many colours'],
    ],'Meliganus/Meliaganus are source name variants subject to final identity review. The noble prince Galahault is not the later Grail knight.'),
    scene('Launcelot declines to oppose the unknown knight','castle-dangerous-royal-view',[
      ['arthur','Asks Launcelot to encounter the changing knight.','prayed him to encounter'],
      ['launcelot','Refuses to deprive the hard-working knight of the day’s honour.','this day he shall have the honour'],
    ],'Launcelot proposes a possible romantic motive but does not yet explicitly confirm identity. The request does not result in a duel.'),
  ]},
  {book:7,chapter:29,scenes:[
    scene('The sword tournament begins','castle-dangerous-tournament-field',[
      ['lamorak','Fights Ironside in the sword melee.','betwixt Sir Lamorak and Sir Ironside'],
      ['ironside','Contests Lamorak.','Sir Ironside'],
      ['palomides','Fights Bleoberis.','Palamides and Bleoberis'],
      ['bleoberis','Meets Palomides in the melee.','Bleoberis'],
      ['tristram','Pulls Gawaine from his horse.','pulled Sir Gawaine'],
      ['gawaine','Spends a long time on foot and hard pressed.','long upon foot'],
    ],'The melee follows the spear courses; earlier unhorsed men can return without a new death-and-revival sequence.'),
    scene('Carados and Turquine assail Launcelot','castle-dangerous-tournament-field',[
      ['launcelot','Fights both brothers together.','fought with them both'],
      ['turquine','Exchanges blows with Launcelot.','he smote Sir Turquine'],
      ['carados-dolorous-tower','Joins his brother against Launcelot.','Sir Carados his brother'],
    ],'This is another active appearance within the documented reading-order death conflict, not a newly authorized resurrected state.'),
    scene('Gareth separates the three knights','castle-dangerous-tournament-field',[
      ['gareth','Breaks the opponents apart without striking Launcelot.','no stroke would he smite'],
      ['launcelot','Infers the considerate knight may be Gareth.','deemed it should be'],
    ],'The inference is qualified. Carados and Turquine are the two opponents displaced, not two new unnamed knights.'),
    scene('Gareth unhelms Gawaine','castle-dangerous-tournament-field',[
      ['gareth','Gets the better of Gawaine and removes his helm.','put off his helm'],
      ['gawaine','Is unhelmed by his disguised brother.','his brother Sir Gawaine'],
    ],'The same treatment is applied to five or six unnamed knights; that approximate count is not six named deaths.'),
    scene('Tristram asks the changing knight’s identity','castle-dangerous-tournament-field',[
      ['tristram','Asks the allies who the changing knight is.','What is his name'],
      ['ironside','Discloses Gareth’s name and kinship to Tristram.','his right name is Sir Gareth'],
      ['persant','Is present in the identity discussion.','Sir Persant of Inde'],
    ],'The allies break the requested secrecy for this listener, but the entire royal court has not heard the exchange.'),
    scene('The allies ride to support Gareth','castle-dangerous-tournament-field',[
      ['tristram','Joins the group supporting Gareth.','Sir Tristram, Sir Ironside, Sir Persant'],
      ['ironside','Rides to the champion’s aid.','help Sir Gareth'],
      ['persant','Joins with a brother.','and his brother'],
    ],'The brother is not named in this sentence, so do not choose Pertolepe or Perimones without further evidence.'),
    scene('The dwarf holds the ring during Gareth’s drink','castle-dangerous-field-edge',[
      ['gareth','Removes the ring while adjusting his helm and drinking, then rides back without it.','left his ring with his dwarf'],
      ['gareth-dwarf','Keeps the ring and welcomes the prospect of recognition.','he should be known'],
    ],'The ring physically leaves Gareth; its disguise and blood-preserving protection no longer apply to him merely because he owns the loan temporarily.'),
    scene('The knight in yellow arms','castle-dangerous-tournament-field',[
      ['gareth','Appears consistently yellow and continues the melee.','in yellow colours'],
      ['arthur','Recognizes the same rider by his hair but still asks who he is.','saw by his hair'],
    ],'Consistent colour permits identification; it does not mean he has already announced his personal name.'),
  ]},
  {book:7,chapter:30,scenes:[
    scene('Arthur sends the heralds','castle-dangerous-royal-view',[
      ['arthur','Orders heralds to inspect the now consistently yellow knight.','ride about him'],
    ],'Other queried knights deny knowledge, whether through ignorance or concealment; the source does not classify each denial.'),
    scene('The name written on the helm','castle-dangerous-tournament-field',[
      ['gareth','Is identified by the gold inscription on his helm.','This helm is Sir Gareth of Orkney'],
    ],'A herald reads and publicly proclaims the name and Lot’s sonship. The identification becomes shared public knowledge here.'),
    scene('Gareth fights free of the crowd','castle-dangerous-tournament-field',[
      ['gareth','Strikes down Sagramore and Gawaine while trying to escape recognition.','smote down Sir Sagramore'],
      ['sagramore','Falls under Gareth’s stroke.','Sir Sagramore'],
      ['gawaine','Protests being struck by his recognized brother.','O brother'],
    ],'Gawaine now knows the rider’s identity; his earlier uncertainty is resolved.'),
    scene('The ring recovered from the dwarf','castle-dangerous-field-edge',[
      ['gareth','Blames the dwarf and demands the ring to conceal himself again.','give it me anon again'],
      ['gareth-dwarf','Returns the ring.','he took it him'],
    ],'This is a new custody transfer back to the wearer, restoring the magical disguise.'),
    scene('Gareth escapes Gawaine in the forest','gareth-gawaine-forest-pursuit',[
      ['gareth','Rides into the forest and loses his pursuing brother.','Sir Gawaine wist not'],
      ['gawaine','Follows but loses Gareth’s location.','rode after'],
    ],'The ring obscures recognition and the route defeats pursuit; do not make it an unsupported literal teleport.'),
    scene('The decision to return Liones’ ring','gareth-forest-halt',[
      ['gareth-dwarf','Advises returning the loaned ring now that pursuit has passed.','send my lady Dame Liones her ring'],
      ['gareth','Hands it over with a message of fidelity and intended return.','now have it here'],
    ],'Gareth again loses the ring’s protection and disguise. The ring is sent to its lender, not abandoned in the forest.'),
    scene('The dwarf delivers the ring and returns','liones-ring-delivery-route',[
      ['gareth-dwarf','Delivers the errand and returns to Gareth.','came again unto Sir Gareth'],
      ['liones','Asks after Gareth and hears he will return soon.','Where is my knight'],
    ],'The visit to Liones and return to the forest are sequential endpoints, not a joint meeting of all three.'),
    scene('The storm and the castle in the forest','gareth-storm-castle-approach',[
      ['gareth','Rides exhausted into night during a thunderstorm and hears castle watchers.','waits upon the walls'],
    ],'The new castle is not named yet. He and his bay courser need rest after the day’s tournament; no magical ring remains on him.'),
  ]},
  {book:7,chapter:31,scenes:[
    scene('The porter refuses lodging','duke-rowse-barbican',[
      ['gareth','Requests shelter for Arthur’s sake despite a porter’s refusal.','for the love of King Arthur'],
      ['rowse-porter','Initially refuses admission.','no lodging here'],
    ],'This porter is not one of Launcelot’s bridge or dungeon porters. The new castle is still unnamed.'),
    scene('The duchess speaks from the gate tower','duke-rowse-gate-tower',[
      ['rowse-porter','Reports the waiting traveller to the duchess.','went unto the duchess'],
      ['rowse-duchess','Orders admission and appears above the gate by torchlight.','tower over the gate'],
      ['gareth','Asks rest before any required battle.','mine horse be weary'],
    ],'The duchess is above and Gareth outside. The duke has not returned or personally received him.'),
    scene('The condition of yielding to the Duke de la Rowse','duke-rowse-gate',[
      ['rowse-duchess','Names the duke and requires future submission wherever Gareth meets him.','Duke de la Rowse'],
      ['gareth','Accepts conditional submission while reserving defence against harm.','he will do me no harm'],
    ],'The future condition does not make him a current bound prisoner or guarantee he must accept murder.'),
    scene('The drawbridge lowered and supper in the hall','duke-rowse-hall',[
      ['rowse-duchess','Lowers the bridge and offers generous hospitality.','let the drawbridge down'],
      ['gareth','Enters, unarms, eats and sleeps in the hall.','rested him all night'],
    ],'His horse goes separately to the stable. The open drawbridge replaces the earlier blocked approach.'),
    scene('Gareth names himself before departure','duke-rowse-hall',[
      ['gareth','Hears mass, breakfasts and gives his name before leaving.','Gareth of Orkney'],
      ['rowse-duchess','Recognizes him as Liones’s rescuer after the disclosure.','Then knew she well'],
    ],'The duchess learns the identity now. No narrated meeting with the duke occurs during the lodging.'),
    scene('Bendelaine’s challenge on the mountain','bendelaine-mountain-road',[
      ['bendelaine','Demands a joust or captivity.','Sir Bendelaine'],
      ['gareth','Accepts the encounter.','Then will I joust'],
    ],'Bendelaine is a new opponent, distinct from the Duke de la Rowse.'),
    scene('Bendelaine wounded and returns to die','bendelaine-road-to-castle',[
      ['gareth','Runs Bendelaine through the body.','throughout the body'],
      ['bendelaine','Rides home and dies at his castle.','there died'],
    ],'The death occurs after the return, not necessarily at the impact point. Gareth does not share that final castle chamber.'),
    scene('The twenty retainers attack','bendelaine-castle-approach',[
      ['gareth','Approaches seeking rest and faces twenty men with only his sword and shield.','he had no spear'],
    ],'The retainers recognize their lord’s killer and attack. The absent spear is explicit; do not keep it equipped after the fatal joust.'),
  ]},
  {book:7,chapter:32,scenes:[
    scene('The retainers kill Gareth’s horse','bendelaine-castle-approach',[
      ['gareth','Loses his horse to the coordinated attack and defends on foot.','with spears they slew his horse'],
    ],'The bay courser supplied by Gringamore is killed here. The returned ring no longer protects the rider from this episode’s ordinary hazards.'),
    scene('Four escape and Gareth takes another horse','bendelaine-castle-approach',[
      ['gareth','Kills sixteen attackers, four flee, and takes one of their horses.','till they were but four'],
    ],'This explicit captured mount supplies the next ride. Do not revive the bay courser or silently assign the new horse a colour.'),
    scene('The castle of the mourning ladies','brown-knight-castle-approach',[
      ['gareth','Hears mourning and questions a passing page.','What noise is this'],
      ['widows-castle-page','Describes thirty widows and the Brown Knight without Pity.','thirty ladies'],
    ],'The page reports the danger before pointing out the actual arrival. The widows are not all given personal names.'),
    scene('The Brown Knight without Pity slain','brown-knight-castle-approach',[
      ['widows-castle-page','Points out the approaching enemy.','yonder he cometh'],
      ['gareth','Jousts and kills him through the body.','stark dead'],
      ['brown-knight-without-pity','Breaks his spear and dies in the encounter.','brown knight brake his spear'],
    ],'The death is explicit. The text does not narrate a replacement spear’s supply to Gareth between his earlier weaponless defence and this new joust; keep that equipment gap visible.'),
    scene('The poor hospitality of the widows','widows-castle',[
      ['gareth','Asks to rest and receives modest hospitality.','repose him'],
      ['widows-castle-page','Explains that he has killed their enemy.','Make him good cheer'],
    ],'The initial refusal reflects poverty, not renewed enmity. The widows are the freed household, distinct from the earlier sixty silk-working captives.'),
    scene('The thirty tombs and the summons to Arthur','widows-castle-church',[
      ['gareth','Sees the widows mourning their husbands’ tombs and sends them to Arthur at Pentecost.','next feast of Pentecost'],
    ],'Thirty dead husbands remain historical victims, not present living characters. The requested future feast differs from the subsequent Michaelmas wedding attendance.'),
    scene('The Duke de la Rowse’s challenge','duke-rowse-mountain-road',[
      ['gareth','Recognizes the duke’s name and recalls the lodging promise.','I lodged once in your castle'],
      ['duke-de-la-rowse','Names himself and insists on combat.','I will have ado with you'],
    ],'Gareth’s conditional submission does not prevent self-defence against the hostile challenge.'),
    scene('The Duke unhorsed and the battle on foot','duke-rowse-mountain-combat',[
      ['gareth','Unhorses the duke and dismounts for more than an hour of combat.','more than an hour'],
      ['duke-de-la-rowse','Clears his horse and wounds Gareth while receiving wounds.','either hurt other full sore'],
    ],'The duke’s horse is not certified dead. Both men are alive for the surrender.'),
    scene('The Duke yields and pledges his service','duke-rowse-mountain-combat',[
      ['gareth','Defeats and spares the duke on a pledge to attend Arthur.','unto Sir Arthur my lord'],
      ['duke-de-la-rowse','Yields and offers himself with a hundred knights in lifelong service.','an hundred knights'],
    ],'The pledge is not yet the later wedding homage or formal Round Table admission.'),
  ]},
  {book:7,chapter:33,scenes:[
    scene('Gareth takes the Duke’s shield','gareth-gawaine-mountain-encounter',[
      ['gareth','Takes the departed duke’s shield and meets a new armed rider.','took the duke’s shield'],
      ['gawaine','Approaches anonymously and charges Gareth.','an armed knight coming'],
    ],'The borrowed shield hides the already public identity again. The duke is gone; do not keep him as a third combatant.'),
    scene('The unknown brothers fight','gareth-gawaine-mountain-combat',[
      ['gareth','Receives a spear wound under the side and fights for two hours.','under the side'],
      ['gawaine','Trades bleeding sword blows with his unrecognized brother.','blood trailed'],
    ],'This new side wound differs from Gareth’s healed enchanted thigh injury. Neither knows the other yet.'),
    scene('Linet names the two brothers','gareth-gawaine-mountain-combat',[
      ['linet','Arrives on a mule and cries out their relationship.','thy brother Sir Gareth'],
      ['gawaine','Drops sword and shield, embraces Gareth and asks mercy.','threw away his shield'],
      ['gareth','Asks the identity of the suddenly yielding opponent.','What are ye'],
    ],'Gawaine hears his own name and Gareth’s; Gareth still asks for confirmation before the next response.'),
    scene('The brothers embrace and seek forgiveness','gareth-gawaine-mountain-combat',[
      ['gawaine','Names himself and praises Gareth’s service to Arthur.','I am your brother'],
      ['gareth','Unhelms, kneels and exchanges forgiveness and embraces.','asked him mercy'],
    ],'The reconciliation ends this duel. Their gifts of the prize to each other are courtesy, not new material trophies.'),
    scene('Linet treats the wounds and offers to summon Arthur','gareth-gawaine-hillside',[
      ['linet','Stops both men’s bleeding and proposes telling Arthur.','staunch Sir Gareth’s wounds'],
      ['gawaine','Asks her to ride to their uncle.','ride unto my lord mine uncle'],
      ['gareth','Receives Linet’s treatment with Gawaine.','Sir Gawaine’s'],
    ],'Both horses are too bruised to bear the riders. This is explicit incapacity, not necessarily both animals’ deaths.'),
    scene('Linet brings word to Arthur','arthur-nearby-camp',[
      ['linet','Travels two miles on her mule to report.','but two mile thence'],
      ['arthur','Orders a palfrey and invites the court to follow.','bad get him a palfrey'],
    ],'The brothers stay on the hillside; they do not ride along on their incapacitated horses.'),
    scene('Arthur’s reunion with Gareth','gareth-gawaine-hillside',[
      ['arthur','Dismounts and briefly faints for joy at the reunion.','swoon for gladness'],
      ['gareth','Comforts Arthur with his brother.','stert unto their uncle'],
      ['gawaine','Joins the reassurance.','their uncle'],
    ],'The emotional swoon is not Arthur’s death. The king is physically reunited with Gareth at last.'),
    scene('Morgawse faints and is comforted','gareth-gawaine-hillside',[
      ['margawse','Arrives, faints at seeing Gareth and recovers under his care.','she recovered'],
      ['gareth','Comforts his mother.','recomforted his mother'],
    ],'Her appearance of death is explicitly reversed by recovery within the same incident; no death state is warranted.'),
    scene('The eight-day camp and the healing','royal-nephews-recovery-camp',[
      ['arthur','Orders his followers to lodge at the hillside.','make their lodging right there'],
      ['linet','Heals both brothers during an eight-day stay.','were healed of their wounds'],
      ['gareth','Recovers from the new combat wounds.','Sir Gawaine and Sir Gareth'],
      ['gawaine','Is healed alongside Gareth.','eight days'],
    ],'A new temporary royal camp forms around the injured men. The healing and duration are explicit.'),
    scene('Arthur sends for Liones','royal-nephews-recovery-camp',[
      ['arthur','Asks why Liones has not visited and sends Linet to fetch her.','Go then for her'],
      ['linet','Explains that Liones does not know Gareth is here and departs to tell her.','she knoweth not'],
    ],'Liones’s ignorance of this new location is sincere and differs from her earlier deliberate concealment at court.'),
    scene('Liones and Gringamore arrive','royal-nephews-recovery-camp',[
      ['liones','Arrives next morning with forty knights.','on the morn'],
      ['gringamore','Accompanies his sister.','with her brother Sir Gringamore'],
    ],'Their arrival follows Linet’s message. The forty form an unnamed escort; no new kidnapping occurs.'),
  ]},
  {book:7,chapter:34,scenes:[
    scene('Liones welcomed among the ladies','royal-nephews-recovery-camp',[
      ['liones','Is welcomed and praised among the ladies.','named the fairest'],
      ['gawaine','Exchanges kindly looks and words with her.','when Sir Gawaine saw her'],
      ['arthur','Arrives with the royal company.','Then came King Arthur'],
      ['guenever','Joins the gathering.','Dame Guenever'],
      ['margawse','Is present with Guenever and Arthur.','queen of Orkney'],
    ],'The source names Gawaine here despite the lovers’ focus. Retain the actual name rather than silently substitute Gareth.'),
    scene('Arthur asks the lovers’ intentions','royal-nephews-recovery-camp',[
      ['arthur','Asks whether the intended relationship is marriage or a paramour bond.','to have her to his wife'],
      ['gareth','Declares exclusive intent to marry Liones.','as my wife'],
      ['liones','Affirms she freely chooses Gareth above any king or prince.','his will and free choice'],
    ],'Mutual marriage intent is now directly stated. The ceremony is still future.'),
    scene('Arthur and Morgawse approve the marriage','royal-nephews-recovery-camp',[
      ['arthur','Approves and promises support rather than obstruct their affection.','increase it than distress it'],
      ['margawse','Gives the same approval.','same wise said Sir Gareth’s mother'],
    ],'Approval does not itself confer a wedding or move the feast date.'),
    scene('The Michaelmas wedding appointed','royal-wedding-arrangements',[
      ['arthur','Advises a Michaelmas wedding at coastal Kink Kenadon.','at Michaelmas following'],
    ],'Kink Kenadon is the name variant of the opening Kynke Kenadonne. The proclaimed date is future, not the current camp’s calendar day.'),
    scene('The wedding summons and gifts','royal-wedding-arrangements',[
      ['gareth','Summons former opponents and exchanges rings with Liones.','he gave her another'],
      ['liones','Gives a rich ring before leaving with her siblings.','a rich ring she gave'],
      ['arthur','Gives her a golden bee.','a rich bee of gold'],
    ],'These new betrothal gifts are distinct from the returned colour-changing ring; the text does not give either new ring magical powers.'),
    scene('The parties leave for their castles and Kink Kenadon','wedding-party-diverging-routes',[
      ['liones','Returns toward her castle.','she departed'],
      ['gareth','Escorts her partway, then rejoins Arthur.','came to the king again'],
      ['arthur','Rides with the fellowship toward Kink Kenadon.','rode toward Kink Kenadon'],
    ],'Linet and Gringamore accompany Liones by the preceding sentence. The routes diverge before the wedding reunion.'),
    scene('Gareth’s friendship with Launcelot','narrative-commentary',[],
      'The narrator summarizes Gareth’s preference for Launcelot’s fellowship and rejection of Gawaine’s murderous revengefulness. This develops an enduring relationship rather than staging one new murder or severing biological brotherhood.'),
  ]},
  {book:7,chapter:35,scenes:[
    scene('The wedding party comes to Kink Kenadon','kink-kenadon-wedding-arrival',[
      ['liones','Arrives as Michaelmas approaches.','drew fast to Michaelmas'],
      ['linet','Travels with her sister to the wedding.','her sister, Dame Linet'],
      ['gringamore','Conducts the ladies and receives Arthur’s arranged lodging.','conduct of these ladies'],
    ],'Their arrival follows the earlier separate return home; it is not an uninterrupted presence at the hillside camp.'),
    scene('The three marriages','kink-kenadon-wedding',[
      ['gareth','Marries Liones at Michaelmas.','betwixt Sir Gareth and the Lady Liones'],
      ['liones','Becomes Gareth’s wife.','great solemnity'],
      ['canterbury-bishop','Performs Gareth and Liones’s wedding.','Bishop of Canterbury'],
      ['gaheris','Marries Linet under Arthur’s arrangement.','Gaheris to wed'],
      ['linet','Marries Gaheris.','that was Dame Linet'],
      ['agravaine','Marries Liones’s niece Laurel.','Sir Agravaine to wed'],
      ['laurel','Is named and married to Agravaine.','Dame Laurel'],
      ['arthur','Arranges the two additional marriages.','King Arthur made'],
    ],'The three couples are distinct. Laurel is a niece, not a third sister invented to mirror the three brothers.'),
    scene('Pertolepe offers homage and the chamberlain’s service','kink-kenadon-wedding-feast',[
      ['pertolepe','Renews homage with thirty knights and requests the chamberlain’s office.','your chamberlain'],
      ['gareth','Accepts the service.','With a good will'],
    ],'Thirty differs from the fifty at the earlier submission. Preserve the counts without inventing a casualty list.'),
    scene('Perimones takes the butler’s office','kink-kenadon-wedding-feast',[
      ['perimones','Brings sixty knights and requests the chief butler’s office.','chief butler'],
      ['gareth','Grants the requested office.','ye have this office'],
    ],'The office belongs to the current ceremonial feast; homage is the separate enduring service.'),
    scene('Persant takes the chief sewer’s office','kink-kenadon-wedding-feast',[
      ['persant','Renews service with a hundred knights and asks to be chief sewer.','sewer-chief'],
      ['gareth','Accepts Persant’s ceremonial service.','ye have it'],
    ],'Sewer is the historical feast-serving office, not sanitation work. Do not modernize the source word silently.'),
    scene('The Duke offers the wine service','kink-kenadon-wedding-feast',[
      ['duke-de-la-rowse','Brings a hundred knights and asks to serve wine.','serve him of the wine'],
      ['gareth','Accepts the duke’s renewed homage and office.','I will well'],
    ],'This fulfils the earlier pledge of service; the duchess is not individually named as present.'),
    scene('Ironside takes the carver’s office','kink-kenadon-wedding-feast',[
      ['ironside','Brings three hundred knights and requests the carver’s office.','his carver'],
      ['gareth','Accepts the request.','an it please you'],
    ],'Three hundred differs from the earlier five/six hundred. The text gives no explanation for the changing entourage sizes.'),
    scene('The widows offer homage','kink-kenadon-wedding-feast',[
      ['arthur','Hears thirty widows recount Gareth’s rescue.','unto King Arthur'],
      ['gareth','Receives their offered hereditary homage.','unto Sir Gareth'],
    ],'Their testimony recalls the dead Brown Knight and thirty husbands; those men do not become present living guests.'),
    scene('The feast and the rule for newly married knights','kink-kenadon-wedding-feast',[
      ['arthur','Excludes Gareth and other newly married men from jousting at Liones’s request.','none that were wedded should joust'],
    ],'The festivities last across several days. Gareth’s non-participation follows a stated rule, not injury or cowardice.'),
    scene('The first day’s jousts and the three brothers’ admission','kink-kenadon-first-day',[
      ['lamorak','Excels and unhorses thirty knights.','overthrew thirty knights'],
      ['arthur','Formally admits Persant and the two surviving brothers to the Round Table.','made Sir Persant'],
      ['persant','Receives formal membership and lands.','his two brethren'],
      ['pertolepe','Is admitted with Persant and Perimones.','knights of the Round Table'],
      ['perimones','Receives the same admission.','to their lives’ end'],
    ],'Percard is dead and is not the third admitted brother. This ceremony fulfils the earlier future promise.'),
    scene('The second day’s jousts and Ironside’s admission','kink-kenadon-second-day',[
      ['tristram','Excels and unhorses forty knights.','overthrew forty knights'],
      ['arthur','Admits Ironside to the Round Table and grants lands.','made Ironside'],
      ['ironside','Receives formal fellowship membership.','a Knight of the Table Round'],
    ],'Tristram’s prowess does not itself confer membership; the source earlier says he is not yet of the Table.'),
    scene('The third day’s jousts and the Duke’s admission','kink-kenadon-third-day',[
      ['launcelot','Excels and unhorses fifty knights.','overthrew fifty knights'],
      ['arthur','Admits the Duke de la Rowse and gives lands.','made the Duke de la Rowse'],
      ['duke-de-la-rowse','Becomes a Round Table knight.','to his life’s end'],
    ],'The three daily tallies belong to different champions and days; they are not one simultaneous hundred-and-twenty-man duel.'),
    scene('The departure of Tristram and Lamorak','kink-kenadon-court',[
      ['tristram','Leaves suddenly without making himself known.','departed suddenly'],
      ['lamorak','Departs with Tristram.','Sir Lamorak and Sir Tristram'],
      ['arthur','Is displeased by their withdrawal.','King Arthur and all the court'],
    ],'Their names are known to the narrator while the court fails to identify them. The subsequent forty-day court is a duration summary, not forty more tournament days.'),
    scene('The conclusion of Gareth’s tale','narrative-commentary',[],
      'The closing summary repeats the three marriages and Arthur’s grants. It is not three duplicate weddings, renewed lifelong elapsed time or the characters’ deaths.'),
    scene('The transition to Tristram’s story','narrative-commentary',[],
      'The colophon introduces the next book’s account of Tristram’s parents, birth and upbringing. The coming childhood narrative is retrospective relative to this adult tournament appearance.'),
  ]},
]
