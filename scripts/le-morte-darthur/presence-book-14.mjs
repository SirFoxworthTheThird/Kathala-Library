const scene=(title,place,cast,findings,mode='direct')=>[title,cast.map(([id,status,evidence])=>[id,status,place,evidence]),findings,mode]
export const presenceBookFourteen=[
  {book:14,chapter:1,scenes:[
    scene('Percivale returns to the recluse’s window','percivale-aunt-recluse-window',[
      ['percivale','Returns and names himself at the recluse’s window.','my name is Sir Percivale de Galis'],
      ['galahad-recognizing-female-recluse','Opens her window and asks his business.','the recluse opened it'],
    ],'Resume the separated Percivale strand, not a simultaneous reunion with Launcelot.'),
    scene('The aunt welcomes her nephew','percivale-aunt-priory-welcome',[
      ['galahad-recognizing-female-recluse','Welcomes her nephew and orders the gates opened.','she was his aunt'],
      ['percivale','Receives hospitality inside her establishment.','at his commandment'],
    ],'Her kinship is narrator-disclosed before he learns it in dialogue; reader knowledge and his knowledge differ.'),
    scene('Percivale asks about the white-shielded knight','percivale-aunt-next-morning-question',[
      ['percivale','Asks about the white-shielded knight and still wants combat.','I have the shame yet'],
      ['galahad-recognizing-female-recluse','Asks why he wishes to know.','why would ye wit'],
    ],'The conversation is next morning. Galahad is discussed, not present.'),
    scene('The warning and the aunt’s identity revealed','percivale-aunt-identity-reveal',[
      ['galahad-recognizing-female-recluse','Warns against combat and reveals she was queen of the Waste Lands.','the queen of the Waste Lands'],
      ['percivale','Weeps on learning her kinship.','when that he knew it was his aunt'],
    ],'Link the recluse and former queen as one identity with a timed reveal, not separate women.'),
    scene('The death of Percivale’s mother reported','percivale-aunt-maternal-death-report',[
      ['percivale','Says dreams leave him uncertain whether his mother lives.','whether she be dead or on live'],
      ['galahad-recognizing-female-recluse','Reports that his mother died after confession and grief at his departure.','your mother is dead'],
    ],'The mother is offstage and reported dead, not physically present. Preserve the earlier living farewell and the report’s relative chronology.'),
    scene('The knight in red arms identified','percivale-aunt-galahad-identification',[
      ['percivale','Asks whether the knight wore red at Whitsunday.','red arms on Whitsunday'],
      ['galahad-recognizing-female-recluse','Confirms the identification and declares his miraculous superiority.','this is he'],
    ],'Her prediction that no earthly hand will overcome him is not a newly completed battle.'),
  ]},
  {book:14,chapter:2,scenes:[
    scene('The Round Table’s meaning recalled','percivale-aunt-round-table-explanation',[
      ['galahad-recognizing-female-recluse','Explains the Round Table’s symbolism and rebukes neglected family ties.','since ye have departed from your mother'],
    ],'Continues her instruction to Percivale. Merlin and the fellowship are historical subjects, not visitors.'),
    scene('The prophecy of the three white bulls','percivale-aunt-three-bulls-prophecy',[
      ['galahad-recognizing-female-recluse','Recounts Merlin’s three-bulls prophecy.','three white bulls'],
    ],'The symbolic bulls are not physical livestock here. Do not mark the quest achieved from its prediction.'),
    scene('The making of the Siege Perilous recalled','percivale-aunt-siege-history',[
      ['galahad-recognizing-female-recluse','Recalls the seat’s making and Galahad’s recent occupation.','Whitsunday last past'],
    ],'The historical speakers remain embedded in her account; Merlin is not restored to active presence.'),
    scene('Percivale resolves to seek Galahad in friendship','percivale-aunt-friendly-resolution',[
      ['percivale','Renounces hostile combat and asks to find Galahad in friendship.','but by way of kindness'],
    ],'His intention changes; Galahad remains absent.'),
    scene('The directions to Goothe and Carbonek','percivale-aunt-route-directions',[
      ['galahad-recognizing-female-recluse','Directs him to Goothe and, failing news there, to Carbonek.','called Goothe'],
    ],'The cousin at Goothe and maimed king at Carbonek are reported residents. Neither destination is reached in this cut.'),
  ]},
  {book:14,chapter:3,scenes:[
    scene('Percivale leaves his aunt','percivale-aunt-departure',[
      ['percivale','Departs in sorrow.','departed Sir Percivale from his aunt'],
      ['galahad-recognizing-female-recluse','Shares the grief of parting.','either making great sorrow'],
    ],'Their routes separate; the aunt does not accompany him.'),
    scene('The night at the fortified monastery','percivale-evelake-monastery-lodging',[
      ['percivale','Enters a walled and ditched house at evensong and is lodged unarmed.','walls and deep ditches'],
    ],'Unspecified gate staff and hosts need final collective review. Do not assume this is Goothe merely because it was recommended.'),
    scene('The enclosed bed beside the altar','percivale-evelake-monastery-mass',[
      ['percivale','Attends morning mass and sees a covered figure in a rich bed.','the visage was covered'],
      ['evelake-monastery-priest','Is ready at the altar.','a priest ready at the altar'],
    ],'The concealed figure is physically present but not yet identifiable to Percivale; retain the identity-reveal boundary.'),
    scene('The wounded crowned king rises in prayer','evelake-monastery-enclosed-bed',[
      ['evelake','Sits up crowned, exposing many wounds and praying.','a crown of gold upon his head'],
      ['percivale','Sees the wounded body and estimates extraordinary age.','three hundred winter'],
    ],'The apparent three-hundred-year age is an impression, not a birth-date calculation. Wounds are on shoulders, arms and face.'),
    scene('Communion and the crown placed on the altar','evelake-monastery-communion',[
      ['evelake-monastery-priest','Carries communion to the king.','bare it to the sick king'],
      ['evelake','Receives communion, removes the crown and orders it set on the altar.','commanded the crown to be set on the altar'],
    ],'The carrier who places the crown is unspecified; removal does not transfer permanent ownership.'),
    scene('The conversion and blinding of Evelake recounted','percivale-evelake-monastery-brother-explanation',[
      ['percivale','Asks a brother who the king is.','asked one of the brethren'],
      ['evelake-monastery-explaining-brother','Names Evelake and recounts conversion and near-blinding.','whose name was Evelake'],
    ],'Joseph and the past conversion belong to the account. The wounded king remains nearby; the brother is not automatically the officiating priest.'),
    scene('Evelake’s prayer to see his descendant recalled','percivale-evelake-monastery-ancestral-prayer',[
      ['evelake-monastery-explaining-brother','Recalls the king’s plea to live until his ninth-degree descendant arrives.','of the ninth degree'],
    ],'A historical prayer is quoted, not a fresh meeting or present achievement of the Grail.'),
  ]},
  {book:14,chapter:4,scenes:[
    scene('The promise of Evelake’s future healing recalled','evelake-monastery-healing-promise-account',[
      ['evelake-monastery-explaining-brother','Continues the historical account of promised healing and long life.','this three hundred winters'],
    ],'The king is not healed here. The voice’s promise and current report of a knight at court do not establish a present arrival.'),
    scene('Percivale identifies himself before departing','percivale-evelake-monastery-departure',[
      ['evelake-monastery-explaining-brother','Asks his visitor’s identity and rejoices on hearing it.','he made great joy of him'],
      ['percivale','Names himself and rides away until noon.','rode till the hour of noon'],
    ],'The brother stays behind; the next encounter is in a valley.'),
    scene('The bier and the twenty men of arms','percivale-twenty-men-valley-bier',[
      ['percivale','Meets about twenty armed men and identifies his court.','Of the court of King Arthur'],
    ],'The collective carries an unnamed dead knight. Their cry to kill Percivale does not establish his death; final cast needs the corpse and armed collective.'),
    scene('Percivale attacked and his horse slain','percivale-twenty-men-horse-killed',[
      ['percivale','Unhorses the first attacker, receives seven simultaneous shield blows and falls when his horse is killed.','the remnant slew his horse'],
    ],'His mount actually dies. The first man falls with his horse on him; his death is not stated.'),
    scene('Galahad arrives to rescue Percivale','galahad-percivale-valley-rescue',[
      ['galahad','Arrives in red arms and charges the attackers to save the lone knight.','Save me that knight’s life'],
    ],'Percivale remains imperilled on foot. The counterfactual killing or capture is prevented, not completed.'),
    scene('The assailants driven into the forest','galahad-valley-assailants-forest-flight',[
      ['galahad','Breaks his spear, fights with his sword and pursues the fleeing men.','fled to a thick forest'],
    ],'Blows and defeat do not prove all twenty dead. The bier’s subsequent custody is unspecified.'),
    scene('Percivale calls after Galahad','percivale-valley-galahad-lost',[
      ['percivale','Recognizes his rescuer and calls thanks but cannot follow mounted.','he wist well it was Sir Galahad'],
      ['galahad','Rides beyond his sight.','he passed out of his sight'],
    ],'Recognition is now explicit. Percivale’s dead horse is not restored.'),
    scene('The request to borrow the yeoman’s horse','percivale-black-steed-yeoman-road',[
      ['percivale','Follows on foot and asks to borrow the led black steed.','lend me that black steed'],
      ['black-steed-yeoman','Rides a hackney while leading a great black steed.','riding upon an hackney'],
    ],'Two distinct horses: the ridden hackney and led steed. The request is not a completed loan.'),
    scene('The yeoman refuses to lend his lord’s horse','percivale-yeoman-refused-loan',[
      ['black-steed-yeoman','Refuses through fear of his lord but suggests seizure.','but if ye would take him from me'],
      ['percivale','Laments losing sight of Galahad.','losing of yonder knight'],
    ],'The absent owner remains unnamed. No consented transfer takes place.'),
    scene('Percivale refuses to seize the horse','percivale-road-tree-sorrow',[
      ['percivale','Refuses force, parts from the yeoman and sits under a tree.','That will I not do'],
    ],'The yeoman takes his horses away; Percivale still lacks a mount.'),
    scene('The armed rider arrives upon the black steed','percivale-tree-black-steed-rider',[
      ['black-steed-thief-knight','Passes armed on the previously led horse.','the horse that the yeoman led'],
    ],'Percivale sees him from the tree. Ownership is not inferred from possession; the next chapter explains the seizure.'),
  ]},
  {book:14,chapter:5,scenes:[
    scene('The yeoman reports the theft of the black steed','percivale-yeoman-theft-report',[
      ['black-steed-yeoman','Returns reporting forcible seizure and fears his lord.','benome me with strength'],
      ['percivale','Confirms seeing the rider but points out that he is on foot.','I am on foot'],
    ],'The theft itself is reported here, distinct from the visible rider in the preceding cut.'),
    scene('Percivale borrows the hackney and pursues','percivale-borrowed-hackney-pursuit',[
      ['black-steed-yeoman','Lends his own hackney and offers to follow on foot.','take mine hackney'],
      ['percivale','Mounts the hackney and catches sight of the thief.','rode as fast as he might'],
    ],'This loan is explicit and concerns the hackney, not the stolen black steed.'),
    scene('The thief kills the hackney','percivale-hackney-fatal-joust',[
      ['percivale','Calls the thief back and falls when the hackney is struck.','there he had a great fall'],
      ['black-steed-thief-knight','Kills the borrowed hackney with a spear thrust to its breast and rides away.','he fell down dead to the earth'],
    ],'This is a second dead mount, separate from Percivale’s earlier horse. Percivale survives the fall.'),
    scene('The unanswered challenge to fight on foot','percivale-thief-unanswered-challenge',[
      ['percivale','Angrily demands combat on foot.','fight with me on foot'],
      ['black-steed-thief-knight','Ignores the challenge and continues away.','he answered not'],
    ],'No foot duel occurs and the black horse is not recovered.'),
    scene('Percivale casts away helm and sword','percivale-road-discarded-arms',[
      ['percivale','Throws away his helm and sword in despair.','cast away his helm and sword'],
    ],'Their later reappearance requires a custody-gap finding, not an invented recovery.'),
    scene('The day of grief and the midnight visitor','percivale-road-midnight-woman',[
      ['percivale','Spends the day grieving and wakes at midnight to a woman.','slept till it was midnight'],
      ['percivale-black-horse-tempter-woman','Addresses him fiercely at his resting place.','what dost thou here'],
    ],'Keep the visitor’s identity unrevealed at this point; the prior yeoman’s whereabouts are not shown.'),
    scene('The promise made for the offered horse','percivale-midnight-horse-bargain',[
      ['percivale-black-horse-tempter-woman','Offers her horse in exchange for future obedience.','when I summon thee'],
      ['percivale','Promises to fulfil her wishes.','ensured her to fulfil all her desire'],
    ],'The sweeping promise precedes knowledge of the horse’s nature. She leaves to fetch it.'),
    scene('The great black horse brought to Percivale','percivale-midnight-black-horse-mounting',[
      ['percivale-black-horse-tempter-woman','Returns with a huge black horse.','brought an horse with her'],
      ['percivale','Marvels at its size and mounts incautiously.','he leapt upon him'],
    ],'This new apparent horse is distinct from the stolen black steed. Do not merge them by colour.'),
    scene('The supernatural ride to the roaring water','percivale-supernatural-ride-water-brink',[
      ['percivale','Rides through moonlit forest to rough water in less than an hour.','four days’ journey thence'],
    ],'The extraordinary distance is source-stated, not a calculable normal route speed. The mount tries to carry him into the water but has not yet done so.'),
  ]},
  {book:14,chapter:6,scenes:[
    scene('Percivale makes the sign of the cross at the water','percivale-water-brink-cross',[
      ['percivale','Fears the turbulent crossing and signs his forehead.','a sign of the cross on his forehead'],
    ],'He remains on the brink rather than successfully crossing.'),
    scene('The fiend throws Percivale and plunges into the water','percivale-fiend-horse-reveal',[
      ['percivale','Is thrown and recognizes the mount as a fiend.','perceived it was a fiend'],
    ],'The apparent horse plunges into water with cries and seeming fire. Reveal its fiend identity here; Percivale is not drowned.'),
    scene('Prayer through the night and the sea-bound mountain','percivale-sea-bound-wild-mountain-dawn',[
      ['percivale','Prays until dawn and finds himself on a wild mountain almost enclosed by sea.','closed with the sea nigh all about'],
    ],'The geography is near enclosure, not a proven island with surveyed coastline. No rescuing land is visible.'),
    scene('The serpent carries away a lion cub','percivale-mountain-valley-serpent-cub',[
      ['percivale','Sees a young serpent carrying a lion cub by the neck.','a young lion by the neck'],
    ],'Track the animal encounter separately from the later symbolic dream animals.'),
    scene('The lion overtakes the serpent','percivale-valley-lion-serpent-fight',[
      ['percivale','Hurries toward the pursuing adult lion’s fight with the serpent.','began battle with him'],
    ],'The adult lion and cub are distinct animals. Their sex is not stated.'),
    scene('Percivale mortally wounds the serpent','percivale-valley-serpent-mortal-wound',[
      ['percivale','Uses sword and shield to give the serpent a mortal wound.','he had a deadly wound'],
    ],'Sword and later helm reappear after the explicit casting away, without narrated recovery. Preserve that equipment gap; the serpent is mortally wounded rather than given an invented death time.'),
    scene('The lion welcomes Percivale','percivale-valley-lion-friendship',[
      ['percivale','Lays down a broken shield, removes his helm and strokes the friendly lion.','his shield which was broken'],
    ],'The shield’s breaking is now disclosed without a precise earlier cause. The lion’s friendliness is physical action, not speech.'),
    scene('The lion carries its cub away','percivale-valley-lion-cub-departure',[
      ['percivale','Is left alone when the lion carries its cub away at noon.','Then was Sir Percivale alone'],
    ],'Both animals depart together; do not retain the lion beside him during the intervening solitude.'),
    scene('Percivale’s faith and prayer','percivale-mountain-solitary-prayer',[
      ['percivale','Comforts himself in faith and prays to withstand temptation.','besought God no temptation'],
    ],'The narrator’s general account of the age does not introduce a present father-son assault.'),
    scene('The lion returns and sleeps beside him','percivale-mountain-lion-night-return',[
      ['percivale','Sleeps through the night with the returned lion at his feet.','the lion and he slept together'],
    ],'The cub is not expressly returned with the adult lion.'),
    scene('The dream of the women on lion and serpent','percivale-mountain-two-women-dream',[
      ['percivale','Dreams of two women mounted on lion and serpent and hears a warning of tomorrow’s combat.','he dreamed a marvellous dream'],
    ],'These are dream figures, not physical arrivals or a second real serpent. The threatened shame or loss is future conditional.'),
    scene('The younger woman’s lord and warning','percivale-mountain-younger-dream-woman',[
      ['percivale','Asks the younger dream visitor about her lord before she vanishes.','what was her lord'],
    ],'Her answer describes the greatest lord without an explicit name. Keep the dream frame and defer interpretation.'),
  ]},
  {book:14,chapter:7,scenes:[
    scene('The serpent-riding woman demands amends in the dream','percivale-serpent-woman-dream-accusation',[
      ['percivale','Hears the older dream woman accuse him of killing her serpent.','unto you nor no lady I never offended'],
    ],'The dream continues. Her claim does not prove ownership of the actual serpent.'),
    scene('Percivale explains why he killed the serpent','percivale-dream-serpent-defence',[
      ['percivale','Defends helping the lion as the gentler beast.','the lion is of more gentler nature'],
    ],'His wording now treats the serpent as killed, following the prior mortal wound.'),
    scene('The demand for service refused','percivale-dream-service-refusal',[
      ['percivale','Refuses to become the dream woman’s man.','That will I not grant you'],
    ],'The dream woman’s hostile claim and threat remain dialogue, not completed capture or a new sworn allegiance.'),
    scene('The troubled sleep and waking weakness','percivale-mountain-troubled-awakening',[
      ['percivale','Wakes weak after the troubling vision and blesses himself.','he was passing feeble'],
    ],'Return to waking action; the dream woman departs within the preceding vision.'),
    scene('The white-samite ship and its visitor','percivale-white-samite-ship-first-arrival',[
      ['percivale','Approaches the white-covered ship and greets its visitor.','went unto the ship'],
      ['percivale-white-ship-old-man','Stands aboard in a surplice resembling a priest.','in likeness of a priest'],
    ],'Do not assert an ordinary priestly identity solely from appearance. The ship is distinct from the later black-silk vessel.'),
    scene('Percivale tells the visitor of his plight','percivale-white-ship-plight',[
      ['percivale','Names his court and quest and fears being trapped.','in the quest of the Sangreal'],
      ['percivale-white-ship-old-man','Encourages confidence conditional on true knighthood.','an ye be so true a knight'],
    ],'The assurance is religious counsel, not a guarantee of an immediate physical rescue.'),
    scene('The visitor offers comfort','percivale-white-ship-comfort',[
      ['percivale','Asks the visitor’s identity.','What are ye'],
      ['percivale-white-ship-old-man','Says he comes from a strange country to comfort him.','I am of a strange country'],
    ],'No personal name is supplied.'),
    scene('The younger woman and the coming battle interpreted','percivale-white-ship-younger-vision-explained',[
      ['percivale','Relates his dream and asks whom he must fight.','With whom'],
      ['percivale-white-ship-old-man','Interprets the younger woman as holy church and warns of the coming contest.','the new law of holy church'],
    ],'Interpretive religious symbolism does not place a physical new woman on the ship.'),
    scene('The serpent and the demand for service interpreted','percivale-white-ship-serpent-vision-explained',[
      ['percivale-white-ship-old-man','Connects the serpent to the fiend mount and the demand to abandoning baptism.','the devil that thou rodest upon'],
    ],'The symbolic equivalence does not require merging the actual serpent’s animal body with the earlier apparent horse as one ordinary creature.'),
    scene('The ship vanishes and Percivale returns to the lion','percivale-rock-lion-after-white-ship',[
      ['percivale-white-ship-old-man','Orders him to depart before ship and visitor disappear.','he commanded Sir Percivale to depart'],
      ['percivale','Leaves the ship and returns to stroke the lion on the rock.','stroked him upon the back'],
    ],'The lion remains on land and was not aboard. The white vessel’s route is unknown.'),
  ]},
  {book:14,chapter:8,scenes:[
    scene('The black-silk ship arrives at midday','percivale-black-silk-ship-arrival',[
      ['percivale','Hurries to a black-covered ship driven below the rock at midday.','till mid-day'],
      ['percivale-black-ship-gentlewoman','Appears richly dressed and beautiful aboard.','a gentlewoman of great beauty'],
    ],'Do not reveal the disguised visitor’s later identity yet or silently merge her with the earlier horse-offering woman.'),
    scene('The stranger questions Percivale’s hope of escape','percivale-black-ship-escape-discussion',[
      ['percivale-black-ship-gentlewoman','Predicts he will die of hunger in the wilderness.','ye shall die here for hunger'],
      ['percivale','Affirms trust in the lord he serves.','I serve the best man of the world'],
    ],'The prediction is an adversarial claim, not a completed death.'),
    scene('The promise to lead him to the red knight','percivale-black-ship-galahad-bargain',[
      ['percivale-black-ship-gentlewoman','Claims news of the red knight and asks future obedience.','I shall bring you unto that knight'],
      ['percivale','Promises to fulfil her desire in hope of finding Galahad.','I shall promise you to fulfil your desire'],
    ],'The source’s exchanged name-recognition questions are awkward; retain them without inventing prior acquaintance. The promised meeting has not occurred.'),
    scene('The alleged encounter at Mortaise recounted','percivale-black-ship-mortaise-story',[
      ['percivale-black-ship-gentlewoman','Claims Galahad’s horse drowned during a pursuit at Mortaise.','there his horse was drenched'],
      ['percivale','Is glad to hear the account.','passing glad thereof'],
    ],'An unverified deceiver’s story cannot set Galahad’s actual horse dead or move him to Mortaise in direct state.'),
    scene('The stranger disparages the earlier visitor','percivale-black-ship-hunger-disparagement',[
      ['percivale','Reports almost three days without food and comfort from the good man.','no meat nigh this three days'],
      ['percivale-black-ship-gentlewoman','Calls the earlier visitor an enchanter and offers help.','an enchanter and a multiplier of words'],
    ],'Her accusation is not a verified identity of the white-ship visitor.'),
    scene('The claim to be a disinherited gentlewoman','percivale-black-ship-disinheritance-claim',[
      ['percivale-black-ship-gentlewoman','Claims to have been the richest woman and now disinherited.','a gentlewoman that am disherited'],
      ['percivale','Asks who dispossessed her and expresses pity.','I have great pity of you'],
    ],'Keep this claimed biography separate from established facts until the explanation.'),
    scene('The lost inheritance and rebellious following described','percivale-black-ship-rebellion-story',[
      ['percivale-black-ship-gentlewoman','Describes pride, expulsion and recruitment against her former lord.','against him night and day'],
    ],'The hidden religious allusion is not a literal current court of named human followers.'),
    scene('The appeal for Percivale’s help','percivale-black-ship-chivalric-appeal',[
      ['percivale-black-ship-gentlewoman','Invokes his Round Table duty to aid a dispossessed gentlewoman.','ye ought not to fail no gentlewoman'],
    ],'Percivale remains her addressee. The appeal is a manipulation, not proof of a legitimate land claim.'),
  ]},
  {book:14,chapter:9,scenes:[
    scene('Percivale promises help to the stranger','percivale-rock-help-promise',[
      ['percivale','Promises all the assistance he can.','all the help that he might'],
      ['percivale-black-ship-gentlewoman','Thanks him in the hot weather.','then she thanked him'],
    ],'The promise does not establish completed assistance or an achieved journey.'),
    scene('The pavilion raised upon the gravel','percivale-gravel-pavilion-raised',[
      ['percivale-black-ship-gentlewoman','Orders a pavilion brought and offers shade.','rest you in this heat'],
      ['black-ship-pavilion-attendant','Brings and pitches the pavilion on gravel.','pyght it upon the gravel'],
    ],'The attendant is a second female figure, not automatically the disguised mistress. Its later disappearance affects the apparent setting.'),
    scene('Percivale sleeps in the pavilion','percivale-pavilion-sleep',[
      ['percivale','Thanks his hostess and sleeps for a long time.','he slept a great while'],
      ['percivale-black-ship-gentlewoman','Removes his helm and shield.','she put off his helm and his shield'],
    ],'The previously discarded helm is available again without narrated recovery, as already recorded in the animal-fight cut.'),
    scene('The feast and the strong wine','percivale-pavilion-food-wine',[
      ['percivale','Eats from an abundant table and drinks unusually strong wine.','the strongest wine that ever he drank'],
      ['percivale-black-ship-gentlewoman','Says food is available.','ye shall have enough'],
    ],'The narrator describes heightened desire after drinking, but does not explicitly call the wine enchanted.'),
    scene('Percivale desires the stranger','percivale-pavilion-desire',[
      ['percivale','Repeatedly asks the woman to be his lover.','proffered her love'],
      ['percivale-black-ship-gentlewoman','Feigns refusal to intensify his desire.','the more ardent on her'],
    ],'No sexual consummation has occurred.'),
    scene('The demand for obedience renewed','percivale-pavilion-obedience-oath',[
      ['percivale-black-ship-gentlewoman','Conditions acceptance on exclusive obedience.','to do nothing but that I shall command you'],
      ['percivale','Swears the requested service.','by the faith of my body'],
    ],'An actual oath is spoken under deception; its later repudiation must not be backdated.'),
    scene('The bed prepared','percivale-pavilion-bed',[
      ['percivale-black-ship-gentlewoman','Undresses and lies in the prepared bed.','she was unclothed'],
      ['percivale','Lies naked beside her.','laid him down by her naked'],
    ],'Two commanded squires prepare the bed and need collective presence review. The ensuing interruption precedes consummation.'),
    scene('The cross in the sword’s pommel recalled','percivale-pavilion-sword-cross-recognition',[
      ['percivale','Sees the red cross and crucifix in his drawn sword’s pommel and remembers his obligation.','in whose pommel was a red cross'],
    ],'The sword lies on the ground. Do not substitute an unrelated holy sword or change its ownership.'),
    scene('The pavilion becomes smoke','percivale-pavilion-smoke-collapse',[
      ['percivale','Signs his forehead and cries in fear as the pavilion turns into smoke.','a smoke, and a black cloud'],
    ],'The apparent pavilion ceases; the following prayer completes his cry across the chapter boundary.'),
  ]},
  {book:14,chapter:10,scenes:[
    scene('Percivale prays for preservation','percivale-rock-preservation-prayer',[
      ['percivale','Prays to be preserved from shame after his narrow escape.','ne let me not be shamed'],
    ],'Continues the cry from the preceding cut; he has not died or lost his virginity.'),
    scene('The deceiver departs with an accusation','percivale-black-ship-deceiver-departure',[
      ['percivale','Sees the woman enter a ship.','saw her enter therein'],
      ['percivale-black-ship-gentlewoman','Accuses him of betrayal and departs roaring.','ye have betrayed me'],
    ],'The water only seems to burn. The accusation does not establish a legitimate obligation to the deceiver.'),
    scene('Percivale wounds his thigh in distress','percivale-rock-self-inflicted-thigh-wound',[
      ['percivale','Draws his sword and wounds his own thigh in religious distress.','rove himself through the thigh'],
    ],'This is an actual bleeding wound, side unspecified. Present the source action without converting it into advice or an automatic cure.'),
    scene('The bleeding wound bound with his shirt','percivale-rock-thigh-bandage',[
      ['percivale','Dresses, arms himself and stops the bleeding with shirt cloth.','a piece of his shirt'],
    ],'He explicitly says his virginity was nearly lost, not lost. Stopping bleeding is not full healing.'),
    scene('The white ship returns and Percivale swoons','percivale-white-ship-return-swoon',[
      ['percivale','Sees the earlier ship arrive from the east and faints in shame.','fell in a swoon'],
    ],'The source calls the visitor’s prior appearance the day before; preserve that timing beside the earlier midday sequence without inventing an extra calendar day.'),
    scene('Percivale recounts the temptation','percivale-white-ship-temptation-account',[
      ['percivale','Recovers consciousness and approaches weakly to recount the encounter.','went unto him weakly'],
      ['percivale-white-ship-old-man','Asks what occurred since his departure.','How hast thou done sith I departed'],
    ],'The thigh remains wounded; waking from the swoon is not a stated cure.'),
    scene('The deceiver’s identity explained','percivale-white-ship-master-fiend-reveal',[
      ['percivale','Says he did not know the woman but believes a fiend sent her.','the fiend sent her hither'],
      ['percivale-white-ship-old-man','Identifies her as the master fiend and the older dream woman.','the master fiend of hell'],
    ],'Link the black-ship woman to the older serpent-riding dream appearance at this reveal. He corrects Percivale’s lesser claim that she was merely sent by a fiend.'),
    scene('The inheritance story and the battle interpreted','percivale-white-ship-fallen-angel-explanation',[
      ['percivale-white-ship-old-man','Explains the lost inheritance as expulsion from heaven and the temptation as the foretold battle.','that was the champion that thou foughtest withal'],
    ],'The angelic history is embedded explanation. The champion’s battle is temptation, not an omitted armed duel.'),
    scene('Percivale enters the ship and departs','percivale-white-ship-departure',[
      ['percivale-white-ship-old-man','Vanishes after his counsel.','the good man vanished away'],
      ['percivale','Takes his arms and departs in the ship.','entered into the ship'],
    ],'No present companion is named aboard after the visitor vanishes. The lion’s fate is unreported; do not silently embark it. Retain the book-ending transition as narrative text.'),
  ]},
]
