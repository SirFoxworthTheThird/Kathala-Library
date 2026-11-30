const scene=(title,place,cast,findings,mode=place==='narrative-commentary'?'commentary':'direct')=>[title,cast.map(([id,status,evidence])=>[id,status,place,evidence]),findings,mode]
export const presenceBookSix = [
  {book:6,chapter:1,scenes:[
    scene('The knights after the Roman campaign','narrative-commentary',[], 'The opening summarizes post-campaign tournaments and Launcelot’s exceptional renown. It does not provide one definite new tournament location or a complete cast.'),
    scene('The narrator’s account of Guenever and Launcelot','narrative-commentary',[], 'The narrator states their mutual favour and anticipates later rescues from the fire. Do not perform those rescues now or place the queen at Launcelot’s next forest stop.','prolepsis'),
    scene('Launcelot and Lionel depart','launcelot-lionel-forest-route',[
      ['launcelot','Asks Lionel to join him and rides armed from court.','we too will seek adventures'],
      ['lionel','Accompanies Launcelot into forest and plain.','mounted on their horses'],
    ],'The narrator calls Lionel a nephew here, while later speech uses brother. Keep the source’s kinship wording visible rather than replace it with an imported genealogy.'),
    scene('The apple tree by the hedge','launcelot-apple-tree',[
      ['launcelot','Dismounts, ties his horse and lies down with his helm beneath his head.','his helm he laid under his head'],
      ['lionel','Points out shade and rests with Launcelot.','Sir Lionel espied a great apple tree'],
    ],'The horses are tied to separate trees. Sleepiness compared with seven years is not a seven-year sleep.'),
    scene('Lionel keeps watch','launcelot-apple-tree',[
      ['lionel','Stays awake while Launcelot sleeps.','Sir Lionel waked'],
      ['launcelot','Falls deeply asleep beneath the apple tree.','asleep passing fast'],
    ],'Lionel’s watch is explicit; he has not left yet.'),
    scene('The three pursued knights','turquine-pursuit-plain',[
      ['lionel','Sees three fleeing knights and one imposing pursuer.','when Sir Lionel saw him'],
      ['turquine','Pursues three mounted knights.','followed them three but one knight'],
    ],'The captor remains unnamed in the action. Launcelot is still asleep elsewhere within the nearby apple-tree setting.'),
    scene('The pursuer overthrows the three','turquine-pursuit-plain',[
      ['turquine','Unhorses the three fugitives in succession.','straight to the third knight'],
    ],'All three survive to be bound. Their falls do not justify three invented named deaths.'),
    scene('The three bound with their reins','turquine-pursuit-plain',[
      ['turquine','Dismounts and binds the three with their own bridle reins.','reins of their own bridles'],
    ],'The three captives remain an unnamed group; their reins are used as restraints, not a named magical object.'),
    scene('Lionel leaves the sleeping knight','launcelot-apple-tree-departure',[
      ['lionel','Quietly mounts to challenge the captor without waking Launcelot.','thought not for to awake Sir Launcelot'],
    ],'Launcelot stays asleep; do not carry him into Lionel’s encounter or give him knowledge of the capture.'),
    scene('Lionel’s encounter with the captor','turquine-pursuit-plain',[
      ['lionel','Challenges the captor, is unhorsed and bound.','bound him fast'],
      ['turquine','Overthrows Lionel and takes him prisoner.','the other smote Sir Lionel'],
    ],'Lionel becomes the fourth captive, not a substitute identity for one of the original three.'),
    scene('The four captives carried away','turquine-castle-route',[
      ['turquine','Takes all four bound captives to his castle.','served them all four'],
      ['lionel','Is carried crosswise on a horse as a captive.','threw him overthwart his own horse'],
    ],'The possessive horse wording is not sufficiently clear to approve a permanent mount ownership transfer.'),
    scene('The captives stripped and imprisoned','turquine-dungeon',[
      ['turquine','Has the captives stripped, beaten with thorns and imprisoned.','beat them with thorns all naked'],
      ['lionel','Is abused and confined with the three captives and other knights.','put them in a deep prison'],
    ],'This is physical abuse, preserved without graphic illustrations. The other prisoners’ identities are not all disclosed at this point.'),
  ]},
  {book:6,chapter:2,scenes:[
    scene('Ector de Maris sets out','ector-de-maris-quest-route',[
      ['ector-de-maris','Leaves court to seek Launcelot after hearing of his departure.','Sir Ector de Maris'],
    ],'This Ector differs from Arthur’s foster father. He does not know from the departure news where Launcelot now lies.'),
    scene('The forester’s directions','turquine-forest-directions',[
      ['ector-de-maris','Asks a forester about nearby adventures.','said Sir Ector'],
      ['turquine-forester','Describes the manor, ford, shield tree and basin within a mile.','said the forester'],
    ],'The directions describe a future route for Ector. They do not place him at the basin before he travels there.'),
    scene('The shields on the tree','turquine-shield-tree',[
      ['ector-de-maris','Finds Lionel’s shield among familiar shields and vows revenge.','his brother’s shield, Sir Lionel'],
    ],'Recognizing a shield is evidence of capture, not a physical encounter with Lionel. It does not prove Lionel dead.'),
    scene('The basin and the ford','turquine-ford',[
      ['ector-de-maris','Strikes the basin and lets his horse drink.','gave his horse drink at the ford'],
    ],'The copper-and-laton basin is the challenge signal. The forester has not accompanied him by an explicit statement.'),
    scene('The challenge at the water','turquine-ford',[
      ['turquine','Challenges Ector from behind at the ford.','there came a knight behind him'],
      ['ector-de-maris','Turns and strikes hard enough to turn the opponent’s horse twice.','horse turned twice about'],
    ],'The anonymous challenger is not yet named in the body text. Both mounts survive this exchange.'),
    scene('Ector carried from the saddle','turquine-castle-hall',[
      ['turquine','Seizes Ector bodily from his saddle and carries him into the hall.','bare him clean out of the saddle'],
      ['ector-de-maris','Is thrown onto the hall floor.','myddes of the floor'],
    ],'The movement is capture and transport to the hall, not an ordinary invitation or a death.'),
    scene('Turquine named in the hall','turquine-castle-hall',[
      ['turquine','Is named and offers Ector life for permanent captivity.','Sir Turquine'],
    ],'His name is disclosed here. The promised life is conditional on an oath Ector has not yet given.'),
    scene('Ector refuses the oath','turquine-castle-hall',[
      ['ector-de-maris','Refuses to swear lifelong imprisonment.','I will do mine advantage'],
      ['turquine','Regrets the refusal.','That me repenteth'],
    ],'Refusal is not release; it leads to the same abuse inflicted on the earlier captives.'),
    scene('Ector put in the dungeon','turquine-dungeon',[
      ['ector-de-maris','Is stripped, beaten and put among familiar prisoners.','where he knew many of his fellows'],
      ['turquine','Orders Ector’s abuse and confinement.','he garte to unarm him'],
    ],'The lord need not personally enter the dungeon to cause the confinement. Final endpoints must distinguish ordered action from direct attendance there.'),
    scene('Ector and Lionel in the prison','turquine-dungeon',[
      ['ector-de-maris','Recognizes Lionel and asks where Launcelot is.','where is my brother Sir Launcelot?'],
      ['lionel','Says he left Launcelot asleep and does not know what happened afterward.','what is become of him I cannot tell you'],
    ],'The two are physically reunited. Launcelot is absent, and Lionel’s explicitly limited knowledge must not acquire the later abduction before he hears it.'),
  ]},
  {book:6,chapter:3,scenes:[
    scene('The four queens beside the apple tree','launcelot-apple-tree',[
      ['launcelot','Remains asleep while four queens approach at noon.','lieth under the Apple Tree sleeping'],
    ],'Four knights shade the four mule-mounted queens with silk on spears. Morgan is not named until the ensuing proposal; the other realms are disclosed later.'),
    scene('The sleeping knight found','launcelot-apple-tree',[], 'The queens hear the horse, recognize sleeping Launcelot and compete to have his love. The sleeping man has neither heard nor consented to their intentions.'),
    scene('Morgan proposes the enchantment','launcelot-apple-tree',[
      ['morgan','Proposes six hours of enchanted sleep and removal to her castle.','said Morgan le Fay'],
    ],'The other queens hear her proposal. Choosing a lover under imprisonment is the coercive plan, not a voluntary invitation accepted by Launcelot.'),
    scene('Launcelot carried to Castle Chariot','castle-chariot-cold-chamber',[
      ['launcelot','Is enchanted, carried on his shield between two mounted knights and confined.','laid him upon his shield'],
    ],'Castle Chariot is distinct from Turquine’s prison. The carriers are unnamed; do not move Lionel or Ector into this chamber with him.'),
    scene('Supper in the cold chamber','castle-chariot-cold-chamber',[
      ['launcelot','Wakes after the enchantment and asks how he reached the castle.','I wot not how I came'],
      ['bagdemagus-daughter','Brings supper and promises more information tomorrow.','a fair damosel with his supper'],
    ],'The maiden is initially unnamed and her parentage is not revealed until VI.4. Launcelot suspects magic but did not witness the queens’ earlier discussion.'),
    scene('The solitary night','castle-chariot-cold-chamber',[
      ['launcelot','Spends the night alone after the maiden leaves.','without comfort of anybody'],
    ],'The explicit departure removes the maiden from his overnight physical cast.'),
    scene('The four queens’ demand','castle-chariot-cold-chamber',[
      ['launcelot','Greets the four visiting queens in the morning.','he them again'],
    ],'All four now assert he must choose one of them and claim knowledge of his love for Guenever. Their claim does not put Guenever in the prison or tell her where he is.'),
    scene('The queens’ realms named','castle-chariot-cold-chamber',[
      ['morgan','Names herself as queen of Gore and identifies the other queens.','Queen Morgan le Fay'],
      ['queen-northgalis','Is identified among the four coercive captors.','queen of Northgalis'],
      ['queen-eastland','Is named by realm as one of the four.','queen of Eastland'],
      ['queen-out-isles','Is identified by her island realm.','queen of the Out Isles'],
    ],'These are titles, not supplied personal names. Do not merge every ruler of a similar realm or reveal all four identities before this disclosure.'),
    scene('Launcelot refuses the four queens','castle-chariot-cold-chamber',[
      ['launcelot','Refuses all four despite the threat of death and defends Guenever’s fidelity.','I will none of you'],
    ],'The queens remain present interlocutors. His defence is his speech; the refusal does not kill him or release him.'),
    scene('The queens leave the chamber','castle-chariot-cold-chamber',[
      ['launcelot','Is left alone in sorrow after the queens depart.','left him there alone'],
    ],'All four captors exit; no chosen paramour or sexual encounter occurs.'),
  ]},
  {book:6,chapter:4,scenes:[
    scene('The noon meal and offer of help','castle-chariot-cold-chamber',[
      ['bagdemagus-daughter','Returns with dinner and offers release in return for a promise.','at the noon came the damosel'],
      ['launcelot','Reports misery and agrees to hear the proposed condition.','never so ill'],
    ],'The conversation concerns escape, not his acceptance of the queens’ coercive choice. Their alleged earlier destructions are reported, not new events in the chamber.'),
    scene('The tournament condition','castle-chariot-cold-chamber',[
      ['bagdemagus-daughter','Asks Launcelot to support her father at next Tuesday’s tournament.','Tuesday next coming'],
    ],'Her father and the king of Northgalis are absent. Last Tuesday’s defeat and three Arthurian knights are retrospective subjects, not current opponents in prison.'),
    scene('Bagdemagus named as her father','castle-chariot-cold-chamber',[
      ['bagdemagus-daughter','Names her father as King Bagdemagus.','my father is King Bagdemagus'],
      ['launcelot','Recognizes the name and pledges support on the tournament day.','ye shall have my body ready'],
    ],'Reveal the maiden’s parentage now; she has no supplied personal name. Bagdemagus does not enter merely because Launcelot knows him.'),
    scene('The abbey rendezvous arranged','castle-chariot-cold-chamber',[
      ['bagdemagus-daughter','Promises equipment and escape and sets a rendezvous at a white monks’ abbey within ten miles.','an abbey of white monks'],
      ['launcelot','Agrees to wait there.','All this shall be done'],
    ],'The abbey is a future meeting place, distinct from Marhaus’s priory and the earlier nuns’ abbey unless the source links them.'),
    scene('The escape through the locks','castle-chariot-escape-route',[
      ['bagdemagus-daughter','Returns early and brings Launcelot through twelve locks to his armour.','out of twelve locks'],
      ['launcelot','Is ready and follows her out to his equipment.','found him ready'],
    ],'Escape actually begins here. The twelve locks are security barriers, not twelve previously named prison castles.'),
    scene('Horse and spear restored','castle-chariot-departure',[
      ['bagdemagus-daughter','Brings Launcelot to his own horse.','his own horse'],
      ['launcelot','Arms, saddles his recovered mount and leaves with a spear.','took a great spear'],
    ],'His horse survives the abduction and is restored, not replaced by an invented mount. The maiden does not explicitly ride with him.'),
    scene('Launcelot loses the highway','launcelot-lost-forest-route',[
      ['launcelot','Rides all day without finding the highway and spots a red pavilion at nightfall.','never could find no highway'],
    ],'The lost route delays his abbey arrival. It does not invalidate his promise or put the rendezvous behind him as completed.'),
    scene('The red pavilion chosen for lodging','belleus-red-pavilion',[
      ['launcelot','Dismounts, ties his horse to the pavilion and removes his armour.','there he unarmed him'],
    ],'The owner is not present yet. Launcelot’s decision does not prove the tent is abandoned or freely offered lodging.'),
    scene('Launcelot sleeps in the pavilion','belleus-red-pavilion',[
      ['launcelot','Finds a bed and falls deeply asleep.','fell on sleep sadly'],
    ],'This is ordinary sleep after travel, not explicitly another spell. His equipment remains available for the next encounter.'),
  ]},
  {book:6,chapter:5,scenes:[
    scene('The pavilion’s owner returns','belleus-red-pavilion',[
      ['belleus','Returns and embraces the sleeper, mistakenly believing it is his expected lover.','he weened that his leman'],
      ['launcelot','Is kissed while asleep in the owner’s bed.','beside Sir Launcelot'],
    ],'The owner is initially unnamed. This is mistaken identity and unwanted contact, not a knowingly shared romantic encounter.'),
    scene('The two seize their swords','belleus-red-pavilion',[
      ['launcelot','Wakes at the rough beard and leaps up for his sword.','felt a rough beard'],
      ['belleus','Follows from the bed and takes his own sword.','either of them gat their swords'],
    ],'Two different swords are drawn. The owner’s lady has not arrived.'),
    scene('The combat in the little hollow','belleus-pavilion-hollow',[
      ['launcelot','Follows outside and nearly kills the pavilion’s owner.','wounded him sore'],
      ['belleus','Receives a near-fatal wound in the fight.','nigh unto the death'],
    ],'Near death is not actual death. The following surrender and treatment require him alive.'),
    scene('The wounded owner explains','belleus-pavilion-hollow',[
      ['belleus','Yields and explains ownership of the tent and his expected meeting.','the pavilion is mine own'],
      ['launcelot','Accepts surrender, regrets the harm and explains his fear of treachery.','I was adread of treason'],
    ],'Launcelot’s fear follows his captivity; it does not prove Belleus was part of Morgan’s plot.'),
    scene('Launcelot staunches the bleeding','belleus-red-pavilion',[
      ['launcelot','Returns inside with the wounded man and stops the blood.','staunched his blood'],
      ['belleus','Receives care back in his pavilion.','they went both'],
    ],'Bleeding is stopped, but the source does not call him fully healed.'),
    scene('Belleus’s lady arrives','belleus-red-pavilion',[
      ['belleus-lady','Arrives and laments her wounded lover.','came the knight’s lady'],
      ['belleus','Is named and explains that Launcelot granted mercy and treated him.','said Belleus'],
      ['launcelot','Is rebuked by the arriving lady before Belleus explains.','cried out on Sir Launcelot'],
    ],'The owner’s name is disclosed here. The lady is unnamed and was not secretly in the bed during the mistaken embrace.'),
    scene('Launcelot names himself','belleus-red-pavilion',[
      ['belleus-lady','Asks his name and says she has seen him before.','I have seen you oft'],
      ['launcelot','Names himself to the hosts.','my name is Sir Launcelot du Lake'],
    ],'Her prior acquaintance is asserted without a supplied earlier meeting scene; do not invent one.'),
    scene('The request for Belleus’s future advancement','belleus-red-pavilion',[
      ['belleus-lady','Asks help obtaining a Round Table place for Belleus.','for the harms that ye have done'],
      ['launcelot','Invites both to the next high feast and offers conditional support.','an ye prove you doughty'],
    ],'The promise is not immediate admission. Belleus is already a knight; the requested advancement is fellowship membership.'),
    scene('The dawn departure for the abbey','white-monks-abbey-arrival',[
      ['launcelot','Arms at dawn, receives directions and reaches the abbey within two hours.','thither he rode within the space of two hours'],
    ],'The hosts provide directions, not necessarily an escort. Their names do not automatically become the abbey’s present cast.'),
  ]},
  {book:6,chapter:6,scenes:[
    scene('Launcelot enters the abbey yard','white-monks-abbey-yard',[
      ['launcelot','Rides into the abbey yard.','within the abbey yard'],
      ['bagdemagus-daughter','Hears the horse and recognizes Launcelot from a window.','yede unto a window'],
    ],'The two are initially at different levels; seeing him does not put her beside his horse.'),
    scene('The stable and guest chamber','white-monks-guest-chamber',[
      ['launcelot','Is led inside, unarms and receives a long gown.','a long gown'],
    ],'Attendants stable his horse separately. The daughter sends clothing before entering herself.'),
    scene('The daughter’s welcome','white-monks-guest-chamber',[
      ['launcelot','Receives his rescuer’s personal welcome.','made Launcelot passing good cheer'],
      ['bagdemagus-daughter','Comes to the chamber and welcomes him.','she came herself'],
    ],'Her arrival now establishes direct attendance.'),
    scene('The message to Bagdemagus','white-monks-abbey',[
      ['bagdemagus-daughter','Sends for her father twelve miles away.','she sent for her father'],
      ['bagdemagus','Arrives before evening with knights.','afore even he came'],
    ],'The summons and arrival are sequential. The father was absent when she sent the message.'),
    scene('Bagdemagus visits the chamber','white-monks-guest-chamber',[
      ['bagdemagus','Dismounts and greets Launcelot in his chamber.','embraced Sir Launcelot'],
      ['launcelot','Welcomes the visiting king.','either made other good cheer'],
      ['bagdemagus-daughter','Is present when her father enters.','there he found his daughter'],
    ],'The visiting knights are not all explicitly admitted into the guest chamber.'),
    scene('Launcelot recounts the enchantment','white-monks-guest-chamber',[
      ['launcelot','Recounts captivity and admits ignorance of Lionel’s whereabouts.','he wist not where'],
      ['bagdemagus','Confirms Launcelot’s promised Tuesday support.','Tuesday next coming?'],
    ],'Lionel remains an absent subject. Launcelot has not learned of Turquine’s prison through this conversation.'),
    scene('The opposing knights named in report','white-monks-guest-chamber',[
      ['launcelot','Asks which Arthurian knights defeated the king.','what knights be they'],
      ['bagdemagus','Names Mador, Mordred and Gahalantine.','Sir Mador de la Porte'],
    ],'The three are reported opponents, not physical visitors to the abbey.'),
    scene('The four white shields planned','white-monks-guest-chamber',[
      ['launcelot','Plans a disguised intervention with three trusted knights and unpainted shields.','no painture on the shields'],
    ],'A proposed disguise is not already equipped or publicly recognized.'),
    scene('Sunday’s rest and the shields sent','white-monks-abbey',[
      ['bagdemagus','Departs after the Sunday rest and sends knights and shields.','the king departed'],
      ['launcelot','Receives three companions and four white shields.','four white shields'],
    ],'Four shields equip four men; do not create a fifth disguised companion.'),
    scene('The little wood by the lists','bagdemagus-tournament-wood',[
      ['launcelot','Waits with his three companions in the wood on Tuesday.','a little leaved wood'],
    ],'The hidden group is distinct from the spectators and the public tournament lines.'),
    scene('The two tournament companies','bagdemagus-tournament-field',[
      ['king-northgalis','Enters with one hundred sixty helms.','eight score helms'],
      ['bagdemagus','Enters with eighty helms.','four score of helms'],
    ],'The three Arthurian opponents stand separately. Their identities resolve from the prior explicit report; Launcelot remains concealed.'),
    scene('The first encounter at the tournament','bagdemagus-tournament-field',[],
      'Twelve of Bagdemagus’s knights and six opponents die in the opening encounter. These are unnamed actual fatalities; do not assign the deaths to the three named Arthurian knights.'),
  ]},
  {book:6,chapter:7,scenes:[
    scene('The unpainted knight enters the press','bagdemagus-tournament-field',[
      ['launcelot','Enters disguised and unhorses five knights, breaking four backs.','of four of them he brake their backs'],
    ],'The four grave injuries must not become harmless falls. The text does not individually certify their deaths.'),
    scene('The king of Northgalis unhorsed','bagdemagus-tournament-field',[
      ['launcelot','Unhorses the opposing king.','smote down the King of Northgalis'],
      ['king-northgalis','Breaks his thigh in the fall.','brake his thigh'],
    ],'The three Arthurian knights witness the disguised intervention; seeing it does not establish that they know his identity.'),
    scene('Mador’s challenge','bagdemagus-tournament-field',[
      ['mador-de-la-porte','Challenges the unknown knight and dislocates his shoulder in the fall.','his shoulder went out of lyth'],
      ['launcelot','Throws Mador and his horse.','bare him down horse and man'],
    ],'Mador is wounded, not dead.'),
    scene('Mordred’s course','bagdemagus-tournament-field',[
      ['mordred','Jousts, breaks his saddle bow and lies unconscious after the fall.','lay long in a swoon'],
      ['launcelot','Throws Mordred over his horse’s tail.','arsson of his saddle brake'],
    ],'His neck is nearly broken, not actually broken fatally. Do not let the violent description erase his explicit survival.'),
    scene('Gahalantine’s encounter','bagdemagus-tournament-field',[
      ['gahalantine','Trades spear and sword blows, bleeds from the head and falls from his fleeing horse.','his horse ran away with him'],
      ['launcelot','Strikes Gahalantine’s helm after both spears break.','smote Sir Gahalantine on the helm'],
    ],'No explicit death is supplied. The horse’s flight is movement distinct from the falling rider.'),
    scene('The sixteen further encounters','bagdemagus-tournament-field',[
      ['launcelot','Unhorses sixteen further knights with one spear and carries no identifying arms.','he bare none arms that day'],
    ],'Arms here means heraldic identification, not absence of weapons or armour.'),
    scene('The twelve further encounters','bagdemagus-tournament-field',[
      ['launcelot','Overthrows twelve more knights with another spear.','smote down twelve knights'],
    ],'The narrator says most never prospered afterward. Preserve lasting consequences without inventing twelve certified immediate deaths.'),
    scene('Bagdemagus awarded the victory','bagdemagus-tournament-field',[
      ['bagdemagus','Receives the victory when the opposing party stops jousting.','gree was given to King Bagdemagus'],
    ],'The award belongs to the party’s king, though Launcelot’s intervention decides the contest.'),
    scene('The hospitality at Bagdemagus’s castle','bagdemagus-castle',[
      ['launcelot','Rides to the castle and receives hospitality and offers of gifts.','rode forth with King Bagdemagus'],
      ['bagdemagus','Entertains Launcelot with his daughter.','both with the king and with his daughter'],
      ['bagdemagus-daughter','Welcomes the knight who fulfilled his pledge.','his daughter'],
    ],'Gifts are offered; their unspecified acceptance is not an approved inventory transfer.'),
    scene('Launcelot resumes the search for Lionel','launcelot-search-forest',[
      ['launcelot','Leaves next morning to seek Lionel and renews his offer of service.','seek his brother Sir Lionel'],
      ['bagdemagus','Hears Launcelot’s leave-taking.','told the king'],
      ['bagdemagus-daughter','Receives the continuing promise of help.','king’s daughter'],
    ],'The endpoint follows Launcelot into the forest; the two hosts remain at their castle. Lionel’s location is still unknown to him.'),
    scene('The guide on the white palfrey','turquine-guide-highway',[
      ['launcelot','Asks a rider about adventures and names himself.','my name is Sir Launcelot du Lake'],
      ['turquine-peris-guide','Offers to guide him to a formidable opponent.','riding on a white palfrey'],
    ],'This unnamed guide differs from Bagdemagus’s daughter and Nimue; a white palfrey does not establish identity.'),
    scene('Turquine’s prisoners reported','turquine-guide-highway',[
      ['turquine-peris-guide','Reports Turquine holding sixty-four knights of Arthur’s court.','three score and four'],
    ],'Turquine and the prisoners are absent subjects. Her count is a report, not an observed release.'),
    scene('The guide’s further request','turquine-guide-highway',[
      ['turquine-peris-guide','Requests help against another knight after the first adventure.','distressed daily with a false knight'],
      ['launcelot','Promises the further service in return for guidance.','All your intent'],
    ],'The second aggressor is not yet named; do not equate him with Turquine.'),
    scene('The basin struck at the ford','turquine-shield-tree',[
      ['launcelot','Lets his horse drink and strikes the basin until its bottom falls out.','till the bottom fell out'],
      ['turquine-peris-guide','Brings Launcelot to the ford and challenge tree.','she brought him unto the ford'],
    ],'The signal basin is now damaged. Do not restore it automatically to its earlier intact state.'),
    scene('The half-hour wait at the manor','turquine-manor-gates',[
      ['launcelot','Rides beside the gates waiting nearly half an hour.','nigh half-an-hour'],
    ],'The guide continues the visit; an unanswered challenge does not prove the manor empty.'),
    scene('The bound captive approaching','turquine-manor-approach',[
      ['launcelot','Sees the captor approaching and thinks he recognizes the captive.','thought he should know him'],
      ['turquine','Drives a horse carrying a bound armed knight.','a great knight that drove an horse'],
      ['gaheris','Is carried bound across the horse.','an armed knight bound'],
    ],'The captive’s identity remains unconfirmed until the next cut.'),
    scene('Gaheris recognized','turquine-manor-approach',[
      ['launcelot','Recognizes Gaheris and promises to rescue him.','it was Sir Gaheris'],
      ['turquine-peris-guide','Hears Launcelot identify the captive and state his purpose.','fair damosel'],
    ],'Gaheris and Turquine continue approaching. Gaheris is now explicitly a Round Table knight; his earlier squire rank must not persist forever. Launcelot asserts his two kinsmen are also captive without an on-page explanation of how he learned it.'),
    scene('The challenge to Turquine','turquine-combat-ground',[
      ['launcelot','Orders Turquine to set the wounded captive down and challenges him.','put that wounded knight off the horse'],
      ['turquine','Defies the entire Round Table.','I defy thee and all thy fellowship'],
    ],'Gaheris and the guide witness nearby. The demand is not a completed release of the dungeon prisoners.'),
  ]},
  {book:6,chapter:8,scenes:[
    scene('The mounted collision and broken-backed horses','turquine-combat-ground',[
      ['launcelot','Collides with Turquine and loses his horse in the impact.','both their horses’ backs brast'],
      ['turquine','Falls stunned as his mount’s back breaks.','knights were both stonied'],
    ],'Both mounts are fatally disabled; Launcelot later explicitly lacks a horse. Do not reuse his restored Castle Chariot horse after this loss.'),
    scene('The two-hour fight on foot','turquine-combat-ground',[
      ['launcelot','Fights on foot for over two hours and suffers serious bleeding wounds.','both grimly wounds'],
      ['turquine','Exchanges damaging sword blows until both bleed heavily.','bled passing grievously'],
    ],'The guide and Gaheris remain nearby witnesses. Neither man is healed during the fight.'),
    scene('The pause on their swords','turquine-combat-ground',[
      ['launcelot','Pauses breathless and listens to Turquine’s question.','Say on'],
      ['turquine','Calls for a pause while both lean on their swords.','stood leaning on their swords'],
    ],'The pause is a temporary truce, not a final surrender.'),
    scene('Turquine’s conditional offer','turquine-combat-ground',[
      ['turquine','Offers friendship and release of sixty-four prisoners if his opponent is not his hated knight.','so thou wilt tell me thy name'],
      ['launcelot','Asks whom Turquine hates before naming himself.','what knight is he'],
    ],'The prisoners are not released by the conditional offer; Turquine still does not know whom he faces.'),
    scene('The grievance over Carados disclosed','turquine-combat-ground',[
      ['turquine','Names Launcelot as the killer of his brother Carados and explains his retaliatory cruelty.','he slew my brother, Sir Carados'],
      ['launcelot','Acknowledges that his identity will determine peace or mortal war.','war mortal betwixt us'],
    ],'Carados’s death is a retrospective report, later retold in Book VIII. Do not stage it again here or merge this dead brother with the earlier lodging host Carados solely by name.'),
    scene('Launcelot declares his identity','turquine-combat-ground',[
      ['launcelot','Identifies himself as Ban’s son and defies Turquine.','I am Launcelot du Lake'],
      ['turquine','Recognizes his enemy and demands a fight to the death.','till the one of us be dead'],
    ],'Identity becomes mutual knowledge here. Neither dies merely from the declared intention.'),
    scene('The renewed mortal combat','turquine-combat-ground',[
      ['launcelot','Fights another two hours or more while receiving many wounds.','many wounds'],
      ['turquine','Renews the bloody sword fight without rest.','still two hours and more'],
    ],'The second interval follows the first; the bull comparison is figurative. Gaheris’s next-chapter testimony confirms his continuous witnessing.'),
  ]},
  {book:6,chapter:9,scenes:[
    scene('Turquine’s guard falls','turquine-combat-ground',[
      ['launcelot','Pulls the exhausted Turquine down, removes his helm and kills him.','smote his neck in sunder'],
      ['turquine','Dies when his weary guard fails.','bare his shield low'],
    ],'Turquine’s death is explicit now. His later appearance alive in Book VII will require a source chronology note rather than automatic resurrection.'),
    scene('Launcelot returns to the guide','turquine-combat-ground',[
      ['launcelot','Returns ready to fulfil his promise but says he lacks a horse.','I have no horse'],
      ['turquine-peris-guide','Suggests borrowing the rescued knight’s horse and sending him to free the prisoners.','take this wounded knight’s horse'],
    ],'The lost mount is acknowledged. The suggestion has not yet effected the loan or release.'),
    scene('Gaheris lends his horse','turquine-combat-ground',[
      ['launcelot','Asks Gaheris for his mount.','lend him his horse'],
      ['gaheris','Grants the horse and praises the witnessed victory.','in my sight'],
    ],'Gaheris’s horse survives separately from the two broken-backed jousting mounts. This loan supplies Launcelot’s next journey.'),
    scene('Launcelot identifies himself to Gaheris','turquine-combat-ground',[
      ['launcelot','Names himself and directs Gaheris to the captured knights in the manor.','my name is Sir Launcelot du Lake'],
    ],'Gaheris learns his rescuer’s identity now; Launcelot recognized Gaheris earlier. The disclosure is asymmetric in time.'),
    scene('The recognized shields','turquine-shield-tree',[
      ['launcelot','Names familiar shields and asks that the captives and his kinsmen go to court.','Kay’s shield'],
    ],'Kay, Brandel, Marhaus, Galind, Brian de Listnois, Aliduke, Ector and Lionel are inferred from recognized shields, not physically present at the tree. Keep Aliduke distinct from the Roman-side Aladuke killed in Book V unless later identity evidence resolves the names.'),
    scene('Launcelot rides away with the guide','peris-quest-departure',[
      ['launcelot','Leaves Gaheris to continue with the guide on the borrowed horse.','departed from Gaheris'],
    ],'The guide accompanies the resumed promised quest. Launcelot does not personally open the dungeon.'),
    scene('The porter and the keys','turquine-manor-entry',[
      ['gaheris','Throws down the porter and seizes his keys.','took the keys from him'],
      ['turquine-yeoman-porter','Is overpowered while keeping the manor keys.','a yeoman porter'],
    ],'No death of this porter is stated; he differs from the bridge porter killed in the next chapter.'),
    scene('The dungeon opened','turquine-dungeon',[
      ['gaheris','Opens the prison and releases everyone.','let out all the prisoners'],
    ],'The released men loosen each other’s bonds. This is the actual release following Turquine’s death, not his unfulfilled conditional offer.'),
    scene('Gaheris recounts the combat','turquine-manor-released-prisoners',[
      ['gaheris','Corrects the prisoners’ impression and credits Launcelot’s witnessed victory.','I saw it with mine own eyes'],
    ],'Launcelot is absent. The account passes his message to the freed group and specifically to Lionel and Ector.'),
    scene('The three resolve to seek Launcelot','turquine-manor-released-prisoners',[
      ['lionel','Resolves to search instead of waiting at court.','his brethren'],
      ['ector-de-maris','Shares Lionel’s refusal to wait.','we will find him'],
      ['kay','Also vows to find Launcelot before returning.','So shall I, said Sir Kay'],
    ],'Their stated plan differs from Launcelot’s request. Do not send all three directly to court against their explicit intention.'),
    scene('The armour and horses recovered','turquine-manor-equipment',[], 'The freed knights recover their own armour, horses and belongings. Resolve the named prisoners from the surrounding account without inventing sixty-four personal identities.'),
    scene('The venison brought to the manor','turquine-manor',[
      ['turquine-venison-forester','Arrives with four horses carrying venison.','a forester with four horses'],
      ['kay','Welcomes the food after the prisoners’ deprivation.','Here is good meat'],
    ],'This forester is not securely identified as Ector’s earlier informant. Four pack horses are distinct from the recovered personal mounts.'),
    scene('The released knights’ supper','turquine-manor',[], 'The venison is prepared and the released men eat. Some choose to remain overnight; the whole group does not depart on one route.'),
    scene('Three knights ride out after supper','launcelot-search-three-knights-route',[
      ['lionel','Leaves after supper to seek Launcelot.','Sir Lionel and Ector de Maris and Sir Kay'],
      ['ector-de-maris','Joins the mounted search.','rode after Sir Launcelot'],
      ['kay','Travels with Lionel and Ector.','to find him if they might'],
    ],'The departure is explicit, while successful contact is not yet shown.'),
  ]},
  {book:6,chapter:10,scenes:[
    scene('The guide describes the knight on the highway','peris-highway',[
      ['launcelot','Condemns the reported attacks and proposes a concealed rescue.','I will keep myself in covert'],
      ['turquine-peris-guide','Reports robbery and sexual violence against travellers.','distressed all ladies and gentlewomen'],
    ],'The knight remains unnamed. The reported abuse is preserved without graphic imagery or treating every woman’s experience as identical.'),
    scene('The guide rides ahead alone','peris-highway',[
      ['turquine-peris-guide','Rides slowly ahead while Launcelot stays concealed.','a soft ambling pace'],
    ],'The two intentionally separate positions; shared scene location must not put Launcelot visibly beside her.'),
    scene('The knight pulls the guide from her horse','peris-highway',[
      ['peris-forest-savage','Rides from the wood and pulls the guide down.','put the damosel from her horse'],
      ['peris-page','Accompanies the attacking knight.','his page with him'],
      ['turquine-peris-guide','Cries out when forced off her mount.','then she cried'],
    ],'The page’s participation in the assault is not separately described. The attacker’s name is disclosed later.'),
    scene('Launcelot breaks cover','peris-highway',[
      ['launcelot','Rides from concealment and rebukes the attacker.','With that came Launcelot'],
    ],'The guide, attacker and page remain at the interrupted assault; this is no longer an unobserved reported offence.'),
    scene('The sword encounter','peris-highway',[
      ['peris-forest-savage','Draws and attacks Launcelot.','drew his sword'],
      ['launcelot','Drops his spear, draws and kills the attacker with a head stroke.','head and neck unto the throat'],
    ],'The spear is discarded, not transformed into a sword. The page is not reported killed.'),
    scene('The guide names Peris','peris-highway',[
      ['turquine-peris-guide','Names the dead attacker Peris de Forest Savage.','Sir Peris de Forest Savage'],
    ],'The name becomes reader knowledge now. The comparison with Turquine concerns targets and conduct, not shared identity.'),
    scene('The guide’s question about love','peris-highway',[
      ['launcelot','Asks if the guide needs further service.','any more service of me?'],
      ['turquine-peris-guide','Thanks him and raises rumours of Guenever’s love enchantment.','it is noised'],
    ],'The alleged enchantment is explicitly rumour. Do not encode Guenever as a proven sorceress or claim she is physically present.'),
    scene('Launcelot answers the rumour','peris-highway',[
      ['launcelot','Declines marriage and speaks against paramours while allowing that people will gossip.','I may not warne people'],
    ],'This is his stated position, preserved alongside the narrator’s earlier love account rather than silently reconciled as omniscient truth.'),
    scene('The two part company','launcelot-solitary-forest-route',[
      ['launcelot','Leaves the guide and travels through forest for more than two days.','two days and more'],
    ],'The guide exits his physical cast. His borrowed horse continues unless a later replacement is supplied.'),
    scene('The porter at the long bridge','tintagil-long-bridge',[
      ['launcelot','Encounters a club-bearing man who strikes his horse and demands licence.','smote his horse on the nose'],
      ['tintagil-chief-porter','Blocks the bridge and attacks with an iron-shod club.','a great club shod with iron'],
    ],'This bridge differs from the following three-pavilion bridge. The man’s castle office is not disclosed until the villagers’ warning.'),
    scene('The porter’s club checked','tintagil-long-bridge',[
      ['launcelot','Parries the club and kills the bridge keeper.','clave his head unto the paps'],
      ['tintagil-chief-porter','Dies from Launcelot’s answering stroke.','his head'],
    ],'The source narrates a killing, not simple disarming. The horse was struck but is not said to die.'),
    scene('The villagers’ warning','tintagil-castle-approach',[
      ['launcelot','Ignores the warning and goes into the castle.','straight he went into the castle'],
    ],'Villagers identify the dead man as the chief porter. Their fear is not proof that Launcelot has already been defeated.'),
    scene('The ring in the wall and green courtyard','tintagil-green-court',[
      ['launcelot','Ties his horse to a wall ring and chooses the courtyard as fighting ground.','a ring on the wall'],
    ],'Onlookers remain in doors and windows. The castle’s name is still unrevealed in the narrative.'),
  ]},
  {book:6,chapter:11,scenes:[
    scene('The two giants enter the courtyard','tintagil-green-court',[
      ['launcelot','Deflects the first giant’s club and kills him.','clave his head asunder'],
      ['tintagil-first-giant','Attacks with a club and dies from the answering stroke.','two great giants'],
      ['tintagil-second-giant','Arrives armed with the first giant.','two horrible clubs'],
    ],'The two giants are distinct from earlier giants. Both have uncovered heads; neither is an invented named knight.'),
    scene('The second giant flees','tintagil-green-court',[
      ['tintagil-second-giant','Flees in fear and is cut down.','he ran away'],
      ['launcelot','Pursues and kills the second giant.','clave him to the navel'],
    ],'Both are now dead; the second is not spared or captured.'),
    scene('The sixty captive women','tintagil-hall',[
      ['launcelot','Enters the hall and gives his name to the freed women.','my name is Sir Launcelot du Lake'],
    ],'Sixty women describe years of forced silk work and imprisonment. They are present witnesses as an unnamed group; their seven years do not date every earlier adventure.'),
    scene('The treasure granted to the captives','tintagil-hall',[
      ['launcelot','Gives the castle treasure to the captives and asks restoration to its rightful owner.','I give it you'],
    ],'The treasure is granted away rather than retained as his personal inventory. The rightful owner is not named in this instruction.'),
    scene('Tintagil identified','tintagil-hall',[
      ['launcelot','Hears the castle’s history, understands its ownership and takes leave.','I understand to whom this castle longeth'],
    ],'The women name Tintagil and recall Igraine, her duke, Uther and Arthur. Dead former occupants are historical subjects, not revived attendees.'),
    scene('The journey through wild country','launcelot-wild-country-route',[
      ['launcelot','Mounts and journeys through difficult country with poor lodging.','evil was he lodged'],
    ],'The released women do not accompany his solitary travels.'),
    scene('The old gentlewoman’s lodging','kay-rescue-courtelage',[
      ['launcelot','Receives shelter and care for his horse from an older woman.','good cheer for him and his horse'],
      ['kay-rescue-hostess','Welcomes the traveller at her courtelage.','an old gentlewoman'],
    ],'She is distinct from the older Arroy guide and other unnamed hosts unless later evidence identifies her.'),
    scene('The garret above the gate','kay-rescue-garret',[
      ['launcelot','Unarms and sleeps with his equipment beside him.','set his harness by him'],
      ['kay-rescue-hostess','Shows Launcelot to the garret over the gate.','his host brought him'],
    ],'The host’s role wording does not change the earlier explicit identification as a gentlewoman. Her presence need not persist after he sleeps.'),
    scene('The knock and three pursuers','kay-rescue-gate-and-garret',[
      ['launcelot','Wakes and looks down at one knight defending against three.','looked out at the window'],
      ['kay','Knocks urgently and fights the three pursuers.','that one knight turned on them'],
    ],'Kay remains anonymous to Launcelot in the action at first. The observer is above the gate while the fight occurs outside.'),
    scene('Launcelot descends by a sheet','kay-rescue-gate',[
      ['launcelot','Arms and descends from the window by a sheet to intervene.','by a sheet down'],
    ],'The descent is a specific route between levels, not a doorway shared with the ground-floor gate.'),
    scene('The three turn upon Launcelot','kay-rescue-gate',[
      ['launcelot','Fights all three after they leave Kay.','assailed him on every side'],
      ['kay','Is named as the man the attackers leave.','left Sir Kay'],
    ],'The three attackers dismount and remain unnamed here; they are distinct from the later three bridge brothers.'),
    scene('Kay’s help declined','kay-rescue-gate',[
      ['kay','Offers help, then stands aside at the rescuer’s request.','so stood aside'],
      ['launcelot','Asks to fight the three alone.','I will none of your help'],
    ],'Kay is present as a witness, not a fourth opponent.'),
    scene('The three overthrown','kay-rescue-gate',[
      ['launcelot','Knocks down all three within six strokes but declines their surrender to him.','within six strokes'],
    ],'All three are alive and pleading. Do not generate three deaths from the overthrow.'),
    scene('The condition of mercy','kay-rescue-gate',[
      ['launcelot','Requires the three to yield to Kay to save their lives.','yield you unto Sir Kay'],
    ],'The captives reluctantly agree. Their objection confirms Kay was the man they pursued, not the concealed rescuer’s true identity.'),
    scene('The oath for Guenever’s court','kay-rescue-gate',[
      ['launcelot','Orders the three to present themselves to Guenever at Whitsunday as Kay’s prisoners.','say that Sir Kay sent you'],
    ],'They swear on their swords and depart. The oath is future attendance, not their physical arrival at court now.'),
    scene('The two admitted to the lodging','kay-rescue-courtelage',[
      ['launcelot','Knocks with his sword pommel and explains his intervention.','pommel of his sword'],
      ['kay','Enters the lodging with his rescuer.','in they entered Sir Kay and he'],
      ['kay-rescue-hostess','Opens to the pair and expresses surprise.','I weened ye had been in your bed'],
    ],'Launcelot returns by the gate, not by climbing back up the sheet.'),
    scene('Kay recognizes Launcelot','kay-rescue-lit-interior',[
      ['kay','Recognizes Launcelot by the light and kneels in thanks.','Sir Kay knew well'],
      ['launcelot','Welcomes Kay and offers rest.','here shall ye repose you'],
    ],'Recognition occurs here; Kay did not necessarily identify the rescuer outside in moonlight.'),
    scene('Kay’s supper and the shared bed','kay-rescue-lodging',[
      ['kay','Unarms, eats heartily and shares a bed with Launcelot.','he ate strongly'],
      ['launcelot','Lodges with Kay in one bed.','together in one bed'],
    ],'The source states shared sleeping accommodation without narrating sexual activity.'),
    scene('Launcelot takes Kay’s harness and horse','kay-rescue-departure',[
      ['launcelot','Leaves Kay asleep and takes his armour, shield and horse.','took Sir Kay’s armour'],
      ['kay','Remains asleep when Launcelot departs in his equipment.','left Sir Kay sleeping'],
    ],'This creates the disguise and exchanges equipment left behind. The taken horse differs from Gaheris’s loaned mount, which now remains with Launcelot’s gear.'),
    scene('Kay finds the exchanged equipment','kay-rescue-lodging',[
      ['kay','Wakes, recognizes the exchange and expects safety in Launcelot’s arms.','bycause of his armour and shield'],
    ],'Kay understands Launcelot’s likely purpose; that does not give every future opponent the same knowledge.'),
    scene('Kay leaves in Launcelot’s harness','kay-rescue-departure',[
      ['kay','Thanks the host and departs in the exchanged equipment.','departed Sir Kay'],
    ],'Launcelot has already left on a separate route. The two are no longer one travelling party.'),
  ]},
  {book:6,chapter:12,scenes:[
    scene('The three pavilions on the long bridge','three-brothers-long-bridge',[
      ['launcelot','Passes three pavilions without speaking while disguised as Kay.','spake no word'],
    ],'Each pavilion has three squires, for nine in all, with shields and spears displayed. This bridge differs from Tintagil’s chief porter bridge.'),
    scene('The mistaken identification','three-brothers-long-bridge',[], 'The three brothers mistake Kay’s borrowed heraldry for Kay himself. Their identification is false and does not rename Launcelot.'),
    scene('Gaunter decides to follow','three-brothers-long-bridge',[
      ['gaunter','Volunteers to test the apparently proud Kay.','Sir Gaunter'],
    ],'Gaunter is named before his brothers. He has not yet overtaken the passing knight.'),
    scene('Gaunter pursues the passing knight','three-brothers-pursuit-road',[
      ['gaunter','Arms, mounts and pursues, calling the unknown rider Kay.','Abide, thou proud knight Sir Kay'],
    ],'The pursued man is Launcelot; Gaunter’s mistaken address is not evidence Kay has rejoined him.'),
    scene('Gaunter’s course','three-brothers-combat-road',[
      ['gaunter','Breaks his spear and is unhorsed.','Sir Gaunter’s spear brake'],
      ['launcelot','Throws Gaunter and his horse.','smote him down horse and man'],
    ],'The fall is not fatal, as his later return confirms.'),
    scene('The brothers speculate about Kay','three-brothers-long-bridge',[
      ['gilmere','Suggests the rider killed Kay and took his equipment.','Sir Gilmere'],
      ['raynold','Urges rescue and speculates about three famous knights.','Sir Raynold'],
    ],'Kay’s alleged death is a false inference. Launcelot, Tristram and Pelleas are candidates in their speech, not three arriving riders.'),
    scene('Gilmere’s course','three-brothers-combat-road',[
      ['gilmere','Pursues and is struck unconscious.','lay in a swoon'],
      ['launcelot','Overthrows Gilmere.','smote him down'],
    ],'Unconsciousness is not death. Raynold’s next fear about both brothers remains mistaken.'),
    scene('Raynold’s challenge','three-brothers-combat-road',[
      ['raynold','Challenges reluctantly because he thinks his brothers may be dead.','as I suppose thou hast slain'],
    ],'The supposition must not override the living brothers who return shortly.'),
    scene('Raynold’s encounter','three-brothers-combat-road',[
      ['raynold','Breaks his spear and begins sword combat.','both their spears'],
      ['launcelot','Fights Raynold with sword after the collision.','lashed together eagerly'],
    ],'Neither horse is explicitly killed in this encounter.'),
    scene('Gaunter and Gilmere return to the fight','three-brothers-combat-road',[
      ['gaunter','Recovers and calls Gilmere to help Raynold.','arose Sir Gaunter'],
      ['gilmere','Recovers, mounts and joins the renewed attack.','leapt on their horses'],
    ],'Both recover within the same episode; this is not a resurrection.'),
    scene('The three brothers overthrown','three-brothers-combat-road',[
      ['launcelot','Throws Raynold and then strikes down the two returning brothers.','at two strokes'],
      ['raynold','Falls from his horse under Launcelot’s stroke.','fell off his horse'],
      ['gaunter','Is overthrown again with Gilmere.','other two brethren'],
      ['gilmere','Falls in the second attack.','struck them down'],
    ],'All survive to the following proposed surrender.'),
    scene('Launcelot checks Raynold','three-brothers-combat-road',[
      ['launcelot','Stops the bloodied Raynold and recalls witnessing his knighting.','when thou wert made knight'],
      ['raynold','Offers submission if the victor names himself.','with that we knew your name'],
    ],'The earlier knighting is a recollection. The brothers now know the rider is not Kay but still lack his confirmed name.'),
    scene('The pledge to Guenever','three-brothers-combat-road',[
      ['launcelot','Withholds his name and sends the three to Guenever as Kay’s prisoners.','say that Sir Kay sent you'],
    ],'The assigned credit remains deceptive. The actual revelation waits until court.'),
    scene('Launcelot rides away from the brothers','three-brothers-departure-road',[
      ['launcelot','Leaves after the three swear the pledge.','passed forth Sir Launcelot'],
    ],'The brothers remain to help each other; they are no longer his travelling companions.'),
  ]},
  {book:6,chapter:13,scenes:[
    scene('The four knights beneath the oak','four-knights-oak',[
      ['launcelot','Sees four knights of Arthur’s court in a clearing.','he saw four knights'],
      ['sagramore','Waits beneath the oak with three companions.','Sir Sagramour le Desirous'],
      ['ector-de-maris','Is present among the four.','Ector de Maris'],
      ['gawaine','Waits in the clearing.','Sir Gawaine'],
      ['uwaine-morgan-son','Joins the four beneath the tree.','Sir Uwaine'],
    ],'Ector’s company has changed since the earlier three-man search. The source does not narrate every intervening reunion or departure.'),
    scene('The mistaken arms of Kay','four-knights-oak',[], 'The four infer Kay’s identity from the borrowed arms. Launcelot knows whom he sees; recognition is not reciprocal.'),
    scene('Sagramour’s course','four-knights-combat',[
      ['sagramore','Challenges the supposed Kay and is unhorsed.','Sir Sagramour'],
      ['launcelot','Recognizes Sagramore and throws horse and rider.','knew him well'],
    ],'The observation that the victor is bigger than Kay weakens the disguise without confirming the true identity.'),
    scene('Ector’s course','four-knights-combat',[
      ['ector-de-maris','Is pierced through shield and shoulder and falls with his horse.','shield and shoulder'],
      ['launcelot','Overthrows Ector without breaking his spear.','ever his spear held'],
    ],'This is an actual shoulder wound, not merely a harmless tournament fall.'),
    scene('Uwaine’s course','four-knights-combat',[
      ['uwaine-morgan-son','Assumes Kay was killed, challenges and is stunned.','long he wist not where he was'],
      ['launcelot','Recognizes and overthrows Uwaine.','Sir Launcelot knew him well'],
    ],'Kay remains alive elsewhere. Uwaine’s conjecture is false, and his own disorientation is not death.'),
    scene('Gawaine’s course','four-knights-combat',[
      ['gawaine','Breaks his spear and has his horse overturned.','his horse reversed up-so-down'],
      ['launcelot','Recognizes Gawaine and wins the encounter.','Sir Launcelot knew him well'],
    ],'The horse is not explicitly dead; the four later recover their mounts.'),
    scene('Launcelot rides on with the unbroken spear','four-knights-departure',[
      ['launcelot','Rides on smiling and praises the spear.','there came never a better'],
      ['gawaine','Struggles to get clear of his horse.','avoid his horse'],
    ],'The endpoints diverge: Launcelot leaves while Gawaine remains recovering.'),
    scene('The four comfort one another','four-knights-combat',[
      ['gawaine','Comments on the single spear that defeated all four.','one spear hath felled us all four'],
    ],'Sagramore, Ector and Uwaine join the mutual consolation. Their collective curse is speech, not a literal demon entering the scene.'),
    scene('Gawaine’s suspicion of the rider','four-knights-combat',[
      ['gawaine','Suspects Launcelot from his riding and defers certainty until court.','then shall we wit'],
    ],'The four recover their horses with difficulty. Suspicion remains less than confirmed recognition.'),
  ]},
  {book:6,chapter:14,scenes:[
    scene('The black brachet and blood trail','gilbert-blood-trail',[
      ['launcelot','Follows a black brachet along a blood trail.','a black brachet'],
    ],'This dog differs from the white wedding brachet. The apparent wounded deer is an initial interpretation, not a confirmed animal victim.'),
    scene('The marsh and old bridge','gilbert-old-manor-bridge',[
      ['launcelot','Follows the dog through marsh and over a weak old bridge.','old and feeble'],
    ],'This manor bridge differs from both earlier long bridges. Its condition matters for the route but supplies no modern coordinate.'),
    scene('The body in the hall','gilbert-old-manor-hall',[
      ['launcelot','Finds a dead knight while the dog licks his wounds.','a dead knight'],
      ['gilbert-bastard','Lies dead in the manor hall.','there he saw lie'],
    ],'The corpse is not named yet. Launcelot has not killed him merely because he follows the trail.'),
    scene('The grieving wife’s accusation','gilbert-old-manor-hall',[
      ['gilbert-wife','Initially accuses the visitor, then accepts he is not the wounded killer.','I trow it be not ye'],
      ['launcelot','Denies harming the knight and offers sympathy.','I did never this knight no harm'],
    ],'The wife’s changed understanding is explicit. Her prediction that the killer cannot recover is not a confirmed death.'),
    scene('Gilbert the Bastard named','gilbert-old-manor-hall',[
      ['launcelot','Asks the dead man’s name and offers consolation.','What was your husband’s name?'],
      ['gilbert-wife','Names her husband Gilbert the Bastard and says she does not know his killer’s name.','Sir Gilbert the Bastard'],
    ],'Her knowledge is limited; do not give her the later identification of Meliot before it is supplied.'),
    scene('The wounded knight’s sister','meliot-sister-forest-meeting',[
      ['launcelot','Meets a woman who recognizes him and requests help.','there he met with a damosel'],
      ['meliot-sister','Describes her brother’s bleeding wounds and the prescribed chapel objects.','help my brother'],
    ],'Her brother, Gilbert and the sorceress are absent subjects. The prophecy of a cure is an instruction, not already successful treatment.'),
    scene('Meliot named and the quest accepted','meliot-sister-forest-meeting',[
      ['meliot-sister','Names her brother Meliot de Logres.','Sir Meliot de Logres'],
      ['launcelot','Recognizes a fellow knight and undertakes to help.','a fellow of the Table Round'],
    ],'The name resembles Meliot of Logurs earlier in the book; final identity review must preserve the spelling variation and source context rather than invent unsupported parentage.'),
    scene('The way to the Chapel Perilous','chapel-perilous-approach',[
      ['meliot-sister','Gives directions and says she will wait for his return.','here I shall abide'],
    ],'The sister does not accompany him inside the chapel. Her future waiting position matters to the return route.'),
  ]},
  {book:6,chapter:15,scenes:[
    scene('The little gate of the Chapel Perilous','chapel-perilous-gate',[
      ['launcelot','Reaches the chapel, dismounts and ties his horse at the small gate.','a little gate'],
    ],'The mount stays outside while he enters on foot.'),
    scene('The inverted shields and black-armoured figures','chapel-perilous-churchyard',[
      ['launcelot','Sees inverted familiar shields and thirty towering armed figures and prepares to defend himself.','a thirty great knights'],
    ],'The figures are threatening manifestations of uncertain nature; do not create thirty named historical knights from the shields or infer every former shield owner is dead.'),
    scene('The figures give passage','chapel-perilous-churchyard',[
      ['launcelot','Gains courage as the figures scatter and allow passage.','gave him the way'],
    ],'No fight or thirty deaths occurs. Their withdrawal permits entry.'),
    scene('The dim lamp and shrouded corpse','chapel-perilous-interior',[
      ['launcelot','Enters and sees a silk-covered corpse by a dim lamp.','a dim lamp'],
      ['gilbert-bastard','His shrouded corpse is encountered in the chapel.','a corpse hylled'],
    ],'The later disclosure identifies the corpse as Gilbert, previously found at the manor. The intervening transport is not narrated; do not invent a second Gilbert or a named funeral escort.'),
    scene('The piece cut from the silk','chapel-perilous-interior',[
      ['launcelot','Cuts a piece from the corpse’s cloth and fears a tremor.','cut a piece away'],
    ],'He takes a fragment, not the entire shroud. The apparent earth movement is the experience described, not a mapped regional earthquake.'),
    scene('The sword taken beside the corpse','chapel-perilous-interior',[
      ['launcelot','Takes the sword beside the dead knight and hurries out.','a fair sword lie by the dead knight'],
    ],'The retrieved sword is a second object distinct from his own fighting sword and the fragment of silk.'),
    scene('The figures demand the sword','chapel-perilous-churchyard',[
      ['launcelot','Refuses the figures’ demand that he abandon the sword.','with no great word get ye it again'],
    ],'The collective figures speak but receive neither surrender nor the object. Their death threat is not his death.'),
    scene('The maiden beyond the churchyard','chapel-perilous-exterior',[
      ['hellawes','Threatens death if Launcelot keeps the sword, then reveals leaving it would cost him Guenever.','leave that sword behind thee'],
      ['launcelot','Refuses to abandon the recovered blade.','I leave it not'],
    ],'The enchantress is unnamed at first. Her contradictory warnings are manipulative speech, not a successful transfer or a present visit by Guenever.'),
    scene('The refused kiss','chapel-perilous-exterior',[
      ['hellawes','Requests one kiss.','kiss me but once'],
      ['launcelot','Refuses the request.','God me forbid'],
    ],'No kiss occurs; the later explanation concerns an avoided lethal enchantment.'),
    scene('The enchantress explains her design','chapel-perilous-exterior',[
      ['hellawes','Confesses the trap, her seven-year obsession and intended possession of his corpse.','I had kept no more joy'],
      ['launcelot','Asks protection from her craft.','Jesu preserve me'],
    ],'Gawaine’s earlier visit and Gilbert’s lost left hand are retrospective claims, not a new fight. Launcelot remains alive and resists the plan.'),
    scene('Launcelot leaves the enchantress','chapel-perilous-departure',[
      ['launcelot','Recovers his horse and rides away.','took his horse'],
    ],'The sword and cloth stay with him; the enchantress is left behind.'),
    scene('Hellawes’s later death reported','narrative-commentary',[],
      'The narrator names Hellawes of Castle Nigramous and reports her death within a fortnight. That future interval is not elapsed time before Launcelot immediately returns to the waiting sister.','prolepsis'),
    scene('The waiting sister sees Launcelot','meliot-sister-return-meeting',[
      ['launcelot','Returns to the waiting sister.','met with the damosel'],
      ['meliot-sister','Rejoices at his return.','clapped her hands'],
    ],'The waiting sister is distinct from Hellawes. Do not put the enchantress in the healing party.'),
    scene('Meliot’s sickroom','meliot-recovery-castle',[
      ['launcelot','Rides to the castle and recognizes the pale wounded Meliot.','he knew him'],
      ['meliot-logurs','Kneels and begs Launcelot for help.','O lord Sir Launcelot, help me!'],
      ['meliot-sister','Brings Launcelot to her brother’s lodging.','they rode unto a castle'],
    ],'The working key links the Logres/Logurs name pending final identity approval. The castle is not automatically Castle Nigramous.'),
    scene('The sword and silk applied','meliot-recovery-castle',[
      ['launcelot','Touches the wounds with Gilbert’s sword and wipes them with the cloth.','Sir Gilbert’s sword'],
      ['meliot-logurs','Is immediately and completely healed.','an wholer man'],
    ],'The miracle is explicit. The source does not separately narrate final disposal or return of the healing objects.'),
    scene('The night’s hospitality','meliot-recovery-castle',[
      ['launcelot','Receives joyful hospitality after the cure.','all the cheer'],
    ],'Meliot and his sister are the established hosts; no new feast-wide court is introduced.'),
    scene('The charge to meet at Pentecost','meliot-recovery-castle-departure',[
      ['launcelot','Leaves next morning and asks Meliot to go to Arthur’s court.','took his leave'],
      ['meliot-logurs','Receives the invitation for approaching Pentecost.','bade Sir Meliot hie him'],
    ],'Departure and the future meeting are distinct. Both men are alive, and Meliot’s formerly fatal-looking wound is healed.'),
  ]},
  {book:6,chapter:16,scenes:[
    scene('The falcon’s bells by the castle','phelot-castle-elm',[
      ['launcelot','Hears bells and sees a falcon fly toward an elm with long lines at its feet.','two bells ring'],
    ],'The bells belong to the hawk, not two church towers or a battle alarm.'),
    scene('The falcon caught in the elm','phelot-castle-elm',[
      ['launcelot','Sees the falcon trapped by its jesses and pities it.','hung by the legs fast'],
    ],'The hawk is alive and caught, not a dead bird requiring replacement.'),
    scene('The lady’s appeal','phelot-castle-elm',[
      ['phelot-wife','Calls Launcelot by name and says her husband will kill her if the hawk is lost.','my lord will destroy me'],
      ['launcelot','Hears the appeal to his knighthood.','O Launcelot, Launcelot'],
    ],'The threat is her account and part of a trap. It does not prove a current assault by the absent husband.'),
    scene('Phelot named in her account','phelot-castle-elm',[
      ['phelot-wife','Names her husband as Phelot of Northgalis’s service.','Sir Phelot'],
      ['launcelot','Agrees to attempt the rescue despite difficulty climbing.','I am an ill climber'],
    ],'The named husband has not yet emerged. The king of Northgalis is an absent liege, not a participant.'),
    scene('The horse tied and armour removed','phelot-castle-elm',[
      ['launcelot','Ties his horse, asks help unarming and strips to shirt and breeches.','unto his shirt and breech'],
      ['phelot-wife','Helps with the requested unarming.','prayed the lady to unarm him'],
    ],'His armour and sword remain below. The horse’s exact position becomes important for the escape.'),
    scene('The climb to recover the falcon','phelot-elm-canopy',[
      ['launcelot','Climbs, secures the lines to rotten wood and drops the hawk with it.','threw the hawk down'],
    ],'He is above the ground and cannot instantly reach his discarded weapons.'),
    scene('The hawk returned and Phelot emerges','phelot-elm-ground',[
      ['phelot-wife','Receives the rescued falcon.','gat the hawk in her hand'],
      ['phelot','Emerges armed and stands at the tree trunk to kill Launcelot.','stood at the bole of the tree'],
    ],'Launcelot remains in the tree. The wife’s possession of the hawk is now restored.'),
    scene('The trap acknowledged','phelot-elm',[
      ['launcelot','Accuses the woman and protests the unequal attempted killing.','why have ye betrayed me?'],
      ['phelot','Admits directing his wife and refuses mercy.','as I commanded her'],
    ],'The husband confirms the deception. This is not a consensual arranged duel.'),
    scene('Launcelot requests access to a sword','phelot-elm',[
      ['launcelot','Asks that his sword be hung where he can reach it.','hang my sword upon a bough'],
      ['phelot','Refuses access to any weapon.','thou gettest no weapon'],
    ],'The request is refused; do not place the sword on a convenient branch as if granted.'),
    scene('The bare bough broken off','phelot-elm-canopy',[
      ['launcelot','Breaks off a large leafless bough as an improvised defence.','a big bough leafless'],
    ],'The bough is distinct from the earlier rotten wood used with the hawk.'),
    scene('The leap beyond the horse','phelot-elm-ground',[
      ['launcelot','Descends and leaps to the far side of his horse away from Phelot.','further side of the horse'],
    ],'The horse acts as cover; no horse death is stated.'),
    scene('The bough checks Phelot’s stroke','phelot-elm-ground',[
      ['phelot','Swings at Launcelot and is struck unconscious.','fell down in a swoon'],
      ['launcelot','Blocks with the bough and strikes Phelot’s head.','put away the stroke'],
    ],'The swoon precedes the actual killing; it is not already death.'),
    scene('Phelot’s sword taken','phelot-elm-ground',[
      ['launcelot','Takes Phelot’s sword and beheads him.','took his sword out of his hand'],
      ['phelot','Is killed with his own captured sword.','struck his neck from the body'],
    ],'The blade is Phelot’s, not an unexplained recovery of Launcelot’s inaccessible sword.'),
    scene('The wife’s lament','phelot-elm-ground',[
      ['phelot-wife','Laments her husband’s death.','why hast thou slain my husband?'],
      ['launcelot','Blames the attempted treacherous killing for the result.','with falsehood'],
    ],'Her lament does not reverse the earlier admission that she assisted the trap.'),
    scene('The lady’s swoon','phelot-elm-ground',[
      ['phelot-wife','Swoons as if dying.','as though she would die'],
    ],'The source does not certify her death. Keep the simile distinct from Phelot’s actual beheading.'),
    scene('Launcelot rearms and departs','phelot-castle-departure',[
      ['launcelot','Recovers his armour, dresses hurriedly and rides away fearing further attackers.','gat all his armour'],
    ],'The nearby castle is a feared source of reinforcements, not an actually narrated pursuit.'),
  ]},
  {book:6,chapter:17,scenes:[
    scene('The pursuit in the valley','pedivere-valley',[
      ['launcelot','Sees an armed man pursuing a woman who calls for rescue.','prayed him to rescue her'],
      ['pedivere','Chases the woman intending to kill her.','with a naked sword'],
      ['pedivere-wife','Flees and appeals to Launcelot.','she cried on Sir Launcelot'],
    ],'Neither spouse is named at first. The intended killing has not yet happened.'),
    scene('Launcelot rides between the pair','pedivere-valley',[
      ['launcelot','Interposes and offers combat rather than permit the killing.','rode between them'],
      ['pedivere','Claims she is his wife and has betrayed him.','betwixt me and my wife'],
    ],'The accusation is a claim rather than a verified affair. The wife remains with them.'),
    scene('The wife denies the accusation','pedivere-valley',[
      ['pedivere-wife','Denies wrongdoing with her cousin and asks protection.','there was never sin betwixt us'],
      ['launcelot','Promises that her husband shall not be able to kill her.','it shall not lie in his power'],
    ],'The cousin is an absent subject of jealousy. The text preserves her denial without presenting independent proof of the husband’s claim.'),
    scene('The husband feigns submission','pedivere-valley-road',[
      ['pedivere','Pretends to accept Launcelot’s authority.','I will be ruled'],
      ['launcelot','Rides on one side while the woman rides on the other.','on the one side'],
      ['pedivere-wife','Continues with the two men under the promised protection.','she on the other'],
    ],'The pretended submission does not establish a sincere change of intent.'),
    scene('The invented riders behind them','pedivere-valley-road',[
      ['pedivere','Distracts Launcelot with a claim of approaching armed riders.','yonder come men of arms'],
    ],'No such riders are independently seen. Do not introduce a real pursuing army from this deception.'),
    scene('The wife struck while Launcelot looks away','pedivere-valley-road',[
      ['launcelot','Turns back without suspecting treachery.','thought no treason'],
      ['pedivere','Beheads his wife during the distraction.','swapped off his lady’s head'],
      ['pedivere-wife','Is killed while supposedly protected.','his lady’s head'],
    ],'The murder is completed now. Launcelot’s earlier assurance has failed; do not replace the event with a successful rescue.'),
    scene('Launcelot confronts the husband','pedivere-valley-road',[
      ['launcelot','Calls the killer a traitor and says he has shamed him.','thou hast shamed me for ever'],
    ],'Pedivere remains the present addressee beside the dead wife.'),
    scene('The husband begs mercy','pedivere-valley-road',[
      ['launcelot','Dismounts, draws to kill and demands a fight.','arise and fight with me'],
      ['pedivere','Falls down, clings to Launcelot and refuses to rise without mercy.','gripped Sir Launcelot by the thighs'],
    ],'The killer remains alive and pleading. Launcelot does not behead him in immediate retaliation.'),
    scene('The offered unequal duel','pedivere-valley-road',[
      ['launcelot','Offers to fight stripped to his shirt with only a sword.','I will unarm me'],
    ],'The proposed unarming is not actually carried out before the refusal.'),
    scene('Pedivere refuses to fight','pedivere-valley-road',[
      ['pedivere','Is named and refuses the offered combat.','said Pedivere'],
    ],'The reader learns the name here; Launcelot asks it explicitly in the next exchange.'),
    scene('The oath on Launcelot’s sword','pedivere-valley-road',[
      ['launcelot','Requires the killer to carry wife and head to Guenever without rest.','swear upon my sword'],
      ['pedivere','Swears the charge and names himself.','my name is Pedivere'],
    ],'This is an oath and imposed burden, not the victim’s resurrection or immediate court arrival.'),
    scene('Pedivere brings the body to Winchester','winchester-royal-court',[
      ['pedivere','Reaches the queen carrying the corpse and admits the truth.','told all the truth'],
      ['guenever','Receives the killer and his account at Winchester.','found the queen'],
      ['arthur','Is with Guenever at Winchester.','with King Arthur at Winchester'],
      ['pedivere-wife','Her dead body and head are brought before the queen.','dead lady and the head'],
    ],'Launcelot does not accompany the penitent. The court’s location is explicitly Winchester in this passage.'),
    scene('Guenever’s penance','winchester-royal-court',[
      ['guenever','Orders a journey with the corpse to the pope and a new lodging every night.','unto the Pope of Rome'],
      ['pedivere','Swears and departs under the imposed penance.','This oath there he made'],
    ],'The journey is ordered now. The pope is absent, and the dead wife remains a burden, not a live travelling companion.'),
    scene('The Roman burial and later hermitage reported','narrative-commentary',[],
      'The narrator summarizes the Roman burial, a papal order to return to Guenever and Pedivere’s later religious life. These future events are not elapsed time in Launcelot’s still-unfinished forest journey.','prolepsis'),
  ]},
  {book:6,chapter:18,scenes:[
    scene('Launcelot’s homecoming before Pentecost','arthur-pentecost-court',[
      ['launcelot','Returns two days before Pentecost to a joyful welcome.','two days afore'],
      ['arthur','Welcomes Launcelot with the court.','the king and all the court'],
    ],'His return occurs before the feast. Do not impose an exact Gregorian year on the relative dating.'),
    scene('The four recognize Kay’s borrowed gear','arthur-pentecost-court',[
      ['gawaine','Recognizes the victor of the oak encounter.','then they wist well'],
      ['uwaine-morgan-son','Confirms the disguised rider’s identity from Kay’s gear.','in Kay’s armour'],
      ['sagramore','Joins the recognition and amusement.','Sir Sagramore'],
      ['ector-de-maris','Sees Launcelot and resolves the earlier uncertainty.','Sir Ector de Maris'],
      ['launcelot','Appears before the four still in Kay’s armour.','saw Sir Launcelot'],
    ],'Their earlier suspicion becomes confirmed knowledge now. The text does not separately narrate return of the two exchanged sets of equipment.'),
    scene('The released prisoners return','arthur-pentecost-court',[],
      'Turquine’s former prisoners arrive successively and honour their rescuer. The arrivals are staggered, not proof every prisoner entered at the same instant.'),
    scene('Gaheris recounts the Turquine battle','arthur-pentecost-court',[
      ['gaheris','Gives Arthur his eyewitness account from beginning to end.','I saw all the battle'],
      ['arthur','Hears Gaheris’s account.','told King Arthur'],
    ],'The near-sixty supporting knights attest the rescue, not necessarily the entire duel as personal eyewitnesses. Turquine is dead and appears only in the account.'),
    scene('Kay’s rescue recounted','arthur-pentecost-court',[
      ['kay','Explains his rescue and the safety afforded by Launcelot’s borrowed arms.','I rode in good peace'],
      ['arthur','Receives Kay’s testimony.','told the king'],
    ],'The three gate attackers are present to confirm it. They remain a different group from the three bridge brothers who arrive next.'),
    scene('The bridge brothers yield and learn the truth','arthur-pentecost-court',[
      ['gaunter','Arrives with his brothers to fulfil the surrender pledge.','there came the three knights'],
      ['gilmere','Learns the true victor was Launcelot.','When they wist that'],
      ['raynold','Is relieved at the disclosure with his brothers.','they were glad'],
      ['kay','Refuses credit and points out Launcelot.','he fought never with them'],
    ],'The anonymous collective resolves to the explicit earlier bridge trio. They learn the identity now; Kay was never their duellist.'),
    scene('Meliot’s testimony','arthur-pentecost-court',[
      ['meliot-logurs','Arrives and reports Launcelot’s cure.','Sir Meliot de Logres came home'],
      ['arthur','Hears how Meliot was saved from death.','told the king'],
    ],'Meliot is alive and cured, contrary to the earlier wife’s prediction that Gilbert’s killer could never recover.'),
    scene('The enchantment and tournament recounted','narrative-commentary',[],
      'The narrator records public knowledge of the four queens’ captivity, the daughter’s rescue and the tournament. Their being mentioned does not bring the queens or Bagdemagus’s daughter physically to this court.'),
    scene('The three defeated knights testify','arthur-pentecost-court',[
      ['gahalantine','Confirms the tournament account.','Sir Gahalantine did tell'],
      ['mador-de-la-porte','Testifies as a participant in that tournament.','Sir Mador de la Porte'],
      ['mordred','Also confirms the tournament events.','Sir Mordred'],
    ],'All three are explicitly alive despite their earlier severe injuries. No on-page treatment of each injury is supplied.'),
    scene('Belleus’s appointment','arthur-pentecost-court',[
      ['belleus-lady','Arrives and supports the requested advancement.','Then came in the lady'],
      ['launcelot','Requests Belleus’s admission as promised.','at request of Sir Launcelot'],
      ['belleus','Is made a Round Table knight.','Sir Belleus was made knight of the Round Table'],
    ],'This is the fulfilled admission, distinct from Launcelot’s earlier conditional promise. Preserve the closing colophon without introducing Gareth at court before his own opening.'),
  ]},
]
