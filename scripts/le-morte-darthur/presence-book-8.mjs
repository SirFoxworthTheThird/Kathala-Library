const scene=(title,place,cast,findings,mode=place==='narrative-commentary'?'commentary':'direct')=>[title,cast.map(([id,status,evidence])=>[id,status,place,evidence]),findings,mode]
export const presenceBookEight = [
  {book:8,chapter:1,scenes:[
    scene('Meliodas and Elizabeth in Liones','liones-meliodas-court',[
      ['meliodas','Is introduced as king of Liones and Elizabeth’s husband.','king that hight Meliodas'],
      ['elizabeth','Is named as Mark’s sister and Meliodas’s wife.','called Elizabeth'],
    ],'This returns to Tristram’s parents after adult appearances in Book VII. Arthur’s extensive sovereignty is background framing, not a dated synchronism that repairs every campaign or childhood interval.'),
    scene('The expected child','liones-meliodas-court',[
      ['elizabeth','Becomes pregnant and shares joy with her husband.','great with child'],
      ['meliodas','Rejoices in the pregnancy and mutual affection.','joy betwixt them'],
    ],'Tristram is not yet born. The pregnancy does not create an independently travelling infant character.'),
    scene('The enchanted hunt and Meliodas’ imprisonment','meliodas-enchanted-old-castle',[
      ['meliodas','Is enchanted into following a hart alone and imprisoned.','taken prisoner'],
      ['meliodas-captor','Captures the king after failing to obtain his love.','lady that him loved'],
    ],'The unnamed woman is not Elizabeth or the later stepmother. Her unreciprocated desire and imprisonment are coercion, not a mutual affair.'),
    scene('Elizabeth searches in the forest','tristram-birth-forest',[
      ['elizabeth','Goes into the forest heavily pregnant to seek her missing husband.','seek her lord'],
      ['elizabeth-attendant','Accompanies the queen on the search.','a gentlewoman with her'],
    ],'Meliodas remains captive elsewhere. The attendant is unnamed and distinct from later nurses and healers unless identified.'),
    scene('The birth beneath the trees','tristram-birth-forest',[
      ['elizabeth','Gives birth with great pain and becomes mortally ill.','delivered with great pains'],
      ['elizabeth-attendant','Helps the queen in childbirth.','helped her all that she might'],
      ['tristram','Is born in the forest.','her child'],
    ],'The narrator invokes a miracle and exposure from inadequate help. Preserve the source account without converting it into a modern clinical diagnosis or an infant’s deliberate crime.'),
    scene('Elizabeth’s last message and the child’s name','tristram-birth-forest',[
      ['elizabeth','Entrusts a farewell and asks that the child be baptized Tristram.','let call him Tristram'],
      ['elizabeth-attendant','Receives the message for Meliodas.','unto her gentlewoman'],
      ['tristram','Is shown to his dying mother.','let me see my little child'],
    ],'Her murderer language is grief and naming rhetoric, not an intentional killing by the baby. Baptism is requested, not performed yet.'),
    scene('Elizabeth dies and the barons arrive','tristram-birth-forest',[
      ['elizabeth','Dies after childbirth.','gave up the ghost and died'],
      ['elizabeth-attendant','Lays the queen beneath a tree and wraps the infant against cold.','lapped the child'],
      ['tristram','Is protected by the attendant after his mother’s death.','for cold'],
    ],'The barons arrive and wrongly suppose the missing king destroyed. Meliodas is alive in captivity; the dead queen is not a report of his death.'),
  ]},
  {book:8,chapter:2,scenes:[
    scene('The infant spared by the barons','tristram-birth-forest-to-court',[
      ['elizabeth-attendant','Persuades most barons to reject a plot to kill the infant.','fair speech of the gentlewoman'],
      ['tristram','Survives the barons’ succession plot.','would have slain the child'],
      ['elizabeth','Her corpse is carried home for mourning.','carry home the dead queen'],
    ],'The proposed killing is prevented. The unnamed faction is motivated by lordship; do not assign the attempt to every baron indiscriminately.'),
    scene('Meliodas freed and Elizabeth buried','meliodas-release-and-return',[
      ['merlin','Releases Meliodas the morning after Elizabeth’s death.','Merlin delivered King Meliodas'],
      ['meliodas','Returns, mourns, buries Elizabeth and has Tristram baptized under her chosen name.','let christen his child'],
      ['tristram','Is baptized and named as his mother requested.','sorrowful born child'],
    ],'Merlin is active in this retrospective birth story despite his earlier reading-order imprisonment. Do not infer that Nimue released him. Burial and baptism follow the return; not all named persons occupy one room.'),
    scene('The second marriage and the succession plot','liones-second-marriage',[
      ['meliodas','Remarries after seven years without a wife.','endured seven years'],
      ['tristram-stepmother','Marries Meliodas, bears children and plans Tristram’s poisoning.','King Howell’s daughter'],
      ['tristram','Is well raised during the interval and then becomes the succession target.','Tristram was nourished well'],
    ],'The queen is unnamed. She is Howell of Brittany’s daughter, not automatically linked to every other Howell by name; childbirth introduces additional unnumbered years after the seven-year widowhood.'),
    scene('The poisoned silver cup','tristram-childrens-chamber',[
      ['tristram','Is in the shared children’s chamber targeted by poisoned drink.','Tristram and her children were together'],
    ],'The queen arranges the poison but is not necessarily in the room. Silver piece denotes the vessel; do not create a silver coin as the drinking object.'),
    scene('The queen’s son drinks the poison','tristram-childrens-chamber',[
      ['tristram-half-brother-poison-victim','Mistakes the poisoned drink for refreshment and dies suddenly.','the child brast and was dead'],
    ],'The queen learns and grieves, while Meliodas does not yet understand the plot. Tristram is not the child who drank or died.'),
    scene('The second cup and Meliodas’ escape','meliodas-second-poison-cup',[
      ['tristram-stepmother','Prepares another poisoned vessel and snatches it from her husband before he drinks.','pulled the piece from him'],
      ['meliodas','Finds the wine and almost drinks it.','as he would have drunken'],
    ],'The king does not swallow the poison. The second prepared drink differs from the fatal first dose; the text does not secure vessel identity.'),
    scene('The queen confesses','meliodas-second-poison-cup',[
      ['meliodas','Threatens with his sword and demands the truth.','pulled out his sword'],
      ['tristram-stepmother','Confesses the attempt to secure her children’s inheritance.','her children should rejoice his land'],
    ],'Meliodas learns the plot now. The threatened killing is deferred to legal judgement rather than performed in the chamber.'),
    scene('The sentence and the fire prepared','tristram-stepmother-execution-place',[
      ['tristram-stepmother','Is condemned to burning by the barons’ assent.','condemned'],
    ],'The fire is prepared, but the execution has not occurred. Do not mark the queen dead.'),
    scene('Tristram asks his stepmother’s life','tristram-stepmother-execution-place',[
      ['tristram','Kneels, obtains a boon and requests mercy for his stepmother.','Give me the life of thy queen'],
      ['meliodas','Initially objects, then grants the promised life.','I will that ye have her life'],
    ],'The child’s forgiveness is explicit despite the attempt on him. The reprieve is granted before he goes to take her from the fire.'),
    scene('The reprieve and reconciliation','meliodas-reconciled-court',[
      ['tristram','Delivers the queen from execution and later reconciles the spouses.','made the king and her accorded'],
      ['tristram-stepmother','Survives and is eventually reconciled to Meliodas.','delivered her from the death'],
      ['meliodas','Initially separates from her, then bars Tristram from remaining at court.','abide no longer'],
    ],'The narrative calls the child Sir without narrating knighthood yet. Do not use the courtesy title to advance the later actual ceremony.'),
  ]},
  {book:8,chapter:3,scenes:[
    scene('Gouvernail and the years in France','tristram-france-education',[
      ['gouvernail','Is appointed tutor and accompanies Tristram to France.','his name was Gouvernail'],
      ['tristram','Spends more than seven years learning language, manners and arms.','more than seven years'],
    ],'The training interval follows the earlier childhood and poison story. Do not add an exact birth year or assert he is already a knight from martial education alone.'),
    scene('Tristram returns to his father','meliodas-returned-son-court',[
      ['tristram','Returns to Meliodas after his education.','came home to his father'],
    ],'The return is explicit; Gouvernail’s continued role appears later but his individual return movement is not described here.'),
    scene('Music, hunting and hawking','tristram-youth-training-summary',[
      ['tristram','Excels in music, hunting and hawking as he grows stronger.','harper passing all other'],
    ],'These are repeated activities across youth, not all one physical scene. The attribution of hunting terms is a literary claim rather than independent linguistic proof.'),
    scene('The narrator’s account of Tristram’s hunting terms','narrative-commentary',[],
      'The narrator praises the traditional attribution of hunting terminology and uses it to distinguish social classes. Preserve that viewpoint as commentary without adopting its class hierarchy as a factual judgement of personal worth.'),
    scene('Tristram at nineteen and his stepmother’s gifts','tristram-nineteen-cornwall',[
      ['tristram','Is described in Cornwall at nineteen, strong and widely loved.','nineteen years'],
      ['meliodas','Rejoices in his son.','King Meliodas had great joy'],
      ['tristram-stepmother','Loves the son who saved her and gives him many gifts.','many great gifts'],
    ],'The source names Cornwall despite the earlier Liones and France settings. Retain the geographical wording; unspecified gifts are not an invented catalogue of weapons.'),
  ]},
  {book:8,chapter:4,scenes:[
    scene('Anguish demands Cornwall’s arrears','mark-cornwall-tribute-court',[
      ['mark','Rejects Ireland’s demand for seven years’ arrears and requests trial by champions.','we will pay him no truage'],
      ['irish-tribute-messenger','Receives the answer to take to Anguish.','messenger of Ireland'],
    ],'Anguish is the absent sender. The historical right to tribute is disputed speech, not an independently adjudicated fact.'),
    scene('The refusal reported in Ireland','anguish-irish-court',[
      ['anguish-ireland','Hears the refusal and summons Marhaus.','King Anguish understood'],
      ['marhaus','Is summoned as the queen’s brother and a Round Table knight.','brother unto the queen'],
    ],'The queen is an absent kin reference, not necessarily attending. Anguish’s Irish title is retained separately from earlier Scottish namesakes pending final identity review.'),
    scene('Anguish commissions Marhaus','anguish-irish-court',[
      ['anguish-ireland','Asks Marhaus to fight for the tribute and promises adequate resources.','for our truage'],
      ['marhaus','Accepts the mission for renown and the asserted right.','right gladly go'],
    ],'The promise of resources is not an itemized completed supply. The best Round Table knight is a hypothetical opponent, not present at the commission.'),
    scene('Marhaus sails to Tintagil','tintagil-marhaus-offshore',[
      ['marhaus','Is equipped and sails to the waters by Tintagil.','arrived up in Cornwall'],
    ],'Mark learns of the arrival and fears the challenge, but is not personally boarding the ship in this scene.'),
    scene('The daily challenge and the search for a champion','tintagil-tribute-challenge',[
      ['marhaus','Stays offshore and repeatedly sends demands for tribute or battle.','abode in the sea'],
    ],'Cornish proclamations seek a champion with a promised lifelong reward. Repeated messages do not bring Marhaus physically into every court audience.'),
    scene('The rejected counsel to seek Launcelot','mark-cornwall-war-council',[
      ['mark','Accepts the barons’ advice not to seek a Round Table challenger.','king and all his barons assented'],
    ],'Launcelot is discussed but not summoned successfully. Possible disguised service is a hypothesis, not a new knight who arrives.'),
    scene('The news reaches Meliodas and Tristram','meliodas-tristram-news',[
      ['meliodas','Receives news of the unanswered challenge.','unto King Meliodas'],
      ['tristram','Is angered that no Cornish knight will face Marhaus.','young Tristram heard'],
    ],'The message reaches another household. Hearing the report does not already transport Tristram to the combat island or confer knighthood.'),
  ]},
  {book:8,chapter:5,scenes:[
    scene('Tristram asks his father’s counsel','meliodas-tristram-counsel',[
      ['tristram','Asks how to free Cornwall from tribute and defend its honour.','recover Cornwall from truage'],
      ['meliodas','Warns that no local knight can match Marhaus.','able to match with him'],
    ],'Marhaus is absent. His kinship is described through Ireland’s queen, not a present family reunion.'),
    scene('The request for Mark to confer knighthood','meliodas-tristram-counsel',[
      ['tristram','Admits he is not a knight and seeks permission to ask Mark for the order.','I am not made knight'],
      ['meliodas','Permits the journey and choice.','ruled as your courage'],
    ],'This explicit lack of knighthood controls the earlier courtesy Sir. Preparing to ride does not yet reach Cornwall.'),
    scene('The letters and brachet from France','tristram-faramon-message',[
      ['tristram','Receives love letters and a small brachet but does not reciprocate.','no joy of her letters'],
      ['hebes','Brings the French princess’s letters and dog.','a messenger with letters'],
    ],'The messenger is named Hebes only later. The princess’s death for sorrow and his subsequent return are anticipations, not present deaths or elapsed years in the departure scene. The dog is distinct from the earlier wedding brachet.'),
    scene('Tristram offers to fight for Mark','mark-cornwall-court',[
      ['tristram','Offers to champion Cornwall if Mark will knight him and gives his name.','my name is Tristram'],
      ['mark','Questions the young visitor and offers conditional knighthood.','I shall make you knight'],
    ],'Mark hears of a connection to Meliodas and his sister but does not yet explicitly recognize his own nephew until the fuller disclosure.'),
    scene('Tristram knighted and the challenge sent','mark-cornwall-court',[
      ['mark','Confers knighthood and sends a written challenge to Marhaus.','King Mark made him knight'],
      ['tristram','Receives the order before the island battle.','as he had made him knight'],
    ],'This is the actual knighting. Marhaus is the absent recipient of the message, not a witness to the ceremony.'),
    scene('Marhaus requires a royal opponent','marhaus-royal-opponent-message',[
      ['marhaus','Requires that his opponent be of royal birth.','he be of blood royal'],
      ['mark','Receives the reply and relays it to Tristram.','told him what was the answer'],
    ],'These are sequential message endpoints; the kings do not speak directly across the sea.'),
    scene('Tristram discloses his parentage','mark-cornwall-court',[
      ['tristram','Names Meliodas and Elizabeth as his parents.','born of your own sister'],
      ['mark','Recognizes and welcomes his nephew.','welcome fair nephew'],
    ],'Mark’s family knowledge changes here. Elizabeth remains dead; naming her does not create physical presence.'),
    scene('Mark equips his nephew','mark-cornwall-equipment',[
      ['mark','Supplies horse and armour and reports the royal lineage to Marhaus.','let horse Sir Tristram'],
      ['tristram','Receives the best available fighting equipment.','armed him in the best manner'],
    ],'Marhaus’s pleased response is a reported reception of the message. He remains offshore rather than attending the equipment handoff.'),
    scene('The island appointed and Tristram embarks','tristram-island-vessel',[
      ['tristram','Embarks with horse and equipment for the agreed island.','both his horse and he'],
    ],'The nearby island is unnamed. Cornwall’s spectators weep at the departure; they are not all passengers in the champion’s vessel.'),
  ]},
  {book:8,chapter:6,scenes:[
    scene('The island and Marhaus’ six ships','tristram-marhaus-island',[
      ['tristram','Lands and sees six anchored ships on the other side.','six ships'],
      ['marhaus','Waits ashore beneath the ships’ shadow.','under the shadow of the ships'],
    ],'The opponents are still separated across the island. The ships are a small fleet, not six magical duplicates of one named vessel.'),
    scene('Gouvernail prepares the horse and harness','tristram-island-landing',[
      ['gouvernail','Brings the horse ashore and prepares the equipment.','dress his harness'],
      ['tristram','Mounts and readies his shield.','mounted upon his horse'],
    ],'The tutor now serves as attendant. His presence is explicit without requiring an invented intervening appointment.'),
    scene('Marhaus sighted under the ships’ shadow','tristram-island-landing',[
      ['tristram','Asks where the opponent is, then confirms he sees him.','now I see him'],
      ['gouvernail','Points out Marhaus mounted beneath the ships.','under the umbre of his ships'],
    ],'Marhaus is visible at a distance; he is not the third participant in this conversation.'),
    scene('The farewell and burial instructions','tristram-island-landing',[
      ['tristram','Sends a conditional burial message to Mark and declares he will not flee.','if that I be slain'],
      ['gouvernail','Receives the instructions for the uncle.','commend me unto mine eme'],
    ],'No death or burial occurs. The threat to deny Christian burial after cowardice is part of Tristram’s instructions, not a current judgement by the narrator.'),
    scene('Gouvernail ordered away from the island','tristram-island-vessel-separation',[
      ['tristram','Orders Gouvernail to keep away until the battle is decided.','come thou not nigh'],
      ['gouvernail','Departs weeping from his lord.','either departed from other'],
    ],'The attendant is not continuously beside Tristram during the duel. His later return is a new physical arrival.'),
  ]},
  {book:8,chapter:7,scenes:[
    scene('Marhaus urges the new knight to withdraw','tristram-marhaus-combat-island',[
      ['marhaus','Warns Tristram of his proven strength and urges retreat.','return again unto thy vessel'],
    ],'Tristram is present as the addressed opponent, still willing to fight; the warning does not send him home.'),
    scene('Tristram declares his cause','tristram-marhaus-combat-island',[
      ['tristram','Affirms royal birth, the new knighthood and his vow to end tribute.','knighthood this day'],
    ],'The same-day claim is retained alongside the preparation and messages. Do not invent a calendar to force every journey into measured hours.'),
    scene('Marhaus accepts the challenge','tristram-marhaus-combat-island',[
      ['marhaus','Accepts and recalls Arthur’s grant of Round Table membership.','King Arthur made me'],
    ],'The membership is an earlier ceremony, not Arthur arriving to admit him on the island.'),
    scene('The charge and Tristram’s side wound','tristram-marhaus-combat-island',[
      ['marhaus','Wounds Tristram’s side with his spear during mutual unhorsing.','great wound in the side'],
      ['tristram','Falls with his horse and then draws for combat on foot.','avoided their horses'],
    ],'Neither horse is explicitly killed by this fall. The wound is later revealed poisoned; the present cut does not give the patient that knowledge.'),
    scene('The battle of more than half a day','tristram-marhaus-combat-island',[
      ['tristram','Fights through deep wounds and blood loss for over half a day.','more than half a day'],
      ['marhaus','Trades cuts, thrusts and bodily collisions.','either were wounded passing sore'],
    ],'The ram comparison is figurative. Both remain alive throughout this prolonged exchange.'),
    scene('The sword edge left in Marhaus’ wound','tristram-marhaus-combat-island',[
      ['tristram','Strikes Marhaus’s head and pulls the sword free with difficulty.','pulled thrice'],
      ['marhaus','Falls to his knees with a fragment of the opposing blade lodged in his skull.','edge of Tristram’s sword left'],
    ],'The sword is chipped, not wholly lost. The fragment becomes later identifying evidence; Marhaus is not dead yet.'),
    scene('Marhaus abandons sword and shield and flees','tristram-marhaus-island-to-ships',[
      ['marhaus','Throws away sword and shield and flees to his ships.','threw his sword and his shield'],
      ['tristram','Retains his own sword and shield.','ever his shield and his sword'],
    ],'The abandoned Irish equipment is distinct from Tristram’s chipped sword. Marhaus leaves alive and groaning.'),
    scene('Tristram claims the abandoned arms','tristram-marhaus-combat-island',[
      ['tristram','Claims Marhaus’s discarded sword and shield and vows to display the shield.','thy sword and thy shield shall be mine'],
    ],'The claim follows visible abandonment. The exact pickup is not separately described, and the departed knight gives no answer.'),
  ]},
  {book:8,chapter:8,scenes:[
    scene('Marhaus returns to Ireland and dies','anguish-marhaus-death-court',[
      ['marhaus','Returns, is examined and dies from the sword wound.','so he died'],
    ],'Surgeons find the fragment but cannot remove it during treatment. Anguish is called his brother here alongside earlier brother-in-law wording; preserve the kin-term variation.'),
    scene('The sword fragment retained by the queen','irish-queen-fragment-custody',[
      ['irish-queen-isoud-mother','Keeps the fragment as a token for vengeance over her brother.','queen, his sister'],
    ],'The later retained fragment implies extraction despite the earlier inability during treatment; the exact retrieval is not narrated. Lifelong retention language is summary, not her death now.'),
    scene('Tristram weakens on the island','tristram-marhaus-combat-island',[
      ['tristram','Grows cold, nearly loses movement and sits bleeding on a hill.','unnethe stir him'],
    ],'The narrative returns to the island action, not a healed Tristram after a completed round trip to Ireland.'),
    scene('The return to Tintagil','tintagil-tristram-sickroom',[
      ['gouvernail','Returns with the vessel to collect his wounded lord.','with his vessel'],
      ['tristram','Is brought ashore and led to bed in Tintagil.','laid in his bed'],
      ['mark','Embraces his nephew and grieves over his wounds.','took him in his arms'],
      ['dinas-seneschal','Helps Mark lead Tristram into the castle.','Sir Dinas, the seneschal'],
    ],'This is the attendant’s actual return. The procession and sickroom are sequential places; not every spectator enters the bedside.'),
    scene('The poisoned wound resists treatment','tintagil-tristram-sickroom',[
      ['tristram','Remains dangerously ill for over a month from the poisoned spear wound.','a month and more'],
      ['mark','Summons male and female healers without an assurance of survival.','both unto men and women'],
    ],'The poisoned spearhead is the cause given by the narrator. It is distinct from the fragment of Tristram’s sword retained in Ireland.'),
    scene('The counsel to seek healing in Ireland','tintagil-tristram-sickroom',[
      ['tristram-irish-healing-adviser','Says he must seek help in the venom’s country of origin.','same country that the venom came from'],
      ['tristram','Hears the proposed last resort.','to Sir Tristram'],
      ['mark','Receives the adviser’s instruction.','unto King Mark'],
    ],'The unnamed woman is a distinct adviser, not automatically Nimue or any earlier healer.'),
    scene('Tristram sails with Gouvernail and his harp','tristram-ireland-healing-vessel',[
      ['tristram','Embarks while still ill and takes his harp.','took his harp'],
      ['gouvernail','Accompanies his lord to Ireland.','Gouvernail with him'],
    ],'Mark provisions the vessel but does not sail in it. The harp is a concrete personal possession.'),
    scene('The harper received at Anguish’s castle','anguish-irish-healing-castle',[
      ['tristram','Arrives, harps from bed and is summoned for examination.','harped in his bed'],
      ['anguish-ireland','Hears the report and sends for the talented stranger.','king sent for him'],
      ['irish-queen-isoud-mother','Hears of the harper with the king.','the king and the queen'],
    ],'Neither host yet recognizes Marhaus’s opponent. The talented performance does not mean his wound has healed.'),
    scene('Tramtrist’s account of his wound','anguish-irish-healing-castle',[
      ['tristram','Uses the alias Tramtrist and describes a battle for a lady.','my name is Tramtrist'],
      ['anguish-ireland','Promises aid and recounts the loss of Marhaus.','his name was Marhaus'],
    ],'The alias is the same man, not a new character. The hosts lack his role in the death; the deceased knight is a subject of testimony.'),
    scene('Tristram conceals his part in Marhaus’ death','anguish-irish-healing-castle',[
      ['tristram','Feigns sorrow while knowing more than the king about the fight.','made semblant'],
    ],'His displayed sympathy is strategic concealment, not evidence he has forgotten his own duel.'),
  ]},
  {book:8,chapter:9,scenes:[
    scene('Tramtrist entrusted to Isoud’s surgery','isoud-irish-healing-chamber',[
      ['isoud-ireland','Finds the poison and heals the stranger placed in her care.','a noble surgeon'],
      ['tristram','Recovers under Isoud’s treatment and grows to love her.','she healed him'],
    ],'This Isoud is Anguish’s daughter, distinct from the later Isoud of the White Hands. The cure is now explicit.'),
    scene('The harp lessons and Palamides’ courtship','anguish-irish-court',[
      ['tristram','Teaches Isoud the harp and resents his rival.','learned her to harp'],
      ['isoud-ireland','Becomes attached and reports Palamides’s proposed conversion.','began to have a great fantasy'],
      ['palomides','Courts Isoud with offers of gifts.','proffered her many gifts'],
    ],'These are repeated courtly interactions, not one simultaneous conversation. Conversion is a reported intention, not an actual baptism.'),
    scene('The tournament for the Lady of the Laundes','anguish-tournament-proclamation',[
      ['anguish-ireland','Proclaims a tournament for his kinswoman’s marriage and lands.','lady of the laundes'],
    ],'The prize lady is distinct from Isoud and Liones. The proposed marriage three days after victory has not happened merely from the proclamation.'),
    scene('Isoud urges Tramtrist to enter','isoud-tramtrist-counsel',[
      ['isoud-ireland','Urges entry to prevent Palamides winning the honour.','I pray you for to be there'],
      ['tristram','Cites recent illness and inexperience.','but a young knight'],
    ],'His modest claim does not reverse the narrated cure. The earlier grave wound remains a valid reason for caution.'),
    scene('The agreement to compete secretly','isoud-tramtrist-counsel',[
      ['tristram','Agrees to compete for Isoud if his involvement is concealed.','keep my counsel'],
      ['isoud-ireland','Promises horse and armour under her direction.','purvey horse and armour'],
    ],'The secret concerns tournament participation as well as his still-hidden true identity. Equipment is promised, not yet received.'),
    scene('Palamides wins the first day','irish-laundes-tournament-field',[
      ['palomides','Overthrows the named Arthurian knights in black-shield disguise.','knight with the black shield'],
    ],'The defeated named roster requires individual final casting: Gawaine, Gaheris, Agravaine, Bagdemagus, Kay, Dodias, Sagramore, Gumret and Griflet. The source later calls them ten despite nine names here; do not invent a missing name.'),
    scene('Tramtrist pleads his recent wound','anguish-tramtrist-audience',[
      ['anguish-ireland','Asks why his guest does not joust.','why he would not joust'],
      ['tristram','Cites his recent injury rather than reveal the planned entry.','as yet I dare not'],
    ],'The king does not learn the secret arrangement with Isoud from this answer.'),
    scene('Hebes recognizes Tristram and promises secrecy','anguish-irish-court',[
      ['hebes','Recognizes the former recipient of the French princess’s letters and pledges silence.','Hebes le Renoumes'],
      ['tristram','Urges the squire not to expose his name.','in no wise to tell his name'],
      ['isoud-ireland','Sees the squire’s unusual deference.','All that espied La Beale Isoud'],
    ],'The messenger’s name is now disclosed. Isoud observes clues but is not thereby explicitly told Tristram’s true name.'),
  ]},
  {book:8,chapter:10,scenes:[
    scene('Hebes asks to be knighted','anguish-irish-court',[
      ['hebes','Says he came with Gawaine and asks Tristram to knight him.','of your hands'],
      ['tristram','Promises a secret ceremony in the field next day.','in the field'],
      ['isoud-ireland','Infers her guest is a distinguished man and grows more attached.','great suspicion'],
    ],'The promise precedes the actual ceremony. Her inference is not yet certain knowledge of his lineage.'),
    scene('The second morning’s jousts','irish-laundes-tournament-field',[
      ['palomides','Unhorses the King with the Hundred Knights and the King of Scots.','king with the hundred knights'],
    ],'Two distinct royal opponents are meant. Their falls do not certify their deaths.'),
    scene('The white knight leaves the privy postern','irish-castle-secret-postern',[
      ['isoud-ireland','Supplies white horse and equipment and sends Tristram out secretly.','a privy postern'],
      ['tristram','Rides to the field in white disguise.','white horse and harness'],
    ],'The promised resupply is now real. The angel comparison is visual praise, not literal transformation.'),
    scene('Tramtrist unhorses Palamides','irish-laundes-tournament-field',[
      ['tristram','Unhorses Palamides and deters further challengers.','smote down Sir Palamides'],
      ['palomides','Falls before the unknown white knight.','unto the earth'],
      ['isoud-ireland','Rejoices at the result.','passing glad'],
      ['gawaine','Wonders at the unknown victor with his companions.','Sir Gawaine and his fellows nine'],
    ],'The various spectators say Palamides or the black-shield knight fell; those labels refer to the same man, not two victims.'),
    scene('Hebes knighted in the field','irish-laundes-tournament-field',[
      ['tristram','Confers knighthood on Hebes as promised.','made Hebes a knight'],
      ['hebes','Competes successfully and thereafter stays with Tristram.','held him with Sir Tristram'],
    ],'His status changes now. The new allegiance need not imply a formal Round Table admission.'),
    scene('Tristram follows Palamides from the field','palomides-irish-retreat-route',[
      ['palomides','Leaves the field secretly in shame.','withdrew him out of the field'],
      ['tristram','Pursues and demands another trial.','rode after'],
    ],'This second encounter is away from the tournament press; not all spectators automatically see it.'),
    scene('Palamides defeated by the sword','palomides-irish-second-combat',[
      ['tristram','Strikes Palamides down and demands obedience.','do his commandment'],
      ['palomides','Yields under threat of death.','granted all his askings'],
    ],'Palamides survives; the threat is not an actual execution.'),
    scene('The oath to leave Isoud and lay aside armour','palomides-irish-second-combat',[
      ['tristram','Requires no approach to Isoud and no war gear for a year and a day.','twelvemonth and a day'],
      ['palomides','Swears to the imposed conditions.','he sware'],
    ],'The oath does not itself determine all later chronology or erase his love. Preserve later armour appearances against this stated interval without inventing an early release.'),
    scene('Palamides casts away his harness','palomides-irish-second-combat',[
      ['palomides','Cuts off and throws away his armour in anger.','threw them away'],
    ],'The discarded gear leaves his custody now. This is not a baptism or permanent renunciation of knighthood.'),
    scene('The maiden seeking Launcelot','tristram-return-from-jousts',[
      ['tristram','Meets a woman seeking Launcelot and denies being him.','I am not Sir Launcelot'],
      ['launcelot-seeking-irish-maiden','Asks if the white victor is the famous conqueror of Dolorous Guard.','whether that he were Sir Launcelot'],
    ],'Launcelot is an absent subject of identification. His earlier castle conquest is mentioned, not enacted here.'),
    scene('The maiden sees he is not Launcelot','tristram-return-from-jousts',[
      ['tristram','Raises his visor for inspection.','put up thy visor'],
      ['launcelot-seeking-irish-maiden','Confirms he is not Launcelot and departs.','knew certainly'],
    ],'She resolves one mistaken possibility without learning his true identity.'),
    scene('The victor returns to Isoud','irish-castle-secret-postern',[
      ['tristram','Returns privately through the postern to Isoud.','rode privily unto the postern'],
      ['isoud-ireland','Welcomes him and gives thanks for the victory.','his good speed'],
    ],'The king and queen subsequently learn the victor was Tramtrist. That resolves his tournament disguise, not his still-concealed identity as Marhaus’s killer.'),
  ]},
  {book:8,chapter:11,scenes:[
    scene('The bath prepared for Tramtrist','tramtrist-bath-chamber',[
      ['tristram','Bathes while his companions attend him.','in his bayne'],
      ['irish-queen-isoud-mother','Walks in the chamber after preparing the bath.','the queen and Isoud'],
      ['isoud-ireland','Is present with her mother.','her daughter'],
      ['gouvernail','Attends the bathing knight.','Gouvernail and Hebes attended'],
      ['hebes','Serves with Gouvernail.','Hebes attended'],
    ],'All five are explicitly present. The recovered wound does not make the chamber a new battle scene.'),
    scene('The queen notices the broken sword edge','tramtrist-bath-chamber',[
      ['irish-queen-isoud-mother','Draws the sword from the bed and notices its missing edge.','a great piece thereof out broken'],
      ['isoud-ireland','Also admires the weapon before its implication is clear.','both they thought'],
    ],'Tristram remains bathing while his attendants stay nearby. The queen recalls the retained fragment; she has not physically fetched it yet.'),
    scene('Isoud learns who fought Marhaus','tramtrist-bath-chamber',[
      ['irish-queen-isoud-mother','Identifies the guest as Marhaus’s killer to her daughter.','same traitor knight'],
      ['isoud-ireland','Is alarmed because she loves him and fears her mother.','passing sore abashed'],
    ],'Isoud learns the role in the duel, not yet his full parentage or true name. The queen’s traitor label is her judgement.'),
    scene('The fragment fetched from the coffer','irish-queen-chamber-to-bath',[
      ['irish-queen-isoud-mother','Fetches the retained fragment from her own coffer and brings it to the sword.','after that he was dead'],
    ],'This passage explicitly explains that extraction happened after Marhaus’s death. It resolves the earlier unreported retrieval timing without inventing a surgeon’s name.'),
    scene('The fragment fits the blade','tramtrist-bath-chamber',[
      ['irish-queen-isoud-mother','Fits the fragment exactly into the chipped sword.','as meet as it might be'],
    ],'Matching material evidence confirms the weapon. Fitting for comparison does not explicitly repair the blade permanently.'),
    scene('Hebes stops the attack at the bath','tramtrist-bath-chamber',[
      ['irish-queen-isoud-mother','Rushes at the bathing knight with the drawn sword.','ran straight upon Tramtrist'],
      ['hebes','Restrains her and takes the sword away.','pulled the sword from her'],
      ['tristram','Escapes an attempted stabbing while vulnerable in the bath.','had not Sir Hebes'],
    ],'The attack is prevented. Gouvernail and Isoud’s established presence continues, but neither is credited with Hebes’s intervention.'),
    scene('The queen accuses Tramtrist before Anguish','anguish-private-audience',[
      ['irish-queen-isoud-mother','Runs to her husband and accuses their guest.','on her knees'],
      ['anguish-ireland','Learns the accusation and forbids her further interference.','let me deal with him'],
    ],'Tristram is absent from this report. The king first asks who and where, demonstrating he did not already know the concealed identity.'),
    scene('Anguish offers conditional safe departure','tramtrist-armed-chamber',[
      ['anguish-ireland','Finds the guest armed and offers safe exit in return for full disclosure.','depart from this court in safety'],
      ['tristram','Stands armed ready to leave.','all ready armed'],
    ],'The guest has left the bath and prepared off-page. The king does not kill him despite the queen’s demand.'),
  ]},
  {book:8,chapter:12,scenes:[
    scene('Tristram reveals his name and parentage to Anguish','tramtrist-armed-chamber',[
      ['tristram','Reveals his name, parents, alias and the tribute duel’s purpose.','I turned my name'],
    ],'Anguish is the direct listener. Marhaus left the island alive; Tristram does not falsely claim the later death never occurred.'),
    scene('Anguish acknowledges the duel’s cause','tramtrist-armed-chamber',[
      ['anguish-ireland','Accepts the honourable cause but says his family and barons prevent keeping the guest.','I may not maintain you'],
    ],'The judgement grants a safe departure, not a pardon that erases his wife’s grief or hostility.'),
    scene('The promise of future service','tramtrist-armed-chamber',[
      ['tristram','Thanks Anguish, promises future service and asks leave to farewell Isoud.','take my leave'],
      ['anguish-ireland','Allows the farewell.','I will well'],
    ],'The future benefit is not yet delivered. Tristram’s in-right-and-wrong pledge is his commitment, not editorial authorization of later acts.'),
    scene('The private farewell to Isoud','isoud-tristram-private-farewell',[
      ['tristram','Explains his true name, lineage, alias and reason for seeking Irish healing.','my name is Sir Tristram de Liones'],
      ['isoud-ireland','Weeps at his departure and affirms her affection.','full woe am I'],
    ],'She learns the full identity now, after earlier learning he killed Marhaus. Anguish and the queen are not expressly in this private exchange.'),
    scene('Isoud’s seven-year promise and the exchanged rings','isoud-tristram-private-farewell',[
      ['isoud-ireland','Promises seven years without marrying except by his assent and gives a ring.','this seven years'],
      ['tristram','Exchanges a ring and leaves her.','gave her a ring'],
    ],'The promise is conditional consent over a future marriage, not seven elapsed years. Neither ring is said to be Liones’s magical ring.'),
    scene('The public offer to answer any grievance','anguish-public-farewell-court',[
      ['tristram','Offers amends or combat openly before leaving.','say it now or never'],
    ],'The assembled barons, including Marhaus’s kin, remain silent. Silence is not proof they approve or forgive; the text says they will not engage him.'),
  ]},
  {book:8,chapter:13,scenes:[
    scene('Tristram returns to Tintagil','tintagil-tristram-return',[
      ['tristram','Sails home recovered from the poisoned wound.','whole of his wounds'],
      ['mark','Rejoices at the news of his nephew’s return.','King Mark passing glad'],
    ],'The voyage ends at Tintagil. The king’s reception of news does not supply every passenger’s arrival sequence.'),
    scene('Meliodas and his queen give lands and goods','meliodas-son-homecoming',[
      ['tristram','Visits his parents and receives generous lands and goods.','unto his father'],
      ['meliodas','Welcomes and endows his son.','their lands and goods'],
      ['tristram-stepmother','Shares the welcome and grant.','his queen'],
    ],'She is the reconciled stepmother, not Elizabeth revived. The granted estates are unnamed and unlocated.'),
    scene('The return to Mark’s court and the rival love','mark-cornwall-love-rivalry',[
      ['tristram','Returns with permission and loves Segwarides’s wife.','he loved her again'],
      ['segwarides-wife','Reciprocates his love.','loved Sir Tristram'],
      ['mark','Becomes jealous because he also loves her.','King Mark loved her'],
    ],'This is a developing relationship summary over time. The wife is unnamed, distinct from Isoud. Her husband’s identity is not automatically merged with Palamides’s brother solely from a shared name.'),
    scene('The invitation from Segwarides’ wife','tristram-secret-message',[
      ['segwarides-dwarf-messenger','Brings the lady’s invitation and warning to come armed.','sent a dwarf'],
      ['tristram','Promises to attend at the appointed time.','I will not fail'],
    ],'This dwarf differs from Gareth’s attendant. The lady is an absent sender, not personally standing before Tristram.'),
    scene('Mark forces the dwarf to reveal the message','mark-dwarf-interrogation',[
      ['mark','Coerces disclosure and forbids revealing the interrogation.','upon pain of death'],
      ['segwarides-dwarf-messenger','Reveals the errand under force and is released.','by force to tell him all'],
    ],'Tristram does not know Mark learned the rendezvous. The death threat is not the dwarf’s execution.'),
    scene('Mark and his two knights wait in ambush','mark-tristram-ambush-road',[
      ['mark','Arms and waits ahead with two confidants.','two knights of his council'],
    ],'The two knights are unnamed. The ambush is separate from Segwarides’s later pursuit.'),
    scene('The three spears and Tristram’s breast wound','mark-tristram-ambush-road',[
      ['mark','Attacks with the two knights and wounds his nephew’s breast.','on the breast right sore'],
      ['tristram','Is struck by the three surprise attackers.','all three smote him'],
    ],'Tristram does not identify Mark in the action, as the following chapter explicitly clarifies. The breast injury is new, distinct from his healed poisoned side wound.'),
    scene('Tristram unhorses the three attackers','mark-tristram-ambush-road',[
      ['tristram','Throws all three opponents in succession.','efte to the other'],
      ['mark','Is badly bruised and lies unconscious.','lay still in a swoon'],
    ],'Neither the king nor the other two are explicitly killed. The narrator names the uncle although the nephew fails to recognize him.'),
    scene('The wounded knight reaches the postern','segwarides-wife-postern',[
      ['tristram','Continues wounded to the waiting lady.','sore wounded'],
      ['segwarides-wife','Waits at the private gate.','abiding him at a postern'],
    ],'The secret visit begins after the ambush. The sword and horse have not been lost in the earlier falls.'),
  ]},
  {book:8,chapter:14,scenes:[
    scene('The supper and the lovers’ bed','segwarides-wife-bedchamber',[
      ['segwarides-wife','Welcomes, unarms and beds with Tristram.','went to bed'],
      ['tristram','Ignores his fresh wound and bleeds onto the bedding.','bled both the over sheet'],
    ],'The blood comes from Mark’s breast wound, not a newly invented injury or the old poisoned spear wound.'),
    scene('The warning of Segwarides’ return','segwarides-wife-house',[
      ['tristram','Arms and leaves when warned the husband is close.','so departed'],
      ['segwarides-wife','Makes the lover rise at the warning.','made Sir Tristram to arise'],
    ],'The advance warner is unnamed. Tristram is gone before the husband inspects the bed.'),
    scene('The bloodied bed discovered','segwarides-wife-bedchamber',[
      ['segwarides-cornwall','Finds the disturbed bloody bed and accuses his wife.','by candle light'],
      ['segwarides-wife','Faces her husband’s accusation.','why hast thou betrayed me?'],
    ],'The physical clue shows a wounded guest, not the guest’s name until the coerced confession.'),
    scene('The wife discloses Tristram under threat','segwarides-wife-bedchamber',[
      ['segwarides-cornwall','Threatens to kill his wife with a drawn sword unless she names the visitor.','here thou shalt die'],
      ['segwarides-wife','Names Tristram in fear and says he is less than half a mile away.','for dread'],
    ],'She is not killed in this scene. The disclosure is coerced, not a voluntary betrayal detached from the threat.'),
    scene('Segwarides pursues towards Tintagil','segwarides-tristram-pursuit',[
      ['segwarides-cornwall','Arms and rides after Tristram.','rode after Sir Tristram'],
    ],'The wife stays behind. The pursuer is distinct from Mark’s earlier concealed party.'),
    scene('The challenge on the road','segwarides-tristram-combat-road',[
      ['segwarides-cornwall','Overtakes, attacks and refuses to desist.','either thou shalt die or I'],
      ['tristram','Acknowledges the wrong done and initially forbears.','for the wrongs that I have done you'],
    ],'Tristram does not claim total innocence. The husband’s spear breaks; both remain alive for the sword response.'),
    scene('Segwarides wounded and left swooning','segwarides-tristram-combat-road',[
      ['tristram','Cuts Segwarides through the waist and rides on.','through the waist'],
      ['segwarides-cornwall','Falls unconscious and badly wounded.','in a swoon'],
    ],'The later recovery confirms survival. Do not convert the severe wound into immediate death.'),
    scene('Tristram lodges secretly','tintagil-hidden-sick-lodging',[
      ['tristram','Conceals his return and injured condition.','took his lodging secretly'],
    ],'The secret lodgings are not necessarily his old public sickroom.'),
    scene('Segwarides carried home and recovers','segwarides-recovery-house',[
      ['segwarides-cornwall','Is found, carried home on a shield and eventually recovers.','at the last he recovered'],
    ],'His unnamed men provide rescue. The long recovery is summarized rather than a fixed interval imposed on every parallel event.'),
    scene('Mark hides the ambush and feigns friendship','tintagil-hidden-sick-lodging',[
      ['mark','Conceals his own role and visits his nephew with false comfort.','to comfort him'],
      ['tristram','Receives the visit without knowing Mark attacked him.','he knew not'],
    ],'The narrator explicitly distinguishes knowledge. The king’s polite speech does not restore affection.'),
    scene('The grievance passes into silence','narrative-commentary',[],
      'Weeks and days pass and Segwarides lets the matter drop because of prowess and royal kinship. The narrator’s forgiven-and-forgotten phrase coexists with concealment and Mark’s lasting hostility; do not infer a witnessed universal reconciliation.'),
  ]},
  {book:8,chapter:15,scenes:[
    scene('Bleoberis asks Mark a boon','mark-cornwall-boon-court',[
      ['bleoberis','Requests an unspecified gift.','Bleoberis de Ganis'],
      ['mark','Grants the request on the strength of the visitor’s renown.','his whole asking'],
    ],'Blamore and Launcelot are absent kin references. The unknown gift has not yet been interpreted or transferred.'),
    scene('Segwarides’ wife chosen and carried away','mark-court-to-bleoberis-route',[
      ['bleoberis','Selects Segwarides’s wife and takes her away behind his squire.','gart set her behind his squire'],
      ['segwarides-wife','Is taken from court.','took her by the hand'],
      ['mark','Says he cannot refuse the granted boon.','I may not say nay'],
    ],'The woman’s own preference is not stated here and is disclosed later. Mark’s authorization is not her consent.'),
    scene('The husband rides after Bleoberis','segwarides-rescue-pursuit',[
      ['segwarides-cornwall','Hears of the removal and rides to recover his wife.','for to rescue his lady'],
    ],'News prompts a separate pursuit. Mark and the court’s anger is a response elsewhere, not the entire court joining the ride.'),
    scene('Tristram challenged for not following','mark-cornwall-boon-court',[
      ['tristram','Is rebuked for failing to pursue the woman he loves.','rebuked Sir Tristram'],
    ],'The reproaching lady is unnamed and distinct from the departed wife. Her coward accusation is opinion, not proof of inability.'),
    scene('Tristram defers to the husband’s claim','mark-cornwall-boon-court',[
      ['tristram','Says the husband has the first claim to intervene and reserves later action if he fails.','while her lord and husband'],
    ],'The husband has ridden off, though the speech refers to his presence in the court’s affair. Do not erase the narrated departure to force literal co-location.'),
    scene('The report of Segwarides’ defeat','mark-cornwall-boon-court',[
      ['segwarides-defeat-squire','Reports his master near death after Bleoberis’s attack.','one of Sir Segwarides’ squires'],
      ['mark','Is distressed by the report.','King Mark heavy'],
    ],'Near death is a report and does not confirm a final death. The actual encounter is not restaged in the court.'),
    scene('Tristram and Gouvernail set out','tristram-bleoberis-pursuit',[
      ['tristram','Arms and departs after hearing the defeat.','soon armed and on horseback'],
      ['gouvernail','Carries his lord’s shield and spear.','bare his shield and spear'],
    ],'Tristram now intervenes after the husband’s failed attempt, fulfilling his earlier stated sequence.'),
    scene('Andret reports his encounter','andret-tristram-road-meeting',[
      ['andret','Reports being wounded by one of two Arthurian knights sent for by Mark.','Sir Andret his cousin'],
      ['tristram','Offers possible redress and sends Andret onward.','ride on your way'],
    ],'The kinship is stated as cousin without further genealogy. The two knights are absent subjects until the next pursuit.'),
    scene('The pursuit of Sagramore and Dodinas','tristram-two-knights-pursuit',[
      ['tristram','Follows the two named knights while Andret goes into Cornwall.','rode after the two knights'],
    ],'Sagramore and Dodinas are identified by the narrator. This diverts the route before catching Bleoberis; do not treat all three as one opponent.'),
  ]},
  {book:8,chapter:16,scenes:[
    scene('Gouvernail counsels against the encounter','tristram-two-knights-approach',[
      ['gouvernail','Warns against two proven Arthurian knights.','not to have ado with them'],
      ['tristram','Chooses to fight for increased honour.','increase my worship'],
    ],'The advice is rejected; the attendant’s concern is not a retreat already taken.'),
    scene('The challenge over Cornish knighthood','tristram-two-knights-combat',[
      ['tristram','Challenges over the treatment of his cousin.','my cousin that ye beat'],
      ['sagramore','Insults Cornish prowess and recalls the recent encounter with Andret.','within these two hours'],
    ],'Dodinas remains the second present knight. The national insult is Sagramore’s prejudice, not a factual assessment adopted by the edition.'),
    scene('Dodinas unhorsed','tristram-two-knights-combat',[
      ['dodinas','Challenges first and nearly breaks his neck in the fall.','nigh he had broken his neck'],
      ['tristram','Throws him over his horse’s croup.','clean over the horse croup'],
    ],'Near breaking the neck does not certify death.'),
    scene('Sagramore thrown and his thigh broken','tristram-two-knights-combat',[
      ['sagramore','Falls with his horse and breaks a thigh.','brake his thigh'],
      ['tristram','Defeats the second challenger.','bare his horse and him'],
    ],'This is a definite new injury. The scene must not leave Sagramore physically ready to resume effortless riding immediately.'),
    scene('The Cornish knight’s rebuke','tristram-two-knights-combat',[
      ['tristram','Challenges the defeated knights’ disparagement of Cornwall.','a Cornish knight may match you'],
    ],'Both defeated men are alive to hear and respond. The rebuke does not establish superiority of every Cornish knight.'),
    scene('Tristram names himself','tristram-two-knights-combat',[
      ['sagramore','Requests the victor’s name under his knightly oath.','tell us your right name'],
      ['tristram','Reveals name, father and uncle.','King Meliodas’ son'],
    ],'The two now learn who defeated them. They did not necessarily know him during their earlier insult.'),
    scene('The invitation declined','tristram-two-knights-combat',[
      ['tristram','Declines company because he must meet Bleoberis.','I must have ado'],
      ['sagramore','Wishes him well with Dodinas.','Sir Sagramore and Dodinas'],
      ['dodinas','Joins the invitation and farewell.','they two knights'],
    ],'The planned fellowship does not happen. Tristram departs while the wounded knights remain.'),
    scene('Bleoberis and the lady sighted in the valley','bleoberis-valley-route',[
      ['tristram','Sees Bleoberis and the abducted lady ahead.','ware before him in a valley'],
      ['bleoberis','Travels with his squire carrying the lady.','Sir Bleoberis'],
      ['segwarides-wife','Rides behind the squire on a palfrey.','behind his squire upon a palfrey'],
    ],'The mount and rider arrangement is explicit. Gouvernail remains Tristram’s established companion but is not the squire carrying the woman.'),
  ]},
  {book:8,chapter:17,scenes:[
    scene('Tristram overtakes Bleoberis','bleoberis-valley-encounter',[
      ['tristram','Demands the woman’s return and challenges the insult to Cornish knights.','bring again that lady'],
      ['bleoberis','Refuses the demand and disparages the challenger’s country.','I will do neither'],
    ],'The woman and squire remain in the party. Her own choice is not yet requested.'),
    scene('The two defeated knights named','bleoberis-valley-encounter',[
      ['tristram','Names Sagramore and Dodinas as the two he defeated.','Sagramore le Desirous'],
      ['bleoberis','Acknowledges their worth but insists on combat.','ye shall beat me'],
    ],'The wounded knights are absent subjects, not returning to fight a second time here.'),
    scene('The charge and the long sword battle','tristram-bleoberis-combat',[
      ['tristram','Falls with horse, then fights for over two hours on foot.','more than two hours'],
      ['bleoberis','Trades hard sword blows and bodily collisions.','either bare other down'],
    ],'Both remain alive and neither horse is explicitly killed. Gouvernail, the squire and the woman are nearby established companions, not duel participants.'),
    scene('The combatants exchange names','tristram-bleoberis-combat',[
      ['bleoberis','Calls a pause, asks the identity and then names himself and his kin.','my name is Sir Bleoberis'],
      ['tristram','Reveals his name, parents and Mark’s kinship.','Sir Tristram de Liones'],
    ],'Bleoberis connects the name with earlier reported victories. The kinship to Launcelot is stated here as sister’s children; the later brother’s-children wording is a source variation, not grounds for invented relatives.'),
    scene('The fight ended for Launcelot’s sake','tristram-bleoberis-combat',[
      ['tristram','Refuses further voluntary fighting out of respect for Launcelot.','fight no more with you'],
    ],'The declaration ends his willingness to continue; neither combatant is killed or forced to yield.'),
    scene('The lady offered her choice','tristram-bleoberis-combat',[
      ['bleoberis','Offers to let the woman choose which knight to accompany.','to whom that she will go'],
      ['tristram','Accepts, expecting her to choose him.','she will leave you'],
    ],'The choice has not yet been made. Her expected preference is Tristram’s assumption, not an established outcome.'),
  ]},
  {book:8,chapter:18,scenes:[
    scene('The lady rejects Tristram','tristram-bleoberis-choice',[
      ['segwarides-wife','Rejects Tristram because he delayed rescue and chooses Bleoberis.','never love thee more'],
      ['tristram','Is angered and ashamed at her choice.','wonderly wroth'],
    ],'Her present decision is explicit and differs from Tristram’s expectation. It does not retrospectively make her removal from court consensual.'),
    scene('Bleoberis respects the lady’s choice','tristram-bleoberis-choice',[
      ['bleoberis','Explains that he will not hold someone who wishes to leave.','no man hold that will away'],
    ],'His willingness to release her is conditional on her own preference, not an automatic award of her to Tristram.'),
    scene('The lady asks to return to her husband','tristram-bleoberis-choice',[
      ['segwarides-wife','Refuses Tristram even if victorious and asks escort to her wounded husband’s abbey.','abbey where my lord'],
    ],'Choosing Bleoberis’s escort does not establish a new sexual relationship. Her requested endpoint is her husband.'),
    scene('Bleoberis promises to return her','tristram-bleoberis-choice',[
      ['bleoberis','Says his quest is complete and promises restoration to the husband.','sent unto her husband again'],
    ],'The promised journey follows; no marriage or possession is conferred by the earlier boon.'),
    scene('Tristram’s reply and the parting','tristram-bleoberis-parting',[
      ['tristram','Explains his deference to the husband and parts with a warning about future trust.','they took their leave'],
    ],'The parties now separate. His disappointment is not evidence the woman secretly chooses him after all.'),
    scene('The lady restored at the abbey','segwarides-recovery-abbey',[
      ['bleoberis','Escorts and delivers the woman to her husband.','there he delivered his lady'],
      ['segwarides-wife','Rejoins the wounded Segwarides.','his lady'],
      ['segwarides-cornwall','Is comforted by the reunion.','greatly comforted'],
    ],'Tristram goes separately to Tintagil. The husband remains wounded at this later failed rescue, distinct from the earlier wound he had already recovered from.'),
    scene('The battle reported to Segwarides and Mark','segwarides-wife-battle-reports',[
      ['segwarides-wife','Credits Tristram’s combat in reports to her husband and later Mark.','caused him to bring her again'],
      ['segwarides-cornwall','Welcomes the report of Tristram’s intervention.','pleased Sir Segwarides'],
    ],'The later report to Mark is a separate audience. Her account omits the complexity of her own choice; preserve the actual preceding dialogue as well.'),
  ]},
  {book:8,chapter:19,scenes:[
    scene('Mark devises the Irish marriage embassy','mark-cornwall-marriage-counsel',[
      ['mark','Plans to send Tristram for Isoud as a means of killing him.','intent to slay Sir Tristram'],
    ],'The narrator discloses a hidden motive. The public marriage request does not mean Tristram knows the murder design.'),
    scene('Tristram prepares the embassy','mark-cornwall-embassy-preparation',[
      ['tristram','Accepts the dangerous mission and selects a finely equipped fellowship.','would not refuse'],
    ],'The companions are unnamed. The mission is for Mark’s proposed marriage, not Tristram’s present marriage to Isoud.'),
    scene('The tempest drives the company to England','tristram-tempest-landing',[
      ['tristram','Embarks but is driven by storm to England near Camelot.','fast by Camelot'],
    ],'Preserve the source’s coastal Camelot geography rather than force it onto the later Winchester identification. The planned Irish arrival has not occurred.'),
    scene('The pavilion on the land of Camelot','tristram-camelot-pavilion',[
      ['tristram','Pitches a pavilion and hangs his shield outside.','hang his shield'],
    ],'The pavilion is a new temporary camp, not a castle chamber or the lost storm ship.'),
    scene('Ector and Morganor touch the shield','tristram-camelot-pavilion',[
      ['ector-de-maris','Challenges by touching the displayed shield.','Sir Ector de Maris'],
      ['morganor','Joins Ector’s challenge.','Sir Morganor'],
      ['tristram','Promises to answer after preparing.','tarry a little while'],
    ],'Morganor is not Morgan le Fay. The shield-touch is a challenge, not transfer of its ownership.'),
    scene('The two challengers unhorsed with one spear','tristram-camelot-joust',[
      ['tristram','Overthrows both with one spear.','all with one spear'],
      ['ector-de-maris','Falls bruised in the first encounter.','smote down Sir Ector'],
      ['morganor','Is thrown in the second course.','smote down Sir Morganor'],
    ],'Severe bruising is explicit, but neither challenger is dead.'),
    scene('The Cornish answer and Ector’s shame','tristram-camelot-joust',[
      ['tristram','Identifies only his Cornish allegiance.','I am of Cornwall'],
      ['ector-de-maris','Discards armour and refuses to ride in shame.','went on foot'],
    ],'His anger at a Cornish victor is personal prejudice. Tristram has not given the two his full name in this cut.'),
  ]},
  {book:8,chapter:20,scenes:[
    scene('Anguish summoned to Arthur’s court','anguish-judicial-summons',[],
      'Bleoberis and Blamore summon Anguish under threat of lost lands and royal favour. This describes a legal summons, not an already proved murder or the accused king’s presence with the senders.'),
    scene('The substitute judges at Camelot','camelot-substitute-judges',[],
      'Arthur and Launcelot are at Joyous Gard and cannot judge. Arthur assigns King Carados and the King of Scots at Camelot; they are substitute judges, not proof Arthur remains physically at the hearing.'),
    scene('Blamore’s accusation of treason','camelot-anguish-hearing',[
      ['blamore','Accuses Anguish of a kinsman’s treacherous killing.','appealed the King of Ireland'],
      ['anguish-ireland','Learns the charge only after arriving under summons.','wist not wherefore'],
    ],'The unnamed dead kinsman is an absent subject and guilt remains an allegation. Commentary on trial by battle and treason is the romance’s custom, not modern legal guidance.'),
    scene('Anguish granted time to answer','camelot-anguish-hearing',[
      ['anguish-ireland','Receives three days to answer and withdraws to his lodging.','respite by the third day'],
    ],'He is alive and free to seek a champion. The extension does not decide the charge.'),
    scene('The messenger robbed of a child','tristram-camelot-pavilion',[
      ['tristram','Questions a distressed woman passing his pavilion.','What aileth you'],
      ['launcelot-child-messenger','Reports a child sent to Launcelot taken by an attacker.','a fair child and a rich'],
    ],'The child is genuinely the object of the rescue narrative here, unlike the isolated unusual ship wording in XVII.2. The unnamed sender and Launcelot are absent.'),
    scene('Tristram rides after the abductor','breuse-child-rescue-route',[
      ['tristram','Follows the given direction and demands the child’s return.','give again the child'],
      ['breuse-saunce-pite','Is overtaken while carrying the stolen child.','overtook that knight'],
    ],'The attacker remains unnamed until the next chapter. The woman stays behind awaiting the rescue.'),
  ]},
  {book:8,chapter:21,scenes:[
    scene('The child’s abductor defeated','breuse-child-rescue-combat',[
      ['tristram','Strikes the attacker down with his sword.','tumbled to the earth'],
      ['breuse-saunce-pite','Yields after the blow.','yielded him'],
    ],'The child is still the captive to be returned. No death or serious injury to the child is stated.'),
    scene('Breuse named on the return journey','breuse-child-return-route',[
      ['tristram','Requires the child’s return and asks the defeated knight’s name.','bring the child'],
      ['breuse-saunce-pite','Names himself while riding back submissively.','Breuse Saunce Pité'],
    ],'The personal identity becomes known now. The similar le Breusse names of the dead river guardians do not prove they are this man.'),
    scene('The child restored and Breuse released','launcelot-child-messenger-reunion',[
      ['tristram','Restores the child and lets Breuse go.','let him go again'],
      ['breuse-saunce-pite','Is released after returning the child.','delivered that child'],
    ],'The narrator anticipates later regret and hostility; those future deeds do not happen at the release. The messenger receives the child alive.'),
    scene('Gouvernail reports Anguish’s danger','tristram-camelot-pavilion',[
      ['gouvernail','Reports the summoned king’s murder accusation.','appealed of murder'],
      ['tristram','Hears the news back at his pavilion.','in his pavilion'],
    ],'Anguish is an absent subject of the report, not yet a visitor to the tent.'),
    scene('Tristram resolves to offer his aid','tristram-camelot-pavilion',[
      ['tristram','Plans to repay Irish hospitality and asks Gouvernail to bring the king.','bring me, I charge thee'],
    ],'His seven-years expression is comparative enthusiasm, not a newly elapsed interval after the rescue.'),
    scene('Gouvernail brings the offer to Anguish','anguish-camelot-lodging',[
      ['gouvernail','Carries Tristram’s offer of service.','desireth to speak with you'],
      ['anguish-ireland','Recognizes the named helper and asks to be led to him.','show me unto Sir Tristram'],
    ],'Tristram is the absent sender, and the king’s movement follows the invitation.'),
    scene('The king welcomed at Tristram’s pavilion','tristram-camelot-pavilion',[
      ['anguish-ireland','Arrives on a hackney with few companions and embraces his host.','a little hackney'],
      ['tristram','Welcomes the king and recalls his pledged service.','promised you to do you service'],
    ],'The limited escort is not the whole Irish court. The attempted stirrup-holding is interrupted by the king’s quick dismount.'),
    scene('Anguish explains the accusation','tristram-camelot-pavilion',[
      ['anguish-ireland','Explains Blamore’s charge and the danger of Ban’s formidable kin.','Sir Blamore de Ganis'],
    ],'The accusation remains unproved. Blamore and the dead kinsman do not enter the tent merely because described.'),
    scene('The conditions for Tristram’s championship','tristram-camelot-pavilion',[
      ['tristram','Requires an oath of innocence and a reasonable reward if victorious.','never consenting'],
      ['anguish-ireland','Grants the requested conditions.','whatsomever ye will ask'],
    ],'The reasonable-boon condition does not yet identify the demanded marriage embassy reward.'),
  ]},
  {book:8,chapter:22,scenes:[
    scene('Tristram commits to Anguish’s cause','tristram-camelot-pavilion',[
      ['tristram','Pledges to fight rather than yield and praises Blamore’s kin.','die in your quarrel'],
      ['anguish-ireland','Expresses confidence and reports Blamore the hardier brother.','Blamore is the hardier'],
    ],'Launcelot is discussed as a hypothetical opponent and is not present at this hearing.'),
    scene('The champion declared before the judges','camelot-substitute-judges',[
      ['anguish-ireland','Announces that his champion is ready.','found his champion ready'],
      ['king-carados-judge','Receives the declaration with the appointed royal judges.','King Carados'],
    ],'The source does not here secure whether this Carados is the Scottish king or another ruler; retain a provisional judge identity pending final mapping.'),
    scene('The charge given to the combatants','camelot-trial-charge',[
      ['blamore','Appears with the opposing champion to receive the charge.','Sir Blamore de Ganis and Sir Tristram'],
      ['tristram','Is viewed by onlookers familiar with his reputation.','much speech'],
    ],'The gathered kings’ discussion recounts earlier deeds. Neither Marhaus nor Palamides is physically reintroduced as a combatant.'),
    scene('Bleoberis urges Blamore to preserve his honour','blamore-prebattle-counsel',[
      ['bleoberis','Urges death rather than shame and warns of Tristram’s strength.','rather suffer death'],
      ['blamore','Vows never to yield even if overthrown.','never yield me'],
    ],'This passage calls their tie to Launcelot brother’s children, differing from the earlier sister’s-children claim. Preserve the variant rather than fabricate a second pair of brothers.'),
    scene('The charge in the lists','camelot-trial-lists',[
      ['tristram','Unhorses Blamore in the first course.','smote down Sir Blamore'],
      ['blamore','Falls with his mount.','his horse to the earth'],
    ],'No horse death is explicit. Blamore is alive and can demand combat on foot.'),
    scene('Blamore calls for combat on foot','camelot-trial-lists',[
      ['blamore','Clears his horse, draws his sword and demands equal footing.','the earth will not fail me'],
    ],'The speech is defiance, not the eventual surrender; Tristram has not won the judgement yet.'),
    scene('The fierce sword battle','camelot-trial-lists',[
      ['tristram','Dismounts and exchanges bloody blows.','Sir Tristram alit'],
      ['blamore','Presses the fight without rest.','would have no rest'],
    ],'The judges and knights witness severe exertion. Both remain alive throughout this phase.'),
    scene('Blamore struck down alive','camelot-trial-lists',[
      ['tristram','Strikes Blamore’s helm and watches the fallen opponent.','stood and beheld him'],
      ['blamore','Falls on his side but survives.','fell down upon his side'],
    ],'The fall does not satisfy the formal requirement to yield; the following dispute preserves that distinction.'),
  ]},
  {book:8,chapter:23,scenes:[
    scene('Blamore refuses to yield','camelot-trial-lists',[
      ['blamore','Demands death rather than speak submission.','I will never say the loth word'],
    ],'He is conscious and speaking; do not mark him dead or surrendered.'),
    scene('Tristram’s dilemma','camelot-trial-lists',[
      ['tristram','Hesitates between the formal victory requirement and sparing Launcelot’s kin.','he wist not what to do'],
    ],'The internal dilemma does not perform either proposed outcome.'),
    scene('The appeal to the judges','camelot-trial-judges',[
      ['tristram','Leaves the fallen opponent, kneels to the judges and asks them to settle the case.','take this matter in their hands'],
    ],'Blamore remains alive in the lists; the appeal changes the legal path without a false confession.'),
    scene('Anguish agrees to mercy','camelot-trial-judges',[
      ['anguish-ireland','Accepts his champion’s request for mercy and judicial settlement.','be ruled as ye will'],
    ],'The party for whom the battle is fought now consents. His earlier innocence oath remains the condition of championship.'),
    scene('Bleoberis consulted','camelot-trial-judges',[
      ['bleoberis','Defends his brother’s unbroken spirit and reluctantly accepts the judges’ settlement.','I will right well'],
    ],'His preference for death over shame is rejected by the judges, who note that both opponents seek mercy. No execution results.'),
    scene('Blamore raised and the reconciliation sworn','camelot-trial-lists',[
      ['tristram','Raises Blamore with Bleoberis and swears mutual non-combat with both brothers.','never none of them two brethren fight'],
      ['bleoberis','Helps his brother and accepts peace with Anguish.','took up Sir Blamore'],
      ['blamore','Is raised alive and reconciles by oath and kiss.','Sir Blamore and Sir Tristram kissed'],
      ['anguish-ireland','Makes peace with the brothers.','accorded with King Anguish'],
    ],'The accusation ends in an agreed settlement. Do not invent an independently witnessed murder verdict or force Blamore to say the refused surrender.'),
    scene('The voyage to Ireland and the welcome','anguish-irish-homecoming',[
      ['anguish-ireland','Sails home with Tristram and publicizes his service.','sailed into Ireland'],
      ['tristram','Returns as the king’s honoured champion.','great noblesse and joy'],
      ['irish-queen-isoud-mother','Now joins the welcoming court.','the queen'],
      ['isoud-ireland','Rejoices especially at Tristram’s return.','La Beale Isoud'],
    ],'The queen’s favourable reception changes her treatment after the service; it does not erase her earlier attempted bath attack.'),
  ]},
  {book:8,chapter:24,scenes:[
    scene('Anguish offers the promised boon','anguish-irish-court',[
      ['anguish-ireland','Invites Tristram to claim the promised reward.','why he asked not his boon'],
    ],'The reward is still unspecified until the answer.'),
    scene('Isoud requested as Mark’s bride','anguish-irish-court',[
      ['tristram','Requests Isoud for Mark rather than himself because of his earlier promise.','not for myself'],
      ['anguish-ireland','Says he would prefer Tristram to marry her.','ye would wed her yourself'],
    ],'The promise to Mark conflicts with the lovers’ personal attachment. No marriage is performed here.'),
    scene('Anguish leaves the marriage choice to Tristram','anguish-irish-court',[
      ['anguish-ireland','Allows Tristram to choose between marrying Isoud and delivering her to Mark.','in your choice'],
    ],'This is the father’s grant. Isoud’s own earlier seven-year promise is a separate condition, not an already completed wedding.'),
    scene('Isoud and Bragwaine prepare to sail','isoud-irish-departure',[
      ['isoud-ireland','Prepares to travel with Tristram to Cornwall.','made ready to go'],
      ['bragwaine','Accompanies her as chief gentlewoman.','Dame Bragwaine'],
    ],'Other attendants are unnamed. Bragwaine is newly introduced by name and is not the French princess’s messenger.'),
    scene('The love drink entrusted to the attendants','irish-queen-love-drink-charge',[
      ['irish-queen-isoud-mother','Provides the drink intended for Mark and Isoud on their wedding day.','King Mark should wed'],
      ['bragwaine','Receives the special charge and drink.','given unto Dame Bragwaine'],
      ['gouvernail','Shares custody and the instructions.','unto Gouvernail'],
    ],'The initial her wording may include Isoud, but the final custodial assignment explicitly names the attendants. Intended recipients differ from the later actual drinkers.'),
    scene('The golden flacket in the cabin','tristram-isoud-vessel-cabin',[
      ['tristram','Sails with Isoud and finds the apparently fine wine when thirsty.','a little flacket of gold'],
      ['isoud-ireland','Shares the cabin and thirst.','they were thirsty'],
    ],'The gold flask contains the entrusted drink. The attendants are not physically shown serving it or explaining its purpose.'),
    scene('Tristram and Isoud drink together','tristram-isoud-vessel-cabin',[
      ['tristram','Takes the flask and drinks with Isoud, believing it the servants’ good wine.','kept for themself'],
      ['isoud-ireland','Drinks freely with Tristram.','either drank to other'],
    ],'The actual recipients are the lovers, not Mark. Neither is said to know the enchantment before drinking.'),
    scene('The enduring love after the drink','narrative-commentary',[],
      'The narrator attributes lifelong inseparability to the drink, though earlier passages already described reciprocal love. Preserve the causal account and earlier affection without erasing either or aging the couple to death.','prolepsis'),
    scene('The landing and captivity at Pluere','pluere-castle-prison',[
      ['tristram','Lands seeking rest and is imprisoned on entering the castle.','taken prisoners'],
      ['isoud-ireland','Is taken into captivity with the party.','they were taken'],
    ],'Pluere is a new stop on the return voyage, not Mark’s court or the prior Irish castle.'),
    scene('The custom of the Weeping Castle','narrative-commentary',[],
      'The narrator describes the lethal hospitality custom and names Breunor. The next chapter adds the beauty comparison’s terms; do not collapse the several conditions into already performed killings.'),
  ]},
  {book:8,chapter:25,scenes:[
    scene('The visitors explain the castle’s custom','pluere-castle-prison',[
      ['tristram','Protests imprisonment of guests and asks the reason.','holdeth us in prison'],
      ['isoud-ireland','Is present as his imprisoned companion.','La Beale Isoud were in prison'],
      ['pluere-visiting-knight','Explains the trial and beauty-based death custom.','the weaker must lose his head'],
      ['pluere-visiting-lady','Visits the prisoners with the knight.','a knight and a lady'],
    ],'The unnamed visitors are distinct from Breunor and his wife unless identified later. Their explanation describes future risks, not deaths already inflicted on the prisoners.'),
    scene('Tristram demands a fair field and his equipment','pluere-castle-prison',[
      ['tristram','Demands his own horse and armour for the next day’s battle.','my horse and mine armour'],
      ['pluere-visiting-knight','Promises the required equipment and a fair readiness.','your desire shall be sped'],
    ],'Tristram condemns the custom while confidently asserting Isoud’s beauty. The promise precedes release to the field.'),
    scene('The captives brought to the field','pluere-judgement-field',[
      ['pluere-visiting-knight','Returns at dawn and brings the captives and Tristram’s own gear out.','horse and armour that was his own'],
      ['tristram','Receives his equipment for the public trial.','make him ready'],
      ['isoud-ireland','Is brought out with him.','his lady'],
    ],'The gathered populace is an unnamed witness group. Equipment is restored rather than invented as a new gift.'),
    scene('Breunor states the deadly terms','pluere-judgement-field',[
      ['breunor-pluere','Brings his veiled wife and states the lethal comparison and combat conditions.','his lady in his hand, muffled'],
      ['breunor-wife','Is brought as the other woman subjected to the custom.','my lady’s head'],
      ['tristram','Calls the custom horrible and prefers his own death to Isoud’s.','foul custom and horrible'],
    ],'Isoud is the other present woman. Breunor differs from Brewnor La Cote Male Taile; shared names do not justify merging.'),
    scene('The disputed order of judgment','pluere-judgement-field',[
      ['breunor-pluere','Insists the women be judged first.','ladies shall be first'],
      ['tristram','Distrusts the judges but offers to prove Isoud’s beauty by combat.','none that will give righteous judgment'],
    ],'The objection does not cancel the next showing. No one has died yet.'),
    scene('The two ladies shown to the people','pluere-judgement-field',[
      ['tristram','Displays Isoud to the crowd with his sword drawn.','turned her thrice'],
      ['isoud-ireland','Is publicly compared and judged fairer.','La Beale Isoud was the fairer'],
      ['breunor-pluere','Shows his wife and fears the result.','dread his lady’s head'],
      ['breunor-wife','Is shown to the same assembly.','turn his lady'],
    ],'The beauty verdict is the assembled people’s judgement in the story, not an objective measure the edition must endorse.'),
    scene('The judgment and the argument over the custom','pluere-judgement-field',[
      ['tristram','Argues both hosts deserve death for the custom and demands the woman.','give me thy lady'],
      ['breunor-pluere','Acknowledges the verdict but threatens to kill Tristram afterward.','I shall slay thee'],
    ],'The disagreement is over actual lethal stakes. It must not be softened into a harmless pageant.'),
    scene('Breunor’s wife beheaded','pluere-judgement-field',[
      ['tristram','Takes the woman and kills her with one stroke.','smote off her head clene'],
      ['breunor-wife','Is beheaded before the duel.','took his lady from him'],
      ['breunor-pluere','Condemns the killing as an affront.','done me a despite'],
    ],'This is Tristram’s actual killing of a woman, preserved despite the narrative’s account of the custom. Do not substitute Breunor as the victim or call her safely rescued.'),
  ]},
  {book:8,chapter:26,scenes:[
    scene('The charge against Breunor','pluere-combat-field',[
      ['breunor-pluere','Challenges for Isoud after losing his wife and is unhorsed.','I am ladyless'],
      ['tristram','Throws Breunor in the mounted course.','clean from his horse'],
    ],'Breunor rises alive. The earlier dead wife remains a different casualty.'),
    scene('Breunor kills Tristram’s horse','pluere-combat-field',[
      ['breunor-pluere','Stabs the passing horse through its shoulders.','fell dead to the ground'],
      ['tristram','Escapes the dying horse but receives blows before fully ready.','three or four sad strokes'],
    ],'Tristram’s supplied mount is now dead. The next mounted duel requires a replacement, whose supply is not narrated in this chapter.'),
    scene('The long battle on foot','pluere-combat-field',[
      ['tristram','Fights for nearly two hours and suffers wounds.','nigh two hours'],
      ['breunor-pluere','Trades a prolonged bloody sword fight.','either were wounded sore'],
    ],'The boar comparison is figurative; the opposing knight’s earlier victims are historical subjects.'),
    scene('The wrestle and Breunor’s death','pluere-combat-field',[
      ['breunor-pluere','Attempts to overpower Tristram bodily and is thrown down.','took him in his arms'],
      ['tristram','Wins the grapple, removes the helm and beheads Breunor.','struck off his head'],
    ],'Breunor’s death is now explicit. The comparison with Launcelot’s breathing does not put Launcelot on the field.'),
    scene('The castle offers homage and asks an end to the custom','pluere-castle-submission',[
      ['tristram','Accepts the castle’s homage and agrees to stay to abolish the custom.','Sir Tristram granted'],
    ],'The household is an unnamed collective. Acceptance does not mean permanent personal occupation or marriage to the dead lord’s widow.'),
    scene('News carried to the haut prince','haut-prince-breunor-message',[
      ['pluere-death-messenger','Reports the parents’ deaths to Breunor’s son.','one of the knights of the castle'],
      ['galahault-surluse','Receives the news as Sir Galahad the haut prince.','Sir Breunor’s son'],
    ],'The title and narrative role identify the older haut prince, not Launcelot’s future Grail son. Preserve the Galahad/Galahault name variation without false kinship.'),
  ]},
  {book:8,chapter:27,scenes:[
    scene('The haut prince and the King with the Hundred Knights arrive','pluere-prince-arrival',[
      ['galahault-surluse','Arrives and offers single combat to Tristram.','proffered to fight'],
      ['king-hundred-knights','Accompanies the prince.','king with the hundred knights'],
      ['tristram','Prepares for a mounted encounter.','on horseback'],
    ],'The replacement mount after Breunor killed his horse is unreported. Do not silently revive the earlier animal.'),
    scene('The half-day duel','pluere-prince-combat',[
      ['tristram','Falls with horse and fights wounded on foot for nearly half a day.','near half a day'],
      ['galahault-surluse','Is unhorsed and exchanges hard blows.','either were sore wounded'],
    ],'Neither horse is explicitly dead in this collision. Both men survive the phase.'),
    scene('The haut prince driven back','pluere-prince-combat',[
      ['tristram','Gains strength and drives the prince back.','drove Sir Galahad aback'],
      ['galahault-surluse','Is in danger of being slain.','like to have been slain'],
    ],'Danger of death is not completed death.'),
    scene('The many knights close upon Tristram','pluere-prince-combat',[
      ['king-hundred-knights','Brings the supporting company against Tristram.','all that fellowship'],
      ['tristram','Protests the unequal assault and agrees to yield rather than die.','might of your men'],
      ['galahault-surluse','Demands surrender or death.','thou must yield thee'],
    ],'The surrender is forced by numbers after a successful single combat. Do not describe it as a straightforward personal defeat by the prince.'),
    scene('Tristram surrenders to the prince','pluere-prince-combat',[
      ['tristram','Offers his own sword by the pommel to the prince.','took his own sword by the point'],
      ['galahault-surluse','Receives the surrender token.','pommel in the hand'],
      ['king-hundred-knights','Continues the attack despite the submission.','began to assail'],
    ],'The sword changes custody as a surrender token; its later return is not separately itemized.'),
    scene('The prince protects Tristram’s life','pluere-prince-combat',[
      ['galahault-surluse','Stops the attackers because he has granted life.','given this knight his life'],
      ['king-hundred-knights','Objects by invoking the parents’ deaths.','father and your mother'],
    ],'Mercy is upheld despite the objection. Breunor and his wife remain dead subjects of the argument.'),
    scene('The prince condemns his father’s custom','pluere-prince-combat',[
      ['galahault-surluse','Explains his disapproval of the old custom and praises Tristram’s worth.','I would never draw about him'],
      ['king-hundred-knights','Accepts that the custom was shameful.','shameful custom'],
    ],'The explanation mitigates blame in the prince’s view without erasing either parent’s killing or inventing consent by his mother.'),
    scene('Tristram names himself and his mission','pluere-prince-audience',[
      ['galahault-surluse','Asks the knight’s identity and destination.','tell me thy name'],
      ['tristram','Names himself and explains Isoud’s embassy for Mark.','fetch his daughter'],
    ],'Isoud is present as the lady identified, but Mark and Anguish are absent subjects. The prince learns the name now.'),
    scene('Release and the promise to seek Launcelot','pluere-prince-audience',[
      ['galahault-surluse','Permits departure on a promise to seek Launcelot and abolishes the custom.','never in all my days'],
      ['tristram','Promises fellowship and admits initially mistaking the prince for Launcelot.','I weened ye had been'],
    ],'Launcelot is not physically present. The earlier mistaken identification is retrospective, and the new pledge concerns future contact.'),
  ]},
  {book:8,chapter:28,scenes:[
    scene('Tristram prepares to leave the castle','pluere-sea-departure',[
      ['tristram','Takes leave when ready and embarks.','took the sea'],
    ],'The following rescue tale is a report or inserted account, not proof Tristram himself travels to the Dolorous Tower.'),
    scene('The tale of Gawaine’s capture by Carados','narrative-commentary',[],
      'News introduces Carados’s capture of Gawaine and the subsequent rescue. This is the earlier brother-killing already cited by Turquine in Book VI, retold in detail; do not count a second death of an invented duplicate Carados.'),
    scene('Launcelot finds the captive Gawaine','carados-gawaine-rescue-road',[
      ['launcelot','Recognizes the bound Gawaine and asks his condition.','anon he knew Sir Gawaine'],
      ['gawaine','Says only Launcelot or Tristram could rescue him.','unless that ye help me'],
      ['carados-dolorous-tower','Carries Gawaine bound behind him.','met with Sir Carados'],
    ],'This directly dramatizes the inserted earlier account. Tristram is mentioned as a possible rescuer, not present on the road.'),
    scene('Launcelot challenges the captor','carados-gawaine-rescue-road',[
      ['launcelot','Demands the captive be set down for combat.','Lay down that knight'],
      ['carados-dolorous-tower','Threatens the same treatment for Launcelot.','serve you in the same wise'],
    ],'Gawaine remains captive; the demand precedes its actual execution.'),
    scene('Carados sets Gawaine on the ground','carados-gawaine-rescue-road',[
      ['carados-dolorous-tower','Binds Gawaine hand and foot, sets him down and receives a spear from his squire.','gat his spear of his squire'],
      ['gawaine','Is left bound on the ground.','threw him to the ground'],
    ],'The unnamed squire supplies the weapon. Setting down is not yet unbinding or release.'),
    scene('The mounted battle with Carados','carados-gawaine-rescue-combat',[
      ['launcelot','Breaks his spear and fights mounted with sword for over an hour.','more than an hour'],
      ['carados-dolorous-tower','Trades the same prolonged mounted combat.','brake their spears'],
    ],'Gawaine witnesses bound nearby. No mount death is narrated.'),
    scene('Carados slain and Gawaine freed','carados-gawaine-rescue-combat',[
      ['launcelot','Strikes Carados down, beheads him and unbinds Gawaine.','unbound Sir Gawaine'],
      ['carados-dolorous-tower','Dies under Launcelot’s final stroke.','struck off his head'],
      ['gawaine','Is freed after the captor’s death.','Sir Gawaine'],
    ],'The explicit killing supplies the event cited earlier by Turquine. The Book VII live roster remains a separate reading-order discontinuity.'),
    scene('The rescue reported to Tristram and the prince','tristram-prince-rescue-report',[
      ['tristram','Hears the tale and wishes to seek Launcelot once his embassy is done.','this message in hand'],
      ['galahault-surluse','Receives the same account.','told to Sir Galahad'],
    ],'The reporting context appears after the departure sentence; retain the inserted narrative structure without inventing a return voyage or exact messenger.'),
    scene('The arrival in Cornwall','tristram-isoud-cornwall-arrival',[
      ['tristram','Sails to Cornwall with Isoud.','came into Cornwall'],
      ['isoud-ireland','Arrives to meet the barons.','La Beale Isoud'],
    ],'The embassy now reaches its intended destination. The rescue story has not placed Launcelot aboard their ship.'),
  ]},
  {book:8,chapter:29,scenes:[
    scene('Mark and Isoud’s wedding feast','mark-isoud-wedding',[
      ['mark','Marries Isoud with a great feast.','richly wedded'],
      ['isoud-ireland','Becomes Mark’s queen while continuing to love Tristram.','loved ever together'],
      ['tristram','Is the most praised knight at the jousts.','most praised'],
    ],'The continuing love and marriage are both stated. The drink was consumed earlier by Tristram and Isoud, not administered here to Mark.'),
    scene('The plot against Bragwaine','bragwaine-forest-captivity',[
      ['bragwaine','Is sent for herbs, bound to a tree and abandoned for three days.','bounden three days'],
    ],'Two unnamed ladies arrange the attack from hate and envy. The wording does not establish Isoud as their knowing accomplice.'),
    scene('Bragwaine rescued and taken to a nunnery','bragwaine-recovery-nunnery',[
      ['palomides','Finds and frees Bragwaine and takes her to a nunnery.','delivered her from the death'],
      ['bragwaine','Survives and receives recovery lodging.','for to be recovered'],
    ],'The rescue is actual. It does not supply a calendar resolving Palomides’s earlier year-and-day ban on armour.'),
    scene('Isoud mourns beside the well','isoud-bragwaine-forest-well',[
      ['isoud-ireland','Grieves the missing attendant and walks alone to a well.','made great moan'],
    ],'She does not know of the nunnery rescue yet. The well is not automatically the later place of her suicide attempt.'),
    scene('Palamides asks a boon for Bragwaine’s return','isoud-bragwaine-forest-well',[
      ['palomides','Offers to bring Bragwaine in exchange for an unspecified boon.','grant me my boon'],
      ['isoud-ireland','Grants rashly and agrees to wait half an hour.','half an hour'],
    ],'The desire remains concealed. Her joy at rescue news is not informed consent to be taken away herself.'),
    scene('Bragwaine brought back reluctantly','isoud-bragwaine-forest-well',[
      ['palomides','Fetches Bragwaine from the nunnery.','came again with Dame Bragwaine'],
      ['bragwaine','Returns reluctantly after the danger she suffered in the queen’s service.','half against her will'],
      ['isoud-ireland','Rejoices at the reunion.','passing glad'],
    ],'The attendant’s reluctance is explicit. Recovery enough to travel does not mean the attack never harmed her.'),
    scene('The queen limits her promise to no evil','isoud-bragwaine-forest-well',[
      ['isoud-ireland','Says her broad promise did not include wrongdoing.','none evil will I do'],
      ['palomides','Defers his demand until Mark hears it.','before my lord your husband'],
    ],'The qualification precedes the court demand and must remain visible in assessing the later compelled departure.'),
    scene('The claim brought before Mark','mark-palomides-boon-court',[
      ['isoud-ireland','Rides home before the claimant.','rode home to the king'],
      ['palomides','Follows and requests judgement.','judge me the right'],
      ['mark','Asks him to state the cause.','Tell me your cause'],
    ],'The woodland dialogue and royal audience are sequential places. Bragwaine is not explicitly described as the court speaker.'),
  ]},
  {book:8,chapter:30,scenes:[
    scene('Palamides states the promise before Mark','mark-palomides-boon-court',[
      ['palomides','States the rescue bargain.','grant me a boon'],
      ['isoud-ireland','Acknowledges the broad promise made in joy.','It is as he saith'],
      ['mark','Orders fulfilment before hearing the specific demand.','perform your promise'],
    ],'The queen’s acknowledgement is not a withdrawal of her earlier no-evil qualification.'),
    scene('The demand to lead the queen away','mark-palomides-boon-court',[
      ['palomides','Demands control of Isoud’s movements.','lead her and govern her'],
      ['mark','Permits departure expecting Tristram to rescue her.','deemed that he would rescue her'],
    ],'Mark’s hidden reliance on an absent champion is distinct from an actual rescue plan known to Tristram.'),
    scene('Isoud rides away with Palamides','palomides-isoud-departure',[
      ['palomides','Takes Isoud away behind him on horseback.','set behind Palamides'],
      ['isoud-ireland','Says her promise gives him an unfair advantage and expects rescue.','at advantage upon my promise'],
    ],'The departure is compelled by the bargain; it is not proof of mutual romantic preference.'),
    scene('Tristram cannot be found','mark-tristram-search-court',[
      ['mark','Sends for Tristram unsuccessfully and regrets the permission.','in no wise he could be found'],
    ],'The narrator locates Tristram hunting in the forest. He is absent and has not knowingly refused a rescue request.'),
    scene('Lambegus offers to ride in Tristram’s stead','mark-rescue-court',[
      ['lambegus','Offers to rescue the queen for his lord Tristram’s sake.','Sir Lambegus'],
      ['mark','Accepts and promises gratitude.','I shall deserve it'],
    ],'Lambegus is a knight in Tristram’s service, not Tristram under another alias.'),
    scene('Lambegus challenges Palamides','lambegus-palomides-combat',[
      ['lambegus','Names himself and fights the captor.','my name is Sir Lambegus'],
      ['palomides','Sets Isoud aside and regrets not meeting Tristram instead.','left the queen'],
    ],'Isoud is now off the saddle nearby. The two knights break spears before drawing swords.'),
    scene('Lambegus struck down and Isoud escapes','lambegus-palomides-combat',[
      ['lambegus','Falls wounded as if dead.','like a dead knight'],
      ['palomides','Defeats him but discovers the queen gone.','she was gone'],
    ],'The simile does not prove Lambegus dead; his later speech confirms survival. Isoud escapes during the fight.'),
    scene('Adtherp finds Isoud at the well','isoud-suicide-intent-well',[
      ['isoud-ireland','Reaches a well intending to drown herself but is rescued.','thought to have drowned herself'],
      ['adtherp','Finds and rescues the queen at the forest well.','he rescued her'],
    ],'Adtherp intervenes before Isoud enters the water.'),
    scene('Adtherp brings Isoud to his castle','adtherp-castle-refuge',[
      ['isoud-ireland','Is taken to the nearby castle.','brought her to his castle'],
      ['adtherp','Takes the queen to his castle.','brought her to his castle'],
    ],'The refuge is distinct from the earlier nunnery.'),
    scene('Adtherp rides to confront Palamides','adtherp-palomides-combat',[
      ['adtherp','Leaves the rescued queen, challenges Palomides and is badly wounded.','wounded him sore'],
      ['palomides','Forces him to disclose the rescue and refuge.','by force'],
    ],'Isoud remains at the castle. Adtherp’s disclosure is coerced and does not mean he willingly surrenders her.'),
    scene('The wounded knight gives the castle’s direction','adtherp-palomides-combat',[
      ['palomides','Threatens death unless guided to the refuge.','or thou shalt die'],
      ['adtherp','Says he cannot travel wounded and instead gives directions.','I may not follow'],
    ],'The threatened killing is not performed. The two no longer travel together after the directions.'),
    scene('The gates shut against Palamides','adtherp-refuge-castle-gate',[
      ['palomides','Reaches the castle but is denied entry.','came to the castle'],
      ['isoud-ireland','Sees him from a window and orders the gates secured.','shut strongly'],
    ],'The queen is inside a fortified boundary while her pursuer remains outside.'),
    scene('Palamides waits at the gate','adtherp-refuge-castle-exterior',[
      ['palomides','Unsaddles, unbridles, lets his horse graze and sits despondently outside.','set himself down at the gate'],
    ],'The horse remains alive nearby. His apparent madness is distress in the narrator’s comparison, not a new permanent diagnosis.'),
  ]},
  {book:8,chapter:31,scenes:[
    scene('Tristram learns that Isoud has gone','mark-tristram-return-court',[
      ['tristram','Returns from hunting, learns the queen was taken and demands immediate equipment.','Haste thee'],
      ['gouvernail','Receives the urgent arming order.','Gouvernail his man'],
    ],'The news reaches him only now. He did not knowingly let Palomides take the queen while standing idle at court.'),
    scene('Lambegus found and entrusted to a forester','lambegus-forester-refuge',[
      ['tristram','Finds his wounded knight and entrusts him to a forester.','charged him to keep him well'],
      ['gouvernail','Accompanies the search.','Sir Tristram and Gouvernail'],
      ['lambegus','Is found alive but near death.','almost wounded to the death'],
    ],'The unnamed forester receives the charge. Lambegus’s survival resolves the earlier like-a-dead-knight description.'),
    scene('Adtherp reports Isoud’s safety','adtherp-tristram-road-meeting',[
      ['adtherp','Reports the prevented drowning and his failed encounter.','would have drowned herself'],
      ['tristram','Thanks him and learns the refuge’s location.','Where is my lady?'],
    ],'Isoud remains at the castle, not physically at the roadside report.'),
    scene('Palamides found at the gate','adtherp-refuge-castle-exterior',[
      ['tristram','Finds his rival apparently asleep and sends Gouvernail to rouse him.','bid him awake'],
      ['palomides','Sits at the gate with his horse grazing nearby.','horse pastured'],
    ],'The approaching knight remains at a distance while his attendant carries the first summons.'),
    scene('The first unanswered summons','adtherp-refuge-castle-exterior',[
      ['gouvernail','Calls the knight to arm, then reports the lack of response.','he heard not'],
      ['palomides','Fails to respond while deeply absorbed.','in such a study'],
      ['tristram','Orders a second summons identifying him as the mortal enemy.','Go thou again'],
    ],'The attendant’s alternatives asleep or mad are uncertain impressions. The source does not establish a medical diagnosis.'),
    scene('The second summons and Palamides arms','adtherp-refuge-castle-exterior',[
      ['gouvernail','Touches him with the spear butt and delivers Tristram’s challenge.','butt of his spear'],
      ['palomides','Rises, saddles, bridles and mounts silently.','without words'],
    ],'The horse is the same nearby grazing mount. This explicit war preparation occurs after the earlier year-and-day ban, whose elapsed duration is not supplied.'),
    scene('Palamides unhorsed and the sword battle','adtherp-refuge-combat',[
      ['tristram','Unhorses Palomides and fights on foot.','over his horse’s tail'],
      ['palomides','Draws and suffers the worse wounds.','much sorer wounded'],
      ['isoud-ireland','Watches from the castle wall.','lay on the walls'],
    ],'The observers are above the field. The horse is not explicitly killed by the fall.'),
    scene('Isoud’s plea to spare Palamides','adtherp-refuge-combat',[
      ['isoud-ireland','Comes down after two hours and pleads that Palomides not die unbaptized.','she came down'],
      ['tristram','Fears dishonour but accepts her authority over his conduct.','ruled by you'],
    ],'Her pity is not a declaration of romantic love for Palomides. She explicitly distinguishes her love for Tristram from concern for the other man.'),
    scene('The fight ends at Isoud’s request','adtherp-refuge-combat',[
      ['tristram','Stops the fight for Isoud’s sake.','leave fighting at this time'],
    ],'Palomides remains alive. A predicted imminent death is prevented rather than fulfilled.'),
    scene('The exile and message to Guenever','adtherp-refuge-combat',[
      ['isoud-ireland','Orders Palomides away and sends a message naming the two pairs of lovers.','recommend me unto Queen Guenever'],
      ['palomides','Reluctantly agrees to leave.','against my will'],
    ],'Launcelot and Guenever are absent recipients or subjects. The message does not give them this information before actual delivery.'),
  ]},
  {book:8,chapter:32,scenes:[
    scene('The queen brought home and Lambegus recovered','mark-court-return-and-recovery',[
      ['tristram','Brings Isoud home and later fetches Lambegus from the forester.','let fetch Sir Lambegus'],
      ['isoud-ireland','Returns to Mark’s court.','her home-coming'],
      ['lambegus','Eventually recovers after a long illness.','well recovered'],
    ],'Palomides departs separately. Several events and a long happy interval are summarized; do not put the recovering knight physically at every earlier return greeting.'),
    scene('Andred watches the lovers','mark-court-andret-surveillance',[
      ['andret','Continually watches to catch and accuse the lovers.','Sir Andred'],
    ],'Andred/Andret is the same cousin’s source name variation. Watching is repeated behaviour, not a new cousin created by spelling.'),
    scene('Andred reports the window conversation','mark-court-window-and-report',[
      ['tristram','Talks with the queen at a window.','talked with La Beale Isoud'],
      ['isoud-ireland','Shares the window conversation.','in a window'],
      ['andret','Sees it and reports to Mark.','told it to the king'],
    ],'The observation and report are sequential endpoints. Mark is not automatically a participant in the lovers’ talk.'),
    scene('Tristram disarms Mark','mark-court-window-confrontation',[
      ['mark','Arrives with sword, calls his nephew traitor and attempts a stroke.','would have stricken him'],
      ['tristram','Closes beneath the weapon and seizes it.','took it out of his hand'],
    ],'Mark’s sword passes to Tristram. No strike has yet killed or wounded either man in this confrontation.'),
    scene('Mark’s men refuse to strike','mark-court-window-confrontation',[
      ['mark','Orders his men to kill Tristram.','slay this traitor'],
    ],'No one moves to obey. The order does not create obedient attackers or a completed execution.'),
    scene('The flat of the sword and Mark’s flight','mark-court-pursuit',[
      ['tristram','Pursues Mark and hits his neck repeatedly with the flat.','flatling on the neck'],
      ['mark','Flees and is knocked forward.','fall upon the nose'],
    ],'The strokes are deliberately flat, not a beheading. Mark survives.'),
    scene('Tristram withdraws into the forest','tristram-forest-withdrawal',[
      ['tristram','Arms, takes his horse and attendant and leaves.','rode into that forest'],
    ],'The man is not named here, though Gouvernail is the established attendant. The queen is not said to accompany this departure.'),
    scene('The brothers and the wounded knights','tristram-forest-retaliation',[
      ['tristram','Beheads one of Mark’s knights, mortally wounds the brother and sends the head with him.','thirty more there he wounded'],
      ['mark-forest-beheaded-knight','Is killed in the forest encounter.','head of the one'],
      ['mark-forest-dying-brother','Is sent wounded with his brother’s head in a helm.','bear his brother’s head'],
    ],'The additional thirty are wounded, not all explicitly dead. Preserve Tristram’s violent acts without inventing a justifying attack absent from this brief account.'),
    scene('The messenger dies before Mark and Isoud','mark-court-dying-messenger',[
      ['mark-forest-dying-brother','Dies upon bringing his message.','there died'],
      ['mark','Witnesses the death.','afore the king'],
      ['isoud-ireland','Is present with Mark.','and the queen'],
    ],'The second brother’s death is now confirmed; the first brother’s head is an object carried, not a live participant.'),
    scene('Dinas counsels reconciliation','mark-barons-reconciliation-council',[
      ['mark','Asks his barons how to proceed and accepts sending for Tristram.','that we may be friends'],
      ['dinas-seneschal','Warns that Tristram has powerful support and may gain Arthur’s friendship.','take him to your grace'],
    ],'Launcelot and Arthur are absent comparisons or possible future allies. The counsel is political assessment, not a performed transfer of allegiance.'),
    scene('Safe conduct and the return to court','mark-reconciled-court',[
      ['tristram','Returns under safe conduct and receives a welcome without rehearsing the dispute.','under a safe conduct'],
      ['mark','Receives the nephew and resumes hunting arrangements.','king and the queen went a-hunting'],
      ['isoud-ireland','Joins the hunting departure.','and Sir Tristram'],
    ],'The practical reconciliation does not prove every earlier grievance vanished from memory. The next camp is a new location.'),
  ]},
  {book:8,chapter:33,scenes:[
    scene('The hunting camp beside the river','mark-riverside-hunting-camp',[
      ['mark','Camps by a river with the queen for repeated hunting and jousting.','beside a river'],
      ['isoud-ireland','Shares the camp.','king and the queen'],
    ],'Thirty challengers are kept ready as a collective. This is not the same named count as the knights wounded in the previous forest incident.'),
    scene('Driant’s joust and Lamorak’s thirty victories','mark-hunting-camp-jousts',[
      ['driant','Jousts well before a fall.','Sir Driant'],
      ['lamorak','Overthrows all thirty opponents, seriously hurting some.','thirty knights'],
    ],'The two arrivals are distinct. Overthrow does not mean all thirty die.'),
    scene('Tristram identifies the tired knight','mark-hunting-camp-royal-view',[
      ['mark','Asks who the successful knight is.','what knight he is'],
      ['tristram','Names Lamorak and praises him.','Sir Lamorak de Galis'],
    ],'Mark learns the identity from the report, not from a personal introduction by Lamorak.'),
    scene('Tristram objects to another challenge','mark-hunting-camp-royal-view',[
      ['mark','Asks for an opponent to stop Lamorak leaving undefeated.','great shame'],
      ['tristram','Objects that both Lamorak and his mount are exhausted.','weary both'],
    ],'The objection explicitly recognizes unequal conditions. Launcelot is a comparison, not another fresh opponent present.'),
    scene('Mark commands the unfair joust','mark-hunting-camp-royal-view',[
      ['mark','Orders Tristram to challenge for his and the queen’s sake.','require you'],
      ['tristram','Acknowledges the act is against chivalry but obeys.','against knighthood'],
    ],'The narrator and speaker preserve the unfairness; victory must not be represented as an equal test of rested men.'),
    scene('Lamorak and his horse thrown down','tristram-lamorak-unfair-joust',[
      ['tristram','Enters fresh and overthrows the exhausted opponent.','Sir Tristram armed him'],
      ['lamorak','Falls with his mount.','horse fell to the earth'],
    ],'The horse is not explicitly killed. His exhaustion is established before the blow.'),
    scene('Lamorak demands a fight on foot','tristram-lamorak-unfair-joust',[
      ['lamorak','Clears the horse and demands a sword fight.','fight with me on foot'],
      ['tristram','Refuses further combat and admits dishonour.','against my will'],
    ],'Both know the other’s name by this dialogue. Refusal is based on regret, not a narrated inability to continue.'),
    scene('Tristram refuses and Lamorak promises repayment','tristram-lamorak-unfair-joust',[
      ['tristram','Again regrets exploiting weariness and declines.','me forthinketh'],
      ['lamorak','Promises to repay the affront when possible.','I shall quit you'],
    ],'The revenge is future intent; the horn incident follows rather than happening simultaneously on this field.'),
  ]},
  {book:8,chapter:34,scenes:[
    scene('Lamorak meets Morgan’s horn bearer','lamorak-horn-messenger-road',[
      ['lamorak','Leaves with Driant and forces a messenger to disclose the horn’s purpose.','by force'],
      ['driant','Travels beside Lamorak.','with Sir Driant'],
      ['morgan-fidelity-horn-messenger','Carries Morgan’s enchanted horn toward Arthur.','sent from Morgan le Fay'],
    ],'Morgan, Guenever and Launcelot are absent sender and targets. The claimed fidelity test is an enchantment designed to provoke conflict, not independent proof of adultery.'),
    scene('The horn diverted to Mark','lamorak-horn-messenger-road',[
      ['lamorak','Threatens death unless the messenger takes the horn to Mark against Tristram.','unto King Mark'],
      ['morgan-fidelity-horn-messenger','Receives the coerced change of destination.','or else choose thou to die'],
    ],'The horn’s route changes. No actual killing of the messenger is performed.'),
    scene('The horn’s test at Mark’s court','mark-enchanted-horn-court',[
      ['morgan-fidelity-horn-messenger','Delivers the horn and explains its claimed property.','brought him that rich horn'],
      ['mark','Requires Isoud and a hundred ladies to drink.','made Queen Isoud to drink'],
      ['isoud-ireland','Is subjected to the test.','Queen Isoud'],
    ],'Only four drink cleanly. The scope of an hundred ladies alongside the queen is retained without turning the result into a factual moral verdict on named women absent from the list.'),
    scene('The barons prevent the burning','mark-enchanted-horn-court',[
      ['mark','Threatens to burn the women.','she should be burnt'],
    ],'The barons collectively reject execution on the basis of sorcery. The women remain alive; threats toward absent Morgan are not her death.'),
    scene('Tristram resolves to repay Lamorak','mark-enchanted-horn-court',[
      ['tristram','Recognizes the intended insult and plans revenge.','requite Sir Lamorak'],
    ],'His resolve is not an actual attack upon Lamorak in this scene.'),
    scene('Andred watches the nightly visits','mark-court-secret-visits',[
      ['tristram','Continues visiting Isoud when possible.','daily and nightly'],
      ['andret','Watches for an opportunity to catch the lovers.','night and day'],
    ],'This is habitual conduct until one specific night. It does not place the watcher in the bedchamber at all times.'),
    scene('The lovers surprised at midnight','isoud-surprised-bedchamber',[
      ['andret','Arrives with twelve knights and captures the unarmed lover.','twelve knights'],
      ['tristram','Is bound hand and foot and held until daylight.','bound hand and foot'],
      ['isoud-ireland','Is found abed with him.','with La Beale Isoud'],
    ],'The raid is a direct discovery, distinct from earlier suspicion based on a window conversation.'),
    scene('Tristram led to the chapel on the sea rocks','tristram-sea-rock-chapel',[
      ['tristram','Is brought bound for judgement with Mark’s and Andred’s assent.','there for to take his judgment'],
    ],'Authorizing the movement does not put Mark physically in the chapel. The chapel is on sea rocks, not the earlier Chapel Perilous.'),
    scene('Tristram appeals to Cornwall’s knights','tristram-sea-rock-chapel',[
      ['tristram','Appeals to forty guards by recalling his defence of Cornwall.','forty knights'],
    ],'His certainty of death is fear under sentence, not an execution already complete. The Marhaus duel is a retrospective argument.'),
    scene('Andred threatens the prisoner','tristram-sea-rock-chapel',[
      ['andret','Draws to kill his cousin.','drew his sword'],
      ['tristram','Accuses him of kinship betrayal and unequal force.','full unfriendly'],
    ],'The intended stroke is interrupted by the escape. Andred is not a neutral distant observer.'),
    scene('Tristram frees his hands and takes Andred’s sword','tristram-sea-rock-chapel',[
      ['tristram','Breaks free, seizes the sword, knocks Andred down and kills ten knights.','killed ten knights'],
      ['andret','Loses his sword and falls.','fell to the earth'],
    ],'Andred is not explicitly dead and remains active afterward. The ten unnamed guards are distinct actual casualties.'),
    scene('The chapel held against the gathering crowd','tristram-sea-rock-chapel',[
      ['tristram','Holds the chapel as more than a hundred gather for Andred.','kept it mightily'],
    ],'The larger gathering follows the first guard fight; do not conflate its size with forty guards or ten slain.'),
    scene('The leap through the window to the sea rocks','tristram-chapel-crags',[
      ['tristram','Bars the door, breaks a window’s bars and jumps to the sea crags.','fell upon the crags'],
    ],'The pursuers cannot reach him. He is unarmoured and alive on the rocks, not drowned or transported inland.'),
  ]},
  {book:8,chapter:35,scenes:[
    scene('Tristram’s men search the rocks','tristram-sea-crags-search',[
      ['gouvernail','Searches after learning of the escape.','Gouvernail'],
      ['lambegus','Joins the search as Tristram’s knight.','Sir Lambegus'],
      ['sentraille-lushon','Is named among the searching men.','Sir Sentraille de Lushon'],
    ],'The pursuers have departed before the rescuers approach. These three are allies, not members of Andred’s original guard.'),
    scene('Tristram pulled up with towels','tristram-sea-crags-rescue',[
      ['tristram','Is found and hauled from the rocks with towels.','pulled him up'],
    ],'The established three companions effect the rescue. The cloths are practical improvised equipment, not the bloody silk from Meliot’s cure.'),
    scene('The queen found in a lazar-cote','tristram-rescue-counsel',[
      ['tristram','Asks where Isoud was taken.','where was La Beale Isoud'],
      ['gouvernail','Reports she is confined in a lazar-cote.','put in a lazar-cote'],
    ],'The leper-house is a reported place of detention, not evidence Isoud has leprosy.'),
    scene('The rescue to the forest manor','tristram-isoud-forest-manor',[
      ['tristram','Goes with his men to free Isoud and brings her to a forest manor.','fetched her away'],
      ['isoud-ireland','Is released and lodges with her lover.','there abode with her'],
    ],'The movement from detention to refuge is actual. The manor is unnamed and not automatically an earlier old manor.'),
    scene('Only Gouvernail remains','tristram-isoud-forest-manor',[
      ['tristram','Dismisses the other retainers because he cannot presently support them.','may not help you'],
      ['gouvernail','Remains when the others leave.','all save Gouvernail'],
    ],'Lambegus and Sentraille are offstage after this dismissal; their names should not persist as present by inertia.'),
    scene('The poisoned arrow and the archer’s death','tristram-forest-arrow-attack',[
      ['tristram','Falls asleep, is shot through the shoulder and kills the attacker.','through the shoulder'],
      ['tristram-revenge-archer','Avenges an earlier slain brother with the bow and is killed.','killed that man'],
    ],'The earlier brother is unnamed and absent. The new shoulder wound is distinct from the old breast and poisoned side wounds; poison is explained later.'),
    scene('Mark takes Isoud from the manor','tristram-isoud-forest-manor',[
      ['mark','Arrives intending to kill Tristram but finds him absent and takes Isoud home.','found him gone'],
      ['isoud-ireland','Is returned to strict confinement with no messages permitted.','kept her strait'],
    ],'Tristram is away during the seizure. Isoud’s return is not a voluntary joint homecoming with him.'),
    scene('Tristram returns to the horse tracks','tristram-isoud-forest-manor',[
      ['tristram','Infers the seizure from horse tracks and suffers prolonged poisoned pain.','arrow that he was hurt withal was envenomed'],
    ],'His inference is supported by the narrated seizure but he did not witness it. The arrow wound has not been magically cured.'),
    scene('The message directing Tristram to Brittany','tristram-brittany-healing-message',[
      ['bragwaine-cousin-healing-messenger','Carries Isoud’s advice to seek Howel’s daughter in Brittany.','cousin unto Dame Bragwaine'],
      ['tristram','Learns that Queen Isoud cannot provide this cure.','may not help thee'],
    ],'This is a specific message despite the earlier strict prevention of correspondence; the source does not explain how the restriction was evaded.'),
    scene('The voyage and healing by Isoud of the White Hands','howel-brittany-healing-court',[
      ['tristram','Sails for treatment and is healed.','she healed him'],
      ['gouvernail','Accompanies the voyage.','Tristram and Gouvernail'],
      ['howel-brittany','Welcomes the known knight.','King Howel'],
      ['isoud-white-hands','Cures the poisoned shoulder wound.','your daughter'],
    ],'The second Isoud is a separate healer and future wife. Queen Isoud remains confined in Cornwall.'),
  ]},
  {book:8,chapter:36,scenes:[
    scene('Grip’s war and Kehydius’ wound','howel-brittany-siege',[
      ['grip','Wages war and besieges Howel.','earl that hight Grip'],
      ['kehydius','Is wounded nearly to death in a sortie.','nigh to the death'],
    ],'The king’s son survives and cannot fight. Do not treat his near-death wound as a confirmed death.'),
    scene('The counsel to ask Tristram’s aid','howel-brittany-counsel',[
      ['gouvernail','Advises asking his lord for military help.','desire my lord'],
      ['howel-brittany','Accepts the advice.','by your counsel'],
    ],'Tristram is an absent proposed helper until the king visits him.'),
    scene('Howel requests Tristram’s service','howel-tristram-service-request',[
      ['howel-brittany','Explains that his son cannot take the field.','may not go into the field'],
      ['tristram','Agrees to fight for his host.','do what I may'],
    ],'Kehydius is the absent injured reason for the request, not an additional fit combatant.'),
    scene('Grip slain and the siege overcome','howel-grip-battlefield',[
      ['tristram','Leads available troops, kills Grip and more than a hundred knights.','slew the Earl Grip'],
      ['grip','Dies by Tristram’s own hand.','with his own hands'],
    ],'The casualty claim belongs to the source. The battle is not won by the bedbound Kehydius.'),
    scene('Tristram declines Howel’s kingdom','howel-victory-reception',[
      ['howel-brittany','Offers to resign the kingdom to his rescuer.','all my kingdom'],
      ['tristram','Refuses and cites his debt for the daughter’s healing.','God defend'],
    ],'The refused grant must not appear as Tristram’s owned kingdom.'),
    scene('The marriage to Isoud of the White Hands','howel-isoud-white-hands-wedding',[
      ['tristram','Accepts a marriage after courtship encouraged by Howel and Kehydius.','agreed to wed'],
      ['isoud-white-hands','Marries Tristram solemnly.','they were wedded'],
    ],'This marriage is actual and distinct from Queen Isoud’s marriage to Mark. The promoters’ persuasion is summarized, not a supplied public consent speech by every guest.'),
    scene('The unconsummated wedding night','tristram-white-hands-wedding-bed',[
      ['tristram','Remembers Queen Isoud and limits intimacy to embracing and kissing.','never thought nor had ado with her'],
      ['isoud-white-hands','Shares the unconsummated bed and misunderstands the extent of marital intimacy.','no pleasure but kissing and clipping'],
    ],'The source explicitly denies consummation. Do not infer intercourse, pregnancy or a shared child from the wedding alone.'),
    scene('Suppinabiles brings the news to Launcelot','arthur-court-suppinabiles-report',[
      ['suppinabiles','Travels from Brittany and reports the marriage to Launcelot.','his name was Suppinabiles'],
      ['launcelot','Receives the report at Arthur’s court.','met with Sir Launcelot'],
    ],'Tristram and both Isouds are absent subjects. Reporting to Launcelot does not necessarily make Arthur a physical listener.'),
    scene('Launcelot condemns Tristram’s marriage','arthur-court-suppinabiles-report',[
      ['launcelot','Calls the marriage disloyal and sends a declaration of enmity.','his mortal enemy'],
    ],'The judgement rests on reported marriage, not knowledge of the private unconsummated night. The message has not yet reached Tristram.'),
  ]},
  {book:8,chapter:37,scenes:[
    scene('Suppinabiles reports Launcelot’s enmity','brittany-tristram-suppinabiles',[
      ['suppinabiles','Returns from Arthur’s court and delivers Launcelot’s condemnation.','mortal enemy'],
      ['tristram','Regrets losing the hoped-for fellowship.','That me repenteth'],
    ],'The enmity message reaches its target now. Launcelot does not physically accompany the messenger.'),
    scene('Tristram’s grief at the report','brittany-tristram-suppinabiles',[
      ['tristram','Grieves and feels shame at the knights’ judgement.','made great moan'],
    ],'The report changes his knowledge, not his wife’s identity or the already performed wedding.'),
    scene('The letters between Isoud and Guenever','narrative-commentary',[],
      'Queen Isoud complains by letter; Guenever replies with reassurance and speculation about sorcery. The prediction of renewed love is advice, not proof the Breton marriage was enchanted or a present hatred of the new wife.'),
    scene('Lamorak’s shipwreck and the fishermen’s rescue','servage-lamorak-wreck',[
      ['lamorak','Survives a wreck and is rescued exhausted by island fishermen.','fishers of the Isle of Servage'],
      ['lamorak-wreck-squire','Survives initially but then drowns.','his squire was drowned'],
    ],'The account first excepts both men from the wreck’s losses, then confirms the squire’s drowning. Preserve that sequence and avoid treating all shipmen wording as proof dead crew revived.'),
    scene('The fishermen describe Nabon’s cruelty','servage-fishermen-refuge',[
      ['lamorak','Hears of Nabon’s hostility and Nanowne’s killing.','told Sir Lamorak'],
    ],'Nabon is an absent lord and the murdered Nanowne an absent victim. Their source descriptions do not put either at the fishermen’s bedside.'),
    scene('Lamorak vows to acknowledge Arthur when recovered','servage-fishermen-refuge',[
      ['lamorak','Identifies the dead knight as his cousin and promises open allegiance after recovery.','he was my cousin'],
    ],'The fishermen warn they will be endangered by concealing him. The vow anticipates physical recovery, not an immediate new battle.'),
  ]},
  {book:8,chapter:38,scenes:[
    scene('The pleasure barge driven to Servage','servage-tristram-barge-approach',[
      ['tristram','Takes a small recreational barge and is driven by wind to Servage off Wales.','coast of Wales'],
      ['isoud-white-hands','Travels with her husband.','his wife Isoud La Blanche Mains'],
      ['kehydius','Accompanies his sister and brother-in-law.','Sir Kehydius her brother'],
    ],'This is the Breton wife, not Queen Isoud. Kehydius is mobile again after the earlier near-fatal war wound, though his treatment was not detailed.'),
    scene('Isoud injured in the wreck','servage-wreck-forest',[
      ['isoud-white-hands','Is injured when the barge breaks up.','Dame Isoud was hurt'],
      ['tristram','Reaches the forest with the survivors.','gat into the forest'],
      ['kehydius','Escapes the broken vessel with the party.','as well as they might'],
    ],'Her injury is not diagnosed or explicitly healed in this cut. The barge cannot remain a sound moored transport.'),
    scene('Sagwarides offers friendship','servage-sagwarides-well',[
      ['segwarides-cornwall','Recognizes Tristram and offers peace despite the earlier affair.','between me and my wife'],
      ['tristram','Meets the former rival at the well.','either saluted other'],
    ],'The reference securely links Sagwarides to the earlier cuckolded husband, despite spelling. He is accompanied by an unnamed maiden, not necessarily his wife or Palomides’s sister.'),
    scene('The Cornish lady describes the valley','servage-cornish-lady-house',[
      ['segwarides-cornwall','Brings the visitor to a Cornish-born lady.','brought Sir Tristram'],
      ['servage-cornish-lady','Explains the valley’s danger.','born in Cornwall'],
      ['tristram','Lists his earlier deeds and resolves to free Servage.','deliver this woful Isle'],
    ],'The local lady is unnamed. The prior victories are asserted credentials, not repeated combats at her house.'),
    scene('The unknown shipwrecked knight reported','servage-cornish-lady-house',[
      ['tristram','Asks for the unidentified Arthurian survivor to be brought to him.','bring him hither'],
      ['servage-cornish-lady','Adds her request to the fishermen.','lady prayed the fishers'],
    ],'Lamorak is absent and not yet named to Tristram by the report. The fishermen know his allegiance, not his concealed personal name.'),
    scene('Lamorak brought in a fisherman’s clothes','servage-cornish-lady-house',[
      ['lamorak','Arrives next day in borrowed fishermen’s clothing.','in a fisher’s raiment'],
      ['tristram','Recognizes Lamorak, who fails to recognize him in return.','but he knew not Sir Tristram'],
    ],'Appearance and asymmetric recognition matter. The clothing is a disguise or necessity, not a change of identity.'),
    scene('Lamorak asks whether his host is Nabon','servage-cornish-lady-house',[
      ['lamorak','Requires assurance his host is not Nabon, then names himself.','my name is Sir Lamorak'],
      ['tristram','Denies being Nabon or his man.','I am his foe'],
    ],'Pellinore is an absent father in the lineage claim. The question does not make Tristram the island’s lord.'),
    scene('The two knights recognize one another','servage-cornish-lady-house',[
      ['tristram','Names himself.','I am Sir Tristram'],
      ['lamorak','Recognizes the man who earlier unhorsed him unfairly.','remember ye not'],
    ],'The private recognition is now reciprocal. It does not automatically reconcile the old quarrel.'),
    scene('The quarrel over the joust and the horn','servage-cornish-lady-house',[
      ['tristram','Explains his earlier restraint and reproaches the horn’s use against the women.','many ladies ye put to a reproof'],
      ['lamorak','Defends diverting strife from Arthur’s court to Mark’s.','rather than Arthur’s court'],
    ],'Morgan and the tested women are absent subjects. The rival valuations of the courts remain the speakers’ opinions.'),
    scene('The reconciliation and the plan against Nabon','servage-cornish-lady-house',[
      ['tristram','Proposes abandoning mutual resentment to defeat Nabon together.','leave all your malice'],
      ['lamorak','Acknowledges his ungentleness and regrets it.','now me repenteth'],
    ],'The agreement resolves their quarrel for now. Nabon is an intended opponent, not yet physically before them.'),
  ]},
  {book:8,chapter:39,scenes:[
    scene('Nabon announces his son’s knighting','narrative-commentary',[],
      'News announces a gathering in five days for Nabon’s son’s knighthood and jousts between Logris and North Wales. The announcement is not the ceremony itself or five elapsed days at the moment of report.'),
    scene('The four knights brought to the tournament','servage-nabon-tournament',[
      ['lamorak','Is brought to the gathering by locals under duress.','Sir Lamorak'],
      ['tristram','Attends among the four named arrivals.','Sir Tristram'],
      ['kehydius','Joins the required attendance.','Sir Kehydius'],
      ['segwarides-cornwall','Is present with the other three.','Sir Sagwarides'],
    ],'The locals fear refusing Nabon. The Breton wife is not named among the four knights and should not be placed in the combat ranks.'),
    scene('Lamorak jousts in borrowed equipment','servage-nabon-tournament',[
      ['nabon','Lends horse and armour to the shipwrecked knight.','Nabon lent'],
      ['lamorak','Uses the loan and defeats most of the five hundred challengers.','most part of five hundred'],
    ],'This is an explicit new mount after the wreck, not the recovery of his lost shipboard horse. The tally is a broad source claim.'),
    scene('Nabon kills Lamorak’s horse','servage-nabon-tournament',[
      ['nabon','Avoids a fair joust and kills the borrowed horse with a head strike.','smote his horse in the forehead'],
      ['lamorak','Loses the mount while already weary and bruised.','weary and sore bruised'],
    ],'The loaned horse is now dead. Nobility of its ownership does not preserve its life in state.'),
    scene('The weary knight fights on foot','servage-nabon-combat',[
      ['lamorak','Fights short of breath and gives ground.','short breathed'],
      ['nabon','Presses the exhausted opponent on foot.','strong battle on foot'],
    ],'The decline follows earlier exertion and the killed mount, not proof Lamorak was never skilled.'),
    scene('Nabon invites another opponent','servage-nabon-combat',[
      ['nabon','Offers a respite and asks for another challenger.','stand thou by'],
    ],'Lamorak is spared and stands aside alive; he is not killed or made the next opponent’s squire.'),
    scene('Tristram takes armour from the pavilion','servage-nabon-equipment-pavilion',[
      ['tristram','Requests equipment and is directed to choose the best available.','lend me horse and sure armour'],
      ['nabon','Permits selection from a pavilion.','arm thee of the best'],
    ],'The request includes a horse, but Tristram deliberately chooses to fight on foot next. Do not invent a mounted joust first.'),
    scene('Tristram chooses the battle on foot','servage-nabon-combat',[
      ['tristram','Arms and fights on foot to prevent Nabon’s horse-killing tactic.','would slay all knights’ horses'],
      ['nabon','Trades a long uninterrupted sword fight.','without any rest'],
    ],'The choice responds to witnessed conduct; the two do not enter the field on an unexplained pair of new horses.'),
    scene('Tristram names himself to Nabon','servage-nabon-combat',[
      ['tristram','Discloses his name and Mark’s service.','under King Mark'],
      ['nabon','Recognizes the desired famous opponent.','most desired to fight'],
    ],'Launcelot is an absent alternative opponent. The public identity becomes known to Nabon now.'),
    scene('Nabon and his son slain','servage-nabon-combat',[
      ['tristram','Kills Nabon and immediately beheads his son.','leapt to his son'],
      ['nabon','Dies in the renewed combat.','slew Sir Nabon'],
      ['nabon-son','Is killed immediately after his father.','struck off his head'],
    ],'The son is unnamed and no separate challenge by him is narrated. Do not sanitize the second killing as merely disarming an attacker.'),
    scene('Tristram and Lamorak decline the lordship','servage-victory-settlement',[
      ['tristram','Declines rule and proposes Lamorak.','I will not so'],
      ['lamorak','Also refuses and leaves the gift to Tristram’s choice.','I will none have'],
      ['segwarides-cornwall','Responds to the proposed alternative recipient.','Do as ye list'],
    ],'The refusals mean neither victorious knight becomes the settled lord. The odd undeserved-gift rhetoric is retained without inventing a hidden legal entitlement.'),
    scene('Sagwarides frees the prisoners and governs Servage','servage-new-governance',[
      ['segwarides-cornwall','Receives the lordship, releases prisoners and institutes good governance.','delivered all prisoners'],
    ],'The prisoners are a collective distinct from Turquine’s sixty-four or the silk-working captives. New rule is assigned here rather than to Tristram.'),
    scene('The adventures reported in Cornwall','mark-servage-report-court',[
      ['segwarides-cornwall','Returns to report his advancement and the two knights’ adventures.','returned into Cornwall'],
      ['mark','Hears the report.','told King Mark'],
      ['isoud-ireland','Is distressed by news of Tristram’s Breton marriage.','full woe'],
    ],'Her hearing the marriage again is a new report or renewed grief, not a second wedding. She already complained by letter earlier in reading order.'),
  ]},
  {book:8,chapter:40,scenes:[
    scene('The return to Brittany and Lamorak’s separate journey','servage-diverging-departures',[
      ['lamorak','Rides toward Arthur’s court.','toward Arthur’s court'],
      ['isoud-white-hands','Sails back to Howel with Kehydius.','Sir Tristram’s wife'],
      ['kehydius','Returns to Brittany by vessel.','sailed into Brittany'],
    ],'The sentence’s welcome and pronouns leave Tristram’s own return movement under-specified. Do not force him into Lamorak’s separate road party or assert a detailed unsupplied voyage.'),
    scene('The hermit hears that Nabon’s custom has ended','servage-exit-hermitage',[
      ['lamorak','Tells a hermit of Nabon and his son’s deaths.','Sir Tristram slew your lord'],
      ['servage-exit-hermit','Welcomes the end of twenty years of tyranny.','this twenty winter'],
    ],'The hermit’s community offers to hold of Tristram despite the earlier grant to Sagwarides. Preserve the conflicting local offer rather than undo settled island governance.'),
    scene('Four knights attack one','frol-four-attackers-road',[
      ['lamorak','Sees four knights overcome a lone defender.','four knights fight against one'],
      ['frol-out-isles','Defends himself before being brought down.','one knight defended him'],
    ],'The lone man is initially unnamed. Defeat is not yet death.'),
    scene('Lamorak hears both sides','frol-four-attackers-road',[
      ['lamorak','Interposes and refuses to accept an accusation without the defender’s answer.','when I hear him also speak'],
      ['frol-out-isles','Offers to defend himself against one opponent.','body to his body'],
    ],'The attackers’ false-knight claim remains an allegation. A proposed single combat does not actually occur on those terms.'),
    scene('The attackers defy Arthur’s power','frol-four-attackers-road',[
      ['lamorak','Declares Arthurian service and vows rescue after their defiance.','one of the simplest'],
    ],'Arthur is an absent rhetorical subject. Calling himself simple is modest speech, not a factual loss of knightly experience.'),
    scene('Two attackers slain and Frol rescued','frol-four-attackers-road',[
      ['lamorak','Kills two attackers, disperses the others and asks the rescued man’s name.','slain two of them'],
      ['frol-out-isles','Names himself and joins his rescuer.','Sir Frol of the Out Isles'],
    ],'Two unnamed attackers die; the other two flee. Frol is alive and freely accompanies Lamorak.'),
    scene('Frol recognizes the white knight','frol-white-knight-approach',[
      ['frol-out-isles','Recognizes a rider who earlier unhorsed him and wants another joust.','jousted late with me'],
      ['launcelot','Approaches in white equipment anonymously.','all in white'],
    ],'The earlier joust is reported, not another live action. The rider’s name remains concealed until the private exchange.'),
    scene('Lamorak counsels against another challenge','frol-white-knight-approach',[
      ['lamorak','Asks whose challenge began the former encounter and advises restraint.','at his request'],
      ['frol-out-isles','Admits he initiated it but refuses the advice.','at my request'],
    ],'Lamorak suspects a noble Round Table knight without yet knowing the identity.'),
    scene('The white knight unhorses Frol','frol-white-knight-joust',[
      ['frol-out-isles','Challenges and is overthrown.','overthrew Sir Frol'],
      ['launcelot','Accepts reluctantly and rides on slowly after the fall.','no lust to joust'],
    ],'Frol survives to be remounted. The white knight does not capture or kill him.'),
    scene('The private exchange of names with Launcelot','lamorak-launcelot-private-meeting',[
      ['lamorak','Follows and gives his name under reciprocal secrecy.','Sir Lamorak de Galis'],
      ['launcelot','Identifies himself and greets Lamorak warmly.','Sir Launcelot du Lake'],
    ],'Frol is not privy to the names. The putting-up of swords is stated even though the source has not narrated a new sword duel between these two.'),
    scene('Launcelot continues his solitary quest','lamorak-launcelot-parting',[
      ['launcelot','Declines service and explains that his quest must be done alone.','myself alone'],
      ['lamorak','Accepts the parting.','God speed you'],
    ],'No shared travelling party is formed. The quest’s object is not supplied here.'),
    scene('Frol rehorsed and the companions part','frol-lamorak-parting',[
      ['lamorak','Helps Frol remount but keeps Launcelot’s name secret.','horsed him again'],
      ['frol-out-isles','Calls the secrecy discourteous and leaves.','I will depart'],
    ],'The remount is a return to the horse, not necessarily a newly purchased animal. Frol still lacks the confidential identity.'),
  ]},
  {book:8,chapter:41,scenes:[
    scene('The sleeping knight and the lady at the well','frol-well',[
      ['lamorak','Finds a sleeping knight with a wakeful lady after two or three days.','two or three days'],
      ['frol-out-isles','Sleeps at the well, unnamed at this first sight in the episode.','a knight at a well sleeping'],
      ['frol-lady','Keeps watch beside the sleeper.','his lady sat with him'],
    ],'Frol is identified later by Belliance, not by the first anonymous description. The lady is not securely identified with any earlier unnamed woman.'),
    scene('Gawaine carries the lady away','frol-well-abduction',[
      ['gawaine','Takes the woman and sets her behind his squire.','took the knight’s lady'],
      ['frol-lady','Is carried away with Gawaine’s party.','behind his squire'],
    ],'No consent by her is supplied. The unnamed squire is present but is not named as Gaheris or another familiar relation.'),
    scene('Lamorak challenges Gawaine','frol-well-pursuit',[
      ['lamorak','Pursues and challenges but spares Gawaine because of Arthur’s kinship.','for that cause I will spare you'],
      ['gawaine','Invokes his relationship to Arthur.','nephew unto King Arthur'],
    ],'The withheld encounter is not an actual Lamorak–Gawaine duel at this moment.'),
    scene('The lady’s knight unhorses Gawaine','frol-gawaine-rescue-joust',[
      ['gawaine','Charges the woman’s own knight and is thrown.','smote down Sir Gawaine'],
      ['frol-out-isles','Unhorses the abductor and recovers his lady.','took his lady with him'],
    ],'The sleeping knight has awakened off-page. The recovery is a direct successful rescue rather than a reward handed to Gawaine.'),
    scene('Lamorak challenges and kills the lady’s knight','lamorak-frol-fatal-joust',[
      ['lamorak','Attacks to avenge his fellow’s humiliation and kills the rescuer.','revenge my fellow'],
      ['frol-out-isles','Accepts the joust and is run through both sides.','fell to the earth dead'],
    ],'This is Lamorak’s actual killing of the man he had earlier saved, motivated by Arthurian fellowship. Do not sanitize it into continued protection of the abducted lady.'),
    scene('The lady brings news to Belliance','belliance-nearby-house',[
      ['frol-lady','Rides to the dead knight’s brother to report the killing.','told him how his brother was slain'],
      ['belliance-orgulus','Learns the loss and vows revenge.','Belliance le Orgulus'],
    ],'The lady physically travels to the brother. The following accusation to Lamorak does not give her an unreported teleport between both men.'),
    scene('Belliance pursues and names the dead Frol','belliance-lamorak-road',[
      ['belliance-orgulus','Overtakes Lamorak and names his slain brother Frol.','my brother Sir Frol'],
      ['lamorak','Acknowledges being the victor.','found the better'],
    ],'Belliance also says leave that lady although her preceding route was to his own lodging. Keep that under-specified movement rather than invent a new abduction by Lamorak.'),
    scene('The two-hour battle with Belliance','belliance-lamorak-combat',[
      ['lamorak','Is unhorsed in the mutual collision and fights for two hours.','space of two hours'],
      ['belliance-orgulus','Trades a prolonged sword fight.','unhorsed other'],
    ],'Both survive and neither horse is explicitly killed.'),
    scene('Belliance recognizes Lamorak','belliance-lamorak-combat',[
      ['lamorak','Names himself when asked.','my name is Sir Lamorak'],
      ['belliance-orgulus','Recognizes a man for whom he previously sacrificed his own sons.','I slew my sons for thy sake'],
    ],'The earlier sons’ deaths are a reported past history, not newly staged or assigned invented names and dates.'),
    scene('Lamorak offers to yield for past kindness','belliance-lamorak-combat',[
      ['lamorak','Kneels and offers submission out of gratitude.','your goodness'],
      ['belliance-orgulus','Rejects the plea and threatens him if he remains kneeling.','leave thy kneeling'],
    ],'The offer is not accepted surrender. Lamorak distinguishes gratitude from fear.'),
    scene('The renewed fight and Belliance’s exhaustion','belliance-lamorak-combat',[
      ['lamorak','Renews combat and wounds Belliance.','ground was bloody'],
      ['belliance-orgulus','Grows faint and sits on a hill from blood loss.','might not stand'],
    ],'The faintness does not certify death. The ensuing mercy is directed to a living injured opponent.'),
    scene('The courtesy that ends the quarrel','belliance-lamorak-hill',[
      ['lamorak','Sets his shield on his back and asks the wounded knight’s condition.','what cheer'],
      ['belliance-orgulus','Replies that he is well.','Well, said Sir Belliance'],
    ],'The following address-and-speaker wording is tangled in the source, but the exchange ends in forgiveness. Preserve that ambiguity rather than silently rewrite every courtesy line as certainly spoken by one man.'),
    scene('The reconciliation and the abbey’s care','belliance-recovery-abbey',[
      ['lamorak','Kneels, reconciles, takes Belliance to an abbey and stays until he recovers.','till he was whole'],
      ['belliance-orgulus','Accepts peace and the oath never to fight one another again.','sware together'],
    ],'The healing stay has no exact duration. Do not leave him dying indefinitely after the explicit recovery.'),
    scene('Lamorak returns to Arthur’s court','arthur-lamorak-return-court',[
      ['lamorak','Departs for and reaches Arthur’s court.','went to the court of King Arthur'],
    ],'Belliance is not said to accompany him. The current source does not name the court’s specific city.'),
    scene('The transition to La Cote Male Taile','narrative-commentary',[],
      'The closing transition leaves Lamorak and Tristram for the next story. Preserve its literal source wording and lack of a space after Tristram.; do not introduce the next hero as a physical arrival before his own opening.'),
  ]},
]
