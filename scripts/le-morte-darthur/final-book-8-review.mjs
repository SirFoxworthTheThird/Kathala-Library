// Manual final decisions for Tristram's first book. Narrative order includes
// childhood retrospect: source order is not proof that every event is later.
const p=(id,state,quote,place=null)=>[id,'person',state,place,quote]
const g=(id,state,quote,place=null)=>[id,'collective',state,place,quote]
export const finalBook8Reviews=[{book:8,chapter:1,scenes:[
  ['Meliodas and Elizabeth in Liones','summary',[
    p('meliodas','Rules Liones and marries Mark’s sister Elizabeth.','this Meliodas was a likely knight','liones-meliodas-royal-household'),
    p('elizabeth-tristram-mother','Marries Meliodas and is introduced as Mark’s sister.','she was called Elizabeth','liones-meliodas-royal-household'),
  ],'This starts a childhood retrospect after Tristram’s adult tournament appearances. Arthur’s broad dominion is narrator background, not all the named countries’ kings attending the wedding or a modern historical claim. Mark is an absent relation.'],
  ['The expected child','summary',[
    p('elizabeth-tristram-mother','Becomes pregnant while sharing affection with her husband.','she waxed great with child','liones-meliodas-royal-household'),
    p('meliodas','Shares joy at the expected child.','he her again','liones-meliodas-royal-household'),
  ],'The child is not yet born or a separate physically attending infant. No pregnancy length is supplied.'],
  ['The enchanted hunt and Meliodas’ imprisonment','direct',[
    p('meliodas','Is enchanted into pursuing a hart alone and imprisoned at an old castle.','he was taken prisoner','meliodas-enchantress-old-castle'),
    p('meliodas-capturing-enchantress','Captures the king after arranging the enchanted pursuit because he does not return her love.','the lady that him loved','meliodas-enchantress-old-castle'),
    ['meliodas-enchanted-hunt-hart','animal','Is pursued under enchantment, with its later whereabouts unknown.',null,'made him chase an hart by himself alone'],
  ],'Captivity is coercive, not an affair freely chosen by Meliodas. The hart’s independent physical or conjured nature is not explained, so no invented death or transformation is supplied.'],
  ['Elizabeth searches in the forest','direct',[
    p('elizabeth-tristram-mother','Leaves heavily pregnant to search the forest for her missing husband.','ran into the forest to seek her lord','tristram-birth-forest-search'),
    p('elizabeth-birth-helping-gentlewoman','Accompanies the pregnant queen into the forest.','she took a gentlewoman with her','tristram-birth-forest-search'),
  ],'Nigh out of her wit describes distress, not a separately diagnosed lasting condition. Meliodas remains captive elsewhere.'],
  ['The birth beneath the trees','direct',[
    p('elizabeth-tristram-mother','Gives birth with severe pains and becomes mortally ill from cold and insufficient help.','she was delivered with great pains','tristram-birth-forest-tree'),
    p('elizabeth-birth-helping-gentlewoman','Provides all the assistance she can during labour.','her gentlewoman helped her','tristram-birth-forest-tree'),
    p('tristram','Is born alive during the difficult forest labour.','she was delivered','tristram-birth-forest-tree'),
  ],'The queen’s death is imminent, not completed until the later explicit death. Attribution of deliverance to Our Lady is religious narration, not a witnessed embodied apparition.'],
  ['Elizabeth’s last message and the child’s name','direct',[
    p('elizabeth-tristram-mother','Gives her attendant a last message and requests the child be christened Tristram.','let call him Tristram','tristram-birth-forest-tree'),
    p('elizabeth-birth-helping-gentlewoman','Receives instructions to carry the message to the absent king.','said unto her gentlewoman','tristram-birth-forest-tree'),
    p('tristram','Is shown to his dying mother and receives her proposed sorrowful name.','when she saw him','tristram-birth-forest-tree'),
  ],'Her accusation that the newborn murdered her is grief-stricken figurative speech, not intentional homicide by the infant. Naming is requested now; baptism occurs later. Meliodas has not heard this message yet.'],
  ['Elizabeth dies and the barons arrive','direct',[
    ['elizabeth-tristram-mother','body','Dies and is laid in the shade of a tree.','tristram-birth-forest-tree','gave up the ghost and died'],
    p('elizabeth-birth-helping-gentlewoman','Lays out the queen and wraps the infant against the cold.','lapped the child as well as she might','tristram-birth-forest-tree'),
    p('tristram','Survives and is wrapped by the attendant.','for cold','tristram-birth-forest-tree'),
    g('meliodas-birth-searching-barons','Arrives after the queen and mistakenly believes the missing king destroyed.','there came the barons','tristram-birth-forest-tree'),
  ],'Elizabeth’s actual death must not kill Meliodas, whose fate is merely assumed by these barons. The infant remains alive and vulnerable.'],
]},{book:8,chapter:2,scenes:[
  ['The infant spared by the barons','direct',[
    p('tristram','Is threatened but spared after the attendant intervenes.','would have slain the child',null),
    p('elizabeth-birth-helping-gentlewoman','Persuades most barons to reject killing the heir.','the fair speech of the gentlewoman',null),
    g('meliodas-birth-searching-barons','Divides over the plot and carries the dead queen home.','most part of the barons would not assent thereto','liones-meliodas-royal-household'),
    ['elizabeth-tristram-mother','body','Is carried home for mourning.','liones-meliodas-royal-household','carry home the dead queen'],
  ],'Would have slain is a frustrated plot, not the infant’s death. The plotting minority overlaps the same barons; it is not an extra count of lords. The attendant and child’s transport home is plausible but not separately narrated, so their endpoints remain open.'],
  ['Meliodas freed and Elizabeth buried','summary',[
    p('merlin','Releases Meliodas the morning after Elizabeth’s death.','Merlin delivered King Meliodas',null),
    p('meliodas','Returns home, mourns, has Elizabeth buried and names the baptized child as requested.','let call him Tristram','liones-meliodas-royal-household'),
    ['elizabeth-tristram-mother','body','Is richly interred at the king’s order.','elizabeth-liones-burial','let inter her richly'],
    p('tristram','Is christened and formally named Tristram.','let christen his child','liones-meliodas-royal-household'),
    g('meliodas-return-welcoming-barons','Welcomes the returning king despite the queen’s death.','most part of the barons made great joy','liones-meliodas-royal-household'),
  ],'The childhood retrospect explains Merlin’s activity without asserting a post-confinement escape. The sequence spans rescue, homecoming, burial and baptism; Merlin’s final destination and the burial’s exact site are not supplied. No named officiating priest is invented.'],
  ['The second marriage and the succession plot','summary',[
    p('meliodas','After seven years without a wife marries Howell’s daughter and has further children.','endured seven years without a wife','liones-meliodas-royal-household'),
    p('tristram-stepmother','Marries the king, bears children and plots against the elder heir.','King Howell’s daughter of Brittany','liones-meliodas-royal-household'),
    p('tristram','Is well nurtured through the interval and becomes the intended poisoning victim.','all this time Tristram was nourished well','liones-meliodas-royal-household'),
    g('meliodas-second-marriage-children','Is born to the new queen and king.','anon she had children','liones-meliodas-royal-household'),
  ],'Seven years precedes the second marriage; it does not force an exact age at every later event. Howell is an absent father-in-law. The unnamed new queen is not Elizabeth alive again.'],
  ['The poisoned silver cup','direct',[
    p('tristram-stepmother','Arranges poison in a silver vessel intended for Tristram.','she let poison be put in a piece of silver',null),
    p('tristram','Is in the chamber targeted by the plot.','whereas Tristram and her children were together','liones-children-chamber'),
    g('meliodas-second-marriage-children','Shares the chamber containing the poisoned drink.','her children were together','liones-children-chamber'),
  ],'The passive preparation does not prove the queen personally stands in the children’s chamber or identify an extra poisoner. The poison has not yet been drunk.'],
  ['The queen’s son drinks the poison','direct',[
    ['tristram-stepmother-poisoned-son','body','Mistakes the poison for drink and dies suddenly.','liones-children-chamber','the child brast and was dead'],
    p('tristram-stepmother','Learns of her own son’s death and grieves.','heavy',null),
  ],'The dead son is a member of the earlier children collective, not an additional child beyond it. Tristram does not drink the poison. The king’s failure to understand the treason is a knowledge statement, not proof he witnesses this death.'],
  ['The second cup and Meliodas’ escape','direct',[
    p('tristram-stepmother','Arranges another poison and snatches the cup before her husband drinks.','pulled the piece from him suddenly','liones-second-poison-encounter'),
    p('meliodas','Finds and lifts the poisoned wine but is prevented from drinking.','as he would have drunken thereof','liones-second-poison-encounter'),
  ],'Meliodas is not poisoned or killed. The replacement poisoned vessel is not automatically the identical earlier silver cup.'],
  ['The queen confesses','direct',[
    p('meliodas','Draws his sword and threatens to kill the queen unless she explains.','pulled out his sword','liones-second-poison-encounter'),
    p('tristram-stepmother','Confesses the succession motive under the threat.','she told him why she would have slain Tristram','liones-second-poison-encounter'),
  ],'The confession changes the king’s knowledge. The sword threat does not injure or execute her here, and Tristram is absent from the exchange.'],
  ['The sentence and the fire prepared','direct',[
    p('tristram-stepmother','Is condemned to burning.','she was condemned'),
    g('tristram-stepmother-sentencing-barons','Assents to the sentence.','by the assent of the barons'),
  ],'Condemnation and a prepared fire do not establish a completed execution or name an executioner. The exact judicial site is unstated.'],
  ['Tristram asks his stepmother’s life','direct',[
    p('tristram','Kneels, requests the queen’s life and invokes the king’s promised boon.','Give me the life of thy queen','liones-stepmother-execution-fire'),
    p('meliodas','Reluctantly grants the pardon and orders his son to take her from the fire.','I will that ye have her life','liones-stepmother-execution-fire'),
    p('tristram-stepmother','Stands at the place of intended execution while pardon is secured.','she was at the fire to take her execution','liones-stepmother-execution-fire'),
  ],'The boy’s request averts execution, rather than restoring a burned body. His pardon is voluntary, not proof the poisoning was harmless. The king’s give wording is an authorization to save her, not an object custody transfer of a person.'],
  ['The reprieve and reconciliation','summary',[
    p('tristram','Takes the queen from death and later reconciles the estranged couple before being sent away.','delivered her from the death',null),
    p('tristram-stepmother','Survives the sentence and regains accord with her husband through Tristram.','the king and her accorded','liones-meliodas-royal-household'),
    p('meliodas','First refuses bed and board, then reconciles but will not keep Tristram at court.','would not suffer young Tristram to abide','liones-meliodas-royal-household'),
  ],'These are successive estrangement and reconciliation, not simultaneous permanent separation. Tristram’s next destination is supplied in the following chapter, not guessed here.'],
]},{book:8,chapter:3,scenes:[
  ['Gouvernail and the years in France','summary',[
    p('gouvernail','Is appointed tutor and accompanies the child to France.','his name was Gouvernail','tristram-france-education'),
    p('tristram','Studies language, manners and arms in France for more than seven years.','more than seven years','tristram-france-education'),
  ],'Meliodas’s sending is continuous with the prior decision, but the educational passage ends in France with tutor and pupil. No exact French city or invented teachers are supplied.'],
  ['Tristram returns to his father','direct',[
    p('tristram','Returns home after mastering the language and available instruction.','he came home to his father','liones-meliodas-royal-household'),
    p('meliodas','Receives the son’s homecoming.','King Meliodas, again','liones-meliodas-royal-household'),
  ],'The tutor’s onward attendance is not explicitly repeated. This homecoming is after the years of study, not a second infancy.'],
  ['Music, hunting and hawking','summary',[
    p('tristram','Develops exceptional harping and instrumental skill, hunting practice and hunting terminology.','on harping and on instruments of music',null),
  ],'The narrator’s superlatives and attribution of hunting terms remain source claims. No individually witnessed quarry, hawk or competitor is supplied for cast.'],
  ['The narrator’s account of Tristram’s hunting terms','commentary',[],
    'This social and literary explanation praises Tristram’s hunting terms. Its class hierarchy is narrator commentary, not a new assembly or a verified universal history of hunting.'],
  ['Tristram at nineteen and his stepmother’s gifts','summary',[
    p('tristram','Reaches nineteen, strong and loved, and receives gifts from the reconciled queen.','of the age of nineteen years','cornwall-tristram-youth-setting'),
    p('meliodas','Rejoices in the grown son.','King Meliodas had great joy','cornwall-tristram-youth-setting'),
    p('tristram-stepmother','Loves the stepson who saved her and gives him many gifts.','gave Tristram many great gifts','cornwall-tristram-youth-setting'),
  ],'The source now explicitly says Cornwall after earlier Liones homecoming: preserve the regional shift without fabricated travel or merging the countries. The gifts are unspecified, not automatic ring, sword or land assignments.'],
]},{book:8,chapter:4,scenes:[
  ['Anguish demands Cornwall’s arrears','direct',[
    p('mark','Refuses the seven-year arrears and proposes trial by champions.','King Mark and his barons','tintagil-mark-court'),
    g('mark-truage-counselling-barons','Joins the refusal and challenge proposal.','we will pay him no truage','tintagil-mark-court'),
    g('anguish-cornwall-truage-messengers','Brings Ireland’s demand and receives Cornwall’s answer.','the messenger of Ireland','tintagil-mark-court'),
  ],'The arrival is singular messenger while the return is plural messengers; the delegation remains an uncertain-sized role rather than a fixed new number. Anguish’s dispatch is background to the Cornwall answer, not physical presence there.'],
  ['The refusal reported in Ireland','direct',[
    g('anguish-cornwall-truage-messengers','Returns to Ireland and reports the refusal.','the messengers departed into Ireland','anguish-ireland-royal-court'),
    p('anguish-ireland','Becomes angry at the answer and calls his champion.','King Anguish understood the answer','anguish-ireland-royal-court'),
    p('marhaus','Is summoned as the queen’s brother and a Round Table knight.','he called unto him Sir Marhaus','anguish-ireland-royal-court'),
  ],'Irish Anguish is not automatically Agwisance or the earlier Scottish king Anguish. The queen is an absent relation, not physically attending merely because her brother is named.'],
  ['Anguish commissions Marhaus','direct',[
    p('anguish-ireland','Requests the tribute combat and promises sufficient expenses.','Fair brother, Sir Marhaus','anguish-ireland-royal-court'),
    p('marhaus','Accepts the mission to advance his honour and the claimed right.','I will right gladly go','anguish-ireland-royal-court'),
  ],'The legal right is the speakers’ claim, not an editorial ruling. Brother is an affinity address consistent with his being the queen’s brother, not proof of a new blood relationship.'],
  ['Marhaus sails to Tintagil','summary',[
    p('marhaus','Travels from Ireland and arrives near Tintagil prepared to fight.','arrived up in Cornwall','marhaus-tintagil-offshore-anchorage'),
    p('mark','Learns of the arrival and fears the lack of a willing champion.','King Mark great sorrow','tintagil-mark-court'),
  ],'No named shipmaster or exact retinue is supplied by the preparations. The king knows of the arrival rather than necessarily meeting Marhaus in person.'],
  ['The daily challenge and the search for a champion','summary',[
    p('marhaus','Stays offshore and sends daily demands for tribute or a champion.','Sir Marhaus abode in the sea','marhaus-tintagil-offshore-anchorage'),
    g('cornwall-champion-search-proclaimers','Publicizes a lifelong reward for a defender of Cornwall.','they of Cornwall let make cries',null),
  ],'Repeated messages do not create a new named messenger each day. The proposed reward has no recipient yet and does not itself knight Tristram.'],
  ['The rejected counsel to seek Launcelot','direct',[
    p('mark','Hears opposing advice and agrees not to seek a Round Table champion.','the king and all his barons assented','tintagil-mark-court'),
    g('mark-truage-counselling-barons','Debates and rejects asking Launcelot because of Round Table fellowship.','some of the barons said','tintagil-mark-court'),
  ],'The pro and contra factions are subsets of the same barons, not two extra armies. Launcelot and Arthur remain absent; a possible disguised volunteer is hypothetical.'],
  ['The news reaches Meliodas and Tristram','direct',[
    p('meliodas','Receives news that Mark lacks a champion.','unto King Meliodas',null),
    p('tristram','Hears the report and feels anger and shame at Cornwall’s failure.','When young Tristram heard of this',null),
  ],'The source recently placed the youth in Cornwall yet next sends him into Cornwall: no precise court is forced for this report. Marhaus remains the absent subject of news.'],
]},{book:8,chapter:5,scenes:[
  ['Tristram asks his father’s counsel','direct',[
    p('tristram','Asks how Cornwall might be freed from tribute.','asked him counsel',null),
    p('meliodas','Warns that no local knight can match Marhaus.','I know no knight in this country',null),
  ],'The champion’s reputation is reported. The father and son are conversing together, but the precise regional court remains unresolved.'],
  ['The request for Mark to confer knighthood','direct',[
    p('tristram','Requests permission to seek knighthood from Mark and prepares the journey.','of King Mark will I be made knight',null),
    p('meliodas','Grants leave to follow his courage.','I will well, said King Meliodas',null),
  ],'The narrator already calls him Sir, but the youth explicitly has not yet been knighted. This permission does not confer knighthood or send a force with him.'],
  ['The letters and brachet from France','direct',[
    p('faramon-daughter-messenger','Delivers the princess’s letters and dog to Tristram.','a messenger with letters of love',null),
    p('tristram','Receives the gifts but does not return the princess’s love.','had no joy of her letters',null),
    ['tristram-french-princess-brachet','animal','Is sent as the princess’s gift with the letters.',null,'a little brachet'],
  ],'The princess’s later sorrowful death and the same squire’s future return are anticipatory narration, not her body or a second visit physically present now. Faramon remains absent.'],
  ['Tristram offers to fight for Mark','direct',[
    p('tristram','Offers to fight if knighted, naming Liones and his connection to Meliodas.','my name is Tristram','tintagil-mark-court'),
    p('mark','Questions the young visitor and promises knighthood for the combat.','I shall make you knight','tintagil-mark-court'),
  ],'Mark hears Meliodas married his sister but does not yet receive the explicit statement that this is their son. His later welcome as nephew follows that fuller disclosure. The old kinship is not a new marriage.'],
  ['Tristram knighted and the challenge sent','direct',[
    p('mark','Actually knights Tristram and dispatches a challenge letter.','King Mark made him knight','tintagil-mark-court'),
    p('tristram','Receives the order of knighthood.','as he had made him knight','tintagil-mark-court'),
    p('mark-marhaus-challenge-messenger','Is sent to Marhaus carrying the challenge.','he sent a messenger unto Sir Marhaus',null),
  ],'This is the completed knighting, distinct from the prior promises and from any later Round Table admission. The messenger is not automatically the original Irish embassy.'],
  ['Marhaus requires a royal opponent','direct',[
    p('marhaus','Requires an opponent of royal birth before agreeing to fight.','I will not fight with no knight but he be of blood royal','marhaus-tintagil-offshore-anchorage'),
    p('mark-marhaus-challenge-messenger','Receives the requirement to carry back to Mark.','tell King Mark',null),
    p('mark','Receives the answer and summons Tristram to hear it.','told him what was the answer','tintagil-mark-court'),
    p('tristram','Is summoned and told the demand about birth.','sent for Sir Tristram de Liones','tintagil-mark-court'),
  ],'The cut spans messenger answer and court report, not a four-person meeting at one place. The messenger’s final destination after the completed errand is not stated.'],
  ['Tristram discloses his parentage','direct',[
    p('tristram','Explicitly tells Mark he is the son of Meliodas and Elizabeth.','I am King Meliodas’ son','tintagil-mark-court'),
    p('mark','Recognizes and welcomes his nephew.','ye are welcome fair nephew','tintagil-mark-court'),
  ],'The parentage revelation changes Mark’s knowledge here. Elizabeth’s forest death is recalled, with no present body or revival.'],
  ['Mark equips his nephew','summary',[
    p('mark','Provides the best obtainable horse and armour and sends the full pedigree.','the king let horse Sir Tristram','tintagil-mark-court'),
    p('tristram','Receives the equipment for his first combat.','armed him in the best manner','tintagil-mark-court'),
    ['tristram-mark-marhaus-duel-horse','animal','Is provided by Mark as the new knight’s duel mount.','tintagil-mark-court','let horse Sir Tristram'],
    p('marhaus','Receives the pedigree and welcomes the noble opponent.','Sir Marhaus glad and blithe','marhaus-tintagil-offshore-anchorage'),
  ],'The message travels between distinct locations. No exact armour material, price, horse colour or extra named messenger is invented.'],
  ['The island appointed and Tristram embarks','summary',[
    p('tristram','Embarks with horse and equipment for the agreed island near Marhaus’s ships.','Sir Tristram put into a vessel',null),
    ['tristram-mark-marhaus-duel-horse','animal','Is loaded on the vessel with its rider.',null,'both his horse and he'],
    p('mark','Watches his young nephew depart to defend Cornwall.','King Mark and his barons','tintagil-tristram-embarkation'),
    g('mark-tristram-embarkation-witnesses','Weeps at the youth’s hazardous departure.','neither man nor woman of worship but they wept','tintagil-tristram-embarkation'),
  ],'Marhaus’s assent to the island is reported, not proof he stands at Tristram’s departure quay. No crew number is supplied. The witnesses may overlap the counselling barons.'],
]},{book:8,chapter:6,scenes:[
  ['The island and Marhaus’ six ships','direct',[
    p('tristram','Arrives and sees the opposing knight and six anchored ships.','arrived within the island','tristram-marhaus-duel-island-arrival'),
    p('marhaus','Waits on land beneath the ships’ shadow.','upon the land, there hoved','tristram-marhaus-duel-island-far-shore'),
  ],'Six vessels are actual scenery, not six new shipmaster characters. The island has no given geographic name or modern coordinates.'],
  ['Gouvernail prepares the horse and harness','direct',[
    p('tristram','Orders preparation and mounts fully equipped.','he mounted upon his horse','tristram-marhaus-duel-island-arrival'),
    p('gouvernail','Brings the horse ashore and arranges the harness.','his servant Gouvernail','tristram-marhaus-duel-island-arrival'),
    ['tristram-mark-marhaus-duel-horse','animal','Is brought ashore and mounted for the challenge.','tristram-marhaus-duel-island-arrival','bring his horse to the land'],
  ],'Gouvernail’s current attendance is explicit even though his journey was compressed. Harness arrangement is not a transfer of the horse’s ownership.'],
  ['Marhaus sighted under the ships’ shadow','direct',[
    p('tristram','Asks his tutor where the opponent waits and then sees him.','now I see him well enough','tristram-marhaus-duel-island-arrival'),
    p('gouvernail','Points out the mounted knight with spear and shield.','said Gouvernail','tristram-marhaus-duel-island-arrival'),
    p('marhaus','Waits mounted under the ships’ shadow.','yonder he hoveth','tristram-marhaus-duel-island-far-shore'),
  ],'Visual presence across the shore is not immediate conversation between the opponents. No shift of the six ships is narrated.'],
  ['The farewell and burial instructions','direct',[
    p('tristram','Sends Gouvernail back with conditional burial instructions and vows not to flee.','if that I be slain in this battle','tristram-marhaus-duel-island-arrival'),
    p('gouvernail','Receives the message for the absent Mark.','commanded his servant Gouvernail',null),
  ],'These conditional instructions are not an actual death or burial. Gouvernail is ordered toward the vessel, with the precise final embarkation not yet narrated.'],
  ['Gouvernail ordered away from the island','direct',[
    p('tristram','Orders his attendant to stay clear until a decisive outcome and parts weeping.','either departed from other','tristram-marhaus-duel-island'),
    p('gouvernail','Parts under orders not to approach before the outcome.','come thou not nigh this island',null),
  ],'Departure separates the attendant from the coming single combat. Do not keep him beside the fighters or announce a victory not yet won.'],
]},{book:8,chapter:7,scenes:[
  ['Marhaus urges the new knight to withdraw','direct',[
    p('marhaus','Warns the novice of his experience and advises withdrawal.','return again unto thy vessel','tristram-marhaus-duel-island'),
    p('tristram','Receives the senior knight’s warning.','Young knight, Sir Tristram','tristram-marhaus-duel-island'),
  ],'The boasts of former victories are Marhaus’s account, not additional witnessed fights. Gouvernail has departed from the island encounter.'],
  ['Tristram declares his cause','direct',[
    p('tristram','Refuses withdrawal and declares his cause to free Cornwall from tribute.','deliver the country of Cornwall','tristram-marhaus-duel-island'),
    p('marhaus','Hears the first-day knight’s challenge.','wit thou well, Sir Marhaus','tristram-marhaus-duel-island'),
  ],'This confirms knighthood on the same day in Tristram’s speech, despite compressed preparation. Freedom from tribute is the intended outcome, not an achieved result yet.'],
  ['Marhaus accepts the challenge','direct',[
    p('marhaus','Accepts and says surviving three strokes will bring honour.','stand me three strokes','tristram-marhaus-duel-island'),
    p('tristram','Hears the veteran’s terms.','Fair knight','tristram-marhaus-duel-island'),
  ],'The three-stroke claim does not cap the ensuing combat or predict a third-stroke death. Arthur’s former admission of Marhaus is retrospective.'],
  ['The charge and Tristram’s side wound','direct',[
    p('tristram','Falls in the charge with a serious spear wound in his side and draws his sword.','a great wound in the side','tristram-marhaus-duel-island'),
    p('marhaus','Falls with the opponent after wounding him, then prepares sword combat.','they smote either other down','tristram-marhaus-duel-island'),
    ['tristram-mark-marhaus-duel-horse','animal','Falls with its rider, without a stated death.','tristram-marhaus-duel-island','both horse and all'],
    ['marhaus-tristram-duel-horse','animal','Falls in the mounted collision, with no fatal injury stated.','tristram-marhaus-duel-island','they avoided their horses'],
  ],'The spear wound later proves poisoned, but that knowledge is not disclosed in this cut. Fallen mounts are not confirmed killed.'],
  ['The battle of more than half a day','direct',[
    p('tristram','Exchanges cuts, thrusts and wrestling charges for more than half a day, bleeding heavily.','either were wounded passing sore','tristram-marhaus-duel-island'),
    p('marhaus','Suffers severe wounds through the prolonged sword combat.','blood ran down freshly','tristram-marhaus-duel-island'),
  ],'Neither combatant is declared dead during this prolonged exchange. The ram comparison does not create animal participants.'],
  ['The sword edge left in Marhaus’ wound','direct',[
    p('tristram','Cleaves helm and skull and pulls his sword out after three attempts.','pulled thrice at his sword','tristram-marhaus-duel-island'),
    p('marhaus','Falls to his knees with a sword fragment lodged in his skull, but remains alive.','the edge of Tristram’s sword left in his brain-pan','tristram-marhaus-duel-island'),
  ],'The embedded edge separates from Tristram’s retained sword. The grave head wound is not an immediate death: Marhaus rises and flees next.'],
  ['Marhaus abandons sword and shield and flees','direct',[
    p('marhaus','Rises, throws away sword and shield and escapes to his ships.','ran to his ships and fled his way','marhaus-escape-ships'),
    p('tristram','Retains his own sword and shield as the opponent flees.','Sir Tristram had ever his shield and his sword','tristram-marhaus-duel-island'),
  ],'The weapons Marhaus drops are distinct from Tristram’s own. The ships supply an escape, not a witnessed death aboard or arrival in Ireland yet.'],
  ['Tristram claims the abandoned arms','direct',[
    p('tristram','Challenges the withdrawal and claims the abandoned sword and shield for future use.','thy sword and thy shield shall be mine','tristram-marhaus-duel-island'),
    p('marhaus','Refuses to answer and continues away groaning.','yede his way sore groaning','marhaus-escape-ships'),
  ],'The verbal claim is not a narrated physical retrieval of both objects in this cut. Future display before Arthur is a vow, not the Round Table physically present on this island.'],
]},{book:8,chapter:8,scenes:[
  ['Marhaus returns to Ireland and dies','summary',[
    ['marhaus','body','Returns wounded to Ireland and dies despite surgical examination.','anguish-ireland-royal-court','so he died of Sir Tristram’s sword'],
    g('marhaus-returning-fellowship','Accompanies the wounded champion home.','Sir Marhaus and his fellowship','anguish-ireland-royal-court'),
    p('anguish-ireland','Receives the returning champion for wound examination.','came to the king, his brother','anguish-ireland-royal-court'),
    g('marhaus-head-wound-surgeons','Searches the skull wound but cannot extract the fragment during his life.','for no surgeons','anguish-ireland-royal-court'),
  ],'This is the actual death after the island escape. The fragment is later explicitly extracted after death; inability to remove it here does not erase that later custody. Brother remains an affinity address.'],
  ['The sword fragment retained by the queen','summary',[
    p('anguish-queen','Keeps her dead brother’s sword fragment for hoped-for revenge.','the queen, his sister, kept it',null),
  ],'The unnamed Irish queen is Marhaus’s sister, distinct from Elizabeth and Tristram’s stepmother. The retained fragment is not Tristram’s whole sword and no immediate revenge occurs here.'],
  ['Tristram weakens on the island','direct',[
    p('tristram','Bleeds severely and can barely move after taking cold, sitting on a small hill.','unnethe stir him of his limbs','tristram-marhaus-duel-island-hill'),
  ],'Narration returns to the island after the account of Marhaus’s death. It need not imply the wounded Tristram waited through the entire Irish journey. His immobility is not death.'],
  ['The return to Tintagil','direct',[
    p('gouvernail','Returns with the vessel to collect his wounded lord.','came Gouvernail, his man, with his vessel',null),
    p('tristram','Returns to land, is supported into Tintagil and examined in bed.','laid in his bed','tintagil-tristram-sick-chamber'),
    p('mark','Receives his nephew in his arms and helps him inside.','King Mark took him in his arms','tintagil-tristram-sick-chamber'),
    p('dinas-seneschal','Helps Mark lead the wounded knight to the castle.','Sir Dinas, the seneschal','tintagil-tristram-sick-chamber'),
    g('mark-tristram-returning-procession','Meets the vessel and mourns the injuries.','the king and his barons came with procession','tintagil-tristram-return-quay'),
    g('tristram-tintagil-wound-examiners','Examines the returned knight’s wounds.','was he searched','tintagil-tristram-sick-chamber'),
  ],'The procession and castle treatment span separate locations. Mark’s fear that his nephew might die is not a death report. The passive examination establishes treatment but gives no named surgeon.'],
  ['The poisoned wound resists treatment','summary',[
    p('tristram','Remains gravely ill over a month because the original spear wound was poisoned.','Sir Tristram lay there a month and more','tintagil-tristram-sick-chamber'),
    p('mark','Fears his nephew cannot recover and summons male and female practitioners.','the king let send after all manner of leeches','tintagil-tristram-sick-chamber'),
    g('tristram-tintagil-wound-examiners','Cannot promise the patient’s survival.','none that would behote him the life','tintagil-tristram-sick-chamber'),
  ],'The poisoned spearhead is explicitly attributed to the French book here. The prognosis is uncertainty, not proof of death; the earlier body wound remains the same injury. Summoned practitioners may overlap the initial examiners, not a fixed additional count.'],
  ['The counsel to seek healing in Ireland','direct',[
    p('tristram-wise-healing-adviser','Says the patient must seek help in the country from which the poison came.','a right wise lady','tintagil-tristram-sick-chamber'),
    p('mark','Hears the foreign-healing advice.','unto King Mark','tintagil-tristram-sick-chamber'),
    p('tristram','Receives the advice while still gravely wounded.','to Sir Tristram','tintagil-tristram-sick-chamber'),
    g('mark-truage-counselling-barons','Attends the wise lady’s statement.','to all his barons','tintagil-tristram-sick-chamber'),
  ],'This adviser is not explicitly Isoud, the Irish queen or the stepmother. The advice recommends travel, not an instantaneous cure.'],
  ['Tristram sails with Gouvernail and his harp','summary',[
    p('tristram','Embarks for Ireland with his harp in the provisioned vessel.','Sir Tristram took his harp with him',null),
    p('gouvernail','Accompanies the wounded knight on the healing voyage.','Gouvernail with him',null),
    p('mark','Has the vessel prepared for his nephew’s journey.','he let purvey for Sir Tristram a fair vessel','tintagil-tristram-healing-embarkation'),
  ],'The harp travels with Tristram; it is not transferred to Mark. No horse or named crew is expressly loaded in this departure passage.'],
  ['The harper received at Anguish’s castle','direct',[
    p('tristram','Arrives, plays from his bed and is summoned for examination and a name inquiry.','sat and harped in his bed','anguish-tramtrist-hosting-castle'),
    p('anguish-ireland','Learns of the harper and sends for him.','the king sent for him','anguish-tramtrist-hosting-castle'),
    p('anguish-queen','Is at the castle and hears news of the remarkable musician.','where the king and the queen was','anguish-tramtrist-hosting-castle'),
    g('tramtrist-irish-wound-examiners','Searches the summoned stranger’s wounds.','let search his wounds','anguish-tramtrist-hosting-castle'),
  ],'Arrival by bed and music does not establish recovery already. Gouvernail’s current room is not stated. This unnamed royal castle is not automatically Dublin or a historical mapped fortress.'],
  ['Tramtrist’s account of his wound','direct',[
    p('tristram','Uses the alias Tramtrist and falsely frames his wound as fighting for a lady’s right.','my name is Tramtrist','anguish-tramtrist-hosting-castle'),
    p('anguish-ireland','Offers help and tells the stranger of Marhaus’s death.','said King Anguish','anguish-tramtrist-hosting-castle'),
  ],'The alias hides one existing person; the claimed lady’s quarrel is a cover story, not an additional actual battle. Anguish does not yet know he is hosting Marhaus’s victor.'],
  ['Tristram conceals his part in Marhaus’ death','direct',[
    p('tristram','Feigns sorrow while knowing the circumstances better than his host.','made semblant as he had been sorry','anguish-tramtrist-hosting-castle'),
    p('anguish-ireland','Remains the unwitting recipient of the feigned response.',{from:'Tramtrist’s account of his wound',text:'said King Anguish',reason:'The feigned sympathy directly answers the king’s account with no departure between them.'},'anguish-tramtrist-hosting-castle'),
  ],'The narrator exposes the concealment to the reader while the king remains uninformed. No confession occurs in this reaction.'],
]},{book:8,chapter:9,scenes:[
  ['Tramtrist entrusted to Isoud’s surgery','summary',[
    p('anguish-ireland','Entrusts the patient to his skilled daughter.','the king for great favour','anguish-tramtrist-hosting-castle'),
    p('isoud-fair','Finds the poison and heals the wound.','she healed him within a while','isoud-tramtrist-healing-chamber'),
    p('tristram','Receives the effective cure and falls deeply in love with Isoud.','Tramtrist cast great love','isoud-tramtrist-healing-chamber'),
  ],'This is an actual cure, not merely the king’s offer of help. La Beale Isoud is his daughter, distinct from the unnamed mother who retains the fragment.'],
  ['The harp lessons and Palamides’ courtship','summary',[
    p('tristram','Teaches Isoud the harp and envies Palamides’s courtship.','Tramtrist learned her to harp','anguish-tramtrist-hosting-castle'),
    p('isoud-fair','Develops affection and tells Tristram of Palamides’s wish to convert.','she began to have a great fantasy','anguish-tramtrist-hosting-castle'),
    p('palamides','Visits Isoud daily and offers gifts while cherished by the royal household.','Sir Palamides drew unto La Beale Isoud','anguish-tramtrist-hosting-castle'),
    p('anguish-ireland','Cherishes the visiting Saracen knight.','well cherished with the king','anguish-tramtrist-hosting-castle'),
    p('anguish-queen','Shares the welcome for Palamides.','and the queen','anguish-tramtrist-hosting-castle'),
  ],'The passage spans habitual lessons and courtship, not one simultaneous five-person private meeting. Desire for baptism is not a completed conversion. Rivalry precedes any love potion.'],
  ['The tournament for the Lady of the Laundes','summary',[
    p('anguish-ireland','Announces a tournament with marriage and land to follow the winning result.','King Anguish let cry'),
  ],'The lady is an absent near cousin and advertised prospective bride, not Isoud or Liones established under another title. No physical courtship, winner or wedding occurs in this announcement.'],
  ['Isoud urges Tramtrist to enter','direct',[
    p('isoud-fair','Urges the healed stranger to compete rather than leave the honour to Palamides.','I pray you for to be there','anguish-tramtrist-hosting-castle'),
    p('tristram','Cites his recent grave wound and inexperience as objections.','the first battle that I did','anguish-tramtrist-hosting-castle'),
  ],'His recent danger does not undo the narrated cure or introduce a new wound. Palamides’s anticipated victory is hypothetical.'],
  ['The agreement to compete secretly','direct',[
    p('tristram','Agrees to compete for Isoud if his participation is kept secret.','keep my counsel','anguish-tramtrist-hosting-castle'),
    p('isoud-fair','Agrees to arrange horse and armour for the disguise.','purvey horse and armour for you','anguish-tramtrist-hosting-castle'),
  ],'The equipment is promised here, supplied explicitly later. The agreement does not yet disclose his true name or transfer the advertised bride.'],
  ['Palamides wins the first day','direct',[
    p('palamides','Competes with a black shield and overthrows the named challengers.','Sir Palamides with a black shield','anguish-laundes-tournament-field'),
    ...[['gawaine','Sir Gawaine'],['gaheris','Gaheris'],['agravaine','Agravaine'],['bagdemagus','Bagdemagus'],['kay','Kay'],['dodias-savage','Dodias le Savage'],['sagramore','Sagramore le Desirous'],['gumret-petit','Gumret le Petit'],['griflet','Griflet le Fise de Dieu']].map(([id,q])=>p(id,`Is unhorsed by Palamides on day one under the name ${q}.`,q,'anguish-laundes-tournament-field')),
    g('palamides-first-day-tournament-onlookers','Marvels at the black-shield knight’s success.','all the people had marvel','anguish-laundes-tournament-field'),
  ],'The listed riders survive their falls. Dodias/Dodinas remains an alias decision for the canonical pass, not an automatic new birth. The narrator’s later ten-knight summary does not authorize inventing a tenth name here.'],
  ['Tramtrist pleads his recent wound','direct',[
    p('anguish-ireland','Asks why the stranger is not jousting.','Then came King Anguish unto Tramtrist'),
    p('tristram','Uses recent injury to excuse his absence from competition.','as yet I dare not adventure me'),
  ],'The excuse sustains his secrecy; it does not prove a fresh injury after Isoud’s cure. The exact consultation place is not supplied.'],
  ['Hebes recognizes Tristram and promises secrecy','direct',[
    p('hebes-renoumes','Recognizes Tristram, kneels and promises not to disclose the name.','whose name was Hebes le Renoumes'),
    p('tristram','Hastens to the familiar squire and requests silence.','in no wise to tell his name'),
    p('isoud-fair','Observes the extraordinary courtesy shown to her guest.','All that espied La Beale Isoud'),
  ],'Hebes is explicitly the earlier French princess’s messenger, not an additional new squire. Use canonical alias merging for that prior role key later. Isoud witnesses courtesy but has not yet heard the concealed name.'],
]},{book:8,chapter:10,scenes:[
  ['Hebes asks to be knighted','direct',[
    p('hebes-renoumes','Says he came with Gawaine and asks Tristram to knight him.','of your hands that I may be made knight'),
    p('tristram','Promises to perform the knighting secretly next day in the field.','in the field I shall make you a knight'),
    p('isoud-fair','Suspects her guest is a distinguished man and grows more affectionate.','great suspicion unto Tramtrist'),
  ],'The knighting is promised, not completed yet. Gawaine’s past escort is a report and does not put him in this private conversation.'],
  ['The second morning’s jousts','direct',[
    p('palamides','Returns to the field and unhorses two royal opponents.','Sir Palamides made him ready','anguish-laundes-tournament-field'),
    p('hundred-knights-king','Is overthrown by Palamides on the second morning.','the king with the hundred knights','anguish-laundes-tournament-field'),
    p('scots-king-irish-tournament','Falls as the unqualified King of Scots.','the King of Scots','anguish-laundes-tournament-field'),
  ],'The Scottish title is not automatically Carados or the previous Scottish Anguish without an explicit alias decision. It supplies no hundred knights physically accompanying the other king in this cut.'],
  ['The white knight leaves the privy postern','direct',[
    p('isoud-fair','Equips the disguised entrant and sends him through the private gate.','she let put him out at a privy postern','anguish-castle-privy-postern'),
    p('tristram','Rides into the field in white horse and harness.','so he came into the field','anguish-laundes-tournament-field'),
    ['tristram-isoud-white-tournament-horse','animal','Carries Tristram as the newly provided white mount.','anguish-laundes-tournament-field','in white horse and harness'],
  ],'The bright-angel comparison does not make the disguised knight an apparition. The white mount is distinct from Mark’s earlier duel horse, whose later whereabouts were unstated.'],
  ['Tramtrist unhorses Palamides','direct',[
    p('tristram','Throws Palamides and finds no further willing challengers.','Sir Tristram smote down Sir Palamides','anguish-laundes-tournament-field'),
    p('palamides','Falls in the course against the white knight.','unto the earth','anguish-laundes-tournament-field'),
    p('isoud-fair','Rejoices at the successful course.','La Beale Isoud was passing glad','anguish-laundes-tournament-viewing-place'),
    p('gawaine','Wonders who has overthrown the black-shield knight.','Sir Gawaine and his fellows nine','anguish-laundes-tournament-field'),
    g('gawaine-nine-irish-tournament-fellows','Shares the surprise at Palamides’s defeat.','his fellows nine','anguish-laundes-tournament-field'),
    g('tramtrist-palamides-fall-onlookers','Reacts to the fall with loud cries.','a great noise of people','anguish-laundes-tournament-field'),
  ],'Gawaine’s nine fellows are not assigned an invented complete roster. Their uncertainty preserves the disguise; Isoud knows her own entrant. The viewing place is relative, with no invented grandstand architecture.'],
  ['Hebes knighted in the field','direct',[
    p('tristram','Actually knights Hebes and sends him into competition.','Sir Tristram made Hebes a knight','anguish-laundes-tournament-field'),
    p('hebes-renoumes','Receives knighthood, performs well and remains Tristram’s follower.','did right well that day','anguish-laundes-tournament-field'),
  ],'This completes the earlier promise. Following Tristram does not make Hebes Gouvernail or transfer all of the older tutor’s duties.'],
  ['Tristram follows Palamides from the field','direct',[
    p('palamides','Leaves secretly in shame after his fall.','withdrew him out of the field','irish-tournament-palamides-pursuit'),
    p('tristram','Pursues, overtakes and demands a further trial.','overtook him, and bad him turn','irish-tournament-palamides-pursuit'),
  ],'The pursuit leaves the public field. There is no source support for Isoud or the entire audience following this private confrontation.'],
  ['Palamides defeated by the sword','direct',[
    p('tristram','Strikes Palamides down and demands submission under threat of death.','or else he would slay him','irish-tournament-palamides-pursuit'),
    p('palamides','Falls under the head blow and submits in fear.','he granted all his askings','irish-tournament-palamides-pursuit'),
  ],'The threat is not executed. Palamides remains alive to swear the imposed conditions.'],
  ['The oath to leave Isoud and lay aside armour','direct',[
    p('tristram','Compels the defeated rival to renounce Isoud and war harness for a year and a day.','this twelvemonth and a day','irish-tournament-palamides-pursuit'),
    p('palamides','Swears under the threat of death and expresses shame.','he sware as Sir Tristram had commanded','irish-tournament-palamides-pursuit'),
  ],'This is a coerced promise, not an elapsed year or a present conversion. Isoud is an absent subject, not consenting in this exchange.'],
  ['Palamides casts away his harness','direct',[
    p('palamides','Cuts off and discards his armour in anger.','threw them away','irish-tournament-palamides-pursuit'),
    p('tristram','Remains at the submission until turning back next.',{from:'The oath to leave Isoud and lay aside armour',text:'he sware as Sir Tristram had commanded',reason:'The immediate removal carries out the condition before the next cut narrates Tristram’s return.'},'irish-tournament-palamides-pursuit'),
  ],'Discarded harness is not transferred to Tristram or magically removed from Palamides’s future history. No final destination for the pieces is supplied.'],
  ['The maiden seeking Launcelot','direct',[
    p('tristram','Meets the seeker on his return and denies being Launcelot.','I am not Sir Launcelot','tramtrist-return-maiden-meeting'),
    p('launcelot-seeking-irish-tournament-maiden','Mistakes the victor’s prowess for Launcelot’s and asks his identity.','a damosel that asked after Sir Launcelot','tramtrist-return-maiden-meeting'),
  ],'Launcelot and his winning of Dolorous Guard are reported, not physically present here. The ten-knight summary is retained without rewriting the earlier named list.'],
  ['The maiden sees he is not Launcelot','direct',[
    p('tristram','Raises his visor for the stranger’s inspection.','put up thy visor','tramtrist-return-maiden-meeting'),
    p('launcelot-seeking-irish-tournament-maiden','Recognizes he is not Launcelot and leaves.','she took her leave, and departed',null),
  ],'Recognizing a different face is not learning Tristram’s true name, which remains concealed from her.'],
  ['The victor returns to Isoud','summary',[
    p('tristram','Returns privately through the postern and receives Isoud’s thanks.','rode privily unto the postern','anguish-castle-privy-postern'),
    p('isoud-fair','Welcomes the successful entrant at the private gate.','where kept him La Beale Isoud','anguish-castle-privy-postern'),
    p('anguish-ireland','Learns Tramtrist was the victor and increases his esteem.','the king and the queen understood','anguish-tramtrist-hosting-castle'),
    p('anguish-queen','Shares the new knowledge of the guest’s tournament success.','it was Tramtrist that smote down Sir Palamides','anguish-tramtrist-hosting-castle'),
  ],'Court knowledge now includes the tournament feat, not the hidden Marhaus killing. The advertised Lady of the Laundes marriage is not performed or assigned to Tristram in this conclusion.'],
]},{book:8,chapter:11,scenes:[
  ['The bath prepared for Tramtrist','direct',[
    p('tristram','Bathes under the royal household’s care.','when he was in his bayne','tramtrist-bath-chamber'),
    p('anguish-queen','Prepares the bath and walks in the chamber with her daughter.','the queen and La Beale Isoud made a bayne','tramtrist-bath-chamber'),
    p('isoud-fair','Shares the bath preparations and attends her mother.','Isoud, her daughter','tramtrist-bath-chamber'),
    p('gouvernail','Attends his lord during the bath.','Gouvernail and Hebes attended','tramtrist-bath-chamber'),
    p('hebes-renoumes','Serves the bathing knight with Gouvernail.','upon Tramtrist','tramtrist-bath-chamber'),
  ],'All five are explicitly present. The passage’s prior long welcome is summary background, not a separate arrival of the king into this chamber.'],
  ['The queen notices the broken sword edge','direct',[
    p('anguish-queen','Draws the sword from the bed and notices the missing edge.','the queen drew out his sword','tramtrist-bath-chamber'),
    p('isoud-fair','Examines the fine sword with her mother.','both they thought it a passing fair sword','tramtrist-bath-chamber'),
    p('tristram','Remains in the bath as the queen examines his sword.',{from:'The bath prepared for Tramtrist',text:'when he was in his bayne',reason:'The inspection occurs therewhiles in the same chamber, before any interruption or movement by the bather.'},'tramtrist-bath-chamber'),
    p('gouvernail','Continues attending the bath during the discovery.',{from:'The bath prepared for Tramtrist',text:'Gouvernail and Hebes attended',reason:'The sword examination explicitly interrupts the ongoing attendance; no departure is given.'},'tramtrist-bath-chamber'),
    p('hebes-renoumes','Stays at hand while the queen studies the blade.',{from:'The bath prepared for Tramtrist',text:'Gouvernail and Hebes attended',reason:'The same uninterrupted attendance later enables his immediate intervention at the bath.'},'tramtrist-bath-chamber'),
  ],'The missing piece is in the blade edge within a foot and a half of the point, not a completely broken sword or a fresh break during bathing. Memory begins the identification before the physical fit test.'],
  ['Isoud learns who fought Marhaus','direct',[
    p('anguish-queen','Identifies the guest to her daughter as Marhaus’s killer.','this is the same traitor knight','tramtrist-bath-chamber'),
    p('isoud-fair','Is distressed at the accusation against the man she loves and fears her mother.','she was passing sore abashed','tramtrist-bath-chamber'),
    p('tristram','Still bathes while the accusation is made.',{from:'The queen notices the broken sword edge',text:'the queen drew out his sword',reason:'The same room confrontation continues before the mother goes to fetch the fragment.'},'tramtrist-bath-chamber'),
    p('gouvernail','Remains attendant during the mother’s accusation.',{from:'The queen notices the broken sword edge',text:'the queen drew out his sword',reason:'No dispersal occurs in the continuous inspection and accusation beside the bath.'},'tramtrist-bath-chamber'),
    p('hebes-renoumes','Remains close during the accusation against his lord.',{from:'The queen notices the broken sword edge',text:'the queen drew out his sword',reason:'The scene continues without dismissal before the later attack he stops.'},'tramtrist-bath-chamber'),
  ],'Isoud learns the Marhaus connection here; her prior healing did not already imply that knowledge. Traitor is the queen’s judgment of the lawful-combat opponent, not an editorial verdict.'],
  ['The fragment fetched from the coffer','direct',[
    p('anguish-queen','Fetches the retained fragment from her chamber and returns to the sword.','ran with that piece of iron to the sword','tramtrist-bath-chamber'),
    ...[['tristram','Continues his bath while the queen fetches her evidence.'],['isoud-fair','Stays in the bath chamber after hearing the accusation.'],['gouvernail','Keeps attending the bath during the queen’s brief errand.'],['hebes-renoumes','Stays near his lord while the fragment is fetched.']].map(([id,state])=>p(id,state,{from:'Isoud learns who fought Marhaus',text:'this is the same traitor knight',reason:'Only the queen leaves and returns; the ongoing bath and its established attendants are not dispersed.'},'tramtrist-bath-chamber')),
  ],'The fragment was explicitly removed after Marhaus died, resolving the prior surgeons’ inability during his life. Her outward journey to her coffer and return are actual, with no movement by the others stated.'],
  ['The fragment fits the blade','direct',[
    p('anguish-queen','Matches the retained fragment exactly to the damaged sword.','she put that piece of steel and iron unto the sword','tramtrist-bath-chamber'),
    ...[['tristram','Remains bathing as the identifying fragment is tested.'],['isoud-fair','Witnesses her mother’s confirming test beside the bath.'],['gouvernail','Continues serving his lord during the test.'],['hebes-renoumes','Remains close enough to stop the imminent attack.']].map(([id,state])=>p(id,state,{from:'The fragment fetched from the coffer',text:'ran with that piece of iron to the sword',reason:'The queen’s return leads directly to the fit test and attack, without a new dispersal of the bath attendants.'},'tramtrist-bath-chamber')),
  ],'The fit confirms the weapon’s identification; it does not repair the sword or transfer the fragment back to Tristram. The established bath company continues silently through this short test.'],
  ['Hebes stops the attack at the bath','direct',[
    p('anguish-queen','Charges at the bathing guest with his own sword but is restrained.','the queen gripped that sword','tramtrist-bath-chamber'),
    p('tristram','Is threatened while sitting in the bath and escapes the intended thrust.','where he sat in his bayne','tramtrist-bath-chamber'),
    p('hebes-renoumes','Seizes the queen and takes the sword from her.','pulled the sword from her','tramtrist-bath-chamber'),
    p('isoud-fair','Remains in the bath chamber during her mother’s prevented assault.',{from:'The fragment fits the blade',text:'she put that piece of steel and iron unto the sword',reason:'The attack immediately follows the test in the same room; no departure by the daughter is narrated.'},'tramtrist-bath-chamber'),
    p('gouvernail','Is still attending the bather while Hebes intervenes.',{from:'The fragment fits the blade',text:'she put that piece of steel and iron unto the sword',reason:'His established attendance continues without dismissal through the attack beside the bath.'},'tramtrist-bath-chamber'),
  ],'Had rived and else had thrust describe a prevented injury, not an actual new wound. The sword passes to Hebes’s control; the text does not name an intervening weapon or cast Isoud as attacker.'],
  ['The queen accuses Tramtrist before Anguish','direct',[
    p('anguish-queen','Runs to her husband, kneels and identifies their guest as her brother’s killer.','she ran to the King Anguish','anguish-tramtrist-royal-audience'),
    p('anguish-ireland','Grieves at the disclosure but orders his wife to leave the matter to him.','let me deal with him','anguish-tramtrist-royal-audience'),
  ],'The king learns the Marhaus identity now, later than mother and daughter. Tramtrist is absent from this accusation and is not killed by the king’s grief.'],
  ['Anguish offers conditional safe departure','direct',[
    p('anguish-ireland','Finds the guest armed to leave and offers safety for a truthful identity account.','depart from this court in safety','tramtrist-departure-chamber'),
    p('tristram','Has moved to his chamber and armed to mount when the king arrives.','all ready armed to mount','tramtrist-departure-chamber'),
  ],'The text compresses the king’s visit to the bathing room and finding the guest already in his own chamber. No mounted escape or new fight has occurred; the offer is conditional until Tristram answers.'],
]},{book:8,chapter:12,scenes:[
  ['Tristram reveals his name and parentage to Anguish','direct',[
    p('tristram','Confesses his name, parentage, alias and victory in the tribute duel.','I turned my name and let me call Tramtrist','tramtrist-departure-chamber'),
    p('anguish-ireland','Hears the true account under his safe-departure offer.','said Tristram unto the king','tramtrist-departure-chamber'),
  ],'The confession corrects the earlier lady’s-right cover story. Marhaus left the island alive, consistently with his later death in Ireland. No childhood participants or dead mother are physically brought into this conversation.'],
  ['Anguish acknowledges the duel’s cause','direct',[
    p('anguish-ireland','Acknowledges the knightly cause but says local loyalties prevent continued protection.','ye did as a knight should','tramtrist-departure-chamber'),
    p('tristram','Receives the king’s explanation for requiring departure.','I may not maintain you in this country','tramtrist-departure-chamber'),
  ],'The barons, wife and her kin are cited as interests, not a witnessed hostile assembly in this chamber. Anguish does not revoke the promised safe departure or condemn Tristram to death.'],
  ['The promise of future service','direct',[
    p('tristram','Promises future service and fidelity to Isoud and asks leave to say farewell.','your daughter’s servant and knight','tramtrist-departure-chamber'),
    p('anguish-ireland','Permits the requested farewells.','I will well, said the king','tramtrist-departure-chamber'),
  ],'Future help in England is a promise, not a current service event. The in-right-and-wrong pledge is retained as his words, not an editorial endorsement or present marriage.'],
  ['The private farewell to Isoud','direct',[
    p('tristram','Tells Isoud his actual name and origin and promises lifelong knighthood in her service.','my name is Sir Tristram de Liones','isoud-tristram-farewell'),
    p('isoud-fair','Grieves his departure and expresses her affection.','she wept heartily','isoud-tristram-farewell'),
  ],'Isoud previously learned the Marhaus connection; this farewell now supplies the full name and explanation of the alias. The healing adviser and Meliodas are absent subjects of the recollection.'],
  ['Isoud’s seven-year promise and the exchanged rings','direct',[
    p('isoud-fair','Promises no marriage without his assent for seven years and exchanges rings.','I shall not be married this seven years','isoud-tristram-farewell'),
    p('tristram','Gives Isoud a ring, receives another and leaves her lamenting.','he departed from her',null),
  ],'The rings are reciprocal gifts, not Liones’s unrelated changing ring. The seven-year restriction is a future promise, not proof seven years elapse or that they are betrothed to each other by a performed marriage.'],
  ['The public offer to answer any grievance','direct',[
    p('tristram','Offers redress or personal combat before departing.','openly he said among them all','anguish-irish-farewell-court'),
    g('anguish-tristram-farewell-barons','Hears the challenge but makes no complaint, including the queen’s and Marhaus’s kin.','all they stood still','anguish-irish-farewell-court'),
  ],'Silence does not prove reconciliation or consent by every absent relative. No combat actually follows this public offer. The kin are subsets of the assembled court, not a second additional army.'],
]},{book:8,chapter:13,scenes:[
  ['Tristram returns to Tintagil','summary',[
    p('tristram','Sails to Tintagil healed of his former wounds.','arrived up at Tintagil','tintagil-tristram-return'),
    p('mark','Receives news of the healed nephew and rejoices.','King Mark passing glad','tintagil-mark-court'),
    g('mark-truage-counselling-barons','Shares the welcome news of his recovery.','so were all the barons','tintagil-mark-court'),
  ],'Mark whole in prosperity concerns the king’s condition; the explicit wound recovery belongs to Tristram. The voyage does not name an accompanying tutor or crew.'],
  ['Meliodas and his queen give lands and goods','direct',[
    p('tristram','Visits his father and receives substantial property and goods.','lands and goods to Sir Tristram','liones-meliodas-royal-household'),
    p('meliodas','Welcomes his son and grants lands and goods.','largely King Meliodas','liones-meliodas-royal-household'),
    p('tristram-stepmother','Shares the welcome and property gifts.','his queen departed','liones-meliodas-royal-household'),
  ],'This is the surviving reconciled stepmother, not Elizabeth. The paternal household’s country is inherited from its identity, while no named estate boundaries or exact gift inventory is supplied.'],
  ['The return to Mark’s court and the rival love','summary',[
    p('tristram','Returns by his father’s permission and loves Segwarides’s wife.','returned again unto the court of King Mark','tintagil-mark-court'),
    p('mark','Becomes jealous over the same lady.','King Mark understood that and was jealous','tintagil-mark-court'),
    p('segwarides-wife','Loves Tristram in return while married to Segwarides.','this lady loved Sir Tristram','tintagil-mark-court'),
  ],'The wife is an unnamed new woman, not Isoud or Liones. Segwarides is her absent husband, not necessarily present in every court episode. The narrator calls him an earl without assigning an invented earldom.'],
  ['The invitation from Segwarides’ wife','direct',[
    p('segwarides-wife-dwarf-messenger','Carries the lady’s invitation and receives the promised answer before leaving.','this answer the dwarf departed',null),
    p('tristram','Agrees to the night meeting and armed approach.','I will not fail but I will be with her','tintagil-tristram-message-reception'),
  ],'The messenger is distinct from Gareth’s attendant absent an explicit link. The lady’s initial sending is background to the delivered message; she is not physically beside Tristram. The warning’s lover wording is retained without inventing another suitor.'],
  ['Mark forces the dwarf to reveal the message','direct',[
    p('mark','Forces the messenger to disclose the secret and threatens death for reporting their interview.','made the dwarf by force to tell him all','tintagil-mark-secret-interview'),
    p('segwarides-wife-dwarf-messenger','Discloses under coercion and is dismissed under threat.','the dwarf departed from the king',null),
  ],'This changes Mark’s knowledge of the planned meeting. The attendant’s coerced disclosure is not a willing betrayal or his execution.'],
  ['Mark and his two knights wait in ambush','direct',[
    p('mark','Arms and rides ahead to ambush Tristram.','rode afore for to abide by the way','mark-tristram-night-ambush-road'),
    g('mark-two-ambush-counsellors','Accompanies the king as two armed confidants.','two knights of his council','mark-tristram-night-ambush-road'),
  ],'Tristram is the intended target and has not reached the ambush in this cut. The two counsellors are not automatically Kay, Andret or other named court knights.'],
  ['The three spears and Tristram’s breast wound','direct',[
    p('tristram','Rides into the attack and sustains a serious breast wound from Mark.','hurt Sir Tristram on the breast right sore','mark-tristram-night-ambush-road'),
    p('mark','Strikes his nephew suddenly with the two knights.','King Mark came hurtling upon him','mark-tristram-night-ambush-road'),
    g('mark-two-ambush-counsellors','Joins the simultaneous three-spear attack.','all three smote him','mark-tristram-night-ambush-road'),
  ],'The three attackers are Mark plus two, not three additional knights. Tristram’s prior Irish wound was healed; this is a new injury. He does not recognize Mark, as the later explicit statement confirms.'],
  ['Tristram unhorses the three attackers','direct',[
    p('tristram','Throws the king and each accomplice before continuing.','smote his uncle, King Mark','mark-tristram-night-ambush-road'),
    p('mark','Lies bruised and swooning for a long interval.','lay still in a swoon','mark-tristram-night-ambush-road'),
    g('mark-two-ambush-counsellors','Falls motionless under the counterattack.','smote them to the cold earth, that they lay still','mark-tristram-night-ambush-road'),
  ],'Mark’s swoon is not death. The other knights’ motionlessness does not establish fatality. The narrator identifies the uncle without giving Tristram that knowledge.'],
  ['The wounded knight reaches the postern','direct',[
    p('tristram','Rides on with the breast wound and reaches the waiting lady.','rode forth sore wounded','segwarides-house-postern'),
    p('segwarides-wife','Waits at the postern for the promised visitor.','found her abiding him at a postern','segwarides-house-postern'),
  ],'The wounded arrival does not cure him or carry his three fallen opponents into the house.'],
]},{book:8,chapter:14,scenes:[
  ['The supper and the lovers’ bed','direct',[
    p('segwarides-wife','Welcomes, embraces and disarms Tristram, then shares supper and bed.','went to bed with great joy','segwarides-house-bedchamber'),
    p('tristram','Ignores the fresh wound during intimacy and bleeds through the bedding.','bled both the over sheet and the nether','segwarides-house-bedchamber'),
    ['tristram-segwarides-affair-horse','animal','Is put up for the visitor’s stay.','segwarides-house-horse-lodging','put up his horse in the best wise'],
  ],'The mount’s origin since the Irish journey is unstated; it is not automatically the white tournament horse or Mark’s earlier island mount. Bedding blood is from the known breast wound, not a newly inflicted injury. The lovers’ intimacy is actual.'],
  ['The warning of Segwarides’ return','direct',[
    p('segwarides-house-return-warning-messenger','Arrives ahead to warn that the husband is near.','there came one afore','segwarides-house-bedchamber'),
    p('segwarides-wife','Rouses the visitor at the warning.','she made Sir Tristram to arise','segwarides-house-bedchamber'),
    p('tristram','Arms, takes his horse and departs.','so departed',null),
  ],'The husband is still approaching within a bowshot, not inside the room. No identity or gender is supplied for the warning messenger.'],
  ['The bloodied bed discovered','direct',[
    p('segwarides','Returns, inspects the disturbed bloody bed and accuses his wife.','there had lain a wounded knight','segwarides-house-bedchamber'),
    p('segwarides-wife','Faces the husband’s accusation after Tristram leaves.','why hast thou betrayed me','segwarides-house-bedchamber'),
  ],'Tristram’s former presence is inferred from physical evidence, not a present confrontation in the bedroom. The husband has not yet learned the name.'],
  ['The wife discloses Tristram under threat','direct',[
    p('segwarides','Threatens his wife with a drawn sword and demands the name and route.','he swang out a sword','segwarides-house-bedchamber'),
    p('segwarides-wife','Names the visitor and his departure under fear of being killed.','Anon for dread she said','segwarides-house-bedchamber'),
  ],'The disclosure is coerced. The threatened killing does not take place, and Tristram is already away less than half a mile.'],
  ['Segwarides pursues towards Tintagil','direct',[
    p('segwarides','Arms and rides after the visitor.','rode after Sir Tristram','segwarides-tristram-tintagil-pursuit-road'),
    p('tristram','Rides directly toward Tintagil ahead of the pursuer.','rode straightway unto Tintagil','segwarides-tristram-tintagil-pursuit-road'),
  ],'The departing husband does not take his wife with him. Their relative positions precede the actual overtaking next.'],
  ['The challenge on the road','direct',[
    p('segwarides','Overtakes, breaks a spear on Tristram and presses a sword attack.','a spear that it all to brast','segwarides-tristram-tintagil-pursuit-road'),
    p('tristram','Turns and initially forbears because he acknowledges his wrong.','for the wrongs that I have done you','segwarides-tristram-tintagil-pursuit-road'),
  ],'The spear breaks, with no new penetration or wound explicitly supplied for Tristram. His acknowledgement concerns the affair; the life-or-death threat is not an achieved fatality.'],
  ['Segwarides wounded and left swooning','direct',[
    p('tristram','Draws his sword, strikes across the opponent’s waist and rides away.','Sir Tristram departed and left him there',null),
    p('segwarides','Falls wounded into a swoon.','fell to the earth in a swoon','segwarides-tristram-tintagil-pursuit-road'),
  ],'The sword blow is severe but not fatal; subsequent rescue and recovery are explicit. No severed body or dead mount is stated.'],
  ['Tristram lodges secretly','direct',[
    p('tristram','Takes secret lodging in Tintagil to conceal his injury.','took his lodging secretly','tintagil-tristram-secret-sick-lodging'),
  ],'The secrecy concerns his wound and night excursion, not a new name or a new court appearance. The precise host is unstated.'],
  ['Segwarides carried home and recovers','summary',[
    p('segwarides','Is found wounded, carried home on his shield and eventually recovers.','at the last he recovered','segwarides-house-recovery-chamber'),
    g('segwarides-rescuing-men','Finds the wounded lord and brings him home.','Sir Segwarides’ men rode after','segwarides-house-recovery-chamber'),
  ],'The long recovery rules out interpreting his earlier swoon as death. Carrying on the shield is a rescue, not a funeral procession.'],
  ['Mark hides the ambush and feigns friendship','direct',[
    p('mark','Visits the sick nephew with fair words while concealing his ambush and lasting hatred.','came to Sir Tristram, to comfort him','tintagil-tristram-secret-sick-lodging'),
    p('tristram','Receives the apparent comfort without knowing Mark was his night attacker.','he knew not that King Mark had met with him','tintagil-tristram-secret-sick-lodging'),
  ],'Reader knowledge of the ambush must remain distinct from Tristram’s ignorance. Mark’s long-term hatred is narrated explicitly despite the outward comfort.'],
  ['The grievance passes into silence','summary',[
    p('segwarides','Lets the affair pass without further challenge through fear of prowess and royal kinship.','he let it overslip',null),
  ],'The general forgiven-and-forgotten phrase does not erase the preceding explicit lasting hatred in Mark. No fresh meeting or sincere reconciliation is witnessed in this closing reflection.'],
]},{book:8,chapter:15,scenes:[
  ['Bleoberis asks Mark a boon','direct',[
    p('bleoberis','Arrives and asks an unspecified boon before naming the request.','Bleoberis came unto the court','tintagil-mark-court'),
    p('mark','Grants the request because of the visitor’s reputation and fellowship.','granted him his whole asking','tintagil-mark-court'),
  ],'Blamore and Launcelot are absent relations in the introduction, not attending the boon request. The boon’s content is still unstated.'],
  ['Segwarides’ wife chosen and carried away','direct',[
    p('bleoberis','Selects Segwarides’s wife and takes her away behind his squire.','took her by the hand',null),
    p('segwarides-wife','Is chosen and carried from the court.','did choose Sir Segwarides’ wife',null),
    p('bleoberis-abduction-squire','Carries the selected lady behind him on horseback.','set her behind his squire',null),
    p('mark','Permits the choice under his earlier boon.','now choose at your adventure','tintagil-mark-court'),
  ],'Mark’s permission does not itself establish the woman’s consent. Her own choice is supplied in the later confrontation; do not import it back into this removal. No horse colour or additional escort is named.'],
  ['The husband rides after Bleoberis','direct',[
    p('segwarides','Hears of the removal, arms and rides to rescue his wife.','rode after that knight',null),
    p('mark','Is angry that the lady has been taken.','King Mark and all the court was wroth','tintagil-mark-court'),
    g('segwarides-wife-removal-court-ladies','Knows the lady and Tristram love each other.','certain ladies that knew','tintagil-mark-court'),
    g('segwarides-wife-removal-angry-court','Shares the court’s anger at the departure.','all the court was wroth','tintagil-mark-court'),
  ],'The husband’s departure and court reaction are distinct locations. The court and knowledgeable ladies overlap; no additive fixed census is implied. The departed lady is the absent subject of anger.'],
  ['Tristram challenged for not following','direct',[
    p('segwarides-wife-rebuking-court-lady','Rebukes Tristram as cowardly for not opposing the removal.','one lady that rebuked Sir Tristram','tintagil-mark-court'),
    p('tristram','Receives the public reproach while the husband pursues.','called him coward knight','tintagil-mark-court'),
  ],'The rebuking lady overlaps the knowledgeable court ladies; her accusation is an opinion, not an objective prowess downgrade.'],
  ['Tristram defers to the husband’s claim','direct',[
    p('tristram','Says the husband should act first and he may intervene if that effort fails.','if so be Sir Segwarides speed not well','tintagil-mark-court'),
    p('segwarides-wife-rebuking-court-lady','Hears the knight’s defence of his restraint.','Fair lady','tintagil-mark-court'),
  ],'His present-here wording recalls the husband’s opportunity at court, despite the narrated pursuit already begun. Do not move Segwarides back from the road into this reply.'],
  ['The report of Segwarides’ defeat','direct',[
    p('segwarides-defeat-reporting-squire','Arrives and reports his lord gravely wounded by Bleoberis.','one of Sir Segwarides’ squires','tintagil-mark-court'),
    p('mark','Grieves at the report.','King Mark heavy thereof','tintagil-mark-court'),
    g('segwarides-wife-removal-angry-court','Shares the grief at the news.','all the court','tintagil-mark-court'),
    p('tristram','Hears the report that will prompt his departure.','told in the court','tintagil-mark-court'),
  ],'The next cut explicitly says Tristram hears this report in the same court. Point of death is a reported grave injury, not a confirmed death; neither Bleoberis nor the wounded lord is physically there.'],
  ['Tristram and Gouvernail set out','direct',[
    p('tristram','Arms and mounts in shame at the reported defeat.','soon armed and on horseback',null),
    p('gouvernail','Travels as attendant carrying the shield and spear.','bare his shield and spear',null),
  ],'The carried arms are entrusted to the servant, not new personal ownership. No exact road destination or replacement horse origin is supplied at departure.'],
  ['Andret reports his encounter','direct',[
    p('tristram','Meets his cousin and offers to avenge the reported beating.','he asked him what tidings','tristram-andret-pursuit-road'),
    p('andret','Reports being wounded by one of two Arthurian knights after Mark’s command.','said Sir Andret','tristram-andret-pursuit-road'),
    p('gouvernail','Continues carrying the knight’s equipment during the ride.',{from:'Tristram and Gouvernail set out',text:'bare his shield and spear',reason:'The road encounter follows their shared departure without any dismissal or separate route.'},'tristram-andret-pursuit-road'),
  ],'Andret is physically wounded according to his current testimony, but the attack itself is an offstage report. Mark and the two sought knights are absent from this exchange.'],
  ['The pursuit of Sagramore and Dodinas','direct',[
    p('andret','Rides on toward Cornwall after the exchange.','Sir Andret rode into Cornwall',null),
    p('tristram','Follows the two newly named Arthurian knights.','Sir Tristram rode after the two knights',null),
    p('gouvernail','Continues with the pursuing master and his arms.',{from:'Andret reports his encounter',text:'he asked him what tidings',reason:'The pursuit directly continues the same accompanied ride; no separation is stated.'},null),
  ],'Sagramore and Dodinas are named as the pursuit’s targets, not yet physically confronted. These labels must not automatically merge the unrelated defeated Segwarides pursuit into the same fight.'],
]},{book:8,chapter:16,scenes:[
  ['Gouvernail counsels against the encounter','direct',[
    p('tristram','Sees the two knights and insists on trying them for honour.','Sir Tristram saw them afore him','tristram-sagramore-dodinas-road'),
    p('gouvernail','Advises his master not to engage the proven Arthurian pair.','I would counsel you not to have ado','tristram-sagramore-dodinas-road'),
    p('sagramore','Rides ahead in the visibly sighted pair.','two likely knights','tristram-sagramore-dodinas-road'),
    p('dodinas-savage','Travels with Sagramore as the second sighted knight.','two proved knights of Arthur’s court','tristram-sagramore-dodinas-road'),
  ],'The pair’s names were supplied in the preceding pursuit. They are visually present, not merely mentioned; the attendant’s advice does not bind Tristram.'],
  ['The challenge over Cornish knighthood','direct',[
    p('tristram','Challenges both riders over the beating of his cousin.','one knight of Cornwall shall beat you both','tristram-sagramore-dodinas-road'),
    p('sagramore','Mocks Cornish prowess and admits the earlier encounter.','said Sir Sagramore','tristram-sagramore-dodinas-road'),
    p('dodinas-savage','Hears the challenge addressed to both companions.','Fair lords','tristram-sagramore-dodinas-road'),
    p('gouvernail','Remains with his master at the approached pair.',{from:'Gouvernail counsels against the encounter',text:'Do as ye list, said Gouvernail',reason:'The challenge immediately follows their shared approach with no separation or dismissal.'},'tristram-sagramore-dodinas-road'),
  ],'Sagramore’s generalization is mockery, not a factual trait of all Cornish knights. Andret’s earlier beating is a report, not his presence here.'],
  ['Dodinas unhorsed','direct',[
    p('dodinas-savage','Breaks his spear and is thrown over his horse’s croup, nearly breaking his neck.','nigh he had broken his neck','tristram-sagramore-dodinas-road'),
    p('tristram','Unhorses the first challenger with a stronger course.','Sir Tristram smote him','tristram-sagramore-dodinas-road'),
    ...[['sagramore','Watches his companion’s course before taking his own.'],['gouvernail','Attends during his master’s first course.']].map(([id,state])=>p(id,state,{from:'The challenge over Cornish knighthood',text:'one knight of Cornwall shall beat you both',reason:'The sequential courses continue the same roadside challenge without any departure by companion or attendant.'},'tristram-sagramore-dodinas-road')),
  ],'Near neck breaking is not an actual broken neck or death. The waiting companion’s reaction is explicit at the next onset.'],
  ['Sagramore thrown and his thigh broken','direct',[
    p('sagramore','Falls with his horse and actually breaks his thigh.','in the falling he brake his thigh','tristram-sagramore-dodinas-road'),
    p('tristram','Throws the second challenger horse and man.','Sir Tristram smote Sir Sagramore','tristram-sagramore-dodinas-road'),
    ...[['dodinas-savage','Remains after his own heavy fall.'],['gouvernail','Witnesses the second course beside the roadside encounter.']].map(([id,state])=>p(id,state,{from:'Dodinas unhorsed',text:'Sir Tristram smote him',reason:'The second course immediately follows the first in the same encounter; no rescue or departure is inserted.'},'tristram-sagramore-dodinas-road')),
  ],'Unlike the previous almost-broken neck, this thigh fracture is explicit. The horse falls but is not declared dead.'],
  ['The Cornish knight’s rebuke','direct',[
    p('tristram','Rebukes both defeated knights for disparaging Cornwall.','Fair knights, will ye any more','tristram-sagramore-dodinas-road'),
    p('sagramore','Receives the rebuke while suffering a broken thigh.','it is to you shame','tristram-sagramore-dodinas-road'),
    p('dodinas-savage','Hears the same rebuke after his fall.','match you','tristram-sagramore-dodinas-road'),
    p('gouvernail','Remains beside the concluded courses.',{from:'Sagramore thrown and his thigh broken',text:'in the falling he brake his thigh',reason:'The master’s immediate address ends the same accompanied encounter, with no departure by the attendant.'},'tristram-sagramore-dodinas-road'),
  ],'The speech does not heal either fallen opponent. The insult is answered by these particular courses, not a new national prowess statistic.'],
  ['Tristram names himself','direct',[
    p('sagramore','Acknowledges the lesson and asks the victor’s true name.','tell us your right name','tristram-sagramore-dodinas-road'),
    p('tristram','Gives his name, parentage and kinship to Mark.','my name is Sir Tristram de Liones','tristram-sagramore-dodinas-road'),
    p('dodinas-savage','Receives the identity disclosure addressed to the pair.','ye shall know and understand','tristram-sagramore-dodinas-road'),
    p('gouvernail','Continues attending his lord during the disclosure.',{from:'The Cornish knight’s rebuke',text:'Fair knights, will ye any more',reason:'The name exchange directly answers the roadside rebuke; the attendant’s continuous presence has no narrated break.'},'tristram-sagramore-dodinas-road'),
  ],'The two opponents learn the identity now, rather than already knowing it through Andret. The fracture remains current.'],
  ['The invitation declined','direct',[
    p('tristram','Declines fellowship because he must find Bleoberis.','I must have ado with one of your fellows','tristram-sagramore-dodinas-road'),
    p('sagramore','Invites the victor’s company and bids him well.','said Sir Sagramore and Dodinas','tristram-sagramore-dodinas-road'),
    p('dodinas-savage','Joins the invitation and farewell.','they prayed him to abide','tristram-sagramore-dodinas-road'),
    p('gouvernail','Stays ready to continue with his master.',{from:'Tristram names himself',text:'my name is Sir Tristram de Liones',reason:'The invitation follows immediately and does not end the attendant’s service.'},'tristram-sagramore-dodinas-road'),
  ],'A courteous farewell is not a cure allowing the fractured knight instantly to ride. Bleoberis remains the absent target.'],
  ['Bleoberis and the lady sighted in the valley','direct',[
    p('tristram','Rides on and sees the desired party in a valley.','ware before him in a valley','tristram-bleoberis-valley'),
    p('bleoberis','Rides ahead with the lady and squire.','rode Sir Bleoberis','tristram-bleoberis-valley'),
    p('segwarides-wife','Rides behind the squire on a palfrey.','Sir Segwarides’ lady','tristram-bleoberis-valley'),
    p('bleoberis-abduction-squire','Carries the lady on his palfrey.','behind his squire upon a palfrey','tristram-bleoberis-valley'),
    p('gouvernail','Continues with Tristram on the search.',{from:'The invitation declined',text:'I must have ado with one of your fellows',reason:'The master continues the same accompanied pursuit without sending his equipment bearer away.'},'tristram-bleoberis-valley'),
  ],'The sighted party is physically ahead, not a retrospective report. The two defeated knights remain behind.'],
]},{book:8,chapter:17,scenes:[
  ['Tristram overtakes Bleoberis','direct',[
    p('tristram','Catches the party and demands the lady’s return or delivery to him.','he had overtaken him','tristram-bleoberis-valley'),
    p('bleoberis','Refuses and disparages Cornish threats.','I will do neither','tristram-bleoberis-valley'),
    ...[['segwarides-wife','Is present in the party being intercepted.'],['bleoberis-abduction-squire','Still accompanies the intercepted lady.'],['gouvernail','Stays with the pursuer as he overtakes the party.']].map(([id,state])=>p(id,state,{section:'book-8-chapter-16',from:'Bleoberis and the lady sighted in the valley',text:'behind his squire upon a palfrey',reason:'The overtaking directly continues the same visible valley pursuit, with no departure from either party.'},'tristram-bleoberis-valley')),
  ],'The initial demand does not ask the lady’s wishes yet. The prior two-knight victory is recounted, not another present pair of combatants.'],
  ['The two defeated knights named','direct',[
    p('tristram','Names Sagramore and Dodinas as the defeated pair.','one of them hight Sir Sagramore','tristram-bleoberis-valley'),
    p('bleoberis','Recognizes the pair’s reputation but insists he must be defeated too.','ye shall beat me or ever ye have this lady','tristram-bleoberis-valley'),
    ...[['segwarides-wife','Hears the two men debate the demand for her.'],['bleoberis-abduction-squire','Stays beside the party during the challenge.'],['gouvernail','Continues attendance during the challenge exchange.']].map(([id,state])=>p(id,state,{from:'Tristram overtakes Bleoberis',text:'he had overtaken him',reason:'The names exchange continues the stopped party’s roadside conversation without dispersal.'},'tristram-bleoberis-valley')),
  ],'The named defeated knights are absent. The lady remains present but has not yet spoken her choice.'],
  ['The charge and the long sword battle','direct',[
    p('tristram','Falls horse and man, then fights on foot for more than two hours.','more than two hours','tristram-bleoberis-valley'),
    p('bleoberis','Is likewise thrown and contests fiercely with sword and body charges.','either bare other down, horse and all','tristram-bleoberis-valley'),
    ...[['segwarides-wife','Waits beside the combat fought over her.'],['bleoberis-abduction-squire','Remains with the party while his knight fights.'],['gouvernail','Attends his master’s prolonged single combat.']].map(([id,state])=>p(id,state,{from:'The two defeated knights named',text:'ye shall beat me or ever ye have this lady',reason:'The combat directly arises from the stopped party’s challenge; the retained lady and both attendants have no narrated departure.'},'tristram-bleoberis-valley')),
  ],'The falls and wrestling do not explicitly kill either horse or knight. No unrelated melee is inferred from the long duration.'],
  ['The combatants exchange names','direct',[
    p('tristram','Gives his full identity and confirms his former victories.','my name is Sir Tristram de Liones','tristram-bleoberis-valley'),
    p('bleoberis','Names himself and his family connections after recognizing Tristram’s reputation.','my name is Sir Bleoberis de Ganis','tristram-bleoberis-valley'),
    ...[['segwarides-wife','Stays at the paused combat as the names are exchanged.'],['bleoberis-abduction-squire','Waits while his lord identifies himself.'],['gouvernail','Remains during the pause and identification.']].map(([id,state])=>p(id,state,{from:'The charge and the long sword battle',text:'more than two hours',reason:'Only a pause to speak interrupts the fight, with no departure of the waiting party.'},'tristram-bleoberis-valley')),
  ],'Bleoberis’s claim that Tristram beat Gawaine and nine companions at the island tournament is a retrospective discrepancy against the earlier narrated courses, not a reason to invent omitted present fights. Kinship wording remains as stated rather than silently regularized.'],
  ['The fight ended for Launcelot’s sake','direct',[
    p('tristram','Refuses further fighting for love of Launcelot.','I will not with my good will fight no more','tristram-bleoberis-valley'),
    p('bleoberis','Receives the offer to stop after disclosing kinship.','with you','tristram-bleoberis-valley'),
    ...[['segwarides-wife','Remains waiting as the combat is ended.'],['bleoberis-abduction-squire','Stays with his lord at the truce.'],['gouvernail','Attends the end of his master’s combat.']].map(([id,state])=>p(id,state,{from:'The combatants exchange names',text:'my name is Sir Bleoberis de Ganis',reason:'The truce directly follows the exchange while the same party remains at the encounter.'},'tristram-bleoberis-valley')),
  ],'Launcelot is the absent reason for courtesy, not physically mediating the truce. No winner or transfer of the woman is established yet.'],
  ['The lady offered her choice','direct',[
    p('bleoberis','Proposes that the woman choose freely between the two knights.','to whom that she will go','tristram-bleoberis-valley'),
    p('tristram','Accepts, expecting her to choose him.','she will leave you and come to me','tristram-bleoberis-valley'),
    p('segwarides-wife','Is to stand between the men for her own decision.','This lady shall be betwixt us both','tristram-bleoberis-valley'),
    ...[['bleoberis-abduction-squire','Remains with the lady’s party during the proposed choice.'],['gouvernail','Stays at hand as the terms are agreed.']].map(([id,state])=>p(id,state,{from:'The fight ended for Launcelot’s sake',text:'I will not with my good will fight no more',reason:'The choice proposal immediately follows the truce in the same assembled roadside party.'},'tristram-bleoberis-valley')),
  ],'The proposal begins an actual opportunity to choose; Tristram’s expectation is not her decision. The prior removal’s consent remains unstated.'],
]},{book:8,chapter:18,scenes:[
  ['The lady rejects Tristram','direct',[
    p('segwarides-wife','Reproaches Tristram for not following at once and chooses to go to Bleoberis.','she went unto Sir Bleoberis','tristram-bleoberis-valley'),
    p('tristram','Feels anger and shame at the rejection.','he was wonderly wroth','tristram-bleoberis-valley'),
    p('bleoberis','Receives the woman’s chosen approach.','unto Sir Bleoberis','tristram-bleoberis-valley'),
    ...[['bleoberis-abduction-squire','Waits with his lord as the woman chooses.'],['gouvernail','Continues attending the rejected knight.']].map(([id,state])=>p(id,state,{section:'book-8-chapter-17',from:'The lady offered her choice',text:'This lady shall be betwixt us both',reason:'The first cut directly performs the choice agreed at the same encounter, with no party member departing.'},'tristram-bleoberis-valley')),
  ],'Her rejection is explicit and overrides Tristram’s expectation of entitlement. His anger is his reaction, not evidence her decision is invalid.'],
  ['Bleoberis respects the lady’s choice','direct',[
    p('bleoberis','Says a person cannot be held who wishes to leave and will yield her only if she wants Tristram.','there may no man hold that will away','tristram-bleoberis-valley'),
    p('tristram','Receives the explanation that he disappointed her trust.','ye are in the default','tristram-bleoberis-valley'),
    p('segwarides-wife','Is present as the expressed wishes govern the proposed arrangement.','by this lady’s words','tristram-bleoberis-valley'),
    ...[['bleoberis-abduction-squire','Remains after the woman’s choice.'],['gouvernail','Stays through the explanation of her rejection.']].map(([id,state])=>p(id,state,{from:'The lady rejects Tristram',text:'she went unto Sir Bleoberis',reason:'The immediate reply continues the same conversation before any parting.'},'tristram-bleoberis-valley')),
  ],'Bleoberis’s conditional offer does not reverse the choice already made. His blame repeats her account, not an omniscient judgment about every prior motive.'],
  ['The lady asks to return to her husband','direct',[
    p('segwarides-wife','Again refuses Tristram and requests escort to the abbey where her husband lies.','lead me to the abbey','tristram-bleoberis-valley'),
    p('tristram','Hears the refusal even in the hypothetical case he had won the duel.','with thee never would I have gone','tristram-bleoberis-valley'),
    p('bleoberis','Receives the request to restore her to her husband.','I shall pray this knight','tristram-bleoberis-valley'),
    ...[['bleoberis-abduction-squire','Stays with the party during the new escort request.'],['gouvernail','Continues attendance while the woman states her destination.']].map(([id,state])=>p(id,state,{from:'Bleoberis respects the lady’s choice',text:'there may no man hold that will away',reason:'The woman immediately answers the same gathered knights, with no intervening departure.'},'tristram-bleoberis-valley')),
  ],'Choosing Bleoberis as escort does not establish romance or consent to permanent captivity. Segwarides is alive elsewhere at the abbey, not physically among them.'],
  ['Bleoberis promises to return her','direct',[
    p('bleoberis','Explains the boon and promises to send the married lady home.','she shall be sent unto her husband again','tristram-bleoberis-valley'),
    p('tristram','Receives the promise and conditional offer.','good knight Sir Tristram','tristram-bleoberis-valley'),
    p('segwarides-wife','Remains the present beneficiary of the promised restoration.','notwithstanding she is wedded','tristram-bleoberis-valley'),
    ...[['bleoberis-abduction-squire','Waits for his lord’s onward escort.'],['gouvernail','Remains during the concluding promise.']].map(([id,state])=>p(id,state,{from:'The lady asks to return to her husband',text:'lead me to the abbey',reason:'The answer directly accepts the requested destination before the party separates.'},'tristram-bleoberis-valley')),
  ],'The promised return is not yet physically completed. Mark’s boon explains the prior selection without supplying retrospective consent to being taken.'],
  ['Tristram’s reply and the parting','direct',[
    p('tristram','States his distrust after rejection and takes leave.','they took their leave one from the other',null),
    p('bleoberis','Parts from Tristram before escorting the woman onward.','departed',null),
    p('segwarides-wife','Leaves the encounter in Bleoberis’s party.','sythen that ye have refused me',null),
    ...[['bleoberis-abduction-squire','Continues with the escorting party at the separation.'],['gouvernail','Continues with his own master at the separation.']].map(([id,state])=>p(id,state,{from:'Bleoberis promises to return her',text:'she shall be sent unto her husband again',reason:'The immediate parting separates the established parties rather than dismissing their attendants.'},null)),
  ],'The lady’s refusal remains effective. Exact routes are supplied next, rather than assigning both parties a common new destination.'],
  ['The lady restored at the abbey','summary',[
    p('tristram','Rides back to Tintagil apart from the escort.','Sir Tristram rode unto Tintagil','tintagil-tristram-road-return'),
    p('bleoberis','Delivers the lady at the abbey and leaves.','there he delivered his lady, and departed',null),
    p('segwarides-wife','Returns to her wounded husband at the abbey.','Sir Segwarides saw his lady','segwarides-wounded-abbey'),
    p('segwarides','Receives his wife while still gravely wounded and is comforted.','lay sore wounded','segwarides-wounded-abbey'),
  ],'His wound is serious, not a confirmed death. No healing, return to knighthood or unnamed abbey identification is invented. The attendants’ endpoints are not separately supplied by this compressed delivery.'],
  ['The battle reported to Segwarides and Mark','summary',[
    p('segwarides-wife','Tells her husband and later Mark about Tristram’s effort.','that lady told all the battle unto King Mark','tintagil-mark-court'),
    p('segwarides','Is pleased by the report of the rescue effort.','These words pleased Sir Segwarides','segwarides-wounded-abbey'),
    p('mark','Receives her account of Tristram and Bleoberis.','unto King Mark','tintagil-mark-court'),
  ],'The two reports occur at different locations. The men’s sword combat is offstage recollection here, not a second fight or their physical presence with the husband.'],
]},{book:8,chapter:19,scenes:[
  ['Mark devises the Irish marriage embassy','direct',[
    p('mark','Plots Tristram’s death through an embassy to obtain Isoud as his own bride.','intent to slay Sir Tristram','tintagil-mark-court'),
    p('tristram','Receives his uncle’s request to carry the marriage message.','prayed Sir Tristram to take his way','tintagil-mark-court'),
  ],'Mark’s professed marriage interest conceals a deadly motive. Isoud is absent and has not consented to this proposal. Tristram’s knowledge of the hidden motive is not asserted.'],
  ['Tristram prepares the embassy','summary',[
    p('tristram','Accepts the dangerous service and prepares an impressive company.','would not refuse the message','tintagil-irish-embassy-preparation'),
    g('tristram-irish-marriage-embassy-knights','Is selected from Mark’s court and equipped for the journey.','the most goodliest knights','tintagil-irish-embassy-preparation'),
  ],'No number or individual roster is supplied. Willingness to face danger is not proof he knows the murder plot.'],
  ['The tempest drives the company to England','summary',[
    p('tristram','Sails with the company but is driven to the English coast near Camelot.','arrived fast by Camelot','camelot-embassy-storm-landing'),
    g('tristram-irish-marriage-embassy-knights','Survives the tempest and gladly lands with its leader.','full fain they were to take the land','camelot-embassy-storm-landing'),
  ],'The narrative’s coastal Camelot is preserved without forced modern coordinates or a correction to a preferred inland Camelot. No drowning or destroyed ship is stated.'],
  ['The pavilion on the land of Camelot','direct',[
    p('tristram','Sets up his pavilion and hangs his shield outside.','hang his shield upon the pavilion','camelot-tristram-embassy-pavilion'),
  ],'The shield is displayed as a challenge sign, not transferred to an observer. The broader company landed together, but its members’ exact attendance at this pavilion setup is not supplied.'],
  ['Ector and Morganor touch the shield','direct',[
    p('ector-de-maris','Touches the displayed shield and challenges the occupant.','Sir Ector de Maris','camelot-tristram-embassy-pavilion'),
    p('morganor','Joins the challenge as the second Arthurian knight.','Sir Morganor','camelot-tristram-embassy-pavilion'),
    p('tristram','Promises to answer if the challengers wait.','Ye shall be answered','camelot-tristram-embassy-pavilion'),
  ],'This Ector is explicitly de Maris. Morganor is not the earlier King Morganore automatically; canonical review must decide from actual identity evidence.'],
  ['The two challengers unhorsed with one spear','direct',[
    p('tristram','Uses one spear to throw both challengers in successive courses.','all with one spear','camelot-tristram-embassy-pavilion'),
    p('ector-de-maris','Is thrown and badly bruised in the first course.','first he smote down Sir Ector de Maris','camelot-tristram-embassy-pavilion'),
    p('morganor','Is likewise unhorsed and bruised in the second course.','after he smote down Sir Morganor','camelot-tristram-embassy-pavilion'),
  ],'Bad bruising and falls are not deaths. No named attendant or healer is invented.'],
  ['The Cornish answer and Ector’s shame','direct',[
    p('tristram','Gives only Cornwall as his affiliation to the defeated pair.','I am of Cornwall','camelot-tristram-embassy-pavilion'),
    p('ector-de-maris','Discards armour and leaves on foot in shame.','went on foot, and would not ride',null),
    p('morganor','Joins the inquiry while lying after his fall.','they asked Sir Tristram what he was','camelot-tristram-embassy-pavilion'),
  ],'Tristram does not yet disclose his name. Ector voluntarily refuses to ride; this is not proof his horse is dead or that his bruises healed instantly. Discarded armour is not a gift to Tristram.'],
]},{book:8,chapter:20,scenes:[
  ['Anguish summoned to Arthur’s court','summary',[
    p('bleoberis','Joins his brother in summoning Anguish under threat of forfeiture.','Sir Bleoberis and Sir Blamore de Ganis'),
    p('blamore','Co-summons the Irish king to Arthur’s jurisdiction.','they had summoned the King Anguish'),
  ],'The summons is retrospective setup with no given dispatch location. Anguish is its absent recipient here, and threatened forfeiture is not confiscation already performed.'],
  ['The substitute judges at Camelot','summary',[
    p('arthur','Is with Launcelot at Joyous Gard rather than at the assigned hearing.','King Arthur was with Sir Launcelot','joyous-gard-anguish-trial-absence'),
    p('launcelot','Stays with Arthur at Joyous Gard, absent from judgment.','at the Castle Joyous Gard','joyous-gard-anguish-trial-absence'),
    p('king-carados','Is appointed a substitute judge.','assigned King Carados','camelot-anguish-trial-court'),
    p('scots-king-anguish-trial','Is assigned alongside Carados as the second judge.','the King of Scots','camelot-anguish-trial-court'),
  ],'Carados and the King of Scots are two judges here despite the earlier tournament’s Carados of Scotland apposition. Do not collapse two simultaneously appointed roles or invent a new personal name to reconcile the title tension. Joyous Gard is not assumed identical to every other joyous castle.'],
  ['Blamore’s accusation of treason','direct',[
    p('anguish-ireland','Arrives without knowing the charge in advance and hears the murder accusation.','was come to know his accusers','camelot-anguish-trial-court'),
    p('blamore','Accuses Anguish of killing his cousin by treason in Ireland.','appealed the King of Ireland of treason','camelot-anguish-trial-court'),
    p('king-carados','Sits among the appointed judges at Camelot.','when the kings were at Camelot','camelot-anguish-trial-court'),
    p('scots-king-anguish-trial','Attends as the other appointed judge.','the kings','camelot-anguish-trial-court'),
  ],'The cousin’s murder is an accusation, not an adjudicated cause of death or a body present at court. The narrator’s custom of trial by combat is historical-story explanation, not a present-day legal rule.'],
  ['Anguish granted time to answer','direct',[
    p('anguish-ireland','Receives respite until the third day and returns to his lodging.','the king departed unto his lodging','camelot-anguish-trial-lodging'),
    p('king-carados','Grants the unprepared defendant time.','the judges gave him respite','camelot-anguish-trial-court'),
    p('scots-king-anguish-trial','Joins the grant of respite.','by the third day','camelot-anguish-trial-court'),
    p('blamore','Remains at the conclusion of the accusation hearing.',{from:'Blamore’s accusation of treason',text:'appealed the King of Ireland of treason',reason:'The respite directly answers his accusation in the same court, before Anguish alone is narrated leaving.'},'camelot-anguish-trial-court'),
  ],'The defendant’s distress is not an admission of guilt. The time allowance is not an immediate fight or a completed acquittal.'],
  ['The messenger robbed of a child','direct',[
    p('launcelot-child-bearing-messenger-lady','Arrives grieving and reports being unhorsed and robbed of an entrusted child.','there came a lady by Sir Tristram’s pavilion','camelot-tristram-embassy-pavilion'),
    p('tristram','Asks why the visitor grieves.','What aileth you','camelot-tristram-embassy-pavilion'),
  ],'The child, sending great lady, Launcelot and abductor are absent subjects of her report. Fair child and a rich is retained as printed; no emendation to shield or new object is made.'],
  ['Tristram rides after the abductor','direct',[
    p('tristram','Takes directions, pursues and overtakes the child’s captor.','within a while he overtook that knight','camelot-child-abductor-pursuit-road'),
    p('launcelot-child-bearing-messenger-lady','Gives the pursuer the route.','then she told him','camelot-tristram-embassy-pavilion'),
    p('breuse-saunce-pite','Is overtaken and ordered to return the child, still unnamed.','bad him turn and give again the child','camelot-child-abductor-pursuit-road'),
    p('launcelot-entrusted-child','Remains with the intercepted captor.','give again the child','camelot-child-abductor-pursuit-road'),
  ],'The internal captor identity is revealed by name next chapter. The child is a living person, not loot or a shield; exact age and gender are unstated.'],
]},{book:8,chapter:21,scenes:[
  ['The child’s abductor defeated','direct',[
    p('tristram','Knocks the captor down with his sword and receives surrender.','smote him with a sword','camelot-child-abductor-pursuit-road'),
    p('breuse-saunce-pite','Turns to fight, falls and yields alive.','he yielded him unto Sir Tristram','camelot-child-abductor-pursuit-road'),
    p('launcelot-entrusted-child','Remains with the intercepted party during the short combat.',{section:'book-8-chapter-20',from:'Tristram rides after the abductor',text:'give again the child',reason:'The combat immediately answers the child-return demand; no release occurs until the following journey.'},'camelot-child-abductor-pursuit-road'),
  ],'A fall under the sword does not kill the yielding man or injure the child.'],
  ['Breuse named on the return journey','direct',[
    p('tristram','Orders the captor to accompany him and return the child.','bring the child to the lady again',null),
    p('breuse-saunce-pite','Rides meekly with the victor and names himself.','My name is Breuse Saunce Pité',null),
    p('launcelot-entrusted-child','Is carried back with the returning captor.','bring the child',null),
  ],'The name is revealed now, without proving every similar Breuse family label refers to this person. The ride’s exact intermediate endpoint is unstated.'],
  ['The child restored and Breuse released','direct',[
    p('breuse-saunce-pite','Returns the child and is allowed to leave.','let him go again',null),
    p('launcelot-entrusted-child','Is restored alive to the entrusted messenger.','delivered that child to the lady','camelot-child-restoration-place'),
    p('launcelot-child-bearing-messenger-lady','Receives the recovered child.','to the lady','camelot-child-restoration-place'),
    p('tristram','Releases the defeated abductor after the return.','Sir Tristram let him go','camelot-child-restoration-place'),
  ],'Tristram’s later regret is proleptic, not a current fresh crime. The exact restoration place is unspecified rather than automatically inside his pavilion.'],
  ['Gouvernail reports Anguish’s danger','direct',[
    p('tristram','Receives the news back at his pavilion.','Sir Tristram was in his pavilion','camelot-tristram-embassy-pavilion'),
    p('gouvernail','Arrives and reports Anguish’s summons and murder charge.','Gouvernail told Sir Tristram','camelot-tristram-embassy-pavilion'),
  ],'Anguish’s legal danger is reported, not his arrival in this pavilion yet. Gouvernail’s source of the news is not named.'],
  ['Tristram resolves to offer his aid','direct',[
    p('tristram','Welcomes the chance to repay Anguish and orders contact with him.','I will take the battle upon me','camelot-tristram-embassy-pavilion'),
    p('gouvernail','Receives the order to bring about the meeting.','Gouvernail bring me','camelot-tristram-embassy-pavilion'),
  ],'The next action is Gouvernail approaching the king, despite bring-me wording. The seven-years superlative is Tristram’s rhetoric, not a mandated elapsed interval since the previous chapter.'],
  ['Gouvernail brings the offer to Anguish','direct',[
    p('gouvernail','Approaches Anguish and identifies the nearby knight offering service.','Gouvernail went unto King Anguish','camelot-anguish-trial-lodging'),
    p('anguish-ireland','Welcomes the attendant and asks to be conducted to Tristram.','show me unto Sir Tristram','camelot-anguish-trial-lodging'),
  ],'Tristram is named as the offeror but remains at his pavilion. The king’s order anticipates the following journey rather than a simultaneous meeting.'],
  ['The king welcomed at Tristram’s pavilion','direct',[
    p('anguish-ireland','Rides over with few followers, dismounts and embraces the grateful knight.','the king leapt from his horse','camelot-tristram-embassy-pavilion'),
    p('tristram','Runs to the guest and recalls his promise of service.','either halsed other in their arms','camelot-tristram-embassy-pavilion'),
    g('anguish-small-pavilion-escort','Accompanies the king’s visit in a small company.','but few fellowship with him','camelot-tristram-embassy-pavilion'),
    p('gouvernail','Conducts the visiting king to the master.',{from:'Gouvernail brings the offer to Anguish',text:'show me unto Sir Tristram',reason:'The king’s journey immediately fulfils his request to the attendant to conduct him.'},'camelot-tristram-embassy-pavilion'),
  ],'The hackney is the king’s mount, not Tristram’s new gift. The small escort may include the guide and cannot be treated as a fixed extra number.'],
  ['Anguish explains the accusation','direct',[
    p('anguish-ireland','Explains the murder accusation and the choice to fight or find a champion.','I am summoned and appeled','camelot-tristram-embassy-pavilion'),
    p('tristram','Hears the king’s own account of his need.','I shall tell you','camelot-tristram-embassy-pavilion'),
    p('gouvernail','Remains during the explanation after conducting the visitor.',{from:'The king welcomed at Tristram’s pavilion',text:'either halsed other in their arms',reason:'The question and answer directly continue the arrival greeting without dismissing the guide.'},'camelot-tristram-embassy-pavilion'),
  ],'The dead cousin and Launcelot’s kin are absent subjects, not a physical corpse or a surrounding family army. No legal innocence is yet established by the king’s fear of his opponent.'],
  ['The conditions for Tristram’s championship','direct',[
    p('tristram','Offers combat conditional on Anguish’s innocence oath and a reasonable reward.','never consenting to the knight’s death','camelot-tristram-embassy-pavilion'),
    p('anguish-ireland','Promises the requested reward.','ye shall have whatsomever ye will ask','camelot-tristram-embassy-pavilion'),
    p('gouvernail','Continues attendance through the agreement.',{from:'Anguish explains the accusation',text:'I am summoned and appeled',reason:'The championship terms immediately answer the king’s explanation in the same visit.'},'camelot-tristram-embassy-pavilion'),
  ],'The innocence oath is required in the proposal; the printed reply explicitly grants reward without separately recording the oath’s wording. Do not fabricate an oath scene or adjudicate the original killing from this alone. Isoud is an absent motive.'],
]},{book:8,chapter:22,scenes:[
  ['Tristram commits to Anguish’s cause','direct',[
    p('tristram','Confirms his readiness and refuses to fear Blamore’s reputation.','he shall never be refused','camelot-tristram-embassy-pavilion'),
    p('anguish-ireland','Praises the champion and reports Blamore reputed hardier than Bleoberis.','Blamore is the hardier knight','camelot-tristram-embassy-pavilion'),
    p('gouvernail','Remains at the close of the championship agreement.',{section:'book-8-chapter-21',from:'The conditions for Tristram’s championship',text:'ye shall have whatsomever ye will ask',reason:'The readiness exchange directly continues the same pavilion visit before the king departs next.'},'camelot-tristram-embassy-pavilion'),
  ],'The readiness vow does not kill the speaker. Launcelot and Bleoberis are absent subjects of reputation and a previous fight.'],
  ['The champion declared before the judges','direct',[
    p('anguish-ireland','Goes to the judges and announces his champion ready.','told them that he had found his champion ready','camelot-anguish-trial-court'),
    p('king-carados','Receives the king’s declaration as a judge.','unto King Carados','camelot-anguish-trial-court'),
    p('scots-king-anguish-trial','Sits with the judging kings to receive the answer.','the kings that were that time as judges','camelot-anguish-trial-court'),
  ],'The named two-judge appointment supplies the present judicial roles; the later generic plural does not identify additional kings individually. Tristram is the absent announced champion until summoned next.'],
  ['The charge given to the combatants','direct',[
    p('tristram','Appears, hears the charge and withdraws to prepare.','they withdrew them to make them ready',null),
    p('blamore','Receives the same combat charge and withdraws.','Sir Blamore de Ganis and Sir Tristram',null),
    p('king-carados','Oversees the charge as an appointed judge.','before the judges','camelot-anguish-trial-court'),
    p('scots-king-anguish-trial','Joins the judges’ formal charge.','taken their charge','camelot-anguish-trial-court'),
    g('anguish-trial-royal-knightly-onlookers','Observes the champion and discusses his previous feats.','many kings and knights beheld Sir Tristram','camelot-anguish-trial-court'),
  ],'Preparation follows the formal hearing and does not perform the combat already. The onlookers’ discussion reports former feats, not Marhaus or Palamides physically at the charge.'],
  ['Bleoberis urges Blamore to preserve his honour','direct',[
    p('bleoberis','Urges his brother to prefer death to shame and warns of Tristram’s strength.','rather suffer death, brother','blamore-trial-combat-preparation'),
    p('blamore','Promises never to yield as recreant.','I shall never shame none of my blood','blamore-trial-combat-preparation'),
  ],'This brother’s-children kinship wording differs from the earlier sister’s-children introduction and remains a canonical source tension. The death preference is not a current death. Tristram is absent from their private counsel.'],
  ['The charge in the lists','direct',[
    p('blamore','Charges and is thrown horse and man.','smote down Sir Blamore and his horse','camelot-anguish-trial-lists'),
    p('tristram','Unhorses the accuser in the first course.','through great might','camelot-anguish-trial-lists'),
  ],'The horse falls, with no actual death stated. Blamore survives to demand combat on foot.'],
  ['Blamore calls for combat on foot','direct',[
    p('blamore','Leaves the fallen mount, draws his sword and calls for dismounting.','bad Sir Tristram alight','camelot-anguish-trial-lists'),
    p('tristram','Receives the demand while still mounted.','Sir Tristram','camelot-anguish-trial-lists'),
  ],'The earth-will-not-fail boast is figurative. It does not confirm a dead horse or a magical terrain effect.'],
  ['The fierce sword battle','direct',[
    p('tristram','Dismounts and fights fiercely through repeated bloody exchanges.','Sir Tristram alit','camelot-anguish-trial-lists'),
    p('blamore','Presses the fight without rest.','Sir Blamore was so hasty','camelot-anguish-trial-lists'),
    g('anguish-trial-royal-knightly-onlookers','Marvels at the fighters’ endurance.','the kings and knights had great wonder','camelot-anguish-trial-viewing-place'),
  ],'Both bleed, but neither is dead. The assembled judges may overlap the watching kings; no additive fixed count is intended.'],
  ['Blamore struck down alive','direct',[
    p('tristram','Strikes the opponent’s helm and stands over him.','Sir Tristram stood and beheld him','camelot-anguish-trial-lists'),
    p('blamore','Falls onto his side after the helm blow.','fell down upon his side','camelot-anguish-trial-lists'),
    g('anguish-trial-royal-knightly-onlookers','Continues observing the decisive fall.',{from:'The fierce sword battle',text:'the kings and knights had great wonder',reason:'The final blow directly concludes the public fight without a dispersal of its audience.'},'camelot-anguish-trial-viewing-place'),
  ],'The fall does not kill Blamore; the next chapter explicitly gives his speech. The contest’s legal resolution remains open because he has not yielded.'],
]},{book:8,chapter:23,scenes:[
  ['Blamore refuses to yield','direct',[
    p('blamore','Recovers speech and demands death rather than saying the recreant word.','I will never say the loth word','camelot-anguish-trial-lists'),
    p('tristram','Hears the defeated opponent’s refusal and plea to be killed.','Sir Tristram de Liones, I require thee','camelot-anguish-trial-lists'),
    g('anguish-trial-royal-knightly-onlookers','Watches the unresolved conclusion of the trial.',{section:'book-8-chapter-22',from:'Blamore struck down alive',text:'fell down upon his side',reason:'The speech directly follows the publicly witnessed fall without an audience departure.'},'camelot-anguish-trial-viewing-place'),
  ],'Blamore remains alive and has not conceded the field. His demand to die is not an instruction the narrative has already fulfilled.'],
  ['Tristram’s dilemma','direct',[
    p('tristram','Hesitates between killing the fallen man and requiring the refused submission.','he wist not what to do with him','camelot-anguish-trial-lists'),
    p('blamore','Remains the living defeated opponent while Tristram hesitates.','be loth to slay him','camelot-anguish-trial-lists'),
    g('anguish-trial-royal-knightly-onlookers','Remains watching the trial’s unresolved pause.',{from:'Blamore refuses to yield',text:'I will never say the loth word',reason:'The dilemma follows the refusal without any change of scene or dispersal.'},'camelot-anguish-trial-viewing-place'),
  ],'The dilemma is internal, not an exchange with an embodied absent Launcelot. No execution occurs.'],
  ['The appeal to the judges','direct',[
    p('tristram','Leaves the fallen opponent, kneels to the judges and asks them to resolve the impasse.','went to the kings that were judges','camelot-anguish-trial-judges'),
    p('king-carados','Hears the appeal to the judging kings.','kneeled down tofore them','camelot-anguish-trial-judges'),
    p('scots-king-anguish-trial','Receives the request for judicial intervention.','my fair lords','camelot-anguish-trial-judges'),
    p('blamore','Lies alive in the lists while the champion petitions elsewhere nearby.','this noble knight that yonder lieth','camelot-anguish-trial-lists'),
  ],'The champion’s planned mercy request to Anguish is not a completed acquittal or the absent Arthur and Launcelot arriving as mediators.'],
  ['Anguish agrees to mercy','direct',[
    p('anguish-ireland','Accepts the champion’s wishes and supports judicial settlement.','be ruled as ye will have me','camelot-anguish-trial-judges'),
    p('tristram','Receives the defendant’s agreement to spare his opponent.','for your sake, Sir Tristram','camelot-anguish-trial-judges'),
    p('king-carados','Remains at the tribunal where the request is supported.','the kings that be here as judges','camelot-anguish-trial-judges'),
    p('scots-king-anguish-trial','Is present among the judges asked to settle the combat.','take it in their hands','camelot-anguish-trial-judges'),
  ],'The king’s agreement averts the demand for a lethal outcome; it does not erase Blamore’s injuries. The lying knight remains nearby in the lists rather than having joined this conversation.'],
  ['Bleoberis consulted','direct',[
    p('bleoberis','Argues his brother’s heart is unbeaten, then accepts the judges’ mercy decision.','I will right well as ye will','camelot-anguish-trial-judges'),
    p('king-carados','Rejects killing and consults both parties.','It shall not be so, said the kings','camelot-anguish-trial-judges'),
    p('scots-king-anguish-trial','Joins the proposed resolution based on the adversaries’ pity.','both the king and the champion, have pity','camelot-anguish-trial-judges'),
    p('anguish-ireland','Is called and found agreeable to settlement.','found him goodly and treatable','camelot-anguish-trial-judges'),
    p('tristram','Remains at the judicial settlement he requested.',{from:'Anguish agrees to mercy',text:'for your sake, Sir Tristram',reason:'The consultation directly continues the champion’s appeal, with no departure before he helps lift Blamore next.'},'camelot-anguish-trial-judges'),
  ],'Bleoberis’s first preference for death over shame gives way to agreement. The settlement is humane within the story’s trial practice, not proof that might established the facts of the original murder.'],
  ['Blamore raised and the reconciliation sworn','direct',[
    p('tristram','Helps raise the defeated knight and swears reciprocal peace with both brothers.','Sir Tristram and Sir Bleoberis took up Sir Blamore','camelot-anguish-trial-lists'),
    p('bleoberis','Lifts his brother and joins the peace oath.','the two brethren were accorded','camelot-anguish-trial-lists'),
    p('blamore','Is raised alive, reconciles and kisses Tristram in peace.','Sir Blamore and Sir Tristram kissed together','camelot-anguish-trial-lists'),
    p('anguish-ireland','Makes peace with the two accusers.','accorded with King Anguish','camelot-anguish-trial-lists'),
  ],'Raising and kissing are not an explicit complete medical cure. The permanent love of Launcelot’s whole kin is narrator summary, not their simultaneous physical arrival.'],
  ['The voyage to Ireland and the welcome','summary',[
    p('anguish-ireland','Sails home with his champion and proclaims the service throughout Ireland.','sailed into Ireland','anguish-tristram-return-court'),
    p('tristram','Returns with Anguish and receives the household’s welcome.','King Anguish and Sir Tristram','anguish-tristram-return-court'),
    p('anguish-queen','Welcomes the man she had earlier sought to kill.','the queen and all that there were','anguish-tristram-return-court'),
    p('isoud-fair','Rejoices intensely at Tristram’s return.','joy that La Beale Isoud made','anguish-tristram-return-court'),
    g('anguish-tristram-return-welcoming-household','Shares the royal welcome after the service report.','all that there were made the most of him','anguish-tristram-return-court'),
  ],'The queen’s changed treatment is explicit after the champion’s service, without a new magical explanation. The future marriage embassy’s reward is still to be requested.'],
]},{book:8,chapter:24,scenes:[
  ['Anguish offers the promised boon','direct',[
    p('anguish-ireland','Invites the champion to claim the promised reward.','why he asked not his boon','anguish-tristram-return-court'),
    p('tristram','Receives the invitation to state his request.','asked Sir Tristram','anguish-tristram-return-court'),
  ],'The reward remains unspecified until the reply. No property or daughter has been delivered at this point.'],
  ['Isoud requested as Mark’s bride','direct',[
    p('tristram','Requests Isoud for Mark rather than himself, citing his promise.','not for myself, but for mine uncle','anguish-tristram-return-court'),
    p('anguish-ireland','Expresses a preference for Tristram himself as bridegroom.','ye would wed her yourself','anguish-tristram-return-court'),
  ],'Isoud is the absent subject of the men’s negotiation and has not spoken consent to Mark’s marriage here. The request is not an actual wedding or ownership transfer.'],
  ['Anguish leaves the marriage choice to Tristram','direct',[
    p('anguish-ireland','Permits Tristram to take Isoud and choose between himself and Mark as groom.','that is in your choice','anguish-tristram-return-court'),
    p('tristram','Receives the father’s permission for the proposed journey and marriage.','ye shall have her with you','anguish-tristram-return-court'),
  ],'The father’s permission is narrated without inventing the absent daughter’s words. It does not itself solemnize either possible marriage.'],
  ['Isoud and Bragwaine prepare to sail','summary',[
    p('isoud-fair','Is made ready to travel with Tristram.','La Beale Isoud was made ready','anguish-isoud-embarkation-preparation'),
    p('bragwaine','Goes as Isoud’s chief gentlewoman.','Dame Bragwaine went with her','anguish-isoud-embarkation-preparation'),
    g('isoud-irish-marriage-attendants','Accompanies the chief attendant and bride-to-be.','with many other','anguish-isoud-embarkation-preparation'),
  ],'Bragwaine is introduced as a distinct attendant, not Isoud’s mother or a duplicate unnamed maid. The general company has no supplied number.'],
  ['The love drink entrusted to the attendants','direct',[
    p('anguish-queen','Entrusts the drink with instructions for Mark and Isoud on their wedding day.','the queen, Isoud’s mother','anguish-isoud-embarkation-preparation'),
    p('bragwaine','Receives joint custody of the intended wedding drink.','given unto Dame Bragwaine','anguish-isoud-embarkation-preparation'),
    p('gouvernail','Shares custody and the charge to serve it at the wedding.','and unto Gouvernail','anguish-isoud-embarkation-preparation'),
  ],'The opening to-her-and-Dame-Bragwaine wording is redundant or ambiguous; the final custody statement explicitly names Bragwaine and Gouvernail. Do not invent a second chief maid or assert Isoud knowingly administers the potion. The queen predicts lifelong love between the intended pair, Mark and Isoud.'],
  ['The golden flacket in the cabin','direct',[
    p('tristram','Sails with Isoud and sees a golden flask when thirsty in the cabin.','they were in their cabin','isoud-tristram-voyage-cabin'),
    p('isoud-fair','Shares the cabin thirst and discovery of apparent fine wine.','they saw a little flacket of gold','isoud-tristram-voyage-cabin'),
  ],'The vessel’s actual cabin is a local interior, not an island location. Neither attendant is explicitly in the cabin at discovery. The appearance and taste do not disclose the potion’s function to the pair.'],
  ['Tristram and Isoud drink together','direct',[
    p('tristram','Takes the flask, assumes it is the attendants’ private drink and drinks with Isoud.','either drank to other freely','isoud-tristram-voyage-cabin'),
    p('isoud-fair','Laughs and drinks the sweet-tasting liquid with him.','they laughed and made good cheer','isoud-tristram-voyage-cabin'),
  ],'They drink without the queen’s wedding instructions being repeated to them. The named attendants are absent subjects of his mistaken assumption, not participants serving the cup here. The golden flask is not automatically a separate potion from the entrusted drink.'],
  ['The enduring love after the drink','summary',[
    p('tristram','Shares the lasting love attributed to the drink.','Sir Tristram and La Beale Isoud',null),
    p('isoud-fair','Is described as loving him through both fortune and suffering.','never their love departed',null),
  ],'This reaches forward over their lives rather than freezing both in the cabin forever. The assertion that love first happened now conflicts with prior expressed mutual affection; retain the narrative tension and distinguish the enchanted effect from earlier feeling.'],
  ['The landing and captivity at Pluere','direct',[
    p('tristram','Lands expecting lodging and is imprisoned at Pluere.','they were taken prisoners','pluere-castle-prison'),
    p('isoud-fair','Is captured with Tristram during their attempted rest.','they sailed till by fortune','pluere-castle-prison'),
  ],'The next chapter explicitly confirms both prisoners. No named jailer, attendant captivity or modern port identity is supplied by the passive capture.'],
  ['The custom of the Weeping Castle','commentary',[],
    'The narrator explains Pluere and the deadly challenge custom. Breunor is named as lord, not yet physically meeting the prisoners. The next visitors’ explanation separates knightly combat from comparison of the women’s beauty, rather than exactly repeating this first compressed account.'],
]},{book:8,chapter:25,scenes:[
  ['The visitors explain the castle’s custom','direct',[
    p('tristram','Protests captivity after asking for lodging and hears the deadly custom.','said Tristram unto the knight and the lady','pluere-castle-prison'),
    p('isoud-fair','Remains imprisoned with Tristram during the consoling visit.','La Beale Isoud were in prison','pluere-castle-prison'),
    p('pluere-prison-visiting-knight','Explains the combat and the separate beauty judgment.','Sir, said the knight','pluere-castle-prison'),
    p('pluere-prison-visiting-lady','Comes with the knight to comfort the prisoners.','a knight and a lady came unto them','pluere-castle-prison'),
  ],'The visitors are unnamed and not automatically Breunor and his wife. Their account makes the women’s judgment depend on beauty, a refinement of the previous compressed custom. No execution has occurred yet.'],
  ['Tristram demands a fair field and his equipment','direct',[
    p('tristram','Demands his own horse and armour and a fair field for the next day.','I may have my horse and mine armour','pluere-castle-prison'),
    p('pluere-prison-visiting-knight','Promises the request and advises rest and early preparation.','Take your rest','pluere-castle-prison'),
    p('isoud-fair','Stays with the captive knight during the arrangements.',{from:'The visitors explain the castle’s custom',text:'La Beale Isoud were in prison',reason:'The request immediately continues the same prison visit, without the woman being released or removed.'},'pluere-castle-prison'),
    p('pluere-prison-visiting-lady','Remains part of the visit until its conclusion.',{from:'The visitors explain the castle’s custom',text:'a knight and a lady came unto them',reason:'No departure by the visiting lady is supplied while the knight and prisoner conclude the arrangements.'},null),
  ],'The visiting knight’s departure opens the next cut; the lady’s final room or route is not stated. Assurance of Isoud’s beauty does not make the custom fair or eliminate the imposed death threat.'],
  ['The captives brought to the field','direct',[
    p('pluere-prison-visiting-knight','Returns in the morning, fetches the captives and restores their equipment.','that same knight came','pluere-castle-combat-field'),
    p('tristram','Is brought out and receives his own horse and armour.','horse and armour that was his own','pluere-castle-combat-field'),
    p('isoud-fair','Is brought with him from prison to the field.','fetched him out and his lady','pluere-castle-combat-field'),
    ['tristram-pluere-embassy-horse','animal','Is restored as the captive’s own mount for the challenge.','pluere-castle-combat-field','brought him horse and armour'],
    g('pluere-custom-judgment-crowd','Assembles to watch combat and judgment.','all the estates and commons of that lordship','pluere-castle-combat-field'),
  ],'The horse’s origin before this voyage is not supplied. It is not automatically either earlier duel horse. The source restores the actual equipment rather than granting a permanent new armour gift.'],
  ['Breunor states the deadly terms','direct',[
    p('breunor-pluere','Arrives holding his veiled wife and sets the lethal comparison and combat terms.','Sir Breunor, the lord of that castle','pluere-castle-combat-field'),
    p('breunor-pluere-wife','Is brought veiled as the other subject of the imposed judgment.','his lady in his hand, muffled','pluere-castle-combat-field'),
    p('tristram','Condemns the custom and says he would rather die than lose Isoud.','a foul custom and horrible','pluere-castle-combat-field'),
    p('isoud-fair','Stands in the assembled party threatened by the comparison.',{from:'The captives brought to the field',text:'fetched him out and his lady',reason:'Breunor’s arrival immediately meets the captives just brought to the field.'},'pluere-castle-combat-field'),
    g('pluere-custom-judgment-crowd','Watches the lord state the terms.',{from:'The captives brought to the field',text:'all the estates and commons of that lordship',reason:'The assembled audience remains for the announced judgment without a dispersal.'},'pluere-castle-combat-field'),
  ],'Breunor’s claim he can take the other woman if he wins is coercion, not Isoud’s consent. His wife’s participation in the older custom is later alleged, but no free current death wish is supplied.'],
  ['The disputed order of judgment','direct',[
    p('breunor-pluere','Insists the women be compared first.','the ladies shall be first showed together','pluere-castle-combat-field'),
    p('tristram','Questions the judgment’s fairness and threatens any opposing verdict.','none that will give righteous judgment','pluere-castle-combat-field'),
    ...[['isoud-fair','Waits under the imposed judgment.'],['breunor-pluere-wife','Remains beside the lord during the dispute.']].map(([id,state])=>p(id,state,{from:'Breunor states the deadly terms',text:'his lady in his hand, muffled',reason:'The procedural dispute directly continues the same confrontation with both women awaiting comparison.'},'pluere-castle-combat-field')),
    g('pluere-custom-judgment-crowd','Remains assembled as the procedure is contested.',{from:'Breunor states the deadly terms',text:'Sir Breunor, the lord of that castle',reason:'The announced comparison proceeds before the same crowd, with no change of venue or dispersal.'},'pluere-castle-combat-field'),
  ],'Tristram’s threat to prove beauty by combat is his response to the custom, not an objective standard of beauty or a new fight with each spectator.'],
  ['The two ladies shown to the people','direct',[
    p('tristram','Turns Isoud three times with his drawn sword.','turned her thrice about','pluere-castle-combat-field'),
    p('isoud-fair','Is shown for the imposed comparison and judged fairer.','showed La Beale Isoud','pluere-castle-combat-field'),
    p('breunor-pluere','Turns his own wife and fears the result.','he dread his lady’s head should be off','pluere-castle-combat-field'),
    p('breunor-pluere-wife','Is displayed under the custom’s lethal threat.','turn his lady','pluere-castle-combat-field'),
    g('pluere-custom-judgment-crowd','Declares Isoud the fairer woman.','all the people that were there present gave judgment','pluere-castle-combat-field'),
  ],'The verdict is the assembled people’s beauty judgment, not a moral license supplied by the editor. Both women remain alive at this point.'],
  ['The judgment and the argument over the custom','direct',[
    p('tristram','Blames the couple for earlier deaths and demands Breunor’s wife under the verdict.','give me thy lady','pluere-castle-combat-field'),
    p('breunor-pluere','Accepts the beauty verdict while threatening revenge if his wife is killed.','I shall slay thee and have thy lady','pluere-castle-combat-field'),
    ...[['isoud-fair','Remains threatened within the dispute over the verdict.'],['breunor-pluere-wife','Faces the demand for her execution.']].map(([id,state])=>p(id,state,{from:'The two ladies shown to the people',text:'all the people that were there present gave judgment',reason:'The two men argue over the just-completed comparison without either woman leaving.'},'pluere-castle-combat-field')),
    g('pluere-custom-judgment-crowd','Privately discusses the beauty judgment.','the people privily say','pluere-castle-combat-field'),
  ],'The couple’s prior crimes are Tristram’s stated rationale. This debate does not yet kill the woman or demonstrate that she freely chooses her fate.'],
  ['Breunor’s wife beheaded','direct',[
    p('tristram','Takes the wife from her husband and beheads her with a backhand stroke.','he smote off her head clene','pluere-castle-combat-field'),
    ['breunor-pluere-wife','body','Is actually beheaded under the imposed custom.','pluere-castle-combat-field','took his lady from him'],
    p('breunor-pluere','Witnesses his wife’s killing and calls it a despite.','now hast thou done me a despite','pluere-castle-combat-field'),
    p('isoud-fair','Remains at the field as the other woman is killed.',{from:'The judgment and the argument over the custom',text:'give me thy lady',reason:'The killing directly carries out the argument’s demand in the same assembled judgment.'},'pluere-castle-combat-field'),
    g('pluere-custom-judgment-crowd','Remains before the killing that follows its verdict.',{from:'The judgment and the argument over the custom',text:'the people privily say',reason:'The narrated execution follows immediately before the combat, without dispersal of the crowd.'},'pluere-castle-combat-field'),
  ],'This is an actual death inflicted by Tristram, not merely a threat or a delayed beheading by Breunor. No restoration comparable to Linet’s enchanted knight is provided.'],
]},{book:8,chapter:26,scenes:[
  ['The charge against Breunor','direct',[
    p('breunor-pluere','Challenges after his wife’s death, is unhorsed and rises quickly.','lightly he rose up','pluere-castle-combat-field'),
    p('tristram','Charges and throws the castle lord.','smote Sir Breunor clean from his horse','pluere-castle-combat-field'),
    p('isoud-fair','Remains the present captive lady at the duel.',{section:'book-8-chapter-25',from:'Breunor’s wife beheaded',text:'now hast thou done me a despite',reason:'The mounted fight immediately follows the execution before the same captive lady and audience.'},'pluere-castle-combat-field'),
    g('pluere-custom-judgment-crowd','Watches the duel after the execution.',{section:'book-8-chapter-25',from:'Breunor’s wife beheaded',text:'he smote off her head clene',reason:'This is the announced combat in the same public judgment, without a new audience assembly.'},'pluere-castle-combat-field'),
  ],'The wife remains dead, not a separate active lady in the duel. Breunor’s fall is nonfatal.'],
  ['Breunor kills Tristram’s horse','direct',[
    p('breunor-pluere','Stabs the passing mount through both shoulders and strikes at the dismounting rider.','thrust his horse throughout both the shoulders','pluere-castle-combat-field'),
    p('tristram','Escapes the dying mount but receives several blows before setting his defence.','three or four sad strokes','pluere-castle-combat-field'),
    ['tristram-pluere-embassy-horse','body','Is stabbed through both shoulders and falls dead.','pluere-castle-combat-field','fell dead to the ground'],
    p('isoud-fair','Stays at the ongoing duel.',{from:'The charge against Breunor',text:'smote Sir Breunor clean from his horse',reason:'The attack on the passing horse immediately follows the course in the same witnessed fight.'},'pluere-castle-combat-field'),
    g('pluere-custom-judgment-crowd','Continues watching the duel’s violent reversal.',{from:'The charge against Breunor',text:'lightly he rose up',reason:'The same public combat continues without spectators leaving.'},'pluere-castle-combat-field'),
  ],'The killed horse has a confirmed fatality. A new mount must be supplied or left unexplained before the next mounted duel; it cannot simply be revived.'],
  ['The long battle on foot','direct',[
    p('tristram','Fights for nearly two hours on foot and suffers serious wounds.','either were wounded sore','pluere-castle-combat-field'),
    p('breunor-pluere','Contests the prolonged foot battle and is also wounded.','nigh two hours','pluere-castle-combat-field'),
    p('isoud-fair','Waits through the prolonged combat.',{from:'Breunor kills Tristram’s horse',text:'three or four sad strokes',reason:'The ongoing sword fight is the same public duel with no departure by the captive lady.'},'pluere-castle-combat-field'),
    g('pluere-custom-judgment-crowd','Remains at the prolonged trial of arms.',{from:'Breunor kills Tristram’s horse',text:'fell dead to the ground',reason:'The narrative continues the same arranged public battle without an intervening dispersal.'},'pluere-castle-combat-field'),
  ],'The two-boars comparison adds no animal participants. Breunor’s earlier victims are reported history, not corpses newly laid across this field.'],
  ['The wrestle and Breunor’s death','direct',[
    p('tristram','Overthrows Breunor in the grapple, unlaces the helm and beheads him.','struck off his head','pluere-castle-combat-field'),
    ['breunor-pluere','body','Is thrown down and beheaded after the long duel.','pluere-castle-combat-field','thrust Sir Breunor down grovelling'],
    p('isoud-fair','Survives the ordeal as the castle lord is killed.',{from:'The long battle on foot',text:'either were wounded sore',reason:'The final grapple directly concludes the witnessed duel; no removal of Isoud is stated.'},'pluere-castle-combat-field'),
    g('pluere-custom-judgment-crowd','Sees the duel end in its lord’s death.',{from:'The long battle on foot',text:'nigh two hours',reason:'The killing is the immediate culmination of the same public battle.'},'pluere-castle-combat-field'),
  ],'The comparison of Tristram’s size and Launcelot’s endurance is narrator background, not Launcelot physically attending. Breunor’s death is explicit and separate from his wife’s prior execution.'],
  ['The castle offers homage and asks an end to the custom','direct',[
    p('tristram','Accepts homage and agrees to remain to end the custom.','Sir Tristram granted thereto','pluere-castle-combat-field'),
    g('pluere-submitting-castle-community','Offers fealty and requests abolition of the deadly practice.','all they that longed to the castle','pluere-castle-combat-field'),
    p('isoud-fair','Remains with the victor after the public combat.',{from:'The wrestle and Breunor’s death',text:'struck off his head',reason:'The homage follows the duel’s conclusion without a departure by the rescued captive, who is explicitly still here in the next confrontation.'},'pluere-castle-combat-field'),
  ],'The submitting community overlaps the prior spectators rather than forming an additional complete population. Acceptance of a stay is not yet a recorded repeal or a permanent new kingship.'],
  ['News carried to the haut prince','direct',[
    p('pluere-parents-death-reporting-knight','Rides to the son and reports his parents’ deaths.','one of the knights of the castle rode',null),
    p('galahad-haut-prince','Receives news as Breunor’s son.','Sir Galahad, the haut prince',null),
  ],'The haut prince is not the later Grail-seeking son of Launcelot merely because Galahad is printed here. Galahad/Galahault nomenclature requires canonical review. Both parents are dead absent subjects of this report.'],
]},{book:8,chapter:27,scenes:[
  ['The haut prince and the King with the Hundred Knights arrive','direct',[
    p('galahad-haut-prince','Arrives and challenges Tristram to single combat.','proffered to fight with Sir Tristram','pluere-castle-prince-challenge'),
    p('hundred-knights-king','Arrives with the prince.','the king with the hundred knights with him','pluere-castle-prince-challenge'),
    p('tristram','Prepares for the mounted duel.','go unto battle on horseback','pluere-castle-prince-challenge'),
  ],'Tristram now has a mount despite his prior horse’s explicit death; its acquisition is unreported, so do not revive the old horse. The arriving king’s title alone does not yet specify a counted hundred accompanying men; an actual fellowship appears later.'],
  ['The half-day duel','direct',[
    p('tristram','Falls horse and man and fights on foot for nearly half a day, seriously wounded.','either were sore wounded','pluere-castle-prince-challenge'),
    p('galahad-haut-prince','Falls with his opponent and contests the prolonged sword fight.','near half a day','pluere-castle-prince-challenge'),
    p('hundred-knights-king','Remains nearby during his companion’s duel.',{from:'The haut prince and the King with the Hundred Knights arrive',text:'the king with the hundred knights with him',reason:'The king arrives with the prince and intervenes in this same continuing combat without a reported departure.'},'pluere-castle-prince-challenge'),
  ],'Both horses fall but none is stated dead here. Tristram’s new wounds follow the prior fight without any asserted intervening cure.'],
  ['The haut prince driven back','direct',[
    p('tristram','Presses the wounded prince back with doubled blows.','doubled his strokes','pluere-castle-prince-challenge'),
    p('galahad-haut-prince','Is driven close to defeat but not actually killed.','like to have been slain','pluere-castle-prince-challenge'),
    p('hundred-knights-king','Stays near the deteriorating fight before intervening.',{from:'The half-day duel',text:'near half a day',reason:'The prince’s retreat directly precedes the king’s intervention in the same battle.'},'pluere-castle-prince-challenge'),
  ],'Like to be slain is peril, not a death requiring resurrection when the prince next speaks.'],
  ['The many knights close upon Tristram','direct',[
    p('hundred-knights-king','Brings his company against the lone opponent.','With that came the king','pluere-castle-prince-challenge'),
    g('hundred-knights-king-pluere-assailants','Closes fiercely upon Tristram as a massed company.','all that fellowship went fiercely upon Sir Tristram','pluere-castle-prince-challenge'),
    p('tristram','Protests the unequal attack and accepts yielding rather than death.','more for the might of your men','pluere-castle-prince-challenge'),
    p('galahad-haut-prince','Demands surrender under threat of death.','thou must yield thee to me','pluere-castle-prince-challenge'),
  ],'The king’s title does not fix the exact current cohort size. Tristram submits to superior numbers, not an unambiguous defeat in the prior single duel.'],
  ['Tristram surrenders to the prince','direct',[
    p('tristram','Hands his sword pommel to the prince in surrender.','put the pommel in the hand','pluere-castle-prince-challenge'),
    p('galahad-haut-prince','Receives the surrendered sword.','of Sir Galahad','pluere-castle-prince-challenge'),
    p('hundred-knights-king','Continues assault despite the surrender gesture.','hard began to assail Sir Tristram','pluere-castle-prince-challenge'),
    g('hundred-knights-king-pluere-assailants','Remains close after forcing the surrender.',{from:'The many knights close upon Tristram',text:'all that fellowship went fiercely upon Sir Tristram',reason:'The sword handover follows directly under the same surrounding threat.'},'pluere-castle-prince-challenge'),
  ],'The pommel presentation is an actual sword handoff. The prince’s subsequent protection prevents this from being an executed captive.'],
  ['The prince protects Tristram’s life','direct',[
    p('galahad-haut-prince','Forbids any further touch because he has granted the captive life.','I have given this knight his life','pluere-castle-prince-challenge'),
    p('hundred-knights-king','Reproaches the prince for sparing his parents’ killer.','hath he not slain your father and your mother','pluere-castle-prince-challenge'),
    p('tristram','Receives the protection owed after surrender.','touch him','pluere-castle-prince-challenge'),
    g('hundred-knights-king-pluere-assailants','Is restrained by the prince’s prohibition.',{from:'Tristram surrenders to the prince',text:'hard began to assail Sir Tristram',reason:'The prohibition directly stops the same surrounding assault rather than dismissing its company.'},'pluere-castle-prince-challenge'),
  ],'Granting life here is mercy to a living captive, not resurrection. The dead parents remain absent subjects.'],
  ['The prince condemns his father’s custom','direct',[
    p('galahad-haut-prince','Explains why his father’s coercive custom mitigates blame for the killings.','a shameful custom and usage','pluere-castle-prince-challenge'),
    p('hundred-knights-king','Agrees the practice was shameful.','this was a shameful custom','pluere-castle-prince-challenge'),
    p('tristram','Remains the living captive whose actions are discussed.','this knight should have been slain','pluere-castle-prince-challenge'),
    g('hundred-knights-king-pluere-assailants','Stays checked while the leaders debate the custom.',{from:'The prince protects Tristram’s life',text:'I have given this knight his life',reason:'The explanation immediately follows the halt to their assault without a dispersal.'},'pluere-castle-prince-challenge'),
  ],'The prince says he avoided the old custom before, not that he was present at every earlier killing. His praise excepts the absent Launcelot. The explanation is not an editorial absolution for every action.'],
  ['Tristram names himself and his mission','direct',[
    p('galahad-haut-prince','Asks the captive’s name, origin and destination.','tell me thy name','pluere-castle-prince-challenge'),
    p('tristram','Names himself and explains the mission to bring Isoud to Mark.','my name is Sir Tristram de Liones','pluere-castle-prince-challenge'),
    p('isoud-fair','Is explicitly present as the intended bride awaiting onward travel.','here she is ready to go with me','pluere-castle-prince-challenge'),
    p('hundred-knights-king','Stays during the identity exchange.',{from:'The prince condemns his father’s custom',text:'this was a shameful custom',reason:'The prince’s inquiry directly continues the same confrontation after the king’s reply.'},'pluere-castle-prince-challenge'),
    g('hundred-knights-king-pluere-assailants','Remains at the scene of the protected captive’s disclosure.',{from:'The prince condemns his father’s custom',text:'a shameful custom and usage',reason:'The same checked company has no narrated departure before release terms are discussed.'},'pluere-castle-prince-challenge'),
  ],'Isoud’s current presence is now explicit; her precise position during the preceding half-day duel was not narrated. Mark and Anguish are absent principals, not present negotiators here.'],
  ['Release and the promise to seek Launcelot','direct',[
    p('galahad-haut-prince','Offers release for promised fellowship with Launcelot and pledges to abolish the castle custom.','never in all my days shall such customs be used','pluere-castle-prince-challenge'),
    p('tristram','Accepts and admits he first mistook the prince for Launcelot.','I weened ye had been Sir Launcelot','pluere-castle-prince-challenge'),
    p('isoud-fair','Shares the granted freedom to travel with her escort.','your fair lady with you','pluere-castle-prince-challenge'),
    p('hundred-knights-king','Remains during the agreed release.',{from:'Tristram names himself and his mission',text:'my name is Sir Tristram de Liones',reason:'The terms directly answer the identity disclosure in the same assembled confrontation.'},'pluere-castle-prince-challenge'),
    g('hundred-knights-king-pluere-assailants','Stays restrained as release is granted.',{from:'Tristram names himself and his mission',text:'here she is ready to go with me',reason:'The prince’s release concludes the same confrontation without a new attack or dispersal.'},'pluere-castle-prince-challenge'),
  ],'Launcelot fellowship is promised, not already achieved, and no return of the surrendered sword is explicitly narrated. The prince’s personal identity remains distinct from Grail Galahad pending Galahault/Galahad alias review.'],
]},{book:8,chapter:28,scenes:[
  ['Tristram prepares to leave the castle','direct',[
    p('tristram','Takes leave when ready and embarks.','took the sea',null),
  ],'The following return to reporting at the prince’s court and another sea departure compresses or restarts this embarkation. Do not invent an extra round trip to reconcile the narration.'],
  ['The tale of Gawaine’s capture by Carados','report',[],
    'News reaches Launcelot and Tristram of Carados capturing Gawaine. No delivery location or embodied messenger is supplied. Carados is called a mighty king and giantlike: do not automatically merge him with the Scottish King Carados, or treat the size comparison as a literal giant species. The ensuing rescue repeats an already reported killing and requires chronology review, not automatic resurrection.'],
  ['Launcelot finds the captive Gawaine','direct',[
    p('launcelot','Meets the captor and recognizes the bound Gawaine.','Sir Launcelot met with Sir Carados','launcelot-carados-gawaine-rescue-road'),
    p('carados-dolorous-tower','Carries Gawaine bound on his horse after the reported capture.','lay bound after him','launcelot-carados-gawaine-rescue-road'),
    p('gawaine','Asks rescue and says only Launcelot or Tristram could provide it.','Never so hard, said Sir Gawaine','launcelot-carados-gawaine-rescue-road'),
  ],'The embedded rescue tale is now directly narrated. Carados’s renewed activity after the earlier killing remains a source-order conflict or repeated tale, not a new duplicate body.'],
  ['Launcelot challenges the captor','direct',[
    p('launcelot','Demands the captive be put down and challenges Carados.','Lay down that knight','launcelot-carados-gawaine-rescue-road'),
    p('carados-dolorous-tower','Threatens the rescuer with the same treatment.','I will serve you in the same wise','launcelot-carados-gawaine-rescue-road'),
    p('gawaine','Remains bound on the captor’s horse.',{from:'Launcelot finds the captive Gawaine',text:'lay bound after him',reason:'The challenge directly arises from the same mounted encounter before the captive is set down next.'},'launcelot-carados-gawaine-rescue-road'),
  ],'Neither threat is already fulfilled. Gawaine’s continuing captivity is physical presence, not a remote report.'],
  ['Carados sets Gawaine on the ground','direct',[
    p('carados-dolorous-tower','Binds the captive hand and foot, throws him down and takes a spear.','threw him to the ground','launcelot-carados-gawaine-rescue-road'),
    p('gawaine','Lies bound on the ground before the duel.','bound Sir Gawaine hand and foot','launcelot-carados-gawaine-rescue-road'),
    p('carados-rescue-duel-squire','Supplies the captor’s spear.','his spear of his squire','launcelot-carados-gawaine-rescue-road'),
    p('launcelot','Waits for the opponent’s course.','departed from Sir Launcelot to fetch his course','launcelot-carados-gawaine-rescue-road'),
  ],'The captive is not freed by being laid down. The squire is a new explicit role without evidence of identity with another giant’s or king’s attendant.'],
  ['The mounted battle with Carados','direct',[
    p('launcelot','Breaks his spear and fights mounted with a sword for over an hour.','more than an hour','launcelot-carados-gawaine-rescue-road'),
    p('carados-dolorous-tower','Meets the rescuer and exchanges prolonged mounted blows.','brake their spears to their hands','launcelot-carados-gawaine-rescue-road'),
    ...[['gawaine','Remains bound on the ground while the rescue is contested.'],['carados-rescue-duel-squire','Waits at the same roadside duel after supplying the spear.']].map(([id,state])=>p(id,state,{from:'Carados sets Gawaine on the ground',text:'his spear of his squire',reason:'The course directly begins the arranged duel before the same captive and attendant; neither departs.'},'launcelot-carados-gawaine-rescue-road')),
  ],'Both remain mounted through the sword phase, not automatically dismounted after spear breaking. No horse death is supplied.'],
  ['Carados slain and Gawaine freed','direct',[
    p('launcelot','Pierces Carados’s skull, pulls him down, beheads him and unbinds Gawaine.','unbound Sir Gawaine','launcelot-carados-gawaine-rescue-road'),
    ['carados-dolorous-tower','body','Is pulled beneath the horse and beheaded after the skull blow.','launcelot-carados-gawaine-rescue-road','struck off his head'],
    p('gawaine','Is freed from his bonds after the captor’s death.','Sir Launcelot unbound Sir Gawaine','launcelot-carados-gawaine-rescue-road'),
    p('carados-rescue-duel-squire','Remains at the conclusion of the rescue duel.',{from:'The mounted battle with Carados',text:'brake their spears to their hands',reason:'The fatal blow directly ends the same mounted combat with no departure by the attending squire.'},'launcelot-carados-gawaine-rescue-road'),
  ],'The death is explicit; the prior Book VI report and Book VII active appearances must be reconciled as source chronology problems rather than an invented second Carados. Gawaine’s release does not state all injuries healed.'],
  ['The rescue reported to Tristram and the prince','direct',[
    p('tristram','Hears the rescue account and regrets that the embassy prevents seeking Launcelot now.','said Sir Tristram, an I had not this message',null),
    p('galahad-haut-prince','Receives the same rescue tale.','told to Sir Galahad',null),
    p('isoud-fair','Is present with the escort still bound to the marriage mission.','this fair lady',null),
  ],'This returns to the reporting frame after the directly narrated rescue. The apparent first embarkation versus this later report and final embarkation remains a compressed-sequence uncertainty. No named storyteller is invented.'],
  ['The arrival in Cornwall','summary',[
    p('tristram','Sails with Isoud and lands in Cornwall to meet the barons.','came into Cornwall','isoud-cornwall-marriage-landing'),
    p('isoud-fair','Arrives as Mark’s prospective bride.','Sir Tristram and La Beale Isoud','isoud-cornwall-marriage-landing'),
    g('mark-isoud-welcoming-barons','Meets the arriving pair.','all the barons met them','isoud-cornwall-marriage-landing'),
  ],'The meeting has no specified port. The wedding has not occurred until the next chapter.'],
]},{book:8,chapter:29,scenes:[
  ['Mark and Isoud’s wedding feast','summary',[
    p('mark','Marries Isoud with royal ceremony.','they were richly wedded','mark-isoud-wedding-court'),
    p('isoud-fair','Becomes Mark’s queen while continuing to love Tristram.','La Beale Isoud loved ever together','mark-isoud-wedding-court'),
    p('tristram','Receives the greatest praise in the wedding jousts while loving the bride.','Sir Tristram was most praised','mark-isoud-wedding-court'),
    g('mark-isoud-wedding-guests','Attends the feast and tournaments.','many lords and ladies','mark-isoud-wedding-court'),
  ],'Mark’s name and role are supplied by the immediate marriage mission and chapter heading. The actual marriage does not cure the enchanted attachment or imply the intended pair drank the already consumed potion. No named officiant is supplied.'],
  ['The plot against Bragwaine','direct',[
    p('bragwaine','Is sent for herbs, seized and left bound to a tree for three days.','bound feet and hand to a tree','bragwaine-forest-captivity-tree'),
    g('isoud-two-bragwaine-plotting-ladies','Assents to the envious plan against the chief attendant.','two ladies that were with Queen Isoud',null),
  ],'The two ladies’ assent is explicit, but the actual binders are not separately identified. Isoud is not named as an assenting conspirator. The three-day ordeal is dangerous, not Bragwaine’s death.'],
  ['Bragwaine rescued and taken to a nunnery','direct',[
    p('palamides','Finds and frees the captive and brings her for recovery.','brought her to a nunnery','bragwaine-recovery-nunnery'),
    p('bragwaine','Survives and is taken to recover at the nearby nunnery.','delivered her from the death','bragwaine-recovery-nunnery'),
  ],'Delivering from death means averting death, not resurrecting her. No nuns are individually witnessed or named and no exact abbey is supplied.'],
  ['Isoud mourns beside the well','direct',[
    p('isoud-fair','Misses her beloved attendant and goes alone to grieve by a forest well.','herself unto a well','isoud-bragwaine-mourning-well'),
  ],'Her distress reflects not knowing the attendant’s safety. The specified shared home country is a reason for affection, not a new journey to Ireland.'],
  ['Palamides asks a boon for Bragwaine’s return','direct',[
    p('palamides','Offers safe restoration in exchange for an unspecified boon and goes to fetch Bragwaine.','I shall bring her to you',null),
    p('isoud-fair','Grants too hastily in joy and agrees to wait half an hour.','suddenly unadvised she granted','isoud-bragwaine-mourning-well'),
  ],'The unspecified boon is not consent to leaving her husband or permanent custody by Palamides. The attendant remains at the nunnery until fetched.'],
  ['Bragwaine brought back reluctantly','direct',[
    p('palamides','Fetches the recovering attendant and returns with her.','lightly he came again','isoud-bragwaine-mourning-well'),
    p('bragwaine','Returns reluctantly because the queen’s service exposed her to danger.','half against her will','isoud-bragwaine-mourning-well'),
    p('isoud-fair','Rejoices at seeing her restored attendant.','the queen saw her','isoud-bragwaine-mourning-well'),
  ],'The recovery is sufficient for travel but no exact medical cure is supplied. Bragwaine’s reluctance matters and is not rewritten as a joyful voluntary return.'],
  ['The queen limits her promise to no evil','direct',[
    p('isoud-fair','Warns that her broad promise did not include doing evil.','none evil will I do','isoud-bragwaine-mourning-well'),
    p('palamides','Defers announcing the demand until before Mark.','before my lord your husband','isoud-bragwaine-mourning-well'),
    p('bragwaine','Remains after her restoration while the reward is discussed.',{from:'Bragwaine brought back reluctantly',text:'half against her will',reason:'The reward exchange immediately follows her return, without her departure.'},'isoud-bragwaine-mourning-well'),
  ],'The explicit no-evil limitation accompanies the earlier promise. No demand has yet been publicly stated or carried out.'],
  ['The claim brought before Mark','direct',[
    p('isoud-fair','Rides home to her husband as Palamides follows.','rode home to the king','tintagil-mark-court'),
    p('palamides','Follows and asks the king to judge his claim.','judge me the right','tintagil-mark-court'),
    p('mark','Agrees to hear the cause.','Tell me your cause','tintagil-mark-court'),
  ],'The outcome is not decided by the promise to hear him. Bragwaine’s exact onward position is not repeated by this compressed ride.'],
]},{book:8,chapter:30,scenes:[
  ['Palamides states the promise before Mark','direct',[
    p('palamides','Recites the broad boon promised for Bragwaine’s return.','I promised your Queen Isoud','tintagil-mark-court'),
    p('isoud-fair','Acknowledges the hasty promise prompted by her joy.','I promised him his asking','tintagil-mark-court'),
    p('mark','Says she should perform the promise.','ye perform your promise','tintagil-mark-court'),
  ],'Bragwaine’s return is past explanation. The queen’s prior no-evil reservation is not erased merely because this retelling omits it.'],
  ['The demand to lead the queen away','direct',[
    p('palamides','Demands to take the queen wherever he chooses.','lead her and govern her whereas me list','tintagil-mark-court'),
    p('mark','Permits the removal while expecting Tristram to rescue her.','deemed that he would rescue her','tintagil-mark-court'),
    p('isoud-fair','Stands present as the object of the demand.',{from:'Palamides states the promise before Mark',text:'I promised him his asking',reason:'The demand immediately follows her acknowledgment in the same hearing.'},'tintagil-mark-court'),
  ],'Mark’s strategic assent does not make the queen’s constrained departure free consent. Tristram is absent and not yet informed.'],
  ['Isoud rides away with Palamides','direct',[
    p('palamides','Takes the queen by the hand and carries her behind him.','set behind Palamides',null),
    p('isoud-fair','Says the promise puts her at disadvantage but expects honourable rescue.','thou hast me at advantage',null),
  ],'Her confidence of rescue is not affection for the captor or agreement to indefinite custody. They leave the court, with no precise road endpoint supplied.'],
  ['Tristram cannot be found','direct',[
    p('mark','Fails to find Tristram and laments the consequence of his own permission.','by mine own assent','tintagil-mark-court'),
    p('tristram','Is hunting in the forest during the failed summons.','he was in the forest an hunting','tristram-isoud-removal-hunting-forest'),
  ],'The two are spatially separate. The customary hunting explanation does not supply a named hunt companion or quarry; no embodied messenger is identified. Mark’s fear of the queen being devoured is not a witnessed injury.'],
  ['Lambegus offers to ride in Tristram’s stead','direct',[
    p('lambegus','Offers to rescue the queen and arms and rides in his lord’s place.','Sir Lambegus armed him, and rode after',null),
    p('mark','Thanks the volunteer and promises recognition.','Gramercy, said the king','tintagil-mark-court'),
  ],'Lambegus is Tristram’s knight, not Gouvernail under another name. The offered rescue is not an achieved victory.'],
  ['Lambegus challenges Palamides','direct',[
    p('lambegus','Overtakes, identifies himself and fights with spear and sword.','my name is Sir Lambegus','palamides-lambegus-rescue-road'),
    p('palamides','Leaves the queen aside and fights the rescuer, wishing it were Tristram.','Sir Palamides left the queen','palamides-lambegus-rescue-road'),
    p('isoud-fair','Is set aside near the fighting before her escape.','left the queen','palamides-lambegus-rescue-road'),
  ],'The broken spears do not kill either rider. Palamides learns the rescuer’s actual identity and cannot be recorded fighting Tristram here.'],
  ['Lambegus struck down and Isoud escapes','direct',[
    p('lambegus','Falls gravely wounded and deathlike, but alive.','like a dead knight','palamides-lambegus-rescue-road'),
    p('palamides','Finds the queen gone and grieves at losing her.','she was gone he nyst where','palamides-lambegus-rescue-road'),
    p('isoud-fair','Escapes while the knights fight, beyond the captor’s knowledge.','then she was gone',null),
  ],'The later discovery of Lambegus wounded confirms survival. The captor’s ignorance of her route is not the narrator’s claim she vanished magically.'],
  ['Adtherp finds Isoud at the well','direct',[
    p('isoud-fair','Reaches a well in despair and is rescued before entering the water.','thought to have drowned herself','isoud-suicide-intent-well'),
    p('adtherp','Finds and rescues the distressed queen at the well.','he rescued her','isoud-suicide-intent-well'),
  ],'The water is never entered. This forest well is distinct from the earlier mourning well.'],
  ['Adtherp brings Isoud to his castle','direct',[
    p('isoud-fair','Takes shelter in Adtherp’s nearby castle.','brought her to his castle','adtherp-castle-refuge'),
    p('adtherp','Brings the queen from the forest to his castle.','brought her to his castle','adtherp-castle-refuge'),
  ],'The sentence carries the queen and her rescuer into a new location.'],
  ['Adtherp rides to confront Palamides','direct',[
    p('adtherp','Arms after learning her identity, fights Palamides and is badly wounded and forced to explain.','Sir Palamides wounded him sore','adtherp-palamides-encounter-road'),
    p('palamides','Defeats the new defender and obtains the refuge’s location by force.','by force he made him to tell','adtherp-palamides-encounter-road'),
  ],'Isoud remains at the castle, not in this combat. The forced disclosure does not imply Adtherp willingly betrays her or dies here.'],
  ['The wounded knight gives the castle’s direction','direct',[
    p('palamides','Demands guidance under threat of death.','thou shalt die of my hands','adtherp-palamides-encounter-road'),
    p('adtherp','Cannot travel because of his wounds and supplies directions instead.','I am so wounded I may not follow','adtherp-palamides-encounter-road'),
  ],'He is left wounded, not killed. The queen is an absent protected person at the destination, not travelling beside them.'],
  ['The gates shut against Palamides','direct',[
    p('palamides','Reaches the refuge but is shut out.','came to the castle','adtherp-castle-gate-outside'),
    p('isoud-fair','Sees him from a window and orders the gates strongly shut.','she made the gates to be shut strongly','adtherp-castle-window-inside'),
  ],'The physical separation matters: the captor has not regained custody or entered her chamber. No named porter is supplied.'],
  ['Palamides waits at the gate','direct',[
    p('palamides','Unsaddles and unbridles his horse and sits at the shut gate in despair.','set himself down at the gate','adtherp-castle-gate-outside'),
    ['palamides-adtherp-gate-horse','animal','Is turned to pasture outside the castle.','adtherp-castle-gate-pasture','put his horse to pasture'],
  ],'Like a man out of his wit is a comparison, not a definitive diagnosis or death. The horse is alive and available for the later challenge.'],
]},{book:8,chapter:31,scenes:[
  ['Tristram learns that Isoud has gone','direct',[
    p('tristram','Returns, learns of the removal and orders immediate arms and horse.','he cried to Gouvernail','tintagil-tristram-rescue-departure'),
    p('gouvernail','Receives the urgent equipment order.','Haste thee that I were armed','tintagil-tristram-rescue-departure'),
  ],'His shame and anger follow new information; he was absent at the original hearing. No new injury or certain report of Lambegus’s death is given.'],
  ['Lambegus found and entrusted to a forester','direct',[
    p('tristram','Finds his wounded knight and carries him to a forester’s care.','bare him to a forester','lambegus-forester-refuge'),
    p('gouvernail','Rides with Tristram on the rescue search.','Sir Tristram and Gouvernail rode','lambegus-forester-refuge'),
    p('lambegus','Is found near death but alive and placed under care.','almost wounded to the death','lambegus-forester-refuge'),
    p('lambegus-caring-forester','Receives the wounded knight and the charge to keep him well.','charged him to keep him well','lambegus-forester-refuge'),
  ],'The earlier deathlike fall is confirmed nonfatal. The care arrangement does not itself provide an immediate full recovery.'],
  ['Adtherp reports Isoud’s safety','direct',[
    p('tristram','Finds the wounded defender and learns where the queen is sheltered.','Where is my lady','adtherp-palamides-encounter-road'),
    p('adtherp','Reports the prevented drowning, his own combat and her current refuge.','she is sure enough within my castle','adtherp-palamides-encounter-road'),
    p('gouvernail','Continues the search beside his lord.',{from:'Lambegus found and entrusted to a forester',text:'Sir Tristram and Gouvernail rode',reason:'The onward ride continues their shared rescue search without a dismissal or separate route.'},'adtherp-palamides-encounter-road'),
  ],'The prevented drowning is now told to Tristram. The queen’s safety is conditional on remaining inside, rather than a completed permanent release. Adtherp remains badly wounded.'],
  ['Palamides found at the gate','direct',[
    p('tristram','Sees the rival at the gate and sends his attendant to summon him.','bid him awake, and make him ready','adtherp-castle-gate-approach'),
    p('gouvernail','Receives the order to approach the seated rival.','Now go thou, Gouvernail','adtherp-castle-gate-approach'),
    p('palamides','Sits apparently sleeping while the horse grazes nearby.','sat at the gate sleeping','adtherp-castle-gate-outside'),
    ['palamides-adtherp-gate-horse','animal','Grazes in front of the seated knight.','adtherp-castle-gate-pasture','his horse pastured fast afore him'],
  ],'The characters have distinct approach and gate positions. Apparently sleeping is later qualified by deep study; do not impose a medical diagnosis.'],
  ['The first unanswered summons','direct',[
    p('gouvernail','Calls without response, returns and receives instructions to try again.','Gouvernail came again','adtherp-castle-gate-approach'),
    p('palamides','Is so absorbed that he does not hear the first call.','in such a study he heard not','adtherp-castle-gate-outside'),
    p('tristram','Orders the second summons using his own name as declared enemy.','tell him that I am here','adtherp-castle-gate-approach'),
  ],'Sleeping or mad is the attendant’s uncertain interpretation, not a confirmed diagnosis. No assault has begun.'],
  ['The second summons and Palamides arms','direct',[
    p('gouvernail','Touches the seated knight with the spear butt and gives the named challenge.','put upon him the butt of his spear','adtherp-castle-gate-outside'),
    p('palamides','Rises silently, saddles and bridles the horse and mounts with spear.','lightly he leapt upon','adtherp-castle-gate-outside'),
    p('tristram','Waits visibly nearby as the challenger named in the message.','Sir Tristram hoveth yonder','adtherp-castle-gate-approach'),
    ['palamides-adtherp-gate-horse','animal','Is retrieved from pasture, saddled, bridled and mounted.','adtherp-castle-gate-outside','gat his horse, and saddled him'],
  ],'The spear-butt nudge is not a stated wound. Palamides uses armour despite the former year-and-day oath; no elapsed interval is established here to resolve that continuity question.'],
  ['Palamides unhorsed and the sword battle','direct',[
    p('tristram','Unhorses the rival and contests a severe sword fight.','Tristram smote down Sir Palamides','adtherp-castle-rescue-duel-field'),
    p('palamides','Falls over his horse’s tail and fights back, receiving the worse wounds.','Palamides was much sorer wounded','adtherp-castle-rescue-duel-field'),
    p('isoud-fair','Watches the duel from the walls.','she lay on the walls and beheld them','adtherp-castle-walls'),
    p('gouvernail','Remains near the duel after carrying the challenge.',{from:'The second summons and Palamides arms',text:'put upon him the butt of his spear',reason:'The immediately ensuing course follows his summons outside the same gate, with no attendant departure.'},'adtherp-castle-rescue-duel-field'),
  ],'The queen is physically present on the wall, distinct from the fighting ground. The horse’s fall does not establish death, and the serious wounds are not yet cured.'],
  ['Isoud’s plea to spare Palamides','direct',[
    p('isoud-fair','Nearly swoons, comes down and asks Tristram to spare the rival she does not love.','besought Sir Tristram to fight no more','adtherp-castle-rescue-duel-field'),
    p('tristram','Protests possible shame but says he will follow her wishes.','I will be ruled by you','adtherp-castle-rescue-duel-field'),
    p('palamides','Remains alive and badly wounded as she seeks mercy.','spare this unhappy Saracen Palamides','adtherp-castle-rescue-duel-field'),
    p('gouvernail','Stays nearby as the queen comes down to end the duel.',{from:'Palamides unhorsed and the sword battle',text:'Tristram smote down Sir Palamides',reason:'Her plea interrupts the same witnessed combat without a departure by the attendant.'},'adtherp-castle-rescue-duel-field'),
  ],'Isoud predicts he will otherwise die and fears death before baptism; neither the predicted death nor conversion has happened. Near swooning is not an actual fatal collapse.'],
  ['The fight ends at Isoud’s request','direct',[
    p('tristram','Agrees to stop fighting for her sake.','I will leave fighting at this time','adtherp-castle-rescue-duel-field'),
    ...[['isoud-fair','Receives acceptance of her plea for mercy.'],['palamides','Is spared further combat under the queen’s request.'],['gouvernail','Remains as his lord ends the fight.']].map(([id,state])=>p(id,state,{from:'Isoud’s plea to spare Palamides',text:'besought Sir Tristram to fight no more',reason:'The brief answer directly accepts the interruption before any of the gathered party departs.'},'adtherp-castle-rescue-duel-field')),
  ],'Ending combat does not heal the serious wounds or restore the discarded year-and-day oath. The formal next condition is supplied in her ensuing charge.'],
  ['The exile and message to Guenever','direct',[
    p('isoud-fair','Orders Palamides to leave while she remains and gives a message naming the four lovers.','Sir Tristram de Liones and Queen Isoud','adtherp-castle-rescue-duel-field'),
    p('palamides','Accepts the unwelcome exile and errand to Guenever.','I will obey your commandment','adtherp-castle-rescue-duel-field'),
    ...[['tristram','Remains beside the queen during her terms to the spared rival.'],['gouvernail','Continues attending during the exile order.']].map(([id,state])=>p(id,state,{from:'The fight ends at Isoud’s request',text:'I will leave fighting at this time',reason:'The queen immediately sets the condition at the same concluded duel, without departure by master or attendant.'},'adtherp-castle-rescue-duel-field')),
  ],'Guenever and Launcelot are absent recipients or subjects, not present at this declaration. The message is commissioned, not yet delivered. Four lovers is Isoud’s exclusive formulation, not an exhaustive factual census of all love in the realm.'],
]},{book:8,chapter:32,scenes:[
  ['The queen brought home and Lambegus recovered','summary',[
    p('palamides','Leaves in sorrow under the queen’s command.','Sir Palamides departed',null),
    p('tristram','Brings Isoud to Mark and has Lambegus fetched home.','brought her again to King Mark','tintagil-mark-court'),
    p('isoud-fair','Returns to the royal household amid rejoicing.','her home-coming','tintagil-mark-court'),
    p('mark','Receives his restored queen.','King Mark','tintagil-mark-court'),
    p('lambegus','Is fetched from the forester and eventually makes a full recovery.','at the last he was well recovered','tintagil-mark-court'),
  ],'Lambegus’s recovery takes a long interval, not an immediate cure on arrival. Palamides’s assigned errand is not explicitly delivered in this departure.'],
  ['Andred watches the lovers','summary',[
    p('andred-tristram-cousin','Watches the lovers to catch and slander them.','Sir Andred, that was nigh cousin',null),
  ],'Andred/Andret is an explicit canonical alias question rather than an assumed additional cousin. Watching habitually does not place him in every private room or prove every anticipated accusation.'],
  ['Andred reports the window conversation','direct',[
    p('tristram','Talks with Isoud at a window under observation.','talked with La Beale Isoud in a window','tintagil-lovers-window'),
    p('isoud-fair','Shares the observed conversation.','La Beale Isoud','tintagil-lovers-window'),
    p('andred-tristram-cousin','Sees the exchange and reports it to Mark.','espied Sir Andred, and told it to the king','tintagil-mark-court'),
    p('mark','Receives the report of the window conversation.','told it to the king','tintagil-mark-court'),
  ],'Observation and report have distinct positions and need not put Mark beside the window until he approaches next. This cut gives conversation, not a witnessed sexual act.'],
  ['Tristram disarms Mark','direct',[
    p('mark','Approaches with a sword and attempts to strike the accused nephew.','would have stricken him','tintagil-lovers-window'),
    p('tristram','Runs under the raised blade and takes it away.','took it out of his hand','tintagil-lovers-window'),
    p('isoud-fair','Remains at the interrupted window conversation.',{from:'Andred reports the window conversation',text:'talked with La Beale Isoud in a window',reason:'Mark directly approaches the observed conversation; no departure by the queen is narrated before the interruption.'},'tintagil-lovers-window'),
  ],'The attempted sword strike does not inflict a stated wound. The weapon moves from Mark to Tristram, not to Andred.'],
  ['Mark’s men refuse to strike','direct',[
    p('mark','Orders his knights and men to kill Tristram without obtaining obedience.','I charge you slay this traitor','tintagil-lovers-window'),
    p('tristram','Is not attacked by the addressed household men.','not one would move','tintagil-lovers-window'),
    g('mark-refusing-window-household-men','Refuses to act on the killing order.','my knights and my men','tintagil-lovers-window'),
    p('isoud-fair','Stays at the interrupted meeting while the command is rejected.',{from:'Tristram disarms Mark',text:'took it out of his hand',reason:'The immediate cry follows the disarming without a change of setting or the queen’s departure.'},'tintagil-lovers-window'),
  ],'Their physical refusal is evidenced by the subsequent statement none would oppose him; the order is not a completed execution. No named knight is invented from the collective.'],
  ['The flat of the sword and Mark’s flight','direct',[
    p('tristram','Threatens then follows the fleeing king, striking five or six times with the sword flat.','five or six strokes flatling on the neck',null),
    p('mark','Runs and is knocked face-first down by the flat blows.','fall upon the nose',null),
  ],'The blows are actual blunt strikes, not a beheading or death. The chase moves away from the window; the queen and refusing men are not automatically carried into the pursuit.'],
  ['Tristram withdraws into the forest','direct',[
    p('tristram','Arms, takes horse and servant and rides into the forest.','rode into that forest','tristram-mark-quarrel-forest'),
    p('tristram-forest-withdrawal-man-role','Accompanies the master after the quarrel.','his man','tristram-mark-quarrel-forest'),
  ],'The unqualified man probably overlaps Gouvernail but requires a canonical role decision; it is not silently an additional permanent servant. No exact mount origin is supplied.'],
  ['The brothers and the wounded knights','direct',[
    p('tristram','Beheads one brother, mortally wounds the other and wounds thirty more.','thirty more there he wounded','tristram-mark-quarrel-forest'),
    ['tristram-mark-forest-first-brother','body','Is beheaded in the forest encounter.','tristram-mark-quarrel-forest','struck off the head of the one'],
    p('tristram-mark-forest-second-brother','Is mortally wounded and forced to carry his brother’s head to the king.','bear his brother’s head in his helm',null),
    g('tristram-thirty-forest-wounded-knights','Suffers wounds in the same sequence, without thirty confirmed deaths.','thirty more','tristram-mark-quarrel-forest'),
  ],'Two brothers plus thirty others are separate victims. The first brother’s body remains while his severed head travels with the second; no living duplicate is created from the carried head. The attendant is not expressly present in this later upon-a-day encounter.'],
  ['The messenger dies before Mark and Isoud','direct',[
    ['tristram-mark-forest-second-brother','body','Arrives with the message and dies before the royal pair.','tintagil-mark-court','he there died'],
    p('mark','Witnesses the wounded messenger’s death.','before the king','tintagil-mark-court'),
    p('isoud-fair','Is present when the mortally wounded knight dies.','and the queen','tintagil-mark-court'),
  ],'This is the second brother’s actual death after the journey. Tristram remains absent; his threat or message is not his physical appearance in court.'],
  ['Dinas counsels reconciliation','direct',[
    p('mark','Asks advice and agrees to summon Tristram for peace.','that we may be friends','tintagil-mark-court'),
    p('dinas-seneschal','Warns of Tristram’s strength and potential friends at Arthur’s court.','in especial Sir Dinas, the Seneschal','tintagil-mark-court'),
    g('mark-tristram-reconciliation-council','Advises a summons and warns of the knight’s support.','called his council unto him','tintagil-mark-court'),
  ],'Dinas overlaps the baronial council rather than counting as an extra full council. Arthur and Launcelot are absent references in a strategic warning, not present mediators. Mark’s outward peace does not establish he has ceased all hatred.'],
  ['Safe conduct and the return to court','summary',[
    p('tristram','Returns under safe conduct and joins the later hunting departure.','Sir Tristram came to the king',null),
    p('mark','Welcomes the nephew without rehearsing grievances and later goes hunting.','the king and the queen went a-hunting',null),
    p('isoud-fair','Joins the royal hunting party with Tristram.','and Sir Tristram',null),
    g('mark-tristram-reconciliation-council','Sends the safe-conduct summons.','the barons sent for Sir Tristram','tintagil-mark-court'),
  ],'The unmentioned past crimes are not undone by no rehearsal. The source moves from welcome to a hunt, so the named riders’ final endpoints remain open until the next camp.'],
]},{book:8,chapter:33,scenes:[
  ['The hunting camp beside the river','summary',[
    p('mark','Sets up the forest hunting camp with his queen.','The king and the queen made their pavilions','mark-riverside-hunting-camp'),
    p('isoud-fair','Stays with Mark in the riverside pavilions.','their tents in that forest beside a river','mark-riverside-hunting-camp'),
    g('mark-thirty-hunting-camp-jousters','Keeps thirty knights ready to meet arrivals.','ever thirty knights ready to joust','mark-riverside-hunting-camp'),
  ],'This new camp has a river but no supplied river name. The standing thirty are not automatically the thirty previously wounded by Tristram.'],
  ['Driant’s joust and Lamorak’s thirty victories','direct',[
    p('driant','Arrives, jousts well and eventually falls.','Sir Driant jousted right well','mark-riverside-hunting-jousts'),
    p('lamorak','Throws all thirty waiting knights, seriously wounding some.','there was not one of them but that he gave him a fall','mark-riverside-hunting-jousts'),
    g('mark-thirty-hunting-camp-jousters','Falls successively to Lamorak, with some serious injuries.','some of them were sore hurt','mark-riverside-hunting-jousts'),
  ],'All thirty are overthrown, not all thirty killed. Driant and Lamorak arrive together but are not a single anonymous two-knight body.'],
  ['Tristram identifies the tired knight','direct',[
    p('mark','Wonders who the successful jouster is.','I marvel, said King Mark','mark-riverside-hunting-jousts'),
    p('tristram','Names Lamorak and praises his reputation.','his name is Sir Lamorak de Galis','mark-riverside-hunting-jousts'),
  ],'The naming conversation is between observers. Lamorak remains the observed contestant rather than a speaker in this cut.'],
  ['Tristram objects to another challenge','direct',[
    p('mark','Wants a stronger challenge to stop the visiting knight leaving victorious.','unless that some of you meet with him better','mark-riverside-hunting-jousts'),
    p('tristram','Objects that both visiting rider and horse are already exhausted.','he and his horse are weary both','mark-riverside-hunting-jousts'),
  ],'Launcelot is an absent comparison for the day’s work, not arriving for another course. The weary mount is living, not disabled by an invented permanent condition.'],
  ['Mark commands the unfair joust','direct',[
    p('mark','Uses loyalty to himself and Isoud to require Tristram to joust.','take your arms and joust','mark-riverside-hunting-jousts'),
    p('tristram','Accepts reluctantly while stating the fresh-versus-weary unfairness.','against knighthood','mark-riverside-hunting-jousts'),
  ],'The fresh horse is Tristram’s current mount, not proof his entire previous mount history is healed. Isoud is invoked in the order without a fresh action or demonstrated assent by her.'],
  ['Lamorak and his horse thrown down','direct',[
    p('tristram','Arms, rides out and meets the exhausted opponent.','Sir Tristram armed him and took his horse','mark-riverside-hunting-jousts'),
    p('lamorak','Falls while still seated in his saddle.','he sitting in the saddle','mark-riverside-hunting-jousts'),
    ['lamorak-thirty-jousts-weary-horse','animal','Falls beneath Lamorak in the unequal course.','mark-riverside-hunting-jousts','Sir Lamorak’s horse fell to the earth'],
  ],'The horse falls but is not explicitly killed. The result is not proof of an equal-conditions superiority over the exhausted knight.'],
  ['Lamorak demands a fight on foot','direct',[
    p('lamorak','Dismounts, draws sword and repeatedly demands a foot fight.','Alight, thou knight','mark-riverside-hunting-jousts'),
    p('tristram','Names himself, admits wrongdoing and refuses further combat.','this that I have done to you was against my will','mark-riverside-hunting-jousts'),
  ],'The mare’s-son and queen’s-son contrast is rhetoric about mount and rider, not two newly appearing offspring. Lamorak learns the explicit name during the refusal. No sword battle follows here.'],
  ['Tristram refuses and Lamorak promises repayment','direct',[
    p('tristram','Acknowledges the grievance and persists in refusing combat.','me forthinketh of that I have done','mark-riverside-hunting-jousts'),
    p('lamorak','Promises to repay the affront when he can.','I shall quit you','mark-riverside-hunting-jousts'),
  ],'The threat sets up future retaliation, not a performed revenge or a reconciliation. Their physical wounds and mount condition are not magically reset by the conversation.'],
]},{book:8,chapter:34,scenes:[
  ['Lamorak meets Morgan’s horn bearer','direct',[
    p('lamorak','Leaves with Driant and forces the horn bearer to explain the mission.','by force Sir Lamorak made that knight','lamorak-morgan-horn-road'),
    p('driant','Accompanies Lamorak on the road encounter.','with Sir Driant','lamorak-morgan-horn-road'),
    p('morgan-fidelity-horn-bearer','Carries Morgan’s magical horn intended for Arthur’s court.','a knight that was sent from Morgan le Fay','lamorak-morgan-horn-road'),
  ],'The claimed fidelity test and intended humiliation of Guenever and Launcelot explain the object, not their physical presence. Morgan is an absent sender. The horn is not a universally reliable adjudication of sexual conduct.'],
  ['The horn diverted to Mark','direct',[
    p('lamorak','Threatens the bearer with death unless he takes the horn to Mark as revenge on Tristram.','or else choose thou to die for it','lamorak-morgan-horn-road'),
    p('morgan-fidelity-horn-bearer','Receives the coerced change of destination.','thou shalt bear that horn unto King Mark','lamorak-morgan-horn-road'),
    p('driant','Stays at his companion’s coercive instruction.',{from:'Lamorak meets Morgan’s horn bearer',text:'with Sir Driant',reason:'The command directly follows the forced explanation with no departure by Lamorak’s companion.'},'lamorak-morgan-horn-road'),
  ],'The horn’s custody stays with the bearer; Lamorak controls its destination rather than necessarily taking possession. Mark is not yet present.'],
  ['The horn’s test at Mark’s court','direct',[
    p('morgan-fidelity-horn-bearer','Delivers the horn and attributes the diversion to Lamorak.','brought him that rich horn','tintagil-mark-court'),
    p('mark','Requires Isoud and one hundred ladies to drink.','the king made Queen Isoud to drink','tintagil-mark-court'),
    p('isoud-fair','Is subjected to the magical drinking test.','Queen Isoud','tintagil-mark-court'),
    g('mark-horn-hundred-tested-ladies','Undergoes the test with only four clean drinkers in the stated tested set.','an hundred ladies','tintagil-mark-court'),
  ],'The count phrasing may include or add the queen to the hundred; preserve it without inventing an exact failed total. The four passing women are an unnamed subset, not four additional participants. Isoud’s individual spill is not separately described.'],
  ['The barons prevent the burning','direct',[
    p('mark','Swears that the queen and other women should be burned.','she should be burnt and the other ladies','tintagil-mark-court'),
    g('mark-horn-protecting-barons','Rejects execution on a sorcerous object’s evidence and denounces Morgan’s strife.','they would not have those ladies burnt','tintagil-mark-court'),
    g('mark-horn-vowing-knights','Vows hostility if it encounters Morgan.','many knights made their avow','tintagil-mark-court'),
    p('isoud-fair','Is protected from the threatened burning after the test.',{from:'The horn’s test at Mark’s court',text:'the king made Queen Isoud to drink',reason:'The royal threat and baronial refusal immediately follow the same public test without a removal of the queen.'},'tintagil-mark-court'),
    g('mark-horn-hundred-tested-ladies','Remains the present group threatened and defended.',{from:'The horn’s test at Mark’s court',text:'an hundred ladies',reason:'The sentence and rejection directly respond to these women’s test, not a new absent set.'},'tintagil-mark-court'),
  ],'No burning occurs. The denouncing barons and vowing knights may overlap. Their claims about Morgan are their explanation; no attack on the absent sorceress is performed here.'],
  ['Tristram resolves to repay Lamorak','direct',[
    p('tristram','Understands the horn was intended as an affront and plans revenge.','he thought to requite Sir Lamorak',null),
  ],'This is anger and intention, not a fresh encounter with Lamorak or an injury already inflicted. The exact room in which Tristram learns of the horn is not supplied.'],
  ['Andred watches the nightly visits','summary',[
    p('tristram','Continues visiting the queen when he can.','used daily and nightly to go','tintagil-isoud-private-setting'),
    p('isoud-fair','Receives the secret visits.','to Queen Isoud','tintagil-isoud-private-setting'),
    p('andred-tristram-cousin','Watches and finally detects the hour of one visit.','espied the hour and the time','tintagil-isoud-watch-position'),
  ],'The habitual visits and particular surveillance span time. Watching does not automatically place Andred inside the bedchamber, and no witness is invented for each prior visit.'],
  ['The lovers surprised at midnight','direct',[
    p('andred-tristram-cousin','Assembles twelve knights and surprises the lovers at midnight.','Sir Andred gat unto him twelve knights','tintagil-isoud-bedchamber'),
    g('andred-twelve-capturing-knights','Seizes and binds Tristram until day.','kept until day','tintagil-isoud-bedchamber'),
    p('tristram','Is taken naked in bed and bound hand and foot.','taken naked abed','tintagil-isoud-bedchamber'),
    p('isoud-fair','Is discovered in bed with Tristram.','with La Beale Isoud','tintagil-isoud-bedchamber'),
  ],'Andred plus twelve are the capturing force, not twelve including a newly inferred king. The text binds Tristram; it does not explicitly bind Isoud in this cut.'],
  ['Tristram led to the chapel on the sea rocks','direct',[
    p('tristram','Is led under assent of Mark, Andred and some barons to judgment at the sea-rock chapel.','led unto a chapel','tristram-sea-rock-chapel-approach'),
  ],'The assent of absent principals does not prove Mark physically accompanies the procession. The escort count and Andred’s current presence are supplied next.'],
  ['Tristram appeals to Cornwall’s knights','direct',[
    p('tristram','Appeals from his bonds to the country’s debt for his tribute victory.','led bounden with forty knights','tristram-sea-rock-chapel-approach'),
    g('tristram-forty-chapel-escort','Conducts the prisoner and hears his plea.','forty knights','tristram-sea-rock-chapel-approach'),
  ],'The forty may include the prior twelve captors; do not add them as fifty-two guaranteed separate men. Tristram believes death unavoidable but has not died. His prowess boast is his plea, not a global editor-certified ranking.'],
  ['Andred threatens the prisoner','direct',[
    p('andred-tristram-cousin','Denounces the plea, draws his sword and attempts to kill the bound man.','he drew his sword, and would have slain him','tristram-sea-rock-chapel-approach'),
    p('tristram','Reproaches his kinsman and challenges his ability in a fair encounter.','thou shouldst be my kinsman','tristram-sea-rock-chapel-approach'),
    g('tristram-forty-chapel-escort','Remains around the threatened prisoner.',{from:'Tristram appeals to Cornwall’s knights',text:'led bounden with forty knights',reason:'Andred’s reply interrupts the same escorted appeal, before the prisoner breaks free.'},'tristram-sea-rock-chapel-approach'),
  ],'The attempted execution is prevented in the next action, not a completed death. Andred is part of this escorting party rather than an extra forty-one independently counted men.'],
  ['Tristram frees his hands and takes Andred’s sword','direct',[
    p('tristram','Pulls the two restrainers inward, frees his hands, seizes the sword and kills ten knights.','killed ten knights','tristram-sea-rock-chapel-approach'),
    p('andred-tristram-cousin','Loses the sword and falls under Tristram’s blow.','Sir Andred that he fell to the earth','tristram-sea-rock-chapel-approach'),
    g('tristram-chapel-two-hand-restrainers','Is pulled inward as the bound prisoner breaks loose.','fast bounden unto two knights','tristram-sea-rock-chapel-approach'),
    ['tristram-chapel-ten-slain-knights','body','Lies killed in the escape fight.','tristram-sea-rock-chapel-approach','killed ten knights'],
    g('tristram-chapel-remaining-escort','Continues the confrontation after ten of the escort are slain.','so Sir Tristram fought','tristram-sea-rock-chapel-approach'),
  ],'The two restrainers and ten slain may overlap the original forty; they are not extra cohorts to add. Andred falls but is not called dead, consistent with the later crowd rallying to him. The forty-live cohort must not persist unchanged after the ten deaths.'],
  ['The chapel held against the gathering crowd','direct',[
    p('tristram','Holds the chapel against the gathering opposition.','gat the chapel and kept it mightily','tristram-sea-rock-chapel-interior'),
    p('andred-tristram-cousin','Is the living focus of the crowd’s rally.','drew fast unto Sir Andred','tristram-sea-rock-chapel-outside'),
    g('andred-over-hundred-chapel-crowd','Gathers outside in a crowd over one hundred.','more than an hundred','tristram-sea-rock-chapel-outside'),
  ],'The crowd may include survivors of the escort, not a guaranteed hundred newcomers. The threshold separation between defender and opposition matters. Andred has not died from the prior fall.'],
  ['The leap through the window to the sea rocks','direct',[
    p('tristram','Bars the door, breaks window bars and leaps naked onto the sea crags beyond reach.','fell upon the crags in the sea','tristram-sea-crags-below-chapel'),
    p('andred-tristram-cousin','Cannot reach the fugitive on the rocks.','might get to him at that time','tristram-sea-rock-chapel-outside'),
    g('andred-over-hundred-chapel-crowd','Cannot get at the escaped prisoner.','nor none of his fellows','tristram-sea-rock-chapel-outside'),
  ],'The leap is not a drowning or proven fatal fall. The broken window supplies a physical escape route; no teleportation, recovered armour or new mount is invented.'],
]},{book:8,chapter:35,scenes:[
  ['Tristram’s men search the rocks','direct',[
    p('gouvernail','Searches after the opposition departs and welcomes news of the escape.','Gouvernail','tristram-sea-crags-search'),
    p('lambegus','Joins the search as a recovered follower.','Sir Lambegus','tristram-sea-crags-search'),
    p('sentraille-lushon','Searches with the other two men for his master.','Sir Sentraille de Lushon','tristram-sea-crags-search'),
  ],'The crowd’s prior departure is stated, not a fresh search by its members. The master is not physically found until the next cut. Lambegus’s earlier complete recovery allows his activity without resurrection.'],
  ['Tristram pulled up with towels','direct',[
    p('tristram','Is found alive on the rocks and hauled up with towels.','on the rocks they found him','tristram-sea-crags-rescue-top'),
    ...[['gouvernail','Helps find and pull his master up.'],['lambegus','Assists the rescue from the rocks.'],['sentraille-lushon','Joins the towel-assisted lifting.']].map(([id,state])=>p(id,state,{from:'Tristram’s men search the rocks',text:'Sir Sentraille de Lushon',reason:'They who find and haul him are the three searchers just enumerated, with no new rescue party introduced.'},'tristram-sea-crags-rescue-top')),
  ],'Towels are the actual rescue equipment. No fall wound or complete cure is separately asserted by finding him alive.'],
  ['The queen found in a lazar-cote','direct',[
    p('tristram','Asks where Isoud is and resolves to remove her from the reported confinement.','asked them where was La Beale Isoud','tristram-sea-crags-rescue-top'),
    p('gouvernail','Reports that the queen has been put in a lazar-cote.','she is put in a lazar-cote','tristram-sea-crags-rescue-top'),
    ...[['lambegus','Hears his master’s question after helping the rescue.'],['sentraille-lushon','Remains with the rescued master and fellow searchers.']].map(([id,state])=>p(id,state,{from:'Tristram pulled up with towels',text:'on the rocks they found him',reason:'The question immediately follows the three men’s rescue with no departure by either knight.'},'tristram-sea-crags-rescue-top')),
  ],'Isoud’s location is reported, not her presence on the rocks. Confinement in a leper-house does not establish she has leprosy. Tristram’s former belief Andred’s men took her is not a separate witnessed event.'],
  ['The rescue to the forest manor','direct',[
    p('tristram','Takes the followers, fetches Isoud and shelters with her in a forest manor.','brought her into a forest to a fair manor','tristram-isoud-forest-manor'),
    p('isoud-fair','Is removed from the lazar-cote to live with Tristram at the manor.','fetched her away','tristram-isoud-forest-manor'),
    ...[['gouvernail','Accompanies the queen’s rescue to the manor.'],['lambegus','Helps escort the fugitives to refuge.'],['sentraille-lushon','Travels with his master’s rescue company.']].map(([id,state])=>p(id,state,'he took his men','tristram-isoud-forest-manor')),
  ],'The men are the three just established searchers. No separately witnessed resident lepers, guards, manor owner or forced assault on a named jailer is invented.'],
  ['Only Gouvernail remains','direct',[
    p('tristram','Sends his men away because he cannot presently support them.','bad his men go from him','tristram-isoud-forest-manor'),
    p('gouvernail','Stays when the other followers depart.','all save Gouvernail','tristram-isoud-forest-manor'),
    ...[['lambegus','Leaves under his master’s dismissal.'],['sentraille-lushon','Departs with the dismissed followers.']].map(([id,state])=>p(id,state,'they departed all save Gouvernail',null)),
    p('isoud-fair','Remains living with Tristram at the refuge.',{from:'The rescue to the forest manor',text:'brought her into a forest to a fair manor',reason:'The dismissal concerns the men, not the queen whose refuge continues until Mark arrives.'},'tristram-isoud-forest-manor'),
  ],'Departure is not death or abandonment by Gouvernail. Only the two named knight followers leave this established small company; no invented number of additional permanent servants is supplied.'],
  ['The poisoned arrow and the archer’s death','direct',[
    p('tristram','Is shot through the shoulder while asleep, rises and kills the shooter.','shot him through the shoulder with an arrow','tristram-poison-arrow-forest'),
    ['tristram-avenging-forest-archer','body','Shoots his brother’s killer and is killed in return.','tristram-poison-arrow-forest','killed that man'],
  ],'The archer’s brother is an absent past victim with no named match to the earlier two brothers. Poison is disclosed in the later wound account; the source does not identify a named conspirator supplying it. Gouvernail is not expressly on this solitary excursion.'],
  ['Mark takes Isoud from the manor','direct',[
    p('mark','Comes with knights to kill Tristram, finds him absent and takes the queen home under strict confinement.','there he took La Beale Isoud home','tintagil-isoud-strict-confinement'),
    p('isoud-fair','Is taken from the refuge and barred from communication with Tristram.','kept her strait','tintagil-isoud-strict-confinement'),
    g('mark-forest-manor-seizing-knights','Accompanies the armed expedition to the refuge.','with many knights',null),
  ],'The intended murder fails because Tristram is away. The passive informant is unnamed, and Gouvernail’s whereabouts during the seizure are not supplied. A communication ban is not proof the later mediated message is impossible.'],
  ['Tristram returns to the horse tracks','direct',[
    p('tristram','Returns to the manor, infers Isoud’s removal from horse tracks and suffers long from the poisoned arrow.','the arrow that he was hurt withal was envenomed','tristram-isoud-forest-manor'),
  ],'The wound is the archer’s shoulder injury, distinct from the healed Irish spear wound. Tracks disclose her absence but do not identify every rider or prove Tristram witnessed the seizure.'],
  ['The message directing Tristram to Brittany','direct',[
    p('bragwaine-cousin-healing-message-lady','Carries Isoud’s instruction to seek Howell’s daughter in Brittany.','she came to Sir Tristram','tristram-isoud-forest-manor'),
    p('tristram','Receives the advice that Isoud of the White Hands can heal the arrow injury.','there ye shall find his daughter','tristram-isoud-forest-manor'),
  ],'The messenger is Bragwaine’s cousin, not Bragwaine herself or the earlier wise lady automatically. The queen communicates through a mediated exception to the strict ban; no invented escape or magical messaging is supplied. The second Isoud is a different named woman.'],
  ['The voyage and healing by Isoud of the White Hands','summary',[
    p('tristram','Sails to Brittany and receives the cure for the poisoned shoulder.','within a while she healed him','howell-brittany-healing-court'),
    p('gouvernail','Travels with his master to the healing court.','Sir Tristram and Gouvernail gat them shipping','howell-brittany-healing-court'),
    p('howell-brittany','Welcomes the famous visitor and hears his request.','King Howel wist','howell-brittany-healing-court'),
    p('isoud-white-hands','Heals the visitor’s poisoned wound as Howell’s daughter.','help of your daughter','howell-brittany-healing-court'),
  ],'This Isoud is not Mark’s queen under a colour disguise. Her father’s Howel/Howell spellings need canonical linking, but the presence of Tristram’s stepmother’s father with a similar title does not by itself settle generation or chronology. The cure is actual, with no precise duration supplied.'],
]},{book:8,chapter:36,scenes:[
  ['Grip’s war and Kehydius’ wound','summary',[
    p('grip','Makes war on Howel and besieges him.','this earl made great war','howell-grip-siege-outside'),
    p('howell-brittany','Is pressed into a siege by Grip’s forces.','put the king to the worse','howell-grip-besieged-town'),
    p('kehydius','Is gravely wounded while issuing from the town.','nigh to the death','howell-grip-besieged-town'),
  ],'Near death does not kill Kehydius, who participates later. No besieged town name, precise host count or named attacker causing his wound is supplied.'],
  ['The counsel to ask Tristram’s aid','direct',[
    p('gouvernail','Advises Howel to seek his master’s help.','Gouvernail went to the king','howell-grip-besieged-town'),
    p('howell-brittany','Accepts the counsel.','I will do by your counsel','howell-grip-besieged-town'),
  ],'Tristram is the absent proposed helper, not yet a third speaker in this exchange.'],
  ['Howel requests Tristram’s service','direct',[
    p('howell-brittany','Asks for military aid because Kehydius cannot take the field.','my son, Sir Kehydius, may not go','howell-grip-besieged-town'),
    p('tristram','Agrees to take the field and do what he can.','I will go to the field','howell-grip-besieged-town'),
  ],'Kehydius’s disability is reported here without physically placing him in this consultation. No prior marriage to Howel’s daughter has yet occurred.'],
  ['Grip slain and the siege overcome','direct',[
    p('tristram','Issues with a company and kills Grip and over one hundred knights.','with his own hands','howell-grip-battlefield'),
    ['grip','body','Is killed personally by Tristram.','howell-grip-battlefield','he slew the Earl Grip'],
    ['grip-over-hundred-slain-knights','body','Is killed in the same day’s battle beyond the named earl.','howell-grip-battlefield','more than an hundred knights he slew that day'],
    g('tristram-howell-relief-fellowship','Joins the sortie under Tristram.','such fellowship as he might make','howell-grip-battlefield'),
  ],'The earl and over a hundred knights are actual fatalities, unlike tournament falls. The vague outgoing company has no supplied fixed number or guaranteed individual survival roster.'],
  ['Tristram declines Howel’s kingdom','direct',[
    p('howell-brittany','Embraces the victor and offers his whole kingdom.','all my kingdom I will resign','howell-brittany-victory-reception'),
    p('tristram','Declines the kingdom and cites gratitude for the daughter’s cure.','God defend','howell-brittany-victory-reception'),
    g('howell-tristram-victory-procession','Receives the returning victor ceremonially.','received worshipfully with procession','howell-brittany-victory-reception'),
  ],'The refused offer does not make Tristram king or transfer Howel’s crown. The daughter is an absent reason for gratitude until the next marriage passage.'],
  ['The marriage to Isoud of the White Hands','summary',[
    p('howell-brittany','Promotes the match through great offers and hospitality.','great means of King Howel','howell-brittany-tristram-wedding'),
    p('kehydius','Joins his father in promoting his sister’s marriage.','Kehydius his son','howell-brittany-tristram-wedding'),
    p('tristram','Develops affection, nearly forsakes his first love and actually marries White Hands.','at the last they were wedded','howell-brittany-tristram-wedding'),
    p('isoud-white-hands','Marries the guest whose wound she healed.','Isoud la Blanche Mains','howell-brittany-tristram-wedding'),
  ],'This is a completed marriage, not a disguise of Mark’s queen. Kehydius is alive after the earlier grave wound, with no exact medical cure specified. Almost forsaken does not mean Tristram has wholly ceased loving La Beale Isoud.'],
  ['The unconsummated wedding night','direct',[
    p('tristram','Remembers his earlier love and limits intimacy to embraces and kisses.','never thought nor had ado with her','tristram-white-hands-wedding-bedchamber'),
    p('isoud-white-hands','Shares the bed and is said not to know pleasure beyond kissing and embracing.','the lady weened there had been no pleasure','tristram-white-hands-wedding-bedchamber'),
  ],'The French-book attribution explicitly makes this marriage unconsummated at this point. The remembered queen is absent; the bride’s reported belief does not create a new medical condition or nullify the performed marriage editorially.'],
  ['Suppinabiles brings the news to Launcelot','direct',[
    p('suppinabiles','Sails to England and tells Launcelot of the marriage.','his name was Suppinabiles','arthur-suppinabiles-marriage-news-court'),
    p('launcelot','Receives the news from the Breton knight.','there he met with Sir Launcelot','arthur-suppinabiles-marriage-news-court'),
  ],'Arthur’s court is the setting, but Arthur is not separately witnessed in this exchange. The messenger is distinct from Hebes and Gouvernail.'],
  ['Launcelot condemns Tristram’s marriage','direct',[
    p('launcelot','Condemns the marriage as disloyalty and declares future enmity.','as his mortal enemy','arthur-suppinabiles-marriage-news-court'),
    p('suppinabiles','Receives the hostile message for Tristram.','say ye him this','arthur-suppinabiles-marriage-news-court'),
  ],'This is Launcelot’s moral judgment and threatened future hostility, not a present duel or a death. Tristram and both Isouds remain absent.'],
]},{book:8,chapter:37,scenes:[
  ['Suppinabiles reports Launcelot’s enmity','direct',[
    p('suppinabiles','Returns to Brittany and delivers the hostile message.','departed Sir Suppinabiles unto Brittany','howell-brittany-tristram-news-reception'),
    p('tristram','Regrets losing the fellowship he most desired.','That me repenteth','howell-brittany-tristram-news-reception'),
  ],'Launcelot’s words are reported at a distance. The declared enmity must not create his physical presence at the Breton court.'],
  ['Tristram’s grief at the report','direct',[
    p('tristram','Laments and feels shame at the knights’ judgment.','made great moan','howell-brittany-tristram-news-reception'),
    p('suppinabiles','Remains at the immediate reaction to his report.',{from:'Suppinabiles reports Launcelot’s enmity',text:'departed Sir Suppinabiles unto Brittany',reason:'The grief follows the delivered message directly, without a dismissal or departure by its bearer.'},'howell-brittany-tristram-news-reception'),
  ],'Emotional distress does not establish a new bodily injury or an actual reconciliation with the absent Launcelot.'],
  ['The letters between Isoud and Guenever','summary',[
    p('isoud-fair','Writes to Guenever complaining of the Breton marriage.','La Beale Isoud made a letter','tintagil-isoud-letter-writing'),
    p('guenever','Replies with comfort and a speculative sorcery explanation and prediction of renewed love.','Queen Guenever sent her another letter',null),
  ],'The women exchange letters from separate locations. Guenever’s speculation is not proof White Hands used sorcery; the marriage narrative gave persuasion and hospitality. No named courier or physically shared chamber is invented.'],
  ['Lamorak’s shipwreck and the fishermen’s rescue','direct',[
    p('lamorak','Survives the wreck, swims and is rescued with difficulty.','fishers of the Isle of Servage took him up','servage-lamorak-rescue-shore'),
    ['lamorak-drowned-servage-squire','body','Survives the initial wreck with his lord but then drowns.','servage-lamorak-wreck-water','his squire was drowned'],
    g('servage-lamorak-rescuing-fishers','Hauls out and labours to save the exhausted swimmer.','great labour to save Sir Lamorak’s life','servage-lamorak-rescue-shore'),
  ],'Perished all may describe vessel and company together; do not invent a numbered list of drowned crew. The rescuing shipmen are not automatically the earlier perished crew. Lamorak is ill from the sea but alive.'],
  ['The fishermen describe Nabon’s cruelty','direct',[
    g('servage-lamorak-rescuing-fishers','Reports the island lord’s hostility and Nanowne’s dismembering death.','these fishers told Sir Lamorak','servage-lamorak-rescue-shore'),
    p('lamorak','Hears the account while recovering from the wreck.','told Sir Lamorak all the guise','servage-lamorak-rescue-shore'),
  ],'Nabon is called a mighty giant and named lord, but is not physically meeting the patient yet. Nanowne’s death is a reported past killing, not a body present at the shore or a current execution.'],
  ['Lamorak vows to acknowledge Arthur when recovered','direct',[
    p('lamorak','Names the dead knight as his cousin and vows to acknowledge Arthur when fit.','I will that ye tell him','servage-lamorak-rescue-shore'),
    g('servage-lamorak-rescuing-fishers','Warns that hiding a visitor would cost their lives.','we should die for your sake','servage-lamorak-rescue-shore'),
  ],'The threat to the fishers is prospective, not their execution. Lamorak’s desired recovery is not completed by his vow. Arthur and the dead cousin remain absent.'],
]},{book:8,chapter:38,scenes:[
  ['The pleasure barge driven to Servage','summary',[
    p('tristram','Takes a small pleasure barge and is blown to Servage on the Welsh coast.','wind drove them in to the coast of Wales','servage-tristram-barge-coast'),
    p('isoud-white-hands','Sails with her husband on the coastal outing.','his wife Isoud La Blanche Mains','servage-tristram-barge-coast'),
    p('kehydius','Accompanies his sister and her husband.','Sir Kehydius her brother','servage-tristram-barge-coast'),
  ],'The explicit Welsh coast is retained rather than attaching Servage to Brittany on a modern map. Lamorak’s existing presence on the island is scene-setting, not a fourth person aboard the barge.'],
  ['Isoud injured in the wreck','direct',[
    p('isoud-white-hands','Is hurt in the broken barge and reaches the forest with the others.','Dame Isoud was hurt','servage-tristram-wreck-forest'),
    ...[['tristram','Escapes the wreck into the forest with his wife.'],['kehydius','Gets ashore into the forest with the married pair.']].map(([id,state])=>p(id,state,'they gat into the forest','servage-tristram-wreck-forest')),
  ],'No exact injury or unconsciousness is specified for the wife. The three escape; no crew or additional casualty is supplied.'],
  ['Sagwarides offers friendship','direct',[
    p('tristram','Meets and salutes the former rival at a well.','either saluted other','servage-sagwarides-well'),
    p('segwarides','Recognizes Tristram, recalls their grievance and offers mutual help.','Sir, said Sagwarides','servage-sagwarides-well'),
    p('sagwarides-servage-well-maiden','Is with Sagwarides at the well.','Sagwarides and a damosel','servage-sagwarides-well'),
    ...[['isoud-white-hands','Remains with the shipwrecked party while hurt.'],['kehydius','Stays with his sister and Tristram at the well encounter.']].map(([id,state])=>p(id,state,{from:'Isoud injured in the wreck',text:'they gat into the forest',reason:'The next clause brings the same escaped party to the well without any departure or separation.'},'servage-sagwarides-well')),
  ],'The explicit shared grievance identifies Sagwarides with the earlier Segwarides rather than an unrelated new man. The maiden is not automatically his wife, Isoud or the next Cornish hostess. His disparaging light-lady description is his judgment.'],
  ['The Cornish lady describes the valley','direct',[
    p('segwarides','Conducts Tristram to a nearby Cornish lady.','brought Sir Tristram to a lady','servage-cornish-lady-household'),
    p('tristram','Hears the dangers and vows to free Servage.','shall deliver this woful Isle','servage-cornish-lady-household'),
    p('servage-cornish-hostess','Describes the valley’s capture and killing of visiting knights.','a lady there by that was born in Cornwall','servage-cornish-lady-household'),
    ...[['isoud-white-hands','Continues with the shipwrecked household seeking shelter.'],['kehydius','Stays with his sister and host party.']].map(([id,state])=>p(id,state,{from:'Sagwarides offers friendship',text:'either saluted other',reason:'The nearby introduction continues the same escaped family’s reception; no lodging elsewhere or dismissal is narrated.'},'servage-cornish-lady-household')),
  ],'The previously seen maiden’s onward route is not stated and is not automatically merged with the new hostess. Tristram’s former victories are reports, not the past opponents reappearing alive in this house.'],
  ['The unknown shipwrecked knight reported','direct',[
    p('tristram','Requests the unknown Arthurian shipwreck survivor be brought to him.','bring him hither that I may see him','servage-cornish-lady-household'),
    p('servage-cornish-hostess','Asks the fishers to bring the man to her place.','the lady prayed the fishers','servage-cornish-lady-household'),
    g('servage-lamorak-rescuing-fishers','Reports the survivor’s declared allegiance without knowing his name.','We wot not, said the fishers','servage-cornish-lady-household'),
    ...[['isoud-white-hands','Remains at the hostess’s refuge while recovering from the wreck.'],['kehydius','Stays with the family during the report.'],['segwarides','Remains at the immediate reception after making the introduction.']].map(([id,state])=>p(id,state,{from:'The Cornish lady describes the valley',text:'brought Sir Tristram to a lady',reason:'The ease and report directly continue the same reception without a departure by the introduced family or guide.'},'servage-cornish-lady-household')),
  ],'The initial one reporting is contained in the answering fishers, not an extra invented named messenger. Lamorak is absent until fetched on the following morning.'],
  ['Lamorak brought in a fisherman’s clothes','direct',[
    p('lamorak','Is brought in borrowed-looking fisher’s attire and does not recognize Tristram.','in a fisher’s raiment','servage-cornish-lady-household'),
    p('tristram','Recognizes Lamorak immediately and remarks on his recent illness.','smiled upon him and knew him well','servage-cornish-lady-household'),
    g('servage-lamorak-rescuing-fishers','Brings the survivor to the requested meeting next morning.','on the morrow they brought him thither','servage-cornish-lady-household'),
  ],'A new morning separates this meeting from the earlier household reception; silent attendance of every prior guest is not assumed. The clothes are a disguise of appearance, not a new fisherman identity or proof full recovery.'],
  ['Lamorak asks whether his host is Nabon','direct',[
    p('lamorak','Asks if the speaker is Nabon before giving his name and Pellinore parentage.','my name is Sir Lamorak de Galis','servage-cornish-lady-household'),
    p('tristram','Denies being Nabon or his vassal, while withholding his own name briefly.','I am not he, nor I hold not of him','servage-cornish-lady-household'),
    g('servage-lamorak-rescuing-fishers','Remains at the introduction it has just arranged.',{from:'Lamorak brought in a fisherman’s clothes',text:'on the morrow they brought him thither',reason:'The identity exchange directly continues the delivered visitor’s greeting, without dismissal of the rescuers.'},'servage-cornish-lady-household'),
  ],'The feared Nabon is absent. Pellinore is an absent parent, not alive in this room merely through the lineage statement.'],
  ['The two knights recognize one another','direct',[
    p('tristram','Names himself to the former opponent.','I am Sir Tristram de Liones','servage-cornish-lady-household'),
    p('lamorak','Recognizes him and recalls the unfair joust and refused foot fight.','remember ye not of the fall','servage-cornish-lady-household'),
    g('servage-lamorak-rescuing-fishers','Stays during the recognition exchange.',{from:'Lamorak asks whether his host is Nabon',text:'I am not he, nor I hold not of him',reason:'The naming directly answers the same introduction without the delivering group leaving.'},'servage-cornish-lady-household'),
  ],'Lamorak’s recognition occurs now, later than Tristram’s smile. No new rematch or fall occurs in the recollection.'],
  ['The quarrel over the joust and the horn','direct',[
    p('tristram','Explains his earlier shame and reproaches the horn retaliation.','many ladies ye put to a reproof','servage-cornish-lady-household'),
    p('lamorak','Defends preferring strife at Mark’s court over Arthur’s.','so would I do','servage-cornish-lady-household'),
    g('servage-lamorak-rescuing-fishers','Remains while the reunited knights dispute their past.',{from:'The two knights recognize one another',text:'remember ye not of the fall',reason:'The argument directly develops the recognition’s grievance, without dispersal of the introduction party.'},'servage-cornish-lady-household'),
  ],'Both reasons are the speakers’ judgments. Tristram’s statement no great harm followed does not erase the earlier threatened burning or women’s humiliation. No actual horn is transferred in this recollection.'],
  ['The reconciliation and the plan against Nabon','direct',[
    p('tristram','Offers to end mutual malice and join against the island’s giant lord.','let us assay how we may win worship','servage-cornish-lady-household'),
    p('lamorak','Admits his discourtesy and accepts the noble intent with regret.','now me repenteth','servage-cornish-lady-household'),
    g('servage-lamorak-rescuing-fishers','Hears the resolution and shared purpose.',{from:'The quarrel over the joust and the horn',text:'many ladies ye put to a reproof',reason:'The reconciliation directly concludes the same introduced conversation before any party departs.'},'servage-cornish-lady-household'),
  ],'The plan has not yet killed Nabon or liberated the island. Reconciliation resolves the personal quarrel without pretending the earlier acts did not happen.'],
]},{book:8,chapter:39,scenes:[
  ['Nabon announces his son’s knighting','report',[],
    'Word announces a gathering on the fifth day and a planned knighting. Nabon and his son are not physically attending this received news yet. The wording gives Logris and North Wales tournament sides, not exact modern political borders or an already performed knighting.'],
  ['The four knights brought to the tournament','direct',[
    ...[['lamorak','Sir Lamorak'],['tristram','Sir Tristram'],['kehydius','Sir Kehydius'],['segwarides','Sir Sagwarides']].map(([id,q])=>p(id,`Is brought to the compulsory assembly under the name ${q}.`,q,'nabon-servage-tournament-field')),
    g('servage-compelling-local-escorts','Brings the four knights because it dares not refuse the lord’s command.','they of the country brought thither','nabon-servage-tournament-field'),
    g('servage-five-hundred-tournament-knights','Assembles in the stated five-hundred-knight company.','thither came five hundred knights','nabon-servage-tournament-field'),
  ],'The four named visitors may be included in the tournament total, not automatically five hundred plus four. White Hands is not expressly at the field despite being on the island. The locals’ fear supplies coercion rather than a voluntary holiday gathering.'],
  ['Lamorak jousts in borrowed equipment','direct',[
    p('nabon-noire','Lends Lamorak horse and armour and admires his performance.','Sir Nabon lent Sir Lamorak','nabon-servage-tournament-field'),
    p('lamorak','Competes in the loaned equipment and throws most of the assembled knights.','he forjousted all that were there for the most part','nabon-servage-tournament-field'),
    ['lamorak-nabon-loaned-tournament-horse','animal','Is loaned by Nabon for Lamorak’s courses.','nabon-servage-tournament-field','horse and armour at Sir Lamorak’s desire'],
    g('servage-five-hundred-tournament-knights','For the most part is unhorsed by the visitor.','for the most part of five hundred knights','nabon-servage-tournament-field'),
    g('servage-lamorak-admiring-people','Praises the visitor’s exceptional deeds.','Nabon and all the people said','nabon-servage-tournament-field'),
  ],'Most of five hundred is the source’s scope, not necessarily an exact five hundred falls or deaths. Nabon lends rather than permanently grants the equipment.'],
  ['Nabon kills Lamorak’s horse','direct',[
    p('nabon-noire','Invites a trial but strikes the horse’s forehead rather than meeting the rider.','smote his horse in the forehead','nabon-servage-tournament-field'),
    p('lamorak','Accepts despite exhaustion and loses the loaned mount.','I am weary and sore bruised','nabon-servage-tournament-field'),
    ['lamorak-nabon-loaned-tournament-horse','body','Is deliberately struck dead by its lender.','nabon-servage-tournament-field','so slew him'],
    g('servage-lamorak-admiring-people','Remains at the public challenge after praising the rider.',{from:'Lamorak jousts in borrowed equipment',text:'Nabon and all the people said',reason:'Nabon immediately challenges the celebrated entrant before the same tournament assembly.'},'nabon-servage-tournament-field'),
  ],'The dead horse is Nabon’s loan, not Lamorak’s earlier tired hunting-camp horse. Nabon’s refusal to meet spear-to-spear is explicit.'],
  ['The weary knight fights on foot','direct',[
    p('lamorak','Fights on foot but yields ground from bruising and short breath.','short breathed','nabon-servage-tournament-field'),
    p('nabon-noire','Presses the exhausted knight in foot combat.','there began strong battle on foot','nabon-servage-tournament-field'),
    g('servage-lamorak-admiring-people','Watches the continuing unfair encounter.',{from:'Nabon kills Lamorak’s horse',text:'smote his horse in the forehead',reason:'The foot battle immediately follows the mount’s killing in the same tournament.'},'nabon-servage-tournament-field'),
  ],'Lamorak’s retreat is physical fatigue, not a formal surrender or death. The dead mount remains dead.'],
  ['Nabon invites another opponent','direct',[
    p('nabon-noire','Pauses the fight and offers to try one of Lamorak’s companions.','stand thou by','nabon-servage-tournament-field'),
    p('lamorak','Is allowed to stand aside after the exhausting fight.','hold thy hand','nabon-servage-tournament-field'),
    g('servage-lamorak-admiring-people','Stays as the lord calls for a new challenger.',{from:'The weary knight fights on foot',text:'there began strong battle on foot',reason:'The pause is within the same public contest rather than a dispersal.'},'nabon-servage-tournament-field'),
  ],'The claimed unprecedented courtesy is Nabon’s boast, not a judgment that killing a loaned horse was fair. The pause does not heal the weary knight.'],
  ['Tristram takes armour from the pavilion','direct',[
    p('tristram','Steps forward, requests equipment and is directed to choose armour in the pavilion.','lend me horse and sure armour','nabon-tournament-equipment-pavilion'),
    p('nabon-noire','Permits the equipment choice and promises a threatening play.','arm thee of the best thou findest there','nabon-servage-tournament-field'),
    p('lamorak','Remains standing aside while his companion takes the challenge.',{from:'Nabon invites another opponent',text:'stand thou by',reason:'The new challenge directly follows the pause granted to Lamorak, without his departure.'},'nabon-servage-tournament-field'),
    g('servage-lamorak-admiring-people','Continues watching the next challenge’s preparation.',{from:'Nabon invites another opponent',text:'stand thou by',reason:'The public contest passes directly to a new entrant.'},'nabon-servage-tournament-field'),
  ],'The next cut confirms he actually arms as he chooses. A requested horse is not proof a new mount is ridden; he deliberately fights on foot instead.'],
  ['Tristram chooses the battle on foot','direct',[
    p('tristram','Arms and deliberately contests on foot to avoid Nabon’s attacks on horses.','he dressed to him on foot','nabon-servage-tournament-field'),
    p('nabon-noire','Fights the new opponent for a long time without rest.','they fought long on foot','nabon-servage-tournament-field'),
    p('lamorak','Remains after being relieved by Tristram.',{from:'Tristram takes armour from the pavilion',text:'lend me horse and sure armour',reason:'His companion replaces him in the same public contest; no departure is supplied.'},'nabon-servage-tournament-field'),
    g('servage-lamorak-admiring-people','Watches the prolonged foot duel.',{from:'Tristram takes armour from the pavilion',text:'arm thee of the best thou findest there',reason:'The preparation immediately leads into the same public tournament fight.'},'nabon-servage-tournament-field'),
  ],'No newly requested horse is killed because Tristram never gives Nabon that mounted opening. This is a sustained duel, not an immediate beheading.'],
  ['Tristram names himself to Nabon','direct',[
    p('tristram','Discloses his name and allegiance to Mark.','my name is Sir Tristram de Liones','nabon-servage-tournament-field'),
    p('nabon-noire','Welcomes the famous opponent he had long wanted to face.','I have most desired to fight with thee','nabon-servage-tournament-field'),
    p('lamorak','Remains at the ongoing duel’s naming pause.',{from:'Tristram chooses the battle on foot',text:'they fought long on foot',reason:'The identity question interrupts the same prolonged combat without a departure by the relieved knight.'},'nabon-servage-tournament-field'),
    g('servage-lamorak-admiring-people','Hears the naming pause within the contest.',{from:'Tristram chooses the battle on foot',text:'they fought long on foot',reason:'The public duel pauses for names and resumes, with no audience change.'},'nabon-servage-tournament-field'),
  ],'Launcelot is an absent desired adversary, not a second opponent entering the field. Nabon learns the name now.'],
  ['Nabon and his son slain','direct',[
    p('tristram','Kills Nabon and immediately beheads the son.','forthwith he leapt to his son','nabon-servage-tournament-field'),
    ['nabon-noire','body','Is killed in the renewed duel.','nabon-servage-tournament-field','Sir Tristram slew Sir Nabon'],
    ['nabon-son','body','Is beheaded directly after his father’s death.','nabon-servage-tournament-field','struck off his head'],
    p('lamorak','Witnesses the conclusion after standing aside.',{from:'Tristram names himself to Nabon',text:'my name is Sir Tristram de Liones',reason:'The killing directly resumes the duel Lamorak has just yielded to Tristram; he is present for the ensuing lordship offer.'},'nabon-servage-tournament-field'),
    g('servage-lamorak-admiring-people','Remains before the deaths and ensuing submission.',{from:'Tristram names himself to Nabon',text:'I have most desired to fight with thee',reason:'The fatal conclusion directly precedes this same country’s offer of homage.'},'nabon-servage-tournament-field'),
  ],'The son is an actual second fatality, not a head belonging to Nabon. His scheduled knighting does not supply a precise age or prove the ceremony occurred before his death. No independent duel or attack by him is described.'],
  ['Tristram and Lamorak decline the lordship','direct',[
    p('tristram','Refuses lordship, offers it to Lamorak and then proposes another recipient.','I will not so','nabon-servage-tournament-field'),
    p('lamorak','Also refuses the country and defers the gift.','I will not be lord of this country','nabon-servage-tournament-field'),
    p('segwarides','Acknowledges the gift lies with the victors.','Do as ye list, said Sagwarides','nabon-servage-tournament-field'),
    g('servage-submitting-country','Offers to hold of the victorious knight.','all the country said they would hold','nabon-servage-tournament-field'),
  ],'These refusals prevent either Tristram or Lamorak becoming the settled ruler here. The speech about deserving is preserved without inventing an omitted contest for ownership.'],
  ['Sagwarides frees the prisoners and governs Servage','summary',[
    p('segwarides','Accepts the lordship, frees all prisoners and establishes governance.','Sir Sagwarides delivered all prisoners','servage-new-government'),
    g('servage-freed-prisoners','Is released under the new lord.','all prisoners','servage-new-government'),
  ],'The release is actual, with no supplied named roster or count. It does not revive Nabon’s past victims. The grant’s administrators need not all remain physically present throughout the subsequent habitual governance.'],
  ['The adventures reported in Cornwall','direct',[
    p('segwarides','Returns to Cornwall and publicly reports the two knights’ deeds and his advancement.','returned into Cornwall','tintagil-mark-court'),
    p('mark','Receives the returned lord’s report.','told King Mark','tintagil-mark-court'),
    p('isoud-fair','Hears again of Tristram’s marriage and grieves.','full woe was La Beale Isoud','tintagil-mark-court'),
  ],'The queen already knew of the marriage when she wrote to Guenever; this renewed sorrow does not reset her knowledge. Neither Tristram nor White Hands physically returns with the reporter.'],
]},{book:8,chapter:40,scenes:[
  ['The return to Brittany and Lamorak’s separate journey','summary',[
    p('lamorak','Heads toward Arthur’s court separately from the Breton party.','rode toward Arthur’s court',null),
    p('isoud-white-hands','Sails to her father with her brother after the island ordeal.','Sir Tristram’s wife and Kehydius took a vessel','howell-brittany-shipwreck-return'),
    p('kehydius','Returns with his sister to Howel.','sailed into Brittany','howell-brittany-shipwreck-return'),
    p('tristram','Is understood as the welcomed hero of the returning party amid a compressed pronoun transition.','where he was welcome','howell-brittany-shipwreck-return'),
    p('howell-brittany','Receives the returning party and hears the adventures.','unto King Howel','howell-brittany-shipwreck-return'),
  ],'The sentence names wife and Kehydius but switches to singular he welcomed and his deeds: retain that compression rather than inserting a missing printed name. White Hands’s prior injury has no explicit complete cure. Lamorak’s different route is not a shared journey into Brittany.'],
  ['The hermit hears that Nabon’s custom has ended','direct',[
    p('lamorak','Arrives at the hermitage and reports the end of Nabon and his son.','came to an hermitage','servage-lamorak-hermitage'),
    p('servage-lamorak-hermit','Hears the news with joy and pledges the valley to Tristram.','the hermit glad','servage-lamorak-hermitage'),
    g('servage-hermit-brethren','Shares the rejoicing over the tyrant’s fall.','all his brethren','servage-lamorak-hermitage'),
  ],'The twenty winters is the hermit’s observation period, not a new exact chronology for all island incidents. His pledge to Tristram coexists with the recent Segwarides grant and does not silently transfer governance back. Nabon and son are absent dead subjects.'],
  ['Four knights attack one','direct',[
    p('lamorak','Sees four attackers bring a lone defender down.','he saw four knights fight against one','lamorak-frol-four-attacker-road'),
    p('frol-out-isles','Defends himself but is overcome by the four.','that one knight defended him well','lamorak-frol-four-attacker-road'),
    g('frol-four-attackers','Fights and brings down the lone knight.','the four knights had him down','lamorak-frol-four-attacker-road'),
  ],'The defender is identified as Frol later. Down does not mean dead, and the four attackers are not the separately named earlier Arthurian pair.'],
  ['Lamorak hears both sides','direct',[
    p('lamorak','Interposes, challenges the unequal attack and insists on hearing the defender.','when I hear him also speak','lamorak-frol-four-attacker-road'),
    g('frol-four-attackers','Calls the downed knight false.','said the four knights','lamorak-frol-four-attacker-road'),
    p('frol-out-isles','Offers to defend his truth against one opponent.','both with my word and with my hands','lamorak-frol-four-attacker-road'),
  ],'Falseness is the attackers’ allegation, not established by the narrator. The offered single combat has not been accepted or performed.'],
  ['The attackers defy Arthur’s power','direct',[
    g('frol-four-attackers','Refuses equal trial and claims even Arthur could not save their victim.','an King Arthur were here himself','lamorak-frol-four-attacker-road'),
    p('lamorak','Declares his allegiance and undertakes the rescue in Arthur’s honour.','I shall rescue him','lamorak-frol-four-attacker-road'),
    p('frol-out-isles','Remains the threatened knight while rescue is promised.',{from:'Lamorak hears both sides',text:'both with my word and with my hands',reason:'The refusal and rescue vow directly answer his offered defence with no intervening release or departure.'},'lamorak-frol-four-attacker-road'),
  ],'Arthur is hypothetical and absent. Lamorak’s simplest description is modest rhetoric, not loss of actual experience.'],
  ['Two attackers slain and Frol rescued','direct',[
    p('lamorak','Kills two attackers, rescues the defender and learns his name.','at two strokes Sir Lamorak had slain two','lamorak-frol-rescue-road'),
    ['frol-two-slain-attackers','body','Lies killed from the original four.','lamorak-frol-four-attacker-road','slain two of them'],
    g('frol-two-fleeing-attackers','Flees as the surviving half of the four.','the other two fled',null),
    p('frol-out-isles','Names himself and rides with his rescuer.','my name is Sir Frol of the Out Isles','lamorak-frol-rescue-road'),
  ],'The two dead and two fleeing partition the four; no unchanged four-person living cohort persists. Frol’s survival is explicit, unlike his later actual death.'],
  ['Frol recognizes the white knight','direct',[
    p('lamorak','Rides with Frol and sees an approaching white-clad knight.','they saw a seemly knight','lamorak-frol-white-knight-road'),
    p('frol-out-isles','Recognizes his earlier conqueror and wants a rematch.','yonder knight jousted late with me','lamorak-frol-white-knight-road'),
    p('launcelot','Approaches in white, not yet named to the pair.','all in white','lamorak-frol-white-knight-road'),
  ],'The prior joust is Frol’s report. The white disguise is not Isoud of the White Hands or Tristram in his earlier Irish equipment.'],
  ['Lamorak counsels against another challenge','direct',[
    p('lamorak','Discourages a rematch after learning Frol initiated the former joust.','deal no more with him','lamorak-frol-white-knight-road'),
    p('frol-out-isles','Admits initiating the earlier encounter but insists on another.','I jousted with him at my request','lamorak-frol-white-knight-road'),
    p('launcelot','Continues approaching while the companions discuss him.',{from:'Frol recognizes the white knight',text:'they saw a seemly knight',reason:'The brief advice immediately precedes Frol’s call to the same oncoming rider.'},'lamorak-frol-white-knight-road'),
  ],'Lamorak suspects Round Table fellowship but does not yet know the name. A noble bearing is an inference, not a revealed heraldic identity.'],
  ['The white knight unhorses Frol','direct',[
    p('frol-out-isles','Insists on the joust and is overthrown again.','overthrew Sir Frol','lamorak-frol-white-knight-road'),
    p('launcelot','Says he has no wish to joust, nevertheless answers and rides away slowly.','rode his way a soft pace',null),
    p('lamorak','Witnesses the exchange before following the victor.',{from:'Lamorak counsels against another challenge',text:'deal no more with him',reason:'Frol immediately disregards his companion’s advice and jousts before him.'},'lamorak-frol-white-knight-road'),
  ],'Frol falls but is not killed. The unnamed victor’s reluctant answer is not a prior agreement to disclose his identity.'],
  ['The private exchange of names with Launcelot','direct',[
    p('lamorak','Follows, accepts secrecy and exchanges names and a friendly kiss.','my name is Sir Lamorak de Galis','lamorak-launcelot-private-road'),
    p('launcelot','Names himself under the condition of nondisclosure.','my name is Sir Launcelot du Lake','lamorak-launcelot-private-road'),
  ],'The text says they put up swords though it did not narrate a duel between these two: do not insert one. Frol remains behind and does not learn the name through this private exchange.'],
  ['Launcelot continues his solitary quest','direct',[
    p('lamorak','Offers service, accepts the solitary-quest refusal and parts.','so they departed',null),
    p('launcelot','Refuses service from a noble equal and continues alone.','a quest that I must do myself alone',null),
  ],'The quest’s object is not supplied and must remain unknown. This parting is not abandonment of all friendship.'],
  ['Frol rehorsed and the companions part','direct',[
    p('lamorak','Returns, remounts Frol and keeps the sworn identity secret.','horsed him again',null),
    p('frol-out-isles','Is remounted, resents the refusal to name the victor and leaves.','I will depart from you',null),
  ],'The source does not specify a new horse versus recovering the earlier mount. Frol’s insult does not break Lamorak’s confidentiality promise. Their routes after the separation remain unstated.'],
]},{book:8,chapter:41,scenes:[
  ['The sleeping knight and the lady at the well','direct',[
    p('lamorak','Finds the sleeping knight and waking companion after two or three days.','Sir Lamorak found a knight','frol-lady-gawaine-well'),
    p('frol-out-isles','Sleeps at the well, not yet recognized or named in this renewed encounter.','a knight at a well sleeping','frol-lady-gawaine-well'),
    p('frol-well-lady','Sits awake beside the sleeping man.','his lady sat with him and waked','frol-lady-gawaine-well'),
  ],'Later Belliance names this slain knight Frol. The intervening days do not justify showing Lamorak recognizing the sleeper before the source does. No wife status is supplied for the lady.'],
  ['Gawaine carries the lady away','direct',[
    p('gawaine','Takes the lady and places her behind his squire.','took the knight’s lady',null),
    p('gawaine-frol-lady-squire','Carries the taken woman on horseback.','behind his squire',null),
    p('frol-well-lady','Is removed from the sleeper’s company.','set her up',null),
    ...[['lamorak','Sees the sudden removal before following.'],['frol-out-isles','Remains at the interrupted sleeping place.']].map(([id,state])=>p(id,state,{from:'The sleeping knight and the lady at the well',text:'his lady sat with him and waked',reason:'Right so introduces the taking directly into the established scene, with no earlier departure by the observer or sleeper.'},'frol-lady-gawaine-well')),
  ],'No consent to removal is narrated. The taking does not imply the sleeping man has died or permanently lost his companion.'],
  ['Lamorak challenges Gawaine','direct',[
    p('lamorak','Follows and challenges, then spares Gawaine for Arthur’s kinship.','for that cause I will spare you','gawaine-frol-lady-removal-road'),
    p('gawaine','Invokes being Arthur’s nephew in answering the pursuer.','I am nephew unto King Arthur','gawaine-frol-lady-removal-road'),
    ...[['frol-well-lady','Remains in the taking party at the challenge.'],['gawaine-frol-lady-squire','Continues carrying the lady as Lamorak catches them.']].map(([id,state])=>p(id,state,{from:'Gawaine carries the lady away',text:'behind his squire',reason:'The pursuit directly intercepts the departing group without release of the woman or dismissal of the squire.'},'gawaine-frol-lady-removal-road')),
  ],'Arthur is absent. Lamorak’s conditional threat is not an actual joust against Gawaine, and it does not return the woman by itself.'],
  ['The lady’s knight unhorses Gawaine','direct',[
    p('gawaine','Charges the lady’s original companion and is thrown down.','smote down Sir Gawaine','frol-gawaine-lady-recovery-road'),
    p('frol-out-isles','Unhorses Gawaine and recovers the lady.','took his lady with him','frol-gawaine-lady-recovery-road'),
    p('frol-well-lady','Leaves with her original knight after the course.','his lady with him','frol-gawaine-lady-recovery-road'),
    p('lamorak','Watches the recovery after his intervention.',{from:'Lamorak challenges Gawaine',text:'for that cause I will spare you',reason:'The immediate return course follows their exchange and is explicitly all seen by Lamorak in the next cut.'},'frol-gawaine-lady-recovery-road'),
    p('gawaine-frol-lady-squire','Remains with Gawaine after losing custody of the lady.',{from:'Lamorak challenges Gawaine',text:'I am nephew unto King Arthur',reason:'The sudden course directly follows the challenged party’s return without departure by its squire.'},'frol-gawaine-lady-recovery-road'),
  ],'The knight ought the lady is source possessive wording, not editorial ownership. Gawaine’s fall is not death. The woman’s return is actual, not a negotiated choice described in her own words.'],
  ['Lamorak challenges and kills the lady’s knight','direct',[
    p('lamorak','Challenges to avenge his fellow’s honour and pierces the recovered knight fatally.','smote the knight through both sides','frol-lamorak-fatal-joust-road'),
    ['frol-out-isles','body','Is killed outright by the spear thrust.','frol-lamorak-fatal-joust-road','fell to the earth dead'],
    p('frol-well-lady','Remains with her knight through the fatal rematch.',{from:'The lady’s knight unhorses Gawaine',text:'took his lady with him',reason:'Lamorak immediately challenges the departing recovered pair, and she carries the death news next.'},'frol-lamorak-fatal-joust-road'),
  ],'This is Frol’s actual death, not another nonfatal fall. Lamorak’s feared court dishonour is his motive, not proof the recovered knight had committed a new wrong. Gawaine’s exact position during this next course is not supplied.'],
  ['The lady brings news to Belliance','direct',[
    p('frol-well-lady','Rides to the nearby brother and reports the death.','she told him how his brother was slain','belliance-nearby-dwelling'),
    p('belliance-orgulus','Receives the news and vows revenge.','that hight Belliance le Orgulus','belliance-nearby-dwelling'),
  ],'The dead Frol remains absent from the conversation. Belliance’s sons’ earlier deaths are not disclosed until later; do not import them into this first introduction.'],
  ['Belliance pursues and names the dead Frol','direct',[
    p('belliance-orgulus','Arms, overtakes Lamorak and names the slain brother as Frol.','thou hast slain my brother Sir Frol','belliance-lamorak-pursuit-road'),
    p('lamorak','Answers that he was the stronger in the day’s field.','this day in the field I was found the better','belliance-lamorak-pursuit-road'),
    p('frol-well-lady','Is referred to as present with the intercepted knight.','leave that lady','belliance-lamorak-pursuit-road'),
  ],'Her ride to Belliance followed by leave-that-lady wording leaves her exact return route compressed. Preserve current explicit presence without inventing an abduction by Lamorak, a second lady, or a revival of Frol.'],
  ['The two-hour battle with Belliance','direct',[
    p('belliance-orgulus','Falls in the charge and contests on foot for two hours.','unhorsed other','belliance-lamorak-pursuit-road'),
    p('lamorak','Is likewise unhorsed and fights the brother’s revenge duel.','by the space of two hours','belliance-lamorak-pursuit-road'),
    p('frol-well-lady','Remains by the intercepted party during the revenge combat.',{from:'Belliance pursues and names the dead Frol',text:'leave that lady',reason:'The course directly follows the overtaking challenge with no departure by the woman just addressed.'},'belliance-lamorak-pursuit-road'),
  ],'The two fallen mounts are not stated dead. The prolonged exchange is not a complete explanation of the men’s older shared history.'],
  ['Belliance recognizes Lamorak','direct',[
    p('belliance-orgulus','Learns the name and recalls sacrificing his sons while saving Lamorak.','I slew my sons for thy sake','belliance-lamorak-pursuit-road'),
    p('lamorak','Discloses his identity to the wounded opponent.','my name is Sir Lamorak de Galis','belliance-lamorak-pursuit-road'),
    p('frol-well-lady','Stays through the naming and renewed grievance.',{from:'The two-hour battle with Belliance',text:'by the space of two hours',reason:'The identity exchange interrupts the same contest without a narrated departure by the woman.'},'belliance-lamorak-pursuit-road'),
  ],'Belliance’s sons are reported earlier dead without a supplied count or witnessed bodies. This does not authorize inserting a missing source episode. The future death threat remains unfulfilled.'],
  ['Lamorak offers to yield for past kindness','direct',[
    p('lamorak','Recognizes his benefactor, kneels and offers surrender out of gratitude.','your goodness maketh me full loath','belliance-lamorak-pursuit-road'),
    p('belliance-orgulus','Rejects the kneeling and threatens to kill unless combat resumes.','leave thy kneeling','belliance-lamorak-pursuit-road'),
    p('frol-well-lady','Remains beside the attempted mercy settlement.',{from:'Belliance recognizes Lamorak',text:'I slew my sons for thy sake',reason:'The kneeling immediately answers the disclosed history during the same encounter.'},'belliance-lamorak-pursuit-road'),
  ],'Lamorak explicitly distinguishes gratitude from fear of strength. Offered surrender is not an executed prisoner or the settled end of the quarrel, since Belliance refuses it.'],
  ['The renewed fight and Belliance’s exhaustion','direct',[
    p('lamorak','Resumes the duel and exchanges further bloody wounds.','either wounded other','belliance-lamorak-pursuit-road'),
    p('belliance-orgulus','Becomes too faint from blood loss to stand and sits on a small hill.','so faint for bleeding','belliance-lamorak-small-hill'),
    p('frol-well-lady','Stays near the renewed combat and collapse.',{from:'Lamorak offers to yield for past kindness',text:'leave thy kneeling',reason:'The resumed fight follows the refusal without any departure by the established woman.'},'belliance-lamorak-pursuit-road'),
  ],'The inability to stand is serious exhaustion, not a confirmed death. The next courtesy and later recovery require him alive.'],
  ['The courtesy that ends the quarrel','direct',[
    p('lamorak','Puts the shield on his back and addresses the exhausted opponent rather than killing him.','Sir Lamorak threw his shield upon his back','belliance-lamorak-small-hill'),
    p('belliance-orgulus','Answers while incapacitated and enters the mercy exchange.','Well, said Sir Belliance','belliance-lamorak-small-hill'),
    p('frol-well-lady','Remains at the conclusion of the revenge encounter.',{from:'The renewed fight and Belliance’s exhaustion',text:'so faint for bleeding',reason:'The courtesy directly interrupts the fight at Belliance’s small hill, without her departure.'},'belliance-lamorak-pursuit-road'),
  ],'The printed final address and speaker tag make the pronouns around advantage and forgiveness awkward. Preserve the exchange as written without inventing a third speaker or silently swapping its tags. The ensuing reconciliation makes mutual peace explicit.'],
  ['The reconciliation and the abbey’s care','summary',[
    p('lamorak','Kneels, shares the kiss of peace, conducts Belliance to an abbey and stays until recovery.','would not depart from Belliance till he was whole','belliance-recovery-abbey'),
    p('belliance-orgulus','Accepts reconciliation, recovers fully and swears not to fight Lamorak again.','none of them should never fight against other','belliance-recovery-abbey'),
  ],'The umberere wording concerns opening their face armour before kissing, not a new beheading. Belliance’s complete recovery is explicit after a stay; no named abbot or exact recovery duration is given. The woman’s onward endpoint is not supplied by the abbey sequence.'],
  ['Lamorak returns to Arthur’s court','direct',[
    p('lamorak','Leaves the recovered former opponent and reaches Arthur’s court.','went to the court of King Arthur','arthur-lamorak-return-court'),
  ],'Arrival at Arthur’s court does not itself witness Arthur, Launcelot or every Round Table knight in attendance. Belliance remains alive and healed, not travelling with him unless later stated.'],
  ['The transition to La Cote Male Taile','commentary',[],
    'The retained transition closes this narrative strand and announces La Cote Male Taile. It creates no current arrival, new identity revelation or physical scene for Tristram or the next protagonist.'],
]}]
